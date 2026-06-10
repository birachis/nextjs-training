import { auth } from "@/lib/auth"
import { isClient } from "@/lib/auth/roles"
import { createJobSchema } from "@/lib/validations/job.schema"
import {
  deleteJob,
  getJobById,
  updateJob,
} from "@/services/jobs.service"

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      jobId: string
    }>
  }
) {
  try {
    const { jobId } =
      await params

    const job =
      await getJobById(jobId)

    if (!job) {
      return Response.json(
        {
          error:
            "Job not found",
        },
        {
          status: 404,
        }
      )
    }

    return Response.json(job)

  } catch {
    return Response.json(
      {
        error:
          "Failed to fetch job",
      },
      {
        status: 500,
      }
    )
  }
}

export async function PUT(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      jobId: string
    }>
  }
) {
  try {
    const { jobId } = await params

    const session = await auth.api.getSession({
      headers: request.headers,
    })

    if (!session?.user) {
      return Response.json(
        { error: "You must be logged in to edit a job" },
        { status: 401 },
      )
    }

    if (!isClient(session.user.role)) {
      return Response.json(
        { error: "Only clients can edit jobs" },
        { status: 403 },
      )
    }

    const existingJob = await getJobById(jobId)

    if (!existingJob) {
      return Response.json({ error: "Job not found" }, { status: 404 })
    }

    if (existingJob.clientId !== session.user.id) {
      return Response.json(
        { error: "You can only edit your own jobs" },
        { status: 403 },
      )
    }

    const body = await request.json()

    const validated =
      createJobSchema.safeParse(
        body
      )

    if (!validated.success) {
      return Response.json(
        {
          error:
            validated.error.flatten(),
        },
        {
          status: 400,
        }
      )
    }

    const job =
      await updateJob(
        jobId,
        validated.data
      )

    return Response.json(job)

  } catch {
    return Response.json(
      {
        error:
          "Failed to update job",
      },
      {
        status: 500,
      }
    )
  }
}

export async function DELETE(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      jobId: string
    }>
  }
) {
  try {
    const { jobId } = await params

    const session = await auth.api.getSession({
      headers: request.headers,
    })

    if (!session?.user) {
      return Response.json(
        { error: "You must be logged in to delete a job" },
        { status: 401 },
      )
    }

    if (!isClient(session.user.role)) {
      return Response.json(
        { error: "Only clients can delete jobs" },
        { status: 403 },
      )
    }

    const existingJob = await getJobById(jobId)

    if (!existingJob) {
      return Response.json({ error: "Job not found" }, { status: 404 })
    }

    if (existingJob.clientId !== session.user.id) {
      return Response.json(
        { error: "You can only delete your own jobs" },
        { status: 403 },
      )
    }

    await deleteJob(jobId)

    return Response.json({ success: true })
  } catch {
    return Response.json(
      { error: "Failed to delete job" },
      { status: 500 },
    )
  }
}