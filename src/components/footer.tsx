import { Github, Twitter } from 'lucide-react';
import { Logo } from './logo';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 mt-24 py-8">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4">
        <Logo />
        <p className="text-sm text-muted-foreground order-last sm:order-none">
          &copy; {new Date().getFullYear()} Kanvas. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Twitter">
            <Twitter className="h-5 w-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="GitHub">
            <Github className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
