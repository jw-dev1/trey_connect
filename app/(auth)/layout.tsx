import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      {/* Top bar */}
      <header className="w-full py-4 px-6 border-b border-[var(--border)]">
        <Link href="/" className="flex items-center gap-2 w-fit mx-auto">
          <Image src="/Logo.png" alt="Trey Connect" width={40} height={40} />
          <span className="text-[var(--foreground)] font-bold text-xl tracking-tight">
            TREY <span className="text-[var(--accent)]">CONNECT</span>
          </span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center w-full px-4 py-8">
        {children}
      </main>

      <footer className="py-4 text-center text-xs text-[var(--foreground-secondary)]">
        © {new Date().getFullYear()} Trey Connect. All rights reserved.
      </footer>
    </div>
  );
}