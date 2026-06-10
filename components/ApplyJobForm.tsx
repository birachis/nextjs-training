"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"

import { formatApiError } from "@/lib/format-api-error"
import {
  applyJobSchema,
  type ApplyJobFormValues,
} from "@/lib/validations/application.schema"

type ApplyJobFormProps = {
  jobId: string
}

export default function ApplyJobForm({ jobId }: ApplyJobFormProps) {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplyJobFormValues>({
    resolver: zodResolver(applyJobSchema),
    defaultValues: { coverLetter: "" },
  })

  async function onSubmit(data: ApplyJobFormValues) {
    const response = await fetch(`/api/jobs/${jobId}/apply`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const body = await response.json()
      alert(formatApiError(body.error))
      return
    }

    router.refresh()
    alert("Application submitted successfully")
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-8 space-y-4 border-t border-slate-100 pt-6"
    >
      <h2 className="text-lg font-semibold text-slate-900">Apply for this job</h2>
      <div>
        <label
          htmlFor={`cover-letter-${jobId}`}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Cover letter
        </label>
        <textarea
          id={`cover-letter-${jobId}`}
          placeholder="Write your cover letter..."
          className="input-field h-40 resize-y"
          {...register("coverLetter")}
        />
        {errors.coverLetter && (
          <p className="mt-1.5 text-sm text-red-600">
            {errors.coverLetter.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit application"}
      </button>
    </form>
  )
}
