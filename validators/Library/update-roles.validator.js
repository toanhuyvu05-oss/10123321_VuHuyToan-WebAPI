import { z } from "zod";

export const updateRolesSchema = z.object({
  name: z
    .string()
    .min(1, "Role name is required")
    .max(50, "Role name too long"),
});

export function validateUpdateRoles(data) {
  return updateRolesSchema.parse(data);
}
