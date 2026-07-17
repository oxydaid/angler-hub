'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';
import { useFishes } from '../../../hooks/useFishes';
import { useBaits } from '../../../hooks/useBaits';
import { apiService } from '../../../lib/api';
import ImageUpload from '../../../components/ui/ImageUpload';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, 
  Plus, 
  Edit, 
  Trash2, 
  Link2, 
  Database,
  X,
  Loader2,
  AlertTriangle,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface FishFormData {
  name: string;
  slug: string;
  scientific_name: string;
  description: string;
  habitat: string;
  water_type: string;
  activity_time: string;
  difficulty: string;
  size: string;
  weight: string;
  image_url: string;
  icon_url: string;
}

export default function AdminFishesPage() {
  const router = useRouter();
  const { user, checkingSession } = useAuth();
  const { fishes, loading: loadingFishes, error: fishError, refetch } = useFishes();
  const { baits } = useBaits();

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFishId, setEditingFishId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Link bait states
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkingFish, setLinkingFish] = useState<any | null>(null);
  const [selectedBaitId, setSelectedBaitId] = useState('');
  const [effectivenessScore, setEffectivenessScore] = useState(80);
  const [linkNotes, setLinkNotes] = useState('');
  const [linking, setLinking] = useState(false);
  const [linkedBaits, setLinkedBaits] = useState<any[]>([]);
  const [loadingLinkedBaits, setLoadingLinkedBaits] = useState(false);

  const [formData, setFormData] = useState<FishFormData>({
    name: '',
    slug: '',
    scientific_name: '',
    description: '',
    habitat: '',
    water_type: 'Freshwater',
    activity_time: '',
    difficulty: 'Mudah',
    size: '',
    weight: '',
    image_url: '',
    icon_url: ''
  });

  useEffect(() => {
    if (!checkingSession && (!user || (user.role !== 'admin' && user.role !== 'moderator'))) {
      router.push('/login');
    }
  }, [user, checkingSession, router]);

  const openAddModal = () => {
    setEditingFishId(null);
    setFormData({
      name: '',
      slug: '',
      scientific_name: '',
      description: '',
      habitat: '',
      water_type: 'Freshwater',
      activity_time: '',
      difficulty: 'Mudah',
      size: '',
      weight: '',
      image_url: '',
      icon_url: ''
    });
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
  };

  const openEditModal = async (fish: any) => {
    setEditingFishId(fish.id);
    setFormData({
      name: fish.name || '',
      slug: fish.slug || '',
      scientific_name: fish.scientificName || fish.scientific_name || '',
      description: fish.description || '',
      habitat: fish.habitat || '',
      water_type: fish.waterType || fish.water_type || 'Freshwater',
      activity_time: fish.activityTime || fish.activity_time || '',
      difficulty: fish.difficulty || 'Mudah',
      size: fish.size || '',
      weight: fish.weight || '',
      image_url: fish.imageUrl || fish.image_url || '',
      icon_url: fish.iconUrl || fish.icon_url || ''
    });
    setFormError(null);
    setFormSuccess(null);
    setIsModalOpen(true);
    setLinkedBaits([]);
    
    // Reset quick link forms
    setSelectedBaitId('');
    setEffectivenessScore(80);
    setLinkNotes('');

    setLoadingLinkedBaits(true);
    try {
      const res = await apiService.getFishBaits(fish.slug);
      if (res.success) {
        setLinkedBaits(res.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingLinkedBaits(false);
    }
  };

  const openLinkModal = (fish: any) => {
    setLinkingFish(fish);
    setSelectedBaitId(baits[0]?.id || '');
    setEffectivenessScore(80);
    setLinkNotes('');
    setFormError(null);
    setFormSuccess(null);
    setIsLinkModalOpen(true);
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
      if (editingFishId) {
        res = await apiService.updateFish(editingFishId, formData);
      } else {
        res = await apiService.createFish(formData);
      }

      if (res.success) {
        toast.success(editingFishId ? 'Spesies ikan berhasil diperbarui!' : 'Spesies ikan berhasil ditambahkan!');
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
    if (!confirm('Apakah Anda yakin ingin menghapus spesies ikan ini?')) return;

    try {
      const res = await apiService.deleteFish(id);
      if (res.success) {
        toast.success('Spesies ikan berhasil dihapus!');
        refetch();
      } else {
        toast.error(res.message || 'Gagal menghapus ikan');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menghapus ikan');
    }
  };

  const handleLinkBaitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkingFish && !editingFishId) return;
    if (!selectedBaitId) return;

    setLinking(true);
    setFormError(null);
    setFormSuccess(null);

    const fishIdToLink = linkingFish ? linkingFish.id : editingFishId;
    const fishSlugToLink = linkingFish ? linkingFish.slug : formData.slug;

    try {
      const res = await apiService.linkFishBait(fishIdToLink, selectedBaitId, {
        effectiveness_score: Number(effectivenessScore),
        notes: linkNotes
      });

      if (res.success) {
        setFormSuccess('Umpan berhasil dihubungkan!');
        
        // Refresh linked baits if inside Edit Modal
        if (editingFishId) {
           const refreshed = await apiService.getFishBaits(fishSlugToLink);
           if (refreshed.success) setLinkedBaits(refreshed.data || []);
           setSelectedBaitId('');
           setLinkNotes('');
           setTimeout(() => setFormSuccess(null), 2000);
        } else {
           setTimeout(() => {
             setIsLinkModalOpen(false);
           }, 1500);
        }
      } else {
        setFormError(res.message || 'Gagal menghubungkan umpan');
      }
    } catch (err: any) {
      setFormError(err.response?.data?.message || 'Terjadi kesalahan sistem');
    } finally {
      setLinking(false);
    }
  };

  const handleUnlinkBait = async (baitId: string) => {
    if (!editingFishId || !confirm('Hapus tautan umpan ini?')) return;
    try {
      const res = await apiService.unlinkFishBait(editingFishId, baitId);
      if (res.success) {
        setLinkedBaits(prev => prev.filter(b => b.id !== baitId));
      } else {
        alert(res.message || 'Gagal menghapus tautan');
      }
    } catch (e: any) {
      alert(e.response?.data?.message || 'Gagal menghapus tautan');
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
              <Database className="h-7 w-7 text-[#ffd700]" />
              Manajemen Spesies Ikan
            </h1>
            <p className="text-gray-400 text-sm mt-1.5">
              Tambah, edit, hapus, dan hubungkan data spesies ikan dengan umpan rekomendasi.
            </p>
          </div>

          <button 
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] cursor-pointer"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Tambah Spesies Baru
          </button>
        </div>

        {/* Data List */}
        {loadingFishes ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-[#111] border border-[#222] rounded-lg p-6 animate-pulse h-48"></div>
            ))}
          </div>
        ) : fishError ? (
          <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-lg text-center text-red-500 text-sm">
            {fishError}
          </div>
        ) : fishes.length === 0 ? (
          <div className="bg-[#111] border border-[#222] p-12 rounded-lg text-center text-gray-400 text-sm">
            Belum ada data spesies ikan. Silakan tambah spesies baru.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fishes.map((fish) => (
              <div 
                key={fish.id} 
                className="bg-[#111111] border border-[#222222] hover:border-[#ffd700] transition-colors rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6">
                  {fish.image_url ? (
                    <div className="w-full h-32 rounded bg-cover bg-center mb-4" style={{ backgroundImage: `url(${fish.image_url})` }}></div>
                  ) : (
                    <div className="w-full h-32 rounded bg-[#1a1a1a] flex items-center justify-center mb-4 border border-[#222]">
                      <Database className="h-8 w-8 text-gray-600" />
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 mb-1">
                    {fish.icon_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={fish.icon_url} alt="" className="h-6 w-6 rounded object-contain bg-[#222] border border-[#ffd700]/30 shrink-0" />
                    )}
                    <h3 className="font-extrabold text-lg text-white truncate">{fish.name}</h3>
                  </div>
                  {fish.scientific_name && (
                    <p className="text-xs italic text-[#ffd700]/70 font-semibold mb-2">{fish.scientific_name}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] bg-[#ffd700]/10 border border-[#ffd700]/20 text-[#ffd700] px-2 py-0.5 rounded-full uppercase font-bold">
                      {fish.water_type || fish.waterType || 'Tawar/Asin'}
                    </span>
                  </div>
                </div>

                <div className="bg-[#181818] px-6 py-4 border-t border-[#222222] flex justify-between gap-4">
                  <button
                    onClick={() => openLinkModal(fish)}
                    className="flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-[#ffd700] transition-colors cursor-pointer"
                    title="Hubungkan Umpan Rekomendasi"
                  >
                    <Link2 className="h-4 w-4" />
                    Hubungkan Umpan
                  </button>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => openEditModal(fish)}
                      className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                      title="Edit Spesies"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(fish.id)}
                      className="text-red-500/80 hover:text-red-500 transition-colors cursor-pointer"
                      title="Hapus Spesies"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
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
                  {editingFishId ? 'Sunting Spesies Ikan' : 'Tambah Spesies Baru'}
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
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nama Ikan (Indo)*</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: Ikan Mas"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nama Ilmiah (Latin)</label>
                    <input 
                      type="text" 
                      name="scientific_name"
                      value={formData.scientific_name}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: Cyprinus carpio"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Slug (Kustom / Kosongkan)</label>
                    <input 
                      type="text" 
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: ikan-mas"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Tipe Air</label>
                    <select 
                      name="water_type"
                      value={formData.water_type}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="Freshwater">Air Tawar (Freshwater)</option>
                      <option value="Saltwater">Air Laut (Saltwater)</option>
                      <option value="Brackish">Air Payau (Brackish)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Waktu Aktif</label>
                    <input 
                      type="text" 
                      name="activity_time"
                      value={formData.activity_time}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: Pagi / Malam Hari"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Tingkat Kesulitan</label>
                    <select 
                      name="difficulty"
                      value={formData.difficulty}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="Mudah">Mudah</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Sulit">Sulit</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Ukuran Rata-rata</label>
                    <input 
                      type="text" 
                      name="size"
                      value={formData.size}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: 30 - 60 cm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Berat Rata-rata</label>
                    <input 
                      type="text" 
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: 1.5 - 5 kg"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Habitat</label>
                    <input 
                      type="text" 
                      name="habitat"
                      value={formData.habitat}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                      placeholder="Contoh: Danau tenang, sungai beraliran lambat"
                    />
                  </div>

                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <ImageUpload
                        value={formData.image_url}
                        onChange={(url) => setFormData((prev) => ({ ...prev, image_url: url }))}
                        label="Foto Utama Ikan"
                        placeholder="Unggah foto ikan"
                        aspectRatio="video"
                      />
                    </div>
                    <div>
                      <ImageUpload
                        value={formData.icon_url}
                        onChange={(url) => setFormData((prev) => ({ ...prev, icon_url: url }))}
                        label="Ikon Ikan"
                        placeholder="Unggah ikon ikan"
                        aspectRatio="square"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Deskripsi Spesies</label>
                    <textarea 
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                      placeholder="Informasi detail mengenai karakteristik, habitat, cara memancing..."
                    />
                  </div>

                </div>

                {/* Umpan Terhubung Section (Hanya Edit) */}
                {editingFishId && (
                  <div className="border-t border-[#222] mt-8 pt-6">
                    <h4 className="text-sm font-extrabold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Link2 className="h-4 w-4 text-[#ffd700]" />
                      Umpan Terhubung
                    </h4>

                    {/* Form Tambah Tautan */}
                    <div className="bg-[#1a1a1a] p-4 rounded border border-[#333] mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div className="md:col-span-1">
                          <label className="block text-xs font-bold text-gray-400 mb-2">Pilih Umpan</label>
                          <select 
                            value={selectedBaitId}
                            onChange={(e) => setSelectedBaitId(e.target.value)}
                            className="w-full bg-[#111] border border-[#333] focus:border-[#ffd700] rounded px-3 py-2 text-xs text-white focus:outline-none transition-colors"
                          >
                            <option value="">-- Pilih Umpan --</option>
                            {baits.filter(b => !linkedBaits.find(lb => lb.id === b.id)).map((bait) => (
                              <option key={bait.id} value={bait.id}>{bait.name} ({bait.type})</option>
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
                            onClick={handleLinkBaitSubmit}
                            disabled={linking || !selectedBaitId}
                            className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-4 py-2 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            {linking ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                            Tambah
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Daftar Umpan Terhubung */}
                    {loadingLinkedBaits ? (
                      <div className="animate-pulse flex gap-3">
                        <div className="h-8 bg-[#222] rounded w-24"></div>
                        <div className="h-8 bg-[#222] rounded w-32"></div>
                      </div>
                    ) : linkedBaits.length === 0 ? (
                      <p className="text-xs text-gray-500 italic">Belum ada umpan terhubung untuk ikan ini.</p>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {linkedBaits.map((bait) => (
                          <div key={bait.id} className="flex items-center gap-2 bg-[#222] border border-[#333] rounded pl-3 pr-1.5 py-1.5 text-xs text-white">
                            <span className="font-semibold">{bait.name}</span>
                            <span className="text-[#ffd700] font-bold">({bait.effectiveness_score}%)</span>
                            <button
                              type="button"
                              onClick={() => handleUnlinkBait(bait.id)}
                              className="ml-1 text-gray-500 hover:text-red-500 transition-colors p-1"
                              title="Hapus Umpan"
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
                    Simpan Ikan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* LINK BAIT MODAL */}
        {isLinkModalOpen && linkingFish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#111] border border-[#333] rounded-lg max-w-md w-full shadow-2xl">
              
              <div className="flex justify-between items-center p-6 border-b border-[#222]">
                <h3 className="font-extrabold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-[#ffd700]" />
                  Hubungkan Umpan ke {linkingFish.name}
                </h3>
                <button 
                  onClick={() => setIsLinkModalOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleLinkBaitSubmit} className="p-6 space-y-6">
                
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

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Pilih Umpan</label>
                  <select 
                    value={selectedBaitId}
                    onChange={(e) => setSelectedBaitId(e.target.value)}
                    required
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
                  >
                    <option key="default" value="" disabled>-- Pilih Umpan --</option>
                    {baits.map((bait) => (
                      <option key={bait.id} value={bait.id}>{bait.name} ({bait.type})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Skor Efektivitas ({effectivenessScore}%)</label>
                  <input 
                    type="range"
                    min="1"
                    max="100"
                    value={effectivenessScore}
                    onChange={(e) => setEffectivenessScore(Number(e.target.value))}
                    className="w-full accent-[#ffd700]"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-semibold mt-1">
                    <span>Kurang Efektif (1)</span>
                    <span>Sangat Efektif (100)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Catatan Resep / Cara Pemakaian</label>
                  <textarea 
                    rows={3}
                    value={linkNotes}
                    onChange={(e) => setLinkNotes(e.target.value)}
                    className="w-full bg-[#1a1a1a] border border-[#333] focus:border-[#ffd700] rounded px-4 py-2.5 text-sm text-white focus:outline-none transition-colors resize-none"
                    placeholder="Contoh: Gunakan di pagi hari dengan teknik pasiran..."
                  />
                </div>

                <div className="flex justify-end gap-4 border-t border-[#222] pt-6">
                  <button
                    type="button"
                    onClick={() => setIsLinkModalOpen(false)}
                    className="px-4 py-2.5 rounded border border-[#333] text-gray-400 hover:text-white text-xs font-bold cursor-pointer transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={linking || !selectedBaitId}
                    className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-[#ffd700] to-[#c9a84c] px-6 py-2.5 text-xs font-bold text-black hover:brightness-105 active:scale-95 transition-all shadow-[0_0_10px_rgba(255,215,0,0.2)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {linking && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    Hubungkan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
  );
}
