import { Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { BookCardComponent } from '../components/book-card.component';
import { BooksService } from '../services/books.service';
import { Book } from '../interfaces/book.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  imports: [BookCardComponent],
})
export default class HomeComponent {
  booksService = inject(BooksService);

  // Contiene errores a propósito  al agregar/eliminar de favoritos
  books = toSignal(this.booksService.getBooks(), { initialValue: [] });

  booksToShow = linkedSignal<Book[]>(() => this.books());

  favoriteBook(book: Book) {
    this.booksToShow.update((books) => {
      return books.filter((b) => b.id !== book.id);
    });

    this.booksService.favoritesBooks.update((books) => {
      return [...books, { ...book, isFavorite: true }];
    });
  }
}
