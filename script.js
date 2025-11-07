/* ==============================
   CARRINHO
============================== */
function adicionarCarrinho(nome, preco) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  // verifica se produto já existe
  const produtoExistente = carrinho.find(item => item.nome === nome);

  if (produtoExistente) {
    produtoExistente.quantidade += 1;
  } else {
    carrinho.push({ nome, preco, quantidade: 1 });
  }

  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert("Produto adicionado ao carrinho!");
}

function carregarCarrinho() {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let lista = document.getElementById("listaCarrinho");
  let totalElemento = document.getElementById("total");
  let total = 0;

  lista.innerHTML = `
    <table class="tabela-carrinho">
      <thead>
        <tr>
          <th>Produto</th>
          <th>Preço</th>
          <th>Quantidade</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody>
  `;

  carrinho.forEach((item, index) => {
    total += item.preco * item.quantidade;

    lista.innerHTML += `
      <tr>
        <td>${item.nome}</td>
        <td>R$ ${item.preco.toFixed(2)}</td>
        <td>${item.quantidade}</td>
        <td><button class="btn-excluir" onclick="removerItem(${index})">Excluir</button></td>
      </tr>
    `;
  });

  lista.innerHTML += `
      </tbody>
    </table>
  `;

  totalElemento.innerText = "Total: R$ " + total.toFixed(2);
}

function removerItem(index) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  carregarCarrinho();
}

if (window.location.pathname.includes("carrinho.html")) {
  carregarCarrinho();
}


/* ==============================
   CADASTRO
============================== */
if (window.location.pathname.includes("cadastro.html")) {
  document.getElementById("cadastroForm").addEventListener("submit", function(e){
    e.preventDefault();

    const nome = document.getElementById("cadNome").value;
    const tel = document.getElementById("cadTel").value;
    const email = document.getElementById("cadEmail").value;
    const senha = document.getElementById("cadSenha").value;
    const foto = document.getElementById("cadFoto").files[0];

    if(!foto){ return alert("Escolha uma foto."); }

    const leitor = new FileReader();
    leitor.onload = function(evt){
      const user = {
        nome, telefone: tel, email, senha,
        foto: evt.target.result,
        endereco: "", numero: "", complemento: "", cep: ""
      };

      localStorage.setItem("matiz_user", JSON.stringify(user));
      alert("Conta criada!");
      window.location.href = "login.html";
    };
    leitor.readAsDataURL(foto);
  });
}

/* ==============================
   LOGIN
============================== */
if (window.location.pathname.includes("login.html")) {
  document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginSenha").value;
    const user = JSON.parse(localStorage.getItem("matiz_user"));

    if(!user || email !== user.email || senha !== user.senha){
      alert("Email ou senha incorretos.");
      return;
    }

    window.location.href = "perfil.html";
  });
}

/* ==============================
   PERFIL
============================== */
if (window.location.pathname.includes("perfil.html")) {
  const user = JSON.parse(localStorage.getItem("matiz_user"));
  if (!user) window.location.href = "login.html";

  document.getElementById("perfilNome").innerText = user.nome;
  document.getElementById("perfilTelefone").value = user.telefone;
  document.getElementById("perfilEmail").value = user.email;
  document.getElementById("perfilFoto").src = user.foto;

  document.getElementById("perfilEndereco").value = user.endereco;
  document.getElementById("perfilNumero").value = user.numero;
  document.getElementById("perfilComplemento").value = user.complemento;
  document.getElementById("perfilCEP").value = user.cep;

  // Trocar foto
  document.getElementById("novaFoto").addEventListener("change", function(){
    const file = this.files[0];
    const reader = new FileReader();
    reader.onload = function(e){
      user.foto = e.target.result;
      document.getElementById("perfilFoto").src = user.foto;
      localStorage.setItem("matiz_user", JSON.stringify(user));
    };
    reader.readAsDataURL(file);
  });

  // Salvar dados
  document.getElementById("salvarPerfil").addEventListener("click", function(){
    user.telefone = document.getElementById("perfilTelefone").value;
    user.email = document.getElementById("perfilEmail").value;
    user.endereco = document.getElementById("perfilEndereco").value;
    user.numero = document.getElementById("perfilNumero").value;
    user.complemento = document.getElementById("perfilComplemento").value;
    user.cep = document.getElementById("perfilCEP").value;

    localStorage.setItem("matiz_user", JSON.stringify(user));
    alert("Alterações salvas!");
  });
}

/* ==============================
   LOGOUT
============================== */
function logout() {
  localStorage.removeItem("matiz_user");
  window.location.href = "login.html";
}
// Seleciona os elementos
const editarBtn = document.getElementById("editarPerfil");
const salvarBtn = document.getElementById("salvarPerfil");
const inputs = document.querySelectorAll(".perfil-info input");

// Quando clicar em "Editar Informações"
editarBtn.addEventListener("click", () => {
  inputs.forEach(input => input.removeAttribute("readonly"));
  salvarBtn.disabled = false;
  editarBtn.disabled = true;

  // Adiciona um destaque visual (opcional)
  inputs.forEach(input => input.style.backgroundColor = "#fff");
});

// Quando clicar em "Salvar Alterações"
salvarBtn.addEventListener("click", () => {
  inputs.forEach(input => input.setAttribute("readonly", true));
  salvarBtn.disabled = true;
  editarBtn.disabled = false;

  alert("Alterações salvas com sucesso!");
});
