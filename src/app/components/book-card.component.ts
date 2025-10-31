import { Component, inject, input } from '@angular/core';
import { Book } from '../interfaces/book.interface';
import { BookStore } from '../services/books.store';

@Component({
  selector: 'app-book-card',
  templateUrl: 'book-card.component.html',
})
export class BookCardComponent {
  book = input.required<Book>();

  bookStore = inject(BookStore);

  favoriteBook(book: Book) {
    this.bookStore.addFavorite(book);
  }
}
