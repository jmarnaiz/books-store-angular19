import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrl: './app.component.css',
  imports: [RouterOutlet, RouterLink],
})
export class AppComponent {
  // bookStore = inject(BookStore);
  // No es la opción más limpia, lo suyo es iniciarlo
  // en el store, en el onInit del 'withHooks'
  // ngOnInit(): void {
  //   this.bookStore.loadBooks();
  // }
}
