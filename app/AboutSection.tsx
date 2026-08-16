"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SKILLS = [
    { label: "Backend Engineering (Go, Java, Python)", value: 95 },
    { label: "System Architecture & Databases", value: 90 },
    { label: "Game Server Infrastructure", value: 95 },
    { label: "Frontend & UI (TypeScript, Next.js)", value: 75 },
];

export default function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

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
            { threshold: 0.25 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef} id={"aboutme"}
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
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          font-extrabold text-white select-none pointer-events-none
          whitespace-nowrap leading-none tracking-tighter
          text-[22cqw] lg:text-[15cqw]
          transition-opacity duration-1000 ease-out delay-100
          ${visible ? "opacity-5" : "opacity-0"}
        `}
            >
                ABOUT
            </h2>

            <div
                aria-hidden
                className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#4c1d95] to-[#2e1065] opacity-30 blur-[100px] pointer-events-none"
            />

            <div
                aria-hidden
                className={`
          absolute right-0 top-0 h-full w-[55%] pointer-events-none select-none
          [mask-image:linear-gradient(to_right,transparent,black_35%)]
          transition-opacity duration-[1400ms] ease-out delay-200
          ${visible ? "opacity-90" : "opacity-0"}
        `}
            >
                <Image
                    src="/about-silhouette-final.png"
                    alt=""
                    fill
                    className="object-contain object-right"
                    sizes="55vw"
                />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 py-24 sm:py-32">
                <div className="flex flex-col gap-10 max-w-[620px]">

                    <div
                        className={`
              transition-all duration-[800ms] ease-out delay-[250ms]
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
                    >
                        <h3 className="font-baloo font-extrabold text-white text-[7cqw] sm:text-3xl md:text-4xl leading-[1.15] mt-3 mb-5">
                            What about{" "}
                            <span className="text-violet-400">me?</span>
                        </h3>
                        <p className="font-space text-white/80 text-sm sm:text-base leading-relaxed">
                            I'm a 19-year-old Software Engineer, Creative Director and Founder from Pardubice, Czech Republic. <br/>
                            Currently, I balance completing my computer science studies at a private distance school in Prague with co-running the digital agency Liumy alongside my brother. Beyond that, I dive into various side projects, whether that involves designing custom multi-language backend systems or tinkering with things like Myhle and the BeeLand network.
                        </p>
                    </div>

                    <div
                        className={`
              flex flex-col gap-4
              transition-all duration-[800ms] ease-out delay-[400ms]
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
                    >
                        {SKILLS.map((skill) => (
                            <div key={skill.label}>
                                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-space text-white/90 text-xs sm:text-sm font-medium">
                    {skill.label}
                  </span>
                                    <span className="font-space text-violet-400 text-xs sm:text-sm font-semibold">
                    {skill.value}%
                  </span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-300 transition-[width] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                                        style={{ width: visible ? `${skill.value}%` : "0%" }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div
                        className={`
              flex gap-8 sm:gap-12 pt-2
              transition-all duration-[800ms] ease-out delay-[550ms]
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
                    >
                        <div>
                            <p className="font-extrabold text-white text-3xl sm:text-4xl leading-none">
                                7+
                            </p>
                            <p className="font-space text-white/60 text-xs uppercase tracking-wider mt-1.5 font-semibold">
                                Years of Experience
                            </p>
                        </div>
                        <div>
                            <p className="font-extrabold text-violet-400 text-3xl sm:text-4xl leading-none">
                                40+
                            </p>
                            <p className="font-space text-white/60 text-xs uppercase tracking-wider mt-1.5 font-semibold">
                                Projects Shipped
                            </p>
                        </div>
                        <div>
                            <p className="font-extrabold text-white text-3xl sm:text-4xl leading-none">
                                210+
                            </p>
                            <p className="font-space text-white/60 text-xs uppercase tracking-wider mt-1.5 font-semibold">
                                Commissions Shipped
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}