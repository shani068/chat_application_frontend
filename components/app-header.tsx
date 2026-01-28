"use client"

import { useTheme } from "@/contexts/theme-context"
import { Button } from "./ui/button"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import { useState, useRef, useEffect } from "react"
import { toast } from "sonner"
import { UserProfileModal } from "./user-profile-modal"
import { useFetch } from "@/hooks/useFetch"
import UserCard from "./search-user-card"
import { useChatContext } from "@/contexts/chat-context"

interface AppHeaderProps {
  onToggleLeftSidebar: () => void
}

interface searchApiResponse {
  statusCode: number;
  message: string;
  data: {
    id: string;
    bio: string;
    location: string;
    name: string;
    email: string;
    username: string;
    image: string;
    createdAt: string;
  }[];
}

export function AppHeader({ onToggleLeftSidebar }: AppHeaderProps) {
  const { theme, toggleTheme, mounted } = useTheme()
  const router = useRouter();
  const [signOutLoading, setSignOutLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data: session } = authClient.useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const { addNewChat } = useChatContext();

  const { data, isLoading } = useFetch<searchApiResponse>({
    endpoint: `/user/get-all-on-search?search=${searchQuery}`,
    queryKey: ['get-all-on-search', searchQuery],
    options: {
      enabled: !!session,
      staleTime: 2 * 60 * 1000, // 2 minutes
    },
  });

  console.log("Session data:", data);

  const handleUserClick = (user: any) => {
    addNewChat(user);
    setSearchQuery(""); // Clear search after selecting user
    onToggleLeftSidebar(); // Open left sidebar on mobile to show the new chat
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [dropdownOpen]);

  const logOutHandler = async () => {
    setSignOutLoading(true);
    setDropdownOpen(false);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("Successfully signed out!");
            // Redirect to login page without callback
            router.push('/auth/login');
          }
        }
      })
    } catch (error) {
      console.error("Error during sign out:", error);
      setSignOutLoading(false);
    }
  }

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-light-border bg-light-bg px-3 dark:border-dark-border dark:bg-dark-bg sm:px-6">
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={onToggleLeftSidebar}
          className="rounded-full p-2 hover:bg-light-panel-bg dark:hover:bg-dark-panel-bg lg:hidden"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="material-symbols-outlined text-2xl text-chat-accent">chat_bubble</span>
          <span className="text-xl font-bold">ChatApp</span>
        </div>
      </div>

      {/* Search - Better responsive sizing */}
      <div className="flex flex-1 justify-center px-2 sm:px-4">
        <div className="relative w-full max-w-md">
          <label className="relative text-light-text-secondary dark:text-dark-text-secondary">
            <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xl">
              search
            </span>
            <input
              className="w-full rounded-full border border-light-border bg-light-panel-bg py-2 pl-10 pr-4 text-sm text-light-text-primary placeholder:text-light-text-secondary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-panel-bg dark:text-dark-text-primary dark:placeholder:text-dark-text-secondary"
              placeholder="Search users..."
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
          {searchQuery && <UserCard users={data?.data ?? []} isLoading={isLoading} onUserClick={handleUserClick} />}
        </div>
      </div>

      {/* Right Actions - Added shrink-0 and fixed sizing */}
      <div className="flex items-center gap-1 shrink-0 sm:gap-2">
        <button className="relative rounded-full p-2 text-light-text-secondary hover:bg-light-panel-bg hover:text-light-text-primary dark:text-dark-text-secondary dark:hover:bg-dark-panel-bg dark:hover:text-dark-text-primary">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute right-2 top-2 block h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <div
            className="h-9 w-9 shrink-0 cursor-pointer rounded-full bg-cover bg-center hover:ring-2 hover:ring-chat-accent"
            style={{
              backgroundImage: session?.user?.image ? `url(${session.user.image})` : "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8YlrCiS1WRJBjTzVK9Ik3L0hpvd7fF7VayrEPhC6uhA_jXvRJ637F3PYfaLcu6sOxrpTijkcnBrcxZeYIdvdRoRdX7a4Fi8JHfPju0Hi7hR1L_KiGm3K9kofbxyoMdDyZWTUJAZPAyaHV13ivb6k1stOLhwnBEMeOAagKFirfVI_OKAVZsjE7f34I2hqDmc1_vGVVizkiiHVwNA7qzcCMr6npfE4M01zxS90GeLAS8ulOUIaYUrUNnHsII6swwQ1wnglohgjvlsnW')",
            }}
            onMouseEnter={() => setDropdownOpen(true)}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-light-border bg-light-panel-bg shadow-lg dark:border-dark-border dark:bg-dark-panel-bg z-50"
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="p-2">
                {/* User Profile Section */}
                <div className="flex items-center gap-3 rounded-lg p-3 hover:bg-light-border/30 dark:hover:bg-dark-border/30">
                  <div
                    className="h-10 w-10 shrink-0 rounded-full bg-cover bg-center"
                    style={{
                      backgroundImage: session?.user?.image ? `url(${session.user.image})` : "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8YlrCiS1WRJBjTzVK9Ik3L0hpvd7fF7VayrEPhC6uhA_jXvRJ637F3PYfaLcu6sOxrpTijkcnBrcxZeYIdvdRoRdX7a4Fi8JHfPju0Hi7hR1L_KiGm3K9kofbxyoMdDyZWTUJAZPAyaHV13ivb6k1stOLhwnBEMeOAagKFirfVI_OKAVZsjE7f34I2hqDmc1_vGVVizkiiHVwNA7qzcCMr6npfE4M01zxS90GeLAS8ulOUIaYUrUNnHsII6swwQ1wnglohgjvlsnW')",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary truncate">
                      {session?.user?.name}
                    </p>
                    <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary truncate">
                      {session?.user?.email}
                    </p>
                  </div>
                </div>

                <div className="my-2 h-px bg-light-border dark:bg-dark-border" />

                {/* Settings */}
                <button
                  onClick={() => {
                    setProfileModalOpen(true);
                    setDropdownOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm hover:bg-light-border/30 dark:hover:bg-dark-border/30"
                >
                  <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                    settings
                  </span>
                  <span className="text-light-text-primary dark:text-dark-text-primary">Settings</span>
                </button>

                {/* Dark Mode Toggle */}
                <button
                  onClick={toggleTheme}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm hover:bg-light-border/30 dark:hover:bg-dark-border/30"
                >
                  <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                    {mounted ? (theme === "dark" ? "light_mode" : "dark_mode") : "dark_mode"}
                  </span>
                  <span className="text-light-text-primary dark:text-dark-text-primary">
                    {mounted ? (theme === "dark" ? "Light Mode" : "Dark Mode") : "Dark Mode"}
                  </span>
                </button>

                <div className="my-2 h-px bg-light-border dark:bg-dark-border" />

                {/* Sign Out */}
                <button
                  onClick={logOutHandler}
                  disabled={signOutLoading}
                  className="flex w-full items-center gap-3 rounded-lg p-3 text-left text-sm hover:bg-red-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-red-500">
                    logout
                  </span>
                  <span className="text-red-500">
                    {signOutLoading ? 'Signing out...' : 'Sign Out'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
      />
    </header>
  )
}
