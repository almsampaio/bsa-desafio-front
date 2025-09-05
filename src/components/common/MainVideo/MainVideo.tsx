import { fetchYouTubeVideoDetails } from '@/api/youtube';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { HeartIcon } from 'lucide-react';
import { notFound } from 'next/navigation';
import React from 'react';

type MainVideoProps = {
  videoId: string;
};

export const MainVideo = ({ videoId }: MainVideoProps) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['youtube-video', videoId],
    queryFn: () => fetchYouTubeVideoDetails(videoId),
  });

  if (isLoading) return <p>Carregando...</p>;
  if (error instanceof Error) return <p>Erro: {error.message}</p>;

  const video = data.items?.[0];
  if (!video) return notFound();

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
          <h2 className="text-2xl font-bold">{video.snippet.title}</h2>
          <p className="text-zinc-400">
            {parseInt(video.statistics.viewCount).toLocaleString('pt-BR')}{' '}
            visualizações
          </p>
        </div>

        <Button className="h-10 w-10">
          <HeartIcon className="size-6" />
        </Button>
      </div>
    </div>
  );
};
