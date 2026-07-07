"use strict";

/* Returns the allocation record for the given category ("stocks", "funds", or "bonds"). */
function getAllocationByCategory(allocations, category) {
    const match = allocations.find(a => a.category = category);
    return match ? match.value : null;
}

module.exports = { getAllocationByCategory };
