import { z } from "zod";

// ============================================
// Health Check
// ============================================

export const HealthCheckResponse = z.object({
  status: z.string().min(1, "Status is required"),
});
export type HealthCheckResponse = z.infer<typeof HealthCheckResponse>;

// ============================================
// Shared Base Schemas
// ============================================

const MessageBase = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or less")
    .trim(),
  email: z
    .string()
    .email("Invalid email format")
    .toLowerCase()
    .trim(),
  message: z
    .string()
    .min(1, "Message is required")
    .max(5000, "Message must be 5000 characters or less")
    .trim(),
});

// ============================================
// Feedback
// ============================================

export const CreateFeedbackBody = MessageBase;
export type CreateFeedbackBody = z.infer<typeof CreateFeedbackBody>;

// ============================================
// Contact
// ============================================

export const CreateContactBody = MessageBase;
export type CreateContactBody = z.infer<typeof CreateContactBody>;
