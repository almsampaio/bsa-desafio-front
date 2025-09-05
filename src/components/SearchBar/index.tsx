'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import InputWithButton from '../common/InputWithButton/InputWithButton';
import { SearchIcon } from 'lucide-react';

export default function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultQuery = searchParams.get('q') || '';

  const handleButtonClick = (value: string) => {
    const newValue = value.trim();
    if (!newValue) return;
    router.push(`/?q=${encodeURIComponent(newValue)}`);
  };

  return (
    <InputWithButton
      defaultValue={defaultQuery}
      onButtonClick={handleButtonClick}
      placeholder="Pesquisar"
      buttonContent={<SearchIcon className="size-5" />}
    />
  );
}
