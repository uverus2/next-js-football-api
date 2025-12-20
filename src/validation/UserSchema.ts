import * as z from "zod";

export const User = z.object({
    name: z.string().min(3),
    email: z.email(),
    password: z.string().min(8),
    image: z.url().optional(),
    emailVerified: z.date().optional(),
});

export const UserSignIn = z.object({
    email: z.email(),
    password: z.string().min(8),
})

export const UserRegistration = User.extend({
    confirmPassword: z.string().min(8),
});

export type UserType = z.infer<typeof User>;
export type UserRegistrationType = z.infer<typeof UserRegistration>;

