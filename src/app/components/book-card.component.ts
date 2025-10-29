import { Component, input, output } from '@angular/core';
import { Book } from '../interfaces/book.interface';

@Component({
  selector: 'app-book-card',
  templateUrl: 'book-card.component.html',
})
export class BookCardComponent {
  book = input.required<Book>();

  onFavorite = output<Book>();

  clickButton() {
    this.onFavorite.emit(this.book());
  }
}
