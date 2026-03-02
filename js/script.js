document.addEventListener("DOMContentLoaded", () => {
  const btnAdicionarUsuario = document.getElementById("btnAdicionarUsuario");
  const tabela = document.querySelector("table tbody");

  const modalelement = document.getElementById("usuarioModal");
  const modalUsuario = bootstrap.Modal.getOrCreateInstance(modalelement);
  const modalTitulo = document.getElementById("modalTitulo");
  const usuarioForm = document.getElementById("usuarioForm");

  const modalindex = document.getElementById("modalindex");
  const inputNome = document.getElementById("inputNome");
  const inputEmail = document.getElementById("inputEmail");
  const inputTelefone = document.getElementById("inputTelefone");

  // abrir modal para adicionar usuário
  btnAdicionarUsuario.addEventListener("click", (e) => {
    e.preventDefault();
    modalTitulo.textContent = "Adicionar Usuário";
    usuarioForm.reset();
    modalindex.value = "";
    modalUsuario.show();
  });

  // salvar (adicionar ou editar)
  usuarioForm.addEventListener("submit", (e) => { // FIX: submit minúsculo
    e.preventDefault();

    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();
    const telefone = inputTelefone.value.trim(); // FIX: .value

    const index = modalindex.value; // FIX: pega do hidden

    if (index === "") {
      adicionarUsuario(nome, email, telefone);
    } else {
      atualizarUsuario(Number(index), nome, email, telefone);
    }

    modalUsuario.hide();
  });

  // adicionar nova linha na tabela
  function adicionarUsuario(nome, email, telefone) {
    const novaLinha = tabela.insertRow();
    const novoId = tabela.rows.length; // FIX: id simples

    novaLinha.innerHTML = `
      <th scope="row">${novoId}</th>
      <td>${nome}</td>
      <td>${email}</td>
      <td>${telefone}</td>
      <td>
        <a href="#" class="btn btn-sm btn-primary btn-editar">Editar</a>
        <a href="#" class="btn btn-sm btn-danger btn-excluir">Excluir</a>
      </td>
    `;
  }

  // atualizar linha
  function atualizarUsuario(index, nome, email, telefone) {
    const linha = tabela.rows[index];
    if (!linha) return;

    linha.cells[1].textContent = nome;
    linha.cells[2].textContent = email;
    linha.cells[3].textContent = telefone; // FIX: textContent
  }

  // FIX: clique para editar/excluir (tem que estar dentro de um listener)
  tabela.addEventListener("click", (e) => {
    e.preventDefault();

    const linha = e.target.closest("tr"); // FIX: closest
    if (!linha) return;

    const index = Array.from(tabela.rows).indexOf(linha);

    // editar
    if (e.target.classList.contains("btn-editar")) { // FIX: contains
      modalTitulo.textContent = "Editar usuário";

      modalindex.value = index;
      inputNome.value = linha.cells[1].textContent;
      inputEmail.value = linha.cells[2].textContent;
      inputTelefone.value = linha.cells[3].textContent;

      modalUsuario.show();
    }

    // excluir
    if (e.target.classList.contains("btn-excluir")) { // FIX: contains
      const confirmar = confirm("Tem certeza que deseja excluir este usuário?");
      if (confirmar) {
        linha.remove();
        atualizarIds();
      }
    }
  });

  // atualizar IDs
  function atualizarIds() {
    Array.from(tabela.rows).forEach((linha, i) => {
      linha.cells[0].textContent = i + 1;
    });
  }
});