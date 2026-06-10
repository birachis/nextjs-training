import Link from "next/link"

import JobCard from "@/components/JobCard"
import { getJobs } from "@/lib/api/jobs.server"
import { isClient, isFreelancer } from "@/lib/auth/roles"
import { getServerSession } from "@/lib/auth/session.server"
import {
  getAppliedJobsByFreelancerId,
  getJobsByClientId,
} from "@/services/jobs.service"

type HomeJob = {
  id: string
  title: string
  budget: number
  client: { name: string }
  applications?: { freelancerId: string }[]
}

export default async function Home() {
  const [jobs, session] = await Promise.all([getJobs(), getServerSession()])
  const user = session?.user

  let featuredJobs: HomeJob[] = jobs.slice(0, 2)
  let featuredTitle = "Featured Jobs"
  let featuredEmpty = "No featured jobs yet."
  let featuredCountLabel = `${featuredJobs.length} open`
  let featuredBadge: string | undefined = "Featured"

  if (isClient(user?.role)) {
    featuredJobs = await getJobsByClientId(user.id)
    featuredTitle = "Your Jobs"
    featuredEmpty = "You haven't posted any jobs yet."
    featuredCountLabel = `${featuredJobs.length} posted`
    featuredBadge = "Your job"
  } else if (isFreelancer(user?.role)) {
    featuredJobs = await getAppliedJobsByFreelancerId(user.id)
    featuredTitle = "Applied Jobs"
    featuredEmpty = "You haven't applied to any jobs yet."
    featuredCountLabel = `${featuredJobs.length} applied`
    featuredBadge = "Applied"
  }

  return (
    <div className="page-container">
      <section className="mb-12 text-center">
        <h1 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Find work you love.{" "}
          <span className="text-brand-600">Hire talent you trust.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Browse featured projects, apply in one click, and grow your freelance
          career.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/jobs" className="btn-primary px-6 py-3">
            Browse all jobs
          </Link>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6 ring-1 ring-brand-100">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title">{featuredTitle}</h2>
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
              {featuredCountLabel}
            </span>
          </div>
          <div className="space-y-4">
            {featuredJobs.length === 0 ? (
              <p className="text-sm text-slate-500">{featuredEmpty}</p>
            ) : (
              featuredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  jobId={job.id}
                  title={job.title}
                  company={job.client.name}
                  budget={job.budget}
                  featured
                  linkToDetail
                  badge={featuredBadge}
                  applicantIds={job.applications?.map(
                    (application) => application.freelancerId
                  )}
                />
              ))
            )}
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="section-title">All Jobs</h2>
            <span className="text-sm text-slate-500">{jobs.length} total</span>
          </div>
          <div className="space-y-4">
            {jobs.length === 0 ? (
              <p className="text-sm text-slate-500">No jobs posted yet.</p>
            ) : (
              jobs.map((job) => (
                <JobCard
                  key={job.id}
                  jobId={job.id}
                  title={job.title}
                  company={job.client.name}
                  budget={job.budget}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
