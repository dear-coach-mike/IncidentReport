import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function Header() {
  const [location, setLocation] = useLocation();

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2" data-testid="link-home">
            <AlertTriangle className="h-6 w-6 text-primary" />
            <span className="text-lg font-semibold">Incident Report</span>
          </a>
        </Link>
        
        <Button 
          onClick={() => setLocation("/report")}
          data-testid="button-report-incident"
        >
          Report Incident
        </Button>
      </div>
    </header>
  );
}
