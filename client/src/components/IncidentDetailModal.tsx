import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import StatusBadge from "./StatusBadge";
import SeverityBadge from "./SeverityBadge";
import { format } from "date-fns";
import { MapPin, Calendar, Tag } from "lucide-react";

interface Incident {
  id: string;
  title: string;
  description: string;
  severity: string;
  category: string;
  status: string;
  location: string;
  reportedAt: Date | string;
}

interface IncidentDetailModalProps {
  incident: Incident | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (incidentId: string, newStatus: string) => void;
}

export default function IncidentDetailModal({
  incident,
  isOpen,
  onClose,
  onStatusChange
}: IncidentDetailModalProps) {
  if (!incident) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-incident-detail">
        <DialogHeader>
          <DialogTitle className="text-2xl">{incident.title}</DialogTitle>
          <DialogDescription>
            Incident ID: {incident.id}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <SeverityBadge severity={incident.severity} />
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={incident.status} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Category:</span>
              <span className="capitalize font-medium">{incident.category}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Location:</span>
              <span className="font-medium">{incident.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm sm:col-span-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Reported:</span>
              <span className="font-medium">
                {format(new Date(incident.reportedAt), "PPpp")}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {incident.description}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status-update">Update Status</Label>
            <Select
              value={incident.status}
              onValueChange={(value) => onStatusChange(incident.id, value)}
            >
              <SelectTrigger id="status-update" data-testid="select-status-update">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose} data-testid="button-close-modal">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
