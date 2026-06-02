import Link from "next/link";
import { jobs } from "@/data/jobs";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold text-center mb-16">
        Open Roles
      </h1>

      <div className="max-w-6xl mx-auto">
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/careers/${job.id}`}
          >
            <div className="border-b border-gray-800 py-8 cursor-pointer hover:bg-[#111827] px-4">

              <h2 className="text-3xl font-bold">
                {job.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {job.department}
              </p>

              <div className="flex gap-4 mt-3 text-gray-500">
                <span>{job.location}</span>
                <span>{job.type}</span>
              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}