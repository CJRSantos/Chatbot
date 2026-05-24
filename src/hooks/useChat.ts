import { useState, useEffect } from 'react';

const useChat = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (message) => {
        setMessages((prevMessages) => [...prevMessages, { text: message, sender: 'user' }]);
        setLoading(true);

        // Simulate a response from the chatbot
        const response = await fetchChatbotResponse(message);
        setMessages((prevMessages) => [...prevMessages, { text: response, sender: 'bot' }]);
        setLoading(false);
    };

    const fetchChatbotResponse = async (message) => {
        // Here you would typically make an API call to your chatbot service
        // For demonstration, we will return a static response
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`Echo: ${message}`);
            }, 1000);
        });
    };

    return { messages, loading, sendMessage };
};

export default useChat;