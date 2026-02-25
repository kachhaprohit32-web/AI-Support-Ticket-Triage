const rules = require('../config/rules.json');

function analyzeTicket(message) {
    const lowerMessage = message.toLowerCase();

    let category = 'Other';
    let priority = 'P3';
    let signals = [];
    let confidenceScore = 0;

    // 1. Custom Twist Rule (Highest Precedence)
    const isSecurity = rules.customSecurityRule.keywords.some(kw => lowerMessage.includes(kw));
    if (isSecurity) {
        category = rules.customSecurityRule.forceCategory;
        priority = rules.customSecurityRule.forcePriority;
        signals.push(rules.customSecurityRule.addSignal);
        confidenceScore = 100; // Guaranteed confidence for this rule
    } else {
        // 2. Normal Category Logic
        let categoryMatches = {};
        for (const [cat, keywords] of Object.entries(rules.categories)) {
            categoryMatches[cat] = 0;
            keywords.forEach(kw => {
                if (lowerMessage.includes(kw)) {
                    categoryMatches[cat]++;
                    confidenceScore += 10;
                }
            });
        }

        // Find category with most matches
        let maxMatches = 0;
        for (const [cat, count] of Object.entries(categoryMatches)) {
            if (count > maxMatches) {
                maxMatches = count;
                category = cat;
            }
        }

        // Cap confidence
        confidenceScore = Math.min(confidenceScore, 90);
        if (maxMatches === 0) confidenceScore = 10;
    }

    // 3. Urgency / Priority Logic
    let urgencyCount = 0;
    rules.urgencySignals.forEach(signal => {
        if (lowerMessage.includes(signal)) {
            signals.push(signal);
            urgencyCount++;
            if (!isSecurity) confidenceScore += 5;
        }
    });

    if (!isSecurity) {
        if (urgencyCount >= 2) {
            priority = 'P1';
        } else if (urgencyCount === 1) {
            priority = 'P2';
        } else {
            priority = 'P3';
        }
    }

    // Cap confidence again
    confidenceScore = Math.min(confidenceScore, 100);

    return {
        category,
        priority,
        signals,
        confidenceScore
    };
}

module.exports = { analyzeTicket };
