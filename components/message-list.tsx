"use client"

interface Message {
  id: string
  content: string
  time: string
  isOwn: boolean
  avatar?: string
  isRead?: boolean
}

interface MessageListProps {
  messages: Message[]
  senderAvatar: string
  isTyping: boolean
}

export function MessageList({ messages, senderAvatar, isTyping }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="flex flex-col gap-6">
        {/* Date Divider */}
        <div className="relative flex justify-center">
          <span className="rounded-full bg-light-panel-bg px-3 py-1 text-xs font-medium text-light-text-secondary dark:bg-dark-panel-bg dark:text-dark-text-secondary">
            Today
          </span>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`group relative flex items-start gap-3 ${message.isOwn ? "flex-row-reverse" : ""}`}
          >
            {!message.isOwn && (
              <div
                className="h-10 w-10 shrink-0 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${senderAvatar}')` }}
              />
            )}
            <div
              className={`flex max-w-[85%] sm:max-w-md flex-col gap-2 ${message.isOwn ? "items-end" : "items-start"}`}
            >
              <div
                className={`rounded-xl p-3 ${
                  message.isOwn
                    ? "rounded-tr-none bg-chat-accent text-white"
                    : "rounded-tl-none bg-light-panel-bg text-light-text-primary dark:bg-dark-panel-bg dark:text-dark-text-primary"
                }`}
              >
                <p>{message.content}</p>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{message.time}</span>
                {message.isOwn && message.isRead && (
                  <span className="material-symbols-outlined !text-[16px] text-chat-accent">done_all</span>
                )}
              </div>
            </div>
            {/* Message Actions */}
            <div
              className={`absolute top-1/2 flex -translate-y-1/2 rounded-full border border-light-border bg-light-bg opacity-0 transition-opacity group-hover:opacity-100 dark:border-dark-border dark:bg-dark-panel-bg ${
                message.isOwn ? "-left-2" : "-right-2"
              }`}
            >
              <button className="p-1.5 hover:text-chat-accent dark:hover:text-chat-accent">
                <span className="material-symbols-outlined !text-lg">add_reaction</span>
              </button>
              <button className="p-1.5 hover:text-chat-accent dark:hover:text-chat-accent">
                <span className="material-symbols-outlined !text-lg">reply</span>
              </button>
              {message.isOwn ? (
                <button className="p-1.5 hover:text-red-500">
                  <span className="material-symbols-outlined !text-lg">delete</span>
                </button>
              ) : (
                <button className="p-1.5 hover:text-chat-accent dark:hover:text-chat-accent">
                  <span className="material-symbols-outlined !text-lg">forward</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 shrink-0 rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url('${senderAvatar}')` }}
            />
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-bounce rounded-full bg-light-text-secondary [animation-delay:-0.3s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-light-text-secondary [animation-delay:-0.15s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-light-text-secondary" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
