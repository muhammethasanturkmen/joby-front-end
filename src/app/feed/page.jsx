"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import SwipeCard from "@/components/SwipeCard";
import { LogOut, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function FeedPage() {
  const [jobs, setJobs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) return router.push("/login");
    setUser(savedUser);
    const user = localStorage.getItem("user");
    if (!user) {
      window.location.href = "/login";
    }

    // İlanları getir
    api.get(`/jobs/feed/${savedUser.id}`).then((res) => {
      setJobs(res.data);
    });
  }, []);

  const handleSwipe = async (direction, job) => {
    if (direction === "right") {
      // Sağa kaydırma = Backend'e başvuru gönder
      await api.patch(`/jobs/${job._id}/swipe-right`, {
        userId: user.id,
        userName: user.name
      });
    }
    // Bir sonraki karta geç
    setCurrentIndex((prev) => prev + 1);
  };

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center p-6">
      {/* Üst Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-10 mt-4">
        <button
          onClick={logout}
          className="p-4 bg-slate-50 rounded-[22px] text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all border border-transparent hover:border-red-100"
        >
          <LogOut size={20} />
        </button>

        <h1 className="text-3xl font-black italic tracking-tighter text-slate-900">JOBY.</h1>

        <button
          onClick={() => router.push("/matches")}
          className="p-4 bg-slate-50 rounded-[22px] text-slate-400 hover:text-blue-500 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
        >
          <MessageCircle size={20} />
        </button>
      </div>

      {/* Kart Alanı */}
      <div className="relative w-full max-w-[360px] h-[540px]">
        {jobs.length > 0 && jobs.map((job, index) => (
          index >= currentIndex && (
            <SwipeCard
              key={job._id}
              job={job}
              isFront={index === currentIndex}
              onSwipe={(dir) => handleSwipe(dir, job)}
            />
          )
        )).reverse()}

        {/* Bittiğinde Gösterilecek Ekran */}
        {currentIndex >= jobs.length && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
            <div className="text-4xl mb-4">🙌</div>
            <h3 className="font-black text-slate-900 text-xl tracking-tight leading-none">TÜM İLANLARI<br />GÖRDÜN!</h3>
            <p className="text-slate-400 text-sm mt-4 font-bold uppercase tracking-widest">Yeni ilanlar için beklemede kal.</p>
          </div>
        )}
      </div>
    </main>
  );
}