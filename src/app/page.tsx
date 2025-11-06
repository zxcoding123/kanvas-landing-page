import { LayoutTemplate, Table, Palette, Share2, Users } from 'lucide-react';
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
                    Build Custom Dashboards, Visually
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Kanvas is a dashboard builder that makes it easy to connect your data (CSV, DB, API) and create stunning, custom admin panels.
                </p>
            </div>
          
            <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-300 fill-mode-backwards">
                <WaitlistForm />
            </div>

            <div className="w-full max-w-md mt-4">
                <ProgressSection />
            </div>

            <div className="mt-20 w-full max-w-5xl animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-500 fill-mode-backwards">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12">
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
              </div>
            </div>

        </section>
      </main>
      <Footer />
    </div>
  );
}
