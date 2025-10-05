import SeverityBadge from '../SeverityBadge';

export default function SeverityBadgeExample() {
  return (
    <div className="p-4 flex gap-2">
      <SeverityBadge severity="critical" />
      <SeverityBadge severity="high" />
      <SeverityBadge severity="medium" />
      <SeverityBadge severity="low" />
    </div>
  );
}
