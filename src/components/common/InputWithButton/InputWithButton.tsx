import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import React from 'react';

export type InputWithButtonProps =
  React.InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
    buttonContent?: React.ReactNode;
    onButtonClick?: (value: string) => void;
    inputClassName?: string;
    buttonClassName?: string;
  };

export default function InputWithButton({
  label,
  buttonContent = 'Enviar',
  onButtonClick,
  inputClassName,
  buttonClassName,
  ...inputProps
}: InputWithButtonProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (onButtonClick && inputRef.current) {
      onButtonClick(inputRef.current.value);
    }
  };

  return (
    <div className="w-full max-w-md">
      {label && (
        <Label className="mb-2 block text-sm font-medium text-muted-foreground">
          {label}
        </Label>
      )}

      <div className="relative flex w-full items-center">
        <Input
          {...inputProps}
          ref={inputRef}
          className={cn('pr-28', inputClassName)}
          aria-label={inputProps.placeholder || label || 'input-with-button'}
        />

        <div className="absolute right-0">
          <Button
            onClick={handleClick}
            className={cn('rounded-l-none', buttonClassName)}
          >
            {buttonContent}
          </Button>
        </div>
      </div>
    </div>
  );
}
