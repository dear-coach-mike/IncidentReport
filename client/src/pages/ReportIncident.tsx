import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import ReportIncidentForm from "@/components/ReportIncidentForm";
import { useToast } from "@/hooks/use-toast";

export default function ReportIncident() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    console.log('Incident report submitted:', data);
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Incident Reported",
        description: "Your incident has been successfully submitted.",
      });
      setLocation("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Report an Incident</h1>
            <p className="text-muted-foreground mt-2">
              Provide details about the incident to help us resolve it quickly
            </p>
          </div>

          <ReportIncidentForm 
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </div>
      </main>
    </div>
  );
}
