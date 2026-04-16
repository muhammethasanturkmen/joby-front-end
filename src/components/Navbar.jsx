"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, User, Briefcase } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  // Aktif linkleri kontrol etmek için yardımcı fonksiyon
  const isActive = (path) => pathname === path;

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/80 backdrop-blur-xl border border-slate-100 py-4 px-8 rounded-[32px] shadow-2xl shadow-slate-200 z-50">
      <ul className="flex justify-between items-center">
        <li>
          <Link href="/feed" className={`flex flex-col items-center gap-1 transition-all ${isActive('/feed') ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
            <Briefcase size={22} strokeWidth={isActive('/feed') ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-tighter">İşler</span>
          </Link>
        </li>
        
        <li>
          <Link href="/matches" className={`flex flex-col items-center gap-1 transition-all ${isActive('/matches') || pathname.includes('/chat') ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
            <MessageCircle size={22} strokeWidth={isActive('/matches') ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Mesajlar</span>
          </Link>
        </li>

        <li>
          <Link href="/profile" className={`flex flex-col items-center gap-1 transition-all ${isActive('/profile') ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}>
            <User size={22} strokeWidth={isActive('/profile') ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-tighter">Profil</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}