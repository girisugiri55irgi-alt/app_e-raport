import React from 'react';
import { School, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800 no-print mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-sm mb-2">
              <School className="w-4 h-4 text-emerald-400" />
              <span>TK Islam Birrul Walidain</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Sistem Informasi Monitoring, Evaluasi Perkembangan Anak Usia Dini, dan Learning Management System (LMS) Terintegrasi.
            </p>
          </div>

          <div>
            <p className="font-semibold text-slate-200 mb-2">Hubungi Lembaga</p>
            <div className="space-y-1.5 text-[11px]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>Jl. Pendidikan Karakter No. 18, Jakarta</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>(021) 7890-1234 / 0812-3456-7890</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>info@birrulwalidain.sch.id</span>
              </p>
            </div>
          </div>

          <div>
            <p className="font-semibold text-slate-200 mb-2">Kurikulum & Standar</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Menerapkan Kurikulum Merdeka PAUD terpadu nilai-nilai keislaman, pembinaan adab, tahfidz juz 30, dan stimulasi 6 Aspek Perkembangan Anak Usia Dini.
            </p>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© 2026 TK Islam Birrul Walidain. Hak Cipta Dilindungi Undang-Undang.</p>
          <p>Sistem Web Monitoring, Evaluasi Belajar & LMS PAUD Terpadu</p>
        </div>
      </div>
    </footer>
  );
};
