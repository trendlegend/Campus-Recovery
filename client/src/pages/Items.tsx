import { useState } from "react";
import { useItems } from "@/hooks/use-items";
import { ItemCard } from "@/components/ItemCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Items() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"lost" | "found" | "returned" | undefined>(undefined);
  
  // Debounce search could be added here for optimization
  const { data: items, isLoading } = useItems({ search, status });

  const clearFilters = () => {
    setSearch("");
    setStatus(undefined);
  };

  return (
    <div className="container py-10 px-4 md:px-6 min-h-screen">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Browse Items</h1>
        <p className="text-muted-foreground">Search through lost and found reports to find your belongings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8 items-end md:items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by keywords..." 
            className="pl-9 w-full bg-background"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="w-full md:w-[200px]">
          <Select value={status || "all"} onValueChange={(val) => setStatus(val === "all" ? undefined : val as any)}>
            <SelectTrigger>
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Items</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
              <SelectItem value="found">Found</SelectItem>
              <SelectItem value="returned">Returned</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {(search || status) && (
          <Button variant="ghost" onClick={clearFilters} className="px-3 text-muted-foreground">
            <FilterX className="mr-2 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : items && items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border">
          <Search className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No items found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          <Button variant="link" onClick={clearFilters} className="mt-2 text-primary">
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}
