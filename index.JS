function adicionarTarefa() {
  const inputTarefa = document.getElementById("inputTarefa");
  const inputArquivo = document.getElementById("inputArquivo");
  const listaTarefas = document.getElementById("listaTarefas");
  const mensagem = document.getElementById("mensagem");

  const tarefa = inputTarefa.value.trim();

  // validações
  if (tarefa === "") {
    mensagem.textContent = "Digite uma tarefa para adicioná-la à sua lista!";
    mensagem.style.color = "red";
    return;
  }

  if (tarefa.length < 5) {
    mensagem.textContent = "Digite no mínimo 5 caracteres!";
    mensagem.style.color = "red";
    return;
  }

  // sucesso
  mensagem.textContent = "Tarefa adicionada com sucesso!";
  mensagem.style.color = "green";

  // cria novo item da lista
  const novaTarefa = document.createElement("li");
  const spanTarefa = document.createElement("span");
  spanTarefa.textContent = tarefa;
  novaTarefa.appendChild(spanTarefa);

  // adiciona imagem (se houver)
  const file = inputArquivo.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement("img");
      img.src = e.target.result;
      img.width = 50;
      img.style.marginLeft = "10px";
      novaTarefa.insertBefore(img, spanTarefa.nextSibling);
    };
    reader.readAsDataURL(file);
  }

  // botão editar
  const botaoEditar = document.createElement("button");
  botaoEditar.textContent = "Editar";
  botaoEditar.className = "botao-editar";
  botaoEditar.addEventListener("click", () => {
    const novoTexto = prompt("Edite sua tarefa:", spanTarefa.textContent);
    if (novoTexto !== null) {
      const textoEditado = novoTexto.trim();
      if (textoEditado.length < 5) {
        mensagem.textContent = "A tarefa editada deve ter pelo menos 5 caracteres!";
        mensagem.style.color = "red";
      } else {
        spanTarefa.textContent = textoEditado;
        mensagem.textContent = "Tarefa editada com sucesso!";
        mensagem.style.color = "blue";
      }
    }
  });

  // botão excluir
  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.className = "botao-excluir";
  botaoExcluir.onclick = () => {
    novaTarefa.remove();
    mensagem.textContent = "Tarefa removida!";
    mensagem.style.color = "black";
  };

  // botão subir
  const botaoSubir = document.createElement("button");
  botaoSubir.textContent = "↑";
  botaoSubir.className = "botao-subir";
  botaoSubir.onclick = () => {
    const anterior = novaTarefa.previousElementSibling;
    if (anterior) listaTarefas.insertBefore(novaTarefa, anterior);
  };

  // botão descer
  const botaoDescer = document.createElement("button");
  botaoDescer.textContent = "↓";
  botaoDescer.className = "botao-descer";
  botaoDescer.onclick = () => {
    const proximo = novaTarefa.nextElementSibling;
    if (proximo) listaTarefas.insertBefore(proximo, novaTarefa);
  };

  // adiciona botões
  novaTarefa.append(botaoEditar, botaoExcluir, botaoSubir, botaoDescer);

  // adiciona item na lista
  listaTarefas.appendChild(novaTarefa);

  // limpa campos
  inputTarefa.value = "";
  inputArquivo.value = "";
}
