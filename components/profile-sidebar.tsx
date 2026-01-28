"use client"

import { cn } from "@/lib/utils"

interface ProfileSidebarProps {
  isOpen: boolean
  onClose: () => void
  user: {
    name: string
    role: string
    avatar: string
    bio: string
    email: string
    phone: string
  }
}

export function ProfileSidebar({ isOpen, onClose, user }: ProfileSidebarProps) {
 

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 z-10 bg-black/50" onClick={onClose} />}

      <aside
        className={cn(
          "absolute right-0 top-0 z-20 h-full w-[300px] shrink-0 flex-col border-l border-light-border bg-light-panel-bg transition-transform duration-300 ease-in-out dark:border-dark-border dark:bg-dark-panel-bg",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-2 hover:bg-light-border/60 dark:hover:bg-dark-border/60"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {/* Profile Header */}
          <div className="flex flex-col items-center p-2 text-center">
            <div className="relative mb-4">
              <div
                className="h-24 w-24 rounded-full bg-cover bg-center"
                style={{ backgroundImage: `url('${user.avatar}')` }}
              />
              <span className="absolute bottom-1 right-1 block h-5 w-5 rounded-full border-2 border-light-panel-bg bg-green-500 dark:border-dark-panel-bg" />
            </div>
            <h3 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">{user.name}</h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">{user.role}</p>
            <p className="mt-2 max-w-xs text-sm text-light-text-secondary dark:text-dark-text-secondary">{user.bio}</p>
            <div className="mt-4 flex flex-col gap-1 text-sm text-light-text-secondary dark:text-dark-text-secondary">
              <span>{user.email}</span>
              <span>{user.phone}</span>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-6 custom-scrollbar">
            <div className="space-y-2">
              <button className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm font-medium text-red-500 hover:bg-red-500/10">
                <span className="material-symbols-outlined text-xl">delete_sweep</span>
                <span>Clear Chat</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
