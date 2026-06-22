import React, { useState } from "react";
import Sidebar from "./Components/Sidebar";
import ChatWindow from "./Components/ChatWindow";
import Message from "./Components/Message";
import "./App.css";

let chatIdCounter = 1;

function createChat() {
  return {
    id: chatIdCounter++,
    title: "New chat",
    messages: [],
  };
}

function App() {
  const [chats, setChats] = useState([createChat()]);
  const [activeChatId, setActiveChatId] = useState(chats[0].id);

  const activeChat = chats.find((c) => c.id === activeChatId);

  const handleNewChat = () => {
    const chat = createChat();
    setChats((prev) => [chat, ...prev]);
    setActiveChatId(chat.id);
  };

  const handleSelectChat = (id) => {
    setActiveChatId(id);
  };

  // Placeholder bot reply — swap this out for a real API call later.
  const fakeBotReply = (userText) => {
    return `Still Under building: "${userText}". (The backend and database is not connected yet.)`;
  };

  const handleSend = (text) => {
    const userMsg = { id: Date.now(), role: "user", text };
    const botMsg = {
      id: Date.now() + 1,
      role: "bot",
      text: fakeBotReply(text),
    };

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id !== activeChatId) return chat;
        const isFirstMessage = chat.messages.length === 0;
        return {
          ...chat,
          title: isFirstMessage ? text.slice(0, 30) : chat.title,
          messages: [...chat.messages, userMsg, botMsg],
        };
      })
    );
  };

  return (
    <div className="App-container">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
      />
      <main className="chat-area">
        <header className="chat-header">{activeChat.title}</header>
        <ChatWindow messages={activeChat.messages} />
        <Message onSend={handleSend} />
      </main>
    </div>
  );
}

export default App;
