import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center px-6 text-center gap-6">
      <Link
        href="/"
        className="font-cursive text-4xl sm:text-5xl text-[#E01936]"
      >
        Lilish Beauty Empire
      </Link>
      <p className="text-xs uppercase tracking-[0.3em] text-white/70">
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
