import type { ApplicationFormValues } from "@/lib/validations/application.schema"

import type { JobApplication } from "./jobs.types"

export async function applyToJob(jobId: string, data: ApplicationFormValues) {
  const response = await fetch(`/api/jobs/${jobId}/applications`, {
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

  return { data: body as JobApplication } as const
}
