# My Chatbot

This project is a simple chatbot application built with React and TypeScript. It allows users to interact with a chatbot through text and voice input.

## Features

- **Chat Interface**: A user-friendly interface for chatting with the bot.
- **Text Input**: Users can type their messages in the input bar.
- **Voice Input**: Users can speak their messages using the voice button.
- **Conversation History**: Displays the history of messages exchanged between the user and the chatbot.

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   ```

2. **Navigate to the project directory**:
   ```
   cd my-chatbot
   ```

3. **Install dependencies**:
   ```
   npm install
   ```

4. **Run the application**:
   ```
   npm start
   ```

The application will be available at `http://localhost:3000`.

## Project Structure

- `src/`: Contains the source code for the application.
  - `App.tsx`: Main component of the application.
  - `index.tsx`: Entry point of the React application.
  - `components/`: Contains reusable components.
    - `InputBar.tsx`: Component for user input.
    - `ChatWindow.tsx`: Component for displaying chat history.
    - `VoiceButton.tsx`: Component for voice input functionality.
  - `hooks/`: Contains custom hooks.
    - `useChat.ts`: Hook for managing chat state.
  - `styles/`: Contains CSS styles.
    - `inputBar.module.css`: Styles for the InputBar component.
  - `types/`: Contains TypeScript types and interfaces.
    - `index.ts`: Type definitions used in the application.
- `public/`: Contains static files.
  - `index.html`: Main HTML document.
- `tsconfig.json`: TypeScript configuration file.
- `package.json`: NPM configuration file.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.