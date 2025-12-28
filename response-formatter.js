/**
 * Response Formatter Module
 * Formats recommendations for display in the user interface
 */

/**
 * Format recommendations as HTML for display
 * @param {Array<Object>} recommendations - Array of recommendation objects
 * @param {Object} queryData - Original query data for context
 * @returns {string} Formatted HTML string
 */
function formatResponse(recommendations, queryData = null) {
    if (!recommendations || recommendations.length === 0) {
        return formatNoResultsMessage(queryData);
    }

    let html = '';
    
    // Add header with query context if available
    if (queryData && queryData.originalQuery) {
        html += formatQueryHeader(queryData);
    }
    
    // Format each recommendation
    recommendations.forEach((rec, index) => {
        html += formatSingleRecommendation(rec, index + 1);
    });
    
    // Add footer with cultural context if multiple recommendations
    if (recommendations.length > 1) {
        html += formatCulturalFooter();
    }
    
    return html;
}

/**
 * Format a single recommendation as HTML
 * @param {Object} recommendation - Single recommendation object
 * @param {number} index - Position in the list (1-based)
 * @returns {string} HTML for single recommendation
 */
function formatSingleRecommendation(recommendation, index) {
    const {
        foodName,
        description,
        location,
        culturalContext,
        priceRange,
        popularity,
        relevanceScore
    } = recommendation;
    
    let html = `<div class="recommendation">`;
    
    // Food name with ranking
    html += `<h3>${index}. ${foodName}</h3>`;
    
    // Description
    if (description) {
        html += `<p class="description">${description}</p>`;
    }
    
    // Location information
    if (location) {
        html += `<p class="location-info">📍 Available at: ${location}</p>`;
    }
    
    // Price information
    if (priceRange) {
        html += `<p class="price-info">💰 Price: ${priceRange}</p>`;
    }
    
    // Popularity indicator
    if (popularity) {
        const popularityIcon = getPopularityIcon(popularity);
        html += `<p class="popularity-info">${popularityIcon} Popularity: ${popularity}</p>`;
    }
    
    // Cultural context
    if (culturalContext) {
        html += `<p class="cultural-info">🌟 ${culturalContext}</p>`;
    }
    
    html += `</div>`;
    
    return html;
}

/**
 * Format query header with context information
 * @param {Object} queryData - Query data object
 * @returns {string} HTML for query header
 */
function formatQueryHeader(queryData) {
    const { originalQuery, timeContext, locationContext } = queryData;
    
    let html = `<div class="query-header">`;
    html += `<h2>Recommendations for: "${originalQuery}"</h2>`;
    
    // Add context information if available
    const contextInfo = [];
    if (timeContext) {
        contextInfo.push(`🕐 ${capitalizeFirst(timeContext)} time`);
    }
    if (locationContext) {
        contextInfo.push(`📍 ${formatLocationName(locationContext)}`);
    }
    
    if (contextInfo.length > 0) {
        html += `<p class="context-info">${contextInfo.join(' • ')}</p>`;
    }
    
    html += `</div>`;
    
    return html;
}

/**
 * Format message when no results are found
 * @param {Object} queryData - Original query data
 * @returns {string} HTML for no results message
 */
function formatNoResultsMessage(queryData) {
    let html = `<div class="no-results">`;
    
    html += `<h3>😔 No specific recommendations found</h3>`;
    
    if (queryData && queryData.originalQuery) {
        html += `<p>We couldn't find specific matches for "${queryData.originalQuery}".</p>`;
    }
    
    html += `<p>Here are some suggestions:</p>`;
    html += `<ul>`;
    html += `<li>Try searching for "evening snacks" or "morning food"</li>`;
    html += `<li>Mention a location like "Santaldih" or "Purulia Station"</li>`;
    html += `<li>Ask for specific foods like "jhalmuri" or "ghugni"</li>`;
    html += `<li>Try "best street food in Purulia" for popular options</li>`;
    html += `</ul>`;
    
    html += `</div>`;
    
    return html;
}

/**
 * Format cultural footer with general information
 * @returns {string} HTML for cultural footer
 */
function formatCulturalFooter() {
    let html = `<div class="cultural-footer">`;
    html += `<h4>🏛️ Local Food Culture</h4>`;
    html += `<p>Purulia locals prefer spicy, affordable food with generous portions. `;
    html += `Evening street food is a popular social activity, especially around Santaldih Bazar. `;
    html += `Most vendors use mustard oil for authentic local flavor.</p>`;
    html += `</div>`;
    
    return html;
}

/**
 * Format error message for display
 * @param {string} errorMessage - Error message to display
 * @returns {string} HTML for error message
 */
function formatErrorMessage(errorMessage) {
    let html = `<div class="error-message">`;
    html += `<h3>⚠️ Something went wrong</h3>`;
    html += `<p>${errorMessage}</p>`;
    html += `<p>Please try again or refresh the page.</p>`;
    html += `</div>`;
    
    return html;
}

/**
 * Format loading message
 * @returns {string} HTML for loading message
 */
function formatLoadingMessage() {
    return `<div class="loading-message">
        <h3>🔍 Finding recommendations...</h3>
        <p>Please wait while we search for the best street food options.</p>
    </div>`;
}

/**
 * Get popularity icon based on popularity level
 * @param {string} popularity - Popularity level
 * @returns {string} Icon for popularity
 */
function getPopularityIcon(popularity) {
    const icons = {
        'Extremely High': '🔥🔥🔥',
        'Very High': '🔥🔥',
        'High': '🔥',
        'Medium': '⭐',
        'Low': '📍'
    };
    
    return icons[popularity] || '⭐';
}

/**
 * Capitalize first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Format location name for display
 * @param {string} location - Raw location name
 * @returns {string} Formatted location name
 */
function formatLocationName(location) {
    if (!location) return '';
    
    // Handle special cases
    const locationMap = {
        'santaldih': 'Santaldih Bazar',
        'purulia station': 'Purulia Station',
        'college more': 'College More',
        'station road': 'Station Road',
        'matha more': 'Matha More',
        'purulia': 'Purulia'
    };
    
    return locationMap[location.toLowerCase()] || 
           location.split(' ').map(word => capitalizeFirst(word)).join(' ');
}

/**
 * Format recommendations for mobile display (simplified)
 * @param {Array<Object>} recommendations - Array of recommendations
 * @returns {string} Mobile-optimized HTML
 */
function formatMobileResponse(recommendations) {
    if (!recommendations || recommendations.length === 0) {
        return formatNoResultsMessage();
    }
    
    let html = '';
    
    recommendations.forEach((rec, index) => {
        html += `<div class="mobile-recommendation">`;
        html += `<h4>${index + 1}. ${rec.foodName}</h4>`;
        
        if (rec.location) {
            html += `<p class="mobile-location">📍 ${rec.location}</p>`;
        }
        
        if (rec.priceRange) {
            html += `<p class="mobile-price">💰 ${rec.priceRange}</p>`;
        }
        
        html += `</div>`;
    });
    
    return html;
}

/**
 * Create summary text for recommendations
 * @param {Array<Object>} recommendations - Array of recommendations
 * @param {Object} queryData - Query data
 * @returns {string} Summary text
 */
function createSummaryText(recommendations, queryData) {
    if (!recommendations || recommendations.length === 0) {
        return "No recommendations found for your query.";
    }
    
    const topFood = recommendations[0].foodName;
    const location = recommendations[0].location;
    
    let summary = `Top recommendation: ${topFood}`;
    
    if (location) {
        summary += ` at ${location}`;
    }
    
    if (recommendations.length > 1) {
        summary += `. ${recommendations.length - 1} other options available.`;
    }
    
    return summary;
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatResponse,
        formatSingleRecommendation,
        formatNoResultsMessage,
        formatErrorMessage,
        formatLoadingMessage,
        formatMobileResponse,
        createSummaryText
    };
}