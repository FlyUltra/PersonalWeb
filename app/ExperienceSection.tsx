"use client";

import { useEffect, useRef, useState } from "react";

const WORK_EXPERIENCE = [
    {
        role: "Creative Director & Co-Owner",
        company: "Liumy",
        period: "Nov 2025 – Present",
        type: "Full-time · Pardubice",
        current: true,
        points: [
            "Complete project lifecycle from UX/UI concept to end-to-end development",
            "Architecture and leading the brand's technical direction",
            "Docker, modern CMS, CI/CD pipelines, and cloud infrastructure",
        ],
    },
    {
        role: "Co-Founder & Head of Development",
        company: "BeeLand.cz",
        period: "Mar 2026 – Present",
        type: "Freelance · Remote",
        current: true,
        points: [
            "Leading the technological direction and the entire dev team",
            "Designing and building the core system for extreme loads",
            "Code review and quality standards across the team",
        ],
    },
    {
        role: "Founder & Lead Architect",
        company: "Market-Venue.com",
        period: "Aug 2025 – May 2026",
        type: "Part-time · Remote",
        current: false,
        points: [
            "Platform for financial market analysis and algorithmic strategies",
            "Designing data models and high-performance backend systems",
            "Internal tools for backtesting and market research",
        ],
    },
    {
        role: "Plugin Developer",
        company: "SpigotMC Pty. Ltd.",
        period: "Jan 2021 – Mar 2026",
        type: "Freelance · Remote · 5 yrs",
        current: false,
        points: [
            "Development and maintenance of plugins for Minecraft servers",
            "Modular architecture and optimization under load",
            "Custom game systems AI behavior, events, data management",
        ],
    },
    {
        role: "Founder",
        company: "Venteria",
        period: "Aug 2025 – Jan 2026",
        type: "Remote",
        current: false,
        points: [
            "Add-ons and game systems combining mechanics with economy",
            "Modular architecture portable across games",
        ],
    },
    {
        role: "Java Developer",
        company: "QPlay",
        period: "May 2023 – Dec 2023",
        type: "Remote",
        current: false,
        points: [
            "Contributing to the development of a large-scale multiplayer game server",
            "Implementing new features that enhance gameplay and user experience",
            "Collaborating with a team of developers to ensure high-quality code and performance",
        ],
    },
    {
        role: "Medior Java Developer & Junior Project Manager",
        company: "Forest",
        period: "Aug 2021 – Dec 2023",
        type: "Remote",
        current: false,
        points: [
            "This gave me core experience in Java and Spring Boot, as well as project management skills",
            "Leading a small team and coordinating tasks",
        ],
    },
];

const OTHER_EXPERIENCE = [
    {
        role: "Political Movement Member",
        company: "Political Party",
        period: "Nov 2024 – Aug 2026",
        type: "Volunteer",
        current: false,
        points: [
            "Active participation in local community initiatives and public event organization",
            "Assisting with strategic planning and communicating civic programs to the public",
        ],
    },
    {
        role: "Member of Parliament",
        company: "School Parliament",
        period: "Sep 2020 – Jun 2022",
        type: "Volunteer · 1 yr 10 mos",
        current: false,
        points: [
            "Representing student interests and engaging in active dialogue with school management",
            "Co-organizing school events and improving the student environment",
        ],
    },
    {
        role: "Teacher",
        company: "DevSchool",
        period: "Sep 2021 – Jun 2023",
        type: "Education",
        current: false,
        points: [
            "Teaching course for young enthusiasts focused on OOP and algorithmization fundamentals",
            "Advanced track focusing on Spigot API and Spring Boot after mastering Java fundamentals",
        ],
    },
];

export default function ExperienceSection() {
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
            { threshold: 0.1 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef} id={"experience"}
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
                PATH
            </h2>

            <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 py-24 sm:py-32">
                <div
                    className={`
            max-w-[620px] mb-16 sm:mb-24
            transition-all duration-[800ms] ease-out delay-[150ms]
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
                >
                    <h3 className="font-baloo font-extrabold text-white text-[7cqw] sm:text-3xl md:text-4xl leading-[1.15] mt-3 mb-5">
                        The path that brought me{" "}
                        <span className="text-violet-400">here.</span>
                    </h3>
                    <p className="font-space text-white/70 text-sm sm:text-base leading-relaxed">
                        From Minecraft plugins to leading development on multiple projects simultaneously / brick by brick.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

                    <div>
                        <h4
                            className={`
                                font-space text-white/90 uppercase tracking-widest text-sm mb-10
                                transition-all duration-[700ms] ease-out
                                ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
                            `}
                            style={{ transitionDelay: "200ms" }}
                        >
                            Work Experience
                        </h4>

                        <div className="relative pl-8 sm:pl-10">
                            {/* Vertical Line */}
                            <div
                                aria-hidden
                                className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-white/10"
                            />

                            <div className="flex flex-col gap-10 sm:gap-12">
                                {WORK_EXPERIENCE.map((job, idx) => (
                                    <div
                                        key={`${job.company}-${job.role}`}
                                        className={`
                                            relative
                                            transition-all duration-[700ms] ease-out
                                            ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
                                        `}
                                        style={{ transitionDelay: `${250 + idx * 100}ms` }}
                                    >
                                        {/* Timeline Dot */}
                                        <div
                                            className={`
                                                absolute -left-8 sm:-left-10 top-1.5
                                                h-[15px] w-[15px] rounded-full border-2
                                                ${
                                                job.current
                                                    ? "bg-violet-400 border-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.5)]"
                                                    : "bg-zinc-950 border-white/30"
                                            }
                                            `}
                                        />

                                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                                            <h4 className="font-baloo font-bold text-white text-lg sm:text-xl">
                                                {job.role}
                                            </h4>

                                        </div>

                                        <p className="font-space text-violet-400 text-sm font-medium mb-1">
                                            {job.company}
                                        </p>
                                        <p className="font-space text-white/50 text-xs sm:text-sm mb-3">
                                            {job.period} · {job.type}
                                        </p>

                                        <ul className="flex flex-col gap-1.5">
                                            {job.points.map((point, i) => (
                                                <li
                                                    key={i}
                                                    className="font-space text-white/75 text-sm leading-relaxed flex gap-2"
                                                >
                                                    <span className="text-violet-400 mt-1.5 h-1 w-1 rounded-full bg-violet-400 shrink-0" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4
                            className={`
                                font-space text-white/90 uppercase tracking-widest text-sm mb-10
                                transition-all duration-[700ms] ease-out
                                ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
                            `}
                            style={{ transitionDelay: "400ms" }}
                        >
                            Volunteering & Education
                        </h4>

                        <div className="relative pl-8 sm:pl-10">
                            <div
                                aria-hidden
                                className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-white/10"
                            />

                            <div className="flex flex-col gap-10 sm:gap-12">
                                {OTHER_EXPERIENCE.map((job, idx) => (
                                    <div
                                        key={`${job.company}-${job.role}`}
                                        className={`
                                            relative
                                            transition-all duration-[700ms] ease-out
                                            ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
                                        `}
                                        style={{ transitionDelay: `${450 + idx * 100}ms` }}
                                    >
                                        <div className="absolute -left-8 sm:-left-10 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-zinc-950 border-white/30" />

                                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                                            <h4 className="font-baloo font-bold text-white text-lg sm:text-xl">
                                                {job.role}
                                            </h4>
                                        </div>

                                        <p className="font-space text-violet-400 text-sm font-medium mb-1">
                                            {job.company}
                                        </p>
                                        <p className="font-space text-white/50 text-xs sm:text-sm mb-3">
                                            {job.period} · {job.type}
                                        </p>

                                        <ul className="flex flex-col gap-1.5">
                                            {job.points.map((point, i) => (
                                                <li
                                                    key={i}
                                                    className="font-space text-white/75 text-sm leading-relaxed flex gap-2"
                                                >
                                                    <span className="text-violet-400 mt-1.5 h-1 w-1 rounded-full bg-violet-400 shrink-0" />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}