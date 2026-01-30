"use client";
import { Bell, Search, Menu } from "lucide-react";

export function Topbar({ onMenuClick }) {
    return (
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-lg sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 -ml-2 text-muted-foreground hover:text-white hover:bg-accent rounded-lg transition-colors"
                >
                    <Menu size={24} />
                </button>

                <div className="relative w-full max-w-md hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-accent/50 border border-border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-muted-foreground hover:text-white hover:bg-accent rounded-full transition-colors relative">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs ring-2 ring-border/50 shadow-lg shadow-primary/20">
                    AD
                </div>
            </div>
        </header>
    );
}
