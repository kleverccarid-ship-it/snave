"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, Loader2 } from "lucide-react";
import { GlowBackground } from "@/components/glow-background";

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (res.ok) {
                router.push("/");
                router.refresh();
            } else {
                setError("CREDENCIALES INVÁLIDAS // ACCESO DENEGADO");
            }
        } catch (err) {
            setError("ERROR DEL SISTEMA");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full font-sans selection:bg-[#03d55a]/30 flex flex-col items-center justify-center overflow-hidden">
            <GlowBackground />

            {/* ---------------- MAIN CONTAINER ---------------- */}
            <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32 p-6">

                {/* 1. LEFT SIDE: BRAND PRESENCE */}
                <div className="hidden md:flex flex-col items-start gap-8 max-w-lg animate-in fade-in slide-in-from-left-10 duration-1000">
                    <div className="relative group cursor-default">
                        <div className="absolute -inset-6 bg-white/20 blur-3xl rounded-full animate-pulse group-hover:bg-white/30 transition-all duration-500" />
                        <div className="relative w-24 h-24 rounded-[2rem] bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center shadow-2xl border border-white/20 backdrop-blur-md group-hover:scale-110 transition-transform duration-500">
                            <Lock className="w-10 h-10 text-white drop-shadow-lg" />
                        </div>
                    </div>

                    <div>
                        <h1 className="text-8xl font-black italic tracking-tighter text-white mb-4 leading-[0.85] drop-shadow-xl">
                            SNAVE
                        </h1>
                        <div className="h-1.5 w-24 bg-[#FFD700] rounded-full mt-6 shadow-[0_0_20px_#FFD700]" />
                        <p className="mt-8 text-xl text-white/80 font-medium leading-relaxed max-w-md">
                            La plataforma definitiva para la orquestación de <span className="text-white font-bold border-b-2 border-[#FFD700]">Agentes Inteligentes</span>.
                        </p>
                    </div>

                    <div className="flex items-center gap-4 mt-6">
                        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-widest text-white uppercase backdrop-blur-md">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#03d55a] animate-pulse shadow-[0_0_10px_#03d55a]" />
                            System Online
                        </div>
                    </div>
                </div>

                {/* 1b. MOBILE HEADER */}
                <div className="md:hidden flex flex-col items-center text-center mb-10 animate-in fade-in zoom-in-95 duration-700">
                    <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-lg mb-6 backdrop-blur-md">
                        <Lock className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-5xl font-black italic tracking-tighter text-white drop-shadow-md">SNAVE</h1>
                </div>


                {/* 2. RIGHT SIDE: LOGIN FORM CARD */}
                <div className="w-full max-w-[420px] animate-in fade-in slide-in-from-right-10 duration-1000 delay-200">
                    <form
                        onSubmit={handleLogin}
                        className="relative group bg-white/10 border border-white/20 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-xl shadow-2xl overflow-hidden hover:border-white/30 transition-all duration-500"
                    >

                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-white mb-2">Bienvenido</h2>
                            <p className="text-sm text-white/60 font-medium">Ingresa tus credenciales para continuar</p>
                        </div>

                        <div className="space-y-6 relative z-10">
                            <div className="space-y-2 group/input">
                                <label className="text-xs font-bold tracking-widest text-white/80 uppercase ml-1">Usuario</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4.5 text-sm focus:outline-none focus:bg-white/10 focus:border-[#FFD700] focus:ring-1 focus:ring-[#FFD700] transition-all placeholder:text-white/30 text-white shadow-inner font-medium"
                                        placeholder="SnaveID"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 group/input">
                                <label className="text-xs font-bold tracking-widest text-white/80 uppercase ml-1">Contraseña</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4.5 text-sm focus:outline-none focus:bg-white/10 focus:border-[#FFD700] focus:ring-1 focus:ring-[#FFD700] transition-all placeholder:text-white/30 text-white shadow-inner font-medium"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 backdrop-blur-sm">
                                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                                    <p className="text-xs text-white font-bold tracking-wide">{error}</p>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full relative mt-4 overflow-hidden bg-[#FFD700] text-black font-black italic tracking-widest py-5 rounded-2xl hover:bg-[#ffdb1a] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#FFD700]/30 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            INICIAR SESIÓN
                                            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </span>
                            </button>
                        </div>

                        <div className="mt-10 pt-6 border-t border-white/10 text-center">
                            <p className="text-[10px] text-white/40 font-mono tracking-widest uppercase">
                                Security Level: Maximum
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            {/* Optional Decoration */}
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
    );
}
