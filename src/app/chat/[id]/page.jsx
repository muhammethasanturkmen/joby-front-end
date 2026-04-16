"use client";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import io from "socket.io-client";
import { Send, ArrowLeft, MoreHorizontal } from "lucide-react";
import api from "@/lib/api"; // API importu eklendiğinden emin ol

// Socket nesnesini dışarıda tutuyoruz ama useEffect içinde güvenli başlatıyoruz
let socket;

export default function ChatPage() {
  const { id } = useParams(); 
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null);
  const scrollRef = useRef();

  // 1. ADIM: Kullanıcı Kontrolü ve Geçmiş Mesajları Çekme
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser) {
      router.push("/login");
      return;
    }
    setUser(savedUser);

    // Veritabanından geçmişi çek (Mesajların kalıcı olması için şart)
    const fetchHistory = async () => {
      try {
        const res = await api.get(`/jobs/chat-history/${id}`);
        setMessages(res.data);
      } catch (err) {
        console.error("Geçmiş yüklenemedi:", err);
      }
    };
    
    fetchHistory();
  }, [id, router]);

  // 2. ADIM: Socket Bağlantısını Güvenli Başlatma
  useEffect(() => {
    // Sadece tarayıcı tarafında çalıştığından emin ol
    if (typeof window !== "undefined") {
      if (!socket) {
        socket = io("http://localhost:5000");
      }

      // Odaya katıl
      socket.emit("join_chat", id);

      // Dinleyiciyi tazele
      socket.off("receive_msg");
      socket.on("receive_msg", (data) => {
        // Eğer gelen mesaj bu odaya aitse listeye ekle
        if (data.matchId === id) {
          setMessages((prev) => [...prev, data]);
        }
      });
    }

    return () => {
      if (socket) socket.off("receive_msg");
    };
  }, [id]);

  // Otomatik aşağı kaydırma
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    
    // Hata almamak için socket ve user kontrolü
    if (!socket || !socket.connected) {
      alert("Sohbet sunucusuna bağlanılamadı. Lütfen bekleyin...");
      return;
    }

    if (!input.trim() || !user) return;

    const msgData = {
      matchId: id,
      senderId: user.id,
      senderName: user.name,
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Socket ile gönder
    socket.emit("send_msg", msgData);

    // Kendi ekranımıza anında ekle
    setMessages((prev) => [...prev, msgData]); 
    setInput("");
  };

  return (
    <main className="flex flex-col h-screen bg-white">
      {/* Üst Bar */}
      <header className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="text-slate-400 hover:text-slate-900 transition-colors">
            <ArrowLeft size={24}/>
          </button>
          <div>
            <h2 className="font-black text-slate-900 tracking-tighter uppercase leading-none">Joby Chat</h2>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Çevrimiçi</span>
            </div>
          </div>
        </div>
        <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal/></button>
      </header>

      {/* Mesaj Alanı */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
        {messages.length === 0 && (
          <div className="text-center py-10">
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">Henüz mesaj yok. İlk mesajı sen yaz!</p>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.senderId === user?.id ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] p-4 shadow-sm ${
              msg.senderId === user?.id 
                ? "bg-slate-900 text-white rounded-[22px] rounded-br-none" 
                : "bg-white border border-slate-100 text-slate-800 rounded-[22px] rounded-bl-none"
            }`}>
              <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
              <span className={`text-[9px] block mt-1 font-bold opacity-60 ${msg.senderId === user?.id ? "text-right" : "text-left"}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Input Alanı */}
      <form onSubmit={sendMessage} className="p-6 border-t border-slate-100 flex items-center gap-3 bg-white shrink-0">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Mesajınızı buraya yazın..."
          className="flex-1 p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-slate-900"
        />
        <button 
          disabled={!input.trim()}
          type="submit" 
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all"
        >
          <Send size={20} />
        </button>
      </form>
    </main>
  );
}