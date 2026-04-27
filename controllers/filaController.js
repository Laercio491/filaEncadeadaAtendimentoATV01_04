
const minhaFila = new FilaEncadeada();
const minhaFilaPrioritaria = new FilaEncadeada();

function adicionarElemento() {
  const nome = document.getElementById("txtnovoNome");
  const cpf = document.getElementById("txtnovoCPF");
  const DataNasc = document.getElementById("txtnovoDate");

  const idade = calcularIdade(DataNasc.value);
  const data = obterDataAtual();
  const hora = obterHoraAtual();
  const novoElemento = new Atendimento(nome.value, cpf.value, data, hora, DataNasc);
  if (idade >= 60) {
    minhaFilaPrioritaria.enqueue(novoElemento)
  }

  else {
    minhaFila.enqueue(novoElemento)
  }

  mostrarFila(); // mostrar a fila
  nome.value = ""; // clear input
  cpf.value = ""; // clear input
  DataNasc.value = "";
  nome.focus();

}

function mostrarFila() {
  const filaElemento = document.getElementById("listFila");
  filaElemento.innerHTML = "";
  for (let item of minhaFila) {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    filaElemento.appendChild(listItem);
  }

  const filaElementoPrioridade = document.getElementById("listFilaPrioridade");
  filaElementoPrioridade.innerHTML = "";
  for (let item of minhaFilaPrioritaria) {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    filaElementoPrioridade.appendChild(listItem);
  }
}

let cont=0;
function removerElemento() {
  let removido;
  let msg;
  let fil;
  if (!minhaFilaPrioritaria.isEmpty() && cont < 3) {
    removido = minhaFilaPrioritaria.dequeue();
    msg = document.getElementById("mensagem-remocao");
    fil = "Prioritaria";
    cont++;
  }
  else {
    removido = minhaFila.dequeue();
    msg = document.getElementById("mensagem-remocao");
    fil = "Normal";
    cont = 0;
  }
  localStorage.setItem('ultimoAtendido', removido.nome);

  if (removido === null)
    alert("Fila vazia");
  else {
    msg.innerHTML = "Fila: " + fil + "; Atendendo: " + removido.nome + ", hora de entrada: " + removido.hora + " Hora de atendimento" + obterHoraAtual() + " Ficou " + calcularDiferencaHoras(removido.hora, obterHoraAtual());
    mostrarFila();
  }

}

function buscarElemento() {
  const busca = document.getElementById("txtnovoCPF");
  let contN = 0;
  let encontradoN = false;
  let contP = 0;
  let encontradoP = false;
  let msg;
  for (let atendimento of minhaFila) {
    contN++;
    if (busca.value === atendimento.cpf) {
      encontradoN = true;
    }
  }
  for (let atendimento of minhaFilaPrioritaria) {
    contP++;
    if (busca.value === atendimento.cpf) {
      encontradoP = true;
    }
  }
  if (!encontradoN) {
    msg ="Pessoa não está na fila normal"
  } else {
    msg=("Encontrado na fila Normal, posição: " + contN);
  }
  if (!encontradoP) {
    msg +="; Pessoa não está na fila Prioritaria"
  } else {
    msg+=("; Encontrado na fila Prioritaria, posição: " + contP);
  }
  alert(msg);

}// fim funcao busca



