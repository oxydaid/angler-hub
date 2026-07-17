'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import { useBaits } from '../../../hooks/useBaits';
import { useFishes } from '../../../hooks/useFishes';
import { apiService } from '../../../lib/api';
import ImageUpload from '../../../components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, 
  Plus, 
  Edit, 
  Trash2, 
  Flame,
  X,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface BaitFormData {
  name: string;
  slug: string;
  type: string;
  description: string;
  usage_method: string;
  image_url: string;
  icon_url: string;
}

export default function AdminBaitsPage() {
  const router = useRouter();
  const { user, checkingSession } = useAuth();
  const { baits, loading: loadingBaits, error: baitError, refetch } = useBaits();

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBaitId, setEditingBaitId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { fishes } = useFishes();
  const [linkedFishes, setLinkedFishes] = useState<any[]>([]);
  const [loadingLinkedFishes, setLoadingLinkedFishes] = useState(false);
  const [selectedFishId, setSelectedFishId] = useState('');
  const [effectivenessScore, setEffectivenessScore] = useState(80);
  const [linkNotes, setLinkNotes] = useState('');
  const [linking, setLinking] = useState(false);

  const [formData, setFormData] = useState<BaitFormData>({
    name: '',
    slug: '',
    type: 'Alami',
    description: '',
    usage_method: '',
    image_url: '',
    icon_url: ''
  });

  useEffect(() => {
    if (!checkingSession && (!user || (user.role !== 'admin' && user.role !== 'moderator'))) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  const openAddModal = () => {
    setEditingBaitId(null);
    setFormData({
      name: '',
      slug: '',
      type: 'Alami',
      description: '',
      usage_method: '',
      image_url: '',
      icon_url: ''
    });
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
  };

  const openEditModal = async (bait: any) => {
    setEditingBaitId(bait.id);
    setFormData({
      name: bait.name || '',
      slug: bait.slug || '',
      type: bait.type || 'Alami',
      description: bait.description || '',
      usage_method: bait.usageMethod || bait.usage_method || '',
      image_url: bait.imageUrl || bait.image_url || '',
      icon_url: bait.iconUrl || bait.icon_url || ''
    });
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
    setLinkedFishes([]);
    
    // Reset quick link
    setSelectedFishId('');
    setEffectivenessScore(80);
    setLinkNotes('');

    setLoadingLinkedFishes(true);
    try {
      const res = await apiService.getBaitFishes(bait.slug);
      if (res.success) {
        setLinkedFishes(res.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingLinkedFishes(false);
    }
  };

  const handleLinkFishSubmit = async () => {
    if (!editingBaitId || !selectedFishId) return;

    setLinking(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const res = await apiService.linkBaitFish(editingBaitId, selectedFishId, {
        effectiveness_score: Number(effectivenessScore),
        notes: linkNotes
      });

      if (res.success) {
        setFormSuccess('Ikan berhasil dihubungkan!');
        
        // Refresh linked fishes
        const refreshed = await apiService.getBaitFishes(formData.slug);
        if (refreshed.success) setLinkedFishes(refreshed.data || []);
        setSelectedFishId('');
        setLinkNotes('');
        setTimeout(() => setFormSuccess(null), 2000);
      } else {
        setFormError(res.message || 'Gagal menghubungkan ikan');
      }
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setLinking(false);
    }
  };

  const handleUnlinkFish = async (fishId: string) => {
    if (!editingBaitId || !confirm('Hapus tautan ikan ini?')) return;
    try {
      const res = await apiService.unlinkBaitFish(editingBaitId, fishId);
      if (res.success) {
        setLinkedFishes(prev => prev.filter(f => f.id !== fishId));
      } else {
        alert(res.message || 'Gagal menghapus tautan');
      }
    } catch (e: any) {
      alert(e.response?.data?.message || 'Gagal menghapus tautan');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      let res;
      if (editingBaitId) {
        res = await apiService.updateBait(editingBaitId, formData);
      } else {
        res = await apiService.createBait(formData);
      }

      if (res.success) {
        toast.success(editingBaitId ? 'Umpan berhasil diperbarui!' : 'Umpan berhasil ditambahkan!');
        refetch();
        setTimeout(() => setIsModalOpen(false), 1500);
      } else {
        toast.error(res.message || 'Gagal memproses data');
        setFormError(res.message || 'Gagal memproses data');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Terjadi kesalahan sistem');
      setFormError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus umpan ini?')) return;

    try {
      const res = await apiService.deleteBait(id);
      if (res.success) {
        toast.success('Umpan berhasil dihapus!');
        refetch();
      } else {
        toast.error(res.message || 'Gagal menghapus umpan');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menghapus umpan');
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#222222] pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Flame className="h-7 w-7 text-[#ffd700]" />
              Manajemen Umpan Mancing
            </h1>
            <p className="text-gray-400 text-sm mt-1.5">
              Tambah, edit, dan hapus data umpan serta instruksi pembuatannya.
            </p>
          </div>

          <button 
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] cursor-pointer"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Tambah Umpan Baru
          </button>
        </div>

        {/* Data List */}
        {loadingBaits ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-[#111] border border-[#222] rounded-lg p-6 animate-pulse h-48"></div>
            ))}
          </div>
        ) : baitError ? (
          <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg text-center text-red-500 text-sm">
            {baitError}
          </div>
        ) : baits.length === 0 ? (
          <div className="bg-[#111] border border-[#222] p-12 rounded-lg text-center text-gray-400 text-sm">
            Belum ada data umpan. Silakan tambah umpan baru.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {baits.map((bait) => (
              <div 
                key={bait.id} 
                className="bg-[#111111] border border-[#222222] hover:border-[#ffd700] transition-colors rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6">
                  {bait.image_url ? (
                    <div className="w-full h-32 rounded bg-cover bg-center mb-4" style={{ backgroundImage: `url(${bait.image_url})` }}></div>
                  ) : (
                    <div className="w-full h-32 rounded bg-[#1a1a1a] flex items-center justify-center mb-4 border border-[#222]">
                      <Flame className="h-8 w-8 text-gray-600" />
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 mb-1">
                    {bait.icon_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={bait.icon_url} alt="" className="h-6 w-6 rounded object-contain bg-[#222] border border-[#ffd700]/30 shrink-0" />
                    )}
                    <h3 className="font-extrabold text-lg text-white truncate">{bait.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] bg-[#ffd700]/10 border border-[#ffd700]/20 text-[#ffd700] px-2 py-0.5 rounded-full uppercase font-bold">
                      {bait.type}
                    </span>
                  </div>
                  {bait.description && (
                    <p className="text-gray-400 text-xs mt-3 line-clamp-2">{bait.description}</p>
                  )}
                </div>

                <div className="bg-[#181818] px-6 py-4 border-t border-[#222222] flex justify-end gap-3">
                  <button
                    onClick={() => openEditModal(bait)}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-xs"
                  >
                    <Edit className="h-4 w-4" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(bait.id)}
                    className="text-red-500/80 hover:text-red-500 transition-colors cursor-pointer flex items-center gap-1 text-xs"
                  >
                    <Trash2 className="h-4 w-4" /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CREATE/EDIT MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
            <div className="bg-[#111] border border-[#333] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              
              <div className="flex justify-between items-center p-6 border-b border-[#222]">
                <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#ffd700]" />
                  {editingBaitId ? 'Sunting Umpan Mancing' : 'Tambah Umpan Baru'}
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nama Umpan*</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: Cacing Tanah / Minnow Lure"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Tipe Umpan</label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="Alami">Alami</option>
                      <option value="Buatan">Buatan / Lure</option>
                      <option value="Racikan">Racikan / Campuran</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Slug (Kustom / Kosongkan)</label>
                    <input 
                      type="text" 
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: cacing-tanah"
                    />
                  </div>

                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <ImageUpload
                        value={formData.image_url}
                        onChange={(url) => setFormData((prev) => ({ ...prev, image_url: url }))}
                        label="Foto Utama Umpan"
                        placeholder="Unggah foto umpan"
                        aspectRatio="video"
                      />
                    </div>
                    <div>
                      <ImageUpload
                        value={formData.icon_url}
                        onChange={(url) => setFormData((prev) => ({ ...prev, icon_url: url }))}
                        label="Ikon Umpan"
                        placeholder="Unggah ikon umpan"
                        aspectRatio="square"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Deskripsi Umpan</label>
                    <textarea 
                      name="description"
                      rows={3}
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                      placeholder="Informasi mengenai umpan ini..."
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Metode / Cara Penggunaan</label>
                    <textarea 
                      name="usage_method"
                      rows={4}
                      value={formData.usage_method}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                      placeholder="Cara memasang umpan pada kail, resep jika berupa racikan..."
                    />
                  </div>

                </div>

                {/* Ikan Terhubung Section (Hanya Edit) */}
                {editingBaitId && (
                  <div className="border-t border-[#222] mt-8 pt-6">
                    <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Flame className="h-4 w-4 text-[#ffd700]" />
                      Ikan Terhubung
                    </h4>

                    {/* Form Tambah Tautan */}
                    <div className="bg-[#1a1a1a] p-4 rounded border border-[#333] mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div className="md:col-span-1">
                          <label className="block text-xs font-bold text-gray-400 mb-2">Pilih Ikan</label>
                          <select 
                            value={selectedFishId}
                            onChange={(e) => setSelectedFishId(e.target.value)}
                            className="w-full bg-[#111] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2 text-xs text-white focus:outline-none transition-colors"
                          >
                            <option value="">-- Pilih Ikan --</option>
                            {fishes?.filter(f => !linkedFishes.find(lf => lf.id === f.id)).map((fish) => (
                              <option key={fish.id} value={fish.id}>{fish.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="md:col-span-1">
                          <label className="block text-xs font-bold text-gray-400 mb-2">Efektivitas ({effectivenessScore}%)</label>
                          <input 
                            type="range"
                            min="1"
                            max="100"
                            value={effectivenessScore}
                            onChange={(e) => setEffectivenessScore(Number(e.target.value))}
                            className="w-full accent-[#ffd700]"
                          />
                        </div>
                        <div className="md:col-span-1">
                          <button
                            type="button"
                            onClick={handleLinkFishSubmit}
                            disabled={linking || !selectedFishId}
                            className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            {linking ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                            Tambah
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Daftar Ikan Terhubung */}
                    {loadingLinkedFishes ? (
                      <div className="animate-pulse flex gap-3">
                        <div className="h-8 bg-[#222] rounded w-24"></div>
                        <div className="h-8 bg-[#222] rounded w-32"></div>
                      </div>
                    ) : linkedFishes.length === 0 ? (
                      <p className="text-xs text-gray-500 italic">Belum ada ikan terhubung untuk umpan ini.</p>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {linkedFishes.map((fish) => (
                          <div key={fish.id} className="flex items-center gap-2 bg-[#222] border border-[#333] rounded pl-3 pr-1.5 py-1.5 text-xs text-white">
                            <span className="font-semibold">{fish.name}</span>
                            <span className="text-[#ffd700] font-bold">({fish.effectiveness_score}%)</span>
                            <button
                              type="button"
                              onClick={() => handleUnlinkFish(fish.id)}
                              className="ml-1 text-gray-500 hover:text-red-500 transition-colors p-1"
                              title="Hapus Ikan"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex justify-end gap-4 border-t border-[#222] pt-6 mt-8">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded border border-[#333] text-gray-400 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    Tutup
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 py-2.5 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    Simpan Umpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
  );
}
