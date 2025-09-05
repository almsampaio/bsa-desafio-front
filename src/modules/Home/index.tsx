'use client';

import {
  fetchYouTubePopularVideos,
  fetchYouTubeVideos,
  fetchYouTubeVideosStats,
} from '@/api/youtube';
import { VideoItem } from '@/components/common/VideoItem/VideoItem';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';

export const Home = () => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') || '';

  const { data, isLoading, error } = useQuery({
    queryKey: ['list-videos', searchTerm],
    queryFn: () =>
      searchTerm ? fetchYouTubeVideos(searchTerm) : fetchYouTubePopularVideos(),
  });

  const items = data?.items || [];
  const ids = items.map((item: any) => item.id.videoId);

  const { data: stats } = useQuery({
    queryKey: ['youtube-stats', ids],
    queryFn: () => fetchYouTubeVideosStats(ids),
    enabled: ids.length > 0,
  });

  if (isLoading) return <p>Carregando...</p>;
  if (error instanceof Error) return <p>Erro: {error.message}</p>;

  const statsMap: Record<string, any> = {};
  stats?.items?.forEach((v: any) => {
    statsMap[v.id] = v.statistics;
  });

  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] overflow-hidden">
      <Header />

      <Sidebar />

      <main className="w-full h-full overflow-auto p-8">
        <div className="h-full overflow-auto scrollable-element">
          <div className="h-fit w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
            {data.items?.map((item: any) => (
              <VideoItem
                videoId={searchTerm ? item.id.videoId : item.id}
                key={searchTerm ? item.id.videoId : item.id}
                src={item.snippet.thumbnails.high.url}
                views={statsMap[item.id.videoId]?.viewCount}
                title={item.snippet.title}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
