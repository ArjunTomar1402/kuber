"use client"

import React, { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const Send = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m22 2-7 20-4-9-9-4 20-7z" />
  </svg>
)

const Bot = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8V4l3 3h5a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2l-3 3-3-3H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5z"
    />
    <circle cx="9" cy="12" r="1" />
    <circle cx="15" cy="12" r="1" />
  </svg>
)

const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m22 7-8.5 8.5L9 11l-7 7" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m16 7 6 0 0 6" />
  </svg>
)

const PiggyBank = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 8a5 5 0 0 0-5-5v0a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V8z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
  </svg>
)

const CreditCard = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
)

const Target = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)

interface Message {
  id: string
  content: string
  sender: "user" | "assistant"
  timestamp: Date
}

const suggestedQuestions = [
  { icon: PiggyBank, text: "How should I start investing with ₹10,000?" },
  { icon: TrendingUp, text: "What's the best way to track my expenses?" },
  { icon: CreditCard, text: "Should I pay off debt or invest first?" },
  { icon: Target, text: "Help me create a budget for my goals" },
]

export default function KuberAIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm Kuber.AI, your personal finance companion. I'm here to help you make smarter financial decisions without any judgment or sales talk. What would you like to know about your money today?",
      sender: "assistant",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    try {
      const res = await fetch("http://localhost:8000/ask_gold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1, // replace with logged-in user ID
          question: content,
        }),
      })

      if (!res.ok) throw new Error("API error")

      const data = await res.json()
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.reply || data.answer || "Sorry, I didn’t get that.",
        sender: "assistant",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: "Error connecting to the server. Please try again later.",
        sender: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTyping(false)
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    handleSendMessage(question)
  }

  // --- Helper to detect buy intent ---
  const isBuyGoldIntent = (text: string) => /buy gold|purchase gold|digital gold/i.test(text)

  // --- Function to purchase gold ---
  const handlePurchaseGold = async (amount: number) => {
    try {
      const res = await fetch("http://localhost:8000/purchase_gold", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: 1, // replace with logged-in user ID
          amount: amount,
        }),
      })

      if (!res.ok) throw new Error("API error")

      const data = await res.json()
      const confirmationMessage: Message = {
        id: (Date.now() + 3).toString(),
        content: `✅ Purchase successful! You bought ₹${amount} worth of gold.`,
        sender: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, confirmationMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 4).toString(),
        content: "❌ Failed to purchase gold. Please check the amount and try again.",
        sender: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Bot className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Kuber.AI</h1>
              <p className="text-sm text-muted-foreground">Your AI-powered finance companion</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "assistant" && (
                  <Avatar className="w-8 h-8 bg-primary">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}

                <div className="flex flex-col">
                  <Card
                    className={`max-w-[80%] p-4 ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground ml-12"
                        : "bg-card text-card-foreground"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p
                      className={`text-xs mt-2 opacity-70 ${
                        message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </Card>

                  {/* Buy Gold Button */}
                  {message.sender === "assistant" && isBuyGoldIntent(message.content) && (
                    <div className="mt-2">
                      <Button
                        onClick={() => handlePurchaseGold(1000)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white"
                      >
                        Buy ₹1000 Gold
                      </Button>
                    </div>
                  )}
                </div>

                {message.sender === "user" && (
                  <Avatar className="w-8 h-8 bg-secondary">
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-8 h-8 bg-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <Card className="bg-card text-card-foreground p-4">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </Card>
              </div>
            )}

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">Try asking about:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {suggestedQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-4 text-left justify-start hover:bg-accent hover:text-accent-foreground transition-colors bg-transparent"
                      onClick={() => handleSuggestedQuestion(question.text)}
                    >
                      {React.createElement(question.icon, { className: "w-5 h-5 mr-3 text-primary" })}
                      <span className="text-sm">{question.text}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex gap-3">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything about your finances..."
              className="flex-1 bg-input border-border focus:ring-2 focus:ring-ring"
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage(inputValue)
                }
              }}
              disabled={isTyping}
            />
            <Button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Kuber.AI provides educational information only. Always consult with financial professionals for personalized
            advice.
          </p>
        </div>
      </div>
    </div>
  )
}
