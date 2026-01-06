import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/Navbar";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import Items from "@/pages/Items";
import ItemDetails from "@/pages/ItemDetails";
import ReportLost from "@/pages/ReportLost";
import ReportFound from "@/pages/ReportFound";
import MyItems from "@/pages/MyItems";

function Router() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans antialiased">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/items" component={Items} />
          <Route path="/items/:id" component={ItemDetails} />
          <Route path="/report-lost" component={ReportLost} />
          <Route path="/report-found" component={ReportFound} />
          <Route path="/my-items" component={MyItems} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      <footer className="border-t bg-muted/20 py-8 text-center text-sm text-muted-foreground">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Campus Lost & Found. A student initiative.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
