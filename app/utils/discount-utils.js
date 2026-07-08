"use strict";

function getDiscountRate(purchaseCount) {
    const tiers = [0, 0.05, 0.10, 0.15];
    if (purchaseCount < 0 || purchaseCount >= tiers.length) {
        return undefined; // or handle the error as needed
    }
    const index = purchaseCount > tiers.length ? tiers.length : purchaseCount;
    return tiers[index].toFixed(2);
}

module.exports = { getDiscountRate };
