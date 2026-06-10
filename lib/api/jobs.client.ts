import type { CreateJobFormValues } from "@/lib/validations/job.schema"

import type { JobWithClient } from "./jobs.types"

export async function createJob(data: CreateJobFormValues) {
  const response = await fetch("/api/jobs", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  const body = await response.json()

  if (!response.ok) {
    return { error: body.error } as const
  }

  return { data: body as JobWithClient } as const
}

export async function updateJob(jobId: string, data: CreateJobFormValues) {
  const response = await fetch(`/api/jobs/${jobId}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  const body = await response.json()

  if (!response.ok) {
    return { error: body.error } as const
  }

  return { data: body as JobWithClient } as const
}

export async function deleteJob(jobId: string) {
  const response = await fetch(`/api/jobs/${jobId}`, {
    method: "DELETE",
    credentials: "include",
  })

  const body = await response.json()

  if (!response.ok) {
    return { error: body.error } as const
  }

  return { data: body as { success: true } } as const
}
