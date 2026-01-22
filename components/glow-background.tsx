export function GlowBackground() {
    return (
        <div className="fixed inset-0 -z-10 bg-[#2e004f] overflow-hidden pointer-events-none">
            {/* Vibrant Gradient Background based on reference image */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#b000b0_0%,_#4a0072_40%,_#2e004f_80%,_#150a20_100%)] opacity-80" />

            {/* Top Left Green Diffusion - Subtle contrast */}
            <div className="absolute -top-[20%] -left-[10%] w-[80%] h-[80%] rounded-full bg-[#03d55a]/10 blur-[130px] mix-blend-screen animate-pulse duration-[5000ms]" />

            {/* Bottom Right Green Diffusion */}
            <div className="absolute -bottom-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-[#03d55a]/10 blur-[130px] mix-blend-screen" />

            {/* Center Intense Magenta Glow to match image center */}
            <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-[#d500f9]/20 blur-[150px] mix-blend-screen" />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

            {/* Noise */}
            <div className="absolute inset-0 opacity-[0.04] bg-[url('/noise.png')] pointer-events-none mix-blend-overlay" />
        </div>
    );
}
