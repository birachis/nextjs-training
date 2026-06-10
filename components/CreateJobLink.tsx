"use client"

import Link from "next/link"

import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type CreateJobLinkProps = {
  className?: string
}

export default function CreateJobLink({ className }: CreateJobLinkProps) {
  const { data: session, isPending } = authClient.useSession()

  if (isPending || session?.user?.role !== "CLIENT") {
    return null
  }

  return (
    <Link href="/jobs/create" className={cn("btn-primary shrink-0", className)}>
      Post a job
    </Link>
  )
}
