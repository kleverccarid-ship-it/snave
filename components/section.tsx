import { Section as SectionType } from "@/data/sections";
import { AgentCard } from "./agent-card";
import { Cpu, Megaphone, PenTool, Briefcase, User, BookOpen, Grid as GridIcon } from "lucide-react";

const icons = {
    cpu: Cpu,
    megaphone: Megaphone,
    pen: PenTool,
    briefcase: Briefcase,
    user: User,
    book: BookOpen,
    grid: GridIcon,
};

interface SectionProps {
    section: SectionType;
    id: string;
}

export function Section({ section, id }: SectionProps) {
    const Icon = icons[section.icon] || GridIcon;

    return (
        <section id={id} className="py-12 scroll-mt-24 animate-in fade-in slide-in-from-bottom-8 duration-700">

            {/* Section Header */}
            <div className="flex items-center gap-5 mb-10 pl-2">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-[#8c30c1]/20">
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col gap-1">
                    <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase drop-shadow-md">
                        {section.title}
                    </h2>
                    <div className="w-16 h-1.5 bg-[#FFD700] rounded-full shadow-[0_0_15px_#FFD700]" />
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {section.items.map((item) => (
                    <AgentCard key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
}
