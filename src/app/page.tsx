import { LayoutTemplate, Table, Palette, Share2, Users, MoveRight } from 'lucide-react';
import Image from 'next/image';
import { Logo } from '@/components/logo';
import { ProgressSection } from '@/components/progress-section';
import { WaitlistForm } from '@/components/waitlist-form';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

function Feature({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) {
  return (
    <div className="flex flex-col">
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

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
             <Logo />
             <Button>Get Started</Button>
          </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20 sm:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                  <h1 className="text-4xl font-black font-headline tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                      Build Custom Dashboards, Visually.
                  </h1>
                  <p className="max-w-[500px] text-lg text-muted-foreground">
                      Kanvas is a dashboard builder that makes it easy to connect your data (CSV, DB, API) and create stunning, custom admin panels.
                  </p>
                  <div className="w-full max-w-md">
                      <WaitlistForm />
                  </div>
                   <div className="w-full max-w-md pt-4">
                      <ProgressSection />
                  </div>
              </div>
              <div className="relative h-96 w-full rounded-lg overflow-hidden border">
                {heroImage && (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description} 
                    fill 
                    className="object-cover" 
                    data-ai-hint={heroImage.imageHint} 
                  />
                )}
              </div>
            </div>
        </section>

        <section className="bg-secondary/50 py-20 sm:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Kanvas?</h2>
              <p className="mt-4 text-lg text-muted-foreground">Everything you need to build powerful internal tools.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              <Feature 
                icon={LayoutTemplate}
                title="Drag & Drop Layout"
                description="Easily arrange components to create your perfect dashboard."
              />
              <Feature 
                icon={Table}
                title="Reusable Components"
                description="Utilize tables, charts, and KPI cards to visualize your data."
              />
              <Feature 
                icon={Palette}
                title="Theme Customization"
                description="Customize the visual theme to match your brand's identity."
              />
              <Feature 
                icon={Share2}
                title="Export & Share"
                description="Export, share, or embed your dashboards with a single click."
              />
              <Feature 
                icon={Users}
                title="User Role Management"
                description="Control access and permissions with built-in role management."
              />
              <div className="flex flex-col bg-card p-6 rounded-lg">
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

      </main>
      <Footer />
    </div>
  );
}
