import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useCreateItem } from "@/hooks/use-items";
import { ItemForm } from "@/components/ItemForm";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function ReportLost() {
  const { user, isLoading: authLoading } = useAuth();
  const createMutation = useCreateItem();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!authLoading && !user) {
      // Redirect handled by auth wrapper or user sees login prompt
    }
  }, [authLoading, user]);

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
        <ShieldAlert className="h-16 w-16 text-primary mb-6" />
        <h1 className="text-3xl font-bold mb-4">Authentication Required</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          You must be logged in with your university account to report a lost item. This helps us keep the platform secure and trustworthy.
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
        <h1 className="text-3xl font-display font-bold text-foreground">Report Lost Item</h1>
        <p className="text-muted-foreground mt-2">
          Provide as much detail as possible to help others identify your belonging.
        </p>
      </div>

      <Card className="border-border shadow-md">
        <CardHeader className="bg-muted/30 border-b pb-6">
          <CardTitle>Item Details</CardTitle>
          <CardDescription>
            Your report will be visible to the entire campus community.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ItemForm 
            type="lost"
            isLoading={createMutation.isPending}
            onSubmit={onSubmit}
          />
        </CardContent>
      </Card>
    </div>
  );
}
