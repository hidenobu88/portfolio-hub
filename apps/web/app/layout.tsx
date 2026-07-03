import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio Hub",
  description: "自作アプリを集約したポートフォリオ集約サイト",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="app-bg relative min-h-screen font-sans">
        <div className="app-glow" />
        <div className="relative z-10">
          {children}
          <footer className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
            <div className="mx-auto mb-6 h-px w-full max-w-md bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            © {new Date().getFullYear()} Portfolio Hub
          </footer>
        </div>
      </body>
    </html>
  );
}
