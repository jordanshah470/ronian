# Narration Engine API

A production-ready API for generating high-quality investigative narration scripts using advanced prompt engineering techniques and LLM integration.

## Features

- **Four Script Types**: Story, How-To, Why/What, and Review with differentiated content generation
- **Investigative Tone**: Curiosity-driven, analytical, and emotionally gripping content
- **Multi-Provider LLM Support**: OpenAI, Anthropic, HuggingFace with graceful fallback to stub generation
- **Comprehensive Validation**: Request validation with detailed error messages
- **Structured Responses**: JSON responses with metadata including word count, provider info, and timestamps
- **Production Ready**: Rate limiting, security headers, error handling, and logging
- **Full Test Coverage**: Unit tests for prompt construction, response shaping, and API endpoints

## Quick Start

### Installation

```bash
npm install
```

### Environment Setup

Copy the environment file and configure as needed:

```bash
cp .env.example .env
```

By default, the API uses stub generation (no API keys required). To enable real LLM providers, add your API keys:

```bash
OPENAI_API_KEY=your_openai_key_here
ANTHROPIC_API_KEY=your_anthropic_key_here
HUGGINGFACE_API_KEY=your_huggingface_key_here
```

### Running the API

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## API Endpoints

### POST /api/v1/narration

Generate a narration script.

**Request Body:**
```json
{
  "title": "The Mystery of Dark Matter",
  "scriptType": "story",
  "options": {
    "tone": "investigative",
    "length": "medium",
    "focus": "scientific discovery"
  }
}
```

**Parameters:**
- `title` (string, required): The title for the narration (1-200 characters)
- `scriptType` (string, required): One of `story`, `howTo`, `whyWhat`, `review`
- `options` (object, optional): Additional generation options

**Success Response:**
```json
{
  "success": true,
  "data": {
    "script": "Generated narration content...",
    "metadata": {
      "provider": "stub-generator-v1",
      "generatedAt": "2024-01-01T00:00:00.000Z",
      "wordCount": 156,
      "charCount": 1247,
      "version": "1.0.0"
    }
  }
}
```

### GET /api/v1/narration/providers

Get status of available LLM providers.

**Success Response:**
```json
{
  "success": true,
  "data": {
    "openai": false,
    "anthropic": false,
    "huggingface": false,
    "currentProvider": "stub"
  }
}
```

### GET /api/v1/narration/script-types

Get available script types and their descriptions.

**Success Response:**
```json
{
  "success": true,
  "data": {
    "story": {
      "name": "Story",
      "description": "Curiosity-driven investigative narrative",
      "characteristics": ["narrative", "analytical", "emotionally gripping"]
    },
    "howTo": {
      "name": "How-To", 
      "description": "Investigative process breakdown and methodology",
      "characteristics": ["instructive", "analytical", "problem-solving"]
    },
    "whyWhat": {
      "name": "Why/What",
      "description": "Analytical exploration of causes and implications", 
      "characteristics": ["analytical", "investigative", "explanatory"]
    },
    "review": {
      "name": "Review",
      "description": "Investigative evaluation and critical analysis",
      "characteristics": ["evaluative", "analytical", "critical"]
    }
  }
}
```

### GET /health

Health check endpoint.

**Success Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "environment": "development"
}
```

## Example Usage

### Generate a Story

```bash
curl -X POST http://localhost:3000/api/v1/narration \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Lost City of Atlantis",
    "scriptType": "story"
  }'
```

### Generate a How-To Guide

```bash
curl -X POST http://localhost:3000/api/v1/narration \
  -H "Content-Type: application/json" \
  -d '{
    "title": "How to Build a Sustainable Garden",
    "scriptType": "howTo"
  }'
```

### Generate an Analytical Explainer

```bash
curl -X POST http://localhost:3000/api/v1/narration \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Why Climate Change Accelerates",
    "scriptType": "whyWhat"
  }'
```

### Generate a Review

```bash
curl -X POST http://localhost:3000/api/v1/narration \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Review: The New Framework X",
    "scriptType": "review"
  }'
```

## Script Types Explained

### Story
Creates curiosity-driven investigative narratives that build tension and reveal information progressively. Perfect for:
- Educational content with dramatic flair
- Historical investigations
- Mystery and puzzle explanations

### How-To  
Provides investigative process breakdowns that go beyond basic instructions. Ideal for:
- Complex technical procedures
- Problem-solving methodologies
- Expert-level tutorials

### Why/What
Offers analytical explorations of causes, effects, and underlying mechanisms. Great for:
- Science and technology explanations
- Social and economic analysis
- Research findings presentation

### Review
Delivers investigative evaluations with critical analysis. Best for:
- Product and service reviews
- Media and content analysis
- Expert recommendations

## Architecture

The API follows a clean architecture pattern:

- **Routes**: Express route handlers for each endpoint
- **Services**: LLM integration and business logic
- **Templates**: Prompt engineering for different script types
- **Middleware**: Validation, logging, and error handling
- **Utils**: Utility functions and configuration

## Error Handling

The API provides detailed error responses:

- **400 Bad Request**: Invalid input data with specific field errors
- **500 Internal Server Error**: Unexpected errors with safe error messages
- **404 Not Found**: Endpoint does not exist
- **429 Too Many Requests**: Rate limit exceeded

All errors follow this structure:
```json
{
  "success": false,
  "error": "Error description",
  "details": "Additional error information"
}
```

## Rate Limiting

API calls are rate-limited to 100 requests per 15-minute window per IP address. Rate limit headers are included in responses.

## Testing

The test suite includes:

- **Prompt Template Tests**: Verify all templates contain required elements and placeholders
- **LLM Service Tests**: Test provider selection, response formatting, and error handling
- **API Integration Tests**: Full endpoint testing with request/response validation
- **Error Handling Tests**: Verify graceful handling of edge cases

Run tests with coverage reporting:
```bash
npm test -- --coverage
```

## Production Deployment

### Environment Variables

Required for production:
```bash
NODE_ENV=production
PORT=3000
LOG_LEVEL=warn
OPENAI_API_KEY=your_production_key
# or other LLM provider keys
```

### Docker Support

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### Security Considerations

- All API keys should be stored as environment variables
- Rate limiting is enabled by default
- Helmet.js provides security headers
- CORS is configured for cross-origin requests
- Input validation prevents injection attacks

## License

MIT License - see LICENSE file for details
