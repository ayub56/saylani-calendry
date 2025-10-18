import React, { useState, useRef, useEffect } from 'react';
import { Message, ChatState, Student } from '../types';
import { getGeminiResponse } from '../services/geminiService';
import StudentIdCard from './StudentIdCard';
import { SendIcon, BotIcon, CloseIcon, ChatIcon } from './Icons';
import { COURSES } from '../constants';

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [chatState, setChatState] = useState<ChatState>(ChatState.GREETING);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [studentData, setStudentData] = useState<Partial<Student>>({});
    const [isEditing, setIsEditing] = useState(false);

    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            initializeChat();
        }
    }, [isOpen]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const initializeChat = () => {
        setMessages([{
            id: 1,
            text: "Welcome to the Saylani Welfare Trust assistant! How can I help you today?",
            sender: 'bot',
            options: ['Roti Bank', 'IT Training Program']
        }]);
        setChatState(ChatState.MAIN_MENU);
        setStudentData({});
        setIsEditing(false);
    };

    const addMessage = (text: React.ReactNode, sender: 'user' | 'bot', options?: string[]) => {
        setMessages(prev => [...prev, { id: Date.now(), text, sender, options }]);
    };

    const handleUserMessage = async (text: string) => {
        if (!text.trim()) return;
        addMessage(text, 'user');
        setUserInput('');
        setIsLoading(true);
        await processBotResponse(text);
        setIsLoading(false);
    };

    const handleOptionClick = async (option: string) => {
        addMessage(option, 'user');
        setIsLoading(true);
        await processBotResponse(option);
        setIsLoading(false);
    };
    
    const generateConfirmationMessage = (data: Partial<Student>, isUpdate: boolean = false) => {
        const prefix = isUpdate ? 'Details updated! Please confirm again:\n' : 'Perfect! Please confirm your details:\n';
        return `${prefix}Name: ${data.name}\nContact: ${data.contact}\nCourse: ${data.course}`;
    };
    
    const processBotResponse = async (userText: string) => {
        let botResponse = '';
        let newOptions: string[] = [];
        let nextState = chatState;
        
        switch (chatState) {
            case ChatState.MAIN_MENU:
                if (userText.toLowerCase().includes('roti bank')) {
                    botResponse = "Great! What would you like to know about the Roti Bank?";
                    newOptions = ['What is Roti Bank?', 'How can I donate?', 'Locations & Timings'];
                    nextState = ChatState.ROTI_BANK_MENU;
                } else if (userText.toLowerCase().includes('it training')) {
                    botResponse = "Excellent choice! What would you like to do regarding our Mass IT Training Program?";
                    newOptions = ['View Available Courses', 'Register for a Course', 'FAQs about IT Training'];
                    nextState = ChatState.IT_TRAINING_MENU;
                } else {
                     botResponse = await getGeminiResponse(`The user asked: "${userText}". Provide a helpful response related to Saylani Welfare Trust. Offer these options again at the end.`);
                     newOptions = ['Roti Bank', 'IT Training Program'];
                }
                break;

            case ChatState.ROTI_BANK_MENU:
                const rotiBankPrompt = `As a Saylani Roti Bank assistant, answer the user's question: "${userText}". Keep the answer concise and helpful.`;
                botResponse = await getGeminiResponse(rotiBankPrompt);
                newOptions = ['Roti Bank', 'IT Training Program', 'Ask another Roti Bank question'];
                nextState = ChatState.MAIN_MENU; 
                if (userText.toLowerCase().includes('ask another')) nextState = ChatState.ROTI_BANK_MENU;
                break;
            
            case ChatState.IT_TRAINING_MENU:
                if (userText.toLowerCase().includes('register')) {
                    botResponse = "Let's get you registered. First, what is your full name?";
                    nextState = ChatState.IT_REG_NAME;
                } else {
                    const itPrompt = `As a Saylani Mass IT Training assistant, answer the user's question: "${userText}". If they ask about courses, list these: ${COURSES.map(c => c.title).join(', ')}.`;
                    botResponse = await getGeminiResponse(itPrompt);
                    newOptions = ['Register for a Course', 'Main Menu'];
                    if (userText.toLowerCase().includes('main menu')) {
                        botResponse = "How can I help you?";
                        newOptions = ['Roti Bank', 'IT Training Program'];
                        nextState = ChatState.MAIN_MENU;
                    } else {
                        nextState = ChatState.IT_TRAINING_MENU;
                    }
                }
                break;

            case ChatState.IT_REG_NAME:
                setStudentData(prev => ({ ...prev, name: userText }));
                 if (isEditing) {
                    setIsEditing(false);
                    botResponse = generateConfirmationMessage({ ...studentData, name: userText }, true);
                    newOptions = ['Confirm Registration', 'Edit Details', 'Cancel Registration'];
                    nextState = ChatState.IT_REG_CONFIRM;
                } else {
                    botResponse = `Thanks, ${userText}. Now, what is your contact number? (e.g., +92 3XX XXXXXXX)`;
                    nextState = ChatState.IT_REG_CONTACT;
                }
                break;

            case ChatState.IT_REG_CONTACT:
                const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
                if (!phoneRegex.test(userText)) {
                    botResponse = "That doesn't look like a valid phone number. Please try again (e.g., +92 300 1234567).";
                    nextState = ChatState.IT_REG_CONTACT;
                    break;
                }
                setStudentData(prev => ({ ...prev, contact: userText }));
                if (isEditing) {
                    setIsEditing(false);
                    botResponse = generateConfirmationMessage({ ...studentData, contact: userText }, true);
                    newOptions = ['Confirm Registration', 'Edit Details', 'Cancel Registration'];
                    nextState = ChatState.IT_REG_CONFIRM;
                } else {
                    botResponse = "Great. Which course are you interested in?";
                    newOptions = COURSES.map(c => c.title);
                    nextState = ChatState.IT_REG_COURSE;
                }
                break;

            case ChatState.IT_REG_COURSE:
                 const selectedCourse = COURSES.find(c => c.title.toLowerCase() === userText.toLowerCase());
                 if (!selectedCourse) {
                     botResponse = "Sorry, that's not a valid course. Please select one of the available options.";
                     newOptions = COURSES.map(c => c.title);
                     nextState = ChatState.IT_REG_COURSE;
                     break;
                 }
                 setStudentData(prev => ({ ...prev, course: userText }));
                 botResponse = generateConfirmationMessage({ ...studentData, course: userText }, isEditing);
                 newOptions = ['Confirm Registration', 'Edit Details', 'Cancel Registration'];
                 nextState = ChatState.IT_REG_CONFIRM;
                 if (isEditing) setIsEditing(false);
                 break;

            case ChatState.IT_REG_CONFIRM:
                if (userText.toLowerCase().includes('confirm')) {
                    botResponse = "You are successfully registered! Here is your digital student ID card. We will contact you soon with further details.";
                    addMessage(botResponse, 'bot');
                    addMessage(<StudentIdCard student={{...studentData} as Student} />, 'bot');
                    
                    setTimeout(() => {
                        addMessage("Is there anything else I can help you with?", 'bot', ['Roti Bank', 'IT Training Program']);
                        setChatState(ChatState.MAIN_MENU);
                    }, 1000);
                    return; 
                } else if (userText.toLowerCase().includes('edit')) {
                    botResponse = "What would you like to edit?";
                    newOptions = ['Name', 'Contact', 'Course'];
                    nextState = ChatState.IT_REG_EDIT_CHOICE;
                } else {
                    addMessage("Registration cancelled.", 'bot');
                    setTimeout(initializeChat, 500);
                    return;
                }
                break;
            
            case ChatState.IT_REG_EDIT_CHOICE:
                setIsEditing(true);
                if (userText.toLowerCase().includes('name')) {
                    botResponse = "Okay, what is your correct full name?";
                    nextState = ChatState.IT_REG_NAME;
                } else if (userText.toLowerCase().includes('contact')) {
                    botResponse = "No problem. What is the correct contact number?";
                    nextState = ChatState.IT_REG_CONTACT;
                } else if (userText.toLowerCase().includes('course')) {
                    botResponse = "Sure. Which course would you like to register for instead?";
                    newOptions = COURSES.map(c => c.title);
                    nextState = ChatState.IT_REG_COURSE;
                } else {
                    botResponse = "Sorry, I didn't understand. What would you like to edit?";
                    newOptions = ['Name', 'Contact', 'Course'];
                    nextState = ChatState.IT_REG_EDIT_CHOICE;
                    setIsEditing(false);
                }
                break;
        }

        setChatState(nextState);
        addMessage(botResponse, 'bot', newOptions);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-5 right-5 bg-green-600 text-white rounded-full p-4 shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-transform transform hover:scale-110"
                aria-label="Toggle Chat"
            >
                {isOpen ? <CloseIcon className="w-8 h-8"/> : <ChatIcon className="w-8 h-8"/>}
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-5 w-full max-w-md h-[70vh] max-h-[600px] bg-white rounded-xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out origin-bottom-right">
                    <header className="bg-green-600 text-white p-4 rounded-t-xl flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <BotIcon className="w-8 h-8"/>
                            <h3 className="text-lg font-semibold">Saylani Assistant</h3>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-green-200">
                             <CloseIcon className="w-6 h-6"/>
                        </button>
                    </header>
                    
                    <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto bg-gray-100">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
                                <div className={`max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none shadow'}`}>
                                    {typeof msg.text === 'string' ? msg.text.split('\n').map((line, i) => <p key={i}>{line}</p>) : msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                             <div className="flex justify-start mb-4">
                                <div className="max-w-xs lg:max-w-md p-3 rounded-2xl bg-white text-gray-800 rounded-bl-none shadow">
                                    <div className="flex items-center space-x-2">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-150"></span>
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-300"></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        {messages[messages.length - 1]?.options && !isLoading && (
                            <div className="flex flex-wrap gap-2 mt-2 justify-start">
                                {messages[messages.length - 1].options?.map(option => (
                                    <button
                                        key={option}
                                        onClick={() => handleOptionClick(option)}
                                        className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm hover:bg-green-200 transition duration-200"
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    
                    <div className="p-4 border-t bg-white rounded-b-xl">
                        <form onSubmit={(e) => { e.preventDefault(); handleUserMessage(userInput); }} className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                                disabled={isLoading}
                            />
                            <button type="submit" className="bg-green-600 text-white rounded-full p-3 hover:bg-green-700 disabled:bg-gray-400 transition duration-300" disabled={isLoading}>
                                <SendIcon className="w-6 h-6"/>
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Chatbot;