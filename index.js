function calcularNivel(vitorias, derrotas) {
  // Calcula o saldo de vitórias
  const saldo = vitorias - derrotas;
  
  // Variável para armazenar o nível
  let nivel = "";
  
  // Define o nível conforme as faixas de vitórias
  if (vitorias < 10) {
      nivel = "Ferro";
  } else if (vitorias >= 11 && vitorias <= 20) {
      nivel = "Bronze";
  } else if (vitorias >= 21 && vitorias <= 50) {
      nivel = "Prata";
  } else if (vitorias >= 51 && vitorias <= 80) {
      nivel = "Ouro";
  } else if (vitorias >= 81 && vitorias <= 90) {
      nivel = "Diamante";
  } else if (vitorias >= 91 && vitorias <= 100) {
      nivel = "Lendário";
  } else if (vitorias >= 101) {
      nivel = "Imortal";
  } else {
      nivel = "Nível indefinido";
  }
  
  // Retorna a mensagem conforme o formato pedido
  return `O Herói tem de saldo de ${saldo} está no nível de ${nivel}`;
}

// Exemplos de uso
console.log(calcularNivel(20, 5));    // bronze
