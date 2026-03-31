// Elementos
const nome = document.getElementById("nome");
const h1 = document.getElementById("h1");

const r1 = document.getElementById("r1"); // percentual
const r2 = document.getElementById("r2"); // aumento
const r3 = document.getElementById("r3"); // novo salário

const totalHoras = document.getElementById("totalHoras"); // aumento
const salarioFinal = document.getElementById("salario");

const historico = document.getElementById("historico");
const btnLimpar = document.getElementById("limpar");

// 🔥 FUNÇÃO PRINCIPAL
function calcular() {
  const salario = Number(h1.value);

  if (!salario || salario <= 0) {
    r1.value = "";
    r2.value = "";
    r3.value = "";
    totalHoras.value = "";
    salarioFinal.value = "";
    return;
  }

  let percentual = 0;

  if (salario <= 1200) {
    percentual = 16;
  } else if (salario <= 2100) {
    percentual = 13;
  } else if (salario <= 3000) {
    percentual = 10;
  } else {
    percentual = 5;
  }

  const aumento = salario * (percentual / 100);
  const novoSalario = salario + aumento;

  // Exibir
  r1.value = percentual + "%";
  r2.value = aumento.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  r3.value = novoSalario.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  totalHoras.value = r2.value;
  salarioFinal.value = r3.value;
}

// Evento automático
h1.addEventListener("input", calcular);

// 💾 SALVAR
function salvarLocalStorage() {
  localStorage.setItem("historicoAumento", historico.innerHTML);
}

// 📂 CARREGAR
function carregarHistorico() {
  const dados = localStorage.getItem("historicoAumento");

  if (dados) {
    historico.innerHTML = '<button id="limpar">Limpar</button>' + dados;

    // Reativa botão
    document.getElementById("limpar").addEventListener("click", limparHistorico);
  }
}
