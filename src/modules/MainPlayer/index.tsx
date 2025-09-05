'use client';

import {
  fetchYouTubePopularVideos,
  fetchYouTubeVideos,
  fetchYouTubeVideosStats,
} from '@/api/youtube';
import { MainVideo } from '@/components/common/MainVideo/MainVideo';
import { VideoItem } from '@/components/common/VideoItem/VideoItem';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import React from 'react';

type MainPlayerProps = {
  params: Promise<{ videoId: string }>;
};

export const MainPlayer = ({ params }: MainPlayerProps) => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') || '';

  const { videoId } = React.use(params);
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

  if (videoId === undefined) return <p>Carregando...</p>;

  if (isLoading) return <p>Carregando...</p>;
  if (error instanceof Error) return <p>Erro: {error.message}</p>;

  const videos = (data?.items || []).filter(
    (item: any) => item.id.videoId !== videoId,
  );

  const statsMap: Record<string, any> = {};
  stats?.items?.forEach((v: any) => {
    statsMap[v.id] = v.statistics;
  });

  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] overflow-hidden">
      <Header />

      <Sidebar />

      <main className="w-full h-full overflow-auto p-4 md:p-8">
        <div className="h-full overflow-auto scrollable-element">
          <div className="h-fit w-full grid md:grid-cols-[70%_30%]">
            <MainVideo videoId={videoId} />

            <div className="flex flex-col px-4 gap-8 mr-4 md:mr-0">
              {videos?.map((item: any) => (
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
        </div>
      </main>
    </div>
  );
};
