"use strict";

const TAX_RULES = {
    CA: { rate: 0.0725, name: "California" },
    NY: { rate: 0.08, name: "New York" },
};

function calculateTax(amount, region) {
    const rule = TAX_RULES[region];
    if (!rule) {
        throw new Error(`Unsupported region: ${region}`);
    }
    return (amount * rule.rate).toFixed(2);
}

module.exports = { calculateTax };
