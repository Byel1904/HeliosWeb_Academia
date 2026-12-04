const USUARIO_ADM = 'adm123@gmail.com';
const SENHA_ADM = '123456';
const PAGINA_ADM = 'adm.html';

const USUARIO_ALUNO = 'byel123@gmail.com';
const SENHA_ALUNO = '123456';
const PAGINA_ALUNO = 'home.html';

const PAGINA_POS_CADASTRO = 'planos.html';
const CHAVE_USUARIOS = 'masterUsuarios';

/* ---------- ABAS ---------- */
document.addEventListener('click', function (e) {
  const tab = e.target.closest('.auth-tabs .tab');
  if (!tab) return;

  document
    .querySelectorAll('.auth-tabs .tab, .auth-panel')
    .forEach((el) => el.classList.remove('active'));

  tab.classList.add('active');
  const painel = document.querySelector(
    `.auth-panel[data-panel="${tab.dataset.tab}"]`
  );
  if (painel) painel.classList.add('active');
});

/* ---------- MOSTRAR SENHA (cadastro) ---------- */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.toggle-pass');
  if (!btn) return;
  const input = document.getElementById(btn.dataset.target);
  const icon = btn.querySelector('i');
  const mostrar = input.type === 'password';
  input.type = mostrar ? 'text' : 'password';
  icon.className = mostrar ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
});

/* ---------- FORÇA DA SENHA ---------- */
const strengthBar = document.getElementById('strengthBar');
const regSenhaInput = document.getElementById('regSenha');

if (strengthBar && regSenhaInput) {
  regSenhaInput.addEventListener('input', (e) => {
    const v = e.target.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    strengthBar.style.width = score * 25 + '%';
    strengthBar.style.background = [
      '#ff6b6b',
      '#ff6b6b',
      '#ffb347',
      '#7bd88f',
      '#2ecc71',
    ][score];
  });
}

/* ---------- UTILIDADES ---------- */
async function hashSenha(senha) {
  const dados = new TextEncoder().encode(senha);
  const buffer = await crypto.subtle.digest('SHA-256', dados);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getUsuarios() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_USUARIOS)) || [];
  } catch {
    return [];
  }
}

function salvarUsuarios(lista) {
  localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(lista));
}

function mostrar(el, texto) {
  if (!el) return;
  el.textContent = texto;
  el.style.display = 'block';
}

function esconder(el) {
  if (el) el.style.display = 'none';
}

/* ---------- LOGIN ---------- */
const form = document.getElementById('loginForm');
const inputUsuario = document.getElementById('loginEmail');
const inputSenha = document.getElementById('loginPassword');
const msgErro = document.getElementById('msgErro');

if (form && inputUsuario && inputSenha) {
  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const usuario = inputUsuario.value.trim().toLowerCase();
    const senha = inputSenha.value;

    if (usuario === USUARIO_ADM && senha === SENHA_ADM) {
      sessionStorage.setItem('admLogado', 'true');
      window.location.href = PAGINA_ADM;
      return;
    }

    if (usuario === USUARIO_ALUNO && senha === SENHA_ALUNO) {
      sessionStorage.setItem('alunoLogado', 'true');
      sessionStorage.setItem('nomeAluno', 'Gabriel Silva');
      sessionStorage.setItem('planoAluno', 'Black');
      window.location.href = PAGINA_ALUNO;
      return;
    }

    const hash = await hashSenha(senha);
    const encontrado = getUsuarios().find(
      (u) => u.email === usuario && u.senhaHash === hash
    );

    if (encontrado) {
      sessionStorage.setItem('alunoLogado', 'true');
      sessionStorage.setItem('nomeAluno', encontrado.nome);
      sessionStorage.setItem('planoAluno', encontrado.plano || 'Sem plano');
      window.location.href = encontrado.plano
        ? PAGINA_ALUNO
        : PAGINA_POS_CADASTRO;
      return;
    }

    mostrar(msgErro, 'Usuário ou senha incorretos.');
  });
}

/* ---------- CADASTRO ---------- */
const formCadastro = document.getElementById('registerForm');
const msgRegErro = document.getElementById('msgRegErro');

if (formCadastro) {
  formCadastro.addEventListener('submit', async function (event) {
    event.preventDefault();
    esconder(msgRegErro);

    const nome = document.getElementById('regNome').value.trim();
    const email = document
      .getElementById('regEmail')
      .value.trim()
      .toLowerCase();
    const senha = document.getElementById('regSenha').value;
    const confirma = document.getElementById('regConfirma').value;

    if (nome.length < 3)
      return mostrar(msgRegErro, 'Informe seu nome completo.');
    if (senha.length < 8)
      return mostrar(msgRegErro, 'A senha precisa ter no mínimo 8 caracteres.');
    if (senha !== confirma)
      return mostrar(msgRegErro, 'As senhas não coincidem.');

    const usuarios = getUsuarios();
    const jaExiste =
      email === USUARIO_ADM ||
      email === USUARIO_ALUNO ||
      usuarios.some((u) => u.email === email);

    if (jaExiste) return mostrar(msgRegErro, 'Este e-mail já está cadastrado.');

    usuarios.push({
      nome,
      email,
      senhaHash: await hashSenha(senha),
      plano: null,
    });
    salvarUsuarios(usuarios);

    sessionStorage.setItem('alunoLogado', 'true');
    sessionStorage.setItem('nomeAluno', nome);
    sessionStorage.setItem('planoAluno', 'Sem plano');
    window.location.href = PAGINA_POS_CADASTRO;
  });
}
