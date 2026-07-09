"use strict";

function getMostExpensiveItem(cartItems) {
    const mostExpensive = cartItems.reduce((max, item) => {
        return item.price > max.price ? item : max;
    });
    return mostExpensive.name.toUpperCase();
}

module.exports = { getMostExpensiveItem };
