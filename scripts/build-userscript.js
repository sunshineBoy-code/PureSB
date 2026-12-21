#!/usr/bin/env node
/**
 * Build standalone Tampermonkey / ScriptCat userscript (PureSB.user.js)
 * directly from the Chrome extension source in linux-sb-apple-ui/.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const EXT_DIR = path.join(ROOT, 'linux-sb-apple-ui');
const OUT_FILE = path.join(ROOT, 'PureSB.user.js');

const manifest = JSON.parse(fs.readFileSync(path.join(EXT_DIR, 'manifest.json'), 'utf8'));
const mainCss = fs.readFileSync(path.join(EXT_DIR, 'styles', 'apple-ui.css'), 'utf8');
const contentJs = fs.readFileSync(path.join(EXT_DIR, 'content.js'), 'utf8');
const popupHtml = fs.readFileSync(path.join(EXT_DIR, 'popup.html'), 'utf8');
const popupCss = fs.readFileSync(path.join(EXT_DIR, 'popup.css'), 'utf8');
const icon48B64 = fs.readFileSync(path.join(EXT_DIR, 'icons', 'icon48.png')).toString('base64');
const iconDataUrl = `data:image/png;base64,${icon48B64}`;

// Extract the .panel markup from popup.html and adapt for in-page drawer
const panelMatch = popupHtml.match(/<div class="panel">[\s\S]*<\/div>\s*<script/);
if (!panelMatch) {
  throw new Error('Could not extract .panel HTML from popup.html');
}
let panelHtml = panelMatch[0]
  .replace(/<script$/, '')
  .trim()
  .replace('src="icons/icon48.png"', `src="${iconDataUrl}"`)
  .replace(
    '<a href="https://linux.sb/" target="_blank" rel="noopener">打开 linux.sb ↗</a>',
    `<span class="us-version">PureSB v${manifest.version} · 脚本版</span>`
  );

// Adapt popup.css for Shadow DOM drawer + floating action button
const adaptedPopupCss = popupCss
  .replace(/:root\s*\{/g, ':host {')
  .replace(/\bbody\s*\{/g, '.puresb-drawer {')
  + `
/* Userscript Floating Button & Drawer */
.puresb-fab {
  position: fixed;
  right: 20px;
  bottom: 72px;
  z-index: 2147483640;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
  font-size: 18px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, opacity 0.2s ease;
  opacity: 0.78;
}
.puresb-fab:hover {
  opacity: 1;
  transform: scale(1.06) rotate(22deg);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.2);
}
.puresb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2147483645;
  background: rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(2px);
  display: none;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 20px;
}
.puresb-backdrop.open {
  display: flex;
}
.puresb-drawer {
  width: 326px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  border-radius: 18px;
  border: 1px solid var(--border);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);
  animation: puresbSlideIn 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes puresbSlideIn {
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.us-version {
  font-size: 11.5px;
  color: var(--text-2);
}
`;

// Patch content.js so MutationObserver ignores our Shadow DOM host element
const patchedContentJs = contentJs.replace(
  'function isOwnExtensionNode(node) {',
  'function isOwnExtensionNode(node) {\n    if (node && node.id === \'puresb-us-host\') return true;'
);

const userscript = `// ==UserScript==
// @name         ${manifest.name}
// @namespace    https://github.com/sunshineBoy-code/PureSB
// @version      ${manifest.version}
// @description  ${manifest.description}
// @author       sunshineBoy-code
// @match        https://linux.sb/*
// @icon         ${iconDataUrl}
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @run-at       document-start
// @homepageURL  https://github.com/sunshineBoy-code/PureSB
// @downloadURL  https://raw.githubusercontent.com/sunshineBoy-code/PureSB/main/PureSB.user.js
// @updateURL    https://raw.githubusercontent.com/sunshineBoy-code/PureSB/main/PureSB.user.js
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  /* ========================================================================
     0. Storage Shim (GM_getValue / GM_setValue with localStorage fallback)
     ======================================================================== */
  const hasGMGet = typeof GM_getValue === 'function';
  const hasGMSet = typeof GM_setValue === 'function';

  function readStore(storeKey) {
    try {
      if (hasGMGet) {
        const val = GM_getValue(storeKey, null);
        if (val && typeof val === 'object') return Object.assign({}, val);
        if (typeof val === 'string') return JSON.parse(val);
        return {};
      }
      const raw = window.localStorage.getItem(storeKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function writeStore(storeKey, obj) {
    try {
      if (hasGMSet) {
        GM_setValue(storeKey, obj);
      } else {
        window.localStorage.setItem(storeKey, JSON.stringify(obj));
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  const changeListeners = [];

  function createArea(areaName, storeKey) {
    return {
      get(keys, cb) {
        const data = readStore(storeKey);
        let result = {};
        if (keys == null) {
          result = Object.assign({}, data);
        } else if (typeof keys === 'string') {
          if (keys in data) result[keys] = data[keys];
        } else if (Array.isArray(keys)) {
          keys.forEach((k) => {
            if (k in data) result[k] = data[k];
          });
        } else if (typeof keys === 'object') {
          Object.keys(keys).forEach((k) => {
            result[k] = k in data ? data[k] : keys[k];
          });
        }
        if (typeof cb === 'function') cb(result);
      },
      set(items, cb) {
        const data = readStore(storeKey);
        const changes = {};
        Object.keys(items || {}).forEach((k) => {
          changes[k] = { oldValue: data[k], newValue: items[k] };
          data[k] = items[k];
        });
        writeStore(storeKey, data);
        if (typeof cb === 'function') cb();
        if (Object.keys(changes).length > 0) {
          changeListeners.forEach((fn) => {
            try {
              fn(changes, areaName);
            } catch {
              // Isolate listener errors
            }
          });
        }
      }
    };
  }

  const chrome = {
    runtime: { lastError: null },
    storage: {
      sync: createArea('sync', 'puresb_sync_v1'),
      local: createArea('local', 'puresb_local_v1'),
      onChanged: {
        addListener(fn) {
          if (typeof fn === 'function') changeListeners.push(fn);
        }
      }
    }
  };

  /* ========================================================================
     1. Inject Main Theme Stylesheet at document-start (Zero FOUC)
     ======================================================================== */
  const MAIN_CSS = ${JSON.stringify(mainCss)};

  function injectMainStyle() {
    if (typeof GM_addStyle === 'function') {
      GM_addStyle(MAIN_CSS);
      return;
    }
    const style = document.createElement('style');
    style.id = 'puresb-main-style';
    style.textContent = MAIN_CSS;
    (document.head || document.documentElement).appendChild(style);
  }
  injectMainStyle();

  /* ========================================================================
     2. Core Content Script (from linux-sb-apple-ui/content.js)
     ======================================================================== */
${patchedContentJs}

  /* ========================================================================
     3. In-Page Settings Panel (Shadow DOM) + Floating Button + GM Menu
     ======================================================================== */
  const PANEL_CSS = ${JSON.stringify(adaptedPopupCss)};
  const PANEL_HTML = ${JSON.stringify(panelHtml)};

  function mountSettingsUI() {
    if (document.getElementById('puresb-us-host')) return;
    if (!document.body) return;

    const host = document.createElement('div');
    host.id = 'puresb-us-host';
    const shadow = host.attachShadow({ mode: 'open' });

    const styleEl = document.createElement('style');
    styleEl.textContent = PANEL_CSS;
    shadow.appendChild(styleEl);

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'puresb-fab';
    fab.title = 'PureSB 主题设置';
    fab.setAttribute('aria-label', 'PureSB 主题设置');
    fab.textContent = '⚙';

    const backdrop = document.createElement('div');
    backdrop.className = 'puresb-backdrop';
    backdrop.innerHTML = '<div class="puresb-drawer">' + PANEL_HTML + '</div>';

    shadow.appendChild(fab);
    shadow.appendChild(backdrop);
    document.body.appendChild(host);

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
    const syncStorage = chrome.storage.sync;
    const localStorageArea = chrome.storage.local;

    const $ = (sel) => shadow.querySelector(sel);
    const $$ = (sel) => Array.from(shadow.querySelectorAll(sel));

    const controlsWrap = $('#controls-wrap');
    const tagCountDesc = $('#tagCountDesc');
    const backupStatus = $('#backupStatus');
    const exportBtn = $('#exportTagsBtn');
    const importBtn = $('#importTagsBtn');
    const importFile = $('#importTagsFile');
    const resetBtn = $('#resetBtn');

    const checkboxes = {
      enabled: $('#enabled'),
      glass: $('#glass'),
      wideWidth: $('#wideWidth'),
      hidePromo: $('#hidePromo'),
      focusMode: $('#focusMode'),
      userTags: $('#userTags')
    };
    const themeButtons = $$('.theme-btn');
    const segButtons = $$('.seg-btn');

    let state = Object.assign({}, DEFAULTS);

    function render() {
      Object.keys(checkboxes).forEach((key) => {
        if (checkboxes[key]) checkboxes[key].checked = Boolean(state[key]);
      });
      if (controlsWrap) controlsWrap.classList.toggle('disabled', !state.enabled);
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
        if (tagCountDesc) tagCountDesc.textContent = \`已备注 \${Object.keys(map).length} 位\`;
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

    function openPanel() {
      syncStorage.get(DEFAULTS, (items) => {
        state = Object.assign({}, DEFAULTS, items || {});
        render();
      });
      refreshTagCount();
      backdrop.classList.add('open');
    }

    function closePanel() {
      backdrop.classList.remove('open');
    }

    fab.addEventListener('click', () => {
      if (backdrop.classList.contains('open')) closePanel();
      else openPanel();
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePanel();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closePanel();
      }
    });

    Object.keys(checkboxes).forEach((key) => {
      if (!checkboxes[key]) return;
      checkboxes[key].addEventListener('change', (e) => {
        save({ [key]: e.target.checked });
      });
    });

    themeButtons.forEach((btn) => {
      btn.addEventListener('click', () => save({ theme: btn.dataset.theme }));
    });

    segButtons.forEach((btn) => {
      btn.addEventListener('click', () => save({ appearance: btn.dataset.appearance }));
    });

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        localStorageArea.get({ [TAG_STORAGE_KEY]: {} }, (items) => {
          const map = (items && items[TAG_STORAGE_KEY]) || {};
          const blob = new Blob([JSON.stringify(map, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = \`PureSB-user-tags-\${new Date().toISOString().slice(0, 10)}.json\`;
          a.click();
          URL.revokeObjectURL(url);
          setStatus(\`已导出 \${Object.keys(map).length} 条备注\`);
        });
      });
    }

    if (importBtn && importFile) {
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
                if (/^\\d+$/.test(uid) && entry && typeof entry.label === 'string' && entry.label.trim()) {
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
                setStatus(\`成功导入 \${imported} 条备注\`);
              });
            });
          } catch {
            setStatus('JSON 解析失败');
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        save(DEFAULTS);
        setStatus('外观已恢复默认（备注保留）');
      });
    }

    if (typeof GM_registerMenuCommand === 'function') {
      GM_registerMenuCommand('⚙ 打开 PureSB 设置', openPanel);
      GM_registerMenuCommand('🔄 启用 / 关闭 PureSB 美化', () => {
        syncStorage.get(DEFAULTS, (items) => {
          const next = Object.assign({}, DEFAULTS, items || {});
          next.enabled = !next.enabled;
          state = next;
          render();
          syncStorage.set(next);
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountSettingsUI, { once: true });
  } else {
    mountSettingsUI();
  }
})();
`;

fs.writeFileSync(OUT_FILE, userscript, 'utf8');

const buf = fs.readFileSync(OUT_FILE);
const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
const sizeKB = (buf.length / 1024).toFixed(1);

console.log(`Built: ${OUT_FILE}`);
console.log(`Size : ${sizeKB} KB (${buf.length} bytes)`);
console.log(`SHA256: ${sha256}`);
