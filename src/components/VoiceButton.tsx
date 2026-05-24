import React from 'react';

const VoiceButton: React.FC = () => {
    const handleVoiceInput = () => {
        // Implement voice input functionality here
    };

    return (
        <button onClick={handleVoiceInput} aria-label="Voice input">
            🎤
        </button>
    );
};

export default VoiceButton;