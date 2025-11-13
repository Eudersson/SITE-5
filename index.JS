function adicionarTarefa() {
  const inputTarefa = document.getElementById("inputTarefa");
  const inputArquivo = document.getElementById("inputArquivo");
  const listaTarefas = document.getElementById("listaTarefas");
  const mensagem = document.getElementById("mensagem");

  const tarefa = inputTarefa.value.trim();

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

  mensagem.textContent = "Tarefa adicionada com sucesso!";
  mensagem.style.color = "green";

  const novaTarefa = document.createElement("li");
  const spanTarefa = document.createElement("span");
  spanTarefa.textContent = tarefa;
  novaTarefa.appendChild(spanTarefa);

  // Adiciona imagem inicial (se o usuário enviou no input principal)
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

  // === NOVO: Botão para adicionar/alterar imagem depois ===
  const botaoImagem = document.createElement("button");
  botaoImagem.textContent = "Imagem";
  botaoImagem.className = "botao-imagem";

  // input invisível para selecionar a imagem
  const inputImg = document.createElement("input");
  inputImg.type = "file";
  inputImg.accept = "image/png, image/jpeg";
  inputImg.style.display = "none";

  botaoImagem.addEventListener("click", () => {
    inputImg.click();
  });

  inputImg.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        // verifica se já existe uma imagem
        let img = novaTarefa.querySelector("img");
        if (!img) {
          img = document.createElement("img");
          img.width = 50;
          img.style.marginLeft = "10px";
          novaTarefa.insertBefore(img, spanTarefa.nextSibling);
        }
        img.src = e.target.result; // troca a imagem
        mensagem.textContent = "Imagem adicionada/atualizada!";
        mensagem.style.color = "green";
      };
      reader.readAsDataURL(file);
    }
  });

  // Botões padrão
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

  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "Excluir";
  botaoExcluir.className = "botao-excluir";
  botaoExcluir.onclick = () => {
    novaTarefa.remove();
    mensagem.textContent = "Tarefa removida!";
    mensagem.style.color = "black";
  };

  const botaoSubir = document.createElement("button");
  botaoSubir.textContent = "↑";
  botaoSubir.className = "botao-subir";
  botaoSubir.onclick = () => {
    const anterior = novaTarefa.previousElementSibling;
    if (anterior) listaTarefas.insertBefore(novaTarefa, anterior);
  };

  const botaoDescer = document.createElement("button");
  botaoDescer.textContent = "↓";
  botaoDescer.className = "botao-descer";
  botaoDescer.onclick = () => {
    const proximo = novaTarefa.nextElementSibling;
    if (proximo) listaTarefas.insertBefore(proximo, novaTarefa);
  };

  // adiciona todos os botões
  novaTarefa.append(botaoImagem, botaoEditar, botaoExcluir, botaoSubir, botaoDescer, inputImg);
  listaTarefas.appendChild(novaTarefa);

  inputTarefa.value = "";
  inputArquivo.value = "";
}
