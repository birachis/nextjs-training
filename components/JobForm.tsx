"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import {
  createJobSchema,
  type CreateJobFormValues,
} from "@/lib/validations/job.schema"

export type JobFormData = CreateJobFormValues

type JobFormProps = {
  defaultValues?: JobFormData
  onSubmit: (data: JobFormData) => Promise<void>
  buttonText: string
}

export default function JobForm({
  defaultValues,
  onSubmit,
  buttonText,
}: JobFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobFormData>({
    resolver: zodResolver(createJobSchema),
    defaultValues,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5 p-6">
      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700">
          Job title
        </label>
        <input
          id="title"
          placeholder="e.g. Full Stack Developer"
          className="input-field"
          {...register("title")}
        />
        {errors.title && (
          <p className="mt-1.5 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          id="description"
          placeholder="Describe the project, requirements, and timeline..."
          className="input-field h-36 resize-y"
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1.5 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-slate-700">
          Budget (ETB)
        </label>
        <input
          id="budget"
          type="number"
          placeholder="50000"
          className="input-field"
          {...register("budget", { valueAsNumber: true })}
        />
        {errors.budget && (
          <p className="mt-1.5 text-sm text-red-600">{errors.budget.message}</p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary px-6 py-3">
        {isSubmitting ? "Saving..." : buttonText}
      </button>
    </form>
  )
}
