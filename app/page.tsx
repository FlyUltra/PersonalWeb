"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AboutSection from "@/app/AboutSection";
import ProjectsSection from "@/app/ProjectsSection";
import ExperienceSection from "@/app/ExperienceSection";
import Navbar from "@/app/components/Navbar";
import Socials from "@/app/components/Socials";
import Footer from "@/app/components/Footer";

const MAIN_TEXT = "Software Engineer";
const SUB_TEXT = "Founder";
const WORD_A = "FILIP";
const WORD_B = "ZEMAN";


export default function HeroSection() {
  const [typedMain, setTypedMain] = useState("");
  const [typedSub, setTypedSub] = useState("");
  const [bgText, setBgText] = useState("");
  const timers = useRef<NodeJS.Timeout[]>([]);

  const addTimer = (t: NodeJS.Timeout) => {
    timers.current.push(t);
    return t;
  };

  useEffect(() => {
    let i = 0;
    const mainTimer = setInterval(() => {
      i++;
      setTypedMain(MAIN_TEXT.slice(0, i));
      if (i >= MAIN_TEXT.length) {
        clearInterval(mainTimer);
        let j = 0;
        const subTimer = addTimer(
            setInterval(() => {
              j++;
              setTypedSub(SUB_TEXT.slice(0, j));
              if (j >= SUB_TEXT.length) clearInterval(subTimer);
            }, 45)
        );
      }
    }, 55);
    addTimer(mainTimer);
    return () => timers.current.forEach(clearInterval);
  }, []);

  useEffect(() => {
    let i = 0;
    const typeA = setInterval(() => {
      i++;
      setBgText(WORD_A.slice(0, i));
      if (i >= WORD_A.length) {
        clearInterval(typeA);

        addTimer(
            setTimeout(() => {
              let j = WORD_A.length;
              const del = setInterval(() => {
                j--;
                setBgText(WORD_A.slice(0, j));
                if (j <= 0) {
                  clearInterval(del);

                  addTimer(
                      setTimeout(() => {
                        let k = 0;
                        const typeB = setInterval(() => {
                          k++;
                          setBgText(WORD_B.slice(0, k));
                          if (k >= WORD_B.length) clearInterval(typeB);
                        }, 140);
                        addTimer(typeB);
                      }, 350)
                  );
                }
              }, 90);
              addTimer(del);
            }, 1000)
        );
      }
    }, 140);
    addTimer(typeA);
    return () => timers.current.forEach(clearInterval);
  }, []);

  const mainDone = typedMain.length >= MAIN_TEXT.length;
  const subDone = typedSub.length >= SUB_TEXT.length;

  return (
      <main className="min-h-screen w-full bg-zinc-950 font-sans flex flex-col">
        <style>{`
        @keyframes zoomBreathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.09; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseRing {
          0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.25); }
          100% { box-shadow: 0 0 0 18px rgba(255,255,255,0); }
        }
        @keyframes flyInBounce {
          0%   { transform: translateX(-160px) rotate(-140deg) scale(0.4); opacity: 0; }
          55%  { transform: translateX(8px) rotate(20deg) scale(1.12); opacity: 1; }
          75%  { transform: translateX(-5px) rotate(-8deg) scale(0.94); }
          90%  { transform: translateX(2px) rotate(4deg) scale(1.02); }
          100% { transform: translateX(0) rotate(0deg) scale(1); opacity: 1; }
        }
        .fade-up { opacity: 0; animation: fadeUp 0.7s ease forwards; }
        .avatar-zoom { animation: zoomBreathe 6s ease-in-out infinite; transform-origin: bottom center; }
        .bg-breathe { opacity: 0.07; }
        .cursor-blink { animation: blink 0.85s step-start infinite; }
        .badge-pulse { animation: pulseRing 2.4s ease-out infinite; }
        .social-fly {
          opacity: 0;
          animation: flyInBounce 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

        <section
            className="
          relative w-full h-screen
          overflow-hidden
          bg-gradient-to-br from-[#4c1d95] to-[#2e1065]
          [container-type:inline-size]
        "
        >
          <h1
              aria-hidden
              className="
            bg-breathe font-extrabold text-white
            select-none pointer-events-none
            absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            whitespace-nowrap leading-none
            text-[25cqw] lg:text-[18cqw]
            tracking-tighter
          "
          >
            {bgText}
            <span className="cursor-blink">|</span>
          </h1>

          <div className="absolute inset-x-0 bottom-0 top-[10%] pointer-events-none z-10 avatar-zoom">
            <Image
                src="/hero.png"
                alt="Filip Zeman"
                fill
                priority
                className="object-contain object-bottom drop-shadow-2xl"
                sizes="(max-width: 640px) 100vw, 800px"
            />
          </div>


          <Socials/>
          <Navbar/>

          {/* Odznak pro kontakt – jemný pulzující prstenec */}
          <a
              href="mailto:filip.zeman@liumy.cz"
              className="
            badge-pulse fade-up
            group absolute right-[6%] top-[15%] md:top-[25%] z-30
            h-20 w-20 sm:h-28 sm:w-28 rounded-full bg-white
            flex flex-col items-center justify-center text-center
            font-bold text-violet-950 text-xs sm:text-sm leading-tight
            shadow-2xl hover:scale-110 transition-all duration-300
          "
              style={{ animationDelay: "0.45s" }}
          >
          <span className="text-lg sm:text-2xl -mb-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
            ↗
          </span>
            LET&apos;S
            <br />
            TALK
          </a>

          <h2
              className="
            absolute left-6 sm:left-10 bottom-[10%] z-20
            font-extrabold text-white
            text-[8cqw] sm:text-[4cqw] md:text-[3cqw]
            leading-[1.1] max-w-[60%] md:max-w-[45%]
            drop-shadow-lg
          "
          >
            {typedMain}
            {!mainDone && <span className="cursor-blink">|</span>}
            <br />
            <span className="text-violet-400">
            {typedSub}
              {mainDone && !subDone && <span className="cursor-blink">|</span>}
          </span>
          </h2>

          <div
              className="fade-up absolute right-6 sm:right-10 bottom-[10%] z-20 text-white text-right max-w-[45%] sm:max-w-[35%]"
              style={{ animationDelay: "0.55s" }}
          >
            <p className="font-space text-[3cqw] sm:text-sm md:text-base leading-relaxed opacity-90 mb-4 sm:mb-6 font-medium text-balance drop-shadow-md">
              Engineering is simply shaking hands with tomorrow. Let's build, no time to waste.
            </p>
            <div className="flex justify-end gap-4 sm:gap-8">
              <div className="text-right">
                <p className="font-extrabold text-[6cqw] sm:text-3xl md:text-4xl leading-none text-white">
                  7+
                </p>
                <p className="text-[2.5cqw] sm:text-xs opacity-70 mt-1 uppercase tracking-wider font-semibold">
                  Years of Experience
                </p>
              </div>
              <div className="text-right">
                <p className="font-extrabold text-[6cqw] sm:text-3xl md:text-4xl leading-none text-violet-400">
                  2 000+
                </p>
                <p className="text-[2.5cqw] sm:text-xs opacity-70 mt-1 uppercase tracking-wider font-semibold">
                  Commits
                </p>
              </div>
            </div>
          </div>
        </section>
        <AboutSection/>
        <ProjectsSection/>
        <ExperienceSection/>
        <Footer/>
      </main>
  );
}