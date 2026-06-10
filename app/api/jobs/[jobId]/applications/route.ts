import { NextRequest } from "next/server"

import { auth } from "@/lib/auth"
import { isFreelancer } from "@/lib/auth/roles"
import { applicationSchema } from "@/lib/validations/application.schema"
import {
  createApplication,
  findApplication,
} from "@/services/applications.service"
import { getJobById } from "@/services/jobs.service"

export async function POST(
  request: NextRequest,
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
        { error: "You must be logged in to apply" },
        { status: 401 }
      )
    }

    if (!isFreelancer(session.user.role)) {
      return Response.json(
        { error: "Only freelancers can apply to jobs" },
        { status: 403 }
      )
    }

    const job = await getJobById(jobId)

    if (!job) {
      return Response.json({ error: "Job not found" }, { status: 404 })
    }

    const existingApplication = await findApplication(
      jobId,
      session.user.id
    )

    if (existingApplication) {
      return Response.json(
        { error: "You have already applied to this job" },
        { status: 409 }
      )
    }

    const body = await request.json()
    const validated = applicationSchema.safeParse(body)

    if (!validated.success) {
      return Response.json(
        { error: validated.error.flatten() },
        { status: 400 }
      )
    }

    const application = await createApplication({
      jobId,
      freelancerId: session.user.id,
      coverLetter: validated.data.coverLetter,
    })

    return Response.json(application, { status: 201 })
  } catch (error) {
    console.error("Failed to submit application:", error)

    return Response.json(
      { error: "Failed to submit application" },
      { status: 500 }
    )
  }
}
