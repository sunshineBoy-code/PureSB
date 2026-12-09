(() => {
  const DEFAULTS = {
    enabled: true,
    theme: 'apple',
    appearance: 'auto',
    glass: true,
    wideWidth: false,
    hidePromo: false,
    focusMode: false,
    userTags: true
  };

  const TAG_STORAGE_KEY = 'lsb_user_tags';
  const syncStorage = chrome.storage && chrome.storage.sync ? chrome.storage.sync : chrome.storage.local;
  const localStorageArea = chrome.storage && chrome.storage.local ? chrome.storage.local : syncStorage;

  const controlsWrap = document.getElementById('controls-wrap');
  const tagCountDesc = document.getElementById('tagCountDesc');
  const backupStatus = document.getElementById('backupStatus');
  const exportBtn = document.getElementById('exportTagsBtn');
  const importBtn = document.getElementById('importTagsBtn');
  const importFile = document.getElementById('importTagsFile');

  const checkboxes = {
    enabled: document.getElementById('enabled'),
    glass: document.getElementById('glass'),
    wideWidth: document.getElementById('wideWidth'),
    hidePromo: document.getElementById('hidePromo'),
    focusMode: document.getElementById('focusMode'),
    userTags: document.getElementById('userTags')
  };

  const themeButtons = Array.from(document.querySelectorAll('.theme-btn'));
  const segButtons = Array.from(document.querySelectorAll('.seg-btn'));
  const resetBtn = document.getElementById('resetBtn');

  let state = Object.assign({}, DEFAULTS);

  function render() {
    Object.keys(checkboxes).forEach((key) => {
      checkboxes[key].checked = Boolean(state[key]);
    });

    controlsWrap.classList.toggle('disabled', !state.enabled);

    themeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === (state.theme || 'apple'));
    });

    segButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.appearance === state.appearance);
    });
  }

  function refreshTagCount() {
    localStorageArea.get({ [TAG_STORAGE_KEY]: {} }, (items) => {
      const map = (items && items[TAG_STORAGE_KEY]) || {};
      const count = Object.keys(map).length;
      if (tagCountDesc) {
        tagCountDesc.textContent = `已备注 ${count} 位`;
      }
    });
  }

  function setStatus(msg) {
    if (!backupStatus) return;
    backupStatus.textContent = msg;
    setTimeout(() => {
      backupStatus.textContent = '';
    }, 2400);
  }

  function save(partial) {
    state = Object.assign({}, state, partial);
    render();
    syncStorage.set(state);
  }

  // Load saved settings & tag count
  syncStorage.get(DEFAULTS, (items) => {
    state = Object.assign({}, DEFAULTS, items || {});
    render();
  });
  refreshTagCount();

  // Bind switches
  Object.keys(checkboxes).forEach((key) => {
    checkboxes[key].addEventListener('change', (e) => {
      save({ [key]: e.target.checked });
    });
  });

  // Bind theme skin buttons
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      save({ theme: btn.dataset.theme });
    });
  });

  // Bind appearance segmented control
  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      save({ appearance: btn.dataset.appearance });
    });
  });

  // Export tags JSON
  exportBtn.addEventListener('click', () => {
    localStorageArea.get({ [TAG_STORAGE_KEY]: {} }, (items) => {
      const map = (items && items[TAG_STORAGE_KEY]) || {};
      const blob = new Blob([JSON.stringify(map, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `PureSB-user-tags-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`已导出 ${Object.keys(map).length} 条备注`);
    });
  });

  // Import tags JSON (merge)
  importBtn.addEventListener('click', () => {
    importFile.value = '';
    importFile.click();
  });

  importFile.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          setStatus('文件格式无效');
          return;
        }
        localStorageArea.get({ [TAG_STORAGE_KEY]: {} }, (items) => {
          const current = (items && items[TAG_STORAGE_KEY]) || {};
          let imported = 0;
          Object.keys(parsed).forEach((uid) => {
            const entry = parsed[uid];
            if (/^\d+$/.test(uid) && entry && typeof entry.label === 'string' && entry.label.trim()) {
              current[uid] = {
                label: entry.label.trim().slice(0, 12),
                color: ['blue', 'green', 'purple', 'orange', 'red', 'gray'].includes(entry.color) ? entry.color : 'blue',
                note: typeof entry.note === 'string' ? entry.note.trim().slice(0, 60) : '',
                name: typeof entry.name === 'string' ? entry.name : '',
                updatedAt: entry.updatedAt || Date.now()
              };
              imported++;
            }
          });
          localStorageArea.set({ [TAG_STORAGE_KEY]: current }, () => {
            refreshTagCount();
            setStatus(`成功导入 ${imported} 条备注`);
          });
        });
      } catch {
        setStatus('JSON 解析失败');
      }
    };
    reader.readAsText(file, 'utf-8');
  });

  // Reset UI preferences (keeps user tags safe!)
  resetBtn.addEventListener('click', () => {
    save(DEFAULTS);
    setStatus('外观已恢复默认（备注保留）');
  });
})();
