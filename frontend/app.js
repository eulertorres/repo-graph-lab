const statusEl = document.querySelector("#status");

async function loadGoal() {
  try {
    const response = await fetch("/api/goal");
    const data = await response.json();
    statusEl.innerHTML = `
      <p><strong>Projeto:</strong> ${data.name}</p>
      <p><strong>Fase:</strong> ${data.currentPhase}</p>
      <p><strong>Objetivo:</strong> ${data.finalGoal}</p>
    `;
  } catch (error) {
    statusEl.textContent = "Nao foi possivel carregar os dados do backend.";
    console.error(error);
  }
}

loadGoal();

