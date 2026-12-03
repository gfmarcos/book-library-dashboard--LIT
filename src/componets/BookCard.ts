import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("book-card")
export class BookCard extends LitElement {
  static styles = css`
    .card {
      padding: 1rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      max-width: 300px;
      position: relative;
    }
    h3 {
      margin: 1rem 0 0.5rem 0;
    }
    p {
      margin: 0.25rem 0;
      color: #555;
    }
    .badge {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      background: gold;
      color: black;
      font-weight: bold;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
      font-size: 0.8rem;
    }
  `;

  @property({ type: String }) title = "Untitled Book";
  @property({ type: String }) author = "Unknown Author";
  @property({ type: Number }) year = 0;
  @property({ type: Boolean, reflect: true }) bestseller = false;

  private onClick() {
    this.dispatchEvent(
      new CustomEvent("book-selected", {
        detail: {
          title: this.title,
          author: this.author,
          year: this.year,
          bestseller: this.bestseller,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <div class="card" @click=${this.onClick}>
        ${this.bestseller ? html`<div class="badge">Bestseller</div>` : ""}
        <h3>${this.title}</h3>
        <p>by ${this.author}</p>
        <p><small>Published: ${this.year > 0 ? this.year : "N/A"}</small></p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "book-card": BookCard;
  }
}
