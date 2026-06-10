import { z } from "zod"

export const applicationSchema = z.object({
  coverLetter: z
    .string()
    .min(30, "Cover letter must be at least 30 characters"),
})

export type ApplicationFormValues = z.infer<typeof applicationSchema>
