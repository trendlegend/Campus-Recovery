import { Link } from "wouter";
import { format } from "date-fns";
import { MapPin, Calendar, CheckCircle2, XCircle, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Item } from "@shared/schema";

interface ItemCardProps {
  item: Item & { matchScore?: number; matchReason?: string };
}

export function ItemCard({ item }: ItemCardProps) {
  const statusConfig = {
    lost: { 
      label: "Lost", 
      color: "bg-destructive/10 text-destructive border-destructive/20", 
      icon: XCircle 
    },
    found: { 
      label: "Found", 
      color: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20", 
      icon: CheckCircle2 
    },
    returned: { 
      label: "Returned", 
      color: "bg-primary/10 text-primary border-primary/20", 
      icon: CheckCircle2 
    }
  };

  const config = statusConfig[item.status as keyof typeof statusConfig];
  const StatusIcon = config.icon;

  return (
    <Link href={`/items/${item.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/50 bg-card">
        <div className="aspect-video w-full overflow-hidden bg-muted relative">
          {item.imageUrl ? (
            <img 
              src={item.imageUrl} 
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-secondary/30 text-muted-foreground">
              <Search className="h-10 w-10 opacity-20" />
            </div>
          )}
          
          <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
            {item.matchScore !== undefined && item.matchScore > 0 && (
              <Badge variant="secondary" className="bg-accent/90 text-accent-foreground border-accent shadow-sm backdrop-blur-sm animate-in fade-in zoom-in duration-500">
                AI Match: {item.matchScore}%
              </Badge>
            )}
            <Badge className={`${config.color} border font-medium px-2.5 py-0.5 shadow-sm backdrop-blur-sm`}>
              <StatusIcon className="mr-1.5 h-3.5 w-3.5" />
              {config.label}
            </Badge>
          </div>
        </div>

        <CardHeader className="p-4 pb-2">
          <h3 className="line-clamp-1 font-display text-lg font-bold group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          {item.matchReason && (
            <p className="text-[10px] text-accent font-semibold uppercase tracking-wider animate-in slide-in-from-left-2 duration-500">
              {item.matchReason}
            </p>
          )}
        </CardHeader>

        <CardContent className="p-4 pt-0">
          <p className="line-clamp-2 text-sm text-muted-foreground mb-4 h-10">
            {item.description}
          </p>
          
          <div className="flex flex-col gap-2 text-xs text-muted-foreground/80 font-medium">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span className="truncate">{item.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-accent" />
              <span>{format(new Date(item.dateLostOrFound), "MMMM d, yyyy")}</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 border-t bg-muted/20 mt-auto">
          <div className="w-full pt-3 text-center text-xs font-semibold text-primary group-hover:underline">
            View Details
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
