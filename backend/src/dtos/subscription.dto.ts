import { z } from 'zod';

export const subscribeSchema = z.object({});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
