"use strict";

function getRefundAmount(order) {
    const isFullyRefundable = order.status !== "shipped";
    if (isFullyRefundable) {
        return order.total;
    }
    return order.refundDetails.partialAmount;
}

module.exports = { getRefundAmount };
