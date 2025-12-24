import { piratesData } from "./data.js";
import { Pirate } from "./pirate.js";

const pirateList = document.getElementById("pirateList");
const searchInput = document.getElementById("searchInput");
const stats = document.getElementById("stats");

let pirates = piratesData.map(p =>
  new Pirate(p.name, p.role, p.bounty, p.crew)
);

renderPirates(pirates);
updateStats();

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = pirates.filter(p =>
    p.name.toLowerCase().includes(value) ||
    p.role.toLowerCase().includes(value)
  );
  renderPirates(filtered);
});


function renderPirates(data) {
  pirateList.innerHTML = "";

  data.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
      <div class="card p-3">
        <h4>${p.name}</h4>
        <p>⚔ Role: ${p.role}</p>
        <p>🏴‍☠️ Crew: ${p.crew}</p>
        <p>💰 Bounty: ${p.bounty.toLocaleString()} B</p>
      </div>
    `;

    pirateList.appendChild(col);
  });
}


function updateStats() {
  const total = pirates.length;
  const totalBounty = pirates.reduce((sum, p) => sum + p.bounty, 0);

  stats.innerHTML = `
    <span>Total Pirates: ${total}</span>
    <span>Total Bounty: ${totalBounty.toLocaleString()}</span>
  `;
}

window.sortByBounty = function () {
  pirates.sort((a, b) => b.bounty - a.bounty);
  renderPirates(pirates);
};

window.filterRole = function (role) {
  if (role === "All") renderPirates(pirates);
  else renderPirates(pirates.filter(p => p.role === role));
};
