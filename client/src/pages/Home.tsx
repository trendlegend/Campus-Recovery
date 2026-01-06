import { Link } from "wouter";
import { ArrowRight, Search, PlusCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemCard } from "@/components/ItemCard";
import { useItems } from "@/hooks/use-items";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: recentItems, isLoading } = useItems();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full bg-primary py-24 md:py-32 lg:py-40 overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-64 w-64 rounded-full bg-accent blur-3xl" />
        </div>
        
        <div className="container relative z-10 px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <h1 className="text-3xl font-display font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-white">
                Lost something on campus? <br/>
                <span className="text-accent">Let's find it together.</span>
              </h1>
              <p className="max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                The official centralized hub for lost and found items. Report lost belongings or help returned found items to their owners.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/report-lost">
                    I Lost Something
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-white border-white/30 hover:bg-white/10 hover:text-white">
                  <Link href="/report-found">
                    I Found Something
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* Hero Image / Illustration */}
            <div className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last">
              {/* Unsplash image: University campus library vibe */}
              {/* Note: In a real app I'd use a specific illustration, but here using a generic campus placeholder */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 to-accent/20 mix-blend-multiply z-10 rounded-xl"></div>
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop"
                alt="University Campus"
                className="h-full w-full object-cover rounded-xl shadow-2xl"
              />
              
              <div className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg max-w-xs hidden sm:block">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span className="font-bold text-sm text-foreground">Trusted Community</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Verified student logins ensure a safe and trustworthy recovery process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl shadow-sm border border-border/50">
              <div className="p-3 bg-primary/10 rounded-full">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Easy Search</h3>
              <p className="text-muted-foreground">
                Quickly filter through hundreds of items by category, date, or location to find what you're looking for.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl shadow-sm border border-border/50">
              <div className="p-3 bg-primary/10 rounded-full">
                <PlusCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Quick Reporting</h3>
              <p className="text-muted-foreground">
                Found something? Report it in seconds. Lost something? Post a request immediately to alert the community.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 p-6 bg-background rounded-xl shadow-sm border border-border/50">
              <div className="p-3 bg-primary/10 rounded-full">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Secure Returns</h3>
              <p className="text-muted-foreground">
                Coordinate returns safely through our platform with verified university credentials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Items Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="space-y-1">
              <h2 className="text-3xl font-display font-bold tracking-tight">Recent Activity</h2>
              <p className="text-muted-foreground">Latest items reported lost or found on campus.</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/items">View All Items</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[200px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))
            ) : recentItems && recentItems.length > 0 ? (
              recentItems.slice(0, 4).map((item) => (
                <ItemCard key={item.id} item={item} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No items reported yet. Be the first!
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
