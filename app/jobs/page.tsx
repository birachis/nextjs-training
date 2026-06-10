import Link from "next/link"

import { getJobs } from "@/lib/api/jobs.server"
import { isClient } from "@/lib/auth/roles"
import { getServerSession } from "@/lib/auth/session.server"
import { formatBudget } from "@/lib/utils"

export default async function JobsPage() {
  const [jobs, session] = await Promise.all([getJobs(), getServerSession()])
  const canPostJob = isClient(session?.user?.role)

  return (
    <div className="page-container">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="page-title">Available Jobs</h1>
        </div>

        {canPostJob && (
          <Link href="/jobs/create" className="btn-primary shrink-0">
            Post a job
          </Link>
        )}
      </div>

      {jobs.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <p className="text-lg font-medium text-slate-900">No jobs yet</p>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Be the first to post a project and find talented freelancers.
          </p>
          {canPostJob && (
            <Link href="/jobs/create" className="btn-primary mt-6">
              Create the first job
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`} className="block">
              <article className="card card-hover group p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-md font-bold text-white group-hover:text-brand-600 transition-colors">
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
