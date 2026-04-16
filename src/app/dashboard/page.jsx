"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import { Plus, Briefcase, Users, Trash2, ChevronRight, logOut, LogOut, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function EmployerDashboard() {
  const [myJobs, setMyJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", company: "", description: "" });
  const router = useRouter();

  useEffect(() => {
    fetchMyJobs();
    const user = localStorage.getItem("user");
    if (!user) {
      window.location.href = "/login";
    }
  }, []);

  const fetchMyJobs = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const res = await api.get(`/jobs/user-jobs/${user.id}`);
    setMyJobs(res.data);
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    await api.post("/jobs", { ...newJob, employerId: user.id, company: user.companyName || "Şirketim" });
    setNewJob({ title: "", company: "", description: "" });
    setShowForm(false);
    fetchMyJobs();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login"; // router.push bazen state'i tam temizlemez, en garanti yol budur.
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-2xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black italic tracking-tighter text-slate-900 uppercase">Joby.</h1>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Yönetim Paneli</p>
          </div>

          <div className="flex items-center gap-3">
            {/* MESAJLAR BUTONU - BURAYA EKLENDİ */}
            <button
              onClick={() => router.push("/matches")}
              className="p-4 bg-white border border-slate-100 text-slate-400 hover:text-blue-600 rounded-2xl transition-all shadow-sm flex items-center justify-center"
              title="Mesajlar"
            >
              <MessageCircle size={20} />
            </button>

            <button
              onClick={logout}
              className="p-4 bg-white border border-slate-100 text-slate-400 hover:text-red-500 rounded-2xl transition-all shadow-sm flex items-center justify-center"
              title="Çıkış Yap"
            >
              <LogOut size={20} />
            </button>

            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-slate-900 text-white p-4 rounded-2xl hover:scale-105 transition-all shadow-lg shadow-slate-200 flex items-center justify-center"
            >
              {showForm ? <X size={24} /> : <Plus size={24} />}
            </button>
          </div>
        </header>

        {/* Yeni İlan Ekleme Formu */}
        {showForm && (
          <form onSubmit={handleCreateJob} className="bg-white p-8 rounded-[40px] shadow-xl mb-10 border border-slate-100 space-y-4">
            <h2 className="font-black text-xl mb-4">YENİ İLAN YAYINLA</h2>
            <input
              type="text" placeholder="Pozisyon Başlığı (Örn: React Developer)"
              className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
              required
            />
            <textarea
              placeholder="İş Açıklaması..."
              className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 h-32"
              onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
              required
            />
            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black">YAYINLA</button>
          </form>
        )}

        {/* Mevcut İlanlar Listesi */}
        <div className="space-y-4">
          <h2 className="font-black text-slate-400 text-sm uppercase tracking-widest ml-2">Senin İlanların</h2>
          {myJobs.length === 0 && <p className="text-slate-400 italic p-10 text-center">Henüz ilan açmadın.</p>}

          {myJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-[30px] shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{job.title}</h3>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase">
                    <Users size={14} />
                    {job.applicants?.length || 0} Başvuru
                  </div>
                </div>
              </div>
              <button
                onClick={() => router.push(`/manage-applicants/${job._id}`)}
                className="p-3 bg-slate-900 text-white rounded-xl opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2"
              >
                <span className="text-xs font-bold">İncele</span>
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}