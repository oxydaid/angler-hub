import { useState, useEffect } from 'react';
import { apiService } from '../lib/api';

export function useFishes() {
  const [fishes, setFishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFishes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getFishes();
      if (res.success) {
        setFishes(res.data || []);
      } else {
        setError(res.message || 'Gagal memuat data ikan');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Gagal terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFishes();
  }, []);

  return { fishes, loading, error, refetch: fetchFishes };
}

export function useFishDetail(slug: string) {
  const [fish, setFish] = useState<any>(null);
  const [baits, setBaits] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await apiService.getFishBySlug(slug);
        if (res.success) {
          setFish(res.data);
          
          // Fetch recommended baits
          try {
            const baitsRes = await apiService.getFishBaits(slug);
            if (baitsRes.success) {
              setBaits(baitsRes.data || []);
            }
          } catch (baitErr) {
            console.error('Failed to fetch baits affinity:', baitErr);
          }
        } else {
          setError(res.message || 'Gagal memuat detail ikan');
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Gagal memuat detail ikan');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  return { fish, baits, loading, error };
}
