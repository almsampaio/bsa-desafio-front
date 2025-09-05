import SearchInput from '@/components/SearchBar';
import Image from 'next/image';
import Link from 'next/link';

export const Header = () => {
  return (
    <header className="border-b border-zinc-700 p-6 col-span-2 flex justify-end items-center">
      <div className="mr-auto flex items-center gap-4">
        <Link href="/">
          <div className="relative aspect-3/1 h-10">
            <Image
              src="logo.svg"
              fill
              objectFit="contain"
              className="absolute"
              alt="Logo"
            />
          </div>
        </Link>
      </div>

      <SearchInput />
    </header>
  );
};
