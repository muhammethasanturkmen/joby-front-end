"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, Sparkles, Zap, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-black italic tracking-tighter text-slate-900">JOBY.</h1>
        <Link 
          href="/login" 
          className="font-bold text-sm uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
        >
          Giriş Yap
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-10 pb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6"
        >
          <Sparkles size={14} />
          İş Arayışında Yeni Nesil Deneyim
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8"
        >
          KAYDIR, <br /> 
          <span className="text-blue-600">EŞLEŞ</span> VE <br /> 
          ÇALIŞMAYA BAŞLA.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-md text-slate-400 font-medium text-lg mb-10"
        >
          Sıkıcı formları ve uzun bekleme sürelerini unut. Tinder mantığıyla hayalindeki işi veya adayı saniyeler içinde bul.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-sm"
        >
          <Link 
            href="/login" 
            className="flex-1 bg-slate-900 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-blue-600 hover:scale-105 transition-all shadow-xl shadow-slate-200"
          >
            Hemen Başla
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-slate-100">
        <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">© 2026 JOBY PROJECT. TÜM HAKLARI SAKLIDIR.</p>
      </footer>
    </main>
  );
}