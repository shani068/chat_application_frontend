"use client"

interface ChatHeaderProps {
  name: string
  avatar: string
  status: string
  onToggleLeftSidebar: () => void
  onToggleRightSidebar: () => void
}

export function ChatHeader({ name, avatar, status, onToggleLeftSidebar, onToggleRightSidebar }: ChatHeaderProps) {
  return (
    <header className="flex h-[73px] flex-shrink-0 items-center justify-between border-b border-light-border px-3 sm:px-6 dark:border-dark-border">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleLeftSidebar}
          className="flex-shrink-0 rounded-full p-2 hover:bg-light-panel-bg dark:hover:bg-dark-panel-bg hidden"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="relative flex-shrink-0">
          <div
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-cover bg-center"
            style={{ backgroundImage: `url('${avatar}')` }}
          />
          <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-light-bg bg-green-500 dark:border-dark-bg" />
        </div>
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold text-light-text-primary dark:text-dark-text-primary truncate">
            {name}
          </h2>
          <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{status}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 sm:gap-2 text-light-text-secondary shrink-0 dark:text-dark-text-secondary">
        
        <button
          onClick={onToggleRightSidebar}
          className="rounded-full p-2 hover:bg-light-panel-bg dark:hover:bg-dark-panel-bg"
        >
          <span className="material-symbols-outlined">info</span>
        </button>
      </div>
    </header>
  )
}
