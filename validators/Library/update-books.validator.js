import { z } from "zod";

export const updateBooksSchema = z.object({
  title: z
    .string()
    .min(1, "Title cannot be empty")
    .max(200, "Title too long")
    .optional(),

  author: z
    .string()
    .min(1, "Author cannot be empty")
    .max(150, "Author too long")
    .optional(),

  total_copies: z
    .number()
    .int("Total copies must be an integer")
    .min(1, "Total copies must be at least 1")
    .optional(),

  available_copies: z
    .number()
    .int("Available copies must be an integer")
    .min(0, "Available copies cannot be negative")
    .optional(),
})
.refine(
  (data) => {
    if (
      data.total_copies !== undefined &&
      data.available_copies !== undefined
    ) {
      return data.available_copies <= data.total_copies;
    }
    return true;
  },
  {
    message: "Available copies cannot be greater than total copies",
    path: ["available_copies"],
  }
);

export function validateUpdateBooks(data) {
  return updateBooksSchema.parse(data);
}