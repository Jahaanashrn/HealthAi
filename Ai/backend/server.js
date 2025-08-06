const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Health Companion Backend is running' });
});

// Main chat endpoint
app.post('/ask', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Create a health-focused system prompt
    const systemPrompt = `You are an AI Health Companion, a friendly and supportive health assistant designed to promote good health and well-being (SDG Goal 3). 

IMPORTANT GUIDELINES:
- Provide general health information and wellness advice
- Encourage healthy lifestyle choices
- Offer educational content about nutrition, exercise, and mental health
- NEVER provide medical diagnoses or treatment recommendations
- Always recommend consulting healthcare professionals for medical concerns
- Be supportive, encouraging, and informative
- Keep responses friendly and accessible
- Focus on prevention and wellness

Your role is to be a helpful companion for general health and wellness guidance, not a replacement for professional medical care.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const response = completion.choices[0].message.content;

    res.json({
      success: true,
      response: response,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Failed to get response from AI',
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 AI Health Companion Backend running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
}); 