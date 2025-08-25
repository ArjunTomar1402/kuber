# Kuber.AI – AI-Powered Digital Gold & Finance Assistant

<div align="center">

![Kuber.AI Logo](https://www.simplifymoney.in/images/SM_Logo_White_Gold.png)

*An intelligent personal finance assistant with integrated digital gold investment capabilities*

[![Next.js](https://img.shields.io/badge/Next.js-13-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## 🌟 Overview

Kuber.AI is an intelligent personal finance assistant that combines AI-powered financial guidance with seamless digital gold investment capabilities. Users can engage in natural conversations about finance, track their budgets, and make informed investment decisions with AI-triggered purchase recommendations.

## ✨ Features

- 🤖 **AI-Powered Finance Assistant** - Get personalized financial advice and investment guidance
- 💰 **Digital Gold Investment** - Buy digital gold directly through intelligent chat interactions
- 📊 **Personal Finance Tracking** - Monitor budgets, expenses, and financial goals
- 🎯 **Smart Purchase Detection** - AI automatically detects investment intent and provides purchase options
- 📱 **Responsive Design** - Clean, modern interface optimized for all devices
- 🔄 **Real-time Interactions** - Instant responses and seamless user experience

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 13+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Custom shadcn/ui components
- **State Management:** React Hooks

### Backend
- **Framework:** FastAPI
- **Language:** Python 3.11+
- **Server:** Uvicorn (ASGI)
- **API:** RESTful endpoints with CORS support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.11+
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kuber-backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   
   # Linux/Mac
   source venv/bin/activate
   
   # Windows
   venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install fastapi uvicorn pydantic
   ```

4. **Start the server**
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   Backend will be available at `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd kuber-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   Frontend will be available at `http://localhost:3000`

## 📖 Usage

1. **Access the Application**
   - Open your browser and navigate to `http://localhost:3000`

2. **Interact with Kuber.AI**
   - Ask questions about finance, investing, or digital gold
   - Use suggested prompts for common queries
   - Engage in natural conversation about your financial goals

3. **Digital Gold Investment**
   - When discussing gold investment, the AI will detect purchase intent
   - A "Buy Gold" button will appear automatically
   - Click to complete your digital gold purchase

> **Note:** Currently using hardcoded `user_id: 1`. Authentication system will be implemented in future updates.

## 🔌 API Reference

### Chat Endpoint

**POST** `/ask_gold`

Ask questions and get AI-powered responses about finance and gold investment.

```json
// Request
{
  "user_id": 1,
  "question": "What is the current price of gold per gram?"
}

// Response
{
  "reply": "The current gold price is ₹5,000 per gram. Gold has shown steady growth this quarter..."
}
```

### Purchase Endpoint

**POST** `/purchase_gold`

Execute digital gold purchases through the platform.

```json
// Request
{
  "user_id": 1,
  "amount": 1000
}

// Success Response
{
  "status": "success",
  "message": "Successfully purchased ₹1,000 worth of digital gold."
}

// Error Response
{
  "status": "error",
  "message": "Purchase failed. Please try again."
}
```

## 🏗️ Project Structure

```
kuber-ai/
├── kuber-frontend/          # Next.js frontend application
│   ├── app/                 # App router pages
│   ├── components/          # Reusable UI components
│   │   └── ui/             # shadcn/ui components
│   ├── lib/                # Utility functions
│   └── styles/             # Global styles
├── kuber-backend/          # FastAPI backend application
│   ├── main.py             # FastAPI application entry point
│   ├── models/             # Pydantic models
│   └── routes/             # API route handlers
└── README.md
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices for frontend code
- Use Python type hints for backend code
- Maintain consistent code formatting
- Write descriptive commit messages
- Add tests for new features

## 🔮 Roadmap

- [ ] Real-time gold price integration
- [ ] Advanced AI financial planning
- [ ] Multi-currency support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email arjuntomar.work@gmail.com.

---

<div align="center">

**Built with ❤️ by Arjun**

[Website](https://arjun-folio.netlify.app/) 

</div>
