document.getElementById("form-jogador").addEventListener("submit", function(event) {
  event.preventDefault(); // Evita o recarregamento da página

  const nome = document.getElementById("nome").value.trim();
  const posicao = document.getElementById("posicao").value;
  const imagem = document.getElementById("imagem").value.trim();

  if (!nome || !posicao || !imagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  adicionarCard(nome, posicao, imagem);

  // Limpa os campos do formulário
  document.getElementById("form-jogador").reset();
});

function adicionarCard(nome, posicao, imagem) {
  const container = document.querySelector(`#${posicao} .container-cards`);

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${imagem}" alt="${nome}">
    <h3>${nome}</h3>
    <p>${posicao}</p>
  `;

  container.appendChild(card);
}