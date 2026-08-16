"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
    const [time, setTime] = useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("cs-CZ", {
                    timeZone: "Europe/Prague",
                    hour: "2-digit",
                    minute: "2-digit",
                }) + " CET"
            );
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", window.location.pathname);
    };

    return (
        <footer className="w-full bg-zinc-950 pt-20 pb-10 border-t border-white/5 relative z-10">
            <div className="max-w-6xl mx-auto px-6 sm:px-10">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

                    <div className="flex flex-col items-start">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-xl font-extrabold text-white tracking-tight">Filip Zeman</span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs font-medium">
                            Engineering is simply shaking hands with tomorrow. Building scalable backend systems, custom infrastructure, and digital products at <a href="https://liumy.cz" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-white transition-colors font-bold">Liumy</a>.
                        </p>
                    </div>

                    <div className="flex flex-col items-start md:items-center">
                        <h3 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Navigation</h3>
                        <ul className="flex flex-col gap-3 text-sm text-zinc-400 font-medium">
                            <li>
                                <button onClick={scrollToTop} className="hover:text-violet-400 transition-colors">
                                    Home
                                </button>
                            </li>
                            <li>
                                <Link href="#aboutme" className="hover:text-violet-400 transition-colors">
                                    About me
                                </Link>
                            </li>
                            <li>
                                <Link href="#projects" className="hover:text-violet-400 transition-colors">
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link href="#experience" className="hover:text-violet-400 transition-colors">
                                    Experience
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="hover:text-violet-400 transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col items-start md:items-end text-left md:text-right">
                        <h3 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Info</h3>



                        <div className="text-zinc-400 text-sm font-mono flex flex-col gap-1 mt-2">
                            <p>Pardubice, CZ / <span className="text-zinc-200">{time}</span></p>
                            <a href="mailto:filip.zeman@liumy.cz" className="hover:text-violet-400 transition-colors mt-1">
                                filip.zeman@liumy.cz
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
                        <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider">
                            &copy; 2026 Filip Zeman. All rights reserved.
                        </p>
                        <p className="text-zinc-600 text-[11px] font-mono">
                            Operated by Filip Zeman · Liumy · Pardubice, Czech Republic ·{" "}
                            <a href="mailto:filip.zeman@liumy.cz" className="hover:text-violet-400 transition-colors">
                                filip.zeman@liumy.cz
                            </a>{" "}
                            ·{" "}
                            <Link href="/privacy" className="hover:text-violet-400 transition-colors">
                                Privacy Policy
                            </Link>
                        </p>
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
                    >
                        Back to top

                    </button>
                </div>
            </div>
        </footer>
    );
}