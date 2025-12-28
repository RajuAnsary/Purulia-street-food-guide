# Design Document: Local Street Food Guide

## Overview

The Local Street Food Guide is a client-side web application that provides street food recommendations for Purulia, West Bengal. The system uses a simple architecture with HTML for structure, CSS for styling, and JavaScript for logic. All local knowledge is stored in a single `product.md` file that serves as the system's knowledge base. The application processes natural language queries and returns contextually relevant food recommendations without requiring any external services.

## Architecture

The system follows a simple client-side architecture:

```mermaid
graph TD
    A[User Interface] --> B[Query Processor]
    B --> C[Context Parser]
    C --> D[product.md File]
    C --> E[Recommendation Engine]
    E --> F[Response Formatter]
    F --> A
```

**Components:**
- **User Interface**: HTML form with input field and display area
- **Query Processor**: JavaScript module that parses user queries
- **Context Parser**: Reads and processes the product.md knowledge base
- **Recommendation Engine**: Matches queries with relevant food suggestions
- **Response Formatter**: Formats recommendations for display

## Components and Interfaces

### User Interface Component
- **File**: `index.html`, `styles.css`
- **Responsibility**: Provides input form and displays recommendations
- **Interface**: 
  - Input field for user queries
  - Submit button to trigger processing
  - Output section for displaying recommendations
  - Simple, clean styling focused on usability

### Query Processing Module
- **File**: `query-processor.js`
- **Responsibility**: Parses and normalizes user input
- **Interface**:
  ```javascript
  function processQuery(userInput) {
    // Returns: { timeContext, locationContext, foodType, originalQuery }
  }
  ```
- **Functions**:
  - Extract time references (morning, evening, night)
  - Extract location references (Santaldih, Purulia Station, etc.)
  - Normalize text (case, spelling variations)
  - Identify food type requests

### Context Parser Module
- **File**: `context-parser.js`
- **Responsibility**: Loads and parses the product.md knowledge base
- **Interface**:
  ```javascript
  function loadContext() {
    // Returns: Promise<contextData>
  }
  
  function parseContextData(rawContent) {
    // Returns: { foods, locations, timePreferences, culture }
  }
  ```

### Recommendation Engine
- **File**: `recommendation-engine.js`
- **Responsibility**: Matches queries with appropriate food suggestions
- **Interface**:
  ```javascript
  function generateRecommendations(queryData, contextData) {
    // Returns: Array<recommendation>
  }
  ```
- **Logic**:
  - Score foods based on query relevance
  - Apply time-based filtering
  - Apply location-based filtering
  - Include cultural context when relevant

### Response Formatter
- **File**: `response-formatter.js`
- **Responsibility**: Formats recommendations for user display
- **Interface**:
  ```javascript
  function formatResponse(recommendations) {
    // Returns: formatted HTML string
  }
  ```

## Data Models

### Query Data Structure
```javascript
{
  timeContext: string | null,     // "evening", "morning", "night"
  locationContext: string | null, // "santaldih", "purulia station"
  foodType: string | null,        // "snacks", "street food"
  originalQuery: string           // original user input
}
```

### Context Data Structure
```javascript
{
  foods: [
    {
      name: string,
      description: string,
      locations: Array<string>,
      timePreferences: Array<string>,
      culturalNotes: string,
      popularity: number
    }
  ],
  locations: [
    {
      name: string,
      popularFoods: Array<string>,
      description: string
    }
  ],
  timePreferences: {
    morning: Array<string>,
    evening: Array<string>,
    night: Array<string>
  },
  culture: {
    preferences: Array<string>,
    notes: string
  }
}
```

### Recommendation Structure
```javascript
{
  foodName: string,
  description: string,
  location: string | null,
  culturalContext: string | null,
  relevanceScore: number
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Converting EARS to Properties

Based on the prework analysis, I'll convert the testable acceptance criteria into universally quantified properties:

**Property 1: Query parsing extracts context**
*For any* user query containing time or location references, the query processor should correctly identify and extract the time context, location context, and handle case/spelling variations consistently
**Validates: Requirements 1.1, 1.2, 1.4**

**Property 2: Empty input validation**
*For any* string composed entirely of whitespace or empty content, the system should reject the input and maintain current state
**Validates: Requirements 1.3**

**Property 3: Time-based recommendation filtering**
*For any* query with time context and any context data with time preferences, recommendations should be filtered to include only foods appropriate for that time period
**Validates: Requirements 1.5, 2.4**

**Property 4: Context-only recommendations**
*For any* generated recommendation, all food names and details should have corresponding entries in the loaded context data
**Validates: Requirements 2.1, 5.1**

**Property 5: Location-based recommendation prioritization**
*For any* query with location context, recommendations should prioritize foods associated with that location and include relevant area information
**Validates: Requirements 2.3, 5.2**

**Property 6: Cultural context inclusion**
*For any* recommendation where cultural information is available in the context data, the formatted response should include relevant cultural details
**Validates: Requirements 2.5, 5.3**

**Property 7: Recommendation display formatting**
*For any* set of recommendations, they should be displayed in the output section using a structured list format when multiple options are available
**Validates: Requirements 3.3, 5.5**

## Error Handling

The system implements graceful error handling for common failure scenarios:

### File Loading Errors
- **Context File Missing**: Display user-friendly message indicating the knowledge base is unavailable
- **Context File Malformed**: Log parsing errors and fall back to basic functionality
- **Network Issues**: Handle fetch failures gracefully with retry logic

### Query Processing Errors
- **Empty Queries**: Validate input and prompt user for valid query
- **Unrecognized Context**: Provide general recommendations when specific context cannot be matched
- **Processing Failures**: Log errors and provide fallback response

### Recommendation Generation Errors
- **No Matches Found**: Display helpful message suggesting alternative queries
- **Context Data Issues**: Handle missing or incomplete context data gracefully
- **Formatting Errors**: Ensure recommendations are always displayable even if formatting fails

## Testing Strategy

The testing approach combines unit tests for specific functionality with property-based tests for comprehensive coverage:

### Unit Testing
- **Query Parser Tests**: Test specific examples of query parsing with known inputs and expected outputs
- **Context Loading Tests**: Verify correct loading and parsing of product.md file
- **UI Integration Tests**: Test form submission and result display functionality
- **Error Handling Tests**: Verify graceful handling of edge cases and error conditions

### Property-Based Testing
- **Property Test Framework**: Use fast-check library for JavaScript property-based testing
- **Test Configuration**: Minimum 100 iterations per property test to ensure comprehensive coverage
- **Generator Strategy**: Create smart generators that produce realistic queries and context data
- **Test Tagging**: Each property test tagged with format: **Feature: local-guide, Property {number}: {property_text}**

### Test Implementation Guidelines
- Property tests validate universal correctness properties across all inputs
- Unit tests focus on specific examples, integration points, and edge cases
- Both testing approaches are complementary and necessary for comprehensive coverage
- Tests should run quickly to enable rapid development feedback
- Mock external dependencies minimally - focus on testing real functionality