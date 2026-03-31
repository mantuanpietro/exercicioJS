// Pegando elementos
const nome = document.getElementById("nome");

const h1 = document.getElementById("h1"); // salário bruto
const h2 = document.getElementById("h2"); // horas extras
const h3 = document.getElementById("h3"); // horas FDS

const r1 = document.getElementById("r1"); // valor da hora
const r2 = document.getElementById("r2"); // valor horas extras
const r3 = document.getElementById("r3"); // valor horas FDS

const totalHoras = document.getElementById("totalHoras");
const salario = document.getElementById("salario");

const historico = document.getElementById("historico");

// Função principal
function calcular() {
  const salarioBruto = Number(h1.value) || 0;
  const horasExtras = Number(h2.value) || 0;
  const horasFds = Number(h3.value) || 0;
  
  if (salarioBruto <=0|| isNaN(salarioBruto)){
  alert('Por favor, insira um sálario válido!')
  return
  }

  // Valor da hora baseado no salário
  const valorHora = salarioBruto / 200;

  const valorExtra = valorHora * 1.5; // 50%
  const valorFds = valorHora * 2;     // 100%

  // Resultados
  const res2 = horasExtras * valorExtra;
  const res3 = horasFds * valorFds;

  r1.value = valorHora.toLocaleString('pt-BR', {style: "currency", currency: "BRL"}) + " /h";
  r2.value = res2.toLocaleString('pt-BR', {style: "currency", currency: "BRL"});
  r3.value = res3.toLocaleString('pt-BR', {style: "currency", currency: "BRL"});

  // TOTAL (inclui 200h base)
  const totalH = 200 + horasExtras + horasFds;
  const totalS = salarioBruto + res2 + res3;

  totalHoras.value = totalH + "h";
  salario.value = totalS.toLocaleString("pt-br", {style: "currency", currency: "BRL"});


 
}


// Eventos de cálculo automático
[h1, h2, h3].forEach(input => {
  input.addEventListener("input", calcular);
});

// Histórico
nome.addEventListener("change", () => {
  if (!nome.value) return;

  const texto = `${nome.value} | Total de Horas: ${r1.value} | Horas Extras: ${h2.value || 0}h | Fim de semana: ${h3.value || 0}h | Salário Total: ${salario.value}`;

  const p = document.createElement("p");
  p.innerText = texto;

  // Adiciona no topo
  historico.prepend(p);

  salvarLocalStorage();
});

// Salvar no localStorage
function salvarLocalStorage() {
  localStorage.setItem("historicoBancoHoras", historico.innerHTML);
}

// Carregar histórico ao abrir
function carregarHistorico() {
  const dados = localStorage.getItem("historicoBancoHoras");
  if (dados) {
    historico.innerHTML = dados;
  }
}


carregarHistorico();