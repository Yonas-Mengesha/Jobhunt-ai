'use client';
import {useState, useEffect, useRef, use} from 'react';
import axios from 'axios';

export default function ChatBot() {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi there! I\'m here to help you with any questions about JobHunt AI. Ask me anything!' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async () => {
        const question = text || input.trim();
        if (!question || loading) return;  
        setInput('');
        setLoading(true);

        const newMessages = [...messages, { role: 'user', content: question }];
        setMessages(newMessages);

        try {
            const response = await axios.post('/api/chat', { questionFromUser: newMessages });
            setMessages(prev => [...prev, { role: 'assistant', content: response.data.reply }]);
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again later.' }]);
        } finally {            
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const suggestions = [
        'What does this do?',
        'How can I use this?',
        'How much does it cost?',
        'Can I cancel anytime?',
        'Which job boards does it search?', 
    ];

    return (
        <>
        {/* Chat window */}
        {open && (
            <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden"
            style={{ height: '420px' }}>

            {/* Header */}
            <div className="bg-indigo-600 px-4 py-3 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">AI</span>
                </div>
                <div>
                    <p className="text-white text-sm font-medium">JobHunt AI</p>
                    <p className="text-indigo-200 text-xs">Always online</p>
                </div>
                </div>
                <button
                    onClick={() => setOpen(false)}
                    className="text-white/70 hover:text-white transition-colors text-lg leading-none"
                >
                ×
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed
                    ${msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-sm'
                        : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                    }`}>
                    {msg.content}
                    </div>
                </div>
                ))}

                {loading && (
                <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-2.5 flex gap-1">
                    {[0,1,2].map(i => (
                        <div key={i}
                        className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                        />
                    ))}
                    </div>
                </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Suggestions — show only at start */}
            {messages.length === 1 && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
                {suggestions.map((s, i) => (
                    <button key={i} onClick={() => send(s)}
                    className="text-xs px-2.5 py-1 rounded-full border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-colors bg-white">
                    {s}
                    </button>
                ))}
                </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-gray-100 flex gap-2 flex-shrink-0">
                <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything..."
                disabled={loading}
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                />
                <button onClick={() => send()} disabled={loading}
                    className="w-9 h-9 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M13 7L1 1l3 6-3 6 12-6z" fill="white"/>
                    </svg>
                </button>
            </div>
            </div>
        )}

        {/* Floating button */}
        <button
            onClick={() => setOpen(!open)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-lg flex items-center justify-center z-50 transition-all duration-200 hover:scale-105"
            aria-label="Open chat"
        >
            {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15 5L5 15M5 5l10 10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M19 3H3C2.45 3 2 3.45 2 4v11c0 .55.45 1 1 1h3v3l4-3h9c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1z"
                stroke="white" strokeWidth="1.8" fill="none"/>
            </svg>
            )}
        </button>
        </>
    );

}