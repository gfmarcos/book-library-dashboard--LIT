import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";

interface Book {
  title: string;
  author: string;
  year: number;
  bestseller: boolean;
}

@customElement("book-list")
export class BookList extends LitElement {
  static styles = css`
    .list {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .details {
      margin-top: 2rem;
      font-family: Arial, Helvetica, sans-serif;
    }
  `;

  @property({ type: Array }) books: Book[] = [];
  @state() selectedBook: Book | null = null;

  private onBookSelected(e: CustomEvent) {
    this.selectedBook = e.detail;
  }

  render() {
    return html`
      <div class="list" @book-selected=${this.onBookSelected}>
        ${this.books.map((book) => html` <book-card .title=${book.title} .author=${book.author} .year=${book.year} .bestseller=${book.bestseller}> </book-card> `)}
        ${this.selectedBook
          ? html`<div class="details">
              <h2>Selected Book</h2>
              <p><strong>Title:</strong>${this.selectedBook.title}</p>
              <p><strong>Author:</strong>${this.selectedBook.author}</p>
              <p><strong>Year:</strong>${this.selectedBook.year}</p>
              <p><strong>Year:</strong>${this.selectedBook.year}</p>
              <p><strong> ${this.selectedBook.bestseller ? "This is a bestseller" : ""} </strong></p>
            </div>`
          : html`<p>Click a book to see details</p>`}
      </div>
    `;
  }
}
