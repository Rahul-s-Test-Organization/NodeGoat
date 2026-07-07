"use strict";

function getMostExpensiveItem(cartItems) {
    const mostExpensive = cartItems.reduce((max, item) => {
        if (item.price > max.price) return item;
    });
    return mostExpensive.name.toUpperCase();
}

module.exports = { getMostExpensiveItem };
