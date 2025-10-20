import { LitElement, html, css } from "lit";

export class NumberControl extends LitElement {
  static properties = {
    value: { type: Number },
    label: { type: String },
  };

  constructor() {
    super();
    this.value = 0;
    this.label = "";
  }

  increase() {
    this.value++;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: this.value }));
  }

  decrease() {
    if (this.value > 0) {
      this.value--;
      this.dispatchEvent(new CustomEvent("value-changed", { detail: this.value }));
    }
  }

  render() {
    return html`
      <div class="control">
        ${this.label ? html`<strong>${this.label}</strong>` : ""}
        <button @click=${this.decrease}>-</button>
        <span>${this.value}</span>
        <button @click=${this.increase}>+</button>
      </div>
    `;
  }

  static styles = css`
    .control {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin: 0.5rem 0;
    }
    button {
      width: 2rem;
      height: 2rem;
      font-size: 1rem;
      cursor: pointer;
    }
    span {
      width: 3rem;
      text-align: center;
      display: inline-block;
    }
  `;
}

customElements.define("number-control", NumberControl);
