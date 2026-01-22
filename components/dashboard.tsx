"use client";

import { useState } from "react";
import { TopTabs } from "./top-tabs";
import { Section } from "./section";
import { sections } from "@/data/sections";

export function Dashboard() {
    const [activeTab, setActiveTab] = useState("central");

    const handleTabChange = (id: string) => {
        setActiveTab(id);
        const element = document.getElementById(id);
        if (element) {
            // Offset for header/tabs if sticky, though here they might not be sticky.
            // Standard smooth scroll
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 pb-24">
            <TopTabs activeTab={activeTab} onTabChange={handleTabChange} />

            <div className="min-h-[60vh] transition-all space-y-12">
                {sections.map((section) => (
                    <Section key={section.id} section={section} id={section.id} />
                ))}
            </div>
        </div>
    );
}
