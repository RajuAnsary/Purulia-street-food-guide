/**
 * Query Processor Module
 * Parses and normalizes user input to extract relevant context
 */

/**
 * Main function to process user queries
 * @param {string} userInput - Raw user input
 * @returns {Object} Parsed query data with context information
 */
function processQuery(userInput) {
    if (!userInput || typeof userInput !== 'string') {
        return null;
    }

    // Normalize the input
    const normalizedInput = normalizeText(userInput);
    
    // Extract different types of context
    const timeContext = extractTimeContext(normalizedInput);
    const locationContext = extractLocationContext(normalizedInput);
    const foodType = extractFoodType(normalizedInput);
    
    return {
        timeContext: timeContext,
        locationContext: locationContext,
        foodType: foodType,
        originalQuery: userInput.trim()
    };
}

/**
 * Normalize text for consistent processing
 * @param {string} text - Input text to normalize
 * @returns {string} Normalized text
 */
function normalizeText(text) {
    if (!text) return '';
    
    return text
        .toLowerCase()
        .trim()
        // Handle common spelling variations
        .replace(/santaldih|santaldhi|santaldi/gi, 'santaldih')
        .replace(/purulia|puruliya|purolia/gi, 'purulia')
        .replace(/chowmin|chowmien|chow mein/gi, 'chowmein')
        .replace(/jhal muri|jhal-muri/gi, 'jhalmuri')
        .replace(/ghuguni|gugni/gi, 'ghugni')
        // Normalize whitespace
        .replace(/\s+/g, ' ');
}

/**
 * Extract time context from the query
 * @param {string} normalizedText - Normalized input text
 * @returns {string|null} Time context or null if not found
 */
function extractTimeContext(normalizedText) {
    const timePatterns = {
        'morning': /\b(morning|dawn|early|breakfast|6am|7am|8am|9am|10am)\b/i,
        'afternoon': /\b(afternoon|lunch|noon|12pm|1pm|2pm|3pm|4pm)\b/i,
        'evening': /\b(evening|dusk|snack|tea time|5pm|6pm|7pm|8pm|9pm)\b/i,
        'night': /\b(night|dinner|late|10pm|11pm|midnight)\b/i
    };
    
    for (const [timeType, pattern] of Object.entries(timePatterns)) {
        if (pattern.test(normalizedText)) {
            return timeType;
        }
    }
    
    return null;
}

/**
 * Extract location context from the query
 * @param {string} normalizedText - Normalized input text
 * @returns {string|null} Location context or null if not found
 */
function extractLocationContext(normalizedText) {
    const locationPatterns = {
        'santaldih': /\b(santaldih|santaldhi|santaldi)\b/i,
        'purulia station': /\b(purulia station|station|railway station|train station)\b/i,
        'college more': /\b(college more|college|college area)\b/i,
        'station road': /\b(station road|main road)\b/i,
        'matha more': /\b(matha more|matha)\b/i,
        'purulia': /\b(purulia|puruliya|purolia)\b/i
    };
    
    // Check for specific locations first, then general area
    for (const [location, pattern] of Object.entries(locationPatterns)) {
        if (pattern.test(normalizedText)) {
            return location;
        }
    }
    
    return null;
}

/**
 * Extract food type from the query
 * @param {string} normalizedText - Normalized input text
 * @returns {string|null} Food type or null if not found
 */
function extractFoodType(normalizedText) {
    const foodPatterns = {
        'snacks': /\b(snack|snacks|light food|tea time food)\b/i,
        'street food': /\b(street food|roadside food|local food)\b/i,
        'breakfast': /\b(breakfast|morning food)\b/i,
        'dinner': /\b(dinner|night food|heavy food)\b/i,
        'specific': /\b(ghugni|jhalmuri|singara|chowmein|aloo chop|beguni)\b/i
    };
    
    for (const [foodType, pattern] of Object.entries(foodPatterns)) {
        if (pattern.test(normalizedText)) {
            return foodType;
        }
    }
    
    return null;
}

/**
 * Validate if the input is empty or whitespace only
 * @param {string} input - User input to validate
 * @returns {boolean} True if input is valid, false if empty/whitespace
 */
function validateInput(input) {
    return input && typeof input === 'string' && input.trim().length > 0;
}

/**
 * Get query suggestions based on common patterns
 * @returns {Array<string>} Array of example queries
 */
function getQuerySuggestions() {
    return [
        "Evening snacks in Santaldih",
        "Best street food in Purulia",
        "Morning breakfast near station",
        "Spicy food at College More",
        "Night food options",
        "Popular jhalmuri places",
        "Where to find good ghugni"
    ];
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        processQuery,
        normalizeText,
        extractTimeContext,
        extractLocationContext,
        extractFoodType,
        validateInput,
        getQuerySuggestions
    };
}