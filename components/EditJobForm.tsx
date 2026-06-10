"use client"

import { useRouter } from "next/navigation"

import { updateJob } from "@/lib/api/jobs.client"
import { formatApiError } from "@/lib/format-api-error"

import JobForm, { JobFormData } from "./JobForm"

export default function EditJobForm({
  jobId,
  job,
}: {
  jobId: string
  job: JobFormData
}) {
  const router = useRouter()

  async function handleUpdateJob(data: JobFormData) {
    const result = await updateJob(jobId, data)

    if ("error" in result) {
      alert(formatApiError(result.error))
      return
    }

    router.push(`/jobs/${jobId}`)
  }

  return (
    <JobForm
      defaultValues={job}
      onSubmit={handleUpdateJob}
      buttonText="Update Job"
    />
  )
}
