'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import { mockSubmissions, Submission } from '../../../constants/mockData';
import { ArrowLeft, ListTodo, ShieldCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function SubmissionsModerationQueue() {
  const router = useRouter();
  const { user, checkingSession } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const [selectedSub, setSelectedSub] = useState<Submission | null>(mockSubmissions[0]);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);

  useEffect(() => {
    if (!checkingSession && (!user || (user.role !== 'admin' && user.role !== 'moderator'))) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  const handleApprove = (id: string) => {
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status: 'approved' } : sub
      )
    );
    if (selectedSub && selectedSub.id === id) {
      setSelectedSub({ ...selectedSub, status: 'approved' });
    }
    setShowRejectForm(false);
  };

  const handleReject = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!rejectionReason.trim()) return;

    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status: 'rejected', notes: rejectionReason } : sub
      )
    );
    if (selectedSub && selectedSub.id === id) {
      setSelectedSub({ ...selectedSub, status: 'rejected', notes: rejectionReason });
    }
    setRejectionReason('');
    setShowRejectForm(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase">Disetujui</span>;
      case 'rejected':
        return <span className="bg-red-500/10 border border-red-500/30 text-red-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase">Ditolak</span>;
      default:
        return <span className="bg-[#ffd700]/10 border border-[#ffd700]/30 text-[#ffd700] text-[9px] font-bold px-2 py-0.5 rounded uppercase">Tertunda</span>;
    }
  };

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      
      {/* Back Link */}
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-8 transition-colors cursor-pointer">
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Dashboard Admin
        </Link>

        {/* Page Header */}
        <div className="border-b border-[#222222] pb-6 mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <ListTodo className="h-7 w-7 text-[#ffd700]" />
            Antrean Peninjauan Data
          </h1>
          <p className="text-gray-400 text-sm mt-1.5">
            Setujui, tolak, atau minta revisi pada data yang diajukan oleh komunitas pemancing.
          </p>
        </div>

        {/* Layout Split: Left queue list, Right submission inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-xs text-gray-500 uppercase font-bold tracking-wider font-mono">Daftar Antrean</h3>
            
            <div className="flex flex-col gap-3">
              {submissions.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setSelectedSub(sub);
                    setShowRejectForm(false);
                  }}
                  className={`p-4 text-left flex flex-col gap-2 rounded-lg border transition-all duration-300 w-full cursor-pointer ${
                    selectedSub?.id === sub.id 
                      ? 'border-[#ffd700] bg-[#ffd700]/5 shadow-[0_0_15px_rgba(255,215,0,0.1)]' 
                      : 'border-[#222222] bg-[#111111] hover:border-[#ffd700]/50 hover:bg-[#151515]'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Pengajuan {sub.entityType === 'spot' ? 'Spot' : sub.entityType === 'fish' ? 'Spesies' : sub.entityType === 'bait' ? 'Umpan' : sub.entityType}</span>
                    {getStatusBadge(sub.status)}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 w-full font-mono mt-1">
                    <span>Oleh: {sub.submittedBy}</span>
                    <span>Tanggal: {new Date(sub.createdAt).toLocaleDateString('id-ID')}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right inspector */}
          <div className="lg:col-span-7">
            {selectedSub ? (
              <div className="bg-[#111111] border border-[#333333] rounded-lg p-6 flex flex-col gap-6">
                
                {/* Inspector Header */}
                <div className="flex justify-between items-start border-b border-[#222222] pb-4">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">MODE PENINJAUAN</span>
                    <h3 className="text-lg font-bold text-white mt-1">Meninjau: {selectedSub.entityType.toUpperCase()}</h3>
                  </div>
                  {getStatusBadge(selectedSub.status)}
                </div>

                {/* Submitter Metadata */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-[#1a1a1a] p-4 rounded border border-[#222222]">
                  <div>
                    <span className="text-gray-500 block uppercase">Diajukan Oleh</span>
                    <span className="text-white font-bold">{selectedSub.submittedBy}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase">Tanggal Dibuat</span>
                    <span className="text-white font-bold">{new Date(selectedSub.createdAt).toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {/* Data Fields Payload */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs text-gray-400 font-bold uppercase tracking-wider">Payload Data Pengajuan:</h4>
                  
                  <div className="bg-[#0c0c0c] border border-[#222222] rounded p-4 font-mono text-xs text-gray-300 flex flex-col gap-2 overflow-x-auto">
                    {Object.entries(selectedSub.data).map(([key, val]: any) => (
                      <div key={key} className="flex justify-between border-b border-[#111111] pb-1.5">
                        <span className="text-gray-500">{key}:</span>
                        <span className="text-white font-bold">{val.toString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                {selectedSub.notes && (
                  <div className="bg-[#1a1a1a] border border-[#333333] p-4 rounded-lg text-xs">
                    <span className="text-gray-500 block uppercase font-bold tracking-wider mb-1">Catatan Peninjauan:</span>
                    <p className="text-gray-300 leading-relaxed italic">"{selectedSub.notes}"</p>
                  </div>
                )}

                {/* Actions (Only show for pending status) */}
                {selectedSub.status === 'pending' && (
                  <div className="border-t border-[#222222] pt-6 flex flex-col gap-4">
                    {!showRejectForm ? (
                      <div className="flex gap-4">
                        <button
                          onClick={() => handleApprove(selectedSub.id)}
                          className="flex-1 flex h-10 items-center justify-center gap-1 rounded bg-emerald-500 text-black font-bold text-xs hover:brightness-105 active:scale-99 transition-all cursor-pointer shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Setujui & Terbitkan
                        </button>
                        <button
                          onClick={() => setShowRejectForm(true)}
                          className="flex-1 flex h-10 items-center justify-center gap-1 rounded border border-red-500/30 text-red-500 bg-transparent hover:bg-red-500/10 font-bold text-xs active:scale-99 transition-all cursor-pointer"
                        >
                          <XCircle className="h-4 w-4" />
                          Tolak Pengajuan
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={(e) => handleReject(e, selectedSub.id)} className="flex flex-col gap-3">
                        <label className="text-xs text-red-500 font-semibold">Tentukan Alasan Penolakan (Wajib):</label>
                        <textarea
                          rows={3}
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Contoh: Koordinat duplikat atau pemetaan lokasi tidak akurat."
                          className="w-full bg-[#1a1a1a] border border-red-500/30 focus:border-red-500 rounded p-3 text-sm focus:outline-none text-white"
                          required
                        />
                        <div className="flex gap-3 justify-end mt-1">
                          <button
                            type="button"
                            onClick={() => setShowRejectForm(false)}
                            className="px-3.5 py-1.5 border border-[#333333] rounded text-xs text-gray-400 hover:text-white"
                          >
                            Batal
                          </button>
                          <button
                            type="submit"
                            className="px-3.5 py-1.5 bg-red-500 text-black font-bold text-xs rounded hover:brightness-105"
                          >
                            Konfirmasi Tolak
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

              </div>
            ) : (
              <div className="premium-card p-12 text-center text-gray-500">
                Pilih pengajuan dari daftar antrean di sebelah kiri untuk melihat detail.
              </div>
            )}
          </div>

        </div>

      </div>
  );
}
