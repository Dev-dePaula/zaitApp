
const STORAGE_KEY = "zaitpay_mvp_user";

const demoTransactions = [
  { title: "Pix recebido", desc: "Cliente Loja Esperança", value: "+ R$ 250,00", type: "plus" },
  { title: "Pagamento boleto", desc: "Fornecedor Alpha", value: "- R$ 89,90", type: "minus" },
  { title: "Link de cobrança", desc: "Pedido #1029", value: "+ R$ 480,00", type: "plus" },
];

let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
let currentPage = "home";

const app = document.getElementById("app");

function saveUser(user) {
  currentUser = user;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function maskCPF(value) {
  return value
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2300);
}

function renderSplash() {
  app.innerHTML = `
    <main class="splash-screen">
      <div class="splash-logo-wrap">
        <div class="splash-logo">
          <div class="logo-z">Z</div>
        </div>
        <h1 class="logo-title">Zait<span>Pay</span></h1>
      </div>
    </main>
  `;

  setTimeout(() => {
    renderLogin();
  }, 3100);
}

function logoBlock() {
  return `
    <div class="logo-box">
      <div class="logo-mark"><div class="logo-z">Z</div></div>
      <h1 class="logo-title">Zait<span>Pay</span></h1>
      <p class="subtitle">Sua conta digital simples, segura e acessível.</p>
    </div>
  `;
}

function renderWelcome() {
  renderLogin();
}

function renderLogin() {
  app.innerHTML = `
    <main class="screen center-screen">
      ${logoBlock()}
      <div class="card">
        <div class="input-group">
          <label>CPF</label>
          <input id="cpf" placeholder="000.000.000-00" oninput="this.value = maskCPF(this.value)" />
        </div>
        <div class="input-group">
          <label>Senha</label>
          <input id="password" type="password" placeholder="Digite sua senha" />
        </div>
        <button class="btn btn-primary" onclick="login()">Entrar</button>
        <button class="btn btn-secondary" onclick="renderRegister()">Criar conta</button>
      </div>
    </main>
  `;
}

function renderRegister() {
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Criar conta</h1>
      <div class="card">
        <div class="input-group">
          <label>Nome completo</label>
          <input id="name" placeholder="Seu nome" />
        </div>
        <div class="input-group">
          <label>CPF</label>
          <input id="cpf" placeholder="000.000.000-00" oninput="this.value = maskCPF(this.value)" />
        </div>
        <div class="input-group">
          <label>E-mail</label>
          <input id="email" type="email" placeholder="seuemail@email.com" />
        </div>
        <div class="input-group">
          <label>Telefone</label>
          <input id="phone" placeholder="(00) 00000-0000" />
        </div>
        <div class="input-group">
          <label>Senha</label>
          <input id="password" type="password" placeholder="Crie uma senha" />
        </div>
        <button class="btn btn-primary" onclick="register()">Criar conta</button>
        <button class="btn btn-secondary" onclick="renderLogin()">Voltar para login</button>
      </div>
    </main>
  `;
}

function login() {
  const cpf = document.getElementById("cpf").value;
  const password = document.getElementById("password").value;

  if (!cpf || !password) {
    toast("Informe CPF e senha.");
    return;
  }

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");

  if (!saved) {
    saveUser({
      name: "Cliente ZaitPay",
      cpf,
      email: "cliente@zaitpay.com.br",
      phone: "(17) 99999-0000",
      balance: "2.450,90",
      agency: "0001",
      account: "348920-7",
    });
  }

  renderDashboard();
}

function register() {
  const name = document.getElementById("name").value;
  const cpf = document.getElementById("cpf").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;

  if (!name || !cpf || !email || !phone || !password) {
    toast("Preencha todos os campos.");
    return;
  }

  saveUser({
    name,
    cpf,
    email,
    phone,
    balance: "0,00",
    agency: "0001",
    account: Math.floor(100000 + Math.random() * 899999) + "-0",
  });

  toast("Conta criada com sucesso.");
  renderDashboard();
}

function header(title = "Olá") {
  const firstName = currentUser?.name?.split(" ")[0] || "Cliente";
  return `
    <div class="topbar">
      <div>
        <small class="subtitle">${title}</small>
        <h2 style="margin:4px 0 0">${firstName}</h2>
      </div>
      <div class="avatar">${firstName[0] || "Z"}</div>
    </div>
  `;
}

function renderDashboard() {
  currentPage = "home";
  app.innerHTML = `
    <main class="screen">
      ${header("Bem-vindo")}
      <section class="balance-card">
        <div class="balance-label">Saldo disponível</div>
        <div class="balance-value">R$ ${currentUser?.balance || "0,00"}</div>
        <div class="account-info">Agência ${currentUser?.agency || "0001"} • Conta ${currentUser?.account || "000000-0"}</div>
      </section>

      <div class="quick-grid">
        <div class="quick-action" onclick="renderPix()"><span class="icon">◆</span><b>Pix</b></div>
        <div class="quick-action" onclick="renderBoletos()"><span class="icon">▤</span><b>Boletos</b></div>
        <div class="quick-action" onclick="renderLinks()"><span class="icon">🔗</span><b>Links</b></div>
        <div class="quick-action" onclick="renderStatement()"><span class="icon">↕</span><b>Extrato</b></div>
      </div>

      <h3 class="section-title">Últimas movimentações</h3>
      ${transactionList(demoTransactions)}
    </main>
    ${nav()}
  `;
}

function transactionList(items) {
  return `
    <div class="list">
      ${items.map(item => `
        <div class="item">
          <div>
            <b>${item.title}</b><br />
            <small>${item.desc}</small>
          </div>
          <div class="${item.type === "plus" ? "value-plus" : "value-minus"}">${item.value}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderStatement() {
  currentPage = "statement";
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Extrato</h1>
      <div class="notice">Resumo inicial das movimentações. Depois conectamos isso na API real do backend.</div>
      ${transactionList(demoTransactions.concat([
        { title: "Saque interno", desc: "Transferência TED", value: "- R$ 120,00", type: "minus" },
        { title: "Pix recebido", desc: "João Cliente", value: "+ R$ 75,00", type: "plus" },
      ]))}
    </main>
    ${nav()}
  `;
}

function renderPix() {
  currentPage = "pix";
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Pix</h1>
      <div class="card">
        <div class="input-group">
          <label>Tipo</label>
          <select id="pixType">
            <option>Criar cobrança Pix</option>
            <option>Enviar Pix</option>
          </select>
        </div>
        <div class="input-group">
          <label>Valor</label>
          <input id="pixValue" placeholder="R$ 0,00" />
        </div>
        <div class="input-group">
          <label>Descrição</label>
          <input id="pixDesc" placeholder="Ex: Pagamento de serviço" />
        </div>
        <button class="btn btn-primary" onclick="toast('Pix simulado com sucesso.')">Continuar</button>
      </div>
    </main>
    ${nav()}
  `;
}

function renderBoletos() {
  currentPage = "boletos";
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Boletos</h1>
      <div class="notice">Aqui o cliente poderá gerar ou consultar boletos.</div>
      <div class="card">
        <div class="input-group">
          <label>Nome do pagador</label>
          <input placeholder="Cliente ou empresa" />
        </div>
        <div class="input-group">
          <label>Valor</label>
          <input placeholder="R$ 0,00" />
        </div>
        <button class="btn btn-primary" onclick="toast('Boleto simulado gerado.')">Gerar boleto</button>
      </div>
    </main>
    ${nav()}
  `;
}

function renderLinks() {
  currentPage = "links";
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Links de pagamento</h1>
      <div class="card">
        <div class="input-group">
          <label>Título da cobrança</label>
          <input placeholder="Ex: Pedido 1029" />
        </div>
        <div class="input-group">
          <label>Valor</label>
          <input placeholder="R$ 0,00" />
        </div>
        <button class="btn btn-primary" onclick="toast('Link de cobrança criado.')">Criar link</button>
      </div>
      <h3 class="section-title">Links recentes</h3>
      <div class="item">
        <div>
          <b>Pedido #1029</b><br />
          <small>zaitpay.link/pedido1029</small>
        </div>
        <div class="value-plus">R$ 480,00</div>
      </div>
    </main>
    ${nav()}
  `;
}

function renderProfile() {
  currentPage = "profile";
  app.innerHTML = `
    <main class="screen">
      <h1 class="page-title">Perfil</h1>
      <div class="card">
        <div class="item"><div><small>Nome</small><br><b>${currentUser?.name || "-"}</b></div></div>
        <div class="item"><div><small>CPF</small><br><b>${currentUser?.cpf || "-"}</b></div></div>
        <div class="item"><div><small>E-mail</small><br><b>${currentUser?.email || "-"}</b></div></div>
        <div class="item"><div><small>Telefone</small><br><b>${currentUser?.phone || "-"}</b></div></div>
        <button class="btn btn-secondary" onclick="logout()">Sair da conta</button>
      </div>
    </main>
    ${nav()}
  `;
}

function logout() {
  currentUser = null;
  renderLogin();
}

function nav() {
  const item = (page, icon, label, fn) => `
    <div class="nav-item ${currentPage === page ? "active" : ""}" onclick="${fn}">
      <span>${icon}</span>${label}
    </div>
  `;
  return `
    <nav class="bottom-nav">
      ${item("home", "⌂", "Início", "renderDashboard()")}
      ${item("statement", "↕", "Extrato", "renderStatement()")}
      ${item("pix", "◆", "Pix", "renderPix()")}
      ${item("links", "🔗", "Links", "renderLinks()")}
      ${item("profile", "☻", "Perfil", "renderProfile()")}
    </nav>
  `;
}

renderSplash();
