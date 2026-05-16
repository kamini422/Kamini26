import { z } from 'zod';

// Define your API schemas here
export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().email(),
});

export const createUserSchema = userSchema.omit({ id: true });

// Export types for type safety
export type User = z.infer<typeof userSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;

// Add more schemas as needed for your API endpoints
