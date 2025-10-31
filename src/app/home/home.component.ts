import { Component, inject } from '@angular/core';

import { BookCardComponent } from '../components/book-card.component';
import { Book } from '../interfaces/book.interface';
import { BookStore } from '../services/books.store';

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  imports: [BookCardComponent],
  // providers: [BookStore],
})
export default class HomeComponent {
  bookStore = inject(BookStore);

  favoriteBook(book: Book) {
    this.bookStore.addFavorite(book);
  }
}
