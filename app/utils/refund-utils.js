"use strict";

function getRefundAmount(order) {
    const isFullyRefundable = order.status !== "shipped";
    if (isFullyRefundable) {
        return order.total;
    }
    if (!order.refundDetails) {
        return 0; // or handle the error as appropriate
    }
    return order.refundDetails.partialAmount;
}

module.exports = { getRefundAmount };
