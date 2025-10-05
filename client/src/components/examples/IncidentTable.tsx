import IncidentTable from '../IncidentTable';

export default function IncidentTableExample() {
  const mockIncidents = [
    {
      id: '1',
      title: 'Server downtime in production',
      severity: 'critical',
      category: 'hardware',
      status: 'in-progress',
      location: 'Data Center A',
      reportedAt: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: '2',
      title: 'Security vulnerability detected',
      severity: 'high',
      category: 'security',
      status: 'open',
      location: 'Network Gateway',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 2)
    },
    {
      id: '3',
      title: 'Software license expired',
      severity: 'medium',
      category: 'software',
      status: 'resolved',
      location: 'Office Building B',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 24)
    }
  ];

  return (
    <div className="p-4">
      <IncidentTable
        incidents={mockIncidents}
        onViewIncident={(incident) => console.log('View incident:', incident)}
      />
    </div>
  );
}
