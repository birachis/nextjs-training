"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { applyToJob } from "@/lib/api/applications.client"
import { formatApiError } from "@/lib/format-api-error"
import {
  applicationSchema,
  type ApplicationFormValues,
} from "@/lib/validations/application.schema"

type ApplyJobButtonProps = {
  jobId: string
  alreadyApplied?: boolean
  className?: string
  label?: string
}

export default function ApplyJobButton({
  jobId,
  alreadyApplied = false,
  className,
  label = "Apply now",
}: ApplyJobButtonProps) {
  const router = useRouter()
  const [applied, setApplied] = useState(alreadyApplied)
  const [isOpen, setIsOpen] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      coverLetter: "",
    },
  })

  function closeDialog() {
    setIsOpen(false)
    reset()
  }

  async function onSubmit(data: ApplicationFormValues) {
    const result = await applyToJob(jobId, data)

    if ("error" in result) {
      alert(formatApiError(result.error))
      return
    }

    setApplied(true)
    closeDialog()
    router.refresh()
  }

  if (applied) {
    return (
      <button
        type="button"
        className={
          className ??
          "rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white opacity-80"
        }
        disabled
      >
        Applied
      </button>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={className ?? "btn-primary"}
      >
        {label}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div
            className="card w-full max-w-lg p-6 shadow-lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-dialog-title"
          >
            <h2 id="apply-dialog-title" className="text-lg font-semibold text-slate-900">
              Apply to this job
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Write a cover letter of at least 30 characters explaining why you
              are a good fit.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor={`cover-letter-${jobId}`}
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Cover letter
                </label>
                <textarea
                  id={`cover-letter-${jobId}`}
                  rows={6}
                  placeholder="Tell the client about your experience and approach..."
                  className="input-field resize-y"
                  {...register("coverLetter")}
                />
                {errors.coverLetter && (
                  <p className="mt-1.5 text-sm text-red-600">
                    {errors.coverLetter.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="btn-secondary"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
