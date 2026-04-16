"use client";
import { useState, useEffect } from "react";
import { User, Camera, Settings, LogOut, ChevronRight, Star } from "lucide-react";
import api from "@/lib/api";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  if (!user) return <div className="p-10 text-center font-bold">Yükleniyor...</div>;

  return (
    <main className="min-h-screen bg-white pb-24">
      {/* Üst Kısım / Header */}
      <div className="p-8 flex justify-between items-center">
        <h1 className="text-3xl font-black tracking-tighter text-slate-900">PROFİL</h1>
        <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all">
          <Settings size={24} />
        </button>
      </div>

      {/* Profil Kartı */}
      <div className="px-8 flex flex-col items-center">
        <div className="relative">
          <div className="w-32 h-32 bg-slate-100 rounded-[40px] flex items-center justify-center overflow-hidden border-4 border-white shadow-xl shadow-slate-100">
            {user.profileImage ? (
              <img src={user.profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User size={48} className="text-slate-300" />
            )}
          </div>
          <button className="absolute -bottom-2 -right-2 p-3 bg-blue-600 text-white rounded-2xl shadow-lg border-4 border-white">
            <Camera size={18} />
          </button>
        </div>

        <h2 className="mt-6 text-2xl font-black text-slate-900">{user.name}</h2>
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-1">Software Developer</p>
        
        <div className="flex items-center gap-1 mt-3 px-4 py-1.5 bg-yellow-50 text-yellow-600 rounded-full">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-black">4.9 / 5.0</span>
        </div>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-3 gap-4 px-8 mt-10">
        {[
          { label: "EŞLEŞME", val: "12" },
          { label: "İŞLEM", val: "48" },
          { label: "PUAN", val: "94" }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-50 p-4 rounded-3xl text-center">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-xl font-black text-slate-900 mt-1">{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Hakkında & Yetenekler */}
      <section className="px-8 mt-10 space-y-8">
        <div>
          <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-3">Hakkımda</h3>
          <p className="text-slate-600 text-sm leading-relaxed font-medium">
            Modern arayüzler tasarlamayı ve kullanıcı dostu mobil uygulamalar geliştirmeyi seviyorum. Joby üzerinde yeni projeler arıyorum.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-3">Yetenekler</h3>
          <div className="flex flex-wrap gap-2">
            {['React Native', 'Next.js', 'UI Design', 'Node.js'].map(skill => (
              <span key={skill} className="px-4 py-2 bg-slate-900 text-white text-[11px] font-bold rounded-xl shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Menü Seçenekleri */}
        <div className="space-y-3 pt-4">
          <button className="w-full p-5 bg-slate-50 rounded-3xl flex items-center justify-between group hover:bg-slate-100 transition-all">
            <span className="font-bold text-slate-700">Hesap Ayarları</span>
            <ChevronRight size={20} className="text-slate-300 group-hover:text-slate-900" />
          </button>
          
          <button 
            onClick={() => { localStorage.clear(); window.location.href="/login"; }}
            className="w-full p-5 bg-red-50 text-red-500 rounded-3xl flex items-center justify-between group hover:bg-red-500 hover:text-white transition-all"
          >
            <span className="font-bold">Çıkış Yap</span>
            <LogOut size={20} />
          </button>
        </div>
      </section>
    </main>
  );
}