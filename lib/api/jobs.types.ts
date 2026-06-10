export type JobApplication = {
  id: string
  coverLetter: string
  createdAt: string | Date
  freelancerId: string
  jobId: string
  freelancer: {
    id: string
    name: string
    email: string
  }
}

export type JobWithClient = {
  id: string
  title: string
  description: string
  budget: number
  createdAt: string
  clientId: string
  client: {
    id: string
    name: string
    email: string
  }
  applications?: JobApplication[]
}
