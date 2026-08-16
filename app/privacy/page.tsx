import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "How this website handles personal data: what is processed, why, and your rights under the GDPR.",
    robots: { index: true, follow: true },
};

const LAST_UPDATED = "August 8, 2026";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen w-full bg-zinc-950 text-zinc-300 font-sans">
            <div className="max-w-3xl mx-auto px-6 sm:px-10 py-20">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-violet-400 transition-colors mb-12"
                >
                    <span aria-hidden>←</span> Back to home
                </Link>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                    Privacy Policy
                </h1>
                <p className="text-sm text-zinc-500 font-mono mb-12">
                    Last updated: {LAST_UPDATED}
                </p>

                <div className="space-y-10 leading-relaxed text-[15px]">
                    <section>
                        <p>
                            This website (<span className="text-zinc-200">filipzeman.dev</span>) is a
                            personal portfolio. It is designed to be privacy-friendly: it does not use
                            cookies, does not run analytics or advertising trackers, and does not ask you
                            to submit any forms. This page explains the limited data that is processed
                            when you visit, in line with the EU General Data Protection Regulation (GDPR).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">1. Who is responsible</h2>
                        <p>
                            The controller responsible for this website is:
                        </p>
                        <ul className="mt-3 space-y-1 text-zinc-400">
                            <li>Filip Zeman (Liumy)</li>
                            <li>Pardubice, Czech Republic</li>
                            <li>
                                Email:{" "}
                                <a
                                    href="mailto:filip.zeman@liumy.cz"
                                    className="text-violet-400 hover:text-white transition-colors"
                                >
                                    filip.zeman@liumy.cz
                                </a>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">2. What data is processed</h2>
                        <p>
                            When you open this website, the hosting provider automatically records standard
                            server access logs. These may include your IP address, the date and time of the
                            request, the pages requested, the referring page, and your browser and operating
                            system. This is technically necessary to deliver the site and to keep it secure
                            and stable.
                        </p>
                        <p className="mt-3">
                            The site itself sets{" "}
                            <span className="text-zinc-200">no cookies</span> and uses{" "}
                            <span className="text-zinc-200">no analytics or tracking</span>. If you choose to
                            contact me by email (for example via the address above), the content of your
                            message and your email address are processed solely to respond to you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">3. Legal basis &amp; retention</h2>
                        <p>
                            Server logs are processed on the basis of a legitimate interest (Art. 6(1)(f)
                            GDPR) in operating a secure and functioning website, and are kept only for as
                            long as needed for that purpose before being deleted or anonymized by the host.
                            Email correspondence is processed to handle your enquiry (Art. 6(1)(b)/(f) GDPR)
                            and kept only as long as necessary for that purpose.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">4. Third parties</h2>
                        <p>
                            The website is served by a hosting provider that processes the technical access
                            data described above on my behalf. Fonts are self-hosted and served from this
                            site, so no requests are made to third-party font services while you browse.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">5. Your rights</h2>
                        <p>
                            Under the GDPR you have the right to access your personal data and to request its
                            rectification or erasure, to restrict or object to its processing, and to data
                            portability where applicable. You also have the right to lodge a complaint with a
                            supervisory authority, in the Czech Republic, the Office for Personal Data
                            Protection (Úřad pro ochranu osobních údajů). To exercise any of these rights,
                            contact me at{" "}
                            <a
                                href="mailto:filip.zeman@liumy.cz"
                                className="text-violet-400 hover:text-white transition-colors"
                            >
                                filip.zeman@liumy.cz
                            </a>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-white mb-3">6. Changes to this policy</h2>
                        <p>
                            This policy may be updated as the website evolves. The date at the top reflects
                            the most recent revision.
                        </p>
                    </section>

                    <p className="text-xs text-zinc-600 pt-6 border-t border-white/5">
                        This page is provided for general information and does not constitute legal advice.
                    </p>
                </div>
            </div>
        </main>
    );
}
