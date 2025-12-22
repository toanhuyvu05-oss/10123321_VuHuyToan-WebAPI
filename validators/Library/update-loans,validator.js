import { z } from "zod";

export const updateLoansSchema = z.object({
  user_id: z
    .number()
    .int("User ID must be an integer")
    .min(1, "User ID must be at least 1")
    .optional(),

  loan_date: z
    .string()
    .min(1, "Loan date cannot be empty")
    .optional(),

  due_date: z
    .string()
    .min(1, "Due date cannot be empty")
    .optional(),

  status: z
    .enum(["BORROWED", "RETURNED", "OVERDUE"])
    .optional(),
})
.refine(
  (data) => {
    if (
      data.loan_date !== undefined &&
      data.due_date !== undefined
    ) {
      const loanDate = new Date(data.loan_date);
      const dueDate = new Date(data.due_date);
      return dueDate >= loanDate;
    }
    return true;
  },
  {
    message: "Due date must be on or after loan date",
    path: ["due_date"],
  }
);

export function validateUpdateLoans(data) {
  return updateLoansSchema.parse(data);
}