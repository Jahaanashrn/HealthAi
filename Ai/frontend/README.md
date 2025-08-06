# AI Health Companion Frontend

A modern React application that provides a beautiful chat interface for the AI Health Companion, designed to promote good health and well-being (SDG Goal 3).

## Features

- **Modern Chat Interface**: Clean, professional design with message bubbles
- **Real-time Communication**: Instant messaging with the AI health assistant
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Suggested Questions**: Quick-start prompts for common health topics
- **Loading States**: Smooth animations and typing indicators
- **Professional UI**: Built with Tailwind CSS for a polished look

## Technologies Used

- React 18
- Tailwind CSS
- Axios for API communication
- Lucide React for icons
- Modern JavaScript (ES6+)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Development

- **Hot Reload**: Changes are reflected immediately
- **Proxy Configuration**: API calls are automatically proxied to the backend
- **Environment Variables**: Configure API endpoints in `.env` if needed

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── App.js          # Main application component
├── index.js        # React entry point
└── index.css       # Global styles with Tailwind
```

## Features

### Chat Interface
- Message history with timestamps
- User and AI message differentiation
- Smooth scrolling to latest messages
- Typing indicators during AI responses

### Health-Focused Design
- Green color scheme representing health and wellness
- Professional medical disclaimer
- Suggested health-related questions
- Clean, trustworthy interface

### Accessibility
- Keyboard navigation support
- Screen reader friendly
- High contrast design
- Responsive layout

## API Integration

The frontend communicates with the backend via:
- `POST /ask` - Send health questions to the AI
- Automatic error handling and user feedback
- Loading states for better UX

## Security Notes

- No sensitive data is stored in the frontend
- All API calls are made to the configured backend
- User messages are not persisted locally 