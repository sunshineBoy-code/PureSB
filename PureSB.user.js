// ==UserScript==
// @name         PureSB
// @namespace    https://github.com/sunshineBoy-code/PureSB
// @version      2.1.1
// @description  PureSB v2.1 — 面向 linux.sb（烧饼社区）的多风格主题美化引擎，适配新版左侧并入居中布局、文章目录、红包卡片与屏蔽设置，内置 6 套高颜值皮肤、全屏宽屏视图、饼友备注标签与个人主页活跃热力图。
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
  const MAIN_CSS = "/* ==========================================================================\r\n   Linux.sb Apple UI — Inspired by Apple HIG (macOS Sequoia & iOS)\r\n   All rules scoped under html.lsb-apple-enabled for instant toggleable styling\r\n   ========================================================================== */\r\n\r\n/* --------------------------------------------------------------------------\r\n   1. Design Tokens & Accent Colors\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled {\r\n  /* Typography */\r\n  --lsb-font-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"SF Pro Display\",\r\n    \"PingFang SC\", \"Hiragino Sans GB\", \"Helvetica Neue\", \"Microsoft YaHei\", sans-serif;\r\n  --lsb-font-display: -apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"SF Pro Text\",\r\n    \"PingFang SC\", \"Hiragino Sans GB\", sans-serif;\r\n  --lsb-font-mono: \"SF Mono\", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\r\n\r\n  /* Radii */\r\n  --lsb-radius-xl: 18px;\r\n  --lsb-radius-lg: 14px;\r\n  --lsb-radius-md: 10px;\r\n  --lsb-radius-sm: 8px;\r\n  --lsb-radius-pill: 9999px;\r\n\r\n  /* Motion */\r\n  --lsb-ease: cubic-bezier(0.25, 0.1, 0.25, 1);\r\n  --lsb-spring: cubic-bezier(0.22, 1, 0.36, 1);\r\n\r\n  /* Light Palette (Apple System Colors) */\r\n  --lsb-bg: #f5f5f7;\r\n  --lsb-bg-elevated: rgba(255, 255, 255, 0.88);\r\n  --lsb-bg-solid: #ffffff;\r\n  --lsb-bg-secondary: #f2f2f7;\r\n  --lsb-bg-tertiary: rgba(118, 118, 128, 0.10);\r\n  --lsb-bg-hover: rgba(118, 118, 128, 0.08);\r\n  --lsb-glass-nav: rgba(255, 255, 255, 0.72);\r\n  --lsb-glass-card: rgba(255, 255, 255, 0.82);\r\n\r\n  --lsb-text: #1d1d1f;\r\n  --lsb-text-secondary: #6e6e73;\r\n  --lsb-text-tertiary: #86868b;\r\n  --lsb-text-quaternary: #aeaeb2;\r\n\r\n  --lsb-border: rgba(0, 0, 0, 0.07);\r\n  --lsb-border-strong: rgba(0, 0, 0, 0.12);\r\n  --lsb-separator: rgba(60, 60, 67, 0.10);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);\r\n  --lsb-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.03), 0 8px 24px rgba(0, 0, 0, 0.045);\r\n  --lsb-shadow-float: 0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);\r\n  --lsb-shadow-segment: 0 1px 3px rgba(0, 0, 0, 0.10), 0 1px 1px rgba(0, 0, 0, 0.04);\r\n\r\n  /* Default Accent: Apple Blue */\r\n  --lsb-accent: #0071e3;\r\n  --lsb-accent-hover: #0077ed;\r\n  --lsb-accent-fg: #ffffff;\r\n  --lsb-accent-soft: rgba(0, 113, 227, 0.10);\r\n  --lsb-accent-ring: rgba(0, 113, 227, 0.28);\r\n  --lsb-nav-inset: rgba(255, 255, 255, 0.35);\r\n\r\n  /* Semantic Colors */\r\n  --lsb-green: #34c759;\r\n  --lsb-green-soft: rgba(52, 199, 89, 0.12);\r\n  --lsb-red: #ff3b30;\r\n  --lsb-red-soft: rgba(255, 59, 48, 0.12);\r\n  --lsb-orange: #ff9500;\r\n  --lsb-orange-soft: rgba(255, 149, 0, 0.12);\r\n\r\n  /* Map onto Linux.sb native CSS variables */\r\n  --bg: var(--lsb-bg) !important;\r\n  --panel: var(--lsb-bg-solid) !important;\r\n  --line: var(--lsb-border) !important;\r\n  --line-soft: var(--lsb-separator) !important;\r\n  --text: var(--lsb-text) !important;\r\n  --text-muted: var(--lsb-text-secondary) !important;\r\n  --text-subtle: var(--lsb-text-tertiary) !important;\r\n  --text-disabled: var(--lsb-text-quaternary) !important;\r\n  --brand: var(--lsb-accent) !important;\r\n  --brand-hover: var(--lsb-accent-hover) !important;\r\n  --brand-soft: var(--lsb-accent-soft) !important;\r\n  --success: var(--lsb-green) !important;\r\n  --success-soft: var(--lsb-green-soft) !important;\r\n  --danger: var(--lsb-red) !important;\r\n  --danger-soft: var(--lsb-red-soft) !important;\r\n  --warning: var(--lsb-orange) !important;\r\n  --warning-soft: var(--lsb-orange-soft) !important;\r\n  --info: var(--lsb-accent) !important;\r\n  --info-soft: var(--lsb-accent-soft) !important;\r\n  --focus-ring: var(--lsb-accent-ring) !important;\r\n  --shadow-base: rgba(16, 24, 40, 0.04) !important;\r\n  --shadow-medium: rgba(16, 24, 40, 0.08) !important;\r\n  --backdrop: rgba(17, 24, 39, 0.36) !important;\r\n  --radius: var(--lsb-radius-lg) !important;\r\n  --radius-sm: var(--lsb-radius-sm) !important;\r\n  --font-mono: var(--lsb-font-mono) !important;\r\n}\r\n\r\n/* Force light promotion brightness when user forces PureSB light over site dark */\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"light\"] .sidebar-promotions-wrap {\r\n  filter: none !important;\r\n}\r\n\r\n/* Dark Mode Palette (auto-sync with linux.sb dark attributes or forced dark) */\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\r\n  --lsb-bg: #000000;\r\n  --lsb-bg-elevated: rgba(28, 28, 30, 0.88);\r\n  --lsb-bg-solid: #1c1c1e;\r\n  --lsb-bg-secondary: #2c2c2e;\r\n  --lsb-bg-tertiary: rgba(118, 118, 128, 0.24);\r\n  --lsb-bg-hover: rgba(255, 255, 255, 0.06);\r\n  --lsb-glass-nav: rgba(28, 28, 30, 0.72);\r\n  --lsb-glass-card: rgba(28, 28, 30, 0.80);\r\n\r\n  --lsb-text: #f5f5f7;\r\n  --lsb-text-secondary: #98989d;\r\n  --lsb-text-tertiary: #636366;\r\n  --lsb-text-quaternary: #48484a;\r\n\r\n  --lsb-border: rgba(255, 255, 255, 0.09);\r\n  --lsb-border-strong: rgba(255, 255, 255, 0.16);\r\n  --lsb-separator: rgba(255, 255, 255, 0.08);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.35);\r\n  --lsb-shadow-card: 0 2px 6px rgba(0, 0, 0, 0.35), 0 12px 32px rgba(0, 0, 0, 0.45);\r\n  --lsb-shadow-float: 0 8px 28px rgba(0, 0, 0, 0.55);\r\n  --lsb-shadow-segment: 0 2px 6px rgba(0, 0, 0, 0.45);\r\n\r\n  --lsb-accent: #0a84ff;\r\n  --lsb-accent-hover: #409cff;\r\n  --lsb-accent-fg: #ffffff;\r\n  --lsb-accent-soft: rgba(10, 132, 255, 0.18);\r\n  --lsb-accent-ring: rgba(10, 132, 255, 0.36);\r\n  --lsb-nav-inset: rgba(255, 255, 255, 0.06);\r\n\r\n  --lsb-green: #30d158;\r\n  --lsb-green-soft: rgba(48, 209, 88, 0.18);\r\n  --lsb-red: #ff453a;\r\n  --lsb-red-soft: rgba(255, 69, 58, 0.18);\r\n  --lsb-orange: #ff9f0a;\r\n  --lsb-orange-soft: rgba(255, 159, 10, 0.18);\r\n\r\n  --shadow-base: rgba(0, 0, 0, 0.38) !important;\r\n  --shadow-medium: rgba(0, 0, 0, 0.52) !important;\r\n  --backdrop: rgba(0, 0, 0, 0.54) !important;\r\n\r\n  color-scheme: dark;\r\n}\r\n\r\n/* Default Desktop Balance: align top bar + (left-fixed sidebar + main content) to the EXACT same left & right edges.\r\n   Matches updated linux.sb (>=1024px) layout where .forum-enhancements-left-fixed sits inside main.wrap (left: auto)\r\n   and .forum-enhancements-page-content offsets via margin-left: var(--forum-enhancements-left-space). */\r\nhtml.lsb-apple-enabled .top .bar {\r\n  padding-left: 12px !important;\r\n  padding-right: 12px !important;\r\n  box-sizing: border-box !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled main.wrap {\r\n  box-sizing: border-box !important;\r\n}\r\n\r\n@media (min-width: 1024px) {\r\n  html.lsb-apple-enabled body:has(.forum-enhancements-left-fixed) {\r\n    --forum-enhancements-left-space: 176px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled body:has(.forum-enhancements-left-fixed) :is(.wrap, .bar, .forum-more-panel, .footer) {\r\n    max-width: min(100%, calc(var(--forum-enhancements-page-width, 1200px) + 176px)) !important;\r\n    box-sizing: border-box !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled .forum-enhancements-left-fixed {\r\n    left: auto !important;\r\n    width: 164px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled .forum-enhancements-left-fixed + .forum-enhancements-page-content {\r\n    margin-left: 176px !important;\r\n    width: auto !important;\r\n    min-width: 0 !important;\r\n  }\r\n}\r\n\r\n/* Prevent top-bar crowding on medium desktop viewports (1024px - 1240px) in standard mode */\r\n@media (min-width: 1024px) and (max-width: 1240px) {\r\n  html.lsb-apple-enabled:not([data-lsb-width=\"wide\"]) form.meilisearch-search-top-form {\r\n    width: 176px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled:not([data-lsb-width=\"wide\"]) .forum-enhancements-top-menu a.forum-link,\r\n  html.lsb-apple-enabled:not([data-lsb-width=\"wide\"]) .top .bar-left-actions a {\r\n    padding: 5px 8px !important;\r\n    font-size: 12.5px !important;\r\n  }\r\n}\r\n\r\n/* Full-Width Fluid Mode (100% viewport adaptation across ALL pages, exact 16px left & right alignment) */\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] {\r\n  --forum-enhancements-page-width: calc(100vw - 32px) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .top {\r\n  padding-left: 0 !important;\r\n  padding-right: 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] body:has(.forum-enhancements-left-fixed) .top .bar {\r\n  max-width: 100% !important;\r\n  width: 100% !important;\r\n  padding-left: 16px !important;\r\n  padding-right: 16px !important;\r\n  box-sizing: border-box !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] main.wrap,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] body:has(.forum-enhancements-left-fixed) :is(.wrap, .forum-more-panel, .footer) {\r\n  max-width: 100% !important;\r\n  width: 100% !important;\r\n  padding-left: 16px !important;\r\n  padding-right: 16px !important;\r\n  box-sizing: border-box !important;\r\n}\r\n\r\n/* Keep .forum-enhancements-page-content width: auto so margin-left: 176px never causes horizontal overflow */\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-enhancements-page-content {\r\n  max-width: none !important;\r\n  width: auto !important;\r\n  min-width: 0 !important;\r\n  box-sizing: border-box !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-layout,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-main,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .search-page .forum-main,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .main-panel,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .meilisearch-search-page,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .invite-center-page,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .gacha-center-page,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .gacha-profile-page,\r\nhtml.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-oauth-workspace {\r\n  max-width: 100% !important;\r\n  width: 100% !important;\r\n  box-sizing: border-box !important;\r\n}\r\n\r\n@media (min-width: 1024px) {\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .forum-layout.forum-layout-has-sidebar {\r\n    grid-template-columns: minmax(0, 1fr) 256px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] aside.sidebar {\r\n    width: 256px !important;\r\n  }\r\n\r\n  /* Wide mode top bar: place search box cleanly between Brand (left) and Top Menu (right) with zero overlap */\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar {\r\n    position: relative !important;\r\n    display: flex !important;\r\n    align-items: center !important;\r\n    justify-content: flex-start !important;\r\n    gap: 14px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-left,\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-right {\r\n    display: contents !important;\r\n  }\r\n\r\n  /* Hide empty/site-hidden flex containers so display:contents never creates 0px phantom flex items */\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .forum-nav,\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-action-group:empty,\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-action-group-after-search:not(:has(> :not(.color-scheme-top-link))) {\r\n    display: none !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .brand {\r\n    order: 1 !important;\r\n    flex-shrink: 0 !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form {\r\n    order: 2 !important;\r\n    margin: 0 auto !important;\r\n    width: min(440px, 30vw) !important;\r\n    min-width: 160px !important;\r\n    max-width: 480px !important;\r\n    height: 36px !important;\r\n    flex: 1 1 260px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form input[type=\"search\"] {\r\n    width: 100% !important;\r\n    flex: 1 1 auto !important;\r\n    font-size: 14px !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-left-actions {\r\n    order: 3 !important;\r\n    flex: 0 1 auto !important;\r\n    margin-left: 0 !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-action-group-before-search {\r\n    order: 4 !important;\r\n    flex-shrink: 0 !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-action-group-after-search {\r\n    order: 5 !important;\r\n    flex-shrink: 0 !important;\r\n  }\r\n}\r\n\r\n/* True viewport-center alignment for the search box only when there is ample horizontal clearance (>=1680px) */\r\n@media (min-width: 1680px) {\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top form.meilisearch-search-top-form {\r\n    position: absolute !important;\r\n    left: 50% !important;\r\n    top: 50% !important;\r\n    transform: translate(-50%, -50%) !important;\r\n    margin: 0 !important;\r\n    width: min(520px, 30vw) !important;\r\n    max-width: 560px !important;\r\n    height: 36px !important;\r\n    z-index: 2 !important;\r\n  }\r\n\r\n  html.lsb-apple-enabled[data-lsb-width=\"wide\"] .top .bar-left-actions {\r\n    margin-left: auto !important;\r\n  }\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   2. Base Typography & Canvas\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled,\r\nhtml.lsb-apple-enabled body {\r\n  font-family: var(--lsb-font-sans) !important;\r\n  background-color: var(--lsb-bg) !important;\r\n  color: var(--lsb-text) !important;\r\n  -webkit-font-smoothing: antialiased;\r\n  -moz-osx-font-smoothing: grayscale;\r\n  text-rendering: optimizeLegibility;\r\n}\r\n\r\nhtml.lsb-apple-enabled a {\r\n  transition: color 0.18s var(--lsb-ease), background-color 0.18s var(--lsb-ease),\r\n    border-color 0.18s var(--lsb-ease), transform 0.18s var(--lsb-ease);\r\n}\r\n\r\nhtml.lsb-apple-enabled ::selection {\r\n  background: var(--lsb-accent-soft);\r\n  color: var(--lsb-accent);\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   3. Translucent Sticky Navigation Bar (.top > .bar)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .top {\r\n  position: sticky !important;\r\n  top: 0 !important;\r\n  z-index: 900 !important;\r\n  background: var(--lsb-glass-nav) !important;\r\n  border-bottom: 1px solid var(--lsb-border) !important;\r\n  box-shadow: 0 1px 0 var(--lsb-nav-inset) inset, var(--lsb-shadow-sm) !important;\r\n  transition: background-color 0.25s var(--lsb-ease);\r\n}\r\n\r\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .top {\r\n  -webkit-backdrop-filter: saturate(180%) blur(20px) !important;\r\n  backdrop-filter: saturate(180%) blur(20px) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .top .bar {\r\n  height: 54px !important;\r\n  gap: 14px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .top .brand {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-weight: 700 !important;\r\n  letter-spacing: -0.02em;\r\n  color: var(--lsb-text) !important;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-top-menu {\r\n  gap: 4px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-top-menu a.forum-link,\r\nhtml.lsb-apple-enabled .top .bar-left-actions a {\r\n  padding: 6px 11px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  font-size: 13.5px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-top-menu a.forum-link:hover,\r\nhtml.lsb-apple-enabled .top .bar-left-actions a:hover {\r\n  color: var(--lsb-text) !important;\r\n  background: var(--lsb-bg-hover) !important;\r\n}\r\n\r\n/* Spotlight-style Search Bar */\r\nhtml.lsb-apple-enabled form.meilisearch-search-top-form {\r\n  width: 220px !important;\r\n  height: 34px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  border: 1px solid transparent !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 2px 6px 2px 14px !important;\r\n  transition: background-color 0.2s var(--lsb-ease), border-color 0.2s var(--lsb-ease),\r\n    box-shadow 0.2s var(--lsb-ease), width 0.25s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled form.meilisearch-search-top-form:focus-within {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled form.meilisearch-search-top-form input[type=\"search\"] {\r\n  background: transparent !important;\r\n  border: none !important;\r\n  box-shadow: none !important;\r\n  color: var(--lsb-text) !important;\r\n  font-size: 13.5px !important;\r\n  outline: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled form.meilisearch-search-top-form input[type=\"search\"]::placeholder {\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled form.meilisearch-search-top-form button[type=\"submit\"] {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  border: none !important;\r\n  background: transparent !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  transition: background-color 0.18s var(--lsb-ease), color 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\n/* Hide native top-bar color scheme toggle (managed via PureSB popup instead) */\r\nhtml.lsb-apple-enabled a.color-scheme-top-link,\r\nhtml.lsb-apple-enabled .color-scheme-top-link {\r\n  display: none !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   4. Main Layout & macOS Floating Cards\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled main.wrap {\r\n  padding-top: 18px !important;\r\n  padding-bottom: 40px !important;\r\n}\r\n\r\n/* .home-shell is the native padded outer container (24px padding) */\r\nhtml.lsb-apple-enabled .home-shell {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-xl) !important;\r\n  box-shadow: var(--lsb-shadow-card) !important;\r\n  padding: 22px 24px !important;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  html.lsb-apple-enabled .home-shell {\r\n    padding: 16px 14px !important;\r\n    border-radius: var(--lsb-radius-lg) !important;\r\n  }\r\n}\r\n\r\n/* Keep .main-panel borderless & unboxed inside .home-shell so subpages\r\n   (邀请中心 / 称号中心 / 应用接入 / 登录页) never hug a 0px-padded border */\r\nhtml.lsb-apple-enabled .main-panel {\r\n  background: transparent !important;\r\n  border: none !important;\r\n  border-radius: 0 !important;\r\n  box-shadow: none !important;\r\n  overflow: visible !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .card,\r\nhtml.lsb-apple-enabled .sidebar-card,\r\nhtml.lsb-apple-enabled .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled .reply-panel,\r\nhtml.lsb-apple-enabled .topic-form-panel {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-xl) !important;\r\n  box-shadow: var(--lsb-shadow-card) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel,\r\nhtml.lsb-apple-enabled .topic-form-panel {\r\n  padding: 18px 20px !important;\r\n}\r\n\r\n/* Secondary cards inside subpages (邀请中心 / 称号中心 / 应用接入) */\r\nhtml.lsb-apple-enabled .form-panel,\r\nhtml.lsb-apple-enabled .gacha-market-section,\r\nhtml.lsb-apple-enabled .gacha-forge-panel,\r\nhtml.lsb-apple-enabled .gacha-recycle-panel,\r\nhtml.lsb-apple-enabled .gacha-recipe-panel,\r\nhtml.lsb-apple-enabled .forum-oauth-client,\r\nhtml.lsb-apple-enabled .invite-center-admin-panel {\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  border-color: var(--lsb-border) !important;\r\n}\r\n\r\n/* Topic bottom \"推荐节点\" card with proper inner padding */\r\nhtml.lsb-apple-enabled .node-popular {\r\n  margin-top: 20px !important;\r\n  padding: 16px 18px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  box-shadow: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .node-popular .node-popular-link {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 5px 12px !important;\r\n  box-shadow: var(--lsb-shadow-sm);\r\n}\r\n\r\nhtml.lsb-apple-enabled .node-popular .node-popular-link:hover {\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .sidebar-card,\r\nhtml.lsb-apple-enabled:not([data-lsb-glass=\"off\"]) .forum-enhancements-left-navigation {\r\n  background: var(--lsb-glass-card) !important;\r\n  -webkit-backdrop-filter: saturate(160%) blur(16px);\r\n  backdrop-filter: saturate(160%) blur(16px);\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   5. Left Sidebar — macOS Finder / System Settings Style\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .forum-enhancements-left-fixed {\r\n  top: 73px !important;\r\n  max-height: calc(100dvh - 85px) !important;\r\n  width: 164px !important;\r\n  gap: 12px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation {\r\n  padding: 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation ul {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding: 6px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li {\r\n  border-bottom: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  gap: 6px !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  padding: 6px 8px !important;\r\n  min-height: 30px !important;\r\n  font-size: 13px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  border: none !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li a.active,\r\nhtml.lsb-apple-enabled nav.forum-enhancements-left-navigation li.active > a {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-dot {\r\n  width: 6px !important;\r\n  height: 6px !important;\r\n  flex: 0 0 6px !important;\r\n  border-radius: 50% !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-name {\r\n  flex: 1 1 auto !important;\r\n  min-width: 0 !important;\r\n  overflow: hidden !important;\r\n  text-overflow: ellipsis !important;\r\n  white-space: nowrap !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-count {\r\n  flex: 0 0 auto !important;\r\n  margin-left: auto !important;\r\n  font-size: 11px !important;\r\n  font-variant-numeric: tabular-nums;\r\n  padding: 1px 5px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements,\r\nhtml.lsb-apple-enabled .daily_star_card {\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily_star_card .quick-wrap {\r\n  padding: 12px 10px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily_star_user {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  gap: 8px !important;\r\n  min-width: 0 !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  padding: 4px !important;\r\n  margin: 6px -4px 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily_star_user:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily_star_info {\r\n  min-width: 0 !important;\r\n  flex: 1 1 auto !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily_star_info strong {\r\n  display: block !important;\r\n  overflow: hidden !important;\r\n  text-overflow: ellipsis !important;\r\n  white-space: nowrap !important;\r\n  line-height: 1.35 !important;\r\n}\r\n\r\n/* Focus mode: optionally hide left star/announcement widgets */\r\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .forum-enhancements-left-announcements,\r\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .daily_star_card,\r\nhtml.lsb-apple-enabled[data-lsb-focus=\"on\"] .forum-enhancements-left-fixed > .card {\r\n  display: none !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   6. Homepage, Profile & Subpage Toolbars — Clean Apple Pill Tabs\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .topic-toolbar,\r\nhtml.lsb-apple-enabled .profile-toolbar {\r\n  padding: 0 0 12px !important;\r\n  margin-bottom: 10px !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n  background: transparent !important;\r\n  align-items: center !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-toolbar .tab-bar,\r\nhtml.lsb-apple-enabled .profile-toolbar .tab-bar,\r\nhtml.lsb-apple-enabled .main-panel > .tab-bar {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-toolbar a.tab,\r\nhtml.lsb-apple-enabled .profile-toolbar a.tab,\r\nhtml.lsb-apple-enabled .main-panel > .tab-bar a.tab {\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  padding: 5px 11px !important;\r\n  margin-left: 0 !important;\r\n  margin-top: 0 !important;\r\n  font-size: 13px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  border: 1px solid transparent !important;\r\n  background: transparent !important;\r\n  transition: all 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-toolbar a.tab:hover,\r\nhtml.lsb-apple-enabled .profile-toolbar a.tab:hover,\r\nhtml.lsb-apple-enabled .main-panel > .tab-bar a.tab:hover {\r\n  color: var(--lsb-text) !important;\r\n  background: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-toolbar a.tab.active,\r\nhtml.lsb-apple-enabled .topic-toolbar a.tab[aria-current=\"page\"],\r\nhtml.lsb-apple-enabled .profile-toolbar a.tab.active,\r\nhtml.lsb-apple-enabled .profile-toolbar a.tab[aria-current=\"page\"],\r\nhtml.lsb-apple-enabled .main-panel > .tab-bar a.tab.active,\r\nhtml.lsb-apple-enabled .main-panel > .tab-bar a.tab[aria-current=\"page\"] {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  border-color: transparent !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\n/* Keyword Filter Button (\"屏蔽设置\") & Settings Modal */\r\nhtml.lsb-apple-enabled .home-keyword-filter-button {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  gap: 5px !important;\r\n  height: 30px !important;\r\n  padding: 0 11px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 12.5px !important;\r\n  font-weight: 500 !important;\r\n  cursor: pointer !important;\r\n  transition: background-color 0.16s var(--lsb-ease), border-color 0.16s var(--lsb-ease),\r\n    color 0.16s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .home-keyword-filter-button:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .home-keyword-filter-settings,\r\nhtml.lsb-apple-enabled .sidebar-promotions-lottery-reward-dialog,\r\nhtml.lsb-apple-enabled .bio-card-pop {\r\n  background: var(--lsb-glass-nav) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-xl) !important;\r\n  box-shadow: var(--lsb-shadow-float) !important;\r\n  color: var(--lsb-text) !important;\r\n  -webkit-backdrop-filter: saturate(180%) blur(20px);\r\n  backdrop-filter: saturate(180%) blur(20px);\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   7. Topic List — Clean Spacing, Soft Hover & Pill Metadata\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled ul.post-list {\r\n  padding: 4px 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list > li.post-item {\r\n  padding: 14px 12px !important;\r\n  margin: 0 -12px !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n  transition: background-color 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list > li.post-item:last-child {\r\n  border-bottom: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list > li.post-item:hover {\r\n  background-color: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list > li.post-item.topic-pinned {\r\n  background-color: transparent !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list > li.post-item.topic-pinned:hover {\r\n  background-color: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-avatar {\r\n  border-radius: 50% !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  overflow: visible !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-avatar .avatar-profile-link,\r\nhtml.lsb-apple-enabled .user-avatar-big,\r\nhtml.lsb-apple-enabled .daily_star_avatar {\r\n  border-radius: 50% !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .dog_logic-forum-frame {\r\n  --dog_logic-frame-radius: 50% !important;\r\n  border-radius: 50% !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-avatar img.avatar-img,\r\nhtml.lsb-apple-enabled .user-avatar-big img.avatar-img,\r\nhtml.lsb-apple-enabled .daily_star_avatar img.avatar-img {\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  object-fit: cover !important;\r\n  border-radius: 50% !important;\r\n  box-shadow: 0 0 0 1px var(--lsb-border), var(--lsb-shadow-sm) !important;\r\n  transition: transform 0.2s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .online-users-host .online-users-dot {\r\n  right: 0 !important;\r\n  bottom: 0 !important;\r\n  border: 2px solid var(--lsb-bg-solid) !important;\r\n  background: var(--lsb-green) !important;\r\n  z-index: 2 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-avatar a:hover img.avatar-img {\r\n  transform: scale(1.06);\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-title-row a.post-title {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-size: 15.5px !important;\r\n  font-weight: 600 !important;\r\n  letter-spacing: -0.01em;\r\n  line-height: 1.45 !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-title-row a.post-title:hover {\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-title-row a.post-title:visited {\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-meta {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  flex-wrap: wrap !important;\r\n  gap: 6px 8px !important;\r\n  margin-top: 6px !important;\r\n  font-size: 12.5px !important;\r\n  line-height: 1.4 !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-meta span:not(.node-list-tags),\r\nhtml.lsb-apple-enabled .post-meta a {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  gap: 3px !important;\r\n  vertical-align: middle !important;\r\n  line-height: 1.4 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-meta svg.meta-icon {\r\n  flex-shrink: 0 !important;\r\n  vertical-align: middle !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.post-forum-badge,\r\nhtml.lsb-apple-enabled span.topic-badge,\r\nhtml.lsb-apple-enabled .node-topic-tags a,\r\nhtml.lsb-apple-enabled .user-uid-badge,\r\nhtml.lsb-apple-enabled .topic-op-badge {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 2px 9px !important;\r\n  font-size: 11.5px !important;\r\n  font-weight: 500 !important;\r\n  border: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.post-forum-badge {\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.post-forum-badge:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled span.topic-badge.pinned,\r\nhtml.lsb-apple-enabled span.topic-badge.pinned:not(.forum-pinned) {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled span.topic-badge.self-pin-promotion-badge {\r\n  background: var(--lsb-orange-soft) !important;\r\n  color: var(--lsb-orange) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\n/* Red-packet title status pills, unread notice, inline topic page pills & profile reply excerpts */\r\nhtml.lsb-apple-enabled .red-packet-title-status {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 2px 8px !important;\r\n  font-size: 11px !important;\r\n  font-weight: 600 !important;\r\n  line-height: 1.35 !important;\r\n  vertical-align: middle !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .red-packet-title-status.is-ended {\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .red-packet-title-status.is-discussion,\r\nhtml.lsb-apple-enabled .red-packet-title-status.is-random,\r\nhtml.lsb-apple-enabled .red-packet-title-status.is-fixed {\r\n  background: var(--lsb-orange-soft) !important;\r\n  color: var(--lsb-orange) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .red-packet-title-status.is-participated {\r\n  background: var(--lsb-green-soft) !important;\r\n  color: var(--lsb-green) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .unread-topic-notice {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 1px 7px !important;\r\n  font-size: 11px !important;\r\n  font-weight: 600 !important;\r\n  background: var(--lsb-red-soft) !important;\r\n  color: var(--lsb-red) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-pages a {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  padding: 0 6px !important;\r\n  font-size: 11px !important;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-pages a:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .profile-reply-excerpt {\r\n  margin: 6px 0 4px !important;\r\n  padding: 7px 11px !important;\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border-left: 2.5px solid var(--lsb-accent) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 13px !important;\r\n  line-height: 1.55 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-list-stats {\r\n  display: grid !important;\r\n  grid-template-columns: repeat(2, minmax(46px, auto)) !important;\r\n  flex: 0 0 auto !important;\r\n  align-self: center !important;\r\n  gap: 10px !important;\r\n  text-align: center !important;\r\n  font-variant-numeric: tabular-nums;\r\n  font-size: 12px !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-list-stats > span {\r\n  display: flex !important;\r\n  flex-direction: column !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  gap: 2px !important;\r\n  line-height: 1.3 !important;\r\n  white-space: nowrap !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-list-stats strong {\r\n  display: block !important;\r\n  min-width: 28px;\r\n  padding: 1px 8px;\r\n  border-radius: var(--lsb-radius-pill);\r\n  background: var(--lsb-bg-tertiary);\r\n  color: var(--lsb-accent) !important;\r\n  font-size: 12.5px !important;\r\n  font-weight: 600 !important;\r\n  line-height: 1.4 !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   8. Topic Detail Page — Apple Newsroom / Notes Reading Experience\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .main-panel > .breadcrumb {\r\n  padding: 0 0 10px !important;\r\n  font-size: 12.5px !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-topic-title {\r\n  padding: 16px 0 14px !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled h1.post-content-title {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-size: 22px !important;\r\n  font-weight: 700 !important;\r\n  letter-spacing: -0.022em !important;\r\n  line-height: 1.35 !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry:not(.quote-threads-child):not(.quick-reply-new-reply):not(.post-highlight) {\r\n  padding: 18px 0 !important;\r\n  margin: 0 !important;\r\n  border-radius: 0 !important;\r\n}\r\n\r\n/* Newly posted reply & highlighted reply — keep generous inner padding so avatar & text never hug left border */\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quick-reply-new-reply:not(.quote-threads-child),\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.post-highlight:not(.quote-threads-child) {\r\n  margin: 10px 0 !important;\r\n  padding: 16px 18px !important;\r\n  border: 1px solid var(--lsb-accent-ring) !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  background: var(--lsb-accent-soft) !important;\r\n}\r\n\r\n/* Nested / threaded replies (.quote-threads-child) — soft indented Apple sub-card */\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child,\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.quick-reply-new-reply {\r\n  margin: 6px 0 8px 42px !important;\r\n  padding: 12px 16px !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.quick-reply-new-reply {\r\n  border-color: var(--lsb-accent-ring) !important;\r\n  background: var(--lsb-accent-soft) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child::before {\r\n  display: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child.post-highlight {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quote-threads-toggle-row {\r\n  margin: 2px 0 10px 42px !important;\r\n  padding: 4px 0 6px 4px !important;\r\n  border-left: none !important;\r\n}\r\n\r\n@media (max-width: 720px) {\r\n  html.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry.quote-threads-child,\r\n  html.lsb-apple-enabled .quote-threads-toggle-row {\r\n    margin-left: 20px !important;\r\n  }\r\n}\r\n\r\nhtml.lsb-apple-enabled ul.post-list.topic-post-list > li.post-item.post-entry:hover {\r\n  background-color: transparent !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content {\r\n  font-size: 15px !important;\r\n  line-height: 1.78 !important;\r\n  letter-spacing: -0.005em;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content p {\r\n  margin: 0.85em 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content a {\r\n  color: var(--lsb-accent) !important;\r\n  text-decoration: none;\r\n  border-bottom: 1px solid transparent;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content a:hover {\r\n  border-bottom-color: var(--lsb-accent);\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content blockquote {\r\n  margin: 14px 0 !important;\r\n  padding: 12px 16px !important;\r\n  border-left: 3.5px solid var(--lsb-accent) !important;\r\n  border-radius: 0 var(--lsb-radius-md) var(--lsb-radius-md) 0 !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content pre {\r\n  position: relative !important;\r\n  padding: 16px 18px !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  background: #1d1d1f !important;\r\n  color: #f5f5f7 !important;\r\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\r\n  font-family: var(--lsb-font-mono) !important;\r\n  font-size: 13px !important;\r\n  line-height: 1.6 !important;\r\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);\r\n}\r\n\r\n/* Preserve top clearance when a code block includes the floating .code-block-lang header bar */\r\nhtml.lsb-apple-enabled .post-content pre:has(.code-block-lang) {\r\n  padding-top: 42px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content pre .code-block-lang {\r\n  border-radius: var(--lsb-radius-lg) var(--lsb-radius-lg) 0 0 !important;\r\n  font-family: var(--lsb-font-mono) !important;\r\n  font-size: 11.5px !important;\r\n  letter-spacing: 0.02em;\r\n}\r\n\r\n/* New Topic Detail Widgets: Red Packet Card, Footer Actions, Long Content Fold & Quote Refs */\r\nhtml.lsb-apple-enabled .red-packet-card {\r\n  margin-top: 16px !important;\r\n  padding: 16px 18px !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  background: linear-gradient(135deg, var(--lsb-orange-soft), var(--lsb-bg-secondary) 55%, var(--lsb-accent-soft)) !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-footer-actions {\r\n  border-top: 1px solid var(--lsb-separator) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-footer-actions button,\r\nhtml.lsb-apple-enabled .topic-footer-actions a.icon-action,\r\nhtml.lsb-apple-enabled .long-content-fold-toggle {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    border-color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .long-content-fold-toggle {\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-weight: 500 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .long-content-fold-toggle:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quote-threads-reference {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 1px 7px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 11.5px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quote-threads-deleted-placeholder {\r\n  margin: 6px 0 8px 42px !important;\r\n  padding: 10px 14px !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  border: 1px dashed var(--lsb-border-strong) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content :not(pre) > code {\r\n  padding: 2px 6px !important;\r\n  border-radius: 6px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-family: var(--lsb-font-mono) !important;\r\n  font-size: 0.88em !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-content img {\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  box-shadow: var(--lsb-shadow-sm);\r\n}\r\n\r\nhtml.lsb-apple-enabled .markdown-table-wrap {\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  overflow: hidden;\r\n}\r\n\r\nhtml.lsb-apple-enabled .replies-login-visible,\r\nhtml.lsb-apple-enabled .reply-login-box {\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  padding: 20px !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   9. Right Sidebar — Apple Account Card, macOS Grouped Menu & Daily Hot Topics\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled aside.sidebar {\r\n  gap: 14px !important;\r\n}\r\n\r\n/* Keep docked Article Outline card clear of the 54px sticky glass navbar (+6px delta over native 48px) */\r\n@media (min-width: 721px) {\r\n  html.lsb-apple-enabled body:has([data-back-to-top-layout][data-top-fixed=\"1\"][data-sidebar-fixed=\"1\"]) .sidebar {\r\n    --back-to-top-sidebar-offset: 66px !important;\r\n  }\r\n}\r\n\r\n/* Article Outline Card (\"文章目录\") */\r\nhtml.lsb-apple-enabled .topic-outline-card {\r\n  padding: 14px !important;\r\n  border-radius: var(--lsb-radius-xl) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-title {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-weight: 600 !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-toggle {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-toggle:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-link {\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-link:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .topic-outline-link.is-active {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\n/* Responsive fallback left navigation card (721px - 1023.98px) */\r\nhtml.lsb-apple-enabled .forum-enhancements-left-fallback a {\r\n  border-radius: var(--lsb-radius-md) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-fallback a.active {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\n/* User Card: Apple Account Overview & macOS System Settings Grouped Menu */\r\nhtml.lsb-apple-enabled .user-card .user-wrap {\r\n  padding: 16px 14px 12px !important;\r\n}\r\n\r\n/* Other-user profile follow button (.user-follow-card-link) — pill matching .btn-post */\r\nhtml.lsb-apple-enabled a.user-follow-card-link {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-accent-soft) !important;\r\n  border: 1px solid var(--lsb-accent-ring) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    border-color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.user-follow-card-link:hover {\r\n  background: var(--lsb-accent) !important;\r\n  border-color: transparent !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.user-follow-card-link.is-following {\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  border-color: transparent !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.user-follow-card-link.is-following:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.user-follow-card-link:active {\r\n  transform: scale(0.97) !important;\r\n}\r\n\r\n/* Compact ungrouped .user-links (e.g. other user's 4-link profile card) */\r\nhtml.lsb-apple-enabled .user-card .user-links:not(.lsb-macos-grouped) {\r\n  gap: 2px !important;\r\n  padding: 3px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: 12px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .user-card .user-links:not(.lsb-macos-grouped) > a {\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  gap: 4px !important;\r\n  min-height: 30px !important;\r\n  padding: 4px 6px !important;\r\n  border-radius: 8px !important;\r\n  font-size: 12px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .user-card .user-links:not(.lsb-macos-grouped) > a:hover {\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-accent) !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .user-follow-panel-info {\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: 12px !important;\r\n  padding: 11px 12px !important;\r\n  gap: 8px 10px !important;\r\n  margin: 12px 0 14px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .user-follow-panel-info > a:hover {\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\n/* macOS System Settings style grouped sections inside .user-links */\r\nhtml.lsb-apple-enabled .user-links.lsb-macos-grouped {\r\n  display: flex !important;\r\n  flex-direction: column !important;\r\n  gap: 10px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-title {\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.02em;\r\n  color: var(--lsb-text-tertiary);\r\n  padding: 0 6px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 2px;\r\n  padding: 3px;\r\n  background: var(--lsb-bg-secondary);\r\n  border: 1px solid var(--lsb-border);\r\n  border-radius: 12px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a {\r\n  position: relative !important;\r\n  display: flex !important;\r\n  align-items: center !important;\r\n  gap: 4px !important;\r\n  min-height: 30px !important;\r\n  padding: 4px 5px !important;\r\n  border-radius: 8px !important;\r\n  font-size: 12px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  white-space: nowrap !important;\r\n  overflow: visible !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    box-shadow 0.16s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:has(.notify-badge) {\r\n  gap: 3px !important;\r\n  padding: 4px 4px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:hover {\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-accent) !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a svg.meta-icon {\r\n  flex-shrink: 0 !important;\r\n  width: 13px !important;\r\n  height: 13px !important;\r\n  opacity: 0.78;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a:hover svg.meta-icon {\r\n  opacity: 1;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-menu-group-box > a .notify-badge {\r\n  margin-left: auto !important;\r\n  flex-shrink: 0 !important;\r\n  min-width: 16px !important;\r\n  height: 16px !important;\r\n  padding: 0 4px !important;\r\n  font-size: 10px !important;\r\n  line-height: 16px !important;\r\n  box-shadow: 0 2px 6px rgba(255, 59, 48, 0.28) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .card.sidebar-card {\r\n  border-radius: var(--lsb-radius-xl) !important;\r\n  overflow: hidden;\r\n}\r\n\r\n/* Daily Hot Topics: iOS 3-segment control for 24小时 / 36小时 / 一周 */\r\nhtml.lsb-apple-enabled .daily-hot-topics-card .quick-wrap {\r\n  padding: 14px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-tabs {\r\n  display: grid !important;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;\r\n  gap: 3px !important;\r\n  padding: 3px !important;\r\n  margin: 0 0 10px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab {\r\n  margin-left: 0 !important;\r\n  padding: 4px 2px !important;\r\n  border: none !important;\r\n  border-radius: 7px !important;\r\n  background: transparent !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 12px !important;\r\n  font-weight: 500 !important;\r\n  line-height: 1.4 !important;\r\n  text-align: center !important;\r\n  white-space: nowrap !important;\r\n  transition: all 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab:hover {\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-tabs .tab.active {\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-text) !important;\r\n  font-weight: 600 !important;\r\n  box-shadow: var(--lsb-shadow-segment) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .card.sidebar-card.sidebar-promotions-card {\r\n  background: transparent !important;\r\n  border: none !important;\r\n  box-shadow: none !important;\r\n  border-radius: 0 !important;\r\n  overflow: visible !important;\r\n  width: 100% !important;\r\n  min-width: 0 !important;\r\n  max-width: 100% !important;\r\n  -webkit-backdrop-filter: none !important;\r\n  backdrop-filter: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button {\r\n  width: 100% !important;\r\n  min-height: 32px !important;\r\n  margin-bottom: 8px !important;\r\n  padding: 6px 12px !important;\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 12px !important;\r\n  font-weight: 500 !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n  transition: background-color 0.16s var(--lsb-ease), border-color 0.16s var(--lsb-ease),\r\n    color 0.16s var(--lsb-ease), box-shadow 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:active {\r\n  transform: scale(0.98) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .sidebar-promotions-card .sidebar-promotions-visibility-button:focus-visible {\r\n  outline: none !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  box-shadow: 0 0 0 3px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .sidebar-promotions-card img,\r\nhtml.lsb-apple-enabled .sidebar-promotions-card a {\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  overflow: hidden;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-hide-promo=\"on\"] section.sidebar-promotions-card,\r\nhtml.lsb-apple-enabled[data-lsb-hide-promo=\"on\"] .sidebar-promotions-card {\r\n  display: none !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   10. Buttons, Inputs & Pagination — Apple Pill & Rounded Controls\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .btn,\r\nhtml.lsb-apple-enabled .btn-post,\r\nhtml.lsb-apple-enabled .topic-toolbar .tab-post,\r\nhtml.lsb-apple-enabled .side-auth a,\r\nhtml.lsb-apple-enabled .app-experience-reply-submit {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  font-weight: 500 !important;\r\n  letter-spacing: -0.01em;\r\n  transition: transform 0.14s var(--lsb-spring), background-color 0.18s var(--lsb-ease),\r\n    box-shadow 0.18s var(--lsb-ease), opacity 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn:active,\r\nhtml.lsb-apple-enabled .btn-post:active,\r\nhtml.lsb-apple-enabled .side-auth a:active {\r\n  transform: scale(0.97) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn:not(.alt):not(.danger),\r\nhtml.lsb-apple-enabled .btn-post,\r\nhtml.lsb-apple-enabled .topic-toolbar .tab-post,\r\nhtml.lsb-apple-enabled .side-auth a:first-child {\r\n  background: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n  border-color: transparent !important;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn:not(.alt):not(.danger):hover,\r\nhtml.lsb-apple-enabled .btn-post:hover,\r\nhtml.lsb-apple-enabled .topic-toolbar .tab-post:hover,\r\nhtml.lsb-apple-enabled .side-auth a:first-child:hover {\r\n  background: var(--lsb-accent-hover) !important;\r\n  box-shadow: 0 4px 12px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn.alt,\r\nhtml.lsb-apple-enabled .side-auth a:not(:first-child) {\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text) !important;\r\n  border: 1px solid transparent !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn.alt:hover,\r\nhtml.lsb-apple-enabled .side-auth a:not(:first-child):hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .btn.danger,\r\nhtml.lsb-apple-enabled button.danger {\r\n  background: var(--lsb-red) !important;\r\n  color: #ffffff !important;\r\n  border-color: transparent !important;\r\n}\r\n\r\n/* Inputs & Unified macOS-style Reply Editor (.nb-editor-field) */\r\nhtml.lsb-apple-enabled input[type=\"text\"],\r\nhtml.lsb-apple-enabled input[type=\"password\"],\r\nhtml.lsb-apple-enabled input[type=\"email\"],\r\nhtml.lsb-apple-enabled textarea,\r\nhtml.lsb-apple-enabled select {\r\n  border-radius: var(--lsb-radius-md) !important;\r\n  border: 1px solid var(--lsb-border-strong) !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-text) !important;\r\n  transition: border-color 0.18s var(--lsb-ease), box-shadow 0.18s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled input[type=\"text\"]:focus,\r\nhtml.lsb-apple-enabled input[type=\"password\"]:focus,\r\nhtml.lsb-apple-enabled input[type=\"email\"]:focus,\r\nhtml.lsb-apple-enabled textarea:focus,\r\nhtml.lsb-apple-enabled select:focus {\r\n  border-color: var(--lsb-accent) !important;\r\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\r\n  outline: none !important;\r\n}\r\n\r\n/* Seamless two-part NB Editor (top toolbar + bottom textarea without double borders or seam gap) */\r\nhtml.lsb-apple-enabled .nb-editor {\r\n  border: none !important;\r\n  border-radius: 0 !important;\r\n  background: transparent !important;\r\n  box-shadow: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor-bar {\r\n  padding: 6px 8px !important;\r\n  gap: 3px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border-strong) !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n  border-radius: var(--lsb-radius-md) var(--lsb-radius-md) 0 0 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn {\r\n  border-radius: 7px !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  transition: background-color 0.15s var(--lsb-ease), color 0.15s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn:hover,\r\nhtml.lsb-apple-enabled .nb-editor .nb-editor-btn.nb-editor-btn-active {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border-color: var(--lsb-border) !important;\r\n  color: var(--lsb-accent) !important;\r\n  box-shadow: var(--lsb-shadow-sm);\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor-field textarea[name=\"body\"] {\r\n  border-top: none !important;\r\n  border-radius: 0 0 var(--lsb-radius-md) var(--lsb-radius-md) !important;\r\n  padding: 12px 14px !important;\r\n  min-height: 124px !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n  line-height: 1.72 !important;\r\n  font-size: 14.5px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor-field textarea[name=\"body\"]:focus {\r\n  border-color: var(--lsb-border-strong) !important;\r\n  box-shadow: inset 0 0 0 1.5px var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor-preview {\r\n  border: 1px solid var(--lsb-border-strong) !important;\r\n  border-top: none !important;\r\n  border-radius: 0 0 var(--lsb-radius-md) var(--lsb-radius-md) !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .nb-editor-panel {\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-glass-nav) !important;\r\n  box-shadow: var(--lsb-shadow-float) !important;\r\n  -webkit-backdrop-filter: saturate(180%) blur(20px);\r\n  backdrop-filter: saturate(180%) blur(20px);\r\n}\r\n\r\nhtml.lsb-apple-enabled .attachment-drop-float {\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  box-shadow: var(--lsb-shadow-sm);\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    border-color 0.16s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .attachment-drop-float:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\n/* Reply panel header, @mention link & primary submit button */\r\nhtml.lsb-apple-enabled .reply-panel-head {\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n  margin-bottom: 12px !important;\r\n  padding-bottom: 10px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel-head h3 {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-size: 16px !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel-head .reply-status {\r\n  padding: 2px 10px !important;\r\n  font-size: 12px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quick-reply-actions {\r\n  margin-top: 4px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quick-reply-mention {\r\n  padding: 5px 12px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 12.5px !important;\r\n  font-weight: 500 !important;\r\n  text-decoration: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quick-reply-mention:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"],\r\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"],\r\nhtml.lsb-apple-enabled .quick-reply-main-action button {\r\n  min-width: 88px !important;\r\n  height: 34px !important;\r\n  padding: 0 18px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  border: none !important;\r\n  background: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n  font-size: 13.5px !important;\r\n  font-weight: 500 !important;\r\n  cursor: pointer !important;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08) !important;\r\n  transition: background-color 0.16s var(--lsb-ease), box-shadow 0.16s var(--lsb-ease),\r\n    transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"]:hover,\r\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"]:hover,\r\nhtml.lsb-apple-enabled .quick-reply-main-action button:hover {\r\n  background: var(--lsb-accent-hover) !important;\r\n  box-shadow: 0 4px 12px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .reply-panel button[type=\"submit\"]:active,\r\nhtml.lsb-apple-enabled .quick-reply-actions button[type=\"submit\"]:active,\r\nhtml.lsb-apple-enabled .quick-reply-main-action button:active {\r\n  transform: scale(0.96) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .quick-reply-main-action input[type=\"text\"] {\r\n  flex: 1 1 auto !important;\r\n  height: 34px !important;\r\n  padding: 0 14px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  font-size: 13px !important;\r\n}\r\n\r\n/* Pagination — macOS Floating Pill Bar */\r\nhtml.lsb-apple-enabled .pagination-bar {\r\n  padding: 18px 0 6px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination ul {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  gap: 4px !important;\r\n  padding: 4px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.03) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination li,\r\nhtml.lsb-apple-enabled .pagination li.active {\r\n  background: transparent !important;\r\n  border: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination li > a,\r\nhtml.lsb-apple-enabled .search-page-pagination button {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  min-width: 30px !important;\r\n  height: 30px !important;\r\n  padding: 0 11px !important;\r\n  border: none !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: transparent !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 13px !important;\r\n  font-weight: 500 !important;\r\n  font-variant-numeric: tabular-nums;\r\n  text-decoration: none !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    box-shadow 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination li:not(.active) > a:hover,\r\nhtml.lsb-apple-enabled .search-page-pagination button:hover {\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-text) !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination li > a:active,\r\nhtml.lsb-apple-enabled .search-page-pagination button:active {\r\n  transform: scale(0.95) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination li.active > a,\r\nhtml.lsb-apple-enabled .search-page-pagination li.active > span {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  min-width: 30px !important;\r\n  height: 30px !important;\r\n  padding: 0 11px !important;\r\n  border: none !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n  font-weight: 600 !important;\r\n  box-shadow: 0 2px 8px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .pagination .ellipsis {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  min-width: 24px !important;\r\n  height: 30px !important;\r\n  padding: 0 4px !important;\r\n  border: none !important;\r\n  background: transparent !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n  pointer-events: none;\r\n}\r\n\r\n/* Compact pagination when placed inside top .tab-bar */\r\nhtml.lsb-apple-enabled .tab-bar > .pagination ul {\r\n  padding: 3px !important;\r\n  gap: 2px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .tab-bar > .pagination li > a,\r\nhtml.lsb-apple-enabled .tab-bar > .pagination .ellipsis {\r\n  min-width: 24px !important;\r\n  height: 24px !important;\r\n  padding: 0 8px !important;\r\n  font-size: 12px !important;\r\n}\r\n\r\n/* Meilisearch Results Pagination (/search) */\r\nhtml.lsb-apple-enabled .meilisearch-search-pagination {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  gap: 6px !important;\r\n  margin: 12px auto 0 !important;\r\n  padding: 4px 6px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-pagination > span {\r\n  padding: 4px 12px !important;\r\n  font-size: 12.5px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  height: 30px !important;\r\n  padding: 0 14px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-size: 13px !important;\r\n  font-weight: 500 !important;\r\n  text-decoration: none !important;\r\n  box-shadow: var(--lsb-shadow-sm) !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a:hover {\r\n  background: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n  text-decoration: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-pagination > a:active {\r\n  transform: scale(0.96) !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   11. Back-to-Top & macOS Scrollbar\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .back-to-top-button {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-glass-nav) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  box-shadow: var(--lsb-shadow-float) !important;\r\n  color: var(--lsb-text) !important;\r\n  -webkit-backdrop-filter: saturate(180%) blur(16px);\r\n  backdrop-filter: saturate(180%) blur(16px);\r\n}\r\n\r\nhtml.lsb-apple-enabled ::-webkit-scrollbar {\r\n  width: 8px;\r\n  height: 8px;\r\n}\r\n\r\nhtml.lsb-apple-enabled ::-webkit-scrollbar-track {\r\n  background: transparent;\r\n}\r\n\r\nhtml.lsb-apple-enabled ::-webkit-scrollbar-thumb {\r\n  background: rgba(128, 128, 134, 0.32);\r\n  border-radius: 9999px;\r\n  border: 2px solid transparent;\r\n  background-clip: padding-box;\r\n}\r\n\r\nhtml.lsb-apple-enabled ::-webkit-scrollbar-thumb:hover {\r\n  background: rgba(128, 128, 134, 0.55);\r\n  border: 2px solid transparent;\r\n  background-clip: padding-box;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   12. Apple Polish & Micro-Details\r\n   -------------------------------------------------------------------------- */\r\n\r\n/* Subtle macOS Dark Mode top rim highlight on elevated surfaces */\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .card,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .sidebar-card,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .card,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .sidebar-card,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .card,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .sidebar-card,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation {\r\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), var(--lsb-shadow-card) !important;\r\n}\r\n\r\n/* Daily Hot Topics & Left Announcements list hover polish */\r\nhtml.lsb-apple-enabled .daily-hot-topics-list li {\r\n  border-bottom-color: var(--lsb-separator) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-list li a {\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  padding: 7px 6px !important;\r\n  margin: 0 -6px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover .daily-hot-topics-title {\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .daily-hot-topics-list li a:hover::before {\r\n  background: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements a {\r\n  border-radius: var(--lsb-radius-sm) !important;\r\n  padding: 4px 6px !important;\r\n  margin: 0 -6px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .forum-enhancements-left-announcements a:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\n/* Post action / reaction micro-buttons */\r\nhtml.lsb-apple-enabled .post-ops button,\r\nhtml.lsb-apple-enabled .post-action-form button,\r\nhtml.lsb-apple-enabled .donate-topic-reaction-action {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 3px 10px !important;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-ops button:hover,\r\nhtml.lsb-apple-enabled .post-action-form button:hover,\r\nhtml.lsb-apple-enabled .donate-topic-reaction-action:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-ops button:active,\r\nhtml.lsb-apple-enabled .donate-topic-reaction-action:active {\r\n  transform: scale(0.95) !important;\r\n}\r\n\r\n/* Markdown Tables & Post Signatures */\r\nhtml.lsb-apple-enabled .markdown-table-wrap table {\r\n  border-collapse: collapse !important;\r\n  width: 100%;\r\n  font-size: 13.5px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .markdown-table-wrap th {\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text) !important;\r\n  font-weight: 600 !important;\r\n  padding: 10px 14px !important;\r\n  border-bottom: 1px solid var(--lsb-border-strong) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .markdown-table-wrap td {\r\n  padding: 9px 14px !important;\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .markdown-table-wrap tr:last-child td {\r\n  border-bottom: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-signature-content {\r\n  border-top: 1px solid var(--lsb-separator) !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n  font-size: 12.5px !important;\r\n}\r\n\r\n/* Floating Search / Dropdown menus */\r\nhtml.lsb-apple-enabled .meilisearch-search-dropdown,\r\nhtml.lsb-apple-enabled .dropdown-menu {\r\n  background: var(--lsb-glass-nav) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  box-shadow: var(--lsb-shadow-float) !important;\r\n  -webkit-backdrop-filter: saturate(180%) blur(20px);\r\n  backdrop-filter: saturate(180%) blur(20px);\r\n}\r\n\r\n/* Search Results Page (/search) — Apple Spotlight Results Style */\r\nhtml.lsb-apple-enabled .meilisearch-search-head h2 {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-size: 20px !important;\r\n  font-weight: 700 !important;\r\n  letter-spacing: -0.02em;\r\n}\r\n\r\nhtml.lsb-apple-enabled label.meilisearch-search-input {\r\n  height: 46px !important;\r\n  padding: 4px 4px 4px 16px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border-strong) !important;\r\n  transition: background-color 0.2s var(--lsb-ease), border-color 0.2s var(--lsb-ease),\r\n    box-shadow 0.2s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled label.meilisearch-search-input:focus-within {\r\n  background: var(--lsb-bg-solid) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  box-shadow: 0 0 0 3.5px var(--lsb-accent-ring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled label.meilisearch-search-input input[type=\"search\"] {\r\n  background: transparent !important;\r\n  color: var(--lsb-text) !important;\r\n  font-size: 14.5px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled label.meilisearch-search-input button[type=\"submit\"] {\r\n  height: 36px !important;\r\n  padding: 0 20px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  background: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent-fg, #ffffff) !important;\r\n  font-weight: 500 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled label.meilisearch-search-input button[type=\"submit\"]:hover {\r\n  background: var(--lsb-accent-hover) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled nav.meilisearch-search-scopes {\r\n  border-bottom: 1px solid var(--lsb-separator) !important;\r\n  padding-bottom: 10px !important;\r\n  gap: 6px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.meilisearch-search-scope {\r\n  border-bottom: none !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 6px 14px !important;\r\n  font-size: 13px !important;\r\n  font-weight: 500 !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.meilisearch-search-scope:hover {\r\n  background: var(--lsb-bg-hover) !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.meilisearch-search-scope.is-active {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled li.meilisearch-search-result,\r\nhtml.lsb-apple-enabled .meilisearch-search-user-result {\r\n  padding: 18px 20px !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-solid) !important;\r\n  transition: border-color 0.18s var(--lsb-ease), box-shadow 0.18s var(--lsb-ease),\r\n    transform 0.18s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled li.meilisearch-search-result:hover,\r\nhtml.lsb-apple-enabled .meilisearch-search-user-result:hover {\r\n  border-color: var(--lsb-accent-ring) !important;\r\n  box-shadow: var(--lsb-shadow-card) !important;\r\n  transform: translateY(-1px);\r\n}\r\n\r\nhtml.lsb-apple-enabled a.meilisearch-search-result-title {\r\n  font-family: var(--lsb-font-display) !important;\r\n  font-size: 16px !important;\r\n  font-weight: 600 !important;\r\n  color: var(--lsb-text) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled a.meilisearch-search-result-title:hover {\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-highlight {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  padding: 0 4px !important;\r\n  border-radius: 4px !important;\r\n  font-weight: 600 !important;\r\n}\r\n\r\n/* Search sort controls in .meilisearch-search-summary */\r\nhtml.lsb-apple-enabled .meilisearch-search-summary button[type=\"submit\"] {\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  padding: 4px 12px !important;\r\n  background: var(--lsb-bg-tertiary) !important;\r\n  color: var(--lsb-text) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  font-size: 12.5px !important;\r\n  font-weight: 500 !important;\r\n  cursor: pointer !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .meilisearch-search-summary button[type=\"submit\"]:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   13. User Tags & Notes (饼友备注标签)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .lsb-user-tag-wrap {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  vertical-align: middle !important;\r\n  margin-left: 4px !important;\r\n  line-height: 1 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-user-tag-pill {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  gap: 3px !important;\r\n  height: 19px !important;\r\n  padding: 0 7px !important;\r\n  border: none !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  font-family: var(--lsb-font-sans) !important;\r\n  font-size: 11px !important;\r\n  font-weight: 600 !important;\r\n  line-height: 1 !important;\r\n  white-space: nowrap !important;\r\n  cursor: pointer !important;\r\n  transition: filter 0.15s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-user-tag-pill:hover {\r\n  filter: brightness(0.95);\r\n  transform: translateY(-0.5px);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-user-tag-pill:active {\r\n  transform: scale(0.95);\r\n}\r\n\r\n/* 6 Apple System Tag Colors (Light Mode) */\r\nhtml.lsb-apple-enabled .lsb-tag-blue   { background: rgba(0, 122, 255, 0.13) !important; color: #0066d6 !important; }\r\nhtml.lsb-apple-enabled .lsb-tag-green  { background: rgba(52, 199, 89, 0.15) !important; color: #1e7e34 !important; }\r\nhtml.lsb-apple-enabled .lsb-tag-purple { background: rgba(175, 82, 222, 0.14) !important; color: #8944ab !important; }\r\nhtml.lsb-apple-enabled .lsb-tag-orange { background: rgba(255, 149, 0, 0.16) !important; color: #c45d00 !important; }\r\nhtml.lsb-apple-enabled .lsb-tag-red    { background: rgba(255, 59, 48, 0.14) !important; color: #d70015 !important; }\r\nhtml.lsb-apple-enabled .lsb-tag-gray   { background: rgba(142, 142, 147, 0.16) !important; color: #5c5c60 !important; }\r\n\r\n/* Dark Mode Tag Colors (also applies to inherently dark themes: linear & vscode) */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-blue,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-blue,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-blue,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-blue   { background: rgba(10, 132, 255, 0.22) !important; color: #64b5ff !important; }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-green,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-green,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-green,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-green  { background: rgba(48, 209, 88, 0.22) !important; color: #5ce17e !important; }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-purple,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-purple,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-purple,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-purple { background: rgba(191, 90, 242, 0.24) !important; color: #da8fff !important; }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-orange,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-orange,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-orange,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-orange { background: rgba(255, 159, 10, 0.24) !important; color: #ffb340 !important; }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-red,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-red,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-red,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-red    { background: rgba(255, 69, 58, 0.24) !important; color: #ff6961 !important; }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-tag-gray,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-tag-gray,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-tag-gray,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-tag-gray   { background: rgba(142, 142, 147, 0.28) !important; color: #c7c7cc !important; }\r\n\r\nhtml.lsb-apple-enabled .lsb-user-tag-wrap:empty {\r\n  display: none !important;\r\n}\r\n\r\n/* Subtle edit trigger: completely hidden until hovering post header (zero clutter) */\r\nhtml.lsb-apple-enabled .lsb-user-tag-add {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  justify-content: center !important;\r\n  width: 18px !important;\r\n  height: 18px !important;\r\n  padding: 0 !important;\r\n  border: 1px solid transparent !important;\r\n  border-radius: 50% !important;\r\n  background: transparent !important;\r\n  color: var(--lsb-text-tertiary) !important;\r\n  font-size: 11px !important;\r\n  line-height: 1 !important;\r\n  cursor: pointer !important;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transition: opacity 0.16s var(--lsb-ease), background-color 0.16s var(--lsb-ease),\r\n    color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .post-head:hover .lsb-user-tag-add,\r\nhtml.lsb-apple-enabled .post-entry:hover .post-head .lsb-user-tag-add,\r\nhtml.lsb-apple-enabled .lsb-user-tag-add:focus-visible {\r\n  opacity: 0.85;\r\n  pointer-events: auto;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-user-tag-add:hover {\r\n  opacity: 1;\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  transform: scale(1.08);\r\n}\r\n\r\n/* Profile page dedicated tag button inside sidebar .user-header-info */\r\nhtml.lsb-apple-enabled .lsb-profile-tag-row {\r\n  margin-top: 6px;\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-profile-tag-btn {\r\n  display: inline-flex !important;\r\n  align-items: center !important;\r\n  gap: 4px !important;\r\n  height: 22px !important;\r\n  padding: 0 9px !important;\r\n  border-radius: var(--lsb-radius-pill) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  color: var(--lsb-text-secondary) !important;\r\n  font-size: 11.5px !important;\r\n  font-weight: 500 !important;\r\n  cursor: pointer !important;\r\n  transition: background-color 0.15s var(--lsb-ease), color 0.15s var(--lsb-ease),\r\n    border-color 0.15s var(--lsb-ease) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-profile-tag-btn:hover {\r\n  background: var(--lsb-accent-soft) !important;\r\n  border-color: var(--lsb-accent) !important;\r\n  color: var(--lsb-accent) !important;\r\n}\r\n\r\n/* macOS Frosted Glass Modal for Editing User Tags */\r\n.lsb-tag-modal-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 99999;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 16px;\r\n  background: rgba(0, 0, 0, 0.28);\r\n  -webkit-backdrop-filter: blur(6px);\r\n  backdrop-filter: blur(6px);\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  transition: opacity 0.18s ease;\r\n}\r\n\r\n.lsb-tag-modal-backdrop.open {\r\n  opacity: 1;\r\n  pointer-events: auto;\r\n}\r\n\r\n.lsb-tag-modal {\r\n  width: 100%;\r\n  max-width: 360px;\r\n  background: var(--lsb-glass-nav, rgba(255, 255, 255, 0.92));\r\n  color: var(--lsb-text, #1d1d1f);\r\n  border: 1px solid var(--lsb-border, rgba(0, 0, 0, 0.08));\r\n  border-radius: 18px;\r\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22), 0 1px 3px rgba(0, 0, 0, 0.08);\r\n  -webkit-backdrop-filter: saturate(180%) blur(24px);\r\n  backdrop-filter: saturate(180%) blur(24px);\r\n  overflow: hidden;\r\n  font-family: var(--lsb-font-sans, -apple-system, BlinkMacSystemFont, \"PingFang SC\", sans-serif);\r\n  transform: scale(0.95) translateY(6px);\r\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\r\n}\r\n\r\n.lsb-tag-modal-backdrop.open .lsb-tag-modal {\r\n  transform: scale(1) translateY(0);\r\n}\r\n\r\n.lsb-tag-modal-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 14px 16px 10px;\r\n  border-bottom: 1px solid var(--lsb-separator, rgba(60, 60, 67, 0.10));\r\n}\r\n\r\n.lsb-tag-modal-user {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n}\r\n\r\n.lsb-tm-name {\r\n  font-size: 14.5px;\r\n  font-weight: 600;\r\n  color: var(--lsb-text, #1d1d1f);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.lsb-tm-uid {\r\n  padding: 1px 7px;\r\n  border-radius: 9999px;\r\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\r\n  color: var(--lsb-text-secondary, #6e6e73);\r\n  font-size: 11px;\r\n  font-family: var(--lsb-font-mono, monospace);\r\n  flex-shrink: 0;\r\n}\r\n\r\n.lsb-tm-close {\r\n  width: 26px;\r\n  height: 26px;\r\n  border: none;\r\n  border-radius: 50%;\r\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\r\n  color: var(--lsb-text-secondary, #6e6e73);\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.lsb-tm-close:hover {\r\n  background: var(--lsb-bg-hover, rgba(118, 118, 128, 0.20));\r\n  color: var(--lsb-text, #1d1d1f);\r\n}\r\n\r\n.lsb-tag-modal-body {\r\n  padding: 14px 16px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.lsb-tm-field {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n}\r\n\r\n.lsb-tm-field label {\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--lsb-text-secondary, #6e6e73);\r\n}\r\n\r\n.lsb-tm-field input {\r\n  width: 100%;\r\n  height: 36px;\r\n  padding: 0 12px;\r\n  border-radius: 10px !important;\r\n  border: 1px solid var(--lsb-border-strong, rgba(0, 0, 0, 0.12)) !important;\r\n  background: var(--lsb-bg-solid, #ffffff) !important;\r\n  color: var(--lsb-text, #1d1d1f) !important;\r\n  font-size: 13px !important;\r\n  box-sizing: border-box;\r\n}\r\n\r\n.lsb-tm-presets {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin-top: -4px;\r\n}\r\n\r\n.lsb-tm-preset {\r\n  padding: 3px 9px;\r\n  border-radius: 9999px;\r\n  border: 1px solid var(--lsb-border, rgba(0, 0, 0, 0.08));\r\n  background: var(--lsb-bg-secondary, #f2f2f7);\r\n  color: var(--lsb-text-secondary, #6e6e73);\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  transition: all 0.15s ease;\r\n}\r\n\r\n.lsb-tm-preset:hover {\r\n  background: var(--lsb-accent-soft, rgba(0, 113, 227, 0.10));\r\n  border-color: var(--lsb-accent, #0071e3);\r\n  color: var(--lsb-accent, #0071e3);\r\n}\r\n\r\n.lsb-tm-colors {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 2px 0;\r\n}\r\n\r\n.lsb-tm-color {\r\n  width: 24px;\r\n  height: 24px;\r\n  border-radius: 50%;\r\n  border: 2px solid transparent;\r\n  background: var(--lsb-dot);\r\n  cursor: pointer;\r\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\r\n}\r\n\r\n.lsb-tm-color:hover {\r\n  transform: scale(1.12);\r\n}\r\n\r\n.lsb-tm-color.active {\r\n  box-shadow: 0 0 0 2px var(--lsb-bg-solid, #ffffff), 0 0 0 4px var(--lsb-dot);\r\n  transform: scale(1.06);\r\n}\r\n\r\n.lsb-tag-modal-foot {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 10px 16px 14px;\r\n  border-top: 1px solid var(--lsb-separator, rgba(60, 60, 67, 0.10));\r\n}\r\n\r\n.lsb-tm-foot-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.lsb-tm-delete {\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--lsb-red, #ff3b30);\r\n  font-size: 12.5px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  padding: 6px 8px;\r\n  border-radius: 8px;\r\n}\r\n\r\n.lsb-tm-delete:hover {\r\n  background: var(--lsb-red-soft, rgba(255, 59, 48, 0.12));\r\n}\r\n\r\n.lsb-tm-cancel {\r\n  border: none;\r\n  background: var(--lsb-bg-tertiary, rgba(118, 118, 128, 0.12));\r\n  color: var(--lsb-text, #1d1d1f);\r\n  font-size: 12.5px;\r\n  font-weight: 500;\r\n  padding: 6px 14px;\r\n  border-radius: 9999px;\r\n  cursor: pointer;\r\n}\r\n\r\n.lsb-tm-cancel:hover {\r\n  background: var(--lsb-bg-hover, rgba(118, 118, 128, 0.20));\r\n}\r\n\r\n.lsb-tm-save {\r\n  border: none;\r\n  background: var(--lsb-accent, #0071e3);\r\n  color: var(--lsb-accent-fg, #ffffff);\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n  padding: 6px 16px;\r\n  border-radius: 9999px;\r\n  cursor: pointer;\r\n}\r\n\r\n.lsb-tm-save:hover {\r\n  background: var(--lsb-accent-hover, #0077ed);\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   14. Personal Activity Heatmap (个人活跃热力图 — /user/<UID>)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled .lsb-heatmap-card {\r\n  margin: 0 0 16px !important;\r\n  padding: 15px 18px 13px !important;\r\n  background: var(--lsb-bg-secondary) !important;\r\n  border: 1px solid var(--lsb-border) !important;\r\n  border-radius: var(--lsb-radius-lg) !important;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 11px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  flex-wrap: wrap;\r\n  gap: 8px 12px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-title-wrap {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 7px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-title {\r\n  font-family: var(--lsb-font-display);\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: var(--lsb-text);\r\n  letter-spacing: -0.01em;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 2px 8px;\r\n  border-radius: var(--lsb-radius-pill);\r\n  background: var(--lsb-bg-solid);\r\n  border: 1px solid var(--lsb-border);\r\n  font-size: 11.5px;\r\n  color: var(--lsb-text-secondary);\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-pill b {\r\n  color: var(--lsb-text);\r\n  font-weight: 600;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-pill-streak {\r\n  background: var(--lsb-green-soft);\r\n  border-color: transparent;\r\n  color: var(--lsb-green);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-pill-streak b {\r\n  color: var(--lsb-green);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-right {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-readout {\r\n  font-size: 12px;\r\n  color: var(--lsb-text-tertiary);\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-sync {\r\n  padding: 4px 11px;\r\n  border-radius: var(--lsb-radius-pill);\r\n  border: 1px solid var(--lsb-border);\r\n  background: var(--lsb-bg-solid);\r\n  color: var(--lsb-text-secondary);\r\n  font-size: 11.5px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: background-color 0.16s var(--lsb-ease), color 0.16s var(--lsb-ease),\r\n    border-color 0.16s var(--lsb-ease), transform 0.14s var(--lsb-spring);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-sync:hover:not(:disabled) {\r\n  border-color: var(--lsb-accent);\r\n  color: var(--lsb-accent);\r\n  background: var(--lsb-accent-soft);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-sync:active:not(:disabled) {\r\n  transform: scale(0.95);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-sync:disabled {\r\n  opacity: 0.6;\r\n  cursor: wait;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-scroll {\r\n  width: 100%;\r\n  overflow-x: auto;\r\n  padding: 2px 0;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-grid {\r\n  display: grid;\r\n  grid-auto-flow: column;\r\n  grid-template-rows: repeat(7, 12px);\r\n  grid-auto-columns: 12px;\r\n  gap: 3.5px;\r\n  width: max-content;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-cell {\r\n  display: inline-block;\r\n  width: 12px;\r\n  height: 12px;\r\n  border-radius: 3px;\r\n  transition: transform 0.12s var(--lsb-spring);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-grid .lsb-hm-cell:not(.lsb-hm-future):hover {\r\n  transform: scale(1.28);\r\n  outline: 1.5px solid var(--lsb-text-tertiary);\r\n  outline-offset: 1px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-future {\r\n  opacity: 0.25;\r\n  pointer-events: none;\r\n}\r\n\r\n/* Light Mode Apple Green Ramp */\r\nhtml.lsb-apple-enabled .lsb-hm-0 { background: rgba(142, 142, 147, 0.16); }\r\nhtml.lsb-apple-enabled .lsb-hm-1 { background: rgba(52, 199, 89, 0.30); }\r\nhtml.lsb-apple-enabled .lsb-hm-2 { background: rgba(52, 199, 89, 0.56); }\r\nhtml.lsb-apple-enabled .lsb-hm-3 { background: rgba(40, 167, 69, 0.80); }\r\nhtml.lsb-apple-enabled .lsb-hm-4 { background: #248a3d; }\r\n\r\n/* Dark Mode Apple Green Ramp (also applies to inherently dark themes: linear & vscode) */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-0,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-0,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-0,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-0 { background: rgba(255, 255, 255, 0.08); }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-1,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-1,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-1,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-1 { background: rgba(48, 209, 88, 0.26); }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-2,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-2,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-2,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-2 { background: rgba(48, 209, 88, 0.50); }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-3,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-3,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-3,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-3 { background: rgba(48, 209, 88, 0.78); }\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .lsb-hm-4,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .lsb-hm-4,\r\nhtml.lsb-apple-enabled[data-lsb-appearance=\"dark\"] .lsb-hm-4,\r\nhtml.lsb-apple-enabled:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .lsb-hm-4 { background: #30d158; }\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-foot {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  font-size: 11px;\r\n  color: var(--lsb-text-tertiary);\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-legend {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n}\r\n\r\nhtml.lsb-apple-enabled .lsb-hm-legend .lsb-hm-cell {\r\n  width: 10px;\r\n  height: 10px;\r\n  border-radius: 2.5px;\r\n}\r\n\r\n/* ==========================================================================\r\n   15. Multi-Theme Skins: Paper & Ink / Neo-Brutalism / Material You Morandi\r\n   ========================================================================== */\r\n\r\n/* --------------------------------------------------------------------------\r\n   15A. 纸墨护眼风 (Warm Paper & Ink — Notion / Kindle Inspired)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] {\r\n  --lsb-font-display: \"Songti SC\", \"Noto Serif SC\", \"STSong\", Georgia, \"Times New Roman\", serif;\r\n\r\n  --lsb-bg: #f5f2eb;\r\n  --lsb-bg-elevated: rgba(252, 251, 248, 0.94);\r\n  --lsb-bg-solid: #fcfbf8;\r\n  --lsb-bg-secondary: #efeae0;\r\n  --lsb-bg-tertiary: rgba(66, 58, 45, 0.08);\r\n  --lsb-bg-hover: rgba(66, 58, 45, 0.05);\r\n  --lsb-glass-nav: rgba(252, 251, 248, 0.88);\r\n  --lsb-glass-card: rgba(252, 251, 248, 0.92);\r\n\r\n  --lsb-text: #2f2d29;\r\n  --lsb-text-secondary: #68635a;\r\n  --lsb-text-tertiary: #8f897d;\r\n  --lsb-text-quaternary: #b5afa3;\r\n\r\n  --lsb-border: rgba(47, 45, 41, 0.10);\r\n  --lsb-border-strong: rgba(47, 45, 41, 0.16);\r\n  --lsb-separator: rgba(47, 45, 41, 0.08);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(47, 45, 41, 0.03);\r\n  --lsb-shadow-card: 0 1px 3px rgba(47, 45, 41, 0.04), 0 6px 20px rgba(47, 45, 41, 0.03);\r\n\r\n  --lsb-accent: #c4552d;\r\n  --lsb-accent-hover: #a94420;\r\n  --lsb-accent-fg: #fcfbf8;\r\n  --lsb-accent-soft: rgba(196, 85, 45, 0.11);\r\n  --lsb-accent-ring: rgba(196, 85, 45, 0.26);\r\n\r\n  --lsb-radius-xl: 14px;\r\n  --lsb-radius-lg: 11px;\r\n  --lsb-radius-md: 8px;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"][data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\r\n  --lsb-bg: #181614;\r\n  --lsb-bg-elevated: rgba(35, 32, 29, 0.94);\r\n  --lsb-bg-solid: #23201d;\r\n  --lsb-bg-secondary: #2d2925;\r\n  --lsb-bg-tertiary: rgba(234, 227, 214, 0.10);\r\n  --lsb-bg-hover: rgba(234, 227, 214, 0.06);\r\n  --lsb-glass-nav: rgba(35, 32, 29, 0.88);\r\n  --lsb-glass-card: rgba(35, 32, 29, 0.92);\r\n\r\n  --lsb-text: #eae3d6;\r\n  --lsb-text-secondary: #a89f91;\r\n  --lsb-text-tertiary: #7c7468;\r\n  --lsb-text-quaternary: #585249;\r\n\r\n  --lsb-border: rgba(234, 227, 214, 0.10);\r\n  --lsb-border-strong: rgba(234, 227, 214, 0.18);\r\n  --lsb-separator: rgba(234, 227, 214, 0.08);\r\n\r\n  --lsb-accent: #e08b55;\r\n  --lsb-accent-hover: #ee9e6b;\r\n  --lsb-accent-fg: #181614;\r\n  --lsb-accent-soft: rgba(224, 139, 85, 0.18);\r\n  --lsb-accent-ring: rgba(224, 139, 85, 0.34);\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .post-content {\r\n  line-height: 1.88 !important;\r\n  font-size: 15.5px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .post-title-row a.post-title,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] h1.post-content-title,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"paper\"] .top .brand {\r\n  font-family: var(--lsb-font-display) !important;\r\n  letter-spacing: 0.01em !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   15B. Neo-Brutalism 新粗野潮玩风 (Bold Borders, Pop Colors, Hard Shadows)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] {\r\n  --lsb-bg: #fffdf0;\r\n  --lsb-bg-elevated: #ffffff;\r\n  --lsb-bg-solid: #ffffff;\r\n  --lsb-bg-secondary: #fff7cc;\r\n  --lsb-bg-tertiary: #f3f0e0;\r\n  --lsb-bg-hover: #fff2a6;\r\n  --lsb-glass-nav: #ffd60a;\r\n  --lsb-glass-card: #ffffff;\r\n\r\n  --lsb-text: #111111;\r\n  --lsb-text-secondary: #333333;\r\n  --lsb-text-tertiary: #555555;\r\n  --lsb-text-quaternary: #777777;\r\n\r\n  --lsb-border: #111111;\r\n  --lsb-border-strong: #111111;\r\n  --lsb-separator: rgba(17, 17, 17, 0.22);\r\n\r\n  --lsb-shadow-sm: 2px 2px 0 #111111;\r\n  --lsb-shadow-card: 4px 4px 0 #111111;\r\n  --lsb-shadow-float: 5px 5px 0 #111111;\r\n  --lsb-shadow-segment: 2px 2px 0 #111111;\r\n\r\n  --lsb-accent: #111111;\r\n  --lsb-accent-hover: #2c2c2e;\r\n  --lsb-accent-fg: #ffffff;\r\n  --lsb-accent-soft: #fff2a6;\r\n  --lsb-accent-ring: rgba(17, 17, 17, 0.28);\r\n\r\n  --lsb-radius-xl: 10px;\r\n  --lsb-radius-lg: 8px;\r\n  --lsb-radius-md: 6px;\r\n  --lsb-radius-sm: 5px;\r\n  --lsb-radius-pill: 6px;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .top {\r\n  background: #ffd60a !important;\r\n  border-bottom: 2.5px solid #111111 !important;\r\n  box-shadow: none !important;\r\n  -webkit-backdrop-filter: none !important;\r\n  backdrop-filter: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .top .brand,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .forum-enhancements-top-menu a.forum-link {\r\n  color: #111111 !important;\r\n  font-weight: 700 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] form.meilisearch-search-top-form {\r\n  background: #ffffff !important;\r\n  border: 2px solid #111111 !important;\r\n  box-shadow: 2px 2px 0 #111111 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .sidebar-card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .reply-panel,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .node-popular,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .red-packet-card,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .bio-card-pop {\r\n  border: 2px solid #111111 !important;\r\n  box-shadow: 4px 4px 0 #111111 !important;\r\n  -webkit-backdrop-filter: none !important;\r\n  backdrop-filter: none !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .home-keyword-filter-button,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] a.user-follow-card-link {\r\n  border: 2px solid #111111 !important;\r\n  box-shadow: 2px 2px 0 #111111 !important;\r\n  font-weight: 700 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] nav.forum-enhancements-left-navigation li a.active,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] nav.forum-enhancements-left-navigation li.active > a {\r\n  background: #ff6b6b !important;\r\n  color: #111111 !important;\r\n  border: 2px solid #111111 !important;\r\n  box-shadow: 2px 2px 0 #111111 !important;\r\n  font-weight: 800 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn:not(.alt):not(.danger),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn-post,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .topic-toolbar .tab-post,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .reply-panel button[type=\"submit\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .quick-reply-actions button[type=\"submit\"] {\r\n  background: #5ce1e6 !important;\r\n  color: #111111 !important;\r\n  border: 2px solid #111111 !important;\r\n  box-shadow: 3px 3px 0 #111111 !important;\r\n  font-weight: 800 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn:active,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .btn-post:active {\r\n  transform: translate(2px, 2px) !important;\r\n  box-shadow: 1px 1px 0 #111111 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] .post-list-stats strong {\r\n  background: #e8ff6b !important;\r\n  color: #111111 !important;\r\n  border: 1.5px solid #111111 !important;\r\n  font-weight: 800 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] span.topic-badge.pinned,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"] span.topic-badge.pinned:not(.forum-pinned) {\r\n  background: #ffd60a !important;\r\n  color: #111111 !important;\r\n  border: 1.5px solid #111111 !important;\r\n  font-weight: 800 !important;\r\n}\r\n\r\n/* Neo-Brutalism Dark Mode */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\r\n  --lsb-bg: #111113;\r\n  --lsb-bg-elevated: #1c1c20;\r\n  --lsb-bg-solid: #1c1c20;\r\n  --lsb-bg-secondary: #26262c;\r\n  --lsb-bg-tertiary: #2e2e36;\r\n  --lsb-bg-hover: rgba(255, 214, 10, 0.14);\r\n  --lsb-glass-nav: #1c1c20;\r\n  --lsb-glass-card: #1c1c20;\r\n\r\n  --lsb-text: #f5f5f7;\r\n  --lsb-text-secondary: #c7c7cc;\r\n  --lsb-text-tertiary: #8e8e93;\r\n  --lsb-border: #ffd60a;\r\n  --lsb-border-strong: #ffd60a;\r\n  --lsb-separator: rgba(255, 214, 10, 0.20);\r\n\r\n  --lsb-accent: #ffd60a;\r\n  --lsb-accent-hover: #ffe03d;\r\n  --lsb-accent-fg: #111111;\r\n  --lsb-accent-soft: rgba(255, 214, 10, 0.20);\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .top,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .top,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .top {\r\n  background: #1c1c20 !important;\r\n  border-bottom: 2px solid #ffd60a !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .top .brand,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .forum-enhancements-top-menu a.forum-link,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .top .brand,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-top-menu a.forum-link,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .top .brand,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .forum-enhancements-top-menu a.forum-link {\r\n  color: #f5f5f7 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .sidebar-card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .red-packet-card,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"][data-lsb-appearance=\"dark\"] .bio-card-pop,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .sidebar-card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .red-packet-card,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"] .bio-card-pop,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .home-shell,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .sidebar-card:not(.sidebar-promotions-card),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .forum-enhancements-left-navigation,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .red-packet-card,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"brutal\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"] .bio-card-pop {\r\n  border: 2px solid #ffd60a !important;\r\n  box-shadow: 4px 4px 0 #ffd60a !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   15C. Material You 莫兰迪风 (Google M3 Sage — Ultra-Rounded, Soft Tonal)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] {\r\n  --lsb-bg: #edf3ec;\r\n  --lsb-bg-elevated: rgba(250, 252, 250, 0.94);\r\n  --lsb-bg-solid: #fafcfa;\r\n  --lsb-bg-secondary: #e3ece1;\r\n  --lsb-bg-tertiary: rgba(56, 106, 76, 0.10);\r\n  --lsb-bg-hover: rgba(56, 106, 76, 0.08);\r\n  --lsb-glass-nav: rgba(237, 243, 236, 0.86);\r\n  --lsb-glass-card: rgba(250, 252, 250, 0.94);\r\n\r\n  --lsb-text: #1b241d;\r\n  --lsb-text-secondary: #4e5e52;\r\n  --lsb-text-tertiary: #748578;\r\n  --lsb-text-quaternary: #9eae9f;\r\n\r\n  --lsb-border: rgba(27, 36, 29, 0.05);\r\n  --lsb-border-strong: rgba(27, 36, 29, 0.12);\r\n  --lsb-separator: rgba(27, 36, 29, 0.06);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(27, 36, 29, 0.03);\r\n  --lsb-shadow-card: 0 2px 10px rgba(27, 36, 29, 0.04);\r\n\r\n  --lsb-accent: #386a4c;\r\n  --lsb-accent-hover: #2d593e;\r\n  --lsb-accent-fg: #ffffff;\r\n  --lsb-accent-soft: #cde3cc;\r\n  --lsb-accent-ring: rgba(56, 106, 76, 0.25);\r\n\r\n  --lsb-radius-xl: 24px;\r\n  --lsb-radius-lg: 20px;\r\n  --lsb-radius-md: 14px;\r\n  --lsb-radius-sm: 10px;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"][data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-color-scheme-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-dark-mode-theme=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"]:not([data-lsb-appearance=\"light\"])[data-themes-color-mode=\"dark\"] {\r\n  --lsb-bg: #111813;\r\n  --lsb-bg-elevated: rgba(26, 35, 29, 0.94);\r\n  --lsb-bg-solid: #1a231d;\r\n  --lsb-bg-secondary: #222e26;\r\n  --lsb-bg-tertiary: rgba(154, 212, 174, 0.14);\r\n  --lsb-bg-hover: rgba(154, 212, 174, 0.09);\r\n  --lsb-glass-nav: rgba(17, 24, 19, 0.86);\r\n  --lsb-glass-card: rgba(26, 35, 29, 0.94);\r\n\r\n  --lsb-text: #e3ece5;\r\n  --lsb-text-secondary: #9fb2a4;\r\n  --lsb-text-tertiary: #708275;\r\n  --lsb-text-quaternary: #4d5d52;\r\n\r\n  --lsb-border: rgba(227, 236, 229, 0.07);\r\n  --lsb-border-strong: rgba(227, 236, 229, 0.14);\r\n  --lsb-separator: rgba(227, 236, 229, 0.07);\r\n\r\n  --lsb-accent: #8dd1a6;\r\n  --lsb-accent-hover: #a5e0ba;\r\n  --lsb-accent-fg: #0e2416;\r\n  --lsb-accent-soft: rgba(141, 209, 166, 0.18);\r\n  --lsb-accent-ring: rgba(141, 209, 166, 0.30);\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li a {\r\n  border-radius: 9999px !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li a.active,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"morandi\"] nav.forum-enhancements-left-navigation li.active > a {\r\n  background: var(--lsb-accent-soft) !important;\r\n  color: var(--lsb-accent) !important;\r\n  border-radius: 9999px !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   15D. Linear 极客暗黑风 (Carbon Black + Indigo Glow + 1px Crisp Borders)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-lsb-appearance=\"light\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"][data-color-scheme-dark-mode-theme=\"dark\"] {\r\n  --lsb-bg: #09090b;\r\n  --lsb-bg-elevated: rgba(18, 18, 22, 0.92);\r\n  --lsb-bg-solid: #111114;\r\n  --lsb-bg-secondary: #18181d;\r\n  --lsb-bg-tertiary: rgba(255, 255, 255, 0.06);\r\n  --lsb-bg-hover: rgba(255, 255, 255, 0.045);\r\n  --lsb-glass-nav: rgba(9, 9, 11, 0.78);\r\n  --lsb-glass-card: rgba(17, 17, 20, 0.88);\r\n  --lsb-nav-inset: rgba(255, 255, 255, 0.08);\r\n\r\n  --lsb-text: #ededef;\r\n  --lsb-text-secondary: #8a8f98;\r\n  --lsb-text-tertiary: #5c616a;\r\n  --lsb-text-quaternary: #3f434a;\r\n\r\n  --lsb-border: rgba(255, 255, 255, 0.08);\r\n  --lsb-border-strong: rgba(255, 255, 255, 0.15);\r\n  --lsb-separator: rgba(255, 255, 255, 0.065);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);\r\n  --lsb-shadow-card: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 8px 30px rgba(0, 0, 0, 0.55);\r\n  --lsb-shadow-float: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.65);\r\n\r\n  --lsb-accent: #5e6ad2;\r\n  --lsb-accent-hover: #717ce8;\r\n  --lsb-accent-fg: #ffffff;\r\n  --lsb-accent-soft: rgba(94, 106, 210, 0.18);\r\n  --lsb-accent-ring: rgba(94, 106, 210, 0.38);\r\n\r\n  --lsb-radius-xl: 12px;\r\n  --lsb-radius-lg: 10px;\r\n  --lsb-radius-md: 8px;\r\n  --lsb-radius-sm: 6px;\r\n\r\n  color-scheme: dark;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] body {\r\n  background-color: #09090b !important;\r\n  background-image: radial-gradient(65% 320px at 50% 0%, rgba(94, 106, 210, 0.16), transparent 72%) !important;\r\n  background-repeat: no-repeat !important;\r\n  background-attachment: fixed !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .btn:not(.alt):not(.danger),\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .btn-post,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .reply-panel button[type=\"submit\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .quick-reply-actions button[type=\"submit\"] {\r\n  border-radius: 8px !important;\r\n  box-shadow: 0 0 16px rgba(94, 106, 210, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .post-list-stats,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .forum-enhancements-left-count,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"linear\"] .user-follow-panel-info b {\r\n  font-family: var(--lsb-font-mono) !important;\r\n}\r\n\r\n/* --------------------------------------------------------------------------\r\n   15E. Linux 终端 / VS Code 经典配色 (Catppuccin Mocha)\r\n   -------------------------------------------------------------------------- */\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-lsb-appearance=\"light\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-lsb-appearance=\"dark\"],\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"][data-color-scheme-dark-mode-theme=\"dark\"] {\r\n  --lsb-bg: #181825;\r\n  --lsb-bg-elevated: rgba(30, 30, 46, 0.94);\r\n  --lsb-bg-solid: #1e1e2e;\r\n  --lsb-bg-secondary: #242537;\r\n  --lsb-bg-tertiary: rgba(205, 214, 244, 0.08);\r\n  --lsb-bg-hover: rgba(205, 214, 244, 0.06);\r\n  --lsb-glass-nav: rgba(24, 24, 37, 0.88);\r\n  --lsb-glass-card: rgba(30, 30, 46, 0.94);\r\n  --lsb-nav-inset: rgba(205, 214, 244, 0.06);\r\n\r\n  --lsb-text: #cdd6f4;\r\n  --lsb-text-secondary: #a6adc8;\r\n  --lsb-text-tertiary: #6c7086;\r\n  --lsb-text-quaternary: #585b70;\r\n\r\n  --lsb-border: #313244;\r\n  --lsb-border-strong: #45475a;\r\n  --lsb-separator: rgba(49, 50, 68, 0.85);\r\n\r\n  --lsb-shadow-sm: 0 1px 2px rgba(17, 17, 27, 0.45);\r\n  --lsb-shadow-card: 0 6px 24px rgba(17, 17, 27, 0.45);\r\n  --lsb-shadow-float: 0 12px 32px rgba(17, 17, 27, 0.6);\r\n\r\n  --lsb-accent: #cba6f7;\r\n  --lsb-accent-hover: #d8bbfa;\r\n  --lsb-accent-fg: #181825;\r\n  --lsb-accent-soft: rgba(203, 166, 247, 0.16);\r\n  --lsb-accent-ring: rgba(203, 166, 247, 0.34);\r\n\r\n  --lsb-green: #a6e3a1;\r\n  --lsb-green-soft: rgba(166, 227, 161, 0.16);\r\n  --lsb-red: #f38ba8;\r\n  --lsb-red-soft: rgba(243, 139, 168, 0.16);\r\n  --lsb-orange: #fab387;\r\n  --lsb-orange-soft: rgba(250, 179, 135, 0.16);\r\n\r\n  --lsb-radius-xl: 10px;\r\n  --lsb-radius-lg: 8px;\r\n  --lsb-radius-md: 6px;\r\n  --lsb-radius-sm: 5px;\r\n\r\n  color-scheme: dark;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .top .brand,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-list-stats,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .forum-enhancements-left-count,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] a.post-forum-badge,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .user-uid-badge {\r\n  font-family: var(--lsb-font-mono) !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-content a,\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-title-row a.post-title:hover {\r\n  color: #89b4fa !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-list-stats strong {\r\n  color: #a6e3a1 !important;\r\n}\r\n\r\nhtml.lsb-apple-enabled[data-lsb-theme=\"vscode\"] .post-content pre {\r\n  background: #11111b !important;\r\n  border-color: #313244 !important;\r\n}\r\n";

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
  const PANEL_CSS = ":host {\r\n  --bg: #f5f5f7;\r\n  --card: #ffffff;\r\n  --text: #1d1d1f;\r\n  --text-2: #6e6e73;\r\n  --border: rgba(0, 0, 0, 0.08);\r\n  --sep: rgba(60, 60, 67, 0.10);\r\n  --track: rgba(120, 120, 128, 0.22);\r\n  --accent: #007aff;\r\n  --seg-bg: rgba(118, 118, 128, 0.12);\r\n}\r\n\r\n@media (prefers-color-scheme: dark) {\r\n  :host {\r\n    --bg: #1c1c1e;\r\n    --card: #2c2c2e;\r\n    --text: #f5f5f7;\r\n    --text-2: #98989d;\r\n    --border: rgba(255, 255, 255, 0.10);\r\n    --sep: rgba(255, 255, 255, 0.08);\r\n    --track: rgba(120, 120, 128, 0.38);\r\n    --accent: #0a84ff;\r\n    --seg-bg: rgba(118, 118, 128, 0.26);\r\n  }\r\n}\r\n\r\n* {\r\n  box-sizing: border-box;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n\r\n.puresb-drawer {\r\n  width: 316px;\r\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\r\n  background: var(--bg);\r\n  color: var(--text);\r\n  -webkit-font-smoothing: antialiased;\r\n  user-select: none;\r\n}\r\n\r\n.panel {\r\n  padding: 14px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n}\r\n\r\n.header {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 10px 12px;\r\n  background: var(--card);\r\n  border-radius: 14px;\r\n  border: 1px solid var(--border);\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\r\n}\r\n\r\n.brand {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n}\r\n\r\n.brand-icon {\r\n  width: 32px;\r\n  height: 32px;\r\n  border-radius: 8px;\r\n}\r\n\r\n.brand-text h1 {\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n}\r\n\r\n.brand-text p {\r\n  font-size: 11.5px;\r\n  color: var(--text-2);\r\n  margin-top: 1px;\r\n}\r\n\r\n.sections {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  transition: opacity 0.2s ease;\r\n}\r\n\r\n.sections.disabled {\r\n  opacity: 0.45;\r\n  pointer-events: none;\r\n}\r\n\r\n.group-title {\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--text-2);\r\n  margin: 0 0 6px 6px;\r\n}\r\n\r\n/* 2x2 Theme Skin Grid */\r\n.theme-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, 1fr);\r\n  gap: 6px;\r\n}\r\n\r\n.theme-btn {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 7px 10px;\r\n  border-radius: 11px;\r\n  border: 1.5px solid var(--border);\r\n  background: var(--card);\r\n  color: var(--text);\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;\r\n}\r\n\r\n.theme-btn:hover {\r\n  border-color: var(--accent);\r\n}\r\n\r\n.theme-btn.active {\r\n  border-color: var(--accent);\r\n  box-shadow: 0 0 0 2px rgba(0, 122, 255, 0.18);\r\n  font-weight: 600;\r\n}\r\n\r\n.theme-swatch {\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  flex-shrink: 0;\r\n  border: 1px solid rgba(0, 0, 0, 0.12);\r\n}\r\n\r\n.swatch-apple   { background: linear-gradient(135deg, #ffffff 45%, #007aff 100%); }\r\n.swatch-paper   { background: linear-gradient(135deg, #f5f2eb 50%, #c4552d 100%); }\r\n.swatch-brutal  { background: linear-gradient(135deg, #ffd60a 50%, #ff6b6b 100%); border-color: #111111; }\r\n.swatch-morandi { background: linear-gradient(135deg, #edf3ec 45%, #386a4c 100%); }\r\n.swatch-linear  { background: linear-gradient(135deg, #09090b 45%, #5e6ad2 100%); border-color: rgba(255, 255, 255, 0.25); }\r\n.swatch-vscode  { background: linear-gradient(135deg, #1e1e2e 45%, #cba6f7 100%); border-color: rgba(203, 166, 247, 0.35); }\r\n\r\n/* iOS Segmented Control */\r\n.segmented {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, 1fr);\r\n  gap: 3px;\r\n  padding: 3px;\r\n  background: var(--seg-bg);\r\n  border-radius: 10px;\r\n}\r\n\r\n.seg-btn {\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--text-2);\r\n  font-size: 12.5px;\r\n  font-weight: 500;\r\n  padding: 6px 4px;\r\n  border-radius: 7.5px;\r\n  cursor: pointer;\r\n  transition: all 0.18s ease;\r\n}\r\n\r\n.seg-btn.active {\r\n  background: var(--card);\r\n  color: var(--text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\r\n}\r\n\r\n/* Grouped Settings Card */\r\n.card-list {\r\n  background: var(--card);\r\n  border-radius: 14px;\r\n  border: 1px solid var(--border);\r\n  overflow: hidden;\r\n}\r\n\r\n.row {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 10px 12px;\r\n  gap: 10px;\r\n}\r\n\r\n.row + .row {\r\n  border-top: 1px solid var(--sep);\r\n}\r\n\r\n.row-info {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n}\r\n\r\n.row-label {\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n}\r\n\r\n.row-desc {\r\n  font-size: 11px;\r\n  color: var(--text-2);\r\n}\r\n\r\n/* macOS / iOS Toggle Switch */\r\n.switch {\r\n  position: relative;\r\n  display: inline-block;\r\n  width: 42px;\r\n  height: 24px;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.switch input {\r\n  opacity: 0;\r\n  width: 0;\r\n  height: 0;\r\n}\r\n\r\n.slider {\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--track);\r\n  border-radius: 9999px;\r\n  cursor: pointer;\r\n  transition: background-color 0.2s ease;\r\n}\r\n\r\n.slider::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  width: 20px;\r\n  height: 20px;\r\n  left: 2px;\r\n  top: 2px;\r\n  border-radius: 50%;\r\n  background: #ffffff;\r\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24);\r\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);\r\n}\r\n\r\n.switch input:checked + .slider {\r\n  background: #34c759;\r\n}\r\n\r\n.switch input:checked + .slider::before {\r\n  transform: translateX(18px);\r\n}\r\n\r\n/* Footer */\r\n.footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 2px 4px 0;\r\n  font-size: 12px;\r\n}\r\n\r\n.footer a {\r\n  color: var(--accent);\r\n  text-decoration: none;\r\n  font-weight: 500;\r\n}\r\n\r\n.footer a:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.reset-btn {\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--text-2);\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n  padding: 2px 6px;\r\n  border-radius: 6px;\r\n}\r\n\r\n.reset-btn:hover {\r\n  color: var(--text);\r\n  background: var(--seg-bg);\r\n}\r\n\r\n/* Inline compact backup links inside the User Tags row */\r\n.inline-link {\r\n  border: none;\r\n  background: transparent;\r\n  padding: 0;\r\n  color: var(--accent);\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n}\r\n\r\n.inline-link:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.inline-status {\r\n  margin-left: 4px;\r\n  color: var(--accent);\r\n  font-size: 11px;\r\n}\r\n\n/* Userscript Floating Button & Drawer */\n.puresb-fab {\n  position: fixed;\n  right: 20px;\n  bottom: 72px;\n  z-index: 2147483640;\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--text);\n  font-size: 18px;\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.14);\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, opacity 0.2s ease;\n  opacity: 0.78;\n}\n.puresb-fab:hover {\n  opacity: 1;\n  transform: scale(1.06) rotate(22deg);\n  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.2);\n}\n.puresb-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483645;\n  background: rgba(0, 0, 0, 0.22);\n  backdrop-filter: blur(2px);\n  display: none;\n  align-items: flex-end;\n  justify-content: flex-end;\n  padding: 20px;\n}\n.puresb-backdrop.open {\n  display: flex;\n}\n.puresb-drawer {\n  width: 326px;\n  max-height: calc(100vh - 40px);\n  overflow-y: auto;\n  border-radius: 18px;\n  border: 1px solid var(--border);\n  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);\n  animation: puresbSlideIn 0.18s cubic-bezier(0.22, 1, 0.36, 1);\n}\n@keyframes puresbSlideIn {\n  from { opacity: 0; transform: translateY(12px) scale(0.97); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n.us-version {\n  font-size: 11.5px;\n  color: var(--text-2);\n}\n";
  const PANEL_HTML = "<div class=\"panel\">\r\n    <header class=\"header\">\r\n      <div class=\"brand\">\r\n        <img src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAjeSURBVGhD5ZkJUFT3Hcc3nSRaoyhYCYkIHiBGQcUL8IjRJtFpJs10pqnTmc44udqYGXtk0s7ohAIVra0iEgIpKvUgJo1HPWKo0UTjVUBQjLrrwsLCsid77759u/uO3W/n/xZQ3ltxD40z6XfmM8zs+/9+/+/3v/+3vEMm+z/QY2q1Ok+v179ltVoLLRbLJpvNtvFBQeYgc5E5ydxiMxFr9+7dY0wm0/s0TbfhIYmm6XaTyVRIvIj9DSmVSrWCpmn1nc2CweB3yp0iXpRK5Uqxz7BSq9WrOY57KKbvBhHxpNFoVov9DpJcLn+e43mhIBAMxo1Y4uPRQMTzPBQKxQti34Lq6usTKI9XJwwMBOOGiOMDaGxsQcuVa+D5PhNhxkYKEUV59AcOHBgt9i/T6QyFwiqFKYwWMhXlofGbt3+HWbkFmDNvCX7/7jpYrA7hmHh8NBDpdIY/DzJfVFT0uNtNdfevGlmteCDaVl6FqVmzseTZF7Fk6QrkzMrD7j2fCseID3FNJBBvRG43pamoqBg2EEChUOSTA2SrcVwgLohUKjXmL3gWefnPYfGSF4QQM2fno6y8CsRDPPP0n1oKhaJgIIBOZ3hbWP0wBdHQv/prf/sepk3PRcHC5ShYtBz5BcuwaPHzOHe+AYFAaPXFtdFApNMZ1gwE0OuNxeRDluXjgujM2fPIzJqJeQsWY0H+UuQvXIbp2XNRWLQRtJcRAojrooVIrzeWDAQwmUybyIcMy8cMOcH8fhY/feVVZD0zC3PnLxJCzMrNw7If/wQ35G3C3me5gKQ2WoiMxt7SgQBGY+/GeAMQ1f5zH1InZCB3Tj7mzMnH3HkLkZmVg8qqneD40K+PuC4W+gJsGAhg6AvgZ7iYICeW0WQWDGdNm4mZs+Zjdm4epmbl4JWfrYJW1yucvOK6WBG20P0K0L8i69YX4cmUNMzInoPsnLkCmVOzcfDwcZBzm2wdcW2s3DWAj+Giwx9qdrX1OtLTM5GZmY1nps/G9Bm5mJCWgdfffAd2Fw2OD0pr40AawNAXwB8yFSkMGxD+s65a9SskJ6ciKytHICNjuhDi3IWmvq3DS2rjQQigvyOAri+A189FDN3X6PCRz5GY+CQmT5kmGJ86NVsIs259CWg/D4YLSmrjhUgbbwCWD8LpopCXvxjjksdj0uQsIcT48ZMwf/4iKNpCtxPkGyKnibg+HsIEMAoBaB8bMUTl2z/E8OEjkZY+BWnpGUiflImksSn4sHoX/FwQN291oKnlBrR6M/wsL0wu7hMLoQDG2AP0r8Krv/glRoxIQGrqRExIm4zEpGSsWPkyjGYn6k+dR0XVHlTv+Bi1ew/iulw1sILiftESd4D+JhtKN0MmkyE5+WkkJSVj9Oix+OI/X+GGohNbtu8QzNfUforqHftx6OiXsNhc8DKAx0/mIkEYSd9IkATo0YUCeLxMxJAt4XC68dprbyElJRUTJ2Zg69YPYHNQqN5Rhy3lNfigeg+qaupQ+dFefHb4CxhtHLw+GjSlg8cXCiLuGwlEGm2cASiaEX5hyEnaodagu8cgND719UW8X7IFf9/2D5RV7ER5Za3w90JTJ7ymYwgq8hC8OQ1852rQ9k54fEFJ73sRJoBBCEDR/qjxeFmwAYBc5ZKvt7xyFwpLtmDj3yqxeWs1SjdXYs8nJ2HSfQu0pgNXxgHX0oHWkeDa3gTlcoPy8pK+QxEKoL8doLsnFMDt8ccMaexjeFTX7MO7fypGycZyFJduw182VaD5uh688g2gMQFomQRcJaQgcPM5eCxquOmApN9QEHVp7nMAgp8NoE3VjeLSMvzhj8VYV/hXHD15BS7tSeBSItCQCjSlA80TgeZEcIpfg7Jb4aZ5Sa+huGsAF+WPGz8bRK/FiZarcijae+CgeARblgPnEoBLqUDDBKAhBcHLWaC1Z+CiWLg8jKTPUDzQAASPlwO55vIGAb96J3DqUeCbp4DzTwMXxwMXRoGRr4fLQcHl4SX190ISQN0XwEn57x90AC5nL4JnpgCnEoCvU4CzTwFnxyDQMA+U8QacHh5OipHW3gOizkEBuvsCuH33CT/sfoBpfQ84LgO+HAecTga+SgZOj4RXWQmHi5hhw9TeGyFAV5gADrfvvmD3Am7jNeDoKODzBKB+LHDyR0D9MHD/XQGnRSucG+K6SHnAARghAPfNy8ABGXAsETieBJwYDdQnwtN5CA43K4yT1kaGJEBHt04IYHd544SGzQdQqiPAfhlwaCTw79HAkTHAYRmYhtWw222wu9kwtZFDpOrSDgogPFYRD4waihijETg2A6h7BPhsJHBwFHBgGILHU+HquQi7m4Pd5ZPWRgFRR7f29mMVVadGeLBlc3ljx0nDSq4yWzYDu2TA/hHAJ08A/3pC+DZ8zethc3pgczOwkW9KXB8FRG2dmtsPtuTKjjXkosxKTMQKxcNuUiO4LxGo/QGwbzhQ90Ng7yPgj+XAYVTA6mKldTFAvCqUne8MBLjYdKXA7eVgd/slgyPFQvZ+60dApQyofQzY/Tiwh/yVwfNtFawuf4gwtdFAPFI+DpcvX104EGDt2ophGr25x8cGYXHQMWGmAZf8ELBdBtTIgF2PAtUysCeWwWbRw+JkJTWxQDxq9GbtoMfrRDeV6iKyt8x2GpZYcPhhcfrgP/HzUIgKGQJ1aXB2nIbFycDi8ElrooR4I7rV1lU8yDwReW2jNdgMDA+YbR5J8b3xwOxkYHZycCpPwnXtY9j0SuEzi90bZnx0EE/Em9ZgM971tWtjc+uLbpoRbjB6rR6hKGrsXvRSgMkD9Dp5YdUkY6KEeCGeiLempmsrxL4H6fIV+etODwMfB6GwlzR4mFg9ghcXzaD5qvwNsd+wutTY+pLJ6tKQ/UbuHywOr7TxA4bM2XfvAuKlsfn6S2KfQ6qsrCxJ1aUtNpgdHQ6KBUvea5HXUN8BZC4yp97s6FR1aUvKynYmif1FrJUrVw5rvaFcJG/vWnNLpSlRtPeUKts1Gx4EpDeZQ9muWUPmXLp06XCxn++d/gdTlrHb7iUj0QAAAABJRU5ErkJggg==\" alt=\"icon\" class=\"brand-icon\" />\r\n        <div class=\"brand-text\">\r\n          <h1>PureSB</h1>\r\n          <p>linux.sb · 纯净苹果风阅读</p>\r\n        </div>\r\n      </div>\r\n      <label class=\"switch\" title=\"启用或关闭美化\">\r\n        <input type=\"checkbox\" id=\"enabled\" />\r\n        <span class=\"slider\"></span>\r\n      </label>\r\n    </header>\r\n\r\n    <div class=\"sections\" id=\"controls-wrap\">\r\n      <!-- Theme Skin Switcher -->\r\n      <section class=\"group\">\r\n        <div class=\"group-title\">主题皮肤</div>\r\n        <div class=\"theme-grid\" role=\"radiogroup\" aria-label=\"主题皮肤\">\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"apple\">\r\n            <span class=\"theme-swatch swatch-apple\"></span>\r\n            <span>Apple 极简</span>\r\n          </button>\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"paper\">\r\n            <span class=\"theme-swatch swatch-paper\"></span>\r\n            <span>纸墨护眼</span>\r\n          </button>\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"brutal\">\r\n            <span class=\"theme-swatch swatch-brutal\"></span>\r\n            <span>新粗野潮玩</span>\r\n          </button>\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"morandi\">\r\n            <span class=\"theme-swatch swatch-morandi\"></span>\r\n            <span>莫兰迪 M3</span>\r\n          </button>\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"linear\">\r\n            <span class=\"theme-swatch swatch-linear\"></span>\r\n            <span>极客暗黑</span>\r\n          </button>\r\n          <button type=\"button\" class=\"theme-btn\" data-theme=\"vscode\">\r\n            <span class=\"theme-swatch swatch-vscode\"></span>\r\n            <span>VS Code 终端</span>\r\n          </button>\r\n        </div>\r\n      </section>\r\n\r\n      <!-- Appearance Segmented Control -->\r\n      <section class=\"group\">\r\n        <div class=\"group-title\">外观模式</div>\r\n        <div class=\"segmented\" role=\"radiogroup\" aria-label=\"外观模式\">\r\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"auto\">跟随网站</button>\r\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"light\">浅色</button>\r\n          <button type=\"button\" class=\"seg-btn\" data-appearance=\"dark\">深色</button>\r\n        </div>\r\n      </section>\r\n\r\n      <!-- Toggle List -->\r\n      <section class=\"group card-list\">\r\n        <div class=\"row\">\r\n          <div class=\"row-info\">\r\n            <span class=\"row-label\">毛玻璃材质</span>\r\n            <span class=\"row-desc\">导航栏与侧边栏半透明模糊</span>\r\n          </div>\r\n          <label class=\"switch\">\r\n            <input type=\"checkbox\" id=\"glass\" />\r\n            <span class=\"slider\"></span>\r\n          </label>\r\n        </div>\r\n\r\n        <div class=\"row\">\r\n          <div class=\"row-info\">\r\n            <span class=\"row-label\">宽屏阅读视图</span>\r\n            <span class=\"row-desc\">自适应铺满 100% 屏幕宽度（全站生效）</span>\r\n          </div>\r\n          <label class=\"switch\">\r\n            <input type=\"checkbox\" id=\"wideWidth\" />\r\n            <span class=\"slider\"></span>\r\n          </label>\r\n        </div>\r\n\r\n        <div class=\"row\">\r\n          <div class=\"row-info\">\r\n            <span class=\"row-label\">隐藏右侧推广</span>\r\n            <span class=\"row-desc\">需要点击广告领积分时请关闭</span>\r\n          </div>\r\n          <label class=\"switch\">\r\n            <input type=\"checkbox\" id=\"hidePromo\" />\r\n            <span class=\"slider\"></span>\r\n          </label>\r\n        </div>\r\n\r\n        <div class=\"row\">\r\n          <div class=\"row-info\">\r\n            <span class=\"row-label\">专注阅读模式</span>\r\n            <span class=\"row-desc\">隐藏左侧公告与榜单小挂件</span>\r\n          </div>\r\n          <label class=\"switch\">\r\n            <input type=\"checkbox\" id=\"focusMode\" />\r\n            <span class=\"slider\"></span>\r\n          </label>\r\n        </div>\r\n\r\n        <div class=\"row\">\r\n          <div class=\"row-info\">\r\n            <span class=\"row-label\">饼友备注标签</span>\r\n            <span class=\"row-desc\">\r\n              <span id=\"tagCountDesc\">已备注 0 位</span> ·\r\n              <button type=\"button\" id=\"exportTagsBtn\" class=\"inline-link\">导出</button> /\r\n              <button type=\"button\" id=\"importTagsBtn\" class=\"inline-link\">导入</button>\r\n              <span id=\"backupStatus\" class=\"inline-status\"></span>\r\n              <input type=\"file\" id=\"importTagsFile\" accept=\"application/json,.json\" hidden />\r\n            </span>\r\n          </div>\r\n          <label class=\"switch\">\r\n            <input type=\"checkbox\" id=\"userTags\" />\r\n            <span class=\"slider\"></span>\r\n          </label>\r\n        </div>\r\n      </section>\r\n    </div>\r\n\r\n    <footer class=\"footer\">\r\n      <span class=\"us-version\">PureSB v2.1.1 · 脚本版</span>\r\n      <button type=\"button\" id=\"resetBtn\" class=\"reset-btn\">恢复默认</button>\r\n    </footer>\r\n  </div>";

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
