import Link from "next/link";
import { usePathname } from "next/navigation"; // Active style dikhane ke liye

export default function Sidebar() {
  const pathname = usePathname(); // Pata lagayega ki user abhi kis page par hai

  // Saare navigation routes ki list
  const navItems = [
    { name: "💬 AI Chat", href: "/dashboard/chat" },
    { name: "📝 Quiz Generator", href: "/dashboard/quiz" },
    { name: "📚 Notes Generator", href: "/dashboard/notes" },
    { name: "🗺️ Roadmap Generator", href: "/dashboard/roadmap" },
    { name: "🃏 Flashcards", href: "/dashboard/flashcards" },
    { name: "🕒 Chat History", href: "/dashboard/history" },
  ];

  return (
    <aside className="w-64 bg-[#161b22] border-r border-gray-800 p-6 h-screen flex flex-col gap-6">
      <div className="font-bold text-xl text-[#00f0ff] tracking-wide">🧠 AI Hub Dashboard</div>
      
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          // Check karein ki kya yeh link abhi open hai
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full text-left p-3 rounded-xl text-sm font-semibold transition flex items-center ${
                isActive
                  ? "bg-[#00f0ff] text-black shadow-lg shadow-cyan-500/10" // Active style
                  : "text-gray-300 hover:bg-gray-800 hover:text-white" // Normal style
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
