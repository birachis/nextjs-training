import Link from "next/link"
import { notFound } from "next/navigation"

import ApplyJobForm from "@/components/ApplyJobForm"
import JobApplicants from "@/components/JobApplicants"
import JobOwnerActions from "@/components/JobOwnerActions"
import { getSession } from "@/lib/server/session"
import { formatBudget } from "@/lib/utils"
import {
  getApplicationsByJobId,
  hasApplied,
} from "@/services/applications.service"
import { getJobById } from "@/services/jobs.service"

export default async function JobPage({
  params,
}: {
  params: Promise<{ jobId: string }>
}) {
  const { jobId } = await params
  const job = await getJobById(jobId)

  if (!job) {
    notFound()
  }

  const session = await getSession()
  const user = session?.user
  const isOwner = user?.id === job.clientId
  const isFreelancer = user?.role === "FREELANCER"
  const isClient = user?.role === "CLIENT"

  let applications = null
  let alreadyApplied = false

  if (isOwner) {
    applications = await getApplicationsByJobId(jobId)
  }

  if (isFreelancer && user) {
    alreadyApplied = await hasApplied(jobId, user.id)
  }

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
          <h1 className="page-title text-2xl font-bold text-slate-900">{job.title}</h1>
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

        <p className="mt-4 text-sm text-slate-500">
          Posted by: <span className="font-medium text-slate-700">{job.client.name}</span>
        </p>

        {isOwner && <JobOwnerActions jobId={job.id} />}

        {!user && (
          <p className="mt-8 border-t border-slate-100 pt-6 text-sm text-slate-600">
            <Link href="/login" className="font-medium text-brand-600 hover:text-brand-700">
              Log in
            </Link>{" "}
            to apply for this job.
          </p>
        )}

        {isFreelancer && !alreadyApplied && <ApplyJobForm jobId={job.id} />}

        {isFreelancer && alreadyApplied && (
          <p className="mt-8 border-t border-slate-100 pt-6 text-sm font-medium text-emerald-700">
            You have already applied to this job.
          </p>
        )}

        {isClient && !isOwner && (
          <p className="mt-8 border-t border-slate-100 pt-6 text-sm text-slate-500">
            Only freelancers can apply to jobs.
          </p>
        )}
      </article>

      {isOwner && applications && (
        <JobApplicants applications={applications} />
      )}
    </div>
  )
}
