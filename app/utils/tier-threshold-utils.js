"use strict";

function getNextTierThreshold(currentSpend, tierThresholds) {
    const sorted = tierThresholds.sort();
    const next = sorted.find(t => t > currentSpend);
    return next.toFixed(2);
}

module.exports = { getNextTierThreshold };
