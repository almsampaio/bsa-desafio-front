import { Button } from '@/components/ui/button';
import { HeartIcon } from 'lucide-react';

export const MainVideo = () => {
  return (
    <div className="flex flex-col w-full pr-4">
      <div className="w-full aspect-video">
        <iframe
          id="existing-iframe-example"
          className="w-full h-full rounded-2xl"
          src="https://www.youtube.com/embed/M7lc1UVf-VE?enablejsapi=1"
        ></iframe>
      </div>

      <div className="flex justify-between py-4">
        <div className="flex flex-col gap">
          <h2 className="text-2xl font-bold">Titulo do video</h2>
          <p className="text-zinc-400">604,929,847 visualizações</p>
        </div>

        <Button className="h-10 w-10">
          <HeartIcon className="size-6" />
        </Button>
      </div>
    </div>
  );
};
