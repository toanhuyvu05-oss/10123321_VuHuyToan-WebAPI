import { z } from "zod";

export const createLoansSchema = z.object({
  user_id: z
    .number()
    .int("User ID must be an integer")
    .min(1, "User ID is required"),

  loan_date: z
    .string()
    .min(1, "Loan date is required"),

  due_date: z
    .string()
    .min(1, "Due date is required"),

  status: z
    .enum(["BORROWED", "RETURNED", "OVERDUE"])
    .default("BORROWED"),
});

export function validateCreateLoans(data) {
  return createLoansSchema.parse(data);
}