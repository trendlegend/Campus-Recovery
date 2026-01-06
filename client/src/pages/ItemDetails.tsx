import { useItem, useDeleteItem, useUpdateItem } from "@/hooks/use-items";
import { useAuth } from "@/hooks/use-auth";
import { Link, useRoute } from "wouter";
import { format } from "date-fns";
import { MapPin, Calendar, ArrowLeft, Mail, AlertTriangle, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Separator } from "@/components/ui/separator";

export default function ItemDetails() {
  const [, params] = useRoute("/items/:id");
  const id = parseInt(params?.id || "0");
  const { data: item, isLoading, error } = useItem(id);
  const { user } = useAuth();
  
  const deleteMutation = useDeleteItem();
  const updateMutation = useUpdateItem();

  if (isLoading) {
    return (
      <div className="container max-w-4xl py-10 px-4 md:px-6">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid gap-8 md:grid-cols-2">
          <Skeleton className="h-[400px] w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="container flex flex-col items-center justify-center min-h-[60vh]">
        <AlertTriangle className="h-16 w-16 text-destructive/50 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Item Not Found</h2>
        <p className="text-muted-foreground mb-6">The item you are looking for does not exist or has been removed.</p>
        <Button asChild>
          <Link href="/items">Back to Browse</Link>
        </Button>
      </div>
    );
  }

  const isOwner = user?.id === item.userId;

  const handleStatusChange = (newStatus: "returned" | "lost" | "found") => {
    updateMutation.mutate({ id: item.id, status: newStatus });
  };

  const statusColors = {
    lost: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    found: "bg-emerald-500 text-white hover:bg-emerald-600",
    returned: "bg-primary text-primary-foreground hover:bg-primary/90"
  };

  return (
    <div className="container max-w-5xl py-10 px-4 md:px-6 min-h-screen">
      <Link href="/items" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Items
      </Link>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Left Column: Image */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
            {item.imageUrl ? (
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-auto object-cover max-h-[500px]"
              />
            ) : (
              <div className="w-full h-[400px] bg-secondary/30 flex items-center justify-center text-muted-foreground">
                No Image Available
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Badge className={`capitalize px-3 py-1 text-sm font-medium border-0 ${statusColors[item.status as keyof typeof statusColors]}`}>
                {item.status}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Posted {format(new Date(item.createdAt || new Date()), "MMM d")}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              {item.title}
            </h1>

            <div className="flex flex-col gap-3 text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                <span>{item.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent" />
                <span>{item.status === 'lost' ? 'Lost' : 'Found'} on {format(new Date(item.dateLostOrFound), "MMMM d, yyyy")}</span>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {item.description}
            </p>
          </div>

          {/* Contact Info (Protected) */}
          <div className="bg-primary/5 rounded-xl p-5 border border-primary/10">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              Contact Information
            </h3>
            {user ? (
              <p className="text-foreground font-medium">
                {item.contactInfo || "No contact information provided."}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                <p className="text-sm text-muted-foreground">Log in to view contact details for this item.</p>
                <Button asChild size="sm" variant="outline" className="w-fit">
                  <a href="/api/login">Log In to View</a>
                </Button>
              </div>
            )}
          </div>

          {/* Owner Actions */}
          {isOwner && (
            <div className="pt-6 border-t mt-6 space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Owner Actions</h3>
              
              <div className="flex flex-col gap-3">
                {item.status !== "returned" && (
                  <Button 
                    onClick={() => handleStatusChange("returned")}
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <CheckCircle className="mr-2 h-4 w-4 text-emerald-600" />
                    Mark as Returned
                  </Button>
                )}
                
                {item.status === "returned" && (
                  <Button 
                    onClick={() => handleStatusChange("found")} // Or 'lost', simplification here
                    className="w-full justify-start"
                    variant="outline"
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    Reopen Listing
                  </Button>
                )}

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full justify-start">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Listing
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your listing.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => deleteMutation.mutate(item.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
