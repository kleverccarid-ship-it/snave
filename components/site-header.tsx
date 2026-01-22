import { ShieldCheck } from "lucide-react";

export function SiteHeader() {
    return (
        <header className="flex flex-col items-center justify-center py-16 text-center relative z-10 select-none">
            <div className="relative group mb-8">
                <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full group-hover:bg-white/30 transition-all duration-700" />
                <div className="relative p-5 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md shadow-inner ring-1 ring-white/10 group-hover:ring-[#FFD700]/50 group-hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] group-hover:scale-105 transition-all duration-500">
                    <ShieldCheck className="w-12 h-12 text-white drop-shadow-md group-hover:text-[#FFD700] transition-colors duration-500" />
                </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white mb-4 relative drop-shadow-lg">
                SNAVE
            </h1>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-[#03d55a] animate-pulse" />
                <p className="text-xs md:text-sm font-bold tracking-[0.2em] text-white uppercase">
                    MEJORA CONTINUA
                </p>
            </div>
        </header>
    );
}
