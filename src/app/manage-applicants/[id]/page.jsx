"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import SwipeCard from "@/components/SwipeCard";

export default function ManageApplicants() {
  const { id } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [index, setIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    api.get(`/jobs/${id}/pending-applicants`).then(res => setApplicants(res.data));
  }, [id]);

  const onSwipe = async (dir, applicant) => {
    if (dir === "right") {
      // İşveren adayı beğendi -> MATCH!
      await api.patch(`/jobs/${id}/approve-applicant`, { applicantId: applicant.userId });
      alert("TEBRİKLER! Bir eşleşme sağlandı. Sohbet başlayabilir.");
    }
    setIndex(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-10">
      <h1 className="font-black italic text-2xl mb-10 tracking-tighter">ADAY HAVUZU</h1>
      
      <div className="relative w-full max-w-[340px] h-[500px]">
        {applicants.length > 0 && applicants.map((applicant, i) => i >= index && (
          <SwipeCard 
            key={applicant.userId}
            job={{ title: applicant.userName, company: "ADAY", description: "Bu aday sizin ilanınızla ilgileniyor." }}
            isFront={i === index}
            onSwipe={(dir) => onSwipe(dir, applicant)}
          />
        )).reverse()}

        {index >= applicants.length && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-white rounded-[40px] border border-slate-200">
            <h3 className="font-bold text-slate-400 italic">İncelenecek aday kalmadı.</h3>
            <button onClick={() => router.back()} className="mt-4 text-blue-500 font-bold">Geri Dön</button>
          </div>
        )}
      </div>
    </div>
  );
}