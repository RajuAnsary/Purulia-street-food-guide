/**
 * Main Application Logic
 * Wires all components together and handles the complete workflow
 */

// Global variables
let contextData = null;
let isLoading = false;

// DOM elements
let queryForm = null;
let queryInput = null;
let submitBtn = null;
let outputSection = null;

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('Initializing Local Street Food Guide...');
    
    // Get DOM elements
    initializeDOMElements();
    
    // Set up event listeners
    setupEventListeners();
    
    // Load context data
    await loadApplicationData();
    
    console.log('Application initialized successfully');
});

/**
 * Initialize DOM element references
 */
function initializeDOMElements() {
    queryForm = document.getElementById('queryForm');
    queryInput = document.getElementById('queryInput');
    submitBtn = document.getElementById('submitBtn');
    outputSection = document.getElementById('output');
    
    // Validate that all required elements exist
    if (!queryForm || !queryInput || !submitBtn || !outputSection) {
        console.error('Required DOM elements not found');
        displayError('Application initialization failed. Please refresh the page.');
        return;
    }
    
    console.log('DOM elements initialized');
}

/**
 * Set up event listeners for user interactions
 */
function setupEventListeners() {
    // Form submission
    queryForm.addEventListener('submit', handleFormSubmission);
    
    // Input field events
    queryInput.addEventListener('keypress', handleKeyPress);
    queryInput.addEventListener('input', handleInputChange);
    
    // Button click (backup for form submission)
    submitBtn.addEventListener('click', handleButtonClick);
    
    console.log('Event listeners set up');
}

/**
 * Load application data (context from product.md)
 */
async function loadApplicationData() {
    try {
        displayLoading();
        console.log('Loading context data...');
        
        contextData = await loadContext();
        
        console.log(`Context loaded: ${contextData.foods.length} foods, ${contextData.locations.length} locations`);
        
        // Clear loading message and show welcome
        displayWelcomeMessage();
        
    } catch (error) {
        console.error('Failed to load context data:', error);
        displayError('Failed to load food database. Please refresh the page to try again.');
    }
}

/**
 * Handle form submission
 * @param {Event} event - Form submission event
 */
async function handleFormSubmission(event) {
    event.preventDefault();
    
    if (isLoading) {
        return; // Prevent multiple simultaneous requests
    }
    
    const query = queryInput.value.trim();
    
    // Validate input
    if (!validateInput(query)) {
        displayError('Please enter a valid query (e.g., "Evening snacks in Santaldih")');
        return;
    }
    
    // Process the query
    await processUserQuery(query);
}

/**
 * Handle key press events in input field
 * @param {Event} event - Key press event
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        handleFormSubmission(event);
    }
}

/**
 * Handle input changes (for real-time validation)
 * @param {Event} event - Input change event
 */
function handleInputChange(event) {
    const query = event.target.value.trim();
    
    // Update submit button state
    if (query.length === 0) {
        submitBtn.textContent = 'Get Recommendations';
        submitBtn.disabled = false;
    } else if (query.length < 3) {
        submitBtn.textContent = 'Type more...';
        submitBtn.disabled = true;
    } else {
        submitBtn.textContent = 'Get Recommendations';
        submitBtn.disabled = false;
    }
}

/**
 * Handle button click events
 * @param {Event} event - Click event
 */
function handleButtonClick(event) {
    event.preventDefault();
    handleFormSubmission(event);
}

/**
 * Process user query through the complete pipeline
 * @param {string} query - User query string
 */
async function processUserQuery(query) {
    try {
        isLoading = true;
        updateUIForLoading();
        
        console.log(`Processing query: "${query}"`);
        
        // Step 1: Parse the query
        const queryData = processQuery(query);
        console.log('Query parsed:', queryData);
        
        // Step 2: Generate recommendations
        const recommendations = generateRecommendations(queryData, contextData);
        console.log(`Generated ${recommendations.length} recommendations`);
        
        // Step 3: Format the response
        const formattedHTML = formatResponse(recommendations, queryData);
        
        // Step 4: Display the results
        displayResults(formattedHTML);
        
        // Step 5: Log analytics (for debugging)
        logQueryAnalytics(query, queryData, recommendations);
        
    } catch (error) {
        console.error('Error processing query:', error);
        displayError('Something went wrong while processing your query. Please try again.');
    } finally {
        isLoading = false;
        updateUIForComplete();
    }
}

/**
 * Update UI elements for loading state
 */
function updateUIForLoading() {
    submitBtn.textContent = 'Searching...';
    submitBtn.disabled = true;
    queryInput.disabled = true;
    
    displayLoading();
}

/**
 * Update UI elements when processing is complete
 */
function updateUIForComplete() {
    submitBtn.textContent = 'Get Recommendations';
    submitBtn.disabled = false;
    queryInput.disabled = false;
    
    // Focus back to input for next query
    queryInput.focus();
}

/**
 * Display loading message
 */
function displayLoading() {
    if (outputSection) {
        outputSection.innerHTML = formatLoadingMessage();
    }
}

/**
 * Display welcome message
 */
function displayWelcomeMessage() {
    if (outputSection) {
        outputSection.innerHTML = `
            <div class="welcome-message">
                <h3>🍛 Welcome to Purulia Street Food Guide!</h3>
                <p>Enter a query above to get personalized street food recommendations!</p>
                <div class="example-queries">
                    <h4>Try these examples:</h4>
                    <ul>
                        <li>"Evening snacks in Santaldih"</li>
                        <li>"Best street food in Purulia"</li>
                        <li>"Morning breakfast at station"</li>
                        <li>"Spicy food at College More"</li>
                    </ul>
                </div>
            </div>
        `;
    }
}

/**
 * Display results in the output section
 * @param {string} html - Formatted HTML to display
 */
function displayResults(html) {
    if (outputSection) {
        outputSection.innerHTML = html;
        
        // Scroll to results if needed
        outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Display error message
 * @param {string} message - Error message to display
 */
function displayError(message) {
    if (outputSection) {
        outputSection.innerHTML = formatErrorMessage(message);
    }
}

/**
 * Log query analytics for debugging and improvement
 * @param {string} originalQuery - Original user query
 * @param {Object} queryData - Parsed query data
 * @param {Array} recommendations - Generated recommendations
 */
function logQueryAnalytics(originalQuery, queryData, recommendations) {
    const analytics = {
        timestamp: new Date().toISOString(),
        query: originalQuery,
        parsedContext: {
            time: queryData.timeContext,
            location: queryData.locationContext,
            foodType: queryData.foodType
        },
        resultCount: recommendations.length,
        topRecommendation: recommendations.length > 0 ? recommendations[0].foodName : null
    };
    
    console.log('Query Analytics:', analytics);
    
    // In a real application, this could be sent to analytics service
    // For now, we just log it for debugging
}

/**
 * Handle application errors gracefully
 * @param {Error} error - Error object
 * @param {string} context - Context where error occurred
 */
function handleApplicationError(error, context) {
    console.error(`Application error in ${context}:`, error);
    
    const userMessage = `An error occurred while ${context}. Please try again or refresh the page.`;
    displayError(userMessage);
}

/**
 * Get application status for debugging
 * @returns {Object} Current application status
 */
function getApplicationStatus() {
    return {
        contextLoaded: contextData !== null,
        isLoading: isLoading,
        foodCount: contextData ? contextData.foods.length : 0,
        locationCount: contextData ? contextData.locations.length : 0,
        domElementsReady: !!(queryForm && queryInput && submitBtn && outputSection)
    };
}

// Global error handler
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    handleApplicationError(event.error, 'running the application');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    handleApplicationError(event.reason, 'processing your request');
});

// Export functions for debugging (in browser console)
window.debugApp = {
    getStatus: getApplicationStatus,
    getContextData: () => contextData,
    processQuery: (query) => processUserQuery(query),
    reloadContext: loadApplicationData
};