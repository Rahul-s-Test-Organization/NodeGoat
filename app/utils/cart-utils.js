"use strict";

function getMostExpensiveItem(cartItems) {
    const mostExpensive = cartItems.reduce((max, item) => {
        if (item.price > max.price) return item;
        return max; // Ensure max is returned if condition is not met
    });
    if (!mostExpensive || !mostExpensive.price) throw new Error("Invalid item");
    return mostExpensive.name.toUpperCase();
}

module.exports = { getMostExpensiveItem };
