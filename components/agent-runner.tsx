"use client";

import { useEffect, useState } from "react";
import { Loader2, ExternalLink, Cpu, Zap, ChevronLeft, Power, Globe, Lock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface AgentRunnerProps {
    title: string;
    targetUrl: string;
}

export function AgentRunner({ title, targetUrl }: AgentRunnerProps) {
    const [status, setStatus] = useState<"syncing" | "granted">("syncing");
    const [progress, setProgress] = useState(0);
    const [logText, setLogText] = useState("ESTABLECIENDO CONEXIÓN SEGURA...");

    useEffect(() => {
        // Progress simulation
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 40);

        // Text simulation sequence
        const textTimers = [
            setTimeout(() => setLogText("ENCRIPTANDO CANAL DE DATOS..."), 1200),
            setTimeout(() => setLogText("AUTENTICANDO CREDENCIALES SNAVE..."), 2400),
            setTimeout(() => setLogText("OPTIMIZANDO NÚCLEO DE AI..."), 3600),
            setTimeout(() => {
                setLogText("ENLACE COMPLETADO");
                setStatus("granted");
            }, 5000)
        ];

        return () => {
            clearInterval(interval);
            textTimers.forEach(clearTimeout);
        };
    }, []);

    return (
        <div className="relative min-h-[85vh] w-full flex flex-col items-center justify-center overflow-hidden">

            {/* ---------------- NAVIGATION HUB (Top Left) ---------------- */}
            <div className="absolute top-0 left-0 p-6 z-50">
                <Link
                    href="/"
                    className="group flex items-center gap-3 px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-[#03d55a]/50 transition-all duration-300 active:scale-95 shadow-md"
                >
                    <div className="p-1 rounded-full bg-[#03d55a]/20 group-hover:bg-[#03d55a] transition-colors">
                        <ChevronLeft className="w-5 h-5 text-white/70 group-hover:text-white" />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className="text-[10px] font-mono tracking-widest text-white/50 group-hover:text-[#03d55a] uppercase">System</span>
                        <span className="text-xs font-bold text-white tracking-widest group-hover:text-white">REGRESAR</span>
                    </div>
                </Link>
            </div>

            {/* ---------------- BACKGROUND AMBIENCE ---------------- */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Center glow bloom */}
                {/* Center glow bloom */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full transition-all duration-1000 ${status === 'syncing' ? 'bg-[#03d55a]/10 blur-[150px]' : 'bg-[#FFD700]/20 blur-[180px]'}`} />

                {/* Grid Floor - Dynamic Color */}
                <div className={`absolute bottom-0 left-0 w-full h-[30%] bg-[size:100%_4px] [mask-image:linear-gradient(to_top,black,transparent)] opacity-40 transition-colors duration-1000 ${status === 'syncing' ? 'bg-[linear-gradient(to_top,rgba(3,213,90,0.15)_1px,transparent_1px)]' : 'bg-[linear-gradient(to_top,rgba(255,215,0,0.15)_1px,transparent_1px)]'}`} />
            </div>


            {/* ---------------- MAIN STAGE ---------------- */}
            <div className="relative z-10 w-full max-w-4xl flex flex-col items-center justify-center">

                {/* SYNC PHASE: THE PORTAL */}
                {status === "syncing" && (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in-90 duration-700">

                        {/* The Core Reactor */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center mb-12">
                            {/* Orbit 1 - Green */}
                            <div className="absolute inset-0 rounded-full border border-[#03d55a]/30 border-l-[#03d55a] border-r-transparent animate-[spin_3s_linear_infinite]" />
                            {/* Orbit 2 - White */}
                            <div className="absolute inset-4 rounded-full border border-dashed border-white/20 animate-[spin_8s_linear_infinite_reverse]" />
                            {/* Orbit 3 (Tilt) */}
                            <div className="absolute inset-0 rounded-full border border-white/10 border-t-white/40 animate-spin [animation-duration:5s]" />

                            {/* Central Data Stream */}
                            <div className="absolute w-40 h-40 flex items-center justify-center">
                                <Cpu className="w-16 h-16 text-white animate-pulse drop-shadow-lg shadow-[#03d55a]" />
                            </div>

                            {/* Particle Clouds (CSS only simulation) */}
                            <div className="absolute -inset-10 bg-gradient-to-t from-transparent via-[#03d55a]/10 to-transparent blur-xl animate-pulse" />
                        </div>

                        {/* Hud Info */}
                        <div className="flex flex-col items-center gap-4 text-center">
                            <div className="flex items-center gap-3">
                                <Loader2 className="w-4 h-4 text-[#03d55a] animate-spin" />
                                <span className="font-mono text-[#03d55a] tracking-[0.2em] uppercase text-sm animate-pulse font-bold">
                                    {logText}
                                </span>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black italic text-white tracking-tighter opacity-90 drop-shadow-md">
                                {progress}%
                            </h1>
                        </div>

                        {/* Progress Line */}
                        <div className="mt-8 w-64 h-[3px] bg-white/10 overflow-hidden relative rounded-full">
                            <div className="absolute inset-y-0 left-0 bg-[#03d55a] shadow-[0_0_15px_#03d55a] transition-all duration-300" style={{ width: `${progress}%` }} />
                        </div>
                    </div>
                )}


                {/* GRANTED PHASE: THE REVEAL */}
                {status === "granted" && (
                    <div className="flex flex-col items-center w-full animate-in fade-in slide-in-from-bottom-16 duration-1000">

                        {/* Floating Title System */}
                        <div className="relative mb-12 text-center">
                            <div className="absolute -inset-10 bg-[#03d55a]/20 blur-3xl rounded-full opacity-60 animate-pulse" />

                            <div className="relative z-10 flex flex-col items-center gap-2">
                                <div className="flex items-center gap-3 border border-white/20 bg-white/10 px-5 py-2 rounded-full backdrop-blur-md mb-8 shadow-lg shadow-[#8c30c1]/20">
                                    <Lock className="w-4 h-4 text-white" />
                                    <span className="text-[10px] font-bold tracking-[0.3em] text-white uppercase">Protocolo Seguro v2.0</span>
                                </div>

                                <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter text-white drop-shadow-lg leading-none">
                                    ACCESO
                                </h1>
                                <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter text-[#FFD700] -mt-2 md:-mt-6 drop-shadow-lg text-stroke-white">
                                    CONCEDIDO
                                </h1>
                            </div>
                        </div>

                        {/* Primary Action Button - The "Dock" */}
                        <div className="relative group">
                            <button
                                onClick={() => window.open(targetUrl, "_blank")}
                                className="relative z-20 flex items-center justify-between gap-12 bg-white text-black pl-10 pr-6 py-6 rounded-3xl cursor-pointer hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-[#FFD700]/40 overflow-hidden border border-white/50"
                            >
                                <div className="flex flex-col items-start gap-1">
                                    <span className="text-xs font-bold tracking-widest text-[#8c30c1]/60 uppercase">Destino Confirmado</span>
                                    <span className="text-2xl font-black italic tracking-wider">INICIAR AGENTE</span>
                                </div>

                                <div className="w-16 h-16 rounded-2xl bg-[#FFD700] flex items-center justify-center group-hover:rotate-45 transition-transform duration-500 group-hover:bg-[#ffdb1a] shadow-lg">
                                    <ExternalLink className="w-8 h-8 text-black transition-colors" />
                                </div>

                                {/* Shine Effect */}
                                <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 group-hover:left-[200%] transition-all duration-700 ease-in-out" />
                            </button>
                        </div>

                        {/* Metadata Footer */}
                        <div className="mt-16 flex items-center gap-8 opacity-60">
                            <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4 text-white" />
                                <span className="text-[10px] font-mono tracking-widest text-white uppercase">Red Global Activa</span>
                            </div>
                            <div className="h-4 w-[1px] bg-white/30" />
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-[#03d55a]" />
                                <span className="text-[10px] font-mono tracking-widest text-white uppercase">Latencia: 1ms</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Decorative Cornerstone Markers */}
            <div className="absolute bottom-10 left-10 w-6 h-6 border-b-2 border-l-2 border-white/20 rounded-bl-lg" />
            <div className="absolute bottom-10 right-10 w-6 h-6 border-b-2 border-r-2 border-white/20 rounded-br-lg" />
            <div className="absolute top-10 right-10 w-6 h-6 border-t-2 border-r-2 border-white/20 rounded-tr-lg" />

            {/* Floating Code Snippet */}
            <div className="absolute bottom-12 right-12 hidden md:block text-right">
                <p className="text-[10px] font-mono text-white/10 uppercase tracking-[0.2em] leading-loose">
                    Sys.Connect(Node)<br />
                    Decrypt.Key(Auth)<br />
                    Target.Init()
                </p>
            </div>
        </div>
    );
}
