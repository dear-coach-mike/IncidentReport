import { Badge } from "@/components/ui/badge";
import { AlertTriangle, AlertCircle, AlertOctagon, Info } from "lucide-react";

interface SeverityBadgeProps {
  severity: string;
}

const severityConfig = {
  critical: {
    label: "Critical",
    icon: AlertOctagon,
    className: "bg-incident-critical/20 text-incident-critical border-incident-critical/30"
  },
  high: {
    label: "High",
    icon: AlertTriangle,
    className: "bg-incident-high/20 text-incident-high border-incident-high/30"
  },
  medium: {
    label: "Medium",
    icon: AlertCircle,
    className: "bg-incident-medium/20 text-incident-medium border-incident-medium/30"
  },
  low: {
    label: "Low",
    icon: Info,
    className: "bg-incident-low/20 text-incident-low border-incident-low/30"
  }
};

export default function SeverityBadge({ severity }: SeverityBadgeProps) {
  const config = severityConfig[severity as keyof typeof severityConfig] || severityConfig.low;
  const Icon = config.icon;
  
  return (
    <Badge variant="outline" className={`${config.className} gap-1`} data-testid={`badge-severity-${severity}`}>
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}
