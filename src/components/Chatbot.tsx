'use client';

import { useState, useRef, useEffect } from 'react';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Hi! I'm your Skillinfy AI Assistant. Ask me anything about your orders, payment details, delivery, or product quality!", sender: 'ai' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text })
      });
      const data = await res.json();
      
      setMessages(prev => [...prev, { id: Date.now(), text: data.reply || "I didn't quite catch that.", sender: 'ai' }]);
    } catch {
      setMessages(prev => [...prev, { id: Date.now(), text: "I'm having trouble connecting right now.", sender: 'ai' }]);
    }
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="glass chatbot-btn"
      >
        {isOpen ? <FiX /> : <FiMessageSquare />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="glass"
          style={{
            position: 'fixed',
            bottom: '100px',
            right: '24px',
            width: '350px',
            height: '500px',
            borderRadius: '24px',
            zIndex: 9998,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
            background: 'var(--bg-primary)',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          {/* Header */}
          <div style={{ background: 'var(--grad-premium)', padding: '20px', color: 'white' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMessageSquare /> Skillinfy Support AI
            </h3>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {messages.map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth: '80%',
                  padding: '12px 16px',
                  borderRadius: msg.sender === 'user' ? '16px 16px 0 16px' : '16px 16px 16px 0',
                  background: msg.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-card)',
                  color: msg.sender === 'user' ? '#fff' : 'var(--text-primary)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  fontSize: '0.95rem'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{ padding: '12px 16px', borderRadius: '16px 16px 16px 0', background: 'var(--bg-card)', color: 'var(--text-secondary)', fontSize: '0.9rem'}}>
                  AI is typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{ padding: '16px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '8px', background: 'var(--bg-secondary)' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about orders, delivery..."
              className="input-base"
              style={{ flex: 1, borderRadius: '20px', padding: '10px 16px' }}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              style={{ 
                background: 'var(--accent-primary)', 
                color: 'white', 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                padding: 0
              }}
            >
              <FiSend />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
