import Link from "next/link"
import { notFound, redirect } from "next/navigation"

import EditJobForm from "@/components/EditJobForm"
import { getSession } from "@/lib/server/session"
import { getJobById } from "@/services/jobs.service"

export default async function EditPage({
  params,
}: {
  params: Promise<{ jobId: string }>
}) {
  const { jobId } = await params
  const session = await getSession()
  const job = await getJobById(jobId)

  if (!job) {
    notFound()
  }

  if (!session?.user) {
    redirect("/login")
  }

  if (session.user.id !== job.clientId) {
    redirect(`/jobs/${jobId}`)
  }

  return (
    <div className="page-container max-w-3xl">
      <Link
        href={`/jobs/${jobId}`}
        className="mb-6 inline-flex items-center text-sm font-medium text-slate-500 transition-colors hover:text-brand-600"
      >
        &larr; Back to job
      </Link>
      <div className="mb-8">
        <h1 className="page-title">Edit job</h1>
        <p className="mt-2 text-slate-600">Update your job listing details</p>
      </div>

      <EditJobForm
        jobId={jobId}
        job={{
          title: job.title,
          description: job.description,
          budget: job.budget,
        }}
      />
    </div>
  )
}
