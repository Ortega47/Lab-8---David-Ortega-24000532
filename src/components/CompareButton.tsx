import type React from 'react';
import { Scale, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompareButtonProps {
  isSelected: boolean;
  disabled?: boolean;
  onToggle: () => void;
}

export function CompareButton({
  isSelected,
  disabled = false,
  onToggle,
}: CompareButtonProps): React.ReactElement {
  return (
    <Button
      type="button"
      variant={isSelected ? 'default' : 'outline'}
      className="flex-1"
      onClick={onToggle}
      disabled={disabled && !isSelected}
    >
      {isSelected ? (
        <>
          <X className="h-4 w-4 mr-2" />
          Quitar
        </>
      ) : (
        <>
          <Scale className="h-4 w-4 mr-2" />
          Comparar
        </>
      )}
    </Button>
  );
}