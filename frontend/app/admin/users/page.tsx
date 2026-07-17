'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import { apiService } from '../../../lib/api';
import { 
  ArrowLeft, 
  Users, 
  Trash2, 
  Loader2,
  AlertTriangle,
  CheckCircle,
  Edit,
  X,
  ShieldAlert
} from 'lucide-react';

export default function AdminUsersPage() {
  const router = useRouter();
  const { user: currentUser, checkingSession } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Edit role states (Modal-based)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [newRole, setNewRole] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getUsers();
      if (res.success) {
        setUsers(res.data || []);
      } else {
        setError(res.message || 'Gagal memuat daftar pengguna');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!checkingSession) {
      if (!currentUser || currentUser.role !== 'admin') {
        router.push('/admin'); // Hanya Super Admin (admin) yang boleh mengakses manajemen pengguna
      } else {
        fetchUsers();
      }
    }
  }, [currentUser, checkingSession, router]);

  const openEditModal = (user: any) => {
    setSelectedUser(user);
    setNewRole(user.role);
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
  };

  const handleRoleChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !newRole) return;
    
    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const res = await apiService.updateUserRole(selectedUser.id, newRole);
      if (res.success) {
        setFormSuccess('Peran pengguna berhasil diperbarui!');
        fetchUsers();
        setTimeout(() => {
          setIsModalOpen(false);
        }, 1200);
      } else {
        setFormError(res.message || 'Gagal memperbarui peran');
      }
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Gagal memperbarui peran');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (userId: string) => {
    if (userId === currentUser?.id) {
      alert('Anda tidak dapat menghapus akun Anda sendiri!');
      return;
    }

    if (!confirm('Apakah Anda yakin ingin menghapus pengguna ini? Semua data terkait juga akan ditangguhkan.')) return;

    try {
      const res = await apiService.deleteUser(userId);
      if (res.success) {
        fetchUsers();
      } else {
        alert(res.message || 'Gagal menghapus pengguna');
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Gagal menghapus pengguna');
    }
  };

  if (checkingSession || (currentUser && currentUser.role !== 'admin')) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#ffd700]" />
          <span className="text-sm text-gray-400 font-medium tracking-wide">Memverifikasi Hak Akses...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      
      {/* Back Link */}
      <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#ffd700] mb-2 transition-colors cursor-pointer">
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Dashboard Admin
      </Link>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-6 mb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <Users className="h-7 w-7 text-[#ffd700]" />
            Manajemen Pengguna & Peran
          </h1>
          <p className="text-gray-400 text-sm mt-1.5">
            Atur hak akses pengguna (Role RBAC: Admin, Moderator, Member) dan kelola data akun terdaftar.
          </p>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-[#111] border border-[#222] rounded-lg p-6 animate-pulse h-16"></div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg text-center text-red-500 text-sm">
          {error}
        </div>
      ) : users.length === 0 ? (
        <div className="bg-[#111] border border-[#222] p-12 rounded-lg text-center text-gray-400 text-sm">
          Belum ada data pengguna terdaftar.
        </div>
      ) : (
        <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#161616] text-gray-400 border-b border-[#222] font-extrabold uppercase tracking-wider">
                  <th className="p-4">Nama Lengkap</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Peran (Role)</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#222]">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#151515] transition-colors">
                    <td className="p-4 font-bold text-white">{u.fullName || u.full_name}</td>
                    <td className="p-4 text-gray-300 font-mono">{u.email}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded border uppercase text-[9px] font-extrabold ${
                        u.role === 'admin' ? 'bg-[#ffd700]/10 border-[#ffd700]/30 text-[#ffd700]' :
                        u.role === 'moderator' ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' :
                        'bg-gray-500/10 border-gray-500/30 text-gray-400'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-right flex justify-end gap-3 items-center">
                      {u.id !== currentUser.id && (
                        <>
                          <button
                            onClick={() => openEditModal(u)}
                            className="text-gray-400 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold"
                            title="Ubah Peran"
                          >
                            <Edit className="h-4 w-4" />
                            Ubah Peran
                          </button>
                          <button
                            onClick={() => handleDelete(u.id)}
                            className="text-red-500/80 hover:text-red-500 transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold"
                            title="Hapus Pengguna"
                          >
                            <Trash2 className="h-4 w-4" />
                            Hapus
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EDIT ROLE MODAL */}
      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-[#111] border border-[#333] rounded-lg max-w-md w-full shadow-2xl overflow-hidden">
            
            <div className="flex justify-between items-center p-6 border-b border-[#222]">
              <h3 className="font-extrabold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-[#ffd700]" />
                Sunting Peran Pengguna
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRoleChangeSubmit} className="p-6 space-y-6">
              
              {formError && (
                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded text-red-500 text-xs flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  {formError}
                </div>
              )}

              {formSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded text-emerald-500 text-xs flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  {formSuccess}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Nama Pengguna</span>
                  <p className="text-sm font-bold text-white bg-[#1a1a1a] p-2.5 rounded border border-[#222]">{selectedUser.fullName || selectedUser.full_name}</p>
                </div>

                <div>
                  <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Alamat Email</span>
                  <p className="text-sm font-mono text-gray-300 bg-[#1a1a1a] p-2.5 rounded border border-[#222]">{selectedUser.email}</p>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-2">Pilih Peran Baru</label>
                  <select 
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    required
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  >
                    <option value="member">Member (Pengguna Biasa)</option>
                    <option value="moderator">Moderator (Peninjau Konten)</option>
                    <option value="admin">Admin (Akses Penuh)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-4 border-t border-[#222] pt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded border border-[#333] text-gray-400 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 py-2.5 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
