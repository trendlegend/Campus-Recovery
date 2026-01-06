import { useItems } from "@/hooks/use-items";
import { useAuth } from "@/hooks/use-auth";
import { ItemCard } from "@/components/ItemCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function MyItems() {
  const { user, isLoading: authLoading } = useAuth();
  // Fetch ALL items first (filtering happens on client side for now as API doesn't support my-items filter yet)
  // In a real production app, you'd add a specific endpoint or filter query param
  const { data: allItems, isLoading: itemsLoading } = useItems();

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Please log in</h2>
        <Button asChild>
          <a href="/api/login">Log In</a>
        </Button>
      </div>
    );
  }

  const myItems = allItems?.filter(item => item.userId === user.id);

  return (
    <div className="container py-10 px-4 md:px-6 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">My Listings</h1>
          <p className="text-muted-foreground mt-1">Manage items you have reported.</p>
        </div>
        <Button asChild>
          <Link href="/report-lost">
            <Plus className="mr-2 h-4 w-4" />
            Report New
          </Link>
        </Button>
      </div>

      {itemsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : myItems && myItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {myItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border">
          <h3 className="text-lg font-semibold text-foreground mb-2">No items reported yet</h3>
          <p className="text-muted-foreground mb-6">You haven't posted any lost or found items.</p>
          <div className="flex justify-center gap-4">
            <Button asChild variant="outline">
              <Link href="/report-lost">Report Lost</Link>
            </Button>
            <Button asChild>
              <Link href="/report-found">Report Found</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
