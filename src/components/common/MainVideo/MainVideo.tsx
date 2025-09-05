import { fetchYouTubeVideoDetails } from '@/api/youtube';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { HeartIcon } from 'lucide-react';
import React from 'react';

type MainVideoProps = {
  videoId: string;
};

export const MainVideo = ({ videoId }: MainVideoProps) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['youtube-video', videoId],
    queryFn: () => fetchYouTubeVideoDetails(videoId),
    enabled: !!videoId,
  });

  const { toggleFavorite, isFavorite } = useFavorites();

  if (isLoading) return <p>Carregando...</p>;
  if (error instanceof Error) return <p>Erro: {error.message}</p>;

  const video = data.items?.[0];
  if (videoId === undefined || !video) return <p>Carregando...</p>;

  return (
    <div className="flex flex-col w-full pr-4">
      <div className="w-full aspect-video">
        <iframe
          className="w-full aspect-video rounded-lg"
          src={`https://www.youtube.com/embed/${videoId}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="flex justify-between py-4">
        <div className="flex flex-col gap">
          <h1 className="text-lg md:text-2xl font-bold">
            {video.snippet.title}
          </h1>
          <p className="text-zinc-400">
            {parseInt(video.statistics.viewCount).toLocaleString('pt-BR')}{' '}
            visualizações
          </p>
        </div>

        <Button onClick={() => toggleFavorite(videoId)} className="h-10 w-10">
          <HeartIcon
            className={cn(
              'size-6 transition-all',
              isFavorite(videoId) ? 'fill-white text-white' : '',
            )}
          />
        </Button>
      </div>
    </div>
  );
};
