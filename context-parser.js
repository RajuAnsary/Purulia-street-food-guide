/**
 * Context Parser Module
 * Loads and parses the product.md knowledge base into structured data
 */

/**
 * Load context data from product.md file
 * @returns {Promise<Object>} Promise that resolves to parsed context data
 */
async function loadContext() {
    try {
        const response = await fetch('product.md');
        if (!response.ok) {
            throw new Error(`Failed to load product.md: ${response.status}`);
        }
        
        const rawContent = await response.text();
        contextData = parseContextData(rawContent);
        return contextData;
    } catch (error) {
        console.error('Error loading context:', error);
        throw error;
    }
}

/**
 * Parse raw markdown content into structured data
 * @param {string} rawContent - Raw markdown content from product.md
 * @returns {Object} Structured context data
 */
function parseContextData(rawContent) {
    const data = {
        foods: [],
        locations: [],
        timePreferences: {
            morning: [],
            afternoon: [],
            evening: [],
            night: []
        },
        culture: {
            preferences: [],
            notes: ''
        }
    };

    // Split content into sections
    const sections = rawContent.split(/^##\s+/m);
    
    sections.forEach(section => {
        const lines = section.trim().split('\n');
        const sectionTitle = lines[0]?.toLowerCase() || '';
        
        if (sectionTitle.includes('popular street foods')) {
            data.foods = parseFoodSection(section);
        } else if (sectionTitle.includes('key locations')) {
            data.locations = parseLocationSection(section);
        } else if (sectionTitle.includes('time-based preferences')) {
            data.timePreferences = parseTimePreferencesSection(section);
        } else if (sectionTitle.includes('cultural preferences')) {
            data.culture = parseCulturalSection(section);
        }
    });

    return data;
}

/**
 * Parse the food section from markdown
 * @param {string} section - Food section content
 * @returns {Array<Object>} Array of food objects
 */
function parseFoodSection(section) {
    const foods = [];
    const foodBlocks = section.split(/^###\s+/m).slice(1); // Skip the section header
    
    foodBlocks.forEach(block => {
        const lines = block.trim().split('\n');
        const name = lines[0]?.trim();
        
        if (!name) return;
        
        const food = {
            name: name,
            description: '',
            locations: [],
            timePreferences: [],
            culturalNotes: '',
            popularity: 'Medium',
            priceRange: ''
        };
        
        lines.forEach(line => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('- **Description**:')) {
                food.description = trimmedLine.replace('- **Description**:', '').trim();
            } else if (trimmedLine.startsWith('- **Best Time**:')) {
                const times = trimmedLine.replace('- **Best Time**:', '').trim();
                food.timePreferences = times.split(',').map(t => t.trim().toLowerCase());
            } else if (trimmedLine.startsWith('- **Popular Locations**:')) {
                const locations = trimmedLine.replace('- **Popular Locations**:', '').trim();
                food.locations = locations.split(',').map(l => l.trim().toLowerCase());
            } else if (trimmedLine.startsWith('- **Cultural Notes**:')) {
                food.culturalNotes = trimmedLine.replace('- **Cultural Notes**:', '').trim();
            } else if (trimmedLine.startsWith('- **Popularity**:')) {
                food.popularity = trimmedLine.replace('- **Popularity**:', '').trim();
            } else if (trimmedLine.startsWith('- **Price Range**:')) {
                food.priceRange = trimmedLine.replace('- **Price Range**:', '').trim();
            }
        });
        
        foods.push(food);
    });
    
    return foods;
}

/**
 * Parse the location section from markdown
 * @param {string} section - Location section content
 * @returns {Array<Object>} Array of location objects
 */
function parseLocationSection(section) {
    const locations = [];
    const locationBlocks = section.split(/^###\s+/m).slice(1);
    
    locationBlocks.forEach(block => {
        const lines = block.trim().split('\n');
        const name = lines[0]?.trim();
        
        if (!name) return;
        
        const location = {
            name: name.toLowerCase(),
            popularFoods: [],
            description: '',
            bestTime: '',
            specialNotes: ''
        };
        
        lines.forEach(line => {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('- **Description**:')) {
                location.description = trimmedLine.replace('- **Description**:', '').trim();
            } else if (trimmedLine.startsWith('- **Popular Foods**:')) {
                const foods = trimmedLine.replace('- **Popular Foods**:', '').trim();
                location.popularFoods = foods.split(',').map(f => f.trim().toLowerCase());
            } else if (trimmedLine.startsWith('- **Best Time**:')) {
                location.bestTime = trimmedLine.replace('- **Best Time**:', '').trim();
            } else if (trimmedLine.startsWith('- **Special Notes**:')) {
                location.specialNotes = trimmedLine.replace('- **Special Notes**:', '').trim();
            }
        });
        
        locations.push(location);
    });
    
    return locations;
}

/**
 * Parse the time preferences section from markdown
 * @param {string} section - Time preferences section content
 * @returns {Object} Time preferences object
 */
function parseTimePreferencesSection(section) {
    const timePreferences = {
        morning: [],
        afternoon: [],
        evening: [],
        night: []
    };
    
    const lines = section.split('\n');
    let currentTime = null;
    
    lines.forEach(line => {
        const trimmedLine = line.trim();
        if (trimmedLine.startsWith('### Morning')) {
            currentTime = 'morning';
        } else if (trimmedLine.startsWith('### Afternoon')) {
            currentTime = 'afternoon';
        } else if (trimmedLine.startsWith('### Evening')) {
            currentTime = 'evening';
        } else if (trimmedLine.startsWith('### Night')) {
            currentTime = 'night';
        } else if (trimmedLine.startsWith('- **Primary**:') && currentTime) {
            const foods = trimmedLine.replace('- **Primary**:', '').trim();
            timePreferences[currentTime] = foods.split(',').map(f => f.trim().toLowerCase());
        }
    });
    
    return timePreferences;
}

/**
 * Parse the cultural preferences section from markdown
 * @param {string} section - Cultural section content
 * @returns {Object} Cultural preferences object
 */
function parseCulturalSection(section) {
    const culture = {
        preferences: [],
        notes: ''
    };
    
    const lines = section.split('\n');
    let inTasteProfile = false;
    
    lines.forEach(line => {
        const trimmedLine = line.trim();
        if (trimmedLine.includes('Local Taste Profile')) {
            inTasteProfile = true;
        } else if (trimmedLine.startsWith('- **Spice Level**:') && inTasteProfile) {
            culture.preferences.push('High spice preference');
        } else if (trimmedLine.startsWith('- **Oil Usage**:') && inTasteProfile) {
            culture.preferences.push('Mustard oil preferred');
        } else if (trimmedLine.startsWith('- **Serving Style**:') && inTasteProfile) {
            culture.preferences.push('Fresh and hot preparation');
        }
    });
    
    culture.notes = 'Locals prefer spicy, affordable food with generous portions. Evening street food is a social activity.';
    
    return culture;
}

/**
 * Get cached context data (if already loaded)
 * @param {Object} contextData - Context data to return
 * @returns {Object|null} Cached context data or null if not loaded
 */
function getCachedContext(contextData) {
    return contextData;
}

/**
 * Search for foods by name or description
 * @param {string} searchTerm - Term to search for
 * @param {Object} contextData - Context data to search in
 * @returns {Array<Object>} Matching food items
 */
function searchFoods(searchTerm, contextData) {
    if (!contextData || !searchTerm) return [];
    
    const term = searchTerm.toLowerCase();
    return contextData.foods.filter(food => 
        food.name.toLowerCase().includes(term) ||
        food.description.toLowerCase().includes(term) ||
        food.culturalNotes.toLowerCase().includes(term)
    );
}

/**
 * Get foods by location
 * @param {string} location - Location to search for
 * @param {Object} contextData - Context data to search in
 * @returns {Array<Object>} Foods available at the location
 */
function getFoodsByLocation(location, contextData) {
    if (!contextData || !location) return [];
    
    const locationLower = location.toLowerCase();
    return contextData.foods.filter(food => 
        food.locations.some(loc => loc.includes(locationLower))
    );
}

/**
 * Get foods by time preference
 * @param {string} timeContext - Time context (morning, afternoon, evening, night)
 * @param {Object} contextData - Context data to search in
 * @returns {Array<Object>} Foods suitable for the time
 */
function getFoodsByTime(timeContext, contextData) {
    if (!contextData || !timeContext) return [];
    
    const timeLower = timeContext.toLowerCase();
    return contextData.foods.filter(food => 
        food.timePreferences.includes(timeLower)
    );
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadContext,
        parseContextData,
        getCachedContext,
        searchFoods,
        getFoodsByLocation,
        getFoodsByTime
    };
}