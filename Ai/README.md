# AI Health Companion

A full-stack AI-powered health assistant designed to promote good health and well-being, aligned with **SDG Goal 3: Good Health and Well-being**.

## 🌟 Overview

AI Health Companion is a modern web application that provides users with friendly, general health and wellness guidance through an AI-powered chat interface. The application emphasizes preventive care, healthy lifestyle choices, and educational health content while maintaining clear boundaries about not providing medical diagnoses.

## 🎯 SDG Goal 3 Alignment

This project directly supports **Sustainable Development Goal 3: Good Health and Well-being** by:

- **Promoting Health Education**: Providing accessible health information and wellness tips
- **Encouraging Preventive Care**: Focusing on lifestyle choices and preventive measures
- **Supporting Mental Health**: Offering guidance on stress management and mental wellness
- **Improving Health Literacy**: Making health information more accessible and understandable
- **Promoting Healthy Lifestyles**: Encouraging exercise, nutrition, and wellness practices

## 🚀 Features

### Frontend (React)
- **Modern Chat Interface**: Clean, professional design with message bubbles
- **Real-time Communication**: Instant messaging with AI health assistant
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Suggested Questions**: Quick-start prompts for common health topics
- **Loading States**: Smooth animations and typing indicators
- **Professional UI**: Built with Tailwind CSS for a polished look

### Backend (Node.js/Express)
- **RESTful API**: Clean, well-documented endpoints
- **OpenAI Integration**: GPT-3.5 powered health responses
- **Security Focused**: Environment-based configuration
- **Health-Focused Prompts**: Carefully crafted system prompts for safe health guidance
- **Error Handling**: Robust error handling and user feedback

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **OpenAI API** - GPT-3.5 for AI responses
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
ai-health-companion/
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── App.js           # Main application component
│   │   ├── index.js         # React entry point
│   │   └── index.css        # Global styles with Tailwind
│   ├── package.json
│   └── README.md
├── backend/                  # Express server
│   ├── server.js            # Main server file
│   ├── package.json
│   ├── .env.example         # Environment variables template
│   └── README.md
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_actual_openai_api_key_here
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🔧 API Endpoints

### GET /health
Health check endpoint to verify server status.

### POST /ask
Send health-related questions to the AI assistant.

**Request:**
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

## 🎨 Design Features

### Health-Focused Design
- **Green Color Scheme**: Represents health, wellness, and growth
- **Professional Interface**: Clean, trustworthy design suitable for health applications
- **Medical Disclaimer**: Clear boundaries about AI's role vs. professional medical care
- **Accessibility**: Screen reader friendly with high contrast design

### User Experience
- **Intuitive Chat Interface**: Familiar messaging app design
- **Suggested Questions**: Quick-start prompts for common health topics
- **Real-time Feedback**: Loading states and typing indicators
- **Responsive Layout**: Works on all device sizes

## 🔒 Security & Privacy

### Data Protection
- No sensitive data stored in frontend
- API keys stored securely in environment variables
- No persistent storage of user conversations
- Clear medical disclaimers

### AI Safety Guidelines
- **No Medical Diagnoses**: AI provides general information only
- **Professional Referral**: Always recommend consulting healthcare professionals
- **Educational Focus**: Emphasis on prevention and wellness
- **Safe Content**: Carefully crafted prompts to avoid harmful advice

## 🌍 SDG Impact

This project contributes to **SDG Goal 3** by:

1. **Target 3.4**: Reduce premature mortality from non-communicable diseases
   - Promoting healthy lifestyle choices
   - Encouraging preventive care practices

2. **Target 3.7**: Universal access to sexual and reproductive health services
   - Providing general health education
   - Supporting reproductive health awareness

3. **Target 3.8**: Universal health coverage
   - Making health information more accessible
   - Supporting health literacy

4. **Target 3.9**: Reduce deaths from hazardous chemicals and pollution
   - Promoting environmental health awareness
   - Encouraging healthy living environments

## 🤝 Contributing

We welcome contributions that align with SDG Goal 3 and promote health and well-being. Please ensure all contributions:

- Maintain the focus on general health guidance
- Include appropriate medical disclaimers
- Follow accessibility guidelines
- Support the project's educational mission

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Important Disclaimers

- **Not Medical Advice**: This application provides general health information only
- **Professional Consultation**: Always consult healthcare professionals for medical concerns
- **Educational Purpose**: Designed for health education and wellness guidance
- **AI Limitations**: AI responses are for informational purposes only

## 🆘 Support

For technical support or questions about the application:
- Check the individual README files in `/frontend` and `/backend`
- Review the API documentation above
- Ensure your OpenAI API key is properly configured

---

**Built with ❤️ for better health and well-being worldwide** 