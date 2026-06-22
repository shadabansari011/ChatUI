import React, { useEffect, useRef } from "react";
import "./ChatWindow.css";

function ChatWindow({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="ChatWindow">
      {messages.length === 0 ? (
        <div className="empty-state">
          <h1>What can I help with?</h1>
        </div>
      ) : (
        <div className="message-list">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={"message-row " + msg.role}
            >
              <div className="message-bubble">{msg.text}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}

export default ChatWindow;
