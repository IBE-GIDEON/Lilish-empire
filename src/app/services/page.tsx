import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="fixed inset-0 flex h-[100dvh] w-full flex-col items-center justify-center gap-6 overflow-hidden overscroll-none bg-black px-5 py-12 text-center text-white select-none">
      <Link
        href="/"
        className="font-cursive text-[clamp(2.25rem,8vw,3.5rem)] leading-tight text-[#E01936]"
      >
        Lilish Beauty Empire
      </Link>
      <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-white/70">
        Services — Coming Next
      </p>
      <Link
        href="/"
        className="border border-[#E01936] px-6 py-3 text-xs uppercase tracking-[0.24em] text-white transition-colors hover:bg-[#E01936]"
      >
        Back
      </Link>
    </main>
  );
}
