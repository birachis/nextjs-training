import { prisma } from "@/lib/db"

type CreateJobData = {
  title: string
  description: string
  budget: number
  clientId: string
}

export async function createJob(
  data: CreateJobData
) {
  return prisma.job.create({
    data
  })
}

export async function getJobs() {
  return prisma.job.findMany({
    include: {
      client: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

export async function getJobsByClientId(clientId: string) {
  return prisma.job.findMany({
    where: { clientId },
    include: {
      client: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })
}

export async function getAppliedJobsByFreelancerId(freelancerId: string) {
  const applications = await prisma.application.findMany({
    where: { freelancerId },
    include: {
      job: {
        include: {
          client: true,
          applications: {
            select: { freelancerId: true },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return applications.map((application) => application.job)
}

export async function getJobById(
  jobId: string
) {
  return prisma.job.findUnique({
    where: {
      id: jobId
    },
    include: {
      client: true,
      applications: {
        include: {
          freelancer: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    }
  })
}

export async function updateJob(
  jobId: string,
  data: {
    title?: string
    description?: string
    budget?: number
  }
) {
  return prisma.job.update({
    where: {
      id: jobId
    },
    data
  })
}

export async function deleteJob(jobId: string) {
  return prisma.$transaction([
    prisma.application.deleteMany({
      where: { jobId },
    }),
    prisma.job.delete({
      where: { id: jobId },
    }),
  ])
}

export async function getJobOwnerId(jobId: string) {
  const job = await prisma.job.findUnique({
    where: { id: jobId },
    select: { clientId: true },
  })

  return job?.clientId ?? null
}