// ==UserScript==
// @name Steam Discovery Auto Refresh
// @namespace https://github.com/woctezuma/Steam-Discovery-Auto-Refresh
// @version 1.2
// @description Helper functions for automatically refreshing the main page of Steam Discovery
// @author Wok
// @match https://store.steampowered.com/explore/
// @updateURL https://raw.githubusercontent.com/woctezuma/Steam-Discovery-Auto-Refresh/master/steam-discovery-auto-refresh.user.js
// @downloadURL https://raw.githubusercontent.com/woctezuma/Steam-Discovery-Auto-Refresh/master/steam-discovery-auto-refresh.user.js
// @grant none
// @noframes
// @run-at document-end
// ==/UserScript==
(function() {
    'use strict';

    var REFRESH_DELAY_MS = 3000;
    var RELOAD_DELAY_MS = 10000;

    console.log('Steam Discovery Auto Refresh Loaded - Will try to refresh automatically...');

    function logError(err) {
        console.log('Error refreshing.', err);
    }

    var clicked = false;

    try {
        var elA = document.getElementById('refresh_queue_btn');
        if (elA) {
            setTimeout(function() {
                try {
                    elA.click();
                    clicked = true;
                }
                catch(err) {
                    logError(err);
                }
            }, REFRESH_DELAY_MS);
        }

        var elB = document.getElementById('discovery_queue_start_link');
        if (elB) {
            setTimeout(function() {
                try {
                    elB.click();
                    clicked = true;
                }
                catch(err) {
                    logError(err);
                }
            }, REFRESH_DELAY_MS);
        }

        if (!elA && !elB) {
            console.log('Steam Discovery Auto Refresh: no refresh button found, leaving the page alone.');
            return;
        }

        setTimeout(function() {
            try {
                if (clicked) {
                    location.reload();
                }
            }
            catch(err) {
                logError(err);
            }
        }, REFRESH_DELAY_MS + RELOAD_DELAY_MS);
    }
    catch(err) {
        logError(err);
    }
})();
