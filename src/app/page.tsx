import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} – Neue Website in Arbeit` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">Neue Website in Arbeit</h1>
      <p className="max-w-md text-zinc-600">Hier entsteht die neue Website von FinPath.</p>
      <footer className="mt-8 text-sm">
        <Link href="/impressum">Impressum</Link> · <Link href="/datenschutz">Datenschutz</Link>
      </footer>
    </main>
  );
}
