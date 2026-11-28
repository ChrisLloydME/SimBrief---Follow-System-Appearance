// ==UserScript==
// @name         SimBrief - Follow System Appearance
// @namespace    simbrief-system-appearance
// @version      1.1.0
// @description  Sync SimBrief's native theme with system appearance
// @match        https://dispatch.simbrief.com/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    const system = window.matchMedia('(prefers-color-scheme: dark)');

    function syncAppearance() {
        const toggle = document.getElementById('main-header-darkmode');

        if (!toggle || toggle.disabled) return false;

        if (toggle.checked !== system.matches) {
            toggle.click();
        }

        return true;
    }

    // Synchronize on initial page load.
    if (!syncAppearance()) {
        const observer = new MutationObserver(() => {
            if (syncAppearance()) observer.disconnect();
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    // Synchronize whenever system appearance changes.
    system.addEventListener('change', syncAppearance);
})();
