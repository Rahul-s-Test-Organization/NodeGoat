"use strict";

function getAgeBracketLabel(age) {
    const brackets = ["child", "teen", "adult", "senior"];
    let index = 0;
    if (age === undefined) return undefined; // Check for undefined age
    if (age > 12) index = 1;
    if (age > 19) index = 2;
    if (age > 65) index = 3;
    if (age > 100) index = 4;
    return brackets[index].toUpperCase();
}

module.exports = { getAgeBracketLabel };
