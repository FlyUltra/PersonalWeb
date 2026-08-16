import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen w-full bg-zinc-950 text-zinc-300 font-sans flex items-center justify-center px-6">
            <div className="w-full max-w-lg">
                <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#1e1e1e]">
                    <div className="h-10 bg-zinc-900 flex items-center px-4 relative border-b border-white/5">
                        <div className="flex gap-2">
                            <span className="w-3.5 h-3.5 rounded-full bg-red-500" />
                            <span className="w-3.5 h-3.5 rounded-full bg-yellow-500" />
                            <span className="w-3.5 h-3.5 rounded-full bg-green-500" />
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] text-zinc-500 tracking-wider">
                            guest@liumy-terminal: ~
                        </div>
                    </div>
                    <div className="p-6 font-mono text-sm text-emerald-400 space-y-1">
                        <p>
                            <span className="text-emerald-500">guest@portfolio:~$</span> cd{" "}
                            {"<requested-page>"}
                        </p>
                        <p className="text-red-400">Error 404: No such file or directory</p>
                        <p className="text-zinc-500">
                            The page you were looking for could not be found.
                        </p>
                    </div>
                </div>

                <div className="mt-10 text-center">
                    <p className="text-6xl sm:text-7xl font-extrabold text-white tracking-tight mb-3">
                        404
                    </p>
                    <p className="text-zinc-400 mb-8">This route doesn&apos;t exist (yet).</p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 font-mono text-emerald-400 text-sm font-bold bg-emerald-950/30 border border-emerald-500/30 rounded-md px-5 py-2.5 hover:bg-emerald-900/50 hover:border-emerald-400 transition-all"
                    >
                        <span>{">_"}</span> Return home
                    </Link>
                </div>
            </div>
        </main>
    );
}
