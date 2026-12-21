(() => {
  const DEFAULTS = {
    enabled: true,
    theme: 'apple',       // apple | paper | brutal | morandi
    appearance: 'auto',   // auto | light | dark
    glass: true,
    wideWidth: false,
    hidePromo: false,
    focusMode: false,
    userTags: true
  };

  const TAG_STORAGE_KEY = 'lsb_user_tags';
  const HEATMAP_STORAGE_KEY = 'lsb_profile_heatmap_v1';
  const TAG_COLORS = [
    { id: 'blue',   hex: '#007aff', name: '苹果蓝' },
    { id: 'green',  hex: '#34c759', name: '翠绿' },
    { id: 'purple', hex: '#af52de', name: '紫罗兰' },
    { id: 'orange', hex: '#ff9500', name: '暖橙' },
    { id: 'red',    hex: '#ff3b30', name: '警示红' },
    { id: 'gray',   hex: '#8e8e93', name: '石墨灰' }
  ];
  const QUICK_PRESETS = ['开源大佬', '福利常客', '技术大牛', 'API站长', '谨慎交易'];

  const MENU_GROUPS = [
    {
      title: '内容与互动',
      keywords: ['我的主题', '我的回帖', '我的收藏', '我的私信', '我的通知', '我的附件']
    },
    {
      title: '资产与荣誉',
      keywords: ['我的积分', '我的烧饼', '我的称号', '我的订单', '邀请中心', '社区活跃度', '我的节点']
    },
    {
      title: '偏好与管理',
      keywords: ['个人设置', '我的签名', '我的置顶', '我的广告', '我的隐私', '屏蔽名单']
    }
  ];

  const syncStorage = chrome.storage && chrome.storage.sync ? chrome.storage.sync : chrome.storage.local;
  const localStorageArea = chrome.storage && chrome.storage.local ? chrome.storage.local : syncStorage;

  let currentSettings = Object.assign({}, DEFAULTS);
  let userTagsMap = {};
  let observer = null;
  let scanTimer = null;
  let pendingRoots = new Set();
  let isInternalMutating = false;
  let modalEl = null;
  let activeEdit = null; // { uid, name, color }

  function withInternalMutation(fn) {
    isInternalMutating = true;
    try {
      fn();
    } finally {
      isInternalMutating = false;
    }
  }

  /* ------------------------------------------------------------------------
     1. macOS System Settings Grouped User Menu
     ------------------------------------------------------------------------ */
  function groupUserMenuLinks() {
    const containers = document.querySelectorAll('.user-card .user-links');
    if (containers.length === 0) return;

    withInternalMutation(() => {
      containers.forEach((container) => {
        if (!currentSettings.enabled) {
          if (container.classList.contains('lsb-macos-grouped')) {
            const links = Array.from(container.querySelectorAll('.lsb-menu-group-box > a'));
            container.innerHTML = '';
            links.forEach((a) => container.appendChild(a));
            container.classList.remove('lsb-macos-grouped');
          }
          return;
        }

        if (container.classList.contains('lsb-macos-grouped')) return;

        const directLinks = Array.from(container.children).filter((el) => el.tagName === 'A');
        // Skip small/other-user profile menus (e.g. 4-link "TA的主题/TA的回帖/私信管理/TA的收藏")
        if (directLinks.length < 6) return;

        const hasKnownPersonalLink = directLinks.some((link) => {
          const text = (link.textContent || '').replace(/\s+/g, '');
          return MENU_GROUPS.some((g) => g.keywords.some((kw) => text.includes(kw)));
        });
        if (!hasKnownPersonalLink) return;

        const buckets = MENU_GROUPS.map((g) => ({ title: g.title, items: [] }));
        const fallback = { title: '更多功能', items: [] };

        directLinks.forEach((link) => {
          const text = (link.textContent || '').replace(/\s+/g, '');
          let matched = false;
          for (let i = 0; i < MENU_GROUPS.length; i++) {
            if (MENU_GROUPS[i].keywords.some((kw) => text.includes(kw))) {
              buckets[i].items.push(link);
              matched = true;
              break;
            }
          }
          if (!matched) fallback.items.push(link);
        });

        if (fallback.items.length > 0) buckets.push(fallback);

        const frag = document.createDocumentFragment();
        buckets.forEach((bucket) => {
          if (bucket.items.length === 0) return;
          const section = document.createElement('div');
          section.className = 'lsb-menu-group';

          const heading = document.createElement('div');
          heading.className = 'lsb-menu-group-title';
          heading.textContent = bucket.title;

          const box = document.createElement('div');
          box.className = 'lsb-menu-group-box';
          bucket.items.forEach((link) => box.appendChild(link));

          section.appendChild(heading);
          section.appendChild(box);
          frag.appendChild(section);
        });

        container.innerHTML = '';
        container.appendChild(frag);
        container.classList.add('lsb-macos-grouped');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. User Tags & Notes (饼友备注标签) — Zero-Loop, Signature-Cached
     ------------------------------------------------------------------------ */
  function extractUid(href) {
    if (!href) return null;
    const match = href.match(/\/user\/(\d+)(?:[/?#]|$)/);
    return match ? match[1] : null;
  }

  function isEligibleUserLink(a) {
    if (!a || a.tagName !== 'A') return false;
    if (a.closest('.lsb-tag-modal-backdrop, .lsb-user-tag-wrap, .user-card, .daily_star_card, .top, .pagination, .meilisearch-search-pagination')) {
      return false;
    }
    if (a.classList.contains('avatar-profile-link') || a.classList.contains('user-avatar-big')) {
      return false;
    }
    if (a.querySelector('img')) return false;
    const text = (a.textContent || '').trim();
    if (!text) return false;
    if (!extractUid(a.getAttribute('href'))) return false;

    // Only show tags in clean, intentional primary author slots:
    // 1. Topic detail post author (.post-head .post-author)
    // 2. Topic list author (.post-meta > span > a)
    // 3. Search user results (.meilisearch-search-user-link)
    return Boolean(
      a.matches('.post-head a.post-author, .post-info a.post-author, .post-meta > span > a, .meilisearch-search-user-link')
    );
  }

  function allowsInlineAddButton(a) {
    // Never clutter topic lists with edit buttons; only allow hover-reveal ✎ on topic post authors
    return Boolean(a && a.matches('.post-head a.post-author, .post-info a.post-author'));
  }

  function getTagSignature(uid, allowAdd) {
    const tag = userTagsMap[uid];
    if (!tag || !tag.label) return allowAdd ? '__add__' : '__empty__';
    return `${tag.label}|${tag.color || 'blue'}|${tag.note || ''}`;
  }

  function clearAllUserTagWidgets() {
    withInternalMutation(() => {
      document.querySelectorAll('.lsb-user-tag-wrap, .lsb-profile-tag-row').forEach((el) => el.remove());
      document.querySelectorAll('[data-lsb-tag-bound]').forEach((a) => {
        a.removeAttribute('data-lsb-tag-bound');
      });
    });
  }

  function renderWidget(wrap, uid, userName, allowAdd, force) {
    const sig = getTagSignature(uid, allowAdd);
    // Skip DOM rebuild completely if signature is unchanged (prevents losing clicks & reflows)
    if (!force && wrap.dataset.lsbSig === sig) {
      return;
    }

    const tag = userTagsMap[uid];
    wrap.dataset.lsbSig = sig;
    wrap.innerHTML = '';

    if (tag && tag.label) {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `lsb-user-tag-pill lsb-tag-${tag.color || 'blue'}`;
      pill.textContent = tag.note ? `${tag.label} · ⓘ` : tag.label;
      pill.title = tag.note ? `${tag.note}（点击修改备注）` : '点击修改饼友备注';
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTagModal(uid, userName);
      });
      wrap.appendChild(pill);
    } else if (allowAdd) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lsb-user-tag-add';
      btn.textContent = '✎';
      btn.title = `给 ${userName} (UID ${uid}) 添加备注标签`;
      btn.setAttribute('aria-label', btn.title);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTagModal(uid, userName);
      });
      wrap.appendChild(btn);
    }
  }

  function renderProfileCardTagControl() {
    const uid = getProfileUidFromUrl();
    if (!uid) return;
    const headerInfo = document.querySelector('aside.sidebar .user-card .user-header-info');
    if (!headerInfo) return;

    const existing = headerInfo.querySelector('.lsb-profile-tag-row');

    // Never show "设置备注" on the user's own profile page
    const isOwnProfile = Boolean(
      document.querySelector('aside.sidebar .user-card a.btn-post:not(.notify-link)') ||
      document.querySelector('.profile-toolbar a[href*="tab=notifications"]')
    );

    if (!currentSettings.enabled || !currentSettings.userTags || isOwnProfile) {
      if (existing) withInternalMutation(() => existing.remove());
      return;
    }

    const nameEl = headerInfo.querySelector('.user-name');
    const userName = nameEl ? (nameEl.textContent || '').trim() : `UID ${uid}`;
    const tag = userTagsMap[uid];
    const sig = tag && tag.label ? `${tag.label}|${tag.color || 'blue'}|${tag.note || ''}` : '__profile_add__';

    if (existing && existing.dataset.lsbSig === sig) return;

    withInternalMutation(() => {
      let row = existing;
      if (!row) {
        row = document.createElement('div');
        row.className = 'lsb-profile-tag-row';
        row.dataset.lsbUid = uid;
        headerInfo.appendChild(row);
      }
      row.dataset.lsbSig = sig;
      row.innerHTML = '';

      const btn = document.createElement('button');
      btn.type = 'button';
      if (tag && tag.label) {
        btn.className = `lsb-user-tag-pill lsb-tag-${tag.color || 'blue'}`;
        btn.textContent = tag.note ? `${tag.label} · ⓘ` : tag.label;
        btn.title = tag.note ? `${tag.note}（点击修改备注）` : '点击修改饼友备注';
      } else {
        btn.className = 'lsb-profile-tag-btn';
        btn.textContent = '✎ 设置备注';
        btn.title = `给 ${userName} (UID ${uid}) 设置备注标签`;
      }
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTagModal(uid, userName);
      });
      row.appendChild(btn);
    });
  }

  function scanAndRenderUserTags(rootNode) {
    if (!currentSettings.enabled || !currentSettings.userTags) {
      clearAllUserTagWidgets();
      return;
    }

    renderProfileCardTagControl();

    const scope = rootNode && rootNode.querySelectorAll ? rootNode : document;
    const links = [];
    if (scope !== document && scope.tagName === 'A') {
      links.push(scope);
    }
    scope.querySelectorAll('.post-head a.post-author, .post-info a.post-author, .post-meta > span > a[href*="/user/"], .meilisearch-search-user-link[href*="/user/"]').forEach((a) => links.push(a));
    if (links.length === 0) return;

    withInternalMutation(() => {
      links.forEach((a) => {
        if (!isEligibleUserLink(a)) return;
        const uid = extractUid(a.getAttribute('href'));
        if (!uid) return;
        const userName = (a.textContent || '').trim();
        const allowAdd = allowsInlineAddButton(a);

        let wrap = a.nextElementSibling;
        if (wrap && wrap.classList.contains('lsb-user-tag-wrap') && wrap.dataset.lsbUid === uid) {
          renderWidget(wrap, uid, userName, allowAdd, false);
          return;
        }

        if (a.getAttribute('data-lsb-tag-bound') === uid) return;
        a.setAttribute('data-lsb-tag-bound', uid);

        wrap = document.createElement('span');
        wrap.className = 'lsb-user-tag-wrap';
        wrap.dataset.lsbUid = uid;
        wrap.dataset.lsbAllowAdd = allowAdd ? '1' : '0';
        renderWidget(wrap, uid, userName, allowAdd, true);
        a.insertAdjacentElement('afterend', wrap);
      });
    });
  }

  function refreshAllWidgetsForUid(uid) {
    renderProfileCardTagControl();
    withInternalMutation(() => {
      document.querySelectorAll(`.lsb-user-tag-wrap[data-lsb-uid="${uid}"]`).forEach((wrap) => {
        const prev = wrap.previousElementSibling;
        const userName = prev ? (prev.textContent || '').trim() : `UID ${uid}`;
        const allowAdd = wrap.dataset.lsbAllowAdd === '1';
        renderWidget(wrap, uid, userName, allowAdd, false);
      });
    });
  }

  function refreshAllExistingWidgets() {
    renderProfileCardTagControl();
    withInternalMutation(() => {
      document.querySelectorAll('.lsb-user-tag-wrap[data-lsb-uid]').forEach((wrap) => {
        const uid = wrap.dataset.lsbUid;
        const prev = wrap.previousElementSibling;
        const userName = prev ? (prev.textContent || '').trim() : `UID ${uid}`;
        const allowAdd = wrap.dataset.lsbAllowAdd === '1';
        renderWidget(wrap, uid, userName, allowAdd, false);
      });
    });
  }

  function ensureTagModal() {
    if (modalEl && document.body.contains(modalEl)) return modalEl;

    const backdrop = document.createElement('div');
    backdrop.className = 'lsb-tag-modal-backdrop';
    backdrop.innerHTML = `
      <div class="lsb-tag-modal" role="dialog" aria-modal="true" aria-label="饼友备注标签">
        <div class="lsb-tag-modal-head">
          <div class="lsb-tag-modal-user">
            <strong class="lsb-tm-name"></strong>
            <span class="lsb-tm-uid"></span>
          </div>
          <button type="button" class="lsb-tm-close" aria-label="关闭">✕</button>
        </div>

        <div class="lsb-tag-modal-body">
          <div class="lsb-tm-field">
            <label>备注标签</label>
            <input type="text" class="lsb-tm-label" maxlength="12" placeholder="如：开源大佬、福利常客、API站长" />
          </div>

          <div class="lsb-tm-presets"></div>

          <div class="lsb-tm-field">
            <label>悬停备注（可选）</label>
            <input type="text" class="lsb-tm-note" maxlength="60" placeholder="鼠标悬停在标签上时显示的补充说明" />
          </div>

          <div class="lsb-tm-field">
            <label>胶囊颜色</label>
            <div class="lsb-tm-colors"></div>
          </div>
        </div>

        <div class="lsb-tag-modal-foot">
          <button type="button" class="lsb-tm-delete">清除备注</button>
          <div class="lsb-tm-foot-right">
            <button type="button" class="lsb-tm-cancel">取消</button>
            <button type="button" class="lsb-tm-save">保存</button>
          </div>
        </div>
      </div>
    `;

    const presetsEl = backdrop.querySelector('.lsb-tm-presets');
    QUICK_PRESETS.forEach((text) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'lsb-tm-preset';
      chip.textContent = text;
      chip.addEventListener('click', () => {
        const input = backdrop.querySelector('.lsb-tm-label');
        input.value = text;
        input.focus();
      });
      presetsEl.appendChild(chip);
    });

    const colorsEl = backdrop.querySelector('.lsb-tm-colors');
    TAG_COLORS.forEach((c) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'lsb-tm-color';
      dot.dataset.color = c.id;
      dot.title = c.name;
      dot.style.setProperty('--lsb-dot', c.hex);
      dot.addEventListener('click', () => {
        if (!activeEdit) return;
        activeEdit.color = c.id;
        updateModalColors();
      });
      colorsEl.appendChild(dot);
    });

    function close() {
      backdrop.classList.remove('open');
      activeEdit = null;
    }

    function save() {
      if (!activeEdit) return;
      const uid = activeEdit.uid;
      const label = backdrop.querySelector('.lsb-tm-label').value.trim();
      const note = backdrop.querySelector('.lsb-tm-note').value.trim();

      if (label) {
        userTagsMap[uid] = {
          label,
          color: activeEdit.color || 'blue',
          note,
          name: activeEdit.name,
          updatedAt: Date.now()
        };
      } else {
        delete userTagsMap[uid];
      }

      localStorageArea.set({ [TAG_STORAGE_KEY]: userTagsMap });
      refreshAllWidgetsForUid(uid);
      close();
    }

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
    backdrop.querySelector('.lsb-tm-close').addEventListener('click', close);
    backdrop.querySelector('.lsb-tm-cancel').addEventListener('click', close);
    backdrop.querySelector('.lsb-tm-save').addEventListener('click', save);
    backdrop.querySelector('.lsb-tm-delete').addEventListener('click', () => {
      if (!activeEdit) return;
      const uid = activeEdit.uid;
      delete userTagsMap[uid];
      localStorageArea.set({ [TAG_STORAGE_KEY]: userTagsMap });
      refreshAllWidgetsForUid(uid);
      close();
    });

    backdrop.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
        save();
      }
    });

    withInternalMutation(() => {
      document.body.appendChild(backdrop);
    });
    modalEl = backdrop;
    return modalEl;
  }

  function updateModalColors() {
    if (!modalEl || !activeEdit) return;
    modalEl.querySelectorAll('.lsb-tm-color').forEach((dot) => {
      dot.classList.toggle('active', dot.dataset.color === activeEdit.color);
    });
  }

  function openTagModal(uid, name) {
    const modal = ensureTagModal();
    const existing = userTagsMap[uid];
    activeEdit = {
      uid,
      name,
      color: (existing && existing.color) || 'blue'
    };

    modal.querySelector('.lsb-tm-name').textContent = name || `UID ${uid}`;
    modal.querySelector('.lsb-tm-uid').textContent = `UID ${uid}`;
    modal.querySelector('.lsb-tm-label').value = existing ? (existing.label || '') : '';
    modal.querySelector('.lsb-tm-note').value = existing ? (existing.note || '') : '';
    modal.querySelector('.lsb-tm-delete').style.visibility = existing ? 'visible' : 'hidden';

    updateModalColors();
    modal.classList.add('open');
    setTimeout(() => modal.querySelector('.lsb-tm-label').focus(), 20);
  }

  /* ------------------------------------------------------------------------
     2.5. Personal Activity Heatmap (个人活跃热力图 — /user/<UID> only)
     ------------------------------------------------------------------------ */
  function getProfileUidFromUrl() {
    const m = location.pathname.match(/^\/user\/(\d+)(?:\/|$)/);
    return m ? m[1] : null;
  }

  function formatDayKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseRelativeOrDateText(text) {
    if (!text) return null;
    const t = text.trim();
    const iso = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (iso) {
      return `${iso[1]}-${iso[2].padStart(2, '0')}-${iso[3].padStart(2, '0')}`;
    }
    const now = new Date();
    if (t.includes('刚刚') || t.includes('秒前') || t.includes('分钟前') || t.includes('小时前')) {
      return formatDayKey(now);
    }
    const daysMatch = t.match(/(\d+)\s*天前/);
    if (daysMatch) {
      now.setDate(now.getDate() - parseInt(daysMatch[1], 10));
      return formatDayKey(now);
    }
    const weeksMatch = t.match(/(\d+)\s*周前/);
    if (weeksMatch) {
      now.setDate(now.getDate() - parseInt(weeksMatch[1], 10) * 7);
      return formatDayKey(now);
    }
    const monthsMatch = t.match(/(\d+)\s*个?月前/);
    if (monthsMatch) {
      now.setMonth(now.getMonth() - parseInt(monthsMatch[1], 10));
      return formatDayKey(now);
    }
    return null;
  }

  function extractActivitiesFromDoc(doc, isRepliesTab) {
    const items = {}; // itemKey -> dayKey
    const rows = doc.querySelectorAll('.main-panel ul.post-list > li.post-item');
    rows.forEach((li) => {
      const titleLink = li.querySelector('.post-title-row a.post-title, a[href*="/topic/"]');
      const href = titleLink ? titleLink.getAttribute('href') : '';
      let dayKey = null;

      // Prefer exact Unix timestamp attribute present on both topics and replies tabs
      const tsEl = li.querySelector('.post-meta span[data-performance-time]');
      if (tsEl) {
        const sec = parseInt(tsEl.getAttribute('data-performance-time'), 10);
        if (!isNaN(sec) && sec > 0) {
          dayKey = formatDayKey(new Date(sec * 1000));
        }
      }

      if (!dayKey && isRepliesTab) {
        const replySpans = li.querySelectorAll('.post-meta a[href*="replyid="] span');
        for (let i = replySpans.length - 1; i >= 0; i--) {
          dayKey = parseRelativeOrDateText(replySpans[i].textContent);
          if (dayKey) break;
        }
      }

      if (!dayKey) {
        const metaSpans = li.querySelectorAll('.post-meta span');
        for (let i = 0; i < metaSpans.length; i++) {
          dayKey = parseRelativeOrDateText(metaSpans[i].textContent);
          if (dayKey) break;
        }
      }

      if (dayKey) {
        const key = `${isRepliesTab ? 'r' : 't'}:${href || Math.random()}:${dayKey}`;
        items[key] = dayKey;
      }
    });
    return items;
  }

  function computeDayCounts(itemMap) {
    const counts = {};
    Object.values(itemMap || {}).forEach((dayKey) => {
      counts[dayKey] = (counts[dayKey] || 0) + 1;
    });
    return counts;
  }

  function renderHeatmapCard(uid, itemMap, syncing) {
    const toolbar = document.querySelector('.forum-main > .main-panel > .profile-toolbar');
    if (!toolbar) return;

    const existing = document.getElementById('lsb-profile-heatmap');
    if (!currentSettings.enabled) {
      if (existing) withInternalMutation(() => existing.remove());
      return;
    }

    const dayCounts = computeDayCounts(itemMap);
    const totalWeeks = 26;
    const totalDays = totalWeeks * 7;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Align end of grid to Saturday of current week so rows are Sun..Sat cleanly
    const endDate = new Date(today);
    const daysUntilSat = 6 - today.getDay();
    endDate.setDate(today.getDate() + daysUntilSat);

    let totalActions = 0;
    let maxDay = 0;
    const cells = [];

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(endDate);
      d.setDate(endDate.getDate() - i);
      const isFuture = d > today;
      const key = formatDayKey(d);
      const count = isFuture ? 0 : (dayCounts[key] || 0);
      if (!isFuture) {
        totalActions += count;
        if (count > maxDay) maxDay = count;
      }
      cells.push({ key, count, isFuture, date: d });
    }

    // Current active streak (ending today or yesterday)
    let streak = 0;
    const checkDate = new Date(today);
    if (!dayCounts[formatDayKey(checkDate)]) {
      checkDate.setDate(checkDate.getDate() - 1);
    }
    while (dayCounts[formatDayKey(checkDate)] > 0) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    withInternalMutation(() => {
      let card = existing;
      if (!card) {
        card = document.createElement('section');
        card.id = 'lsb-profile-heatmap';
        card.className = 'lsb-heatmap-card';
        toolbar.insertAdjacentElement('beforebegin', card);
      }

      card.innerHTML = `
        <div class="lsb-hm-head">
          <div class="lsb-hm-title-wrap">
            <span class="lsb-hm-title">活跃热力图</span>
            <span class="lsb-hm-pill">近半年 <b>${totalActions}</b> 次记录</span>
            ${streak > 0 ? `<span class="lsb-hm-pill lsb-hm-pill-streak">连续 <b>${streak}</b> 天</span>` : ''}
          </div>
          <div class="lsb-hm-right">
            <span class="lsb-hm-readout">悬停查看每日详情</span>
            <button type="button" class="lsb-hm-sync" ${syncing ? 'disabled' : ''}>${syncing ? '同步中…' : '↻ 同步近期'}</button>
          </div>
        </div>
        <div class="lsb-hm-scroll">
          <div class="lsb-hm-grid"></div>
        </div>
        <div class="lsb-hm-foot">
          <span class="lsb-hm-tip">统计自个人主页主题与回帖记录，翻页自动累计</span>
          <div class="lsb-hm-legend">
            <span>少</span>
            <i class="lsb-hm-cell lsb-hm-0"></i>
            <i class="lsb-hm-cell lsb-hm-1"></i>
            <i class="lsb-hm-cell lsb-hm-2"></i>
            <i class="lsb-hm-cell lsb-hm-3"></i>
            <i class="lsb-hm-cell lsb-hm-4"></i>
            <span>多</span>
          </div>
        </div>
      `;

      const grid = card.querySelector('.lsb-hm-grid');
      const readout = card.querySelector('.lsb-hm-readout');
      const frag = document.createDocumentFragment();

      cells.forEach((c) => {
        const el = document.createElement('span');
        let lvl = 0;
        if (!c.isFuture && c.count > 0) {
          if (maxDay <= 2) lvl = c.count === 1 ? 2 : 4;
          else {
            const ratio = c.count / maxDay;
            lvl = ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.78 ? 3 : 4;
          }
        }
        el.className = `lsb-hm-cell lsb-hm-${lvl}${c.isFuture ? ' lsb-hm-future' : ''}`;
        if (!c.isFuture) {
          el.title = `${c.key}：${c.count} 次发帖/回帖`;
          el.addEventListener('mouseenter', () => {
            readout.textContent = `${c.key} · ${c.count} 次互动`;
          });
        }
        frag.appendChild(el);
      });
      grid.appendChild(frag);

      const syncBtn = card.querySelector('.lsb-hm-sync');
      syncBtn.addEventListener('click', () => syncProfileHeatmap(uid));
    });
  }

  async function syncProfileHeatmap(uid) {
    localStorageArea.get({ [HEATMAP_STORAGE_KEY]: {} }, async (items) => {
      const store = (items && items[HEATMAP_STORAGE_KEY]) || {};
      const merged = Object.assign({}, store[uid] || {});
      renderHeatmapCard(uid, merged, true);

      const urls = [
        { url: `/user/${uid}?tab=topics`, isReplies: false },
        { url: `/user/${uid}?tab=topics&p=2`, isReplies: false },
        { url: `/user/${uid}?tab=replies`, isReplies: true },
        { url: `/user/${uid}?tab=replies&p=2`, isReplies: true }
      ];

      const parser = new DOMParser();
      for (let i = 0; i < urls.length; i++) {
        try {
          const resp = await fetch(urls[i].url, { credentials: 'same-origin' });
          if (!resp.ok) continue;
          const html = await resp.text();
          const doc = parser.parseFromString(html, 'text/html');
          Object.assign(merged, extractActivitiesFromDoc(doc, urls[i].isReplies));
        } catch {
          // Ignore network errors gracefully
        }
      }

      store[uid] = merged;
      localStorageArea.set({ [HEATMAP_STORAGE_KEY]: store });
      renderHeatmapCard(uid, merged, false);
    });
  }

  function initProfileHeatmap() {
    const uid = getProfileUidFromUrl();
    if (!uid) return;

    if (!currentSettings.enabled) {
      const existing = document.getElementById('lsb-profile-heatmap');
      if (existing) withInternalMutation(() => existing.remove());
      return;
    }

    const tab = new URLSearchParams(location.search).get('tab') || 'topics';
    const isRepliesTab = tab === 'replies';
    const currentItems = (tab === 'topics' || tab === 'replies')
      ? extractActivitiesFromDoc(document, isRepliesTab)
      : {};

    localStorageArea.get({ [HEATMAP_STORAGE_KEY]: {} }, (items) => {
      if (chrome.runtime.lastError) return;
      const store = (items && items[HEATMAP_STORAGE_KEY]) || {};
      const merged = Object.assign({}, store[uid] || {}, currentItems);

      if (Object.keys(currentItems).length > 0) {
        store[uid] = merged;
        localStorageArea.set({ [HEATMAP_STORAGE_KEY]: store });
      }
      renderHeatmapCard(uid, merged, false);
    });
  }

  function isOwnExtensionNode(node) {
    if (!node || node.nodeType !== 1) return false;
    const cls = node.classList;
    if (!cls) return false;
    return (
      cls.contains('lsb-user-tag-wrap') ||
      cls.contains('lsb-user-tag-pill') ||
      cls.contains('lsb-user-tag-add') ||
      cls.contains('lsb-tag-modal-backdrop') ||
      cls.contains('lsb-menu-group') ||
      cls.contains('lsb-menu-group-box') ||
      cls.contains('lsb-heatmap-card') ||
      cls.contains('lsb-profile-tag-row')
    );
  }

  function flushPendingScans() {
    scanTimer = null;
    if (pendingRoots.size === 0) return;
    const roots = Array.from(pendingRoots);
    pendingRoots.clear();

    if (roots.length > 20) {
      groupUserMenuLinks();
      scanAndRenderUserTags(document);
      return;
    }

    let needMenuCheck = false;
    roots.forEach((node) => {
      if (!document.body.contains(node)) return;
      if (node.classList && (node.classList.contains('user-card') || node.classList.contains('user-links'))) {
        needMenuCheck = true;
      }
      scanAndRenderUserTags(node);
    });
    if (needMenuCheck) groupUserMenuLinks();
  }

  function startObserver() {
    if (observer || !document.body) return;
    observer = new MutationObserver((mutations) => {
      if (isInternalMutating) return;
      let hasExternal = false;
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const n = added[j];
          if (n.nodeType !== 1) continue;
          if (isOwnExtensionNode(n)) continue;
          if (n.closest && n.closest('.lsb-user-tag-wrap, .lsb-tag-modal-backdrop')) continue;
          pendingRoots.add(n);
          hasExternal = true;
        }
      }
      if (hasExternal && !scanTimer) {
        scanTimer = setTimeout(flushPendingScans, 120);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ------------------------------------------------------------------------
     3. Settings Application & Storage Sync
     ------------------------------------------------------------------------ */
  function applySettings(settings) {
    const root = document.documentElement;
    if (!root) return;

    currentSettings = Object.assign({}, DEFAULTS, settings);

    if (currentSettings.enabled) {
      root.classList.add('lsb-apple-enabled');
    } else {
      root.classList.remove('lsb-apple-enabled');
    }

    root.setAttribute('data-lsb-theme', currentSettings.theme || 'apple');
    root.setAttribute('data-lsb-appearance', currentSettings.appearance);
    root.setAttribute('data-lsb-glass', currentSettings.glass ? 'on' : 'off');
    root.setAttribute('data-lsb-width', currentSettings.wideWidth ? 'wide' : 'standard');
    root.setAttribute('data-lsb-hide-promo', currentSettings.hidePromo ? 'on' : 'off');
    root.setAttribute('data-lsb-focus', currentSettings.focusMode ? 'on' : 'off');
    root.setAttribute('data-lsb-user-tags', currentSettings.userTags ? 'on' : 'off');

    if (document.readyState !== 'loading') {
      groupUserMenuLinks();
      scanAndRenderUserTags(document);
      initProfileHeatmap();
    }
  }

  // Apply defaults immediately at document_start to prevent FOUC
  applySettings(DEFAULTS);

  function onDomReady() {
    groupUserMenuLinks();
    scanAndRenderUserTags(document);
    initProfileHeatmap();
    startObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady, { once: true });
  } else {
    onDomReady();
  }

  if (syncStorage) {
    syncStorage.get(DEFAULTS, (items) => {
      if (chrome.runtime.lastError) return;
      applySettings(items);
    });
  }

  if (localStorageArea) {
    localStorageArea.get({ [TAG_STORAGE_KEY]: {} }, (items) => {
      if (chrome.runtime.lastError) return;
      userTagsMap = items[TAG_STORAGE_KEY] || {};
      if (document.readyState !== 'loading') {
        refreshAllExistingWidgets();
        scanAndRenderUserTags(document);
      }
    });
  }

  if (chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local' && changes[TAG_STORAGE_KEY]) {
        userTagsMap = changes[TAG_STORAGE_KEY].newValue || {};
        if (document.readyState !== 'loading') {
          refreshAllExistingWidgets();
        }
      }
      if (areaName === 'sync' || areaName === 'local') {
        const settingKeys = Object.keys(DEFAULTS);
        if (settingKeys.some((k) => k in changes)) {
          syncStorage.get(DEFAULTS, (items) => {
            if (chrome.runtime.lastError) return;
            applySettings(items);
          });
        }
      }
    });
  }
})();
