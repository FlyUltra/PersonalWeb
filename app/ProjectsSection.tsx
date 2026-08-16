"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CodeSnippet = ({ children }: { children: React.ReactNode }) => (
    <div className="w-full h-full bg-[#0d1117] flex flex-col p-3 sm:p-4 font-mono text-[9px] sm:text-[11px] leading-relaxed text-slate-300 overflow-hidden">
        {/* macOS okno - tečky */}
        <div className="flex gap-1.5 mb-3 sm:mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div className="whitespace-pre-wrap">{children}</div>
    </div>
);

const PROJECTS = [
    {
        title: "Mango",
        note: "Fast C++ networking framework with a custom protocol (MUCP).",
        tilt: -3,
        code: (
            <CodeSnippet>
                <span className="text-pink-400">void</span> MUCPNode::<span className="text-blue-400">routePacket</span>(Packet& p) {'{\n'}
                {'  '}<span className="text-pink-400">if</span> (p.is_encrypted()) {'{\n'}
                {'    '}this-&gt;<span className="text-blue-400">decrypt_payload</span>(p);{'\n'}
                {'  '}{'}\n'}
                {'  '}<span className="text-slate-500">// Route through memory buffer</span>{'\n'}
                {'  '}auto buffer = memory_pool.<span className="text-blue-400">allocate</span>(p.size());{'\n'}
                {'  '}redis_pipe-&gt;<span className="text-blue-400">push</span>(p.serialize(), buffer);{'\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
    {
        title: "Cava",
        note: "Java syntax, C++ performance. A C++ wrapper that behaves like Java.",
        tilt: 2,
        code: (
            <CodeSnippet>
                <span className="text-slate-400">#ifndef</span> CAVA_HASHMAP_H{'\n'}
                <span className="text-slate-400">#define</span> CAVA_HASHMAP_H{'\n\n'}
                <span className="text-slate-400">#include</span> <span className="text-green-300">&lt;unordered_map&gt;</span>{'\n'}
                <span className="text-slate-400">#include</span> <span className="text-green-300">"../types/object/Object.h"</span>{'\n\n'}
                <span className="text-pink-400">template</span> &lt;<span className="text-pink-400">typename</span> K = Object, <span className="text-pink-400">typename</span> V = Object&gt;{'\n'}
                <span className="text-pink-400">class</span> HashMap {'{\n'}
                <span className="text-pink-400">private:</span>{'\n'}
                {'  '}std::unordered_map&lt;K, V&gt; internalMap;{'\n\n'}
                <span className="text-pink-400">public:</span>{'\n'}
                {'  '}HashMap() = <span className="text-pink-400">default</span>;{'\n\n'}
                {'  '}<span className="text-pink-400">void</span> <span className="text-blue-400">put</span>(K key, V value) {'{\n'}
                {'    '}internalMap[key] = std::<span className="text-blue-400">move</span>(value);{'\n'}
                {'  '}{'}\n\n'}
                {'  '}V <span className="text-blue-400">get</span>(K key) {'{\n'}
                {'    '}<span className="text-pink-400">auto</span> it = internalMap.<span className="text-blue-400">find</span>(key);{'\n'}
                {'    '}<span className="text-pink-400">if</span> (it != internalMap.<span className="text-blue-400">end</span>()) <span className="text-pink-400">return</span> it-&gt;second;{'\n'}
                {'    '}<span className="text-pink-400">return</span> V();{'\n'}
                {'  '}{'}\n'}
                {'}'};
            </CodeSnippet>
        ),
    },

    {
        title: "Kromcajn",
        note: "Minecraft Cheat Client Fabric 1.21.11. A bit controversial.",
        tilt: -1,
        code: (
            <CodeSnippet>
                <span className="text-pink-400">private void</span> <span className="text-blue-400">rotateToEntity</span>(Entity target) {'{\n'}
                {'  '}<span className="text-pink-400">double</span> dx = target.<span className="text-blue-400">getX</span>() - mc.player.<span className="text-blue-400">getX</span>();{'\n'}
                {'  '}<span className="text-pink-400">double</span> dy = (target.<span className="text-blue-400">getY</span>() + target.<span className="text-blue-400">getEyeHeight</span>() * <span className="text-orange-400">0.8</span>) -{'\n'}
                {'              '}(mc.player.<span className="text-blue-400">getY</span>() + mc.player.<span className="text-blue-400">getEyeHeight</span>());{'\n'}
                {'  '}<span className="text-pink-400">double</span> dz = target.<span className="text-blue-400">getZ</span>() - mc.player.<span className="text-blue-400">getZ</span>();{'\n\n'}
                {'  '}<span className="text-pink-400">double</span> distanceXZ = Math.<span className="text-blue-400">sqrt</span>(dx * dx + dz * dz);{'\n\n'}
                {'  '}<span className="text-pink-400">float</span> yaw = (<span className="text-pink-400">float</span>) (Math.<span className="text-blue-400">toDegrees</span>(Math.<span className="text-blue-400">atan2</span>(dz, dx)) - <span className="text-orange-400">90.0f</span>);{'\n'}
                {'  '}<span className="text-pink-400">float</span> pitch = (<span className="text-pink-400">float</span>) (-Math.<span className="text-blue-400">toDegrees</span>(Math.<span className="text-blue-400">atan2</span>(dy, distanceXZ)));{'\n\n'}
                {'  '}mc.player.<span className="text-blue-400">setYRot</span>(yaw);{'\n'}
                {'  '}mc.player.<span className="text-blue-400">setXRot</span>(Mth.<span className="text-blue-400">clamp</span>(pitch, <span className="text-orange-400">-90.0f</span>, <span className="text-orange-400">90.0f</span>));{'\n'}
                {'  '}mc.player.yHeadRot = yaw;{'\n'}
                {'  '}mc.player.yBodyRot = yaw;{'\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
    {
        title: "Avocado",
        note: "Modern Java-first machine learning library for fast numerical computations.",
        tilt: 2,
        code: (
            <CodeSnippet>
                <span className="text-pink-400">public</span> Tensor <span className="text-blue-400">forwardPass</span>(Tensor input) {'{\n'}
                {'  '}<span className="text-slate-500">// Matrix mult & bias addition</span>{'\n'}
                {'  '}Tensor z = input.<span className="text-blue-400">dot</span>(this.weights)<span className="text-blue-400">.add</span>(this.biases);{'\n\n'}
                {'  '}<span className="text-pink-400">return</span> <span className="text-pink-400">switch</span> (activation) {'{\n'}
                {'    '}<span className="text-pink-400">case</span> RELU -&gt; z.<span className="text-blue-400">relu</span>();{'\n'}
                {'    '}<span className="text-pink-400">case</span> SIGMOID -&gt; z.<span className="text-blue-400">sigmoid</span>();{'\n'}
                {'    '}<span className="text-pink-400">default</span> -&gt; z;{'\n'}
                {'  '}{'};\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
    {
        title: "IKI",
        note: "Encryption utility combining a custom block cipher with PBKDF2 key derivation.",
        tilt: -1,
        code: (
            <CodeSnippet>
                <span className="text-pink-400">for</span> (<span className="text-pink-400">int</span> i = <span className="text-orange-400">0</span>; i &lt; inputBytes.length; i += BLOCK_SIZE) {'{\n'}
                {'  '}<span className="text-pink-400">final int</span> index = i;{'\n'}
                {'  '}executor.<span className="text-blue-400">submit</span>(() -&gt; {'{\n'}
                {'    '}<span className="text-pink-400">byte</span>[] block = <span className="text-pink-400">new byte</span>[BLOCK_SIZE];{'\n'}
                {'    '}System.<span className="text-blue-400">arraycopy</span>(inputBytes, index, block, <span className="text-orange-400">0</span>, BLOCK_SIZE);{'\n\n'}
                {'    '}<span className="text-pink-400">if</span> (index == <span className="text-orange-400">0</span>) {'{\n'}
                {'      '}block = <span className="text-blue-400">xor</span>(block, iv);{'\n'}
                {'    '}{'} else {'}{'\n'}
                {'      '}block = <span className="text-blue-400">xor</span>(block, encryptedBytes, index - BLOCK_SIZE);{'\n'}
                {'    '}{'}\n\n'}
                {'    '}<span className="text-pink-400">for</span> (<span className="text-pink-400">int</span> round = <span className="text-orange-400">0</span>; round &lt; ROUNDS; round++) {'{\n'}
                {'      '}block = <span className="text-blue-400">encryptRound</span>(block, key, round);{'\n'}
                {'    '}{'}\n'}
                {'    '}System.<span className="text-blue-400">arraycopy</span>(block, <span className="text-orange-400">0</span>, encryptedBytes, index, BLOCK_SIZE);{'\n'}
                {'  '}{'});\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
            {
                title: "RustikOS",
                note: "My little attempt at a custom operating system written in Rust.",
                tilt: 4,
                code: (
                <CodeSnippet>
                <span className="text-orange-300">#[no_mangle]</span>{'\n'}
                <span className="text-pink-400">pub extern</span> <span className="text-green-300">"C"</span> <span className="text-pink-400">fn</span> <span className="text-blue-400">_start</span>() -&gt; ! {'{\n'}
                {'  '}vga_buffer::<span className="text-blue-400">clear_screen</span>();{'\n'}
                {'  '}<span className="text-blue-400">println!</span>(<span className="text-green-300">"RustikOS core loaded."</span>);{'\n\n'}
                {'  '}<span className="text-slate-500">// Init memory allocator</span>{'\n'}
                {'  '}memory::<span className="text-blue-400">init_heap</span>().<span className="text-blue-400">expect</span>(<span className="text-green-300">"Heap init failed"</span>);{'\n\n'}
                {'  '}<span className="text-pink-400">loop</span> {'{\n'}
                {'    '}hlt_loop();{'\n'}
                {'  '}{'}\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
    {
        title: "Spigit",
        note: "Connecting Spring Context and Minecraft servers via a simple REST API.",
        tilt: -2,
        code: (
            <CodeSnippet>
                <span className="text-orange-300">@RestController</span>{'\n'}
                <span className="text-orange-300">@RequestMapping</span>(<span className="text-green-300">"/api/v1/server"</span>){'\n'}
                <span className="text-pink-400">public class</span> SpigitController {'{\n\n'}
                {'  '}<span className="text-orange-300">@GetMapping</span>(<span className="text-green-300">"/players"</span>){'\n'}
                {'  '}<span className="text-pink-400">public</span> ResponseEntity&lt;?&gt; <span className="text-blue-400">getOnline</span>() {'{\n'}
                {'    '}<span className="text-pink-400">var</span> players = Bukkit.<span className="text-blue-400">getOnlinePlayers</span>();{'\n'}
                {'    '}<span className="text-pink-400">return</span> ResponseEntity.<span className="text-blue-400">ok</span>(players);{'\n'}
                {'  '}{'}\n'}
                {'}'}
            </CodeSnippet>
        ),
    },
];

export default function ProjectsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const [activeIndex, setActiveIndex] = useState(
        Math.floor(PROJECTS.length / 2)
    );

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1));
    const goNext = () =>
        setActiveIndex((i) => Math.min(PROJECTS.length - 1, i + 1));

    const getCardStyle = (idx: number) => {
        const offset = idx - activeIndex;
        const abs = Math.abs(offset);
        const tilt = PROJECTS[idx].tilt;
        const isActive = abs === 0;

        return {
            transform: `perspective(1400px) rotateY(${offset * -14}deg) translateX(${
                offset * 210
            }px) translateZ(${-abs * 60}px) rotate(${
                isActive ? tilt * 0.4 : tilt
            }deg) scale(${1 - abs * 0.12})`,
            zIndex: PROJECTS.length - abs,
            opacity: Math.max(1 - abs * 0.28, 0.15),
            boxShadow: isActive
                ? "0 20px 50px -12px rgba(139, 92, 246, 0.4), 0 0 0 1px rgba(139, 92, 246, 0.3)"
                : "0 10px 30px -10px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
        };
    };

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="
        relative w-full min-h-screen
        overflow-hidden
        bg-zinc-950
        [container-type:inline-size]
      "
        >
            <h2
                aria-hidden
                className={`
          absolute left-1/2 top-0 -translate-x-1/2
          font-extrabold text-white select-none pointer-events-none
          whitespace-nowrap leading-none tracking-tighter
          text-[22cqw] lg:text-[15cqw]
          transition-opacity duration-1000 ease-out delay-100
          ${visible ? "opacity-5" : "opacity-0"}
        `}
            >
                OPEN-SOURCE
            </h2>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 py-24 sm:py-32">
                <div
                    className={`
            max-w-[620px] mx-auto text-center mb-16 relative
            transition-all duration-[800ms] ease-out delay-[150ms]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
                >
                    <h3 className="font-baloo font-extrabold text-white text-[7cqw] sm:text-3xl md:text-4xl leading-[1.15] mt-3 mb-5">
                        A few things I'm pretty{" "}
                        <span className="relative inline-block text-violet-400">
                            proud of
                            <svg
                                aria-hidden
                                viewBox="0 0 200 12"
                                className="absolute left-0 -bottom-1 w-full h-3 text-violet-400/70"
                            >
                                <path
                                    d="M2 8 C 50 2, 150 10, 198 4"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h3>
                    <p className="font-space text-white/70 text-sm sm:text-base leading-relaxed">
                        No buzzwords, just things I built from scratch, broke,
                        fixed, and that people actually use in the end.
                    </p>
                </div>

                <div
                    className={`
            transition-all duration-[900ms] ease-out delay-[300ms]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
                >
                    <div className="relative h-[340px] sm:h-[400px] flex items-center justify-center [transform-style:preserve-3d]">
                        {PROJECTS.map((project, idx) => (
                            <button
                                key={project.title}
                                onClick={() => setActiveIndex(idx)}
                                className="absolute w-[240px] sm:w-[280px] h-[300px] sm:h-[350px] rounded-[14px] overflow-hidden transition-all duration-500 ease-out cursor-pointer group text-left p-[2px] bg-gradient-to-b from-white/10 to-transparent"
                                style={getCardStyle(idx)}
                            >
                                <div className="relative w-full h-full bg-[#0d1117] rounded-[12px] overflow-hidden">

                                    {project.code}

                                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/80 to-transparent pointer-events-none" />

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <p className="font-baloo font-bold text-white text-lg sm:text-xl drop-shadow-md">
                                            {project.title}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="text-center mt-12 max-w-[480px] mx-auto h-[80px]">
                        <p className="font-baloo font-bold text-white text-lg sm:text-xl">
                            {PROJECTS[activeIndex].title}
                        </p>
                        <p className="font-space text-white/60 text-sm mt-1.5 leading-relaxed italic">
                            „{PROJECTS[activeIndex].note}"
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-4 mt-6">
                        <button
                            onClick={goPrev}
                            disabled={activeIndex === 0}
                            aria-label="Předchozí projekt"
                            className="h-11 w-11 rounded-full bg-white/10 backdrop-blur-md border
                            border-white/15 flex items-center justify-center text-white transition-all
                            duration-300 hover:bg-white hover:text-violet-950 hover:scale-110 disabled:opacity-30 disabled:scale-100 disabled:pointer-events-none"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={goNext}
                            disabled={activeIndex === PROJECTS.length - 1}
                            aria-label="Další projekt"
                            className="h-11 w-11 rounded-full bg-white/10 backdrop-blur-md border
                            border-white/15 flex items-center justify-center text-white transition-all
                            duration-300 hover:bg-white hover:text-violet-950 hover:scale-110 disabled:opacity-30 disabled:scale-100 disabled:pointer-events-none"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}