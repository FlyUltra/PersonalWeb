"use client";

import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";

const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "aboutme", label: "About me" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isTerminalOpen, setIsTerminalOpen] = useState(false);

    const [activeTab, setActiveTab] = useState("home");
    const [bubbleStyle, setBubbleStyle] = useState({ left: 0, width: 0, opacity: 0 });

    const tabsRef = useRef<(HTMLLIElement | null)[]>([]);

    const isProgrammaticScroll = useRef(false);
    const clickScrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const measureBubble = useCallback(() => {
        const activeIndex = NAV_ITEMS.findIndex((item) => item.id === activeTab);
        const currentTab = tabsRef.current[activeIndex];

        if (currentTab) {
            setBubbleStyle({
                left: currentTab.offsetLeft,
                width: currentTab.offsetWidth,
                opacity: 1,
            });
        }
    }, [activeTab]);

    useEffect(() => {
        measureBubble();
    }, [measureBubble]);

    useEffect(() => {
        window.addEventListener("resize", measureBubble);
        return () => window.removeEventListener("resize", measureBubble);
    }, [measureBubble]);

    useEffect(() => {
        let ticking = false;

        const updateActive = () => {
            ticking = false;
            setIsScrolled(window.scrollY > 50);

            if (isProgrammaticScroll.current) return;

            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
                const sectionId = NAV_ITEMS[i].id;
                if (sectionId === "home" && window.scrollY < 300) {
                    setActiveTab("home");
                    break;
                }

                const section = document.getElementById(sectionId);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveTab(sectionId);
                    break;
                }
            }
        };

        const handleScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateActive);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        updateActive();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent, id: string) => {
        e.preventDefault();

        isProgrammaticScroll.current = true;
        setActiveTab(id);

        if (id === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }

        window.history.replaceState(null, "", window.location.pathname);

        if (clickScrollTimeout.current) clearTimeout(clickScrollTimeout.current);
        const release = () => {
            isProgrammaticScroll.current = false;
            window.removeEventListener("scrollend", release);
            if (clickScrollTimeout.current) clearTimeout(clickScrollTimeout.current);
        };
        window.addEventListener("scrollend", release, { once: true });
        clickScrollTimeout.current = setTimeout(release, 800);
    };

    return (
        <>
            <nav
                className={`
          fixed top-0 left-0 w-full z-40
          flex items-center justify-between
          px-6 sm:px-10 transition-all duration-300
          ${
                    isScrolled
                        ? "py-4 bg-zinc-950/80 backdrop-blur-md border-b border-white/10 shadow-xl"
                        : "pt-6 sm:pt-8 pb-4 bg-transparent"
                }
        `}
            >
                <div
                    className="fade-up relative w-10 h-10 sm:w-12 sm:h-12 hover:scale-105 transition-transform cursor-pointer"
                    style={{ animationDelay: "0.1s" }}
                    onClick={(e) => handleNavClick(e, "home")}
                >
                    <Image
                        src="/icon.png"
                        alt="Logo"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                <ul
                    className="
            fade-up relative hidden md:flex items-center
            bg-white/10 backdrop-blur-md rounded-full p-1.5
            text-sm font-medium border border-white/10
          "
                    style={{ animationDelay: "0.2s" }}
                >
                    <div
                        className="absolute top-1.5 bottom-1.5 bg-white rounded-full pointer-events-none z-0"
                        style={{
                            left: `${bubbleStyle.left}px`,
                            width: `${bubbleStyle.width}px`,
                            opacity: bubbleStyle.opacity,
                            transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                        }}
                    />

                    {NAV_ITEMS.map((item, i) => {
                        const isActive = activeTab === item.id;
                        return (
                            <li
                                key={item.id}
                                ref={(el) => { tabsRef.current[i] = el; }}
                                className="relative z-10"
                            >
                                <a
                                    href={`#${item.id}`}
                                    onClick={(e) => handleNavClick(e, item.id)}
                                    className={`
                                        block px-5 py-2 transition-colors duration-300
                                        ${isActive ? "text-violet-950 font-bold" : "text-white/90 hover:text-white"}
                                    `}
                                >
                                    {item.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <button
                    onClick={() => setIsTerminalOpen(true)}
                    className="
            fade-up hidden sm:flex items-center gap-2
            font-mono text-emerald-400 text-sm font-bold
            bg-emerald-950/30 border border-emerald-500/30
            rounded-md px-5 py-2.5
            hover:bg-emerald-900/50 hover:border-emerald-400
            transition-all shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]
          "
                    style={{ animationDelay: "0.3s" }}
                >
                    <span>{">_"}</span> CLI
                </button>
            </nav>

            {isTerminalOpen && (
                <TerminalModal onClose={() => setIsTerminalOpen(false)} />
            )}
        </>
    );
}

// ------------------------------------------------------------------
// KOMPONENTA TERMINÁLU
// ------------------------------------------------------------------
function TerminalModal({ onClose }: { onClose: () => void }) {
    // ... tvůj původní kód terminálu zůstává beze změny ...
    const [history, setHistory] = useState<string[]>([
        "LIUMY OS [Version 2.0.4]",
        "(c) 2026 Filip Zeman. All rights reserved.",
        "",
        "SYSTEM ALERT: Contact payload is encrypted.",
        "Type 'help' to see available commands and locate the payload.",
        "",
    ]);
    const [input, setInput] = useState("");
    const endRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history]);
    useEffect(() => inputRef.current?.focus(), []);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newHistory = [...history, `guest@portfolio:~$ ${input}`];
        const args = input.trim().split(" ");
        const cmd = args[0].toLowerCase();

        if (cmd === "help") {
            newHistory.push("Available commands:");
            newHistory.push("  ls     - List directory contents");
            newHistory.push("  cat    - Read file contents (e.g., cat filename)");
            newHistory.push("  clear  - Clear the terminal screen");
        } else if (cmd === "ls") {
            newHistory.push("readme.txt   .contact_payload");
        } else if (cmd === "cat") {
            const file = args[1]?.toLowerCase();
            if (file === "readme.txt") {
                newHistory.push("If you want to reach me, you need to read the hidden payload file.");
                newHistory.push("Hint: Hidden files start with a dot.");
            } else if (file === ".contact_payload") {
                newHistory.push("Decrypting payload...");
                newHistory.push("ACCESS GRANTED.");
                newHistory.push("----------------------------------------");
                newHistory.push("Email: filip.zeman@liumy.cz");
                newHistory.push("Phone: +420 739 126 602");
                newHistory.push("----------------------------------------");
            } else if (!file) {
                newHistory.push("cat: missing file operand");
            } else {
                newHistory.push(`cat: ${file}: No such file or directory`);
            }
        } else if (cmd === "clear") {
            setHistory([]);
            setInput("");
            return;
        } else if (cmd === "sudo") {
            newHistory.push("guest is not in the sudoers file. This incident will be reported.");
        } else {
            newHistory.push(`Command not found: ${cmd}`);
        }

        setHistory(newHistory);
        setInput("");
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
            <div
                className="w-full max-w-2xl bg-[#1e1e1e] rounded-xl overflow-hidden border border-white/10 shadow-2xl flex flex-col"
                onClick={() => inputRef.current?.focus()}
            >
                <div className="h-10 bg-zinc-900 flex items-center px-4 relative cursor-default border-b border-white/5">
                    <div className="flex gap-2 z-10">
                        <button onClick={onClose} className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors" />
                        <div className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                        <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] text-zinc-500 tracking-wider">
                        guest@liumy-terminal: ~
                    </div>
                </div>
                <div className="p-5 h-[400px] overflow-y-auto font-mono text-sm text-emerald-400">
                    {history.map((line, i) => (
                        <div key={i} className="mb-1 whitespace-pre-wrap">{line}</div>
                    ))}
                    <form onSubmit={handleCommand} className="flex mt-1">
                        <span className="mr-2 text-emerald-500">guest@portfolio:~$</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-emerald-400 caret-emerald-400"
                            autoComplete="off"
                            spellCheck="false"
                            autoFocus
                        />
                    </form>
                    <div ref={endRef} />
                </div>
            </div>
        </div>
    );
}