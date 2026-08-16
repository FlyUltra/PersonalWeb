"use client";

import Link from "next/link";
import { useState } from "react";
import { SiDiscord, SiGithub, SiSpotify } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

const SOCIALS = [
    { id: "discord", icon: SiDiscord, href: "#", label: "Discord" },
    { id: "linkedin", icon: FaLinkedinIn, href: "https://www.linkedin.com/in/filip-zeman-fly/", label: "LinkedIn" },
    { id: "github", icon: SiGithub, href: "https://github.com/FlyUltra", label: "GitHub" },
    { id: "spotify", icon: SiSpotify, href: "https://open.spotify.com/user/rg6kujpz9urycuyu6xaof9itw?si=f1a2ced6091c4604", label: "Spotify" },
];

export default function Socials() {
    const [copied, setCopied] = useState(false);
    const [linkedInState, setLinkedInState] = useState<"idle" | "slicing" | "hidden">("idle");
    const [githubState, setGithubState] = useState<"idle" | "blackout">("idle");
    const [spotifyState, setSpotifyState] = useState<"idle" | "jamming" | "hidden">("idle");

    const handleDiscordClick = (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText("_fly_");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleLinkedInClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        if (linkedInState !== "idle") return;

        setLinkedInState("slicing");
        setTimeout(() => window.open(href, "_blank", "noopener,noreferrer"), 400);
        setTimeout(() => setLinkedInState("hidden"), 1000);
        setTimeout(() => setLinkedInState("idle"), 5000);
    };

    const handleGithubClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        if (githubState !== "idle") return;

        setGithubState("blackout");
        setTimeout(() => window.open(href, "_blank", "noopener,noreferrer"), 1100);
        setTimeout(() => setGithubState("idle"), 1500);
    };

    const handleSpotifyClick = (e: React.MouseEvent, href: string) => {
        e.preventDefault();
        if (spotifyState !== "idle") return;

        setSpotifyState("jamming");

        setTimeout(() => window.open(href, "_blank", "noopener,noreferrer"), 1300);
        setTimeout(() => setSpotifyState("hidden"), 1500);
        setTimeout(() => setSpotifyState("idle"), 5000);
    };

    const baseButtonClasses = "h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 shadow-lg";

    return (
        <>
            <style>{`
        @keyframes flyInBounce {
          0%   { transform: translateX(-160px) rotate(-140deg) scale(0.4); opacity: 0; }
          55%  { transform: translateX(8px) rotate(20deg) scale(1.12); opacity: 1; }
          75%  { transform: translateX(-5px) rotate(-8deg) scale(0.94); }
          90%  { transform: translateX(2px) rotate(4deg) scale(1.02); }
          100% { transform: translateX(0) rotate(0deg) scale(1); opacity: 1; }
        }
        .social-fly { opacity: 0; animation: flyInBounce 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }

        @keyframes discordPop {
          0% { transform: scale(1); }
          40% { transform: scale(1.3) rotate(-10deg); }
          70% { transform: scale(0.9) rotate(8deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        .animate-pop { animation: discordPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        
        @keyframes textFloat {
          0% { opacity: 0; transform: translate(-50%, 0) scale(0.8); }
          20% { opacity: 1; transform: translate(-50%, -28px) scale(1.1); }
          80% { opacity: 1; transform: translate(-50%, -35px) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -45px) scale(0.8); }
        }
        .animate-text-float { animation: textFloat 1.5s ease-out forwards; }
        
        @keyframes confettiBurst {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(0); }
          50% { opacity: 1; transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.2); }
          100% { opacity: 0; transform: translate(calc(-50% + var(--tx) * 1.5), calc(-50% + var(--ty) * 1.5)) scale(0); }
        }
        .confetti-dot { animation: confettiBurst 0.6s ease-out forwards; }

        @keyframes sliceTop {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; filter: brightness(2); }
          15% { transform: translate(-2px, -2px) rotate(-2deg); opacity: 1; filter: brightness(1); }
          100% { transform: translate(-30px, -30px) rotate(-15deg); opacity: 0; }
        }
        @keyframes sliceBottom {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 1; filter: brightness(2); }
          15% { transform: translate(2px, 2px) rotate(2deg); opacity: 1; filter: brightness(1); }
          100% { transform: translate(30px, 30px) rotate(15deg); opacity: 0; }
        }
        @keyframes slashFlash {
          0% { transform: translate(-50%, -50%) rotate(-45deg) scaleX(0); opacity: 0; }
          20% { transform: translate(-50%, -50%) rotate(-45deg) scaleX(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) rotate(-45deg) scaleX(1) scaleY(8); opacity: 0; }
        }
        .animate-slice-top { animation: sliceTop 0.6s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .animate-slice-bottom { animation: sliceBottom 0.6s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .animate-slash { animation: slashFlash 0.3s ease-out forwards; }

        @keyframes githubSpin {
          0% { transform: rotate(0deg) scale(1); border-color: rgba(255,255,255,0.15); color: rgba(255,255,255,0.9); }
          50% { transform: rotate(720deg) scale(1.2); border-color: #fff; color: #fff; }
          100% { transform: rotate(1440deg) scale(0); border-color: transparent; color: transparent; }
        }
        .animate-github-spin { animation: githubSpin 1.1s cubic-bezier(0.5, 0, 0.2, 1) forwards; }
        @keyframes blackoutExpand {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(150); opacity: 1; }
        }
        .animate-blackout {
          width: 50px; height: 50px; border-radius: 50%; background-color: #000;
          position: absolute; top: 50%; left: 50%; z-index: -1;
          animation: blackoutExpand 1.2s cubic-bezier(0.7, 0, 0.1, 1) forwards;
        }

        @keyframes spotifyJam {
          0% { transform: translateY(0) scale(1); }
          12% { transform: translateY(-20px) scale(1); }
          24% { transform: translateY(0) scale(1); }
          36% { transform: translateY(-20px) scale(1); }
          48% { transform: translateY(0) scale(1); }
          60% { transform: translateY(-25px) scale(1.05); } 
          72% { transform: translateY(0) scale(1); }
          82% { transform: translateY(8px) scale(0.95); } 
          100% { transform: translateY(250px) scale(0.3) rotate(45deg); opacity: 0; } 
        }
        .animate-spotify-jam { animation: spotifyJam 1.5s ease-in-out forwards; }
        
        @keyframes spotifyIconPulse {
          0% { transform: scale(1); color: inherit; }
          12% { transform: scale(1.3); color: #1DB954; }
          24% { transform: scale(1); color: inherit; }
          36% { transform: scale(1.3); color: #1DB954; }
          48% { transform: scale(1); color: inherit; }
          60% { transform: scale(1.5); color: #1DB954; }
          100% { transform: scale(1); color: #1DB954; }
        }
        .animate-spotify-icon { animation: spotifyIconPulse 1.5s ease-in-out forwards; }
      `}</style>

            <div className={`fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto transition-all ${githubState === "blackout" ? "z-[9999]" : "z-40"}`}>
                {SOCIALS.map(({ id, icon: Icon, href, label }, idx) => {
                    const isDiscord = id === "discord";
                    const isLinkedIn = id === "linkedin";
                    const isGithub = id === "github";
                    const isSpotify = id === "spotify";

                    const isLinkedInMissing = isLinkedIn && linkedInState !== "idle";
                    const isGithubActive = isGithub && githubState === "blackout";
                    const isSpotifyJamming = isSpotify && spotifyState === "jamming";
                    const isSpotifyMissing = isSpotify && spotifyState === "hidden";

                    const isActionActive = (isDiscord && copied) || isLinkedInMissing || isGithubActive || isSpotifyJamming || isSpotifyMissing;

                    return (
                        <div key={label} className="relative">
                            <Link
                                href={href}
                                aria-label={label}
                                onClick={
                                    isDiscord ? handleDiscordClick :
                                        isLinkedIn ? (e) => handleLinkedInClick(e, href) :
                                            isGithub ? (e) => handleGithubClick(e, href) :
                                                isSpotify ? (e) => handleSpotifyClick(e, href) : undefined
                                }
                                className={`
                  relative z-10 
                  ${baseButtonClasses}
                  
                  /* Přidáme příletovou animaci POUZE když se na tlačítko nekliklo. Jinak použijeme čistou průhlednost opacity-100, abychom zrušili konflikt s CSS animation */
                  ${!isActionActive ? 'social-fly hover:text-white hover:bg-white/20 hover:scale-110 transition-colors duration-300' : 'opacity-100'}
                  
                  ${isDiscord && copied ? "animate-pop text-violet-400 bg-white/20 border-violet-400/50" : ""}
                  ${(isLinkedInMissing || isSpotifyMissing) ? "opacity-0 scale-50 pointer-events-none transition-all duration-[600ms] ease-out" : ""} 
                  ${isGithubActive ? "animate-github-spin pointer-events-none" : ""}
                  ${isSpotifyJamming ? "animate-spotify-jam pointer-events-none bg-white/20 border-[#1DB954]/50" : ""}
                `}
                                style={{
                                    animationDelay: isActionActive ? "0s" : `${0.9 + idx * 0.18}s`
                                }}
                            >
                                <Icon size={18} className={`sm:text-[20px] ${isSpotifyJamming ? "animate-spotify-icon" : ""}`} />
                            </Link>

                            {isDiscord && copied && (
                                <>
                                    <div className="absolute left-1/2 top-0 pointer-events-none z-20 animate-text-float font-baloo font-bold text-violet-400 text-sm whitespace-nowrap drop-shadow-md">
                                        Copied!
                                    </div>
                                    <div className="absolute left-1/2 top-1/2 pointer-events-none z-0">
                                        {[...Array(8)].map((_, i) => {
                                            const angle = (i * 45 * Math.PI) / 180;
                                            const tx = Math.cos(angle) * 35;
                                            const ty = Math.sin(angle) * 35;
                                            const colors = ['#a78bfa', '#34d399', '#f472b6', '#60a5fa'];
                                            return (
                                                <div
                                                    key={i}
                                                    className="confetti-dot absolute left-0 top-0 w-1.5 h-1.5 rounded-full"
                                                    style={{
                                                        backgroundColor: colors[i % colors.length],
                                                        '--tx': `${tx}px`,
                                                        '--ty': `${ty}px`,
                                                    } as React.CSSProperties}
                                                />
                                            );
                                        })}
                                    </div>
                                </>
                            )}

                            {isLinkedIn && linkedInState === "slicing" && (
                                <div className="absolute inset-0 z-20 pointer-events-none">
                                    <div className="absolute left-1/2 top-1/2 w-[150%] h-[2px] bg-white shadow-[0_0_10px_#fff] animate-slash" />
                                    <div className={`absolute inset-0 ${baseButtonClasses} animate-slice-top text-[#0a66c2] bg-white/20 border-white/40`} style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}>
                                        <Icon size={18} className="sm:text-[20px]" />
                                    </div>
                                    <div className={`absolute inset-0 ${baseButtonClasses} animate-slice-bottom text-[#0a66c2] bg-white/20 border-white/40`} style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}>
                                        <Icon size={18} className="sm:text-[20px]" />
                                    </div>
                                </div>
                            )}

                            {isGithubActive && (
                                <div className="animate-blackout shadow-[0_0_80px_40px_#000] pointer-events-none" />
                            )}
                        </div>
                    );
                })}
            </div>
        </>
    );
}