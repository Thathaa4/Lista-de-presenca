let listaDeNomes = [];

    const nomeInput = document.getElementById('nome');
    const msg = document.getElementById('msg');
    const addBtn = document.getElementById('adicionar');
    const listaEl = document.getElementById('lista');

function atualizarEstado(){
    if(listaDeNomes.length >= 5){
    addBtn.disabled = true;
    msg.textContent = 'Limite de alunos atingido.';
  } 
  else {
    addBtn.disabled = false;
  }

}

    function adicionarAluno(){
        const nome = nomeInput.value.trim();
    if(!nome){
    msg.textContent = 'Digite um nome válido.';
    return;
  }

    if(listaDeNomes.length >= 5){ atualizarEstado(); return; }
  listaDeNomes.push(nome);
  nomeInput.value = '';
  msg.textContent = `Adicionado! (${listaDeNomes.length}/5)`;

  atualizarEstado();
  nomeInput.focus();
}

    function gerarLista(){
  listaEl.innerHTML = '';
    if(listaDeNomes.length === 0){
    msg.textContent = 'Nenhum aluno para gerar.';
    return;
  }

    for(let i = 0; i < listaDeNomes.length; i++){
    const li = document.createElement('li');
    li.innerHTML = `<span>${i+1}. ${listaDeNomes[i]}</span><span class="presenca">[___]</span>`;
    listaEl.appendChild(li);
  }

  msg.textContent = `Lista gerada (${listaDeNomes.length})`;
}
