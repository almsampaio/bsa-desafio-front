'use client';

import { fetchYouTubeVideosStats } from '@/api/youtube';
import { VideoItem } from '@/components/common/VideoItem/VideoItem';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { useFavorites } from '@/hooks/useFavorites';
import { useQuery } from '@tanstack/react-query';

export const Favorites = () => {
  const { favorites } = useFavorites();

  const { data, isLoading, error } = useQuery({
    queryKey: ['youtube-favorites', favorites],
    queryFn: () => fetchYouTubeVideosStats(favorites),
    enabled: favorites.length > 0,
  });

  if (favorites.length === 0) return <p>Você não tem vídeos favoritos.</p>;
  if (isLoading) return <p>Carregando favoritos...</p>;
  if (error instanceof Error) return <p>Erro: {error.message}</p>;

  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] overflow-hidden">
      <Header />

      <Sidebar />

      <main className="w-full h-full overflow-auto p-8">
        <div className="h-full overflow-auto scrollable-element">
          <div className="h-fit w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
            {data.items?.map((item: any) => (
              <VideoItem
                videoId={item.id}
                key={item.id}
                src={item.snippet.thumbnails.high.url}
                views={item.statistics.viewCount}
                title={item.snippet.title}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
