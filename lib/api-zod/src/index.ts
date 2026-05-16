import { z } from "zod";

// Health check
export const HealthCheckResponse = z.object({
  status: z.string(),
});
export type HealthCheckResponse = z.infer<typeof HealthCheckResponse>;

// Feedback - matches database table (name, rating, comment)
export const CreateFeedbackBody = z.object({
  name: z.string().min(1),
  rating: z.number().min(1).max(5),
  comment: z.string().min(1),
});
export type CreateFeedbackBody = z.infer<typeof CreateFeedbackBody>;

// Contact
export const CreateContactBody = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});
export type CreateContactBody = z.infer<typeof CreateContactBody>;
