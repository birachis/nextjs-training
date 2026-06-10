"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { formatApiError } from "@/lib/format-api-error"

type JobOwnerActionsProps = {
  jobId: string
}

export default function JobOwnerActions({ jobId }: JobOwnerActionsProps) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This will also remove all applications and cannot be undone."
    )

    if (!confirmed) {
      return
    }

    setDeleting(true)

    const response = await fetch(`/api/jobs/${jobId}`, {
      method: "DELETE",
      credentials: "include",
    })

    setDeleting(false)

    if (!response.ok) {
      const body = await response.json()
      alert(formatApiError(body.error))
      return
    }

    router.push("/jobs")
    router.refresh()
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
      <Link href={`/jobs/${jobId}/edit`} className="btn-secondary">
        Edit job
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 shadow-sm transition-colors hover:bg-red-50 disabled:opacity-50"
      >
        {deleting ? "Deleting..." : "Delete job"}
      </button>
    </div>
  )
}
