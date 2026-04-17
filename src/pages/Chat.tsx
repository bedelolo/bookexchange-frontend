import React, { useEffect, useState, useRef } from 'react';
import { Send, Loader2, MessageSquare } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { io, Socket } from 'socket.io-client';

import { useLocation } from 'react-router-dom';

const Chat: React.FC = () => {
    const [chats, setChats] = useState<any[]>([]);
    const [selectedChat, setSelectedChat] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [chatLoading, setChatLoading] = useState(true);
    const [socket, setSocket] = useState<Socket | null>(null);
    const [socketConnected, setSocketConnected] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    // Fetch Chats
    useEffect(() => {
        fetchChats();
    }, []);

    // Select chat from state if available, after chats are loaded
    useEffect(() => {
        if (chats.length > 0 && location.state?.chatId && !selectedChat) {
            const targetChat = chats.find(c => c.id === location.state.chatId);
            if (targetChat) {
                setSelectedChat(targetChat);
            }
        }
    }, [chats, location.state]);

    // Fetch Messages when chat selected
    useEffect(() => {
        if (selectedChat) {
            fetchMessages(selectedChat.id);
            if (socket) {
                socket.emit("join chat", selectedChat.id);
            }
        }
    }, [selectedChat, socket]);

    // Setup Socket
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) return;
        const user = JSON.parse(storedUser);

        const newSocket = io("http://localhost:5000"); // Adjust if backend port changes
        setSocket(newSocket);

        newSocket.emit("setup", user);
        newSocket.on("connected", () => setSocketConnected(true));

        newSocket.on("message received", (newMessage) => {
            setMessages((prev) => {
                // Determine if we should append the message to current chat window
                // If it belongs to currently selected chat, add it to view
                if (window.location.pathname === '/chat' && newMessage.chatId) {
                    // Update the list of chats with the new message automatically
                    fetchChats();
                }
                
                // Need to use functional state to get freshest selectedChat but since it's a bit tricky with stale closures, 
                // we can just check if newMessage.chatId matches what we expect or we do it simply:
                return [...prev, newMessage];
            });
        });

        // Use custom event bus or just fetch chats periodically if socket is hard to wire for list updates
        // actually fetchChats() above handles it.

        return () => { 
            newSocket.disconnect();
        };
    }, []);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchChats = async () => {
        try {
            const { data } = await api.get('/chats');
            setChats(data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setChatLoading(false);
        }
    };

    const fetchMessages = async (chatId: string) => {
        try {
            const { data } = await api.get(`/chats/${chatId}/messages`);
            setMessages(data.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedChat) return;

        try {
            const { data } = await api.post(`/chats/${selectedChat.id}/messages`, {
                content: newMessage
            });
            setMessages(prev => [...prev, data.data]);
            setNewMessage('');
            
            // Emit to socket server
            socket?.emit("new message", data.data);

            // Update last message in chat list
            fetchChats();
        } catch (err) {
            console.error(err);
        }
    };

    // Helper to get other participant name
    const getOtherParticipant = (chat: any) => {
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        const other = chat.participants.find((p: any) => p.user.id !== currentUser.id);
        return other?.user || { firstName: 'Utilisateur', lastName: 'Inconnu' };
    };

    const isMe = (message: any) => {
        const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        return message.sender.id === currentUser.id;
    };

    return (
        <div className="bg-white rounded-[2rem] border border-primary-100 shadow-xl shadow-primary-900/5 h-[80vh] flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-1/3 border-r border-primary-100 flex flex-col bg-sand-50/50">
                <div className="p-6 border-b border-primary-100">
                    <h2 className="text-2xl font-serif font-bold text-primary-900 flex items-center space-x-2">
                        <MessageSquare className="h-6 w-6 text-terracotta-500" />
                        <span>Messages</span>
                    </h2>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {chatLoading ? (
                        <div className="flex justify-center p-8"><Loader2 className="animate-spin text-terracotta-500" /></div>
                    ) : chats.length > 0 ? (
                        chats.map((chat) => {
                            const other = getOtherParticipant(chat);
                            return (
                                <motion.div
                                    key={chat.id}
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => setSelectedChat(chat)}
                                    className={`p-4 rounded-2xl cursor-pointer transition-all ${selectedChat?.id === chat.id
                                        ? 'bg-primary-900 text-sand-50 shadow-md'
                                        : 'bg-white hover:bg-sand-100 text-primary-900'
                                        }`}
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${selectedChat?.id === chat.id ? 'bg-terracotta-500 text-white' : 'bg-primary-100 text-primary-700'
                                            }`}>
                                            {other.firstName[0]}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-bold truncate">{other.firstName} {other.lastName}</p>
                                            <p className={`text-sm truncate ${selectedChat?.id === chat.id ? 'text-primary-300' : 'text-primary-500'}`}>
                                                {chat.lastMessage || 'Nouvelle conversation'}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })
                    ) : (
                        <div className="text-center p-8 text-primary-500">
                            Aucune conversation.
                        </div>
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col bg-white">
                {selectedChat ? (
                    <>
                        {/* Header */}
                        <div className="p-6 border-b border-primary-100 flex items-center justify-between bg-white z-10">
                            <div className="flex items-center space-x-3">
                                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                                <h3 className="font-bold text-lg text-primary-900">
                                    {getOtherParticipant(selectedChat).firstName} {getOtherParticipant(selectedChat).lastName}
                                </h3>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-sand-50/30">
                            {messages.filter(msg => msg.chatId === selectedChat.id).map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${isMe(msg) ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm leading-relaxed ${isMe(msg)
                                        ? 'bg-primary-900 text-white rounded-br-none'
                                        : 'bg-white border border-primary-100 text-primary-900 rounded-bl-none'
                                        }`}>
                                        <p>{msg.content}</p>
                                        <p className={`text-[10px] mt-1 text-right ${isMe(msg) ? 'text-primary-300' : 'text-primary-400'}`}>
                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-primary-100 bg-white">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Écrivez votre message..."
                                    className="w-full bg-sand-50 border border-primary-100 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-terracotta-500 transition-all font-medium"
                                />
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="absolute right-2 p-2 bg-terracotta-500 text-white rounded-full hover:bg-terracotta-600 disabled:opacity-50 disabled:hover:bg-terracotta-500 transition-all shadow-md group"
                                >
                                    <Send className="h-5 w-5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-primary-400 p-8 space-y-4">
                        <MessageSquare className="h-16 w-16 opacity-20" />
                        <p className="font-serif text-xl opacity-60">Sélectionnez une conversation pour commencer à discuter.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Chat;
