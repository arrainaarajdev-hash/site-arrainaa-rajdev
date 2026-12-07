import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center md:px-6">
      <p className="mb-6 text-7xl" aria-hidden>
        🐈
      </p>
      <h1 className="font-display text-5xl font-semibold">Leo knocked this page off the table.</h1>
      <p className="text-ink/75 mt-6 text-xl">
        It isn&apos;t here, but something better is waiting. Stay delusionally optimistic.
      </p>
      <Link
        href="/"
        className="mt-10 inline-block rounded-full border-2 border-ink bg-coral px-6 py-3 font-semibold text-white shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-0.5"
      >
        Take me home
      </Link>
    </div>
  );
}
