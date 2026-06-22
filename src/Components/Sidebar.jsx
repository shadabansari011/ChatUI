import React from "react";
import "./Sidebar.css";

function Sidebar({ chats, activeChatId, onSelectChat, onNewChat }) {
  return (
    <aside className="Sidebar">
      <button className="new-chat-btn" onClick={onNewChat}>
        <span className="plus-icon">+</span> New chat
      </button>

      <div className="history-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={
              "history-item" + (chat.id === activeChatId ? " active" : "")
            }
            onClick={() => onSelectChat(chat.id)}
          >
            {chat.title}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="user-chip">
          <div className="avatar">S</div>
          <span>Shadab</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
