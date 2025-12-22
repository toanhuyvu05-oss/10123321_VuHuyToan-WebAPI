import { z } from "zod";

export const createBooksSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title too long")
    .trim(),  

  author: z
    .string()
    .min(1, "Author is required")
    .max(150, "Author too long")
    .trim(),  

  total_copies: z
    .number()
    .int("Total copies must be an integer")
    .min(1, "Total copies must be at least 1")
    .default(1),

  available_copies: z
    .number()
    .int("Available copies must be an integer")
    .min(0, "Available copies cannot be negative")
    .default(1),
})
.refine(
  (data) => data.available_copies <= data.total_copies,
  {
    message: "Available copies cannot exceed total copies",
    path: ["available_copies"],
  }
);  

export function validateCreateBooks(data) {
  return createBooksSchema.parse(data);
}