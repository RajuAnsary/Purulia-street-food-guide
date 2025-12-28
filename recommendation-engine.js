/**
 * Recommendation Engine Module
 * Matches queries with appropriate food suggestions and applies scoring
 */

/**
 * Generate recommendations based on query data and context
 * @param {Object} queryData - Parsed query information
 * @param {Object} contextData - Loaded context data from product.md
 * @returns {Array<Object>} Array of recommendation objects
 */
function generateRecommendations(queryData, contextData) {
    if (!queryData || !contextData || !contextData.foods) {
        return [];
    }

    // Start with all foods
    let candidates = [...contextData.foods];
    
    // Apply filters and scoring
    candidates = candidates.map(food => {
        const recommendation = {
            foodName: food.name,
            description: food.description,
            location: null,
            culturalContext: food.culturalNotes,
            relevanceScore: 0,
            priceRange: food.priceRange,
            popularity: food.popularity
        };
        
        // Calculate relevance score
        recommendation.relevanceScore = calculateRelevanceScore(food, queryData, contextData);
        
        // Set location information if relevant
        recommendation.location = getRelevantLocation(food, queryData, contextData);
        
        return recommendation;
    });
    
    // Filter out low-relevance recommendations
    candidates = candidates.filter(rec => rec.relevanceScore > 0);
    
    // Sort by relevance score (highest first)
    candidates.sort((a, b) => b.relevanceScore - a.relevanceScore);
    
    // Return top recommendations (limit to 5 for better UX)
    return candidates.slice(0, 5);
}

/**
 * Calculate relevance score for a food item based on query context
 * @param {Object} food - Food item from context data
 * @param {Object} queryData - Parsed query information
 * @param {Object} contextData - Full context data
 * @returns {number} Relevance score (0-100)
 */
function calculateRelevanceScore(food, queryData, contextData) {
    let score = 0;
    
    // Base score for all foods
    score += 10;
    
    // Time-based scoring
    if (queryData.timeContext && food.timePreferences) {
        if (food.timePreferences.includes(queryData.timeContext)) {
            score += 30; // High bonus for time match
        } else {
            // Partial penalty for time mismatch
            score -= 10;
        }
    }
    
    // Location-based scoring
    if (queryData.locationContext && food.locations) {
        const locationMatch = food.locations.some(loc => 
            loc.includes(queryData.locationContext) || 
            queryData.locationContext.includes(loc.replace(/\s+/g, ''))
        );
        
        if (locationMatch) {
            score += 25; // High bonus for location match
        } else {
            // Small penalty for location mismatch
            score -= 5;
        }
    }
    
    // Food type scoring
    if (queryData.foodType) {
        if (queryData.foodType === 'specific') {
            // Check if the query mentions this specific food
            const foodNameInQuery = queryData.originalQuery.toLowerCase()
                .includes(food.name.toLowerCase());
            if (foodNameInQuery) {
                score += 40; // Very high bonus for specific food match
            }
        } else if (queryData.foodType === 'snacks') {
            // Boost snack-appropriate foods
            if (food.timePreferences.includes('evening') || 
                food.timePreferences.includes('afternoon')) {
                score += 15;
            }
        } else if (queryData.foodType === 'breakfast') {
            if (food.timePreferences.includes('morning')) {
                score += 20;
            }
        }
    }
    
    // Popularity bonus
    if (food.popularity) {
        const popularityBonus = {
            'Extremely High': 15,
            'Very High': 10,
            'High': 5,
            'Medium': 0
        };
        score += popularityBonus[food.popularity] || 0;
    }
    
    // Cultural preference bonus (spicy food preference)
    if (food.culturalNotes && food.culturalNotes.toLowerCase().includes('spicy')) {
        score += 8; // Bonus for spicy foods (local preference)
    }
    
    // Ensure score is not negative
    return Math.max(0, score);
}

/**
 * Get relevant location information for a recommendation
 * @param {Object} food - Food item
 * @param {Object} queryData - Parsed query information
 * @param {Object} contextData - Full context data
 * @returns {string|null} Relevant location information
 */
function getRelevantLocation(food, queryData, contextData) {
    if (!food.locations || food.locations.length === 0) {
        return null;
    }
    
    // If query has location context, prioritize that location
    if (queryData.locationContext) {
        const matchingLocation = food.locations.find(loc => 
            loc.includes(queryData.locationContext) || 
            queryData.locationContext.includes(loc.replace(/\s+/g, ''))
        );
        
        if (matchingLocation) {
            return formatLocationName(matchingLocation);
        }
    }
    
    // Otherwise, return the most popular/first location
    return formatLocationName(food.locations[0]);
}

/**
 * Format location name for display
 * @param {string} location - Raw location name
 * @returns {string} Formatted location name
 */
function formatLocationName(location) {
    if (!location) return '';
    
    // Capitalize each word
    return location
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Apply time-based filtering to foods
 * @param {Array<Object>} foods - Array of food items
 * @param {string} timeContext - Time context from query
 * @returns {Array<Object>} Filtered foods
 */
function applyTimeFilter(foods, timeContext) {
    if (!timeContext || !foods) return foods;
    
    return foods.filter(food => 
        food.timePreferences && food.timePreferences.includes(timeContext)
    );
}

/**
 * Apply location-based filtering to foods
 * @param {Array<Object>} foods - Array of food items
 * @param {string} locationContext - Location context from query
 * @returns {Array<Object>} Filtered foods
 */
function applyLocationFilter(foods, locationContext) {
    if (!locationContext || !foods) return foods;
    
    return foods.filter(food => 
        food.locations && food.locations.some(loc => 
            loc.includes(locationContext) || 
            locationContext.includes(loc.replace(/\s+/g, ''))
        )
    );
}

/**
 * Get cultural context for recommendations
 * @param {Object} contextData - Full context data
 * @param {Object} queryData - Parsed query information
 * @returns {string} Cultural context information
 */
function getCulturalContext(contextData, queryData) {
    if (!contextData.culture) return '';
    
    let culturalInfo = [];
    
    // Add general cultural preferences
    if (contextData.culture.preferences) {
        culturalInfo.push(...contextData.culture.preferences);
    }
    
    // Add time-specific cultural notes
    if (queryData.timeContext === 'evening') {
        culturalInfo.push('Evening street food is a popular social activity in Purulia');
    }
    
    return culturalInfo.join('. ');
}

/**
 * Handle cases where no recommendations are found
 * @param {Object} queryData - Original query data
 * @param {Object} contextData - Context data
 * @returns {Array<Object>} Fallback recommendations
 */
function getFallbackRecommendations(queryData, contextData) {
    if (!contextData.foods) return [];
    
    // Return most popular foods as fallback
    const popularFoods = contextData.foods
        .filter(food => food.popularity === 'Extremely High' || food.popularity === 'Very High')
        .slice(0, 3);
    
    return popularFoods.map(food => ({
        foodName: food.name,
        description: food.description,
        location: formatLocationName(food.locations[0]),
        culturalContext: food.culturalNotes,
        relevanceScore: 50, // Medium relevance for fallback
        priceRange: food.priceRange,
        popularity: food.popularity
    }));
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateRecommendations,
        calculateRelevanceScore,
        getRelevantLocation,
        applyTimeFilter,
        applyLocationFilter,
        getCulturalContext,
        getFallbackRecommendations
    };
}