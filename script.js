function atualizarDataHora() {
  const agora = new Date();

  const data = agora.toLocaleDateString('pt-BR');
  const hora = agora.toLocaleTimeString('pt-BR');

  document.getElementById("dataHora").innerText = `${data} ${hora}`;
}

// Atualiza a cada segundo
setInterval(atualizarDataHora, 1000);