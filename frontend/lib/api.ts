import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

function normalizeData(obj: any): any {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(normalizeData);
  }
  const normalized: any = { ...obj };
  
  // Copy keys to support both camelCase, snake_case, and CapitalCase seamlessly
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    const lower = key.toLowerCase();
    
    // Auto-normalize known keys
    if (lower === 'id') {
      normalized.id = val;
      normalized.ID = val;
    } else if (lower === 'name') {
      normalized.name = val;
      normalized.Name = val;
    } else if (lower === 'slug') {
      normalized.slug = val;
      normalized.Slug = val;
    } else if (lower === 'scientificname' || lower === 'scientific_name') {
      normalized.scientificName = val;
      normalized.scientific_name = val;
      normalized.ScientificName = val;
    } else if (lower === 'description') {
      normalized.description = val;
      normalized.Description = val;
    } else if (lower === 'habitat') {
      normalized.habitat = val;
      normalized.Habitat = val;
    } else if (lower === 'watertype' || lower === 'water_type') {
      normalized.waterType = val;
      normalized.water_type = val;
      normalized.WaterType = val;
    } else if (lower === 'activitytime' || lower === 'activity_time') {
      normalized.activityTime = val;
      normalized.activity_time = val;
      normalized.ActivityTime = val;
    } else if (lower === 'difficulty') {
      normalized.difficulty = val;
      normalized.Difficulty = val;
    } else if (lower === 'size') {
      normalized.size = val;
      normalized.Size = val;
    } else if (lower === 'weight') {
      normalized.weight = val;
      normalized.Weight = val;
    } else if (lower === 'imageurl' || lower === 'image_url') {
      normalized.imageUrl = val;
      normalized.image_url = val;
      normalized.ImageURL = val;
      normalized.ImageUrl = val;
    } else if (lower === 'iconurl' || lower === 'icon_url') {
      normalized.iconUrl = val;
      normalized.icon_url = val;
      normalized.IconURL = val;
      normalized.IconUrl = val;
    } else if (lower === 'avatarurl' || lower === 'avatar_url') {
      normalized.avatarUrl = val;
      normalized.avatar_url = val;
      normalized.AvatarURL = val;
      normalized.AvatarUrl = val;
    } else if (lower === 'categories') {
      normalized.categories = val;
      normalized.Categories = val;
    } else if (lower === 'address') {
      normalized.address = val;
      normalized.Address = val;
    } else if (lower === 'latitude') {
      normalized.latitude = val;
      normalized.Latitude = val;
    } else if (lower === 'longitude') {
      normalized.longitude = val;
      normalized.Longitude = val;
    } else if (lower === 'entryfee' || lower === 'entry_fee') {
      normalized.entryFee = val;
      normalized.entry_fee = val;
      normalized.EntryFee = val;
    } else if (lower === 'operatinghours' || lower === 'operating_hours') {
      normalized.operatingHours = val;
      normalized.operating_hours = val;
      normalized.OperatingHours = val;
    } else if (lower === 'contact') {
      normalized.contact = val;
      normalized.Contact = val;
    } else if (lower === 'whatsapp') {
      normalized.whatsapp = val;
      normalized.Whatsapp = val;
    } else if (lower === 'instagram') {
      normalized.instagram = val;
      normalized.Instagram = val;
    } else if (lower === 'facebook') {
      normalized.facebook = val;
      normalized.Facebook = val;
    } else if (lower === 'tiktok') {
      normalized.tiktok = val;
      normalized.Tiktok = val;
    } else if (lower === 'website') {
      normalized.website = val;
      normalized.Website = val;
    } else if (lower === 'mapurl' || lower === 'map_url') {
      normalized.mapUrl = val;
      normalized.map_url = val;
      normalized.MapURL = val;
    } else if (lower === 'fishid' || lower === 'fish_id') {
      normalized.fishId = val;
      normalized.fish_id = val;
      normalized.FishID = val;
    } else if (lower === 'fishname' || lower === 'fish_name') {
      normalized.fishName = val;
      normalized.fish_name = val;
      normalized.FishName = val;
    } else if (lower === 'fishslug' || lower === 'fish_slug') {
      normalized.fishSlug = val;
      normalized.fish_slug = val;
      normalized.FishSlug = val;
    } else if (lower === 'baitid' || lower === 'bait_id') {
      normalized.baitId = val;
      normalized.bait_id = val;
      normalized.BaitID = val;
    } else if (lower === 'baitname' || lower === 'bait_name') {
      normalized.baitName = val;
      normalized.bait_name = val;
      normalized.BaitName = val;
    } else if (lower === 'baitslug' || lower === 'bait_slug') {
      normalized.baitSlug = val;
      normalized.bait_slug = val;
      normalized.BaitSlug = val;
    } else if (lower === 'baittype' || lower === 'bait_type') {
      normalized.baitType = val;
      normalized.bait_type = val;
      normalized.BaitType = val;
    } else if (lower === 'baiturlimage' || lower === 'bait_image_url') {
      normalized.baitImageUrl = val;
      normalized.bait_image_url = val;
      normalized.BaitImageURL = val;
    } else if (lower === 'fishiconurl' || lower === 'fish_icon_url') {
      normalized.fishIconUrl = val;
      normalized.fish_icon_url = val;
      normalized.FishIconURL = val;
    } else if (lower === 'baiticonurl' || lower === 'bait_icon_url') {
      normalized.baitIconUrl = val;
      normalized.bait_icon_url = val;
      normalized.BaitIconURL = val;
    } else if (lower === 'percentage') {
      normalized.percentage = val;
      normalized.Percentage = val;
    } else if (lower === 'avgweight' || lower === 'avg_weight') {
      normalized.avgWeight = val;
      normalized.avg_weight = val;
      normalized.AvgWeight = val;
    } else if (lower === 'maxweight' || lower === 'max_weight') {
      normalized.maxWeight = val;
      normalized.max_weight = val;
      normalized.MaxWeight = val;
    } else if (lower === 'createdat' || lower === 'created_at') {
      normalized.createdAt = val;
      normalized.created_at = val;
      normalized.CreatedAt = val;
    } else if (lower === 'fullname' || lower === 'full_name') {
      normalized.fullName = val;
      normalized.full_name = val;
      normalized.FullName = val;
    } else if (lower === 'role') {
      normalized.role = val;
      normalized.Role = val;
    } else if (lower === 'effectivenessscore' || lower === 'effectiveness_score') {
      normalized.effectivenessScore = val;
      normalized.effectiveness_score = val;
      normalized.EffectivenessScore = val;
    } else if (lower === 'notes') {
      normalized.notes = val;
      normalized.Notes = val;
    }
  }
  return normalized;
}

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use((response) => {
  if (response.data && response.data.success && response.data.data) {
    response.data.data = normalizeData(response.data.data);
  }
  return response;
});


export const apiService = {
  // Auth
  login: async (payload: any) => {
    const res = await apiClient.post('/auth/login', payload);
    return res.data;
  },
  register: async (payload: any) => {
    const res = await apiClient.post('/auth/register', payload);
    return res.data;
  },
  getProfile: async () => {
    const res = await apiClient.get('/profile/me');
    return res.data;
  },
  updateProfile: async (payload: { fullName: string; avatarUrl: string }) => {
    const res = await apiClient.put('/profile/me', {
      full_name: payload.fullName,
      avatar_url: payload.avatarUrl,
    });
    return res.data;
  },
  uploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  // Fishes
  getFishes: async () => {
    const res = await apiClient.get('/fishes');
    return res.data;
  },
  getFishBySlug: async (slug: string) => {
    const res = await apiClient.get(`/fishes/${slug}`);
    return res.data;
  },
  getFishBaits: async (slug: string) => {
    const res = await apiClient.get(`/fishes/${slug}/baits`);
    return res.data;
  },

  // Baits
  getBaits: async () => {
    const res = await apiClient.get('/baits');
    return res.data;
  },
  getBaitBySlug: async (slug: string) => {
    const res = await apiClient.get(`/baits/${slug}`);
    return res.data;
  },

  // Spots
  getSpots: async (page = 1, limit = 12) => {
    const res = await apiClient.get(`/spots?page=${page}&limit=${limit}`);
    return res.data;
  },
  getSpotBySlug: async (slug: string) => {
    const res = await apiClient.get(`/spots/${slug}`);
    return res.data;
  },
  getNearbySpots: async (lat: number, lng: number, radius = 5000) => {
    const res = await apiClient.get(`/spots/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
    return res.data;
  },

  // Admin Stats
  getAdminStats: async () => {
    const res = await apiClient.get('/admin/stats');
    return res.data;
  },

  // CRUD Admin - Fishes
  createFish: async (payload: any) => {
    const res = await apiClient.post('/fishes', payload);
    return res.data;
  },
  updateFish: async (id: string, payload: any) => {
    const res = await apiClient.put(`/fishes/${id}`, payload);
    return res.data;
  },
  deleteFish: async (id: string) => {
    const res = await apiClient.delete(`/fishes/${id}`);
    return res.data;
  },
  linkFishBait: async (fishID: string, baitID: string, payload: any) => {
    const res = await apiClient.post(`/fishes/${fishID}/baits/${baitID}`, payload);
    return res.data;
  },
  unlinkFishBait: async (fishID: string, baitID: string) => {
    const res = await apiClient.delete(`/fishes/${fishID}/baits/${baitID}`);
    return res.data;
  },

  // CRUD Admin - Baits
  createBait: async (payload: any) => {
    const res = await apiClient.post('/baits', payload);
    return res.data;
  },
  updateBait: async (id: string, payload: any) => {
    const res = await apiClient.put(`/baits/${id}`, payload);
    return res.data;
  },
  deleteBait: async (id: string) => {
    const res = await apiClient.delete(`/baits/${id}`);
    return res.data;
  },
  getBaitFishes: async (slug: string) => {
    const res = await apiClient.get(`/baits/${slug}/fishes`);
    return res.data;
  },
  linkBaitFish: async (baitId: string, fishId: string, payload: { effectiveness_score: number; notes: string }) => {
    const res = await apiClient.post(`/baits/${baitId}/fishes/${fishId}`, payload);
    return res.data;
  },
  unlinkBaitFish: async (baitId: string, fishId: string) => {
    const res = await apiClient.delete(`/baits/${baitId}/fishes/${fishId}`);
    return res.data;
  },

  // CRUD Admin - Spots
  createSpot: async (payload: any) => {
    const res = await apiClient.post('/spots', payload);
    return res.data;
  },
  updateSpot: async (id: string, payload: any) => {
    const res = await apiClient.put(`/spots/${id}`, payload);
    return res.data;
  },
  deleteSpot: async (id: string) => {
    const res = await apiClient.delete(`/spots/${id}`);
    return res.data;
  },

  // Spot Relations (Public)
  getSpotFishes: async (slug: string) => {
    const res = await apiClient.get(`/spots/${slug}/fishes`);
    return res.data;
  },
  getSpotBaits: async (slug: string) => {
    const res = await apiClient.get(`/spots/${slug}/baits`);
    return res.data;
  },

  // Spot Relations (Admin)
  linkSpotFish: async (spotId: string, fishId: string, payload: { percentage: number; avg_weight: number; max_weight: number }) => {
    const res = await apiClient.post(`/spots/${spotId}/fishes/${fishId}`, payload);
    return res.data;
  },
  unlinkSpotFish: async (spotId: string, fishId: string) => {
    const res = await apiClient.delete(`/spots/${spotId}/fishes/${fishId}`);
    return res.data;
  },
  linkSpotBait: async (spotId: string, baitId: string, payload: { effectiveness_score: number; notes: string }) => {
    const res = await apiClient.post(`/spots/${spotId}/baits/${baitId}`, payload);
    return res.data;
  },
  unlinkSpotBait: async (spotId: string, baitId: string) => {
    const res = await apiClient.delete(`/spots/${spotId}/baits/${baitId}`);
    return res.data;
  },

  // CRUD Admin - Users
  getUsers: async () => {
    const res = await apiClient.get('/users');
    return res.data;
  },
  updateUserRole: async (id: string, role: string) => {
    const res = await apiClient.put(`/users/${id}/role`, { role });
    return res.data;
  },
  deleteUser: async (id: string) => {
    const res = await apiClient.delete(`/users/${id}`);
    return res.data;
  },
};

