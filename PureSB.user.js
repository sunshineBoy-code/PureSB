// ==UserScript==
// @name         PureSB
// @namespace    https://github.com/sunshineBoy-code/PureSB
// @version      2.0.0
// @description  PureSB v2.0 — 面向 linux.sb（烧饼社区）的多风格主题美化引擎，内置 6 套高颜值皮肤、全屏宽屏视图、饼友备注标签与个人主页活跃热力图。
// @author       sunshineBoy-code
// @match        https://linux.sb/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAjeSURBVGhD5ZkJUFT3Hcc3nSRaoyhYCYkIHiBGQcUL8IjRJtFpJs10pqnTmc44udqYGXtk0s7ohAIVra0iEgIpKvUgJo1HPWKo0UTjVUBQjLrrwsLCsid77759u/uO3W/n/xZQ3ltxD40z6XfmM8zs+/9+/+/3v/+3vEMm+z/QY2q1Ok+v179ltVoLLRbLJpvNtvFBQeYgc5E5ydxiMxFr9+7dY0wm0/s0TbfhIYmm6XaTyVRIvIj9DSmVSrWCpmn1nc2CweB3yp0iXpRK5Uqxz7BSq9WrOY57KKbvBhHxpNFoVov9DpJcLn+e43mhIBAMxo1Y4uPRQMTzPBQKxQti34Lq6usTKI9XJwwMBOOGiOMDaGxsQcuVa+D5PhNhxkYKEUV59AcOHBgt9i/T6QyFwiqFKYwWMhXlofGbt3+HWbkFmDNvCX7/7jpYrA7hmHh8NBDpdIY/DzJfVFT0uNtNdfevGlmteCDaVl6FqVmzseTZF7Fk6QrkzMrD7j2fCseID3FNJBBvRG43pamoqBg2EEChUOSTA2SrcVwgLohUKjXmL3gWefnPYfGSF4QQM2fno6y8CsRDPPP0n1oKhaJgIIBOZ3hbWP0wBdHQv/prf/sepk3PRcHC5ShYtBz5BcuwaPHzOHe+AYFAaPXFtdFApNMZ1gwE0OuNxeRDluXjgujM2fPIzJqJeQsWY0H+UuQvXIbp2XNRWLQRtJcRAojrooVIrzeWDAQwmUybyIcMy8cMOcH8fhY/feVVZD0zC3PnLxJCzMrNw7If/wQ35G3C3me5gKQ2WoiMxt7SgQBGY+/GeAMQ1f5zH1InZCB3Tj7mzMnH3HkLkZmVg8qqneD40K+PuC4W+gJsGAhg6AvgZ7iYICeW0WQWDGdNm4mZs+Zjdm4epmbl4JWfrYJW1yucvOK6WBG20P0K0L8i69YX4cmUNMzInoPsnLkCmVOzcfDwcZBzm2wdcW2s3DWAj+Giwx9qdrX1OtLTM5GZmY1nps/G9Bm5mJCWgdfffAd2Fw2OD0pr40AawNAXwB8yFSkMGxD+s65a9SskJ6ciKytHICNjuhDi3IWmvq3DS2rjQQigvyOAri+A189FDN3X6PCRz5GY+CQmT5kmGJ86NVsIs259CWg/D4YLSmrjhUgbbwCWD8LpopCXvxjjksdj0uQsIcT48ZMwf/4iKNpCtxPkGyKnibg+HsIEMAoBaB8bMUTl2z/E8OEjkZY+BWnpGUiflImksSn4sHoX/FwQN291oKnlBrR6M/wsL0wu7hMLoQDG2AP0r8Krv/glRoxIQGrqRExIm4zEpGSsWPkyjGYn6k+dR0XVHlTv+Bi1ew/iulw1sILiftESd4D+JhtKN0MmkyE5+WkkJSVj9Oix+OI/X+GGohNbtu8QzNfUforqHftx6OiXsNhc8DKAx0/mIkEYSd9IkATo0YUCeLxMxJAt4XC68dprbyElJRUTJ2Zg69YPYHNQqN5Rhy3lNfigeg+qaupQ+dFefHb4CxhtHLw+GjSlg8cXCiLuGwlEGm2cASiaEX5hyEnaodagu8cgND719UW8X7IFf9/2D5RV7ER5Za3w90JTJ7ymYwgq8hC8OQ1852rQ9k54fEFJ73sRJoBBCEDR/qjxeFmwAYBc5ZKvt7xyFwpLtmDj3yqxeWs1SjdXYs8nJ2HSfQu0pgNXxgHX0oHWkeDa3gTlcoPy8pK+QxEKoL8doLsnFMDt8ccMaexjeFTX7MO7fypGycZyFJduw182VaD5uh688g2gMQFomQRcJaQgcPM5eCxquOmApN9QEHVp7nMAgp8NoE3VjeLSMvzhj8VYV/hXHD15BS7tSeBSItCQCjSlA80TgeZEcIpfg7Jb4aZ5Sa+huGsAF+WPGz8bRK/FiZarcijae+CgeARblgPnEoBLqUDDBKAhBcHLWaC1Z+CiWLg8jKTPUDzQAASPlwO55vIGAb96J3DqUeCbp4DzTwMXxwMXRoGRr4fLQcHl4SX190ISQN0XwEn57x90AC5nL4JnpgCnEoCvU4CzTwFnxyDQMA+U8QacHh5OipHW3gOizkEBuvsCuH33CT/sfoBpfQ84LgO+HAecTga+SgZOj4RXWQmHi5hhw9TeGyFAV5gADrfvvmD3Am7jNeDoKODzBKB+LHDyR0D9MHD/XQGnRSucG+K6SHnAARghAPfNy8ABGXAsETieBJwYDdQnwtN5CA43K4yT1kaGJEBHt04IYHd544SGzQdQqiPAfhlwaCTw79HAkTHAYRmYhtWw222wu9kwtZFDpOrSDgogPFYRD4waihijETg2A6h7BPhsJHBwFHBgGILHU+HquQi7m4Pd5ZPWRgFRR7f29mMVVadGeLBlc3ljx0nDSq4yWzYDu2TA/hHAJ08A/3pC+DZ8zethc3pgczOwkW9KXB8FRG2dmtsPtuTKjjXkosxKTMQKxcNuUiO4LxGo/QGwbzhQ90Ng7yPgj+XAYVTA6mKldTFAvCqUne8MBLjYdKXA7eVgd/slgyPFQvZ+60dApQyofQzY/Tiwh/yVwfNtFawuf4gwtdFAPFI+DpcvX104EGDt2ophGr25x8cGYXHQMWGmAZf8ELBdBtTIgF2PAtUysCeWwWbRw+JkJTWxQDxq9GbtoMfrRDeV6iKyt8x2GpZYcPhhcfrgP/HzUIgKGQJ1aXB2nIbFycDi8ElrooR4I7rV1lU8yDwReW2jNdgMDA+YbR5J8b3xwOxkYHZycCpPwnXtY9j0SuEzi90bZnx0EE/Em9ZgM971tWtjc+uLbpoRbjB6rR6hKGrsXvRSgMkD9Dp5YdUkY6KEeCGeiLempmsrxL4H6fIV+etODwMfB6GwlzR4mFg9ghcXzaD5qvwNsd+wutTY+pLJ6tKQ/UbuHywOr7TxA4bM2XfvAuKlsfn6S2KfQ6qsrCxJ1aUtNpgdHQ6KBUvea5HXUN8BZC4yp97s6FR1aUvKynYmif1FrJUrVw5rvaFcJG/vWnNLpSlRtPeUKts1Gx4EpDeZQ9muWUPmXLp06XCxn++d/gdTlrHb7iUj0QAAAABJRU5ErkJggg==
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
  const MAIN_CSS = "/* ==========================================================================\n   Linux.sb Apple UI — Inspired by Apple HIG (macOS Sequoia & iOS)\n   All rules scoped under html.lsb-apple-enabled for instant toggleable styling\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   1. Design Tokens & Accent Colors\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled {\n  /* Typography */\n  --lsb-font-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\",\n    \"PingFang SC\", \"Hiragino Sans GB\", \"Helvetica Neue\", \"Microsoft YaHei\", sans-serif;\n  --lsb-font-display: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\",\n    \"PingFang SC\", \"Hiragino Sans GB\", sans-serif;\n  --lsb-font-mono: \"SF Mono\", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n\n  /* Radii */\n  --lsb-radius-xl: 18px;\n  --lsb-radius-lg: 14px;\n  --lsb-radius-md: 10px;\n  --lsb-radius-sm: 8px;\n  --lsb-radius-pill: 9999px;\n\n  /* Motion */\n  --lsb-ease: cubic-bezier(0.25, 0.1, 0.25, 1);\n  --lsb-spring: cubic-bezier(0.22, 1, 0.36, 1);\n\n  /* Light Palette (Apple System Colors) */\n  --lsb-bg: #f5f5f7;\n  --lsb-bg-elevated: rgba(255, 255, 255, 0.88);\n  --lsb-bg-solid: #ffffff;\n  --lsb-bg-secondary: #f2f2f7;\n  --lsb-bg-tertiary: rgba(118, 118, 128, 0.10);\n  --lsb-bg-hover: rgba(118, 118, 128, 0.08);\n  --lsb-glass-nav: rgba(255, 255, 255, 0.72);\n  --lsb-glass-card: rgba(255, 255, 255, 0.82);\n\n  --lsb-text: #1d1d1f;\n  --lsb-text-secondary: #6e6e73;\n  --lsb-text-tertiary: #86868b;\n  --lsb-text-quaternary: #aeaeb2;\n\n  --lsb-border: rgba(0, 0, 0, 0.07);\n  --lsb-border-strong: rgba(0, 0, 0, 0.12);\n  --lsb-separator: rgba(60, 60, 67, 0.10);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);\n  --lsb-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.03), 0 8px 24px rgba(0, 0, 0, 0.045);\n  --lsb-shadow-float: 0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);\n  --lsb-shadow-segment: 0 1px 3px rgba(0, 0, 0, 0.10), 0 1px 1px rgba(0, 0, 0, 0.04);\n\n  /* Default Accent: Apple Blue */\n  --lsb-accent: #0071e3;\n  --lsb-accent-hover: #0077ed;\n  --lsb-accent-fg: #ffffff;\n  --lsb-accent-soft: rgba(0, 113, 227, 0.10);\n  --lsb-accent-ring: rgba(0, 113, 227, 0.28);\n  --lsb-nav-inset: rgba(255, 255, 255, 0.35);\n\n  /* Semantic Colors */\n  --lsb-green: #34c759;\n  --lsb-green-soft: rgba(52, 199, 89, 0.12);\n  --lsb-red: #ff3b30;\n  --lsb-red-soft: rgba(255, 59, 48, 0.12);\n  --lsb-orange: #ff9500;\n  --lsb-orange-soft: rgba(255, 149, 0, 0.12);\n\n  /* Map onto Linux.sb native CSS variables */\n  --bg: var(--lsb-bg) !important;\n  --panel: var(--lsb-bg-solid) !important;\n  --line: var(--lsb-border) !important;\n  --line-soft: var(--lsb-separator) !important;\n  --text: var(--lsb-text) !important;\n  --text-muted: var(--lsb-text-secondary) !important;\n  --text-subtle: var(--lsb-text-tertiary) !important;\n  --text-disabled: var(--lsb-text-quaternary) !important;\n  --brand: var(--lsb-accent) !important;\n  --brand-hover: var(--lsb-accent-hover) !important;\n  --brand-soft: var(--lsb-accent-soft) !important;\n  --success: var(--lsb-green) !important;\n  --success-soft: var(--lsb-green-soft) !important;\n  --danger: var(--lsb-red) !important;\n  --danger-soft: var(--lsb-red-soft) !important;\n  --warning: var(--lsb-orange) !important;\n  --warning-soft: var(--lsb-orange-soft) !important;\n  --info: var(--lsb-accent) !important;\n  --info-soft: var(--lsb-accent-soft) !important;\n  --focus-ring: var(--lsb-accent-ring) !important;\n  --radius: var(--lsb-radius-lg) !important;\n  --radius-sm: var(--lsb-radius-sm) !important;\n  --font-mono: var(--lsb-font-mono) !important;\n}\n\n/* Dark Mode Palette (auto-sync with linux.sb dark attributes or forced dark) */\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\n  --lsb-bg: #000000;\n  --lsb-bg-elevated: rgba(28, 28, 30, 0.88);\n  --lsb-bg-solid: #1c1c1e;\n  --lsb-bg-secondary: #2c2c2e;\n  --lsb-bg-tertiary: rgba(118, 118, 128, 0.24);\n  --lsb-bg-hover: rgba(255, 255, 255, 0.06);\n  --lsb-glass-nav: rgba(28, 28, 30, 0.72);\n  --lsb-glass-card: rgba(28, 28, 30, 0.80);\n\n  --lsb-text: #f5f5f7;\n  --lsb-text-secondary: #98989d;\n  --lsb-text-tertiary: #636366;\n  --lsb-text-quaternary: #48484a;\n\n  --lsb-border: rgba(255, 255, 255, 0.09);\n  --lsb-border-strong: rgba(255, 255, 255, 0.16);\n  --lsb-separator: rgba(255, 255, 255, 0.08);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.35);\n  --lsb-shadow-card: 0 2px 6px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.45);\n  --lsb-shadow-float: 0 8px 28px rgba(0, 0, 0, 0.55);\n  --lsb-shadow-segment: 0 2px 6px rgba(0, 0, 0, 0.45);\n\n  --lsb-accent: #0a84ff;\n  --lsb-accent-hover: #409cff;\n  --lsb-accent-fg: #ffffff;\n  --lsb-accent-soft: rgba(10, 132, 255, 0.18);\n  --lsb-accent-ring: rgba(10, 132, 255, 0.36);\n  --lsb-nav-inset: rgba(255, 255, 255, 0.06);\n\n  --lsb-green: #30d158;\n  --lsb-green-soft: rgba(48, 209, 88, 0.18);\n  --lsb-red: #ff453a;\n  --lsb-red-soft: rgba(255, 69, 58, 0.18);\n  --lsb-orange: #ff9f0a;\n  --lsb-orange-soft: rgba(255, 159, 10, 0.18);\n\n  color-scheme: dark;\n}\n\n/* Default Desktop Balance: align top bar + (left-fixed sidebar + main content) to the EXACT same left & right edges */\nhtml.lsb-apple-enabled .top .bar {\n  padding-left: 12px !important;\n  padding-right: 12px !important;\n  box-sizing: border-box !important;\n}\n\n@media (min-width: 1536px) {\n  html.lsb-apple-enabled:has(.forum-enhancements-left-fixed) .top .bar {\n    max-width: calc(var(--forum-enhancements-page-width, 1200px) + 176px) !important;\n    padding-left: 0 !important;\n    padding-right: 0 !important;\n    box-sizing: border-box !important;\n  }\n\n  html.lsb-apple-enabled main.wrap:has(.forum-enhancements-left-fixed) {\n    max-width: calc(var(--forum-enhancements-page-width, 1200px) + 176px) !important;\n    padding-left: 176px !important;\n    padding-right: 0 !important;\n    box-sizing: border-box !important;\n  }\n\n  html.lsb-apple-enabled .forum-enhancements-left-fixed {\n    left: max(12px, calc((100vw - var(--forum-enhancements-page-width, 1200px) - 176px) / 2)) !important;\n  }\n}\n\n/* Full-Width Fluid Mode (100% viewport adaptation across ALL pages, exact 16px left & right alignment) */\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] {\n  --forum-enhancements-page-width: calc(100vw - 32px) !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .top {\n  padding-left: 0 !important;\n  padding-right: 0 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar {\n  max-width: 100% !important;\n  width: 100% !important;\n  padding-left: 16px !important;\n  padding-right: 16px !important;\n  box-sizing: border-box !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] main.wrap {\n  max-width: 100% !important;\n  width: 100% !important;\n  padding-left: 16px !important;\n  padding-right: 16px !important;\n  box-sizing: border-box !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-enhancements-page-content,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .home-shell,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-layout,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-main,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .search-page .forum-main,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .main-panel,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .meilisearch-search-page,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .invite-center-page,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .gacha-center-page,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .gacha-profile-page,\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-oauth-workspace {\n  max-width: 100% !important;\n  width: 100% !important;\n  box-sizing: border-box !important;\n}\n\n@media (min-width: 1536px) {\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] {\n    --forum-enhancements-page-width: calc(100vw - 210px) !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] main.wrap:has(.forum-enhancements-left-fixed) {\n    padding-left: 194px !important;\n    padding-right: 16px !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-enhancements-left-fixed {\n    left: 16px !important;\n  }\n}\n\n@media (min-width: 1024px) {\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-layout.forum-layout-has-sidebar {\n    grid-template-columns: minmax(0, 1fr) 256px !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] aside.sidebar {\n    width: 256px !important;\n  }\n\n  /* Wide mode top bar: place search box right between Brand (left) and Top Menu (right) */\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar {\n    position: relative !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: space-between !important;\n    gap: 16px !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-left,\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-right {\n    display: contents !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .brand {\n    order: 1 !important;\n    flex-shrink: 0 !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form {\n    order: 2 !important;\n    margin: 0 auto !important;\n    width: min(480px, 36vw) !important;\n    max-width: 640px !important;\n    height: 36px !important;\n    flex: 0 1 480px !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form input[type=\"search\"] {\n    width: 100% !important;\n    flex: 1 1 auto !important;\n    font-size: 14px !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-left-actions {\n    order: 3 !important;\n    margin-left: auto !important;\n    flex-shrink: 0 !important;\n  }\n\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-action-group-after-search {\n    order: 4 !important;\n    flex-shrink: 0 !important;\n  }\n}\n\n/* True viewport-center alignment for the search box on >=1440px screens */\n@media (min-width: 1440px) {\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form {\n    position: absolute !important;\n    left: 50% !important;\n    top: 50% !important;\n    transform: translate(-50%, -50%) !important;\n    margin: 0 !important;\n    width: min(600px, 38vw) !important;\n    max-width: 640px !important;\n    height: 36px !important;\n    z-index: 2 !important;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   2. Base Typography & Canvas\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled,\nhtml.lsb-apple-enabled body {\n  font-family: var(--lsb-font-sans) !important;\n  background-color: var(--lsb-bg) !important;\n  color: var(--lsb-text) !important;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n  text-rendering: optimizeLegibility;\n}\n\nhtml.lsb-apple-enabled a {\n  transition: color 0.18s var(--lsb-ease), background-color 0.18s var(--lsb-ease),\n    border-color 0.18s var(--lsb-ease), transform 0.18s var(--lsb-ease);\n}\n\nhtml.lsb-apple-enabled ::selection {\n  background: var(--lsb-accent-soft);\n  color: var(--lsb-accent);\n}\n\n/* --------------------------------------------------------------------------\n   3. Translucent Sticky Navigation Bar (.top > .bar)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .top {\n  position: sticky !important;\n  top: 0 !important;\n  z-index: 900 !important;\n  background: var(--lsb-glass-nav) !important;\n  border-bottom: 1px solid var(--lsb-border) !important;\n  box-shadow: 0 1px 0 var(--lsb-nav-inset) inset, var(--lsb-shadow-sm) !important;\n  transition: background-color 0.25s var(--lsb-ease);\n}\n\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .top {\n  -webkit-backdrop-filter: saturate(180%) blur(20px) !important;\n  backdrop-filter: saturate(180%) blur(20px) !important;\n}\n\nhtml.lsb-apple-enabled .top .bar {\n  height: 54px !important;\n  gap: 14px;\n}\n\nhtml.lsb-apple-enabled .top .brand {\n  font-family: var(--lsb-font-display) !important;\n  font-weight: 700 !important;\n  letter-spacing: -0.02em;\n  color: var(--lsb-text) !important;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-top-menu {\n  gap: 4px !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-top-menu a.forum-link,\nhtml.lsb-apple-enabled .top .bar-left-actions a {\n  padding: 6px 11px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  font-size: 13.5px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-top-menu a.forum-link:hover,\nhtml.lsb-apple-enabled .top .bar-left-actions a:hover {\n  color: var(--lsb-text) !important;\n  background: var(--lsb-bg-hover) !important;\n}\n\n/* Spotlight-style Search Bar */\nhtml.lsb-apple-enabled form.meilisearch-search-top-form {\n  width: 220px !important;\n  height: 34px !important;\n  background: var(--lsb-bg-tertiary) !important;\n  border: 1px solid transparent !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  padding: 2px 6px 2px 14px !important;\n  transition: background-color 0.2s var(--lsb-ease), border-color 0.2s var(--lsb-ease),\n    box-shadow 0.2s var(--lsb-ease), width 0.25s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled form.meilisearch-search-top-form:focus-within {\n  background: var(--lsb-bg-solid) !important;\n  border-color: var(--lsb-accent) !important;\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled form.meilisearch-search-top-form input[type=\"search\"] {\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  color: var(--lsb-text) !important;\n  font-size: 13.5px !important;\n  outline: none !important;\n}\n\nhtml.lsb-apple-enabled form.meilisearch-search-top-form input[type=\"search\"]::placeholder {\n  color: var(--lsb-text-tertiary) !important;\n}\n\nhtml.lsb-apple-enabled form.meilisearch-search-top-form button[type=\"submit\"] {\n  border-radius: var(--lsb-radius-pill) !important;\n  border: none !important;\n  background: transparent !important;\n  color: var(--lsb-text-secondary) !important;\n  transition: background-color 0.18s var(--lsb-ease), color 0.18s var(--lsb-ease) !important;\n}\n\n/* Hide native top-bar color scheme toggle (managed via PureSB popup instead) */\nhtml.lsb-apple-enabled a.color-scheme-top-link,\nhtml.lsb-apple-enabled .color-scheme-top-link {\n  display: none !important;\n}\n\n/* --------------------------------------------------------------------------\n   4. Main Layout & macOS Floating Cards\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled main.wrap {\n  padding-top: 18px !important;\n  padding-bottom: 40px !important;\n}\n\n/* .home-shell is the native padded outer container (24px padding) */\nhtml.lsb-apple-enabled .home-shell {\n  background: var(--lsb-bg-solid) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-xl) !important;\n  box-shadow: var(--lsb-shadow-card) !important;\n  padding: 22px 24px !important;\n}\n\n@media (max-width: 720px) {\n  html.lsb-apple-enabled .home-shell {\n    padding: 16px 14px !important;\n    border-radius: var(--lsb-radius-lg) !important;\n  }\n}\n\n/* Keep .main-panel borderless & unboxed inside .home-shell so subpages\n   (邀请中心 / 称号中心 / 应用接入 / 登录页) never hug a 0px-padded border */\nhtml.lsb-apple-enabled .main-panel {\n  background: transparent !important;\n  border: none !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\nhtml.lsb-apple-enabled .card,\nhtml.lsb-apple-enabled .sidebar-card,\nhtml.lsb-apple-enabled .forum-enhancements-left-navigation,\nhtml.lsb-apple-enabled .reply-panel,\nhtml.lsb-apple-enabled .topic-form-panel {\n  background: var(--lsb-bg-solid) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-xl) !important;\n  box-shadow: var(--lsb-shadow-card) !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel,\nhtml.lsb-apple-enabled .topic-form-panel {\n  padding: 18px 20px !important;\n}\n\n/* Secondary cards inside subpages (邀请中心 / 称号中心 / 应用接入) */\nhtml.lsb-apple-enabled .form-panel,\nhtml.lsb-apple-enabled .gacha-market-section,\nhtml.lsb-apple-enabled .gacha-forge-panel,\nhtml.lsb-apple-enabled .gacha-recycle-panel,\nhtml.lsb-apple-enabled .gacha-recipe-panel,\nhtml.lsb-apple-enabled .forum-oauth-client,\nhtml.lsb-apple-enabled .invite-center-admin-panel {\n  border-radius: var(--lsb-radius-lg) !important;\n  border-color: var(--lsb-border) !important;\n}\n\n/* Topic bottom \"推荐节点\" card with proper inner padding */\nhtml.lsb-apple-enabled .node-popular {\n  margin-top: 20px !important;\n  padding: 16px 18px !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  box-shadow: none !important;\n}\n\nhtml.lsb-apple-enabled .node-popular .node-popular-link {\n  background: var(--lsb-bg-solid) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  padding: 5px 12px !important;\n  box-shadow: var(--lsb-shadow-sm);\n}\n\nhtml.lsb-apple-enabled .node-popular .node-popular-link:hover {\n  border-color: var(--lsb-accent) !important;\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .sidebar-card,\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .forum-enhancements-left-navigation {\n  background: var(--lsb-glass-card) !important;\n  -webkit-backdrop-filter: saturate(160%) blur(16px);\n  backdrop-filter: saturate(160%) blur(16px);\n}\n\n/* --------------------------------------------------------------------------\n   5. Left Sidebar — macOS Finder / System Settings Style\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .forum-enhancements-left-fixed {\n  top: 73px !important;\n  max-height: calc(100dvh - 85px) !important;\n  width: 164px !important;\n  gap: 12px !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation {\n  padding: 0 !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation ul {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 6px !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li {\n  border-bottom: none !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a {\n  display: flex !important;\n  align-items: center !important;\n  gap: 6px !important;\n  border-radius: var(--lsb-radius-md) !important;\n  padding: 6px 8px !important;\n  min-height: 30px !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n  border: none !important;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a:hover {\n  background: var(--lsb-bg-hover) !important;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a.active,\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li.active > a {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  font-weight: 600 !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-dot {\n  width: 6px !important;\n  height: 6px !important;\n  flex: 0 0 6px !important;\n  border-radius: 50% !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-name {\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-count {\n  flex: 0 0 auto !important;\n  margin-left: auto !important;\n  font-size: 11px !important;\n  font-variant-numeric: tabular-nums;\n  padding: 1px 5px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-text-tertiary) !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements,\nhtml.lsb-apple-enabled .daily_star_card {\n  border-radius: var(--lsb-radius-lg) !important;\n}\n\nhtml.lsb-apple-enabled .daily_star_card .quick-wrap {\n  padding: 12px 10px !important;\n}\n\nhtml.lsb-apple-enabled .daily_star_user {\n  display: flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  min-width: 0 !important;\n  border-radius: var(--lsb-radius-md) !important;\n  padding: 4px !important;\n  margin: 6px -4px 0 !important;\n}\n\nhtml.lsb-apple-enabled .daily_star_user:hover {\n  background: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled .daily_star_info {\n  min-width: 0 !important;\n  flex: 1 1 auto !important;\n}\n\nhtml.lsb-apple-enabled .daily_star_info strong {\n  display: block !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n  line-height: 1.35 !important;\n}\n\n/* Focus mode: optionally hide left star/announcement widgets */\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .forum-enhancements-left-announcements,\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .daily_star_card,\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .forum-enhancements-left-fixed > .card {\n  display: none !important;\n}\n\n/* --------------------------------------------------------------------------\n   6. Homepage Toolbar — Clean Apple Pill Tabs\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .topic-toolbar {\n  padding: 0 0 12px !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n  background: transparent !important;\n}\n\nhtml.lsb-apple-enabled .topic-toolbar .tab-bar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\nhtml.lsb-apple-enabled .topic-toolbar a.tab {\n  border-radius: var(--lsb-radius-sm) !important;\n  padding: 5px 11px !important;\n  margin-left: 0 !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n  border: 1px solid transparent !important;\n  background: transparent !important;\n  transition: all 0.18s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .topic-toolbar a.tab:hover {\n  color: var(--lsb-text) !important;\n  background: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled .topic-toolbar a.tab.active,\nhtml.lsb-apple-enabled .topic-toolbar a.tab[aria-current=\"page\"] {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  font-weight: 600 !important;\n}\n\n/* --------------------------------------------------------------------------\n   7. Topic List — Clean Spacing, Soft Hover & Pill Metadata\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled ul.post-list {\n  padding: 4px 0 !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list > li.post-item {\n  padding: 14px 12px !important;\n  margin: 0 -12px !important;\n  border-radius: var(--lsb-radius-md) !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n  transition: background-color 0.18s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list > li.post-item:last-child {\n  border-bottom: none !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list > li.post-item:hover {\n  background-color: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list > li.post-item.topic-pinned {\n  background-color: transparent !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list > li.post-item.topic-pinned:hover {\n  background-color: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled .post-avatar {\n  border-radius: 50% !important;\n  background: var(--lsb-bg-tertiary) !important;\n  overflow: visible !important;\n}\n\nhtml.lsb-apple-enabled .post-avatar .avatar-profile-link,\nhtml.lsb-apple-enabled .user-avatar-big,\nhtml.lsb-apple-enabled .daily_star_avatar {\n  border-radius: 50% !important;\n}\n\nhtml.lsb-apple-enabled .dog_logic-forum-frame {\n  --dog_logic-frame-radius: 50% !important;\n  border-radius: 50% !important;\n}\n\nhtml.lsb-apple-enabled .post-avatar img.avatar-img,\nhtml.lsb-apple-enabled .user-avatar-big img.avatar-img,\nhtml.lsb-apple-enabled .daily_star_avatar img.avatar-img {\n  width: 100% !important;\n  height: 100% !important;\n  object-fit: cover !important;\n  border-radius: 50% !important;\n  box-shadow: 0 0 0 1px var(--lsb-border), var(--lsb-shadow-sm) !important;\n  transition: transform 0.2s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .online-users-host .online-users-dot {\n  right: 0 !important;\n  bottom: 0 !important;\n  border: 2px solid var(--lsb-bg-solid) !important;\n  background: var(--lsb-green) !important;\n  z-index: 2 !important;\n}\n\nhtml.lsb-apple-enabled .post-avatar a:hover img.avatar-img {\n  transform: scale(1.06);\n}\n\nhtml.lsb-apple-enabled .post-title-row a.post-title {\n  font-family: var(--lsb-font-display) !important;\n  font-size: 15.5px !important;\n  font-weight: 600 !important;\n  letter-spacing: -0.01em;\n  line-height: 1.45 !important;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled .post-title-row a.post-title:hover {\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .post-title-row a.post-title:visited {\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled .post-meta {\n  display: flex !important;\n  align-items: center !important;\n  flex-wrap: wrap !important;\n  gap: 6px 8px !important;\n  margin-top: 6px !important;\n  font-size: 12.5px !important;\n  line-height: 1.4 !important;\n  color: var(--lsb-text-tertiary) !important;\n}\n\nhtml.lsb-apple-enabled .post-meta span:not(.node-list-tags),\nhtml.lsb-apple-enabled .post-meta a {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 3px !important;\n  vertical-align: middle !important;\n  line-height: 1.4 !important;\n}\n\nhtml.lsb-apple-enabled .post-meta svg.meta-icon {\n  flex-shrink: 0 !important;\n  vertical-align: middle !important;\n}\n\nhtml.lsb-apple-enabled a.post-forum-badge,\nhtml.lsb-apple-enabled span.topic-badge,\nhtml.lsb-apple-enabled .node-topic-tags a,\nhtml.lsb-apple-enabled .user-uid-badge,\nhtml.lsb-apple-enabled .topic-op-badge {\n  border-radius: var(--lsb-radius-pill) !important;\n  padding: 2px 9px !important;\n  font-size: 11.5px !important;\n  font-weight: 500 !important;\n  border: none !important;\n}\n\nhtml.lsb-apple-enabled a.post-forum-badge {\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled a.post-forum-badge:hover {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled span.topic-badge.pinned {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  font-weight: 600 !important;\n}\n\nhtml.lsb-apple-enabled .post-list-stats {\n  display: grid !important;\n  grid-template-columns: repeat(2, minmax(46px, auto)) !important;\n  flex: 0 0 auto !important;\n  align-self: center !important;\n  gap: 10px !important;\n  text-align: center !important;\n  font-variant-numeric: tabular-nums;\n  font-size: 12px !important;\n  color: var(--lsb-text-tertiary) !important;\n}\n\nhtml.lsb-apple-enabled .post-list-stats > span {\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 2px !important;\n  line-height: 1.3 !important;\n  white-space: nowrap !important;\n}\n\nhtml.lsb-apple-enabled .post-list-stats strong {\n  display: block !important;\n  min-width: 28px;\n  padding: 1px 8px;\n  border-radius: var(--lsb-radius-pill);\n  background: var(--lsb-bg-tertiary);\n  color: var(--lsb-accent) !important;\n  font-size: 12.5px !important;\n  font-weight: 600 !important;\n  line-height: 1.4 !important;\n}\n\n/* --------------------------------------------------------------------------\n   8. Topic Detail Page — Apple Newsroom / Notes Reading Experience\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .main-panel > .breadcrumb {\n  padding: 0 0 10px !important;\n  font-size: 12.5px !important;\n  color: var(--lsb-text-tertiary) !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n}\n\nhtml.lsb-apple-enabled .post-topic-title {\n  padding: 16px 0 14px !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n}\n\nhtml.lsb-apple-enabled h1.post-content-title {\n  font-family: var(--lsb-font-display) !important;\n  font-size: 22px !important;\n  font-weight: 700 !important;\n  letter-spacing: -0.022em !important;\n  line-height: 1.35 !important;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry:not(.quote-threads-child):not(.quick-reply-new-reply):not(.post-highlight) {\n  padding: 18px 0 !important;\n  margin: 0 !important;\n  border-radius: 0 !important;\n}\n\n/* Newly posted reply & highlighted reply — keep generous inner padding so avatar & text never hug left border */\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quick-reply-new-reply:not(.quote-threads-child),\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.post-highlight:not(.quote-threads-child) {\n  margin: 10px 0 !important;\n  padding: 16px 18px !important;\n  border: 1px solid var(--lsb-accent-ring) !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  background: var(--lsb-accent-soft) !important;\n}\n\n/* Nested / threaded replies (.quote-threads-child) — soft indented Apple sub-card */\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child,\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.quick-reply-new-reply {\n  margin: 6px 0 8px 42px !important;\n  padding: 12px 16px !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-md) !important;\n  background: var(--lsb-bg-secondary) !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.quick-reply-new-reply {\n  border-color: var(--lsb-accent-ring) !important;\n  background: var(--lsb-accent-soft) !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child::before {\n  display: none !important;\n}\n\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.post-highlight {\n  background: var(--lsb-accent-soft) !important;\n  border-color: var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled .quote-threads-toggle-row {\n  margin: 2px 0 10px 42px !important;\n  padding: 4px 0 6px 4px !important;\n  border-left: none !important;\n}\n\n@media (max-width: 720px) {\n  html.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child,\n  html.lsb-apple-enabled .quote-threads-toggle-row {\n    margin-left: 20px !important;\n  }\n}\n\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry:hover {\n  background-color: transparent !important;\n}\n\nhtml.lsb-apple-enabled .post-content {\n  font-size: 15px !important;\n  line-height: 1.78 !important;\n  letter-spacing: -0.005em;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled .post-content p {\n  margin: 0.85em 0 !important;\n}\n\nhtml.lsb-apple-enabled .post-content a {\n  color: var(--lsb-accent) !important;\n  text-decoration: none;\n  border-bottom: 1px solid transparent;\n}\n\nhtml.lsb-apple-enabled .post-content a:hover {\n  border-bottom-color: var(--lsb-accent);\n}\n\nhtml.lsb-apple-enabled .post-content blockquote {\n  margin: 14px 0 !important;\n  padding: 12px 16px !important;\n  border-left: 3.5px solid var(--lsb-accent) !important;\n  border-radius: 0 var(--lsb-radius-md) var(--lsb-radius-md) 0 !important;\n  background: var(--lsb-bg-secondary) !important;\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled .post-content pre {\n  padding: 16px 18px !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  background: #1d1d1f !important;\n  color: #f5f5f7 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  font-family: var(--lsb-font-mono) !important;\n  font-size: 13px !important;\n  line-height: 1.6 !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);\n}\n\nhtml.lsb-apple-enabled .post-content :not(pre) > code {\n  padding: 2px 6px !important;\n  border-radius: 6px !important;\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-accent) !important;\n  font-family: var(--lsb-font-mono) !important;\n  font-size: 0.88em !important;\n}\n\nhtml.lsb-apple-enabled .post-content img {\n  border-radius: var(--lsb-radius-md) !important;\n  box-shadow: var(--lsb-shadow-sm);\n}\n\nhtml.lsb-apple-enabled .markdown-table-wrap {\n  border-radius: var(--lsb-radius-md) !important;\n  border: 1px solid var(--lsb-border) !important;\n  overflow: hidden;\n}\n\nhtml.lsb-apple-enabled .replies-login-visible,\nhtml.lsb-apple-enabled .reply-login-box {\n  border-radius: var(--lsb-radius-lg) !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  padding: 20px !important;\n}\n\n/* --------------------------------------------------------------------------\n   9. Right Sidebar — Apple Account Card, macOS Grouped Menu & Daily Hot Topics\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled aside.sidebar {\n  gap: 14px !important;\n}\n\n/* User Card: Apple Account Overview & macOS System Settings Grouped Menu */\nhtml.lsb-apple-enabled .user-card .user-wrap {\n  padding: 16px 14px 12px !important;\n}\n\nhtml.lsb-apple-enabled .user-follow-panel-info {\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: 12px !important;\n  padding: 11px 12px !important;\n  gap: 8px 10px !important;\n  margin: 12px 0 14px !important;\n}\n\nhtml.lsb-apple-enabled .user-follow-panel-info > a:hover {\n  color: var(--lsb-accent) !important;\n}\n\n/* macOS System Settings style grouped sections inside .user-links */\nhtml.lsb-apple-enabled .user-links.lsb-macos-grouped {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 10px !important;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-title {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  color: var(--lsb-text-tertiary);\n  padding: 0 6px;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 2px;\n  padding: 3px;\n  background: var(--lsb-bg-secondary);\n  border: 1px solid var(--lsb-border);\n  border-radius: 12px;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a {\n  position: relative !important;\n  display: flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  min-height: 30px !important;\n  padding: 4px 5px !important;\n  border-radius: 8px !important;\n  font-size: 12px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n  white-space: nowrap !important;\n  overflow: visible !important;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    box-shadow 0.16s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:has(.notify-badge) {\n  gap: 3px !important;\n  padding: 4px 4px !important;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:hover {\n  background: var(--lsb-bg-solid) !important;\n  color: var(--lsb-accent) !important;\n  box-shadow: var(--lsb-shadow-sm) !important;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a svg.meta-icon {\n  flex-shrink: 0 !important;\n  width: 13px !important;\n  height: 13px !important;\n  opacity: 0.78;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:hover svg.meta-icon {\n  opacity: 1;\n}\n\nhtml.lsb-apple-enabled .lsb-menu-group-box > a .notify-badge {\n  margin-left: auto !important;\n  flex-shrink: 0 !important;\n  min-width: 16px !important;\n  height: 16px !important;\n  padding: 0 4px !important;\n  font-size: 10px !important;\n  line-height: 16px !important;\n  box-shadow: 0 2px 6px rgba(255, 59, 48, 0.28) !important;\n}\n\nhtml.lsb-apple-enabled .card.sidebar-card {\n  border-radius: var(--lsb-radius-xl) !important;\n  overflow: hidden;\n}\n\n/* Daily Hot Topics: iOS 3-segment control for 24小时 / 36小时 / 一周 */\nhtml.lsb-apple-enabled .daily-hot-topics-card .quick-wrap {\n  padding: 14px !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-tabs {\n  display: grid !important;\n  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\n  gap: 3px !important;\n  padding: 3px !important;\n  margin: 0 0 10px !important;\n  background: var(--lsb-bg-tertiary) !important;\n  border-radius: var(--lsb-radius-md) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab {\n  margin-left: 0 !important;\n  padding: 4px 2px !important;\n  border: none !important;\n  border-radius: 7px !important;\n  background: transparent !important;\n  color: var(--lsb-text-secondary) !important;\n  font-size: 12px !important;\n  font-weight: 500 !important;\n  line-height: 1.4 !important;\n  text-align: center !important;\n  white-space: nowrap !important;\n  transition: all 0.18s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab:hover {\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab.active {\n  background: var(--lsb-bg-solid) !important;\n  color: var(--lsb-text) !important;\n  font-weight: 600 !important;\n  box-shadow: var(--lsb-shadow-segment) !important;\n}\n\nhtml.lsb-apple-enabled .card.sidebar-card.sidebar-promotions-card {\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  border-radius: 0 !important;\n  overflow: visible !important;\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button {\n  width: 100% !important;\n  min-height: 32px !important;\n  margin-bottom: 8px !important;\n  padding: 6px 12px !important;\n  border-radius: var(--lsb-radius-md) !important;\n  background: var(--lsb-bg-solid) !important;\n  border: 1px solid var(--lsb-border) !important;\n  color: var(--lsb-text-secondary) !important;\n  font-size: 12px !important;\n  font-weight: 500 !important;\n  box-shadow: var(--lsb-shadow-sm) !important;\n  transition: background-color 0.16s var(--lsb-ease), border-color 0.16s var(--lsb-ease),\n    color 0.16s var(--lsb-ease), box-shadow 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:hover {\n  background: var(--lsb-accent-soft) !important;\n  border-color: var(--lsb-accent) !important;\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:active {\n  transform: scale(0.98) !important;\n}\n\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:focus-visible {\n  outline: none !important;\n  border-color: var(--lsb-accent) !important;\n  box-shadow: 0 0 0 3px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled .sidebar-promotions-card img,\nhtml.lsb-apple-enabled .sidebar-promotions-card a {\n  border-radius: var(--lsb-radius-md) !important;\n  overflow: hidden;\n}\n\nhtml.lsb-apple-enabled[data-lsb-hide-promo=\"on\"] section.sidebar-promotions-card,\nhtml.lsb-apple-enabled[data-lsb-hide-promo=\"on\"] .sidebar-promotions-card {\n  display: none !important;\n}\n\n/* --------------------------------------------------------------------------\n   10. Buttons, Inputs & Pagination — Apple Pill & Rounded Controls\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .btn,\nhtml.lsb-apple-enabled .btn-post,\nhtml.lsb-apple-enabled .topic-toolbar .tab-post,\nhtml.lsb-apple-enabled .side-auth a,\nhtml.lsb-apple-enabled .app-experience-reply-submit {\n  border-radius: var(--lsb-radius-pill) !important;\n  font-weight: 500 !important;\n  letter-spacing: -0.01em;\n  transition: transform 0.14s var(--lsb-spring), background-color 0.18s var(--lsb-ease),\n    box-shadow 0.18s var(--lsb-ease), opacity 0.18s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .btn:active,\nhtml.lsb-apple-enabled .btn-post:active,\nhtml.lsb-apple-enabled .side-auth a:active {\n  transform: scale(0.97) !important;\n}\n\nhtml.lsb-apple-enabled .btn:not(.alt):not(.danger),\nhtml.lsb-apple-enabled .btn-post,\nhtml.lsb-apple-enabled .topic-toolbar .tab-post,\nhtml.lsb-apple-enabled .side-auth a:first-child {\n  background: var(--lsb-accent) !important;\n  color: var(--lsb-accent-fg, #ffffff) !important;\n  border-color: transparent !important;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08) !important;\n}\n\nhtml.lsb-apple-enabled .btn:not(.alt):not(.danger):hover,\nhtml.lsb-apple-enabled .btn-post:hover,\nhtml.lsb-apple-enabled .topic-toolbar .tab-post:hover,\nhtml.lsb-apple-enabled .side-auth a:first-child:hover {\n  background: var(--lsb-accent-hover) !important;\n  box-shadow: 0 4px 12px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled .btn.alt,\nhtml.lsb-apple-enabled .side-auth a:not(:first-child) {\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-text) !important;\n  border: 1px solid transparent !important;\n}\n\nhtml.lsb-apple-enabled .btn.alt:hover,\nhtml.lsb-apple-enabled .side-auth a:not(:first-child):hover {\n  background: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled .btn.danger,\nhtml.lsb-apple-enabled button.danger {\n  background: var(--lsb-red) !important;\n  color: #ffffff !important;\n  border-color: transparent !important;\n}\n\n/* Inputs & Unified macOS-style Reply Editor (.nb-editor-field) */\nhtml.lsb-apple-enabled input[type=\"text\"],\nhtml.lsb-apple-enabled input[type=\"password\"],\nhtml.lsb-apple-enabled input[type=\"email\"],\nhtml.lsb-apple-enabled textarea,\nhtml.lsb-apple-enabled select {\n  border-radius: var(--lsb-radius-md) !important;\n  border: 1px solid var(--lsb-border-strong) !important;\n  background: var(--lsb-bg-solid) !important;\n  color: var(--lsb-text) !important;\n  transition: border-color 0.18s var(--lsb-ease), box-shadow 0.18s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled input[type=\"text\"]:focus,\nhtml.lsb-apple-enabled input[type=\"password\"]:focus,\nhtml.lsb-apple-enabled input[type=\"email\"]:focus,\nhtml.lsb-apple-enabled textarea:focus,\nhtml.lsb-apple-enabled select:focus {\n  border-color: var(--lsb-accent) !important;\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\n  outline: none !important;\n}\n\n/* Seamless two-part NB Editor (top toolbar + bottom textarea without double borders or seam gap) */\nhtml.lsb-apple-enabled .nb-editor {\n  border: none !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor-bar {\n  padding: 6px 8px !important;\n  gap: 3px !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border-strong) !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n  border-radius: var(--lsb-radius-md) var(--lsb-radius-md) 0 0 !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn {\n  border-radius: 7px !important;\n  color: var(--lsb-text-secondary) !important;\n  transition: background-color 0.15s var(--lsb-ease), color 0.15s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn:hover,\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn.nb-editor-btn-active {\n  background: var(--lsb-bg-solid) !important;\n  border-color: var(--lsb-border) !important;\n  color: var(--lsb-accent) !important;\n  box-shadow: var(--lsb-shadow-sm);\n}\n\nhtml.lsb-apple-enabled .nb-editor-field textarea[name=\"body\"] {\n  border-top: none !important;\n  border-radius: 0 0 var(--lsb-radius-md) var(--lsb-radius-md) !important;\n  padding: 12px 14px !important;\n  min-height: 124px !important;\n  background: var(--lsb-bg-solid) !important;\n  line-height: 1.72 !important;\n  font-size: 14.5px !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor-field textarea[name=\"body\"]:focus {\n  border-color: var(--lsb-border-strong) !important;\n  box-shadow: inset 0 0 0 1.5px var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor-preview {\n  border: 1px solid var(--lsb-border-strong) !important;\n  border-top: none !important;\n  border-radius: 0 0 var(--lsb-radius-md) var(--lsb-radius-md) !important;\n  background: var(--lsb-bg-solid) !important;\n}\n\nhtml.lsb-apple-enabled .nb-editor-panel {\n  border-radius: var(--lsb-radius-lg) !important;\n  border: 1px solid var(--lsb-border) !important;\n  background: var(--lsb-glass-nav) !important;\n  box-shadow: var(--lsb-shadow-float) !important;\n  -webkit-backdrop-filter: saturate(180%) blur(20px);\n  backdrop-filter: saturate(180%) blur(20px);\n}\n\nhtml.lsb-apple-enabled .attachment-drop-float {\n  border-radius: var(--lsb-radius-sm) !important;\n  border: 1px solid var(--lsb-border) !important;\n  background: var(--lsb-bg-secondary) !important;\n  color: var(--lsb-text-secondary) !important;\n  box-shadow: var(--lsb-shadow-sm);\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    border-color 0.16s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .attachment-drop-float:hover {\n  background: var(--lsb-accent-soft) !important;\n  border-color: var(--lsb-accent) !important;\n  color: var(--lsb-accent) !important;\n}\n\n/* Reply panel header, @mention link & primary submit button */\nhtml.lsb-apple-enabled .reply-panel-head {\n  border-bottom: 1px solid var(--lsb-separator) !important;\n  margin-bottom: 12px !important;\n  padding-bottom: 10px !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel-head h3 {\n  font-family: var(--lsb-font-display) !important;\n  font-size: 16px !important;\n  font-weight: 600 !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel-head .reply-status {\n  padding: 2px 10px !important;\n  font-size: 12px !important;\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled .quick-reply-actions {\n  margin-top: 4px;\n}\n\nhtml.lsb-apple-enabled .quick-reply-mention {\n  padding: 5px 12px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-bg-tertiary) !important;\n  color: var(--lsb-text-secondary) !important;\n  font-size: 12.5px !important;\n  font-weight: 500 !important;\n  text-decoration: none !important;\n}\n\nhtml.lsb-apple-enabled .quick-reply-mention:hover {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"],\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"],\nhtml.lsb-apple-enabled .quick-reply-main-action button {\n  min-width: 88px !important;\n  height: 34px !important;\n  padding: 0 18px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  border: none !important;\n  background: var(--lsb-accent) !important;\n  color: var(--lsb-accent-fg, #ffffff) !important;\n  font-size: 13.5px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08) !important;\n  transition: background-color 0.16s var(--lsb-ease), box-shadow 0.16s var(--lsb-ease),\n    transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"]:hover,\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"]:hover,\nhtml.lsb-apple-enabled .quick-reply-main-action button:hover {\n  background: var(--lsb-accent-hover) !important;\n  box-shadow: 0 4px 12px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"]:active,\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"]:active,\nhtml.lsb-apple-enabled .quick-reply-main-action button:active {\n  transform: scale(0.96) !important;\n}\n\nhtml.lsb-apple-enabled .quick-reply-main-action input[type=\"text\"] {\n  flex: 1 1 auto !important;\n  height: 34px !important;\n  padding: 0 14px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  font-size: 13px !important;\n}\n\n/* Pagination — macOS Floating Pill Bar */\nhtml.lsb-apple-enabled .pagination-bar {\n  padding: 18px 0 6px !important;\n}\n\nhtml.lsb-apple-enabled .pagination ul {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  padding: 4px !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.03) !important;\n}\n\nhtml.lsb-apple-enabled .pagination li,\nhtml.lsb-apple-enabled .pagination li.active {\n  background: transparent !important;\n  border: none !important;\n}\n\nhtml.lsb-apple-enabled .pagination li > a,\nhtml.lsb-apple-enabled .search-page-pagination button {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-width: 30px !important;\n  height: 30px !important;\n  padding: 0 11px !important;\n  border: none !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: transparent !important;\n  color: var(--lsb-text-secondary) !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  font-variant-numeric: tabular-nums;\n  text-decoration: none !important;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    box-shadow 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .pagination li:not(.active) > a:hover,\nhtml.lsb-apple-enabled .search-page-pagination button:hover {\n  background: var(--lsb-bg-solid) !important;\n  color: var(--lsb-text) !important;\n  box-shadow: var(--lsb-shadow-sm) !important;\n}\n\nhtml.lsb-apple-enabled .pagination li > a:active,\nhtml.lsb-apple-enabled .search-page-pagination button:active {\n  transform: scale(0.95) !important;\n}\n\nhtml.lsb-apple-enabled .pagination li.active > a,\nhtml.lsb-apple-enabled .search-page-pagination li.active > span {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-width: 30px !important;\n  height: 30px !important;\n  padding: 0 11px !important;\n  border: none !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-accent) !important;\n  color: var(--lsb-accent-fg, #ffffff) !important;\n  font-weight: 600 !important;\n  box-shadow: 0 2px 8px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled .pagination .ellipsis {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  min-width: 24px !important;\n  height: 30px !important;\n  padding: 0 4px !important;\n  border: none !important;\n  background: transparent !important;\n  color: var(--lsb-text-tertiary) !important;\n  pointer-events: none;\n}\n\n/* Compact pagination when placed inside top .tab-bar */\nhtml.lsb-apple-enabled .tab-bar > .pagination ul {\n  padding: 3px !important;\n  gap: 2px !important;\n}\n\nhtml.lsb-apple-enabled .tab-bar > .pagination li > a,\nhtml.lsb-apple-enabled .tab-bar > .pagination .ellipsis {\n  min-width: 24px !important;\n  height: 24px !important;\n  padding: 0 8px !important;\n  font-size: 12px !important;\n}\n\n/* Meilisearch Results Pagination (/search) */\nhtml.lsb-apple-enabled .meilisearch-search-pagination {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  margin: 12px auto 0 !important;\n  padding: 4px 6px !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-pill) !important;\n}\n\nhtml.lsb-apple-enabled .meilisearch-search-pagination > span {\n  padding: 4px 12px !important;\n  font-size: 12.5px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  height: 30px !important;\n  padding: 0 14px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-bg-solid) !important;\n  color: var(--lsb-accent) !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  text-decoration: none !important;\n  box-shadow: var(--lsb-shadow-sm) !important;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a:hover {\n  background: var(--lsb-accent) !important;\n  color: var(--lsb-accent-fg, #ffffff) !important;\n  text-decoration: none !important;\n}\n\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a:active {\n  transform: scale(0.96) !important;\n}\n\n/* --------------------------------------------------------------------------\n   11. Back-to-Top & macOS Scrollbar\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .back-to-top-button {\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-glass-nav) !important;\n  border: 1px solid var(--lsb-border) !important;\n  box-shadow: var(--lsb-shadow-float) !important;\n  color: var(--lsb-text) !important;\n  -webkit-backdrop-filter: saturate(180%) blur(16px);\n  backdrop-filter: saturate(180%) blur(16px);\n}\n\nhtml.lsb-apple-enabled ::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\nhtml.lsb-apple-enabled ::-webkit-scrollbar-track {\n  background: transparent;\n}\n\nhtml.lsb-apple-enabled ::-webkit-scrollbar-thumb {\n  background: rgba(128, 128, 134, 0.32);\n  border-radius: 9999px;\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n\nhtml.lsb-apple-enabled ::-webkit-scrollbar-thumb:hover {\n  background: rgba(128, 128, 134, 0.55);\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n\n/* --------------------------------------------------------------------------\n   12. Apple Polish & Micro-Details\n   -------------------------------------------------------------------------- */\n\n/* Subtle macOS Dark Mode top rim highlight on elevated surfaces */\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .home-shell,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .card,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .sidebar-card,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .forum-enhancements-left-navigation,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .home-shell,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .card,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .sidebar-card,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation {\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), var(--lsb-shadow-card) !important;\n}\n\n/* Daily Hot Topics & Left Announcements list hover polish */\nhtml.lsb-apple-enabled .daily-hot-topics-list li {\n  border-bottom-color: var(--lsb-separator) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-list li a {\n  border-radius: var(--lsb-radius-sm) !important;\n  padding: 7px 6px !important;\n  margin: 0 -6px !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover {\n  background: var(--lsb-bg-hover) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover .daily-hot-topics-title {\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover::before {\n  background: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements a {\n  border-radius: var(--lsb-radius-sm) !important;\n  padding: 4px 6px !important;\n  margin: 0 -6px !important;\n}\n\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements a:hover {\n  background: var(--lsb-bg-hover) !important;\n  color: var(--lsb-accent) !important;\n}\n\n/* Post action / reaction micro-buttons */\nhtml.lsb-apple-enabled .post-ops button,\nhtml.lsb-apple-enabled .post-action-form button,\nhtml.lsb-apple-enabled .donate-topic-reaction-action {\n  border-radius: var(--lsb-radius-pill) !important;\n  padding: 3px 10px !important;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .post-ops button:hover,\nhtml.lsb-apple-enabled .post-action-form button:hover,\nhtml.lsb-apple-enabled .donate-topic-reaction-action:hover {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .post-ops button:active,\nhtml.lsb-apple-enabled .donate-topic-reaction-action:active {\n  transform: scale(0.95) !important;\n}\n\n/* Markdown Tables & Post Signatures */\nhtml.lsb-apple-enabled .markdown-table-wrap table {\n  border-collapse: collapse !important;\n  width: 100%;\n  font-size: 13.5px;\n}\n\nhtml.lsb-apple-enabled .markdown-table-wrap th {\n  background: var(--lsb-bg-secondary) !important;\n  color: var(--lsb-text) !important;\n  font-weight: 600 !important;\n  padding: 10px 14px !important;\n  border-bottom: 1px solid var(--lsb-border-strong) !important;\n}\n\nhtml.lsb-apple-enabled .markdown-table-wrap td {\n  padding: 9px 14px !important;\n  border-bottom: 1px solid var(--lsb-separator) !important;\n}\n\nhtml.lsb-apple-enabled .markdown-table-wrap tr:last-child td {\n  border-bottom: none !important;\n}\n\nhtml.lsb-apple-enabled .post-signature-content {\n  border-top: 1px solid var(--lsb-separator) !important;\n  color: var(--lsb-text-tertiary) !important;\n  font-size: 12.5px !important;\n}\n\n/* Floating Search / Dropdown menus */\nhtml.lsb-apple-enabled .meilisearch-search-dropdown,\nhtml.lsb-apple-enabled .dropdown-menu {\n  background: var(--lsb-glass-nav) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  box-shadow: var(--lsb-shadow-float) !important;\n  -webkit-backdrop-filter: saturate(180%) blur(20px);\n  backdrop-filter: saturate(180%) blur(20px);\n}\n\n/* Search Results Page (/search) — Apple Spotlight Results Style */\nhtml.lsb-apple-enabled .meilisearch-search-head h2 {\n  font-family: var(--lsb-font-display) !important;\n  font-size: 20px !important;\n  font-weight: 700 !important;\n  letter-spacing: -0.02em;\n}\n\nhtml.lsb-apple-enabled label.meilisearch-search-input {\n  height: 46px !important;\n  padding: 4px 4px 4px 16px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border-strong) !important;\n  transition: background-color 0.2s var(--lsb-ease), border-color 0.2s var(--lsb-ease),\n    box-shadow 0.2s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled label.meilisearch-search-input:focus-within {\n  background: var(--lsb-bg-solid) !important;\n  border-color: var(--lsb-accent) !important;\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\n}\n\nhtml.lsb-apple-enabled label.meilisearch-search-input input[type=\"search\"] {\n  background: transparent !important;\n  color: var(--lsb-text) !important;\n  font-size: 14.5px !important;\n}\n\nhtml.lsb-apple-enabled label.meilisearch-search-input button[type=\"submit\"] {\n  height: 36px !important;\n  padding: 0 20px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  background: var(--lsb-accent) !important;\n  color: var(--lsb-accent-fg, #ffffff) !important;\n  font-weight: 500 !important;\n}\n\nhtml.lsb-apple-enabled label.meilisearch-search-input button[type=\"submit\"]:hover {\n  background: var(--lsb-accent-hover) !important;\n}\n\nhtml.lsb-apple-enabled nav.meilisearch-search-scopes {\n  border-bottom: 1px solid var(--lsb-separator) !important;\n  padding-bottom: 10px !important;\n  gap: 6px !important;\n}\n\nhtml.lsb-apple-enabled a.meilisearch-search-scope {\n  border-bottom: none !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  padding: 6px 14px !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  color: var(--lsb-text-secondary) !important;\n}\n\nhtml.lsb-apple-enabled a.meilisearch-search-scope:hover {\n  background: var(--lsb-bg-hover) !important;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled a.meilisearch-search-scope.is-active {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  font-weight: 600 !important;\n}\n\nhtml.lsb-apple-enabled li.meilisearch-search-result,\nhtml.lsb-apple-enabled .meilisearch-search-user-result {\n  padding: 18px 20px !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  border: 1px solid var(--lsb-border) !important;\n  background: var(--lsb-bg-solid) !important;\n  transition: border-color 0.18s var(--lsb-ease), box-shadow 0.18s var(--lsb-ease),\n    transform 0.18s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled li.meilisearch-search-result:hover,\nhtml.lsb-apple-enabled .meilisearch-search-user-result:hover {\n  border-color: var(--lsb-accent-ring) !important;\n  box-shadow: var(--lsb-shadow-card) !important;\n  transform: translateY(-1px);\n}\n\nhtml.lsb-apple-enabled a.meilisearch-search-result-title {\n  font-family: var(--lsb-font-display) !important;\n  font-size: 16px !important;\n  font-weight: 600 !important;\n  color: var(--lsb-text) !important;\n}\n\nhtml.lsb-apple-enabled a.meilisearch-search-result-title:hover {\n  color: var(--lsb-accent) !important;\n}\n\nhtml.lsb-apple-enabled .meilisearch-search-highlight {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  padding: 0 4px !important;\n  border-radius: 4px !important;\n  font-weight: 600 !important;\n}\n\n/* --------------------------------------------------------------------------\n   13. User Tags & Notes (饼友备注标签)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .lsb-user-tag-wrap {\n  display: inline-flex !important;\n  align-items: center !important;\n  vertical-align: middle !important;\n  margin-left: 4px !important;\n  line-height: 1 !important;\n}\n\nhtml.lsb-apple-enabled .lsb-user-tag-pill {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 3px !important;\n  height: 19px !important;\n  padding: 0 7px !important;\n  border: none !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  font-family: var(--lsb-font-sans) !important;\n  font-size: 11px !important;\n  font-weight: 600 !important;\n  line-height: 1 !important;\n  white-space: nowrap !important;\n  cursor: pointer !important;\n  transition: filter 0.15s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .lsb-user-tag-pill:hover {\n  filter: brightness(0.95);\n  transform: translateY(-0.5px);\n}\n\nhtml.lsb-apple-enabled .lsb-user-tag-pill:active {\n  transform: scale(0.95);\n}\n\n/* 6 Apple System Tag Colors (Light Mode) */\nhtml.lsb-apple-enabled .lsb-tag-blue   { background: rgba(0, 122, 255, 0.13) !important; color: #0066d6 !important; }\nhtml.lsb-apple-enabled .lsb-tag-green  { background: rgba(52, 199, 89, 0.15) !important; color: #1e7e34 !important; }\nhtml.lsb-apple-enabled .lsb-tag-purple { background: rgba(175, 82, 222, 0.14) !important; color: #8944ab !important; }\nhtml.lsb-apple-enabled .lsb-tag-orange { background: rgba(255, 149, 0, 0.16) !important; color: #c45d00 !important; }\nhtml.lsb-apple-enabled .lsb-tag-red    { background: rgba(255, 59, 48, 0.14) !important; color: #d70015 !important; }\nhtml.lsb-apple-enabled .lsb-tag-gray   { background: rgba(142, 142, 147, 0.16) !important; color: #5c5c60 !important; }\n\n/* Dark Mode Tag Colors (also applies to inherently dark themes: linear & vscode) */\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-blue,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-blue,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-blue,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-blue   { background: rgba(10, 132, 255, 0.22) !important; color: #64b5ff !important; }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-green,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-green,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-green,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-green  { background: rgba(48, 209, 88, 0.22) !important; color: #5ce17e !important; }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-purple,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-purple,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-purple,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-purple { background: rgba(191, 90, 242, 0.24) !important; color: #da8fff !important; }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-orange,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-orange,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-orange,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-orange { background: rgba(255, 159, 10, 0.24) !important; color: #ffb340 !important; }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-red,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-red,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-red,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-red    { background: rgba(255, 69, 58, 0.24) !important; color: #ff6961 !important; }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-gray,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-gray,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-gray,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-gray   { background: rgba(142, 142, 147, 0.28) !important; color: #c7c7cc !important; }\n\nhtml.lsb-apple-enabled .lsb-user-tag-wrap:empty {\n  display: none !important;\n}\n\n/* Subtle edit trigger: completely hidden until hovering post header (zero clutter) */\nhtml.lsb-apple-enabled .lsb-user-tag-add {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 18px !important;\n  height: 18px !important;\n  padding: 0 !important;\n  border: 1px solid transparent !important;\n  border-radius: 50% !important;\n  background: transparent !important;\n  color: var(--lsb-text-tertiary) !important;\n  font-size: 11px !important;\n  line-height: 1 !important;\n  cursor: pointer !important;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.16s var(--lsb-ease), background-color 0.16s var(--lsb-ease),\n    color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\n}\n\nhtml.lsb-apple-enabled .post-head:hover .lsb-user-tag-add,\nhtml.lsb-apple-enabled .post-entry:hover .post-head .lsb-user-tag-add,\nhtml.lsb-apple-enabled .lsb-user-tag-add:focus-visible {\n  opacity: 0.85;\n  pointer-events: auto;\n}\n\nhtml.lsb-apple-enabled .lsb-user-tag-add:hover {\n  opacity: 1;\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  transform: scale(1.08);\n}\n\n/* Profile page dedicated tag button inside sidebar .user-header-info */\nhtml.lsb-apple-enabled .lsb-profile-tag-row {\n  margin-top: 6px;\n  display: flex;\n  align-items: center;\n}\n\nhtml.lsb-apple-enabled .lsb-profile-tag-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  height: 22px !important;\n  padding: 0 9px !important;\n  border-radius: var(--lsb-radius-pill) !important;\n  border: 1px solid var(--lsb-border) !important;\n  background: var(--lsb-bg-secondary) !important;\n  color: var(--lsb-text-secondary) !important;\n  font-size: 11.5px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  transition: background-color 0.15s var(--lsb-ease), color 0.15s var(--lsb-ease),\n    border-color 0.15s var(--lsb-ease) !important;\n}\n\nhtml.lsb-apple-enabled .lsb-profile-tag-btn:hover {\n  background: var(--lsb-accent-soft) !important;\n  border-color: var(--lsb-accent) !important;\n  color: var(--lsb-accent) !important;\n}\n\n/* macOS Frosted Glass Modal for Editing User Tags */\n.lsb-tag-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 99999;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  background: rgba(0, 0, 0, 0.28);\n  -webkit-backdrop-filter: blur(6px);\n  backdrop-filter: blur(6px);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.18s ease;\n}\n\n.lsb-tag-modal-backdrop.open {\n  opacity: 1;\n  pointer-events: auto;\n}\n\n.lsb-tag-modal {\n  width: 100%;\n  max-width: 360px;\n  background: var(--lsb-glass-nav, rgba(255, 255, 255, 0.92));\n  color: var(--lsb-text, #1d1d1f);\n  border: 1px solid var(--lsb-border, rgba(0, 0, 0, 0.08));\n  border-radius: 18px;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22), 0 1px 3px rgba(0, 0, 0, 0.08);\n  -webkit-backdrop-filter: saturate(180%) blur(24px);\n  backdrop-filter: saturate(180%) blur(24px);\n  overflow: hidden;\n  font-family: var(--lsb-font-sans, -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif);\n  transform: scale(0.95) translateY(6px);\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.lsb-tag-modal-backdrop.open .lsb-tag-modal {\n  transform: scale(1) translateY(0);\n}\n\n.lsb-tag-modal-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 14px 16px 10px;\n  border-bottom: 1px solid var(--lsb-separator, rgba(60, 60, 67, 0.10));\n}\n\n.lsb-tag-modal-user {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.lsb-tm-name {\n  font-size: 14.5px;\n  font-weight: 600;\n  color: var(--lsb-text, #1d1d1f);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.lsb-tm-uid {\n  padding: 1px 7px;\n  border-radius: 9999px;\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\n  color: var(--lsb-text-secondary, #6e6e73);\n  font-size: 11px;\n  font-family: var(--lsb-font-mono, monospace);\n  flex-shrink: 0;\n}\n\n.lsb-tm-close {\n  width: 26px;\n  height: 26px;\n  border: none;\n  border-radius: 50%;\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\n  color: var(--lsb-text-secondary, #6e6e73);\n  font-size: 12px;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.lsb-tm-close:hover {\n  background: var(--lsb-bg-hover, rgba(118, 118, 128, 0.20));\n  color: var(--lsb-text, #1d1d1f);\n}\n\n.lsb-tag-modal-body {\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.lsb-tm-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.lsb-tm-field label {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--lsb-text-secondary, #6e6e73);\n}\n\n.lsb-tm-field input {\n  width: 100%;\n  height: 36px;\n  padding: 0 12px;\n  border-radius: 10px !important;\n  border: 1px solid var(--lsb-border-strong, rgba(0, 0, 0, 0.12)) !important;\n  background: var(--lsb-bg-solid, #ffffff) !important;\n  color: var(--lsb-text, #1d1d1f) !important;\n  font-size: 13px !important;\n  box-sizing: border-box;\n}\n\n.lsb-tm-presets {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: -4px;\n}\n\n.lsb-tm-preset {\n  padding: 3px 9px;\n  border-radius: 9999px;\n  border: 1px solid var(--lsb-border, rgba(0, 0, 0, 0.08));\n  background: var(--lsb-bg-secondary, #f2f2f7);\n  color: var(--lsb-text-secondary, #6e6e73);\n  font-size: 11.5px;\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n\n.lsb-tm-preset:hover {\n  background: var(--lsb-accent-soft, rgba(0, 113, 227, 0.10));\n  border-color: var(--lsb-accent, #0071e3);\n  color: var(--lsb-accent, #0071e3);\n}\n\n.lsb-tm-colors {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 2px 0;\n}\n\n.lsb-tm-color {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  border: 2px solid transparent;\n  background: var(--lsb-dot);\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n\n.lsb-tm-color:hover {\n  transform: scale(1.12);\n}\n\n.lsb-tm-color.active {\n  box-shadow: 0 0 0 2px var(--lsb-bg-solid, #ffffff), 0 0 0 4px var(--lsb-dot);\n  transform: scale(1.06);\n}\n\n.lsb-tag-modal-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 16px 14px;\n  border-top: 1px solid var(--lsb-separator, rgba(60, 60, 67, 0.10));\n}\n\n.lsb-tm-foot-right {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.lsb-tm-delete {\n  border: none;\n  background: transparent;\n  color: var(--lsb-red, #ff3b30);\n  font-size: 12.5px;\n  font-weight: 500;\n  cursor: pointer;\n  padding: 6px 8px;\n  border-radius: 8px;\n}\n\n.lsb-tm-delete:hover {\n  background: var(--lsb-red-soft, rgba(255, 59, 48, 0.12));\n}\n\n.lsb-tm-cancel {\n  border: none;\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\n  color: var(--lsb-text, #1d1d1f);\n  font-size: 12.5px;\n  font-weight: 500;\n  padding: 6px 14px;\n  border-radius: 9999px;\n  cursor: pointer;\n}\n\n.lsb-tm-cancel:hover {\n  background: var(--lsb-bg-hover, rgba(118, 118, 128, 0.20));\n}\n\n.lsb-tm-save {\n  border: none;\n  background: var(--lsb-accent, #0071e3);\n  color: var(--lsb-accent-fg, #ffffff);\n  font-size: 12.5px;\n  font-weight: 600;\n  padding: 6px 16px;\n  border-radius: 9999px;\n  cursor: pointer;\n}\n\n.lsb-tm-save:hover {\n  background: var(--lsb-accent-hover, #0077ed);\n}\n\n/* --------------------------------------------------------------------------\n   14. Personal Activity Heatmap (个人活跃热力图 — /user/<UID>)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled .lsb-heatmap-card {\n  margin: 0 0 16px !important;\n  padding: 15px 18px 13px !important;\n  background: var(--lsb-bg-secondary) !important;\n  border: 1px solid var(--lsb-border) !important;\n  border-radius: var(--lsb-radius-lg) !important;\n  display: flex;\n  flex-direction: column;\n  gap: 11px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 12px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-title-wrap {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-title {\n  font-family: var(--lsb-font-display);\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--lsb-text);\n  letter-spacing: -0.01em;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 2px 8px;\n  border-radius: var(--lsb-radius-pill);\n  background: var(--lsb-bg-solid);\n  border: 1px solid var(--lsb-border);\n  font-size: 11.5px;\n  color: var(--lsb-text-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-pill b {\n  color: var(--lsb-text);\n  font-weight: 600;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-pill-streak {\n  background: var(--lsb-green-soft);\n  border-color: transparent;\n  color: var(--lsb-green);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-pill-streak b {\n  color: var(--lsb-green);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-right {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-readout {\n  font-size: 12px;\n  color: var(--lsb-text-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-sync {\n  padding: 4px 11px;\n  border-radius: var(--lsb-radius-pill);\n  border: 1px solid var(--lsb-border);\n  background: var(--lsb-bg-solid);\n  color: var(--lsb-text-secondary);\n  font-size: 11.5px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\n    border-color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-sync:hover:not(:disabled) {\n  border-color: var(--lsb-accent);\n  color: var(--lsb-accent);\n  background: var(--lsb-accent-soft);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-sync:active:not(:disabled) {\n  transform: scale(0.95);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-sync:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-scroll {\n  width: 100%;\n  overflow-x: auto;\n  padding: 2px 0;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-grid {\n  display: grid;\n  grid-auto-flow: column;\n  grid-template-rows: repeat(7, 12px);\n  grid-auto-columns: 12px;\n  gap: 3.5px;\n  width: max-content;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-cell {\n  display: inline-block;\n  width: 12px;\n  height: 12px;\n  border-radius: 3px;\n  transition: transform 0.12s var(--lsb-spring);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-grid .lsb-hm-cell:not(.lsb-hm-future):hover {\n  transform: scale(1.28);\n  outline: 1.5px solid var(--lsb-text-tertiary);\n  outline-offset: 1px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-future {\n  opacity: 0.25;\n  pointer-events: none;\n}\n\n/* Light Mode Apple Green Ramp */\nhtml.lsb-apple-enabled .lsb-hm-0 { background: rgba(142, 142, 147, 0.16); }\nhtml.lsb-apple-enabled .lsb-hm-1 { background: rgba(52, 199, 89, 0.30); }\nhtml.lsb-apple-enabled .lsb-hm-2 { background: rgba(52, 199, 89, 0.56); }\nhtml.lsb-apple-enabled .lsb-hm-3 { background: rgba(40, 167, 69, 0.80); }\nhtml.lsb-apple-enabled .lsb-hm-4 { background: #248a3d; }\n\n/* Dark Mode Apple Green Ramp (also applies to inherently dark themes: linear & vscode) */\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-0,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-0,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-0,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-0 { background: rgba(255, 255, 255, 0.08); }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-1,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-1,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-1,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-1 { background: rgba(48, 209, 88, 0.26); }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-2,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-2,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-2,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-2 { background: rgba(48, 209, 88, 0.50); }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-3,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-3,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-3,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-3 { background: rgba(48, 209, 88, 0.78); }\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-4,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-4,\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-4,\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-4 { background: #30d158; }\n\nhtml.lsb-apple-enabled .lsb-hm-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  font-size: 11px;\n  color: var(--lsb-text-tertiary);\n}\n\nhtml.lsb-apple-enabled .lsb-hm-legend {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n\nhtml.lsb-apple-enabled .lsb-hm-legend .lsb-hm-cell {\n  width: 10px;\n  height: 10px;\n  border-radius: 2.5px;\n}\n\n/* ==========================================================================\n   15. Multi-Theme Skins: Paper & Ink / Neo-Brutalism / Material You Morandi\n   ========================================================================== */\n\n/* --------------------------------------------------------------------------\n   15A. 纸墨护眼风 (Warm Paper & Ink — Notion / Kindle Inspired)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] {\n  --lsb-font-display: \"Songti SC\", \"Noto Serif SC\", \"STSong\", Georgia, \"Times New Roman\", serif;\n\n  --lsb-bg: #f5f2eb;\n  --lsb-bg-elevated: rgba(252, 251, 248, 0.94);\n  --lsb-bg-solid: #fcfbf8;\n  --lsb-bg-secondary: #efeae0;\n  --lsb-bg-tertiary: rgba(66, 58, 45, 0.08);\n  --lsb-bg-hover: rgba(66, 58, 45, 0.05);\n  --lsb-glass-nav: rgba(252, 251, 248, 0.88);\n  --lsb-glass-card: rgba(252, 251, 248, 0.92);\n\n  --lsb-text: #2f2d29;\n  --lsb-text-secondary: #68635a;\n  --lsb-text-tertiary: #8f897d;\n  --lsb-text-quaternary: #b5afa3;\n\n  --lsb-border: rgba(47, 45, 41, 0.10);\n  --lsb-border-strong: rgba(47, 45, 41, 0.16);\n  --lsb-separator: rgba(47, 45, 41, 0.08);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(47, 45, 41, 0.03);\n  --lsb-shadow-card: 0 1px 3px rgba(47, 45, 41, 0.04), 0 6px 20px rgba(47, 45, 41, 0.03);\n\n  --lsb-accent: #c4552d;\n  --lsb-accent-hover: #a94420;\n  --lsb-accent-fg: #fcfbf8;\n  --lsb-accent-soft: rgba(196, 85, 45, 0.11);\n  --lsb-accent-ring: rgba(196, 85, 45, 0.26);\n\n  --lsb-radius-xl: 14px;\n  --lsb-radius-lg: 11px;\n  --lsb-radius-md: 8px;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"][data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\n  --lsb-bg: #181614;\n  --lsb-bg-elevated: rgba(35, 32, 29, 0.94);\n  --lsb-bg-solid: #23201d;\n  --lsb-bg-secondary: #2d2925;\n  --lsb-bg-tertiary: rgba(234, 227, 214, 0.10);\n  --lsb-bg-hover: rgba(234, 227, 214, 0.06);\n  --lsb-glass-nav: rgba(35, 32, 29, 0.88);\n  --lsb-glass-card: rgba(35, 32, 29, 0.92);\n\n  --lsb-text: #eae3d6;\n  --lsb-text-secondary: #a89f91;\n  --lsb-text-tertiary: #7c7468;\n  --lsb-text-quaternary: #585249;\n\n  --lsb-border: rgba(234, 227, 214, 0.10);\n  --lsb-border-strong: rgba(234, 227, 214, 0.18);\n  --lsb-separator: rgba(234, 227, 214, 0.08);\n\n  --lsb-accent: #e08b55;\n  --lsb-accent-hover: #ee9e6b;\n  --lsb-accent-fg: #181614;\n  --lsb-accent-soft: rgba(224, 139, 85, 0.18);\n  --lsb-accent-ring: rgba(224, 139, 85, 0.34);\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .post-content {\n  line-height: 1.88 !important;\n  font-size: 15.5px !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .post-title-row a.post-title,\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] h1.post-content-title,\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .top .brand {\n  font-family: var(--lsb-font-display) !important;\n  letter-spacing: 0.01em !important;\n}\n\n/* --------------------------------------------------------------------------\n   15B. Neo-Brutalism 新粗野潮玩风 (Bold Borders, Pop Colors, Hard Shadows)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] {\n  --lsb-bg: #fffdf0;\n  --lsb-bg-elevated: #ffffff;\n  --lsb-bg-solid: #ffffff;\n  --lsb-bg-secondary: #fff7cc;\n  --lsb-bg-tertiary: #f3f0e0;\n  --lsb-bg-hover: #fff2a6;\n  --lsb-glass-nav: #ffd60a;\n  --lsb-glass-card: #ffffff;\n\n  --lsb-text: #111111;\n  --lsb-text-secondary: #333333;\n  --lsb-text-tertiary: #555555;\n  --lsb-text-quaternary: #777777;\n\n  --lsb-border: #111111;\n  --lsb-border-strong: #111111;\n  --lsb-separator: rgba(17, 17, 17, 0.22);\n\n  --lsb-shadow-sm: 2px 2px 0 #111111;\n  --lsb-shadow-card: 4px 4px 0 #111111;\n  --lsb-shadow-float: 5px 5px 0 #111111;\n  --lsb-shadow-segment: 2px 2px 0 #111111;\n\n  --lsb-accent: #111111;\n  --lsb-accent-hover: #2c2c2e;\n  --lsb-accent-fg: #ffffff;\n  --lsb-accent-soft: #fff2a6;\n  --lsb-accent-ring: rgba(17, 17, 17, 0.28);\n\n  --lsb-radius-xl: 10px;\n  --lsb-radius-lg: 8px;\n  --lsb-radius-md: 6px;\n  --lsb-radius-sm: 5px;\n  --lsb-radius-pill: 6px;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .top {\n  background: #ffd60a !important;\n  border-bottom: 2.5px solid #111111 !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .top .brand,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .forum-enhancements-top-menu a.forum-link {\n  color: #111111 !important;\n  font-weight: 700 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] form.meilisearch-search-top-form {\n  background: #ffffff !important;\n  border: 2px solid #111111 !important;\n  box-shadow: 2px 2px 0 #111111 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .home-shell,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .sidebar-card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .forum-enhancements-left-navigation,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .reply-panel,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .node-popular {\n  border: 2px solid #111111 !important;\n  box-shadow: 4px 4px 0 #111111 !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] nav.forum-enhancements-left-navigation li a.active,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] nav.forum-enhancements-left-navigation li.active > a {\n  background: #ff6b6b !important;\n  color: #111111 !important;\n  border: 2px solid #111111 !important;\n  box-shadow: 2px 2px 0 #111111 !important;\n  font-weight: 800 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn:not(.alt):not(.danger),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn-post,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .topic-toolbar .tab-post,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .reply-panel button[type=\"submit\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .quick-reply-actions button[type=\"submit\"] {\n  background: #5ce1e6 !important;\n  color: #111111 !important;\n  border: 2px solid #111111 !important;\n  box-shadow: 3px 3px 0 #111111 !important;\n  font-weight: 800 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn:active,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn-post:active {\n  transform: translate(2px, 2px) !important;\n  box-shadow: 1px 1px 0 #111111 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .post-list-stats strong {\n  background: #e8ff6b !important;\n  color: #111111 !important;\n  border: 1.5px solid #111111 !important;\n  font-weight: 800 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] span.topic-badge.pinned {\n  background: #ffd60a !important;\n  color: #111111 !important;\n  border: 1.5px solid #111111 !important;\n  font-weight: 800 !important;\n}\n\n/* Neo-Brutalism Dark Mode */\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\n  --lsb-bg: #111113;\n  --lsb-bg-elevated: #1c1c20;\n  --lsb-bg-solid: #1c1c20;\n  --lsb-bg-secondary: #26262c;\n  --lsb-bg-tertiary: #2e2e36;\n  --lsb-bg-hover: rgba(255, 214, 10, 0.14);\n  --lsb-glass-nav: #1c1c20;\n  --lsb-glass-card: #1c1c20;\n\n  --lsb-text: #f5f5f7;\n  --lsb-text-secondary: #c7c7cc;\n  --lsb-text-tertiary: #8e8e93;\n  --lsb-border: #ffd60a;\n  --lsb-border-strong: #ffd60a;\n  --lsb-separator: rgba(255, 214, 10, 0.20);\n\n  --lsb-accent: #ffd60a;\n  --lsb-accent-hover: #ffe03d;\n  --lsb-accent-fg: #111111;\n  --lsb-accent-soft: rgba(255, 214, 10, 0.20);\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .top,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .top {\n  background: #1c1c20 !important;\n  border-bottom: 2px solid #ffd60a !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .top .brand,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .forum-enhancements-top-menu a.forum-link,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .top .brand,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-top-menu a.forum-link {\n  color: #f5f5f7 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .home-shell,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .sidebar-card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .forum-enhancements-left-navigation,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .home-shell,\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .sidebar-card:not(.sidebar-promotions-card),\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation {\n  border: 2px solid #ffd60a !important;\n  box-shadow: 4px 4px 0 #ffd60a !important;\n}\n\n/* --------------------------------------------------------------------------\n   15C. Material You 莫兰迪风 (Google M3 Sage — Ultra-Rounded, Soft Tonal)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] {\n  --lsb-bg: #edf3ec;\n  --lsb-bg-elevated: rgba(250, 252, 250, 0.94);\n  --lsb-bg-solid: #fafcfa;\n  --lsb-bg-secondary: #e3ece1;\n  --lsb-bg-tertiary: rgba(56, 106, 76, 0.10);\n  --lsb-bg-hover: rgba(56, 106, 76, 0.08);\n  --lsb-glass-nav: rgba(237, 243, 236, 0.86);\n  --lsb-glass-card: rgba(250, 252, 250, 0.94);\n\n  --lsb-text: #1b241d;\n  --lsb-text-secondary: #4e5e52;\n  --lsb-text-tertiary: #748578;\n  --lsb-text-quaternary: #9eae9f;\n\n  --lsb-border: rgba(27, 36, 29, 0.05);\n  --lsb-border-strong: rgba(27, 36, 29, 0.12);\n  --lsb-separator: rgba(27, 36, 29, 0.06);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(27, 36, 29, 0.03);\n  --lsb-shadow-card: 0 2px 10px rgba(27, 36, 29, 0.04);\n\n  --lsb-accent: #386a4c;\n  --lsb-accent-hover: #2d593e;\n  --lsb-accent-fg: #ffffff;\n  --lsb-accent-soft: #cde3cc;\n  --lsb-accent-ring: rgba(56, 106, 76, 0.25);\n\n  --lsb-radius-xl: 24px;\n  --lsb-radius-lg: 20px;\n  --lsb-radius-md: 14px;\n  --lsb-radius-sm: 10px;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"][data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\n  --lsb-bg: #111813;\n  --lsb-bg-elevated: rgba(26, 35, 29, 0.94);\n  --lsb-bg-solid: #1a231d;\n  --lsb-bg-secondary: #222e26;\n  --lsb-bg-tertiary: rgba(154, 212, 174, 0.14);\n  --lsb-bg-hover: rgba(154, 212, 174, 0.09);\n  --lsb-glass-nav: rgba(17, 24, 19, 0.86);\n  --lsb-glass-card: rgba(26, 35, 29, 0.94);\n\n  --lsb-text: #e3ece5;\n  --lsb-text-secondary: #9fb2a4;\n  --lsb-text-tertiary: #708275;\n  --lsb-text-quaternary: #4d5d52;\n\n  --lsb-border: rgba(227, 236, 229, 0.07);\n  --lsb-border-strong: rgba(227, 236, 229, 0.14);\n  --lsb-separator: rgba(227, 236, 229, 0.07);\n\n  --lsb-accent: #8dd1a6;\n  --lsb-accent-hover: #a5e0ba;\n  --lsb-accent-fg: #0e2416;\n  --lsb-accent-soft: rgba(141, 209, 166, 0.18);\n  --lsb-accent-ring: rgba(141, 209, 166, 0.30);\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li a {\n  border-radius: 9999px !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li a.active,\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li.active > a {\n  background: var(--lsb-accent-soft) !important;\n  color: var(--lsb-accent) !important;\n  border-radius: 9999px !important;\n}\n\n/* --------------------------------------------------------------------------\n   15D. Linear 极客暗黑风 (Carbon Black + Indigo Glow + 1px Crisp Borders)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-lsb-appearance=\"light\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-color-scheme-dark-mode-theme=\"dark\"] {\n  --lsb-bg: #09090b;\n  --lsb-bg-elevated: rgba(18, 18, 22, 0.92);\n  --lsb-bg-solid: #111114;\n  --lsb-bg-secondary: #18181d;\n  --lsb-bg-tertiary: rgba(255, 255, 255, 0.06);\n  --lsb-bg-hover: rgba(255, 255, 255, 0.045);\n  --lsb-glass-nav: rgba(9, 9, 11, 0.78);\n  --lsb-glass-card: rgba(17, 17, 20, 0.88);\n  --lsb-nav-inset: rgba(255, 255, 255, 0.08);\n\n  --lsb-text: #ededef;\n  --lsb-text-secondary: #8a8f98;\n  --lsb-text-tertiary: #5c616a;\n  --lsb-text-quaternary: #3f434a;\n\n  --lsb-border: rgba(255, 255, 255, 0.08);\n  --lsb-border-strong: rgba(255, 255, 255, 0.15);\n  --lsb-separator: rgba(255, 255, 255, 0.065);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);\n  --lsb-shadow-card: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 8px 30px rgba(0, 0, 0, 0.55);\n  --lsb-shadow-float: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.65);\n\n  --lsb-accent: #5e6ad2;\n  --lsb-accent-hover: #717ce8;\n  --lsb-accent-fg: #ffffff;\n  --lsb-accent-soft: rgba(94, 106, 210, 0.18);\n  --lsb-accent-ring: rgba(94, 106, 210, 0.38);\n\n  --lsb-radius-xl: 12px;\n  --lsb-radius-lg: 10px;\n  --lsb-radius-md: 8px;\n  --lsb-radius-sm: 6px;\n\n  color-scheme: dark;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] body {\n  background-color: #09090b !important;\n  background-image: radial-gradient(65% 320px at 50% 0%, rgba(94, 106, 210, 0.16), transparent 72%) !important;\n  background-repeat: no-repeat !important;\n  background-attachment: fixed !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .btn:not(.alt):not(.danger),\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .btn-post,\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .reply-panel button[type=\"submit\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .quick-reply-actions button[type=\"submit\"] {\n  border-radius: 8px !important;\n  box-shadow: 0 0 16px rgba(94, 106, 210, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .post-list-stats,\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .forum-enhancements-left-count,\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .user-follow-panel-info b {\n  font-family: var(--lsb-font-mono) !important;\n}\n\n/* --------------------------------------------------------------------------\n   15E. Linux 终端 / VS Code 经典配色 (Catppuccin Mocha)\n   -------------------------------------------------------------------------- */\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-lsb-appearance=\"light\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-lsb-appearance=\"dark\"],\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-color-scheme-dark-mode-theme=\"dark\"] {\n  --lsb-bg: #181825;\n  --lsb-bg-elevated: rgba(30, 30, 46, 0.94);\n  --lsb-bg-solid: #1e1e2e;\n  --lsb-bg-secondary: #242537;\n  --lsb-bg-tertiary: rgba(205, 214, 244, 0.08);\n  --lsb-bg-hover: rgba(205, 214, 244, 0.06);\n  --lsb-glass-nav: rgba(24, 24, 37, 0.88);\n  --lsb-glass-card: rgba(30, 30, 46, 0.94);\n  --lsb-nav-inset: rgba(205, 214, 244, 0.06);\n\n  --lsb-text: #cdd6f4;\n  --lsb-text-secondary: #a6adc8;\n  --lsb-text-tertiary: #6c7086;\n  --lsb-text-quaternary: #585b70;\n\n  --lsb-border: #313244;\n  --lsb-border-strong: #45475a;\n  --lsb-separator: rgba(49, 50, 68, 0.85);\n\n  --lsb-shadow-sm: 0 1px 2px rgba(17, 17, 27, 0.45);\n  --lsb-shadow-card: 0 6px 24px rgba(17, 17, 27, 0.45);\n  --lsb-shadow-float: 0 12px 32px rgba(17, 17, 27, 0.6);\n\n  --lsb-accent: #cba6f7;\n  --lsb-accent-hover: #d8bbfa;\n  --lsb-accent-fg: #181825;\n  --lsb-accent-soft: rgba(203, 166, 247, 0.16);\n  --lsb-accent-ring: rgba(203, 166, 247, 0.34);\n\n  --lsb-green: #a6e3a1;\n  --lsb-green-soft: rgba(166, 227, 161, 0.16);\n  --lsb-red: #f38ba8;\n  --lsb-red-soft: rgba(243, 139, 168, 0.16);\n  --lsb-orange: #fab387;\n  --lsb-orange-soft: rgba(250, 179, 135, 0.16);\n\n  --lsb-radius-xl: 10px;\n  --lsb-radius-lg: 8px;\n  --lsb-radius-md: 6px;\n  --lsb-radius-sm: 5px;\n\n  color-scheme: dark;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .top .brand,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-list-stats,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .forum-enhancements-left-count,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] a.post-forum-badge,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .user-uid-badge {\n  font-family: var(--lsb-font-mono) !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-content a,\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-title-row a.post-title:hover {\n  color: #89b4fa !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-list-stats strong {\n  color: #a6e3a1 !important;\n}\n\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-content pre {\n  background: #11111b !important;\n  border-color: #313244 !important;\n}\n";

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
      keywords: ['我的积分', '我的烧饼', '我的称号', '邀请中心', '社区活跃度', '我的节点']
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
        if (directLinks.length < 4) return;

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
    return null;
  }

  function extractActivitiesFromDoc(doc, isRepliesTab) {
    const items = {}; // itemKey -> dayKey
    const rows = doc.querySelectorAll('.main-panel ul.post-list > li.post-item');
    rows.forEach((li) => {
      const titleLink = li.querySelector('.post-title-row a.post-title, a[href*="/topic/"]');
      const href = titleLink ? titleLink.getAttribute('href') : '';
      let dayKey = null;

      if (isRepliesTab) {
        // On ?tab=replies, prefer the last-reply span time or topic timestamp
        const replySpans = li.querySelectorAll('.post-meta a[href*="replyid="] span');
        for (let i = replySpans.length - 1; i >= 0; i--) {
          dayKey = parseRelativeOrDateText(replySpans[i].textContent);
          if (dayKey) break;
        }
      }

      if (!dayKey) {
        const tsEl = li.querySelector('.post-meta span[data-performance-time]');
        if (tsEl) {
          const sec = parseInt(tsEl.getAttribute('data-performance-time'), 10);
          if (!isNaN(sec) && sec > 0) {
            dayKey = formatDayKey(new Date(sec * 1000));
          }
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
    if (node && node.id === 'puresb-us-host') return true;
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


  /* ========================================================================
     3. In-Page Settings Panel (Shadow DOM) + Floating Button + GM Menu
     ======================================================================== */
  const PANEL_CSS = ":host {\n  --bg: #f5f5f7;\n  --card: #ffffff;\n  --text: #1d1d1f;\n  --text-2: #6e6e73;\n  --border: rgba(0, 0, 0, 0.08);\n  --sep: rgba(60, 60, 67, 0.10);\n  --track: rgba(120, 120, 128, 0.22);\n  --accent: #007aff;\n  --seg-bg: rgba(118, 118, 128, 0.12);\n}\n\n@media (prefers-color-scheme: dark) {\n  :host {\n    --bg: #1c1c1e;\n    --card: #2c2c2e;\n    --text: #f5f5f7;\n    --text-2: #98989d;\n    --border: rgba(255, 255, 255, 0.10);\n    --sep: rgba(255, 255, 255, 0.08);\n    --track: rgba(120, 120, 128, 0.38);\n    --accent: #0a84ff;\n    --seg-bg: rgba(118, 118, 128, 0.26);\n  }\n}\n\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\n.puresb-drawer {\n  width: 316px;\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  background: var(--bg);\n  color: var(--text);\n  -webkit-font-smoothing: antialiased;\n  user-select: none;\n}\n\n.panel {\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 12px;\n  background: var(--card);\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.brand-icon {\n  width: 32px;\n  height: 32px;\n  border-radius: 8px;\n}\n\n.brand-text h1 {\n  font-size: 14px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n.brand-text p {\n  font-size: 11.5px;\n  color: var(--text-2);\n  margin-top: 1px;\n}\n\n.sections {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  transition: opacity 0.2s ease;\n}\n\n.sections.disabled {\n  opacity: 0.45;\n  pointer-events: none;\n}\n\n.group-title {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--text-2);\n  margin: 0 0 6px 6px;\n}\n\n/* 2x2 Theme Skin Grid */\n.theme-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 6px;\n}\n\n.theme-btn {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 10px;\n  border-radius: 11px;\n  border: 1.5px solid var(--border);\n  background: var(--card);\n  color: var(--text);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;\n}\n\n.theme-btn:hover {\n  border-color: var(--accent);\n}\n\n.theme-btn.active {\n  border-color: var(--accent);\n  box-shadow: 0 0 0 2px rgba(0, 122, 255, 0.18);\n  font-weight: 600;\n}\n\n.theme-swatch {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  border: 1px solid rgba(0, 0, 0, 0.12);\n}\n\n.swatch-apple   { background: linear-gradient(135deg, #ffffff 45%, #007aff 100%); }\n.swatch-paper   { background: linear-gradient(135deg, #f5f2eb 50%, #c4552d 100%); }\n.swatch-brutal  { background: linear-gradient(135deg, #ffd60a 50%, #ff6b6b 100%); border-color: #111111; }\n.swatch-morandi { background: linear-gradient(135deg, #edf3ec 45%, #386a4c 100%); }\n.swatch-linear  { background: linear-gradient(135deg, #09090b 45%, #5e6ad2 100%); border-color: rgba(255, 255, 255, 0.25); }\n.swatch-vscode  { background: linear-gradient(135deg, #1e1e2e 45%, #cba6f7 100%); border-color: rgba(203, 166, 247, 0.35); }\n\n/* iOS Segmented Control */\n.segmented {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 3px;\n  padding: 3px;\n  background: var(--seg-bg);\n  border-radius: 10px;\n}\n\n.seg-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-2);\n  font-size: 12.5px;\n  font-weight: 500;\n  padding: 6px 4px;\n  border-radius: 7.5px;\n  cursor: pointer;\n  transition: all 0.18s ease;\n}\n\n.seg-btn.active {\n  background: var(--card);\n  color: var(--text);\n  font-weight: 600;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\n}\n\n/* Grouped Settings Card */\n.card-list {\n  background: var(--card);\n  border-radius: 14px;\n  border: 1px solid var(--border);\n  overflow: hidden;\n}\n\n.row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 10px 12px;\n  gap: 10px;\n}\n\n.row + .row {\n  border-top: 1px solid var(--sep);\n}\n\n.row-info {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n\n.row-label {\n  font-size: 13px;\n  font-weight: 500;\n}\n\n.row-desc {\n  font-size: 11px;\n  color: var(--text-2);\n}\n\n/* macOS / iOS Toggle Switch */\n.switch {\n  position: relative;\n  display: inline-block;\n  width: 42px;\n  height: 24px;\n  flex-shrink: 0;\n}\n\n.switch input {\n  opacity: 0;\n  width: 0;\n  height: 0;\n}\n\n.slider {\n  position: absolute;\n  inset: 0;\n  background: var(--track);\n  border-radius: 9999px;\n  cursor: pointer;\n  transition: background-color 0.2s ease;\n}\n\n.slider::before {\n  content: \"\";\n  position: absolute;\n  width: 20px;\n  height: 20px;\n  left: 2px;\n  top: 2px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24);\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.switch input:checked + .slider {\n  background: #34c759;\n}\n\n.switch input:checked + .slider::before {\n  transform: translateX(18px);\n}\n\n/* Footer */\n.footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 2px 4px 0;\n  font-size: 12px;\n}\n\n.footer a {\n  color: var(--accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n\n.footer a:hover {\n  text-decoration: underline;\n}\n\n.reset-btn {\n  border: none;\n  background: transparent;\n  color: var(--text-2);\n  font-size: 12px;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 6px;\n}\n\n.reset-btn:hover {\n  color: var(--text);\n  background: var(--seg-bg);\n}\n\n/* Inline compact backup links inside the User Tags row */\n.inline-link {\n  border: none;\n  background: transparent;\n  padding: 0;\n  color: var(--accent);\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.inline-link:hover {\n  text-decoration: underline;\n}\n\n.inline-status {\n  margin-left: 4px;\n  color: var(--accent);\n  font-size: 11px;\n}\n\n/* Userscript Floating Button & Drawer */\n.puresb-fab {\n  position: fixed;\n  right: 20px;\n  bottom: 24px;\n  z-index: 2147483640;\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text);\n  font-size: 18px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, opacity 0.2s ease;\n  opacity: 0.78;\n}\n.puresb-fab:hover {\n  opacity: 1;\n  transform: scale(1.06) rotate(22deg);\n  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.2);\n}\n.puresb-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483645;\n  background: rgba(0, 0, 0, 0.22);\n  backdrop-filter: blur(2px);\n  display: none;\n  align-items: flex-end;\n  justify-content: flex-end;\n  padding: 20px;\n}\n.puresb-backdrop.open {\n  display: flex;\n}\n.puresb-drawer {\n  width: 326px;\n  max-height: calc(100vh - 40px);\n  overflow-y: auto;\n  border-radius: 18px;\n  border: 1px solid var(--border);\n  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);\n  animation: puresbSlideIn 0.18s cubic-bezier(0.22, 1, 0.36, 1);\n}\n@keyframes puresbSlideIn {\n  from { opacity: 0; transform: translateY(12px) scale(0.97); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n.us-version {\n  font-size: 11.5px;\n  color: var(--text-2);\n}\n";
  const PANEL_HTML = "<div class=\"panel\">\n    <header class=\"header\">\n      <div class=\"brand\">\n        <img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAjeSURBVGhD5ZkJUFT3Hcc3nSRaoyhYCYkIHiBGQcUL8IjRJtFpJs10pqnTmc44udqYGXtk0s7ohAIVra0iEgIpKvUgJo1HPWKo0UTjVUBQjLrrwsLCsid77759u/uO3W/n/xZQ3ltxD40z6XfmM8zs+/9+/+/3v/+3vEMm+z/QY2q1Ok+v179ltVoLLRbLJpvNtvFBQeYgc5E5ydxiMxFr9+7dY0wm0/s0TbfhIYmm6XaTyVRIvIj9DSmVSrWCpmn1nc2CweB3yp0iXpRK5Uqxz7BSq9WrOY57KKbvBhHxpNFoVov9DpJcLn+e43mhIBAMxo1Y4uPRQMTzPBQKxQti34Lq6usTKI9XJwwMBOOGiOMDaGxsQcuVa+D5PhNhxkYKEUV59AcOHBgt9i/T6QyFwiqFKYwWMhXlofGbt3+HWbkFmDNvCX7/7jpYrA7hmHh8NBDpdIY/DzJfVFT0uNtNdfevGlmteCDaVl6FqVmzseTZF7Fk6QrkzMrD7j2fCseID3FNJBBvRG43pamoqBg2EEChUOSTA2SrcVwgLohUKjXmL3gWefnPYfGSF4QQM2fno6y8CsRDPPP0n1oKhaJgIIBOZ3hbWP0wBdHQv/prf/sepk3PRcHC5ShYtBz5BcuwaPHzOHe+AYFAaPXFtdFApNMZ1gwE0OuNxeRDluXjgujM2fPIzJqJeQsWY0H+UuQvXIbp2XNRWLQRtJcRAojrooVIrzeWDAQwmUybyIcMy8cMOcH8fhY/feVVZD0zC3PnLxJCzMrNw7If/wQ35G3C3me5gKQ2WoiMxt7SgQBGY+/GeAMQ1f5zH1InZCB3Tj7mzMnH3HkLkZmVg8qqneD40K+PuC4W+gJsGAhg6AvgZ7iYICeW0WQWDGdNm4mZs+Zjdm4epmbl4JWfrYJW1yucvOK6WBG20P0K0L8i69YX4cmUNMzInoPsnLkCmVOzcfDwcZBzm2wdcW2s3DWAj+Giwx9qdrX1OtLTM5GZmY1nps/G9Bm5mJCWgdfffAd2Fw2OD0pr40AawNAXwB8yFSkMGxD+s65a9SskJ6ciKytHICNjuhDi3IWmvq3DS2rjQQigvyOAri+A189FDN3X6PCRz5GY+CQmT5kmGJ86NVsIs259CWg/D4YLSmrjhUgbbwCWD8LpopCXvxjjksdj0uQsIcT48ZMwf/4iKNpCtxPkGyKnibg+HsIEMAoBaB8bMUTl2z/E8OEjkZY+BWnpGUiflImksSn4sHoX/FwQN291oKnlBrR6M/wsL0wu7hMLoQDG2AP0r8Krv/glRoxIQGrqRExIm4zEpGSsWPkyjGYn6k+dR0XVHlTv+Bi1ew/iulw1sILiftESd4D+JhtKN0MmkyE5+WkkJSVj9Oix+OI/X+GGohNbtu8QzNfUforqHftx6OiXsNhc8DKAx0/mIkEYSd9IkATo0YUCeLxMxJAt4XC68dprbyElJRUTJ2Zg69YPYHNQqN5Rhy3lNfigeg+qaupQ+dFefHb4CxhtHLw+GjSlg8cXCiLuGwlEGm2cASiaEX5hyEnaodagu8cgND719UW8X7IFf9/2D5RV7ER5Za3w90JTJ7ymYwgq8hC8OQ1852rQ9k54fEFJ73sRJoBBCEDR/qjxeFmwAYBc5ZKvt7xyFwpLtmDj3yqxeWs1SjdXYs8nJ2HSfQu0pgNXxgHX0oHWkeDa3gTlcoPy8pK+QxEKoL8doLsnFMDt8ccMaexjeFTX7MO7fypGycZyFJduw182VaD5uh688g2gMQFomQRcJaQgcPM5eCxquOmApN9QEHVp7nMAgp8NoE3VjeLSMvzhj8VYV/hXHD15BS7tSeBSItCQCjSlA80TgeZEcIpfg7Jb4aZ5Sa+huGsAF+WPGz8bRK/FiZarcijae+CgeARblgPnEoBLqUDDBKAhBcHLWaC1Z+CiWLg8jKTPUDzQAASPlwO55vIGAb96J3DqUeCbp4DzTwMXxwMXRoGRr4fLQcHl4SX190ISQN0XwEn57x90AC5nL4JnpgCnEoCvU4CzTwFnxyDQMA+U8QacHh5OipHW3gOizkEBuvsCuH33CT/sfoBpfQ84LgO+HAecTga+SgZOj4RXWQmHi5hhw9TeGyFAV5gADrfvvmD3Am7jNeDoKODzBKB+LHDyR0D9MHD/XQGnRSucG+K6SHnAARghAPfNy8ABGXAsETieBJwYDdQnwtN5CA43K4yT1kaGJEBHt04IYHd544SGzQdQqiPAfhlwaCTw79HAkTHAYRmYhtWw222wu9kwtZFDpOrSDgogPFYRD4waihijETg2A6h7BPhsJHBwFHBgGILHU+HquQi7m4Pd5ZPWRgFRR7f29mMVVadGeLBlc3ljx0nDSq4yWzYDu2TA/hHAJ08A/3pC+DZ8zethc3pgczOwkW9KXB8FRG2dmtsPtuTKjjXkosxKTMQKxcNuUiO4LxGo/QGwbzhQ90Ng7yPgj+XAYVTA6mKldTFAvCqUne8MBLjYdKXA7eVgd/slgyPFQvZ+60dApQyofQzY/Tiwh/yVwfNtFawuf4gwtdFAPFI+DpcvX104EGDt2ophGr25x8cGYXHQMWGmAZf8ELBdBtTIgF2PAtUysCeWwWbRw+JkJTWxQDxq9GbtoMfrRDeV6iKyt8x2GpZYcPhhcfrgP/HzUIgKGQJ1aXB2nIbFycDi8ElrooR4I7rV1lU8yDwReW2jNdgMDA+YbR5J8b3xwOxkYHZycCpPwnXtY9j0SuEzi90bZnx0EE/Em9ZgM971tWtjc+uLbpoRbjB6rR6hKGrsXvRSgMkD9Dp5YdUkY6KEeCGeiLempmsrxL4H6fIV+etODwMfB6GwlzR4mFg9ghcXzaD5qvwNsd+wutTY+pLJ6tKQ/UbuHywOr7TxA4bM2XfvAuKlsfn6S2KfQ6qsrCxJ1aUtNpgdHQ6KBUvea5HXUN8BZC4yp97s6FR1aUvKynYmif1FrJUrVw5rvaFcJG/vWnNLpSlRtPeUKts1Gx4EpDeZQ9muWUPmXLp06XCxn++d/gdTlrHb7iUj0QAAAABJRU5ErkJggg==\" alt=\"icon\" class=\"brand-icon\" />\n        <div class=\"brand-text\">\n          <h1>PureSB</h1>\n          <p>linux.sb · 纯净苹果风阅读</p>\n        </div>\n      </div>\n      <label class=\"switch\" title=\"启用或关闭美化\">\n        <input type=\"checkbox\" id=\"enabled\" />\n        <span class=\"slider\"></span>\n      </label>\n    </header>\n\n    <div class=\"sections\" id=\"controls-wrap\">\n      <!-- Theme Skin Switcher -->\n      <section class=\"group\">\n        <div class=\"group-title\">主题皮肤</div>\n        <div class=\"theme-grid\" role=\"radiogroup\" aria-label=\"主题皮肤\">\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"apple\">\n            <span class=\"theme-swatch swatch-apple\"></span>\n            <span>Apple 极简</span>\n          </button>\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"paper\">\n            <span class=\"theme-swatch swatch-paper\"></span>\n            <span>纸墨护眼</span>\n          </button>\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"brutal\">\n            <span class=\"theme-swatch swatch-brutal\"></span>\n            <span>新粗野潮玩</span>\n          </button>\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"morandi\">\n            <span class=\"theme-swatch swatch-morandi\"></span>\n            <span>莫兰迪 M3</span>\n          </button>\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"linear\">\n            <span class=\"theme-swatch swatch-linear\"></span>\n            <span>极客暗黑</span>\n          </button>\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"vscode\">\n            <span class=\"theme-swatch swatch-vscode\"></span>\n            <span>VS Code 终端</span>\n          </button>\n        </div>\n      </section>\n\n      <!-- Appearance Segmented Control -->\n      <section class=\"group\">\n        <div class=\"group-title\">外观模式</div>\n        <div class=\"segmented\" role=\"radiogroup\" aria-label=\"外观模式\">\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"auto\">跟随网站</button>\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"light\">浅色</button>\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"dark\">深色</button>\n        </div>\n      </section>\n\n      <!-- Toggle List -->\n      <section class=\"group card-list\">\n        <div class=\"row\">\n          <div class=\"row-info\">\n            <span class=\"row-label\">毛玻璃材质</span>\n            <span class=\"row-desc\">导航栏与侧边栏半透明模糊</span>\n          </div>\n          <label class=\"switch\">\n            <input type=\"checkbox\" id=\"glass\" />\n            <span class=\"slider\"></span>\n          </label>\n        </div>\n\n        <div class=\"row\">\n          <div class=\"row-info\">\n            <span class=\"row-label\">宽屏阅读视图</span>\n            <span class=\"row-desc\">自适应铺满 100% 屏幕宽度（全站生效）</span>\n          </div>\n          <label class=\"switch\">\n            <input type=\"checkbox\" id=\"wideWidth\" />\n            <span class=\"slider\"></span>\n          </label>\n        </div>\n\n        <div class=\"row\">\n          <div class=\"row-info\">\n            <span class=\"row-label\">隐藏右侧推广</span>\n            <span class=\"row-desc\">需要点击广告领积分时请关闭</span>\n          </div>\n          <label class=\"switch\">\n            <input type=\"checkbox\" id=\"hidePromo\" />\n            <span class=\"slider\"></span>\n          </label>\n        </div>\n\n        <div class=\"row\">\n          <div class=\"row-info\">\n            <span class=\"row-label\">专注阅读模式</span>\n            <span class=\"row-desc\">隐藏左侧公告与榜单小挂件</span>\n          </div>\n          <label class=\"switch\">\n            <input type=\"checkbox\" id=\"focusMode\" />\n            <span class=\"slider\"></span>\n          </label>\n        </div>\n\n        <div class=\"row\">\n          <div class=\"row-info\">\n            <span class=\"row-label\">饼友备注标签</span>\n            <span class=\"row-desc\">\n              <span id=\"tagCountDesc\">已备注 0 位</span> ·\n              <button type=\"button\" id=\"exportTagsBtn\" class=\"inline-link\">导出</button> /\n              <button type=\"button\" id=\"importTagsBtn\" class=\"inline-link\">导入</button>\n              <span id=\"backupStatus\" class=\"inline-status\"></span>\n              <input type=\"file\" id=\"importTagsFile\" accept=\"application/json,.json\" hidden />\n            </span>\n          </div>\n          <label class=\"switch\">\n            <input type=\"checkbox\" id=\"userTags\" />\n            <span class=\"slider\"></span>\n          </label>\n        </div>\n      </section>\n    </div>\n\n    <footer class=\"footer\">\n      <span class=\"us-version\">PureSB v2.0.0 · 脚本版</span>\n      <button type=\"button\" id=\"resetBtn\" class=\"reset-btn\">恢复默认</button>\n    </footer>\n  </div>";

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
        if (tagCountDesc) tagCountDesc.textContent = `已备注 ${Object.keys(map).length} 位`;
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
          a.download = `PureSB-user-tags-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
          URL.revokeObjectURL(url);
          setStatus(`已导出 ${Object.keys(map).length} 条备注`);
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
