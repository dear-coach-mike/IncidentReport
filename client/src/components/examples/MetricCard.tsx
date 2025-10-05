import MetricCard from '../MetricCard';
import { AlertCircle } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-4">
      <MetricCard 
        title="Total Incidents" 
        value={42} 
        icon={AlertCircle}
        iconColor="text-primary"
      />
    </div>
  );
}
