'use client';

import React, { useState, useRef } from 'react';
import { apiService } from '../../lib/api';
import { UploadCloud, X, Loader2, AlertCircle } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
  aspectRatio?: 'video' | 'square' | 'any';
}

export default function ImageUpload({
  value,
  onChange,
  label,
  placeholder = 'Seret & lepas berkas, atau klik untuk memilih',
  aspectRatio = 'any',
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const uploadFile = async (file: File) => {
    // Validasi tipe file
    if (!file.type.startsWith('image/')) {
      setError('Hanya berkas gambar yang diperbolehkan');
      return;
    }
    // Validasi ukuran file (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran gambar maksimal adalah 5MB');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const res = await apiService.uploadFile(file);
      if (res.success && res.data?.url) {
        // Gabungkan backend url jika URL adalah path relatif
        const backendUrl = process.env.NEXT_PUBLIC_API_URL 
          ? process.env.NEXT_PUBLIC_API_URL.replace('/api/v1', '') 
          : 'http://localhost:8080';
        onChange(backendUrl + res.data.url);
      } else {
        setError(res.message || 'Gagal mengunggah berkas');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Terjadi kesalahan saat mengunggah');
    } finally {
      setUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await uploadFile(file);
    }
  };

  const handleRemove = () => {
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getAspectClass = () => {
    if (aspectRatio === 'video') return 'aspect-video';
    if (aspectRatio === 'square') return 'aspect-square';
    return 'min-h-[140px]';
  };

  return (
    <div className="space-y-2">
      {label && (
        <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-wider">
          {label}
        </span>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 p-3 rounded text-red-500 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative w-full rounded-lg border-2 border-dashed transition-all duration-200 cursor-pointer flex flex-col items-center justify-center p-6 text-center ${getAspectClass()} ${
          value
            ? 'border-emerald-500/50 bg-[#111]'
            : 'border-[#333] hover:border-[#ffd700]/50 bg-[#161616]/40 hover:bg-[#161616]/70'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-[#ffd700]" />
            <span className="text-xs text-gray-400 font-medium animate-pulse">Mengunggah gambar...</span>
          </div>
        ) : value ? (
          <div className="relative group w-full h-full min-h-[120px] flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="max-h-[160px] max-w-full rounded object-contain"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove();
              }}
              className="absolute top-0 right-0 p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full hover:scale-105 transition-all shadow-md cursor-pointer"
              title="Hapus Gambar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#222] border border-[#333] flex items-center justify-center text-gray-400 transition-colors">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{placeholder}</p>
              <p className="text-[10px] text-gray-500 mt-1">Format: JPG, PNG, WebP (Maks. 5MB)</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
