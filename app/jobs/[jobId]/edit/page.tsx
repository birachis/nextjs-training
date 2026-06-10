import Link from "next/link"
import { notFound, redirect } from "next/navigation"

import EditJobForm from "@/components/EditJobForm"
import { getJobById } from "@/lib/api/jobs.server"
import { isClient } from "@/lib/auth/roles"
import { getServerSession } from "@/lib/auth/session.server"

export default async function EditPage({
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

  const user = session?.user

  if (!user || !isClient(user.role) || user.id !== job.clientId) {
    redirect(`/jobs/${jobId}`)
  }

  return (
    <div className="page-container max-w-3xl">
      <Link
        href="/jobs"
        className="mb-6 inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-brand-600"
      >
        &larr; Back to jobs
      </Link>
      <div className="mb-8">
        <h1 className="page-title">Edit job</h1>
        <p className="mt-2 text-slate-600">Update your job listing details</p>
      </div>

      <EditJobForm jobId={jobId} job={job} />
    </div>
  )
}
