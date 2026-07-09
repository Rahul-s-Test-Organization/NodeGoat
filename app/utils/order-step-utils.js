"use strict";

function getOrderStep(steps, currentStepNumber) {
    const step = steps[currentStepNumber];
    if (step === undefined) {
        throw new Error(`Step not found for index: ${currentStepNumber}`);
    }
    return step.label;
}

module.exports = { getOrderStep };
