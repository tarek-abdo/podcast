import PodcastApp from '@/components/PodcastApp';
import type { Episode } from '@/lib/types';

export async function fetchPodcasts(): Promise<Episode[]> {
  try {
    const res = await fetch('http://localhost:5000/api/podcasts', { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch podcasts:', res.statusText);
      return [];
    }
    const data = await res.json();

    return (data || []).map((item: any) => ({
      _id: item._id ?? item.id ?? undefined,
      title: item.title ?? item.name ?? '',
      host: item.host ?? item.members ?? item.guests ?? '',
      description: item.description ?? item.summary ?? '',
      imageUrl: item.imageUrl ?? item.thumbnail ?? item.image ?? '',
      audioUrl: item.audioUrl ?? item.audio ?? item.file ?? '',
      createdAt: item.createdAt ?? item.published_at ?? undefined,
    }));
  } catch (err) {
    console.error('Error fetching podcasts:', err);
    return [];
  }
}

export default async function Home() {
  const episodes = await fetchPodcasts();
  return (
    <div>
      <PodcastApp episodes={episodes} />
    </div>
  )
  
}
