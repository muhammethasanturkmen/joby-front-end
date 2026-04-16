"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { User, Lock, Mail, Briefcase, Building } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true); // Giriş mi Kayıt mı?
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // Varsayılan: İş Arayan
  });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? "/auth/login" : "/auth/register";
    
    try {
      const res = await api.post(endpoint, formData);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      // Role göre yönlendirme
      if (res.data.user.role === "employer") {
        router.push("/dashboard"); // İşveren paneli
      } else {
        router.push("/feed"); // İş arayan ilan akışı
      }
    } catch (err) {
      alert(err.response?.data?.msg || "Bir hata oluştu!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-10 border border-slate-100">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black italic tracking-tighter text-slate-900">JOBY.</h1>
          <p className="text-slate-400 font-bold text-sm mt-2 uppercase tracking-widest">
            {isLogin ? "Tekrar Hoş Geldin" : "Aramıza Katıl"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-4 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Ad Soyad"
                className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-4 text-slate-400" size={20} />
            <input
              type="email"
              placeholder="E-posta"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-4 text-slate-400" size={20} />
            <input
              type="password"
              placeholder="Şifre"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          {!isLogin && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: "user" })}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                  formData.role === "user" ? "border-blue-500 bg-blue-50 text-blue-600" : "border-slate-100 text-slate-400"
                }`}
              >
                <Briefcase size={24} />
                <span className="text-xs font-bold">İŞ ARIYORUM</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: "employer" })}
                className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                  formData.role === "employer" ? "border-blue-500 bg-blue-50 text-blue-600" : "border-slate-100 text-slate-400"
                }`}
              >
                <Building size={24} />
                <span className="text-xs font-bold">İŞVERENİM</span>
              </button>
            </div>
          )}

          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black mt-6 hover:bg-blue-600 transition-all shadow-lg shadow-slate-200">
            {isLogin ? "GİRİŞ YAP" : "KAYIT OL"}
          </button>
        </form>

        <p className="text-center mt-8 text-slate-400 font-semibold text-sm">
          {isLogin ? "Hesabın yok mu?" : "Zaten üye misin?"}{" "}
          <span
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Şimdi Kaydol" : "Giriş Yap"}
          </span>
        </p>
      </div>
    </div>
  );
}