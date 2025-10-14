/**
 * Copyright 2025 kinguva7229
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";

export class IcePlanner extends LitElement {
  static properties = {
    teamName: { type: String },
    coachCost: { type: Number },
    numHours: { type: Number },
    costHr: { type: Number },
    numJersey: { type: Number },
    jerseyCost: { type: Number },
    total: { type: Number },
  };

  constructor() {
    super();
    this.teamName = "My Team";
    this.coachCost = 3000;
    this.numHours = 8;
    this.costHr = 50;
    this.numJersey = 11;
    this.jerseyCost = 88;
    this.total = 0;
    this.calculateTotal();
  }

  increase(field) {
    this[field]++;
    this.calculateTotal();
  }

  decrease(field) {
    this[field]--;
    this.calculateTotal();
  }

  updateTeamName(e) {
    this.teamName = e.target.value;
  }

  calculateTotal() {
    this.total =
      this.coachCost +
      this.numHours * this.costHr +
      this.numJersey * this.jerseyCost;
  }

  render() {
    return html`
      <div class="wrapper">

      <img src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/nba/500/hou.png&h=200&w=200" alt="Team Logo" class="team-image" />


      
        <h2>Ice Planner</h2>

        <div class="section">
          <label for="teamName">Team Name:</label>
          <input
            id="teamName"
            type="text"
            .value=${this.teamName}
            @input=${this.updateTeamName}
          />
        </div>

        <div class="section">
          <h3>Coach Cost</h3>
          <div class="buttons">
            <button @click=${() => this.decrease("coachCost")}>-</button>
            <span>$${this.coachCost}</span>
            <button @click=${() => this.increase("coachCost")}>+</button>
          </div>
        </div>

        <div class="section">
          <h3>Practice Hours</h3>
          <div class="buttons">
            <button @click=${() => this.decrease("numHours")}>-</button>
            <span>${this.numHours}</span>
            <button @click=${() => this.increase("numHours")}>+</button>
          </div>
        </div>

        <div class="section">
          <h3>Cost per Hour</h3>
          <div class="buttons">
            <button @click=${() => this.decrease("costHr")}>-</button>
            <span>$${this.costHr}</span>
            <button @click=${() => this.increase("costHr")}>+</button>
          </div>
        </div>

        <div class="section">
          <h3>Jerseys</h3>
          <div class="buttons">
            <button @click=${() => this.decrease("numJersey")}>-</button>
            <span>${this.numJersey}</span>
            <button @click=${() => this.increase("numJersey")}>+</button>
          </div>
        </div>

        <div class="section">
          <h3>Cost per Jersey</h3>
          <div class="buttons">
            <button @click=${() => this.decrease("jerseyCost")}>-</button>
            <span>$${this.jerseyCost}</span>
            <button @click=${() => this.increase("jerseyCost")}>+</button>
          </div>
        </div>

        <div class="results">
          <strong>Total Cost:</strong> $${this.total}
        </div>
      </div>
    `;
  }

  static styles = css`
    .wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem;
    }

    h2, h3 {
      margin: 0.5rem 0;
      text-align: center;
    }

    .section {
      margin: 1rem 0;
      width: 100%;
      text-align: center;
    }

    input {
      padding: 0.3rem 0.5rem;
      font-size: 1rem;
      border-radius: 4px;
      border: 1px solid #ccc;
      margin-top: 0.3rem;
      text-align: center;
    }

    .buttons {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
      margin: 0.5rem 0;
    }

    button {
      background-color: #007acc;
      border: none;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      transition: transform 0.1s ease;
    }

    button:hover {
      transform: scale(1.1);
    }

    .results {
      font-size: 1.2rem;
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      background-color: #007acc;
      color: white;
      border-radius: 6px;
      text-align: center;
    }
  `;
}

globalThis.customElements.define("ice-planner", IcePlanner);
