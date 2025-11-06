import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image src="https://i.ibb.co/KxDz7trP/Untitled-design-8.png" alt="Kanvas Logo" width={32} height={32} className="rounded-md" />
      <span className="text-2xl font-black font-headline tracking-tighter text-foreground">Kanvas</span>
    </div>
  );
}
