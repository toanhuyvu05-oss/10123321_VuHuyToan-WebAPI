export class CreateLoansDTO {
  constructor({ id, title, author, total_copies, available_copies }) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.totalCopies = total_copies;
    this.availableCopies = available_copies;
    this.isAvailable = available_copies > 0;
  }
}