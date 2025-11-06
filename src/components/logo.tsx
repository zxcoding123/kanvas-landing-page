import { Paintbrush } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-foreground text-background p-1.5 rounded-md">
        <Paintbrush className="h-5 w-5" />
      </div>
      <span className="text-2xl font-black font-headline tracking-tighter text-foreground">Kanvas</span>
    </div>
  );
}
