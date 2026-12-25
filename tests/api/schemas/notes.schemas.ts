import { z } from 'zod';

export const loginResponseSchema = z.object({
  success: z.literal(true),
  status: z.literal(200),
  message: z.string(),
  data: z.object({
    id: z.string(),
    name: z.string(),
    email: z.email(),
    token: z.string().min(1),
  }),
});

export const noteResponseSchema = z.object({
  success: z.literal(true),
  status: z.literal(200),
  message: z.string(),
  data: z.object({
    id: z.string(),
    title: z.string().min(2).max(100),
    description: z.string().max(255),
    category: z.enum(['Home', 'Work', 'Personal']),
    completed: z.boolean(),
    created_at: z.iso.datetime(),
    updated_at: z.iso.datetime(),
    user_id: z.string(),
  }),
});
