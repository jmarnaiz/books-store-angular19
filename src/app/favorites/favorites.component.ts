import { Component, inject } from '@angular/core';
import { BookCardComponent } from '../components/book-card.component';
import { BookStore } from '../services/books.store';

@Component({
  selector: 'app-home',
  templateUrl: 'favorites.component.html',
  imports: [BookCardComponent],
  // providers: [BookStore],
})
export default class FavoritesComponent {
  bookStore = inject(BookStore);

  search(value: string) {
    this.bookStore.setQuery(value);
  }
}
