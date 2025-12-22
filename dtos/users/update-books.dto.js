export class UpdateBooksDTO {
  constructor({ title, author, total_copies, available_copies }) {
    if (title !== undefined) this.title = title;
    if (author !== undefined) this.author = author;
    if (total_copies !== undefined) this.totalCopies = total_copies;  
    if (available_copies !== undefined) {
      this.availableCopies = available_copies;  
      this.isAvailable = available_copies > 0;
    }
  }
}