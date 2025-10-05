import ReportIncidentForm from '../ReportIncidentForm';

export default function ReportIncidentFormExample() {
  return (
    <div className="p-4 max-w-3xl">
      <ReportIncidentForm
        onSubmit={(data) => {
          console.log('Form submitted:', data);
          alert('Incident reported successfully! Check console for details.');
        }}
      />
    </div>
  );
}
