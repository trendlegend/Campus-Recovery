import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useCreateItem } from "@/hooks/use-items";
import { ItemForm } from "@/components/ItemForm";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function ReportFound() {
  const { user, isLoading: authLoading } = useAuth();
  const createMutation = useCreateItem();
  const [, setLocation] = useLocation();

  const onSubmit = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setLocation("/items");
      }
    });
  };

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="container py-20 flex flex-col items-center justify-center text-center">
        <ShieldCheck className="h-16 w-16 text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-4">Authentication Required</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Thank you for being a good samaritan! Please log in to report the found item so the owner can contact you securely.
        </p>
        <div className="flex gap-4">
          <a href="/api/login" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
            Log In to Continue
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10 px-4 md:px-6 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">Report Found Item</h1>
        <p className="text-muted-foreground mt-2">
          Help return this item to its rightful owner.
        </p>
      </div>

      <Card className="border-border shadow-md">
        <CardHeader className="bg-emerald-50/50 dark:bg-emerald-950/10 border-b pb-6">
          <CardTitle className="text-emerald-800 dark:text-emerald-400">Found Item Details</CardTitle>
          <CardDescription>
            Thank you for helping keep our campus honest and secure.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ItemForm 
            type="found"
            isLoading={createMutation.isPending}
            onSubmit={onSubmit}
          />
        </CardContent>
      </Card>
    </div>
  );
}
