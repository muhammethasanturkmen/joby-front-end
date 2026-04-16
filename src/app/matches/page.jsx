"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { MessageSquare, ArrowLeft, User } from "lucide-react";

export default function MatchesPage() {
  const [matches, setMatches] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return router.push("/login");
    
    api.get(`/jobs/my-matches/${user.id}`).then((res) => {
      setMatches(res.data);
    });
  }, []);

  return (
    <main className="min-h-screen bg-white p-6">
      <header className="flex items-center gap-4 mb-10">
        <button onClick={() => router.back()} className="p-3 bg-slate-50 rounded-2xl text-slate-400">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-black italic tracking-tighter text-slate-900">EŞLEŞMELER.</h1>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {matches.length === 0 && (
          <p className="text-center text-slate-400 mt-20 font-bold uppercase tracking-widest text-xs">Henüz bir eşleşme yok. <br/> Kaydırmaya devam et! ✨</p>
        )}
        
        {matches.map((match) => (
          <div 
            key={match._id}
            onClick={() => router.push(`/chat/${match._id}`)}
            className="flex items-center justify-between p-5 bg-slate-50 rounded-[30px] border border-slate-100 cursor-pointer hover:bg-blue-50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{match.title}</h3>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-tighter">Sohbete Başla</p>
              </div>
            </div>
            <div className="p-3 bg-white rounded-xl shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
              <MessageSquare size={18} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}