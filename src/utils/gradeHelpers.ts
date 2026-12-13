import { PredicateCode, Subject } from '../types';

export function clampScore(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function calculateFinalScore(
  formatif: number,
  sumatifLingkup: number,
  sts: number,
  sas: number
): number {
  const weighted =
    clampScore(formatif) * 0.3 +
    clampScore(sumatifLingkup) * 0.3 +
    clampScore(sts) * 0.2 +
    clampScore(sas) * 0.2;
  return Math.round(weighted);
}

export function getPredicate(score: number, kktp: number = 75): PredicateCode {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= kktp) return 'C';
  return 'D';
}

export function getPredicateLabel(predicate: PredicateCode): string {
  switch (predicate) {
    case 'A':
      return 'Sangat Baik';
    case 'B':
      return 'Baik';
    case 'C':
      return 'Cukup';
    case 'D':
      return 'Perlu Bimbingan';
  }
}

export function generateCompetencyDescription(
  studentName: string,
  subject: Pick<Subject, 'name' | 'kktp' | 'tpSummary'>,
  finalScore: number
): string {
  const shortName = studentName.split(' ')[0] || studentName;
  const topic = subject.tpSummary || subject.name;

  if (finalScore >= 90) {
    return `Menunjukkan penguasaan materi yang sangat baik dalam ${topic}, mampu mengaplikasikan konsep secara mandiri serta konsisten melampaui KKTP (${subject.kktp}).`;
  }
  if (finalScore >= 80) {
    return `Menunjukkan penguasaan yang baik pada kompetensi ${topic}. ${shortName} aktif mengikuti pembelajaran dan memenuhi capaian KKTP (${subject.kktp}).`;
  }
  if (finalScore >= subject.kktp) {
    return `Cukup menguasai capaian pembelajaran ${topic}, namun perlu penguatan latihan praktik terarah agar pemahaman lebih optimal.`;
  }
  return `Memerlukan bimbingan intensif dan remedial terstruktur pada kompetensi dasar ${topic} untuk mencapai ketuntasan minimal (${subject.kktp}).`;
}

export function exportCsvFile(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
