import { Paintbrush } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Paintbrush className="h-7 w-7 text-primary" />
      <span className="text-2xl font-black font-headline tracking-tighter text-foreground">Kanvas</span>
    </div>
  );
}
