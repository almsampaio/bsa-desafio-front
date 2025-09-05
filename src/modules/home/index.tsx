'use client';

import { MainVideo } from '@/components/common/MainVideo/MainVideo';
import { VideoItem } from '@/components/common/VideoItem/VideoItem';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export const Home = () => {
  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] overflow-hidden">
      <Header />

      <Sidebar />

      <main className="w-full h-full overflow-auto p-8">
        <div className="h-full overflow-auto scrollable-element">
          <div className="h-fit w-full grid grid-cols-[70%_30%]">
            <MainVideo />

            <div className="flex flex-col px-4 gap-8">
              <div className="flex items-center bg-slate-800 justify-between p-4 rounded-lg">
                <Label htmlFor="airplane-mode">Autoplay</Label>
                <Switch id="airplane-mode" />
              </div>

              <VideoItem />
              <VideoItem />
              <VideoItem />
              <VideoItem />
              <VideoItem />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
