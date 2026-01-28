"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  image?: string
  bio?: string
  location?: string
  username?: string
  createdAt?: string
}

interface Message {
  id: string
  content: string
  time: string
  isOwn: boolean
  isRead?: boolean
}

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread?: number
  userId: string
}

interface ChatContextType {
  activeChat: string | null
  setActiveChat: (chatId: string | null) => void
  chats: Chat[]
  addNewChat: (user: User) => void
  chatMessages: Record<string, Message[]>
  addMessage: (chatId: string, message: Message) => void
  activeUser: User | null
  setActiveUser: (user: User | null) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [chats, setChats] = useState<Chat[]>([])
  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>({})
  const [activeUser, setActiveUser] = useState<User | null>(null)

  const addNewChat = (user: User) => {
    // Check if chat already exists with this user
    const existingChat = chats.find((chat) => chat.userId === user.id)

    if (existingChat) {
      // If chat exists, just activate it
      setActiveChat(existingChat.id)
      setActiveUser(user)
    } else {
      // Create a new chat
      const newChatId = `chat_${Date.now()}`
      const newChat: Chat = {
        id: newChatId,
        userId: user.id,
        name: user.name,
        avatar: user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`,
        lastMessage: "Start a conversation",
        time: "Now",
      }

      setChats((prev) => [newChat, ...prev])
      setChatMessages((prev) => ({ ...prev, [newChatId]: [] }))
      setActiveChat(newChatId)
      setActiveUser(user)
    }
  }

  const addMessage = (chatId: string, message: Message) => {
    setChatMessages((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), message],
    }))

    // Update last message in chat list
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              lastMessage: message.content,
              time: message.time,
            }
          : chat
      )
    )
  }

  return (
    <ChatContext.Provider
      value={{
        activeChat,
        setActiveChat,
        chats,
        addNewChat,
        chatMessages,
        addMessage,
        activeUser,
        setActiveUser,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChatContext() {
  const context = useContext(ChatContext)
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider")
  }
  return context
}
