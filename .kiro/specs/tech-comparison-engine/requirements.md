# Requirements Document

## Introduction

The Referee is an AI-powered technical comparison tool that helps developers, founders, and engineering managers make informed technology decisions by providing weighted scoring, trade-off analysis, and break-even calculations. Unlike traditional comparison tools that provide static information, The Referee adapts recommendations based on user-specific constraints and priorities, explaining not just "what" to choose but "why" and "what you're trading off."

## Glossary

- **System**: The Referee web application
- **Comparison_Engine**: The AI-powered backend service that analyzes technology options
- **User**: Developer, founder, engineering manager, or student making technology decisions
- **Option**: A technology, tool, service, or approach being compared (e.g., "AWS Lambda", "PostgreSQL")
- **Constraint**: A user-defined requirement or priority with a value (1-10) and weight (1-10)
- **Overall_Score**: Weighted average score (1-10) calculated from constraint scores and weights
- **Breakdown_Score**: Individual score (1-10) for each constraint category
- **Trade-off**: What is gained versus what is lost by choosing a particular option
- **Break-even_Point**: The condition under which the recommendation would flip to the other option
- **Demo_Mode**: Fallback mode using pre-configured mock data when no AI API key is available
- **AI_Provider**: External AI service (Groq or OpenAI) used for generating comparisons

## Requirements

### Requirement 1: Universal Comparison Input

**User Story:** As a user, I want to compare any two technologies by entering their names, so that I'm not limited to pre-defined comparisons.

#### Acceptance Criteria

1. WHEN a user enters two option names, THE System SHALL accept any text input for comparison
2. WHEN a user submits the form without entering both options, THE System SHALL prevent submission and display validation feedback
3. WHEN a user provides an optional use case description, THE System SHALL include it in the comparison analysis
4. THE System SHALL provide quick-start templates for common comparisons (Cloud, Database, Frontend)
5. WHEN a user selects a template, THE System SHALL populate the form with pre-configured options and constraints

### Requirement 2: Constraint-Based Scoring

**User Story:** As a user, I want to define my specific requirements and priorities using sliders, so that recommendations are tailored to my situation.

#### Acceptance Criteria

1. THE System SHALL provide at least 3 default constraints (Cost, Performance, Scalability) with value and weight sliders
2. WHEN a user adjusts a constraint value slider (1-10), THE System SHALL update the displayed value in real-time
3. WHEN a user adjusts a constraint weight slider (1-10), THE System SHALL update the displayed priority in real-time
4. WHEN a user clicks "Add Constraint", THE System SHALL add a new constraint with default values (5, 5)
5. WHEN a user clicks remove on a constraint, THE System SHALL delete that constraint from the list
6. THE System SHALL prevent removal of the last remaining constraint
7. WHEN a user enters a custom constraint name, THE System SHALL use it in the comparison analysis

### Requirement 3: AI-Powered Comparison Analysis

**User Story:** As a user, I want the system to generate intelligent comparisons using AI, so that I get dynamic, context-aware recommendations.

#### Acceptance Criteria

1. WHEN a user submits a comparison request, THE Comparison_Engine SHALL send the request to an AI_Provider
2. THE Comparison_Engine SHALL try Groq API first, then OpenAI API if Groq is unavailable
3. IF no AI_Provider is configured, THEN THE System SHALL use Demo_Mode with mock data
4. WHEN the AI_Provider returns a response, THE System SHALL parse it as structured JSON
5. THE System SHALL calculate Overall_Score as a weighted average based on user constraint weights
6. WHEN the AI_Provider fails or returns invalid data, THE System SHALL fall back to Demo_Mode
7. THE System SHALL complete the comparison analysis within 5 seconds under normal conditions

### Requirement 4: Structured Comparison Results

**User Story:** As a user, I want to see detailed comparison results with scores and explanations, so that I understand why one option is recommended over another.

#### Acceptance Criteria

1. WHEN comparison results are available, THE System SHALL display an Overall_Score (1-10) for each option
2. THE System SHALL display Breakdown_Scores for each constraint category
3. THE System SHALL display strengths for each option
4. THE System SHALL display weaknesses for each option
5. THE System SHALL display trade-offs for each option
6. THE System SHALL identify and highlight the winning option (higher Overall_Score)
7. THE System SHALL provide a recommendation statement explaining why the winner was chosen

### Requirement 5: Visual Decision Support

**User Story:** As a user, I want to see visual charts comparing the options, so that I can quickly understand multi-dimensional trade-offs.

#### Acceptance Criteria

1. WHEN results are displayed, THE System SHALL render a bar chart comparing Overall_Scores
2. WHEN results are displayed, THE System SHALL render a radar chart showing Breakdown_Scores across all constraints
3. THE System SHALL use distinct colors for each option in visualizations
4. THE System SHALL make charts responsive to different screen sizes
5. WHEN a user hovers over chart elements, THE System SHALL display detailed tooltips

### Requirement 6: Break-even Analysis

**User Story:** As a user, I want to understand when the recommendation would change, so that I can anticipate future needs.

#### Acceptance Criteria

1. WHEN the AI_Provider includes break-even analysis, THE System SHALL display it prominently
2. THE System SHALL explain the specific condition that would flip the recommendation
3. IF no break-even point exists, THEN THE System SHALL omit this section

### Requirement 7: Demo Mode Transparency

**User Story:** As a user trying the tool without an API key, I want to know when I'm seeing demo data, so that I understand the limitations.

#### Acceptance Criteria

1. WHEN Demo_Mode is active, THE System SHALL display a warning banner indicating mock data is being used
2. THE System SHALL explain how to enable AI-powered analysis (add API key)
3. WHEN an AI_Provider is available, THE System SHALL NOT display the demo mode warning

### Requirement 8: Interactive User Experience

**User Story:** As a user, I want smooth animations and visual feedback, so that the tool feels polished and professional.

#### Acceptance Criteria

1. THE System SHALL display an animated dotted glow background effect
2. THE System SHALL display meteor animation effects
3. WHEN a comparison is in progress, THE System SHALL display a loading indicator with "Analyzing..." text
4. WHEN the compare button is clicked, THE System SHALL disable the button until results are ready
5. WHEN a user clicks "New Comparison", THE System SHALL reset the form and clear results

### Requirement 9: Error Handling and Resilience

**User Story:** As a user, I want the system to handle errors gracefully, so that I can still use the tool even when issues occur.

#### Acceptance Criteria

1. WHEN the AI_Provider returns a 429 (rate limit) error, THE System SHALL fall back to Demo_Mode
2. WHEN the AI_Provider returns a 401 (authentication) error, THE System SHALL fall back to Demo_Mode
3. WHEN the AI_Provider returns an insufficient quota error, THE System SHALL fall back to Demo_Mode
4. WHEN a network error occurs, THE System SHALL display an error message to the user
5. THE System SHALL log API usage statistics (tokens, model, timestamp) for monitoring

### Requirement 10: Responsive Design

**User Story:** As a user on mobile or tablet, I want the interface to work well on my device, so that I can make comparisons anywhere.

#### Acceptance Criteria

1. THE System SHALL display a responsive layout that adapts to screen sizes from 320px to 4K
2. WHEN viewed on mobile, THE System SHALL stack form elements vertically
3. WHEN viewed on desktop, THE System SHALL display charts side-by-side
4. THE System SHALL ensure all interactive elements are touch-friendly (minimum 44px tap targets)

### Requirement 11: API Integration Architecture

**User Story:** As a system administrator, I want secure API key management, so that credentials are never exposed to clients.

#### Acceptance Criteria

1. THE System SHALL store API keys in environment variables on the server
2. THE System SHALL never expose API keys to the client-side code
3. THE System SHALL make AI API calls from server-side API routes only
4. WHEN environment variables are missing, THE System SHALL gracefully degrade to Demo_Mode
5. THE System SHALL support both GROQ_API_KEY and OPENAI_API_KEY environment variables

### Requirement 12: Structured AI Prompting

**User Story:** As a developer, I want consistent AI responses, so that the system can reliably parse and display results.

#### Acceptance Criteria

1. THE Comparison_Engine SHALL use a structured system prompt defining the response format
2. THE Comparison_Engine SHALL request JSON-formatted responses from the AI_Provider
3. THE Comparison_Engine SHALL include user constraints and weights in the AI prompt
4. THE Comparison_Engine SHALL include the use case description in the AI prompt when provided
5. WHEN the AI_Provider returns malformed JSON, THE System SHALL fall back to Demo_Mode
