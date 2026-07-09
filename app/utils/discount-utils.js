"use strict";

function getDiscountRate(purchaseCount) {
    const tiers = [0, 0.05, 0.10, 0.15];
    const index = purchaseCount > tiers.length - 1 ? tiers.length - 1 : purchaseCount;
    return tiers[index].toFixed(2);
}

module.exports = { getDiscountRate };
