import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: string;
}

const statusConfig = {
  open: {
    label: "Open",
    className: "bg-incident-open/20 text-incident-open border-incident-open/30"
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-incident-in-progress/20 text-incident-in-progress border-incident-in-progress/30"
  },
  resolved: {
    label: "Resolved",
    className: "bg-incident-resolved/20 text-incident-resolved border-incident-resolved/30"
  }
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
  
  return (
    <Badge variant="outline" className={config.className} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
