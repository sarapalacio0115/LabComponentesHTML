let votos = { web: 0, js: 0, bd: 0 };
let totalVotos = 0;

function votar(opcion) {
  votos[opcion]++;
  totalVotos++;

  document.getElementById(`votos-${opcion}`).innerText = votos[opcion];
  alert("¡Gracias por tu voto!");

  if (totalVotos % 5 === 0) {
    console.log(`Total de votos hasta ahora: ${totalVotos}`);
  }
}
