import { Brush, Rocket, Users } from 'lucide-react';
import { Logo } from '@/components/logo';
import { ProgressSection } from '@/components/progress-section';
import { WaitlistForm } from '@/components/waitlist-form';
import { Footer } from '@/components/footer';

function Feature({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-2">
      <div className="bg-primary/10 p-3 rounded-full">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="py-8">
          <div className="container mx-auto px-4">
             <Logo />
          </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto flex flex-col items-center gap-8 px-4 text-center">
            <div className="animate-in fade-in-0 slide-in-from-top-5 duration-500 delay-200 fill-mode-backwards space-y-4">
                <h1 className="text-4xl font-black font-headline tracking-tighter sm:text-5xl md:text-6xl">
                    The Future of Digital Creation
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Join the waitlist for Kanvas, the revolutionary platform that redefines creativity. Be the first to know when we launch.
                </p>
            </div>
          
            <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-300 fill-mode-backwards">
                <WaitlistForm />
            </div>

            <div className="w-full max-w-md mt-4">
                <ProgressSection />
            </div>

            <div className="mt-20 w-full max-w-4xl animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-500 fill-mode-backwards">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
                <Feature 
                  icon={Rocket}
                  title="Blazing Fast"
                  description="Experience a seamless workflow with our performance-optimized tools."
                />
                <Feature 
                  icon={Brush}
                  title="Limitless Creativity"
                  description="Unleash your imagination with an extensive suite of design features."
                />
                <Feature 
                  icon={Users}
                  title="Collaborate Live"
                  description="Work with your team in real-time, no matter where they are."
                />
              </div>
            </div>

        </section>
      </main>
      <Footer />
    </div>
  );
}
