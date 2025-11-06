
import { LayoutTemplate, Table, Palette, Share2, Users, MoveRight } from 'lucide-react';
import Image from 'next/image';
import { Logo } from '@/components/logo';
import { ProgressSection } from '@/components/progress-section';
import { WaitlistForm } from '@/components/waitlist-form';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function Feature({ icon: Icon, title, description, delay }: { icon: React.ElementType, title: string, description: string, delay: number }) {
  return (
    <div 
      className="flex flex-col animate-in fade-in-0 slide-in-from-bottom-5 duration-500 fill-mode-backwards"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="mb-4">
        <Icon className="h-8 w-8 text-foreground" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const heroImageLeft = PlaceHolderImages.find(p => p.id === 'hero-left');
  const heroImageRight = PlaceHolderImages.find(p => p.id === 'hero-right');

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 duration-500">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
             <Logo />
             <Button>Join Waitlist</Button>
          </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 sm:py-32">
            <div className="flex flex-col items-center text-center space-y-8">
                <div className="space-y-6">
                    <h1 className="text-4xl font-black font-headline tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-100 fill-mode-backwards">
                        Build Custom Dashboards, Visually.
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg text-muted-foreground animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-200 fill-mode-backwards">
                        Kanvas is a dashboard builder that makes it easy to connect your data (CSV, DB, API) and create stunning, custom admin panels.
                    </p>
                </div>
                <div className="relative w-full max-w-5xl flex justify-center items-center animate-in fade-in-0 zoom-in-95 duration-500 delay-200 fill-mode-backwards">
                    {heroImageLeft && (
                        <div className="relative h-64 w-96 rounded-lg overflow-hidden border shadow-lg -mr-24 transform -rotate-6">
                            <Image 
                                src={heroImageLeft.imageUrl} 
                                alt={heroImageLeft.description} 
                                fill 
                                className="object-cover" 
                                data-ai-hint={heroImageLeft.imageHint} 
                            />
                        </div>
                    )}
                    {heroImage && (
                        <div className="relative z-10 h-80 w-[30rem] rounded-lg overflow-hidden border-2 border-primary shadow-2xl">
                            <Image 
                                src={heroImage.imageUrl} 
                                alt={heroImage.description} 
                                fill 
                                className="object-cover" 
                                data-ai-hint={heroImage.imageHint} 
                            />
                        </div>
                    )}
                    {heroImageRight && (
                        <div className="relative h-64 w-96 rounded-lg overflow-hidden border shadow-lg -ml-24 transform rotate-6">
                            <Image 
                                src={heroImageRight.imageUrl} 
                                alt={heroImageRight.description} 
                                fill 
                                className="object-cover" 
                                data-ai-hint={heroImageRight.imageHint} 
                            />
                        </div>
                    )}
              </div>
            </div>
        </section>

        <section className="py-20 sm:py-32 bg-secondary/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-6xl sm:text-8xl font-black tracking-tighter text-foreground/80 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-150 fill-mode-backwards">
              Coming Soon
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-250 fill-mode-backwards">
              We're putting the finishing touches on Kanvas and are excited to share it with the world. Join the waitlist to be among the first to experience the future of dashboard creation.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 fill-mode-backwards">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Kanvas?</h2>
              <p className="mt-4 text-lg text-muted-foreground">Everything you need to build powerful internal tools.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              <Feature 
                icon={LayoutTemplate}
                title="Drag & Drop Layout"
                description="Easily arrange components to create your perfect dashboard."
                delay={200}
              />
              <Feature 
                icon={Table}
                title="Reusable Components"
                description="Utilize tables, charts, and KPI cards to visualize your data."
                delay={300}
              />
              <Feature 
                icon={Palette}
                title="Theme Customization"
                description="Customize the visual theme to match your brand's identity."
                delay={400}
              />
              <Feature 
                icon={Share2}
                title="Export & Share"
                description="Export, share, or embed your dashboards with a single click."
                delay={500}
              />
              <Feature 
                icon={Users}
                title="User Role Management"
                description="Control access and permissions with built-in role management."
                delay={600}
              />
              <div 
                className="flex flex-col bg-card p-6 rounded-lg animate-in fade-in-0 slide-in-from-bottom-5 duration-500 fill-mode-backwards"
                style={{ animationDelay: `700ms` }}
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">And much more...</h3>
                  <p className="text-muted-foreground">Explore all features and start building today.</p>
                </div>
                <Button variant="ghost" className="justify-start p-0 h-auto mt-4 text-lg font-bold group">
                  See all features <MoveRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-32">
            <div className="container mx-auto px-4 flex flex-col items-center text-center">
                 <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 fill-mode-backwards" style={{animationDelay: '100ms'}}>Join the Waitlist</h2>
                 <p className="mb-8 text-lg text-muted-foreground max-w-2xl animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-200 fill-mode-backwards">
                    Be the first to know when Kanvas launches. Join our community of pioneers and get exclusive early access.
                 </p>
                 <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-300 fill-mode-backwards">
                      <WaitlistForm />
                  </div>
                   <div className="w-full max-w-md pt-4 animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-400 fill-mode-backwards">
                      <ProgressSection />
                  </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
