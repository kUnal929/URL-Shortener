import {email, z} from "zod";

export const signupPostRequestSchema = z.object({
    firstname: z.string(),
    lastname: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(3)
})

export const loginPostRequestSchema = z.object({
    email: z.string().email(),
    password: z.string().min(3)
});

export const shortenUrlRequestSchema = z.object({
    url: z.string().url(),
    code: z.string().trim().min(1).max(50).optional()
})