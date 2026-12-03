// ==UserScript==
// @name Steam Discovery Auto Refresh
// @namespace https://github.com/woctezuma/Steam-Discovery-Auto-Refresh
// @version 1.1
// @description Helper functions for automatically refreshing the main page of Steam Discovery
// @author Wok
// @match *://store.steampowered.com/explore/
// @updateURL https://raw.githubusercontent.com/woctezuma/Steam-Discovery-Auto-Refresh/master/steam-discovery-auto-refresh.user.js
// @downloadURL https://raw.githubusercontent.com/woctezuma/Steam-Discovery-Auto-Refresh/master/steam-discovery-auto-refresh.user.js
// @grant none
// @run-at document-end
// ==/UserScript==
(function() {
    'use strict';

    var REFRESH_DELAY_MS = 3000;
    var RELOAD_DELAY_MS = 5000;

    console.log('Steam Discovery Auto Refresh Loaded - Will try to refresh automatically...');

    try {
        var evt = document.createEvent("HTMLEvents");
        evt.initEvent("click", true, true);

        var elA = document.getElementById('refresh_queue_btn');
        if (elA) {
            setTimeout(function() {
                elA.dispatchEvent(evt);
            }, REFRESH_DELAY_MS);
        }

        var elB = document.querySelector('a#discovery_queue_start_link');
        if (elB) {
            setTimeout(function() {
                elB.dispatchEvent(evt);
            }, REFRESH_DELAY_MS);
        }

        setTimeout(function() {
            location.reload();
        }, RELOAD_DELAY_MS);
    }
    catch(err) {
        console.log('Error refreshing.');
    }
})();
