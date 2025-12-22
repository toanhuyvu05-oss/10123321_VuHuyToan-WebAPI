export class CreateBooksDTO {  
  constructor({ title, author, total_copies, available_copies }) {  
    this.title = title;
    this.author = author;
    this.totalCopies = total_copies;
    this.availableCopies = available_copies;
  }
}