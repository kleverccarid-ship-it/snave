"use client";

import { cn } from "@/lib/cn";
import { tabs } from "@/data/tabs";
import { ScanFace, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

interface TopTabsProps {
    activeTab: string;
    onTabChange: (id: string) => void;
}

export function TopTabs({ activeTab, onTabChange }: TopTabsProps) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/login");
        router.refresh();
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-20">

            {/* Left: Status Chip */}
            <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md shadow-lg">
                <ScanFace className="w-4 h-4 text-[#03d55a] animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.2em] text-white">
                    SNAVE_SYSTEMS_ONLINE
                </span>
            </div>

            {/* Center: Tabs */}
            <nav className="flex items-center gap-1 p-1.5 rounded-full border border-white/20 bg-black/20 backdrop-blur-xl overflow-x-auto max-w-full scrollbar-hide shadow-inner">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={cn(
                                "relative px-5 py-2.5 rounded-full text-xs font-bold tracking-widest transition-all duration-300 whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]",
                                isActive
                                    ? "text-black bg-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.4)] scale-105"
                                    : "text-white/60 hover:text-white hover:bg-white/10"
                            )}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </nav>

            {/* Right: Exit Button */}
            <div className="hidden md:block">
                <button
                    onClick={handleLogout}
                    aria-label="Salir"
                    className="group flex items-center justify-center w-12 h-12 rounded-2xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer backdrop-blur-sm"
                >
                    <LogOut className="w-5 h-5 text-red-200 group-hover:text-red-100 transition-colors" />
                </button>
            </div>
        </div>
    );
}
