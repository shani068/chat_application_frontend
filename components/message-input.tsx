"use client"

import { useState } from "react"

interface MessageInputProps {
  onSend: (message: string) => void
}

export function MessageInput({ onSend }: MessageInputProps) {
  const [message, setMessage] = useState("")

  const handleSubmit = () => {
    if (message.trim()) {
      onSend(message)
      setMessage("")
    }
  }

  return (
    <footer className="shrink-0 border-t border-light-border p-4 dark:border-dark-border">
      <div className="flex h-12 items-center gap-2 rounded-lg bg-light-panel-bg px-3 dark:bg-dark-panel-bg">
        
        <button className="text-light-text-secondary dark:text-dark-text-secondary">
          <span className="material-symbols-outlined">attach_file</span>
        </button>
        <input
          className="flex-1 bg-transparent text-light-text-primary placeholder:text-light-text-secondary focus:outline-none dark:text-dark-text-primary dark:placeholder:text-dark-text-secondary"
          placeholder="Type a message..."
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button
          onClick={handleSubmit}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-chat-accent text-white"
        >
          <span className="material-symbols-outlined !text-xl">send</span>
        </button>
      </div>
    </footer>
  )
}
