"use client"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { ChatSidebar } from "@/components/chat-sidebar"
import { ChatHeader } from "@/components/chat-header"
import { MessageList } from "@/components/message-list"
import { MessageInput } from "@/components/message-input"
import { ProfileSidebar } from "@/components/profile-sidebar"
import { useChatContext } from "@/contexts/chat-context"

export default function ChatPage() {
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState("All chats")
  
  const { 
    activeChat, 
    setActiveChat, 
    chats, 
    chatMessages, 
    addMessage, 
    activeUser,
    setActiveUser 
  } = useChatContext();

  const currentMessages = activeChat ? chatMessages[activeChat] || [] : [];

  const handleSendMessage = (content: string) => {
    if (!activeChat) return;
    
    const newMessage = {
      id: String(Date.now()),
      content,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isOwn: true,
      isRead: false,
    }
    addMessage(activeChat, newMessage);
  }

  const handleSelectChat = (chatId: string) => {
    setActiveChat(chatId);
    const selectedChat = chats.find(chat => chat.id === chatId);
    if (selectedChat) {
      setActiveUser({
        id: selectedChat.userId,
        name: selectedChat.name,
        email: "",
        image: selectedChat.avatar,
      });
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-light-bg text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
      {/* App Header */}
      <AppHeader onToggleLeftSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)} />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Chat List */}
        <ChatSidebar
          isOpen={leftSidebarOpen}
          onClose={() => setLeftSidebarOpen(false)}
          chats={chats}
          activeChat={activeChat || ""}
          onSelectChat={handleSelectChat}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Main Chat Area */}
        <main className="relative flex w-full flex-1 flex-col bg-light-bg dark:bg-dark-bg">
          {activeChat && activeUser ? (
            <>
              {/* Chat Header */}
              <ChatHeader
                name={activeUser.name}
                avatar={activeUser.image || ""}
                status="Online"
                onToggleLeftSidebar={() => setLeftSidebarOpen(!leftSidebarOpen)}
                onToggleRightSidebar={() => setRightSidebarOpen(!rightSidebarOpen)}
              />

              {/* Messages */}
              <MessageList
                messages={currentMessages}
                senderAvatar={activeUser.image || ""}
                isTyping={false}
              />

              {/* Scroll to bottom button */}
              <button className="absolute bottom-24 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-light-panel-bg shadow-md hover:bg-light-border dark:bg-dark-panel-bg dark:hover:bg-dark-border">
                <span className="material-symbols-outlined">arrow_downward</span>
              </button>

              {/* Message Input */}
              <MessageInput onSend={handleSendMessage} />
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-6xl text-light-text-secondary dark:text-dark-text-secondary mb-4">
                  chat_bubble
                </span>
                <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary mb-2">
                  No chat selected
                </h2>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  Search for a user or select a chat to start messaging
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Right Sidebar - Profile */}
        {activeUser && (
          <ProfileSidebar 
            isOpen={rightSidebarOpen} 
            onClose={() => setRightSidebarOpen(false)} 
            user={{
              name: activeUser.name,
              role: "",
              avatar: activeUser.image || "",
              bio: activeUser.bio || "",
              email: activeUser.email,
              phone: ""
            }} 
          />
        )}
      </div>
    </div>
  )
}
