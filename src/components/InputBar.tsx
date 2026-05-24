import React, { useState } from 'react';
import styles from '../styles/inputBar.module.css';

const InputBar: React.FC<{ onSendMessage: (message: string) => void }> = ({ onSendMessage }) => {
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (inputValue.trim()) {
            onSendMessage(inputValue);
            setInputValue('');
        }
    };

    return (
        <form className={styles.inputBar} onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Type your message..."
                className={styles.inputField}
            />
            <button type="submit" className={styles.sendButton}>
                Send
            </button>
        </form>
    );
};

export default InputBar;