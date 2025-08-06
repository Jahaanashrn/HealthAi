# AI Health Companion Backend

A Node.js Express server that powers the AI Health Companion application, designed to promote good health and well-being (SDG Goal 3).

## Features

- RESTful API with Express.js
- OpenAI GPT-3.5 integration for health-related responses
- CORS enabled for frontend communication
- Environment-based configuration
- Health check endpoint

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=your_actual_openai_api_key_here
```

4. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### GET /health
Health check endpoint to verify the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "AI Health Companion Backend is running"
}
```

### POST /ask
Send a health-related question to the AI assistant.

**Request Body:**
```json
{
  "message": "How can I improve my sleep quality?"
}
```

**Response:**
```json
{
  "success": true,
  "response": "Here are some tips to improve your sleep quality...",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `PORT`: Server port (default: 5000)

## Security Notes

- Never commit your `.env` file to version control
- The AI assistant provides general health advice only
- Always consult healthcare professionals for medical concerns 