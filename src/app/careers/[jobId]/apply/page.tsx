import ApplicationForm from "@/Components/ApplicationForm/ApplicationForm";

export default function ApplyPage() {
  return (
    <div className="min-h-screen bg-black text-white py-12 px-6">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-4">
            Senior AI Research Scientist
          </h1>

          <div className="flex justify-center gap-6 text-gray-400 mb-4">
            <span>Research Lab</span>
            <span>Remote</span>
            <span>Full-Time</span>
          </div>

          <p className="text-gray-500">
            Apply for this position by completing the form below.
          </p>
        </div>

        <ApplicationForm />

      </div>

    </div>
  );
}