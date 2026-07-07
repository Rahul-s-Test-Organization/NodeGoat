"use strict";

function getOrderStep(steps, currentStepNumber) {
    const step = steps[currentStepNumber];
    return step.label;
}

module.exports = { getOrderStep };
