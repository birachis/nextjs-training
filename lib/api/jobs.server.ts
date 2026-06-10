import "server-only"

import { headers } from "next/headers"
import { cache } from "react"

import { ApiError } from "./errors"
import type { JobWithClient } from "./jobs.types"

async function getServerBaseUrl() {
  const headersList = await headers()
  const host = headersList.get("host") ?? "localhost:3000"
  const protocol =
    headersList.get("x-forwarded-proto") ??
    (process.env.NODE_ENV === "production" ? "https" : "http")

  return `${protocol}://${host}`
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = await getServerBaseUrl()
  const response = await fetch(`${baseUrl}${path}`, init)

  if (!response.ok) {
    let body: unknown

    try {
      body = await response.json()
    } catch {
      body = undefined
    }

    throw new ApiError(
      `Request failed: ${response.status}`,
      response.status,
      body
    )
  }

  return response.json() as Promise<T>
}

export const getJobs = cache(async () => {
  return apiFetch<JobWithClient[]>("/api/jobs", { cache: "no-store" })
})

export const getJobById = cache(async (jobId: string) => {
  try {
    return await apiFetch<JobWithClient>(`/api/jobs/${jobId}`, {
      cache: "no-store",
    })
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null
    }

    throw error
  }
})
