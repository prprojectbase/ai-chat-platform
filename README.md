# 🤖 AI Chat Platform with OpenRouter

A modern, production-ready AI chat platform built with Next.js 15 and integrated with OpenRouter API. This application allows users to chat with various AI models, view model information, and manage their API keys securely.

## ✨ Features

### 🎯 Core Chat Functionality
- **🤖 Multiple AI Models** - Access to all OpenRouter models with real-time model information
- **💬 Interactive Chat Interface** - Modern, responsive chat UI with message history
- **🔑 API Key Management** - Secure local storage of OpenRouter API keys
- **📊 Model Information** - Detailed pricing, context length, and provider information
- **⚡ Real-time Updates** - Live model and provider data from OpenRouter API

### 🎨 User Interface
- **🎨 Modern Design** - Built with shadcn/ui components and Tailwind CSS
- **📱 Responsive Layout** - Works seamlessly on desktop and mobile devices
- **🌙 Dark Mode Support** - Built-in theme switching capabilities
- **🔄 Loading States** - Smooth loading indicators and error handling
- **📈 Session Statistics** - Real-time chat session metrics

### 🔧 Technical Features
- **🚀 Next.js 15** - Latest Next.js with App Router for optimal performance
- **📘 TypeScript** - Full type safety throughout the application
- **🌐 API Integration** - Complete OpenRouter API integration with models and providers
- **💾 Local Storage** - Secure API key storage in browser localStorage
- **🎯 Streaming Support** - Ready for real-time streaming responses

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- OpenRouter API key (get one at [openrouter.ai/keys](https://openrouter.ai/keys))

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd ai-chat-platform

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Configure your OpenRouter API key
# Edit .env.local and add your API key:
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application running.

## 🎯 Usage Guide

### 1. Set Up Your API Key
1. Click the settings icon (⚙️) in the top-right corner
2. Enter your OpenRouter API key in the settings panel
3. Your API key will be securely stored in the browser's local storage

### 2. Select a Model
- Use the model dropdown in the header to choose from available AI models
- View detailed model information in the sidebar including:
  - Model name and description
  - Provider information
  - Pricing details (prompt and completion costs)
  - Context length

### 3. Start Chatting
- Type your message in the input area
- Press Enter or click the Send button to chat
- View conversation history with timestamps
- Monitor session statistics in the sidebar

## 🛠️ API Integration

### OpenRouter API Endpoints

The application integrates with the following OpenRouter API endpoints:

- **Models**: `/api/openrouter/models` - Fetch all available models
- **Providers**: `/api/openrouter/providers` - Fetch all providers
- **Chat**: `/api/openrouter/chat` - Send chat messages (supports streaming)

### Key Features

- **Model Discovery**: Browse and filter through all available OpenRouter models
- **Provider Information**: View which providers host each model
- **Pricing Transparency**: See exact costs for prompts and completions
- **Context Management**: Understand model context limits
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── openrouter/          # OpenRouter API routes
│   │       ├── models/          # Model listing endpoint
│   │       ├── providers/       # Provider listing endpoint
│   │       └── chat/           # Chat completion endpoint
│   ├── page.tsx               # Main chat interface
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── components/
│   └── ui/                    # shadcn/ui components
├── hooks/                     # Custom React hooks
└── lib/
    ├── openrouter.ts          # OpenRouter API client
    ├── db.ts                  # Database utilities
    ├── socket.ts              # WebSocket utilities
    └── utils.ts               # General utilities
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
# OpenRouter API Configuration
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Next.js Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
```

### OpenRouter API Key

To get your OpenRouter API key:

1. Visit [openrouter.ai](https://openrouter.ai)
2. Create an account or sign in
3. Navigate to the API Keys section
4. Generate a new API key
5. Add it to your `.env.local` file or use the in-app settings

## 🎨 Available Components

This application uses the following shadcn/ui components:

- **Layout**: Card, Separator, Scroll Area
- **Forms**: Input, Textarea, Select
- **Feedback**: Badge, Loading States
- **Navigation**: Responsive header with model selection
- **Data Display**: Model information cards, statistics

## 🚀 Production Deployment

### Build the Application

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Environment Setup for Production

1. Set all required environment variables on your hosting platform
2. Ensure your OpenRouter API key has the necessary permissions
3. Configure your domain in the OpenRouter dashboard for proper referer headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **OpenRouter** - For providing access to multiple AI models
- **shadcn/ui** - For the beautiful component library
- **Next.js** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework

---

Built with ❤️ for the AI developer community. Powered by OpenRouter API 🚀
