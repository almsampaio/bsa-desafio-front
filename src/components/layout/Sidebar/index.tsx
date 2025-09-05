import { Button } from '@/components/ui/button';
import { HomeIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';

export const Sidebar = () => {
  return (
    <aside className="border-r border-zinc-700 p-2 md:p-4 flex flex-col gap-2">
      <Link href="/" className="w-full">
        <Button variant="outline" className="flex w-full justify-start gap-4">
          <HomeIcon className="size-5" />
          <span className="translate-y-0.5 hidden md:inline">Início</span>
        </Button>
      </Link>
      <Link href="/favoritos" className="w-full">
        <Button variant="outline" className="flex justify-start gap-4">
          <StarIcon className="size-5" />
          <span className="translate-y-0.5 hidden md:inline">Favoritos</span>
        </Button>
      </Link>
    </aside>
  );
};
