import Link from "next/link"
import { notFound } from "next/navigation"

import JobApplicants from "@/components/JobApplicants"
import JobDetailActions from "@/components/JobDetailActions"
import { getJobById } from "@/lib/api/jobs.server"
import { isClient } from "@/lib/auth/roles"
import { getServerSession } from "@/lib/auth/session.server"
import { formatBudget } from "@/lib/utils"

export default async function JobPage({
  params,
}: {
  params: Promise<{
    jobId: string
  }>
}) {
  const { jobId } = await params
  const [job, session] = await Promise.all([getJobById(jobId), getServerSession()])

  if (!job) {
    notFound()
  }

  const applications = job.applications ?? []
  const applicantIds = applications.map(
    (application) => application.freelancerId
  )
  const showApplicants =
    isClient(session?.user?.role) && session?.user?.id === job.clientId

  return (
    <div className="page-container max-w-3xl">
      <Link
        href="/jobs"
        className="mb-6 inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-brand-600"
      >
        &larr; Back to jobs
      </Link>

      <article className="card p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <h1 className="page-title text-2xl font-bold text-slate-500">{job.title}</h1>
          <span className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
            {formatBudget(job.budget)}
          </span>
        </div>

        <div className="prose prose-slate max-w-none">
          <h2 className="text-sm font-medium uppercase tracking-wider text-slate-500">
            Description
          </h2>
          <p className="mt-2 leading-relaxed text-slate-700">{job.description}</p>
        </div>

        <JobDetailActions
          jobId={job.id}
          clientId={job.clientId}
          applicantIds={applicantIds}
        />
      </article>

      {showApplicants && <JobApplicants applications={applications} />}
    </div>
  )
}
