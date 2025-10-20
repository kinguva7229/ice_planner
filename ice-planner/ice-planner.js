/**
 * Copyright 2025 kinguva7229
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import "./number_control.js";

export class IcePlanner extends LitElement {
  static properties = {
    teamName: { type: String },
    coachCost: { type: Number },
    numHours: { type: Number },
    costHr: { type: Number },
    numJersey: { type: Number },
    jerseyCost: { type: Number },
    numPlayers: { type: Number },
    transitionFeePercent: { type: Number },
    fixedFee: { type: Number },
    total: { type: Number },
    costPerPlayer: { type: Number },
    darkMode: { type: Boolean },
  };

  constructor() {
    super();
    // Default values
    this.teamName = "My Team";
    this.coachCost = 3000;
    this.numHours = 8;
    this.costHr = 50;
    this.numJersey = 11;
    this.jerseyCost = 88;
    this.numPlayers = 11;
    this.transitionFeePercent = 0.05;
    this.fixedFee = 0.99;
    this.total = 0;
    this.costPerPlayer = 0;
    this.darkMode = false;

    // Load saved data if available
    const saved = localStorage.getItem("icePlannerData");
    if (saved) {
      const data = JSON.parse(saved);
      this.teamName = data.teamName || this.teamName;
      this.coachCost = data.coachCost || this.coachCost;
      this.numHours = data.numHours || this.numHours;
      this.costHr = data.costHr || this.costHr;
      this.numJersey = data.numJersey || this.numJersey;
      this.jerseyCost = data.jerseyCost || this.jerseyCost;
      this.numPlayers = data.numPlayers || this.numPlayers;
      this.transitionFeePercent = data.transitionFeePercent || this.transitionFeePercent;
      this.fixedFee = data.fixedFee || this.fixedFee;
      this.darkMode = data.darkMode || this.darkMode;
    }

    this.calculateTotal();
  }

  saveState() {
    const data = {
      teamName: this.teamName,
      coachCost: this.coachCost,
      numHours: this.numHours,
      costHr: this.costHr,
      numJersey: this.numJersey,
      jerseyCost: this.jerseyCost,
      numPlayers: this.numPlayers,
      transitionFeePercent: this.transitionFeePercent,
      fixedFee: this.fixedFee,
      darkMode: this.darkMode,
    };
    localStorage.setItem("icePlannerData", JSON.stringify(data));
  }

  resetState() {
    this.teamName = "My Team";
    this.coachCost = 3000;
    this.numHours = 8;
    this.costHr = 50;
    this.numJersey = 11;
    this.jerseyCost = 88;
    this.numPlayers = 11;
    this.transitionFeePercent = 0.05;
    this.fixedFee = 0.99;
    this.darkMode = false;
    this.calculateTotal();
    this.saveState();
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    this.saveState();
  }

  calculateTotal() {
    const baseTotal =
      this.coachCost + this.numHours * this.costHr + this.numJersey * this.jerseyCost;
    const grandTotal = baseTotal + baseTotal * this.transitionFeePercent + this.fixedFee;
    this.total = Number(grandTotal.toFixed(2));
    this.costPerPlayer = grandTotal / this.numPlayers;
  }

  render() {
    return html`
      <div class="wrapper ${this.darkMode ? 'dark' : ''}">
        <img src="https://a.espncdn.com/combiner/i?img=/i/teamlogos/nba/500/hou.png&h=200&w=200" class="team-image" alt="Team Logo" />

        <h2>Ice Planner</h2>

        <button @click=${this.toggleDarkMode}>
          ${this.darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>

        <div class="section">
          <label>Team Name:</label>
          <input type="text" .value=${this.teamName} @input=${e => { this.teamName = e.target.value; this.saveState(); }} />
        </div>

        <div class="section">
          <number-control .value=${this.coachCost} label="Coach Cost" @value-changed=${e => { this.coachCost = e.detail; this.calculateTotal(); this.saveState(); }}></number-control>
          <number-control .value=${this.numHours} label="Practice Hours" @value-changed=${e => { this.numHours = e.detail; this.calculateTotal(); this.saveState(); }}></number-control>
          <number-control .value=${this.costHr} label="Cost per Hour" @value-changed=${e => { this.costHr = e.detail; this.calculateTotal(); this.saveState(); }}></number-control>
          <number-control .value=${this.numJersey} label="Jerseys" @value-changed=${e => { this.numJersey = e.detail; this.calculateTotal(); this.saveState(); }}></number-control>
          <number-control .value=${this.jerseyCost} label="Cost per Jersey" @value-changed=${e => { this.jerseyCost = e.detail; this.calculateTotal(); this.saveState(); }}></number-control>
        </div>

        <div class="results">
          <strong>Total:</strong> $${this.total}<br />
          <strong>Cost per Player:</strong> $${this.costPerPlayer.toFixed(2)}
        </div>

        <button @click=${this.resetState}>Reset Data</button>
      </div>
    `;
  }

  static styles = css`
    .wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem;
      max-width: 400px;
      margin: 0 auto;
      background-color: #f9f9f9;
      color: #111;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }
    .wrapper.dark { background-color: #1e1e1e; color: #f1f1f1; }

    .team-image { width:150px; height:150px; margin-bottom:1rem; object-fit:contain; }
    h2 { margin-bottom:1rem; }
    .section { display:flex; flex-direction:column; gap:0.8rem; width:100%; margin:1rem 0; }
    input { width:100%; padding:0.5rem; border-radius:4px; border:1px solid #ccc; text-align:center; background-color:inherit; color:inherit; }

    button { background-color:#007acc; color:white; border:none; padding:0.6rem 1.2rem; border-radius:6px; cursor:pointer; margin-top:1rem; transition:transform 0.1s; }
    button:hover { transform:scale(1.05); }

    .results { font-size:1.2rem; margin-top:1rem; padding:0.8rem; background-color:#007acc; color:white; border-radius:6px; width:100%; text-align:center; }
    .wrapper.dark .results { background-color:#005a99; }
  `;
}

customElements.define("ice-planner", IcePlanner);
