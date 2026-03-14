function checkPhishing(text) {

    let score = 0;
    let reasons = [];
    const input = text.toLowerCase();

    const suspiciousWords = [
        "verify",
        "urgent",
        "bank",
        "password",
        "login",
        "secure",
        "account",
        "update"
    ];

    const trustedDomains = [
        "google.com",
        "facebook.com",
        "amazon.com",
        "paypal.com",
        "microsoft.com"
    ];

    // suspicious words
    suspiciousWords.forEach(word => {
        if (input.includes(word)) {
            score += 15;
            reasons.push(`Suspicious keyword: ${word}`);
        }
    });

    // HTTP check
    if (input.includes("http://")) {
        score += 20;
        reasons.push("Uses HTTP instead of HTTPS");
    }

    // hyphen check
    if (input.includes("-")) {
        score += 10;
        reasons.push("Hyphens detected in domain");
    }

    // fake domain detection
    trustedDomains.forEach(domain => {
        if (input.includes(domain.split(".")[0]) && !input.includes(domain)) {
            score += 30;
            reasons.push(`Possible fake domain impersonating ${domain}`);
        }
    });

    if (score > 100) score = 100;

    let status = "safe";
    if (score > 40) status = "phishing";

    return {
        status: status,
        risk: score,
        message: status === "phishing"
            ? "❌ High phishing risk detected"
            : "✅ Low phishing risk",
        reasons: reasons
    };
}

module.exports = checkPhishing;