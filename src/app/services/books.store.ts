import { computed, inject } from '@angular/core';
import { Book } from '../interfaces/book.interface';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tapResponse } from '@ngrx/operators';
import { pipe, switchMap } from 'rxjs';
import { BooksService } from './books.service';

type BooksState = {
  books: Book[];
  favorites: Book[];
  query: string;
};

const initialState: BooksState = {
  books: [],
  favorites: [],
  query: '',
};

export const BookStore = signalStore(
  { providedIn: 'root' },
  withState<BooksState>(initialState),
  withProps(() => ({
    booksService: inject(BooksService),
  })),
  withComputed(({ query, favorites }) => ({
    booksToShow: computed(() => {
      if (!query()) {
        return favorites();
      }

      return favorites().filter((book) => {
        return book.title.toLowerCase().includes(query().toLowerCase());
      });
    }),
  })),
  withMethods(({ booksService, ...store }) => ({
    loadBooks: rxMethod<void>(
      pipe(
        switchMap(() =>
          booksService.getBooks().pipe(
            tapResponse({
              next: (_books: Book[]) => {
                patchState(store, { books: _books });
              },
              error: console.error,
            })
          )
        )
      )
    ),
    // addFavorite: (book: Book) => {
    //   // patchState(store, {
    //   //   favorites: [...store.favorites(), { ...book, isFavorite: true }],
    //   // });

    //   // patchState(store, (state) => ({
    //   //   favorites: [...state.favorites, { ...book, isFavorite: true }],
    //   // }));

    //   const newBooks = store.books().filter((b) => b.id !== book.id);

    //   patchState(store, ({ favorites }) => ({
    //     favorites: [...favorites, { ...book, isFavorite: true }],
    //     books: [...newBooks],
    //   }));
    // },

    addFavorite: (book: Book) => {
      const newBooks = store.books().filter((b) => b.id !== book.id);

      patchState(store, ({ favorites }) => ({
        favorites: book.isFavorite
          ? [...store.favorites().filter((b) => b.id !== book.id)]
          : [...favorites, { ...book, isFavorite: true }],
        books: book.isFavorite
          ? [...newBooks, { ...book, isFavorite: false }]
          : [...newBooks],
      }));
      console.log('Books: ', store.books(), ' Favorites: ', store.favorites());
    },
    setQuery: (query: string) => patchState(store, { query }),
  })),
  withHooks({
    onInit(store) {
      store.loadBooks();
    },
  })
);
