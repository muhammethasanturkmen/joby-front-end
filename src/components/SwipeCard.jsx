"use client";
import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Building2, MapPin, DollarSign, Briefcase } from "lucide-react";

export default function SwipeCard({ job, onSwipe, isFront }) {
  const x = useMotionValue(0);
  
  // Hareket ettikçe dönme ve renk değişimi efektleri
  const rotate = useTransform(x, [-150, 150], [-20, 20]);
  const opacity = useTransform(x, [-150, -100, 0, 100, 150], [0, 1, 1, 1, 0]);
  const bgColor = useTransform(
    x,
    [-100, 0, 100],
    ["#fee2e2", "#ffffff", "#dcfce7"] // Sola kırmızı, Sağa yeşil tonu
  );

  const handleDragEnd = (event, info) => {
    // 100 pikselden fazla kaydırılırsa işlemi onayla
    if (info.offset.x > 100) {
      onSwipe("right", job);
    } else if (info.offset.x < -100) {
      onSwipe("left", job);
    }
  };

  return (
    <motion.div
      style={{ x, rotate, opacity, backgroundColor: bgColor, zIndex: isFront ? 10 : 1 }}
      drag={isFront ? "x" : false} // Sadece en üstteki kart sürüklenebilir
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.05 }}
      className="absolute w-full h-full rounded-[40px] shadow-2xl border border-slate-100 p-8 flex flex-col justify-between cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white">
            <Building2 size={28} />
          </div>
          <div>
            <h3 className="font-black text-xl text-slate-900 leading-tight uppercase tracking-tighter">
              {job.title}
            </h3>
            <p className="text-blue-600 font-bold text-sm uppercase">{job.company}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
            <MapPin size={14} className="text-slate-400" />
            İSTANBUL
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold">
            <Briefcase size={14} className="text-slate-400" />
            TAM ZAMANLI
          </div>
        </div>

        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-5">
            {job.description || "Bu iş ilanı için detaylı açıklama belirtilmemiştir. Ancak şirket vizyonu ve teknik gereksinimler adaydan beklenmektedir."}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex -space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[10px] text-white font-bold">
            +12
          </div>
        </div>
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
          Kaydırarak Başvur
        </span>
      </div>
    </motion.div>
  );
}