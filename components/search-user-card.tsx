'use client';

import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';

interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    bio: string;
    location: string;
    username: string;
    createdAt: string;
}

interface UserCardProps {
    users: User[];
    isLoading?: boolean;
    onUserClick?: (user: User) => void;
}

export default function UserCard({ users, isLoading, onUserClick }: UserCardProps) {
    // Show skeleton while loading
    if (isLoading) {
        return (
            <div className="absolute top-full left-0 right-0 mt-2 bg-light-panel-bg dark:bg-dark-panel-bg border border-light-border dark:border-dark-border rounded-xl shadow-xl z-50 max-h-[400px] overflow-hidden">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b border-light-border dark:border-dark-border last:border-b-0 p-3 animate-pulse">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                {/* Avatar Skeleton */}
                                <div className="relative shrink-0 w-10 h-10 rounded-full bg-linear-to-r from-light-border to-light-border/50 dark:from-dark-border dark:to-dark-border/50 overflow-hidden">
                                    <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/20 dark:via-white/10 to-transparent"></div>
                                </div>
                                {/* Text Skeleton */}
                                <div className="flex-1 min-w-0 space-y-2">
                                    <div className="h-4 bg-linear-to-r from-light-border to-light-border/50 dark:from-dark-border dark:to-dark-border/50 rounded w-32 overflow-hidden relative">
                                        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/20 dark:via-white/10 to-transparent"></div>
                                    </div>
                                    <div className="h-3 bg-linear-to-r from-light-border to-light-border/50 dark:from-dark-border dark:to-dark-border/50 rounded w-20 overflow-hidden relative">
                                        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/20 dark:via-white/10 to-transparent"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Button Skeleton */}
                            <div className="shrink-0 h-8 w-20 bg-linear-to-r from-light-border to-light-border/50 dark:from-dark-border dark:to-dark-border/50 rounded overflow-hidden relative">
                                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/20 dark:via-white/10 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="absolute top-full left-0 right-0 mt-2 bg-light-panel-bg dark:bg-dark-panel-bg border border-light-border dark:border-dark-border rounded-xl shadow-xl z-50 p-4">
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary text-center">No users found</p>
            </div>
        );
    }

    return (
        <div className="absolute top-full left-0 right-0 mt-2 bg-light-panel-bg dark:bg-dark-panel-bg border border-light-border dark:border-dark-border rounded-xl shadow-xl z-50 max-h-[400px] overflow-y-auto custom-scrollbar">
            {users.map((user) => (
                <div 
                    key={user.id} 
                    className="group border-b border-light-border dark:border-dark-border last:border-b-0 p-3 hover:bg-light-bg dark:hover:bg-dark-bg transition-all duration-200 cursor-pointer"
                    onClick={() => onUserClick?.(user)}
                >
                    <div className="flex items-center justify-between gap-3">
                        {/* User Info */}
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                            {/* Avatar */}
                            <div className="relative shrink-0 w-10 h-10 rounded-full overflow-hidden ring-2 ring-chat-accent/20 group-hover:ring-chat-accent/50 transition-all">
                                {user.image ? (
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{ backgroundImage: `url(${user.image})` }}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-linear-to-br from-chat-accent to-purple-500 flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Name and Username */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary truncate group-hover:text-chat-accent transition-colors">
                                    {user.name}
                                </h3>
                                {
                                    user.username && (
                                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary truncate">
                                            @{user.username}
                                        </p>
                                    )
                                }

                            </div>
                        </div>

                        {/* Request Button */}
                        {/* <div className="shrink-0">
                            <Button
                                size="sm"
                                className="h-8 px-3 cursor-pointer transition-all duration-200 gap-1.5 text-xs bg-chat-accent text-white hover:bg-chat-accent/90"
                            >
                                <Send className="w-3.5 h-3.5" />
                                <span>Request</span>
                            </Button>
                        </div> */}
                    </div>
                </div>
            ))}
        </div>
    );
}
