import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Printer, Download, X, School, Award, CheckCircle } from 'lucide-react';

interface ReportPrintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportPrintModal: React.FC<ReportPrintModalProps> = ({ isOpen, onClose }) => {
  const { students, selectedStudentId, setSelectedStudentId, attendanceRecords, developmentRecords } = useApp();
  const [activeStudentId, setActiveStudentId] = useState(selectedStudentId || 'std-001');

  if (!isOpen) return null;

  const currentStudent = students.find((s) => s.id === activeStudentId) || students[0];

  // Presensi stats
  const studentAttendance = attendanceRecords.filter((a) => a.studentId === currentStudent.id);
  const totalDays = studentAttendance.length || 1;
  const hadirCount = studentAttendance.filter((a) => a.status === 'hadir').length;
  const izinCount = studentAttendance.filter((a) => a.status === 'izin').length;
  const sakitCount = studentAttendance.filter((a) => a.status === 'sakit').length;
  const alfaCount = studentAttendance.filter((a) => a.status === 'alfa').length;
  const hadirPct = Math.round((hadirCount / totalDays) * 100);

  const studentDevRecords = developmentRecords.filter((d) => d.studentId === currentStudent.id);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto">
        {/* Modal Controls (Hidden in Print) */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-700">Pilih Siswa:</span>
            <select
              value={activeStudentId}
              onChange={(e) => setActiveStudentId(e.target.value)}
              className="text-xs font-bold text-slate-800 border border-slate-300 rounded px-3 py-1.5 bg-white"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.nisn})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Formal Report Document */}
        <div className="printable-report text-slate-900 text-xs font-sans space-y-6">
          {/* Kop Surat Sekolah */}
          <div className="text-center pb-4 border-b-2 border-slate-900 flex items-center justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <School className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs tracking-wider uppercase font-semibold text-slate-600">
                YAYASAN PENDIDIKAN ISLAM BIRRUL WALIDAIN
              </p>
              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight">
                TK & PAUD ISLAM BIRRUL WALIDAIN
              </h1>
              <p className="text-[11px] text-slate-600 mt-0.5">
                NPSN: 69982103 · Izin Operasional: No. 421.1/2048-Disdik · Akreditasi A
              </p>
              <p className="text-[10px] text-slate-500">
                Jl. Pendidikan Karakter No. 18, Jakarta | Email: info@birrulwalidain.sch.id
              </p>
            </div>
          </div>

          {/* Title Document */}
          <div className="text-center py-2">
            <h2 className="text-sm font-bold uppercase tracking-wide underline">
              Laporan Capaian Perkembangan Anak Usia Dini & Rekap Evaluasi
            </h2>
            <p className="text-[11px] text-slate-600 mt-0.5">Tahun Ajaran 2024/2025 - Semester Ganjil</p>
          </div>

          {/* Student Identitas Table */}
          <div className="grid grid-cols-2 gap-4 p-3 bg-slate-50 border border-slate-300 rounded-md text-[11px]">
            <div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">Nama Siswa</span>
                <span className="col-span-2 font-bold text-slate-900">: {currentStudent.name}</span>
              </div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">NISN</span>
                <span className="col-span-2 font-mono text-slate-800">: {currentStudent.nisn}</span>
              </div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">Jenis Kelamin</span>
                <span className="col-span-2 text-slate-800">: {currentStudent.gender}</span>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">Rombel / Kelas</span>
                <span className="col-span-2 font-bold text-slate-900">: {currentStudent.className}</span>
              </div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">Wali Kelas</span>
                <span className="col-span-2 text-slate-800">: Ustadzah Siti Fatimah, S.Pd.I</span>
              </div>
              <div className="grid grid-cols-3 py-0.5">
                <span className="font-semibold text-slate-600">Nama Orang Tua</span>
                <span className="col-span-2 text-slate-800">: {currentStudent.parentName}</span>
              </div>
            </div>
          </div>

          {/* Section A: Rekapitulasi Presensi */}
          <div>
            <h3 className="font-bold text-xs uppercase text-slate-900 mb-1.5">
              I. Rekapitulasi Presensi & Kehadiran Siswa
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-center text-xs">
              <thead className="bg-slate-100 font-semibold">
                <tr>
                  <th className="border border-slate-300 py-1.5">Hadir (H)</th>
                  <th className="border border-slate-300 py-1.5">Izin (I)</th>
                  <th className="border border-slate-300 py-1.5">Sakit (S)</th>
                  <th className="border border-slate-300 py-1.5">Alfa (A)</th>
                  <th className="border border-slate-300 py-1.5">Persentase Kehadiran</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 py-1.5 font-bold text-emerald-800">{hadirCount} Hari</td>
                  <td className="border border-slate-300 py-1.5">{izinCount} Hari</td>
                  <td className="border border-slate-300 py-1.5">{sakitCount} Hari</td>
                  <td className="border border-slate-300 py-1.5">{alfaCount} Hari</td>
                  <td className="border border-slate-300 py-1.5 font-bold text-slate-900">{hadirPct}%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section B: Capaian Perkembangan 6 Aspek PAUD */}
          <div>
            <h3 className="font-bold text-xs uppercase text-slate-900 mb-1.5">
              II. Capaian Perkembangan Kurikulum Merdeka PAUD (6 Aspek)
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-left text-xs">
              <thead className="bg-slate-100 font-semibold">
                <tr>
                  <th className="border border-slate-300 py-2 px-2 text-center w-10">No</th>
                  <th className="border border-slate-300 py-2 px-3 w-48">Aspek Perkembangan</th>
                  <th className="border border-slate-300 py-2 px-2 text-center w-24">Predikat</th>
                  <th className="border border-slate-300 py-2 px-3">Deskripsi Observasi & Narasi Guru</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  {
                    no: 1,
                    aspect: 'Nilai Agama & Moral',
                    level: 'BSH',
                    desc: 'Ananda mampu melafalkan Surat Al-Kafirun dan doa sebelum/sesudah makan dengan tertib. Menunjukkan sikap menghormati ustadzah dan teman.',
                  },
                  {
                    no: 2,
                    aspect: 'Fisik Motorik',
                    level: 'BSH',
                    desc: 'Kekuatan jari-jemari tangan saat menggunting pola lengkung dan melipat kertas origami sangat baik. Gerakan motorik kasar gesit dan seimbang.',
                  },
                  {
                    no: 3,
                    aspect: 'Kognitif & Logika',
                    level: 'BSB',
                    desc: 'Mampu mengelompokkan bentuk geometri dan menghitung benda secara mandiri hingga angka 15. Memiliki daya konsentrasi tinggi saat memecahkan puzzle.',
                  },
                  {
                    no: 4,
                    aspect: 'Bahasa & Keaksaraan',
                    level: 'BSH',
                    desc: 'Mampu menceritakan kembali cerita islami yang didengar dengan kalimat runut, serta mengenali huruf hijaiyah dan alfabet dengan tepat.',
                  },
                  {
                    no: 5,
                    aspect: 'Sosial Emosional',
                    level: 'BSB',
                    desc: 'Sangat mandiri merapikan alat bermain setelah selesai. Senang menolong dan berbagi mainan dengan teman sekelas tanpa perlu diminta.',
                  },
                  {
                    no: 6,
                    aspect: 'Seni & Kreativitas',
                    level: 'BSH',
                    desc: 'Kreatif dalam memadukan warna pada kegiatan finger painting dan kolase bahan alam. Bernyanyi lagu anak sholeh dengan penuh keceriaan.',
                  },
                ].map((row) => (
                  <tr key={row.no}>
                    <td className="border border-slate-300 py-2 px-2 text-center font-mono">{row.no}</td>
                    <td className="border border-slate-300 py-2 px-3 font-semibold">{row.aspect}</td>
                    <td className="border border-slate-300 py-2 px-2 text-center font-bold text-emerald-800">
                      {row.level}
                    </td>
                    <td className="border border-slate-300 py-2 px-3 text-slate-700 leading-relaxed text-[11px]">
                      {row.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Skala Keterangan */}
          <div className="p-2 border border-slate-300 bg-slate-50 text-[10px] text-slate-600 rounded">
            <strong>Keterangan Predikat:</strong> BSB = Berkembang Sangat Baik | BSH = Berkembang Sesuai Harapan | MB = Mulai Berkembang | BB = Belum Berkembang
          </div>

          {/* Tanda Tangan Formal */}
          <div className="pt-6 grid grid-cols-3 gap-4 text-center text-xs">
            <div>
              <p className="text-slate-500 mb-14">Mengetahui,<br />Orang Tua / Wali Murid</p>
              <p className="font-bold border-t border-slate-400 pt-1 inline-block min-w-36">
                ( {currentStudent.parentName} )
              </p>
            </div>
            <div>
              <p className="text-slate-500 mb-14">Jakarta, 14 Oktober 2026<br />Guru Kelas TK B</p>
              <p className="font-bold border-t border-slate-400 pt-1 inline-block min-w-36">
                ( Ustadzah Siti Fatimah, S.Pd.I )
              </p>
            </div>
            <div>
              <p className="text-slate-500 mb-14">Kepala Sekolah<br />TK Islam Birrul Walidain</p>
              <p className="font-bold border-t border-slate-400 pt-1 inline-block min-w-36">
                ( Dra. Hj. Maryam Halim, M.Pd )
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
