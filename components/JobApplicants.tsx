import type { JobApplication } from "@/lib/api/jobs.types"

type JobApplicantsProps = {
  applications: JobApplication[]
}

export default function JobApplicants({ applications }: JobApplicantsProps) {
  if (applications.length === 0) {
    return (
      <section className="card mt-6 p-6">
        <h2 className="section-title">Applicants</h2>
        <p className="mt-2 text-sm text-slate-500">
          No one has applied to this job yet.
        </p>
      </section>
    )
  }

  return (
    <section className="card mt-6 p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="section-title">Applicants</h2>
        <span className="text-sm text-slate-500">
          {applications.length}{" "}
          {applications.length === 1 ? "applicant" : "applicants"}
        </span>
      </div>

      <div className="space-y-4">
        {applications.map((application) => (
          <article
            key={application.id}
            className="rounded-lg border border-slate-200 p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-400">
                  {application.freelancer.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {application.freelancer.email}
                </p>
              </div>
              <time
                dateTime={new Date(application.createdAt).toISOString()}
                className="text-xs text-slate-400"
              >
                {new Date(application.createdAt).toLocaleDateString("en-ET", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {application.coverLetter}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
