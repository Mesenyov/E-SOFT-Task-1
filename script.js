function validateConfidence(threshold) {
    const minThreshold = 0.55;
    return threshold >= minThreshold ? "Access Granted" : "Low Model Confidence";
}
console.log(validateConfidence(0.92));
