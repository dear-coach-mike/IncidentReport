import { useState } from "react";
import Header from "@/components/Header";
import MetricCard from "@/components/MetricCard";
import IncidentFilters from "@/components/IncidentFilters";
import IncidentTable from "@/components/IncidentTable";
import IncidentDetailModal from "@/components/IncidentDetailModal";
import { AlertCircle, AlertTriangle, Clock, CheckCircle } from "lucide-react";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedIncident, setSelectedIncident] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mockIncidents = [
    {
      id: '1',
      title: 'Server downtime in production environment',
      description: 'The main production server experienced unexpected downtime affecting approximately 500 users. The issue was identified in the load balancer configuration which was causing requests to timeout. Immediate action required to restore service.',
      severity: 'critical',
      category: 'hardware',
      status: 'in-progress',
      location: 'Data Center A',
      reportedAt: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: '2',
      title: 'Security vulnerability detected in authentication system',
      description: 'A critical security vulnerability has been discovered in the user authentication module. The vulnerability could potentially allow unauthorized access to user accounts. Security team has been notified and working on a patch.',
      severity: 'high',
      category: 'security',
      status: 'open',
      location: 'Network Gateway',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 2)
    },
    {
      id: '3',
      title: 'Software license expired for development tools',
      description: 'The license for our primary development IDE has expired, affecting the development team productivity. Procurement has been contacted to renew the licenses. This is impacting approximately 15 developers.',
      severity: 'medium',
      category: 'software',
      status: 'resolved',
      location: 'Office Building B',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 24)
    },
    {
      id: '4',
      title: 'Network latency issues in west wing',
      description: 'Users in the west wing are experiencing significant network latency, with average response times exceeding 2 seconds. Network team is investigating potential bandwidth issues or routing problems.',
      severity: 'high',
      category: 'network',
      status: 'in-progress',
      location: 'West Wing Floor 3',
      reportedAt: new Date(Date.now() - 1000 * 60 * 45)
    },
    {
      id: '5',
      title: 'Printer malfunction in conference room',
      description: 'The main conference room printer is not responding to print jobs. Paper jams have been cleared but the device still shows error messages. Maintenance has been scheduled to inspect the hardware.',
      severity: 'low',
      category: 'hardware',
      status: 'open',
      location: 'Conference Room 2B',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 3)
    },
    {
      id: '6',
      title: 'Database backup failure',
      description: 'Automated database backup job failed during the scheduled maintenance window. The backup system encountered an out-of-space error on the backup storage server. Additional storage has been provisioned.',
      severity: 'critical',
      category: 'software',
      status: 'resolved',
      location: 'Data Center B',
      reportedAt: new Date(Date.now() - 1000 * 60 * 60 * 12)
    }
  ];

  const filteredIncidents = mockIncidents.filter((incident) => {
    const matchesSearch = incident.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || incident.status === statusFilter;
    const matchesSeverity = severityFilter === "all" || incident.severity === severityFilter;
    const matchesCategory = categoryFilter === "all" || incident.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesSeverity && matchesCategory;
  });

  const totalIncidents = mockIncidents.length;
  const openIncidents = mockIncidents.filter(i => i.status === 'open').length;
  const inProgressIncidents = mockIncidents.filter(i => i.status === 'in-progress').length;
  const resolvedIncidents = mockIncidents.filter(i => i.status === 'resolved').length;

  const hasActiveFilters = searchQuery !== '' || statusFilter !== 'all' || 
                          severityFilter !== 'all' || categoryFilter !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setSeverityFilter('all');
    setCategoryFilter('all');
  };

  const handleViewIncident = (incident: any) => {
    setSelectedIncident(incident);
    setIsModalOpen(true);
  };

  const handleStatusChange = (incidentId: string, newStatus: string) => {
    console.log(`Status changed for incident ${incidentId} to ${newStatus}`);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Incident Dashboard</h1>
            <p className="text-muted-foreground mt-2">
              Monitor and manage all reported incidents
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              title="Total Incidents"
              value={totalIncidents}
              icon={AlertCircle}
              iconColor="text-primary"
            />
            <MetricCard
              title="Open"
              value={openIncidents}
              icon={AlertTriangle}
              iconColor="text-incident-open"
            />
            <MetricCard
              title="In Progress"
              value={inProgressIncidents}
              icon={Clock}
              iconColor="text-incident-in-progress"
            />
            <MetricCard
              title="Resolved"
              value={resolvedIncidents}
              icon={CheckCircle}
              iconColor="text-incident-resolved"
            />
          </div>

          <IncidentFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            severityFilter={severityFilter}
            onSeverityChange={setSeverityFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          <IncidentTable
            incidents={filteredIncidents}
            onViewIncident={handleViewIncident}
          />
        </div>
      </main>

      <IncidentDetailModal
        incident={selectedIncident}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
