"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import ApplyJobButton from "@/components/ApplyJobButton"
import { deleteJob } from "@/lib/api/jobs.client"
import { isClient, isFreelancer } from "@/lib/auth/roles"
import { authClient } from "@/lib/auth-client"
import { formatApiError } from "@/lib/format-api-error"

type JobDetailActionsProps = {
  jobId: string
  clientId: string
  applicantIds: string[]
}

export default function JobDetailActions({
  jobId,
  clientId,
  applicantIds,
}: JobDetailActionsProps) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const user = session?.user
  const [isDeleting, setIsDeleting] = useState(false)

  const canEdit = isClient(user?.role) && user?.id === clientId
  const canApply = isFreelancer(user?.role)
  const alreadyApplied = user ? applicantIds.includes(user.id) : false

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This will also remove all applications and cannot be undone."
    )

    if (!confirmed) {
      return
    }

    setIsDeleting(true)

    const result = await deleteJob(jobId)

    if ("error" in result) {
      alert(formatApiError(result.error))
      setIsDeleting(false)
      return
    }

    router.push("/jobs")
    router.refresh()
  }

  if (!canEdit && !canApply) {
    return null
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
      {canEdit && (
        <>
          <Link href={`/jobs/${jobId}/edit`} className="btn-secondary">
            Edit job
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 shadow-sm transition-colors hover:bg-red-50 disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete job"}
          </button>
        </>
      )}
      {canApply && (
        <ApplyJobButton jobId={jobId} alreadyApplied={alreadyApplied} />
      )}
    </div>
  )
}
