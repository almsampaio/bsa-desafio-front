'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type VideoItemProps = {
  src: string;
  title: string;
  videoId: string;
  views: string;
};

export const VideoItem = ({ src, title, videoId, views }: VideoItemProps) => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  const href = searchTerm
    ? `/${videoId}?q=${encodeURIComponent(searchTerm)}`
    : `/${videoId}`;

  return (
    <Link
      href={href}
      className="group transition-all drop-shadow-lg hover:drop-shadow-amber-900 bg-slate-800 rounded-3xl overflow-hidden"
    >
      <div className="w-full aspect-video">
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={src}
            alt={title}
            className="group-hover:scale-105 transition-all duration-300 object-cover"
            fill
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-zinc-400">
          {parseInt(views).toLocaleString('pt-BR')} visualizações
        </p>
      </div>
    </Link>
  );
};
