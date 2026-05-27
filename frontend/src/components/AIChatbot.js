'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi there! I am Horizon AI, your school virtual assistant. How can I help you today?',
      time: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestionChips = [
    'Homework details',
    'Timetable schedule',
    'School reopens',
    'Contact phone number',
  ];

  // Auto scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text: text, time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking response
    setTimeout(() => {
      let botResponse = '';
      const query = text.toLowerCase();

      if (query.includes('homework') || query.includes('assignments')) {
        botResponse = 'You have 2 pending homework assignments: \n1. Mathematics: Exercise 5.2 - Fractions (Due June 1st)\n2. Science: Photosynthesis Diagram (Due May 29th).';
      } else if (query.includes('timetable') || query.includes('schedule') || query.includes('periods')) {
        botResponse = 'Today\'s period schedule:\n1. 9:00 AM - Mathematics\n2. 10:00 AM - English\n3. 11:00 AM - Science\n4. 12:00 PM - History\n5. 1:30 PM - Sports & Activity.';
      } else if (query.includes('reopen') || query.includes('holiday') || query.includes('vacation')) {
        botResponse = 'School closes for summer vacations on June 1st and will reopen on July 1st, 2026. Regular standard timings will apply.';
      } else if (query.includes('contact') || query.includes('phone') || query.includes('support')) {
        botResponse = 'You can reach Horizon Academy at +91 120 4567890 or mail us at info@horizonacademy.edu. Office hours: 8:00 AM to 3:00 PM.';
      } else if (query.includes('fee') || query.includes('payment') || query.includes('due')) {
        botResponse = 'Your Term 1 fees of ₹15,000 are fully paid. The next term fee due date is June 15, 2026.';
      } else {
        botResponse = 'I can help check grades, pending assignments, or standard schedules. Try asking: "Show my timetable" or "What is today\'s homework?"';
      }

      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: botResponse, time: new Date() },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded chat window */}
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-[360px] flex-col rounded-2xl bg-card-bg border border-border-color shadow-2xl overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-primary to-secondary px-4 py-3.5 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Horizon AI Assistant</h4>
                <p className="text-xs text-white/80">Online & Ready</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 hover:bg-white/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/40">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`rounded-2xl px-3.5 py-2 text-sm max-w-[80%] whitespace-pre-line shadow-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-card-bg border border-border-color text-slate-800 dark:text-slate-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-2.5 justify-start">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl bg-card-bg border border-border-color px-4 py-3 text-slate-400 rounded-tl-none">
                  <span className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-text animate-bounce"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-text animate-bounce [animation-delay:0.2s]"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-text animate-bounce [animation-delay:0.4s]"></span>
                  </span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggestion Chips */}
          <div className="px-4 py-2 border-t border-border-color flex gap-2 overflow-x-auto bg-slate-50 dark:bg-slate-900/40 scrollbar-none">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="shrink-0 text-xs px-2.5 py-1.5 bg-card-bg border border-border-color rounded-full text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all duration-200 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-border-color flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about homework, timetable..."
              className="flex-1 rounded-xl border border-border-color bg-slate-50 dark:bg-slate-900 px-4 py-2 text-sm focus:outline-none focus:border-primary"
            />
            <button
              onClick={() => handleSendMessage()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-md hover:bg-accent transition-colors"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-secondary text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        aria-label="Ask School Bot"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
}
