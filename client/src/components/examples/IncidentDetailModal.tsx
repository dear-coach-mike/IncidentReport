import { useState } from 'react';
import IncidentDetailModal from '../IncidentDetailModal';
import { Button } from '@/components/ui/button';

export default function IncidentDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  const mockIncident = {
    id: '123',
    title: 'Server downtime in production',
    description: 'The main production server experienced unexpected downtime affecting approximately 500 users. The issue was identified in the load balancer configuration which was causing requests to timeout. Immediate action required to restore service.',
    severity: 'critical',
    category: 'hardware',
    status: 'in-progress',
    location: 'Data Center A',
    reportedAt: new Date(Date.now() - 1000 * 60 * 30)
  };

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <IncidentDetailModal
        incident={mockIncident}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onStatusChange={(id, status) => console.log('Status change:', id, status)}
      />
    </div>
  );
}
