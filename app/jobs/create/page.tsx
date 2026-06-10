"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

import JobForm, { JobFormData } from "@/components/JobForm"
import { createJob } from "@/lib/api/jobs.client"
import { isClient } from "@/lib/auth/roles"
import { authClient } from "@/lib/auth-client"
import { formatApiError } from "@/lib/format-api-error"

export default function CreateJobPage() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()

  useEffect(() => {
    if (isPending) {
      return
    }

    if (!session?.user) {
      router.push("/login")
      return
    }

    if (!isClient(session.user.role)) {
      router.push("/jobs")
    }
  }, [isPending, session, router])

  async function handleCreateJob(data: JobFormData) {
    const result = await createJob(data)

    if ("error" in result) {
      alert(formatApiError(result.error))
      return
    }

    router.push("/jobs")
  }

  if (isPending || !session?.user || !isClient(session.user.role)) {
    return null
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
        <h1 className="page-title">Post a new job</h1>
        <p className="mt-2 text-slate-600">
          Describe your project and find the right freelancer
        </p>
      </div>

      <JobForm buttonText="Publish job" onSubmit={handleCreateJob} />
    </div>
  )
}
