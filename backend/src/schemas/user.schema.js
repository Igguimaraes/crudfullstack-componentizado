import { email, z } from "zod";
export const UserCreateSchema = z.object({
  name: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  birthDate: z.string().min(1),
  phone: z.string().min(1),
  password: z.string().min(1),
  isNew: z.boolean().optional(),
  address: z.object({
    city: z.string().min(1),
    state: z.string().min(1),
  }),
});

export const UserPatchSchema = UserCreateSchema.partial();
