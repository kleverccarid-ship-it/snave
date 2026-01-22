import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Item } from "@/data/sections";
import { cn } from "@/lib/cn";

interface AgentCardProps {
    item: Item;
}

export function AgentCard({ item }: AgentCardProps) {
    return (
        <div className="group relative flex flex-col p-6 bg-gradient-to-br from-[#0f3015] to-[#020a03] border border-[#d4af37]/20 rounded-[2rem] transition-all duration-500 hover:-translate-y-2 hover:border-[#FFD700] hover:shadow-[0_0_60px_rgba(255,215,0,0.5)] shadow-lg shadow-black/40 overflow-hidden">

            {/* "Destellos Dorados" - Golden Flash Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#FFD700]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-screen" />
            <div className="absolute -inset-full bg-gradient-to-r from-transparent via-[#FFD700]/40 to-transparent rotate-45 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            {/* Badge if exists */}
            {item.badge && (
                <div className="absolute top-5 right-5 z-10 px-3 py-1 bg-[#d4af37] border border-[#FFD700] rounded-full shadow-[0_0_15px_#FFD700]">
                    <span className="text-[10px] font-bold tracking-wider text-black">
                        {item.badge}
                    </span>
                </div>
            )}

            {/* Image Container */}
            <div className="relative aspect-square w-full mb-6 overflow-hidden rounded-2xl bg-black/40 border border-[#FFD700]/10 group-hover:border-[#FFD700]/60 transition-colors shadow-inner">
                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Luminous Golden overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFD700]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Title */}
            <h3 className="text-center font-bold text-white tracking-widest text-sm mb-6 uppercase drop-shadow-sm group-hover:text-[#FFD700] group-hover:drop-shadow-[0_0_15px_rgba(255,215,0,0.8)] transition-all">
                {item.title}
            </h3>

            {/* Button */}
            <div className="mt-auto">
                <Link
                    href={item.href}
                    className="flex items-center justify-center w-full py-4 rounded-xl border border-[#d4af37]/30 bg-[#d4af37]/10 hover:bg-[#FFD700] hover:text-black text-[#FFD700] transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700] group/btn hover:shadow-[0_0_25px_#FFD700]"
                >
                    <span className="text-[10px] font-black tracking-[0.2em] mr-2">EJECUTAR</span>
                    <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
