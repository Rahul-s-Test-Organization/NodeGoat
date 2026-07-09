"use strict";

function getRefundAmount(order) {
    const isFullyRefundable = order.status !== "shipped";
    if (isFullyRefundable) {
        return order.total;
    }
    if (order.refundDetails === null || order.refundDetails === undefined) {
        return 0;
    }
    return order.refundDetails.partialAmount;
}

module.exports = { getRefundAmount };
