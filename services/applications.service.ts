import { prisma } from "@/lib/db"

type CreateApplicationData = {
  jobId: string
  freelancerId: string
  coverLetter: string
}

export async function findApplication(
  jobId: string,
  freelancerId: string
) {
  return prisma.application.findFirst({
    where: {
      jobId,
      freelancerId,
    },
  })
}

export async function createApplication(data: CreateApplicationData) {
  return prisma.application.create({
    data,
    include: {
      freelancer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  })
}
