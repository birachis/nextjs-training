import Link from "next/link"

import CreateJobLink from "@/components/CreateJobLink"
import { getJobs } from "@/lib/api/jobs.server"
import { formatBudget } from "@/lib/utils"

export default async function JobsPage() {
  const jobs = await getJobs()

  return (
    <div className="page-container">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="page-title">Available Jobs</h1>
          <p className="mt-2 text-slate-600">
            {jobs.length} {jobs.length === 1 ? "opportunity" : "opportunities"} waiting for you
          </p>
        </div>

        <CreateJobLink />
      </div>

      {jobs.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <p className="text-lg font-medium text-slate-900">No jobs yet</p>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Be the first to post a project and find talented freelancers.
          </p>
          <CreateJobLink className="mt-6" />
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`} className="block">
              <article className="card card-hover group p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-semibold text-slate-900 transition-colors group-hover:text-brand-600">
                      {job.title}
                    </h2>
                    {job.description && (
                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {job.description}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {formatBudget(job.budget)}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
