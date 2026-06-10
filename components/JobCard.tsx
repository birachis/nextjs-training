"use client"

import Link from "next/link"

import ApplyJobButton from "@/components/ApplyJobButton"
import { isFreelancer } from "@/lib/auth/roles"
import { authClient } from "@/lib/auth-client"
import { cn, formatBudget } from "@/lib/utils"

type JobCardProps = {
  jobId: string
  title: string
  budget: number
  company: string
  className?: string
  featured?: boolean
  applicantIds?: string[]
  linkToDetail?: boolean
  badge?: string
}

export default function JobCard({
  jobId,
  title,
  company,
  budget,
  className,
  featured = false,
  applicantIds = [],
  linkToDetail = false,
  badge,
}: JobCardProps) {
  const { data: session } = authClient.useSession()
  const canApply = isFreelancer(session?.user?.role) && !linkToDetail
  const alreadyApplied = session?.user
    ? applicantIds.includes(session.user.id)
    : false

  const content = (
    <article
      className={cn(
        "card card-hover p-5",
        featured && "ring-1 ring-brand-200",
        linkToDetail && "cursor-pointer",
        className
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-500">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{company}</p>
        </div>
        {badge && (
          <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
            {badge}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          {formatBudget(budget)}
        </span>

        {canApply && (
          <ApplyJobButton
            jobId={jobId}
            alreadyApplied={alreadyApplied}
            label="Apply"
            className="btn-primary px-4 py-2"
          />
        )}
      </div>
    </article>
  )

  if (linkToDetail) {
    return (
      <Link href={`/jobs/${jobId}`} className="block">
        {content}
      </Link>
    )
  }

  return content
}
