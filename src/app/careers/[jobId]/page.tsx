import Link from "next/link";
import { jobs } from "@/data/jobs";
import JobAccordion from "@/Components/Career/JobAccordion";

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;

  const job = jobs.find(
    (j) => j.id === Number(jobId)
  );

  if (!job) {
    return <h1>Job Not Found</h1>;
  }

  return (
    <div className="min-h-screen text-white">

      <div className="max-w-6xl mx-auto px-8 py-20">

        <h1 className="text-5xl font-bold mb-4">
          {job.title}
        </h1>

        <div className="flex gap-4 mb-8 text-gray-400">
          <span>{job.department}</span>
          <span>•</span>
          <span>{job.location}</span>
          <span>•</span>
          <span>{job.type}</span>
        </div>

        <Link href={`/careers/${job.id}/apply`}>
          <button
            className="
            bg-gradient-to-r
            from-purple-600
            to-pink-500
            px-8
            py-4
            rounded-lg
            font-semibold
            mb-16
            hover:scale-105
            transition
            cursor-pointer
            "
          >
            Apply for this Job
          </button>
        </Link>

        <JobAccordion title="Job Description">
          <p>{job.description}</p>
        </JobAccordion>

        <JobAccordion title="Responsibilities">
          <ul className="space-y-3">
            {job.responsibilities.map((item, index) => (
              <li key={index}>✓ {item}</li>
            ))}
          </ul>
        </JobAccordion>

        <JobAccordion title="Required Skills">
          <div className="flex flex-wrap gap-3">
            {job.skills.map((skill, index) => (
              <span
                key={index}
                className="
                border
                border-purple-500
                rounded-full
                px-4
                py-2
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </JobAccordion>

        <JobAccordion title="Qualifications">
          <ul className="space-y-3">
            {job.qualifications.map((item, index) => (
              <li key={index}>✓ {item}</li>
            ))}
          </ul>
        </JobAccordion>

        <JobAccordion title="Benefits">
          <ul className="space-y-3">
            {job.benefits.map((item, index) => (
              <li key={index}>✓ {item}</li>
            ))}
          </ul>
        </JobAccordion>

      </div>
    </div>
  );
}