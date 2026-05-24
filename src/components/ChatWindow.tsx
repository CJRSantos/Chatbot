import React from 'react';

const ChatWindow: React.FC = () => {
    return (
        <div className="chat-window">
            <h2>Chat History</h2>
            <div className="messages">
                {/* Messages will be displayed here */}
            </div>
        </div>
    );
};

export default ChatWindow;