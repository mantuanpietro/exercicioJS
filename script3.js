function calcular() {
  let nome = document.getElementById("nome").value;
  let qtd = Number(document.getElementById("qtd").value);
  let dias = Number(document.getElementById("dias").value);

  let valorPessoa = 0;

  // Definir valor por pessoa
  if (qtd >= 1 && qtd <= 49) {
    valorPessoa = 4.50;
  } else if (qtd <= 99) {
    valorPessoa = 4.10;
  } else if (qtd <= 149) {
    valorPessoa = 3.80;
  } else if (qtd >= 150) {
    valorPessoa = 3.60;
  } else {
    alert("Quantidade inválida");
    return;
  }

  // Cálculos
  let custoDia = qtd * valorPessoa;
  let custoMes = custoDia * dias;

  // Mostrar resultados
  document.getElementById("valorPessoa").value = "R$ " + valorPessoa.toFixed(2);
  document.getElementById("custoDia").value = "R$ " + custoDia.toFixed(2);
  document.getElementById("custoMes").value = "R$ " + custoMes.toFixed(2);

  // Histórico
  let historico = document.getElementById("historico");

  historico.innerText =
    `${nome} | ${qtd} pessoas | ${dias} dias | Total: R$ ${custoMes.toFixed(2)}\n`
    + historico.innerText;
}

// Limpar histórico
function limparHistorico() {
  document.getElementById("historico").innerText = "";
}