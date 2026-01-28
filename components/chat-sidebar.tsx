"use client"

import { cn } from "@/lib/utils"

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread?: number
  isActive?: boolean
}

interface ChatSidebarProps {
  isOpen: boolean
  onClose: () => void
  chats: Chat[]
  activeChat: string
  onSelectChat: (id: string) => void
  activeFilter: string
  onFilterChange: (filter: string) => void
}

export function ChatSidebar({
  isOpen,
  onClose,
  chats,
  activeChat,
  onSelectChat,
  activeFilter,
  onFilterChange,
}: ChatSidebarProps) {
  const filters = ["All chats", "Groups"]

  // console.log("Rendering ChatSidebar with chats:", chats);

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 z-10 bg-black/50 lg:hidden" onClick={onClose} />}

      <aside
        className={cn(
          "absolute left-0 top-0 z-20 h-full w-[300px] shrink-0 flex-col border-r border-light-border bg-light-panel-bg transition-transform duration-300 ease-in-out dark:border-dark-border dark:bg-dark-panel-bg lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col p-4">
          {/* Create Group Button */}
          <div className="mb-4">
            <button className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-chat-accent text-white hover:bg-chat-accent/90">
              <span className="material-symbols-outlined text-xl">group_add</span>
              <span className="truncate text-sm font-bold">Create Group</span>
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-1 text-sm">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => onFilterChange(filter)}
                className={cn(
                  "whitespace-nowrap rounded-full px-2.5 py-1 font-medium text-xs",
                  activeFilter === filter
                    ? "bg-chat-accent/10 font-semibold text-chat-accent dark:bg-chat-accent/20"
                    : "text-light-text-secondary hover:bg-black/5 dark:text-dark-text-secondary dark:hover:bg-white/5",
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Chat List - Added custom-scrollbar class */}
          <div className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
            {
              chats?.length === 0 ? (
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary text-center mt-10">No chats available</p>
              ) : (
                chats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => {
                      onSelectChat(chat.id)
                      onClose()
                    }}
                    className={cn(
                      "group relative flex cursor-pointer items-center gap-3 rounded-lg p-3",
                      activeChat === chat.id
                        ? "bg-chat-accent/10"
                        : "hover:bg-light-border/40 dark:hover:bg-dark-border/40",
                    )}
                  >
                    <div
                      className="aspect-square size-10 shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url("${chat.avatar}")` }}
                    />
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium leading-normal text-light-text-primary dark:text-dark-text-primary">
                          {chat.name}
                        </p>
                        {chat.unread ? (
                          <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-chat-accent text-xs font-bold text-white">
                            {chat.unread}
                          </div>
                        ) : (
                          <p className="shrink-0 text-xs font-normal leading-normal text-light-text-secondary dark:text-dark-text-secondary">
                            {chat.time}
                          </p>
                        )}
                      </div>
                      <p className="truncate text-xs font-normal leading-normal text-light-text-secondary dark:text-dark-text-secondary">
                        {chat.lastMessage}
                      </p>
                    </div>
                    <button className="absolute right-2 top-2 rounded-full p-1 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10">
                      <span className="material-symbols-outlined text-lg! text-light-text-secondary dark:text-dark-text-secondary">
                        more_horiz
                      </span>
                    </button>
                  </div>
                ))
              )
            }
          </div>
        </div>
      </aside>
    </>
  )
}
