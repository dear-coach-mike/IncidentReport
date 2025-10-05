import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import StatusBadge from "./StatusBadge";
import SeverityBadge from "./SeverityBadge";
import { formatDistanceToNow } from "date-fns";

interface Incident {
  id: string;
  title: string;
  severity: string;
  category: string;
  status: string;
  location: string;
  reportedAt: Date | string;
}

interface IncidentTableProps {
  incidents: Incident[];
  onViewIncident: (incident: Incident) => void;
}

export default function IncidentTable({ incidents, onViewIncident }: IncidentTableProps) {
  if (incidents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">No incidents found</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Reported</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {incidents.map((incident) => (
            <TableRow 
              key={incident.id} 
              className="hover-elevate"
              data-testid={`row-incident-${incident.id}`}
            >
              <TableCell className="font-medium" data-testid={`text-title-${incident.id}`}>
                {incident.title}
              </TableCell>
              <TableCell>
                <SeverityBadge severity={incident.severity} />
              </TableCell>
              <TableCell className="capitalize">{incident.category}</TableCell>
              <TableCell>
                <StatusBadge status={incident.status} />
              </TableCell>
              <TableCell className="text-muted-foreground">{incident.location}</TableCell>
              <TableCell className="text-muted-foreground">
                {formatDistanceToNow(new Date(incident.reportedAt), { addSuffix: true })}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewIncident(incident)}
                  data-testid={`button-view-${incident.id}`}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
