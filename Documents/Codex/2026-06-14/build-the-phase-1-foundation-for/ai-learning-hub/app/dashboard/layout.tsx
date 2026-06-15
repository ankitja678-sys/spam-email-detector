"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Navigation items mapping definition
  const navItems = [
    { name: "💬 AI Chat", href: "/dashboard/chat" },
    { name: "📝 Quiz Generator", href: "/dashboard/quiz" },
    { name: "📚 Notes Generator", href: "/dashboard/notes" },
    { name: "🗺️ Roadmap Generator", href: "/dashboard/roadmap" },
    { name: "🃏 Flashcards", href: "/dashboard/flashcards" },
    { name: "🕒 Chat History", href: "/dashboard/history" },
  ];

  return (
    <div className="flex min-h-screen bg-[#0d1117] text-white">
      {/* 📁 FIXED LEFT SIDEBAR */}
      <aside className="w-64 bg-[#161b22] border-r border-gray-800 p-6 flex flex-col gap-6 shrink-0 h-screen sticky top-0">
        <div className="flex items-center gap-2 border-b border-gray-800 pb-4">
          <div className="bg-[#00f0ff] text-black p-1.5 rounded-lg font-bold text-sm">🧠</div>
          <span className="font-bold text-lg text-[#00f0ff] tracking-wide">AI Hub Hub</span>
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest px-2 font-bold mb-1">Tools</p>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`w-full text-left p-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center ${
                  isActive
                    ? "bg-[#00f0ff] text-black shadow-md shadow-cyan-500/10"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* 🖥️ RIGHT CONTENT SURFACE */}
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        {children}
      </main>
    </div>
  );
}
