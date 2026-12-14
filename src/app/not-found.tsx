import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">Seite nicht gefunden</h1>
      <p className="text-zinc-600">
        Diese Seite gibt es nicht (mehr). <Link href="/" className="underline">Zur Startseite</Link>
      </p>
    </main>
  );
}
