import { SiteHeader } from "@/components/site-header";
import { Dashboard } from "@/components/dashboard";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 px-4 py-2 bg-cyan-500 text-black font-bold rounded-md"
      >
        Saltar al contenido
      </a>

      <div className="flex flex-col w-full">
        <SiteHeader />

        <div id="main-content">
          <Dashboard />
        </div>

        <footer className="py-8 text-center text-xs text-gray-700 font-mono">
          <p>© 2026 SNAVE CLOUD SYSTEM. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </>
  );
}
