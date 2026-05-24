import React from 'react';
import ChatWindow from './components/ChatWindow';
import InputBar from './components/InputBar';
import './styles/inputBar.module.css';

const App: React.FC = () => {
    return (
        <div className="chatbot-container">
            <ChatWindow />
            <InputBar />
        </div>
    );
};

export default App;