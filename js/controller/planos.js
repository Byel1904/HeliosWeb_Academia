/* =========================
   MODAL DE CADASTRO
========================= */
const registerModal = document.getElementById('registerModal');
const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('registerError');

function openRegister() {
  registerModal.classList.add('active');
  document.getElementById('regNome').focus();
}

function closeRegister() {
  registerModal.classList.remove('active');
  registerForm.reset();
  registerError.textContent = '';
}

document.getElementById('openRegister').addEventListener('click', (e) => {
  e.preventDefault();
  openRegister();
});

document.getElementById('closeRegister').addEventListener('click', closeRegister);

registerModal.addEventListener('click', (e) => {
  if (e.target === registerModal) closeRegister();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeRegister();
});

document.getElementById('regNome').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s'.-]/g, '');
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('regNome').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const senha = document.getElementById('regSenha').value;
  const senha2 = document.getElementById('regSenha2').value;

  if (!nome || !email || !senha || !senha2) {
    registerError.textContent = 'Preencha todos os campos.';
    return;
  }
  if (nome.split(/\s+/).filter(Boolean).length < 2) {
    registerError.textContent = 'Digite seu nome e sobrenome.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    registerError.textContent = 'Digite um e-mail válido.';
    return;
  }
  if (senha.length < 6) {
    registerError.textContent = 'A senha precisa ter ao menos 6 caracteres.';
    return;
  }
  if (senha !== senha2) {
    registerError.textContent = 'As senhas não coincidem.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('helios_users') || '[]');
  if (users.some((u) => u.email === email)) {
    registerError.textContent = 'Este e-mail já está cadastrado.';
    return;
  }

  users.push({ nome, email, senha });
  localStorage.setItem('helios_users', JSON.stringify(users));
  localStorage.setItem('helios_session', email);

  window.location.href = 'home.html';
});

/* =========================
   MOSTRAR / OCULTAR CARTÃO
========================= */
document.querySelectorAll('.toggle-card-eye').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const input = btn.parentElement.querySelector('input');
    const icon = btn.querySelector('i');
    const isHidden = input.type === 'password';

    input.type = isHidden ? 'text' : 'password';
    icon.classList.toggle('fa-eye-slash', !isHidden);
    icon.classList.toggle('fa-eye', isHidden);
  });
});

/* =========================
   UTILITÁRIOS E MÁSCARAS
========================= */
const checkoutForm = document.getElementById('checkoutForm');
const onlyDigits = (v) => v.replace(/\D/g, '');
const normalizarTexto = (v) =>
  v
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const ESTADOS_BR = new Map([
  ['ac', 'AC'], ['acre', 'AC'],
  ['al', 'AL'], ['alagoas', 'AL'],
  ['ap', 'AP'], ['amapa', 'AP'],
  ['am', 'AM'], ['amazonas', 'AM'],
  ['ba', 'BA'], ['bahia', 'BA'],
  ['ce', 'CE'], ['ceara', 'CE'],
  ['df', 'DF'], ['distrito federal', 'DF'],
  ['es', 'ES'], ['espirito santo', 'ES'],
  ['go', 'GO'], ['goias', 'GO'],
  ['ma', 'MA'], ['maranhao', 'MA'],
  ['mt', 'MT'], ['mato grosso', 'MT'],
  ['ms', 'MS'], ['mato grosso do sul', 'MS'],
  ['mg', 'MG'], ['minas gerais', 'MG'],
  ['pa', 'PA'], ['para', 'PA'],
  ['pb', 'PB'], ['paraiba', 'PB'],
  ['pr', 'PR'], ['parana', 'PR'],
  ['pe', 'PE'], ['pernambuco', 'PE'],
  ['pi', 'PI'], ['piaui', 'PI'],
  ['rj', 'RJ'], ['rio de janeiro', 'RJ'],
  ['rn', 'RN'], ['rio grande do norte', 'RN'],
  ['rs', 'RS'], ['rio grande do sul', 'RS'],
  ['ro', 'RO'], ['rondonia', 'RO'],
  ['rr', 'RR'], ['roraima', 'RR'],
  ['sc', 'SC'], ['santa catarina', 'SC'],
  ['sp', 'SP'], ['sao paulo', 'SP'],
  ['se', 'SE'], ['sergipe', 'SE'],
  ['to', 'TO'], ['tocantins', 'TO'],
]);

function setErro(el, mensagem) {
  el.style.borderColor = '#dc2626';
  el.setCustomValidity(mensagem);
  el.reportValidity();
  el.focus();
  return false;
}

function limparErro(el) {
  el.style.borderColor = '';
  el.setCustomValidity('');
}

document.querySelectorAll('#checkoutForm input, #checkoutForm select').forEach((el) => {
  el.addEventListener('input', () => limparErro(el));
  el.addEventListener('change', () => limparErro(el));
});

// Máscara CEP: 00000-000
document.getElementById('cep').addEventListener('input', (e) => {
  const d = onlyDigits(e.target.value).slice(0, 8);
  e.target.value = d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
});

// Bloqueia números em Estado e Cidade
document.getElementById('estado').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, '');
});

document.getElementById('cidade').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s'.-]/g, '');
});

// Máscaras dos campos de cartão (crédito e débito)
['credito', 'debito'].forEach((tipo) => {
  // Apenas letras nos nomes
  [`nome-cartao-${tipo}`, `titular-${tipo}`].forEach((id) => {
    document.getElementById(id).addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s'.-]/g, '');
    });
  });

  // Número do cartão: blocos de 4 dígitos
  document.getElementById(`numero-cartao-${tipo}`).addEventListener('input', (e) => {
    const d = onlyDigits(e.target.value).slice(0, 19);
    e.target.value = d.replace(/(\d{4})(?=\d)/g, '$1 ');
  });

  // Validade: MM / AA
  document.getElementById(`validade-${tipo}`).addEventListener('input', (e) => {
    const d = onlyDigits(e.target.value).slice(0, 4);
    e.target.value = d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  });

  // CVV: até 4 dígitos
  document.getElementById(`cvv-${tipo}`).addEventListener('input', (e) => {
    e.target.value = onlyDigits(e.target.value).slice(0, 4);
  });

  // Documento: máscara dinâmica CPF / CNPJ
  const docInput = document.getElementById(`doc-titular-${tipo}`);
  const tipoDocSelect = document.getElementById(`tipo-doc-${tipo}`);

  function aplicarMascaraDoc() {
    const isCpf = tipoDocSelect.value === 'cpf';
    const d = onlyDigits(docInput.value).slice(0, isCpf ? 11 : 14);

    if (isCpf) {
      docInput.placeholder = '000.000.000-00';
      docInput.value = d
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    } else {
      docInput.placeholder = '00.000.000/0000-00';
      docInput.value = d
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    }
  }

  docInput.addEventListener('input', aplicarMascaraDoc);
  tipoDocSelect.addEventListener('change', () => {
    docInput.value = '';
    limparErro(docInput);
    aplicarMascaraDoc();
  });
});

/* =========================
   FUNÇÕES DE VALIDAÇÃO
========================= */
function validarCep() {
  const el = document.getElementById('cep');
  const d = onlyDigits(el.value);
  if (!d) return setErro(el, 'Digite seu CEP.');
  if (d.length !== 8 || /^(\d)\1{7}$/.test(d)) {
    return setErro(el, 'Digite um CEP válido com 8 números.');
  }
  limparErro(el);
  return true;
}

function validarEstado() {
  const el = document.getElementById('estado');
  const chave = normalizarTexto(el.value);
  if (!chave) return setErro(el, 'Informe seu estado.');
  if (!ESTADOS_BR.has(chave)) {
    return setErro(el, 'Informe um estado brasileiro válido (ex: SP ou São Paulo).');
  }
  el.value = ESTADOS_BR.get(chave);
  limparErro(el);
  return true;
}

function validarCidade() {
  const el = document.getElementById('cidade');
  const v = el.value.trim();
  if (!v) return setErro(el, 'Informe sua cidade.');
  if (v.length < 2 || !/^[A-Za-zÀ-ÿ\s'.-]+$/.test(v)) {
    return setErro(el, 'Informe um nome de cidade válido (apenas letras).');
  }
  limparErro(el);
  return true;
}

function validarBairro() {
  const el = document.getElementById('bairro');
  const v = el.value.trim();
  if (!v) return setErro(el, 'Informe seu bairro.');
  if (v.length < 2 || !/[A-Za-zÀ-ÿ]/.test(v)) {
    return setErro(el, 'Informe um bairro válido.');
  }
  limparErro(el);
  return true;
}

function validarRua() {
  const el = document.getElementById('rua');
  const v = el.value.trim();
  if (!v) return setErro(el, 'Informe sua rua.');
  if (v.length < 3 || !/[A-Za-zÀ-ÿ]/.test(v)) {
    return setErro(el, 'Informe um endereço válido.');
  }
  limparErro(el);
  return true;
}

function validarNumeroEndereco() {
  const el = document.getElementById('numero');
  const v = el.value.trim();
  if (!v) return setErro(el, 'Informe o número do endereço.');
  if (!/^(?:[0-9]+[A-Za-z0-9\-\/]*|s\/n)$/i.test(v)) {
    return setErro(el, 'Informe um número válido (ex: 123 ou S/N).');
  }
  limparErro(el);
  return true;
}

function validarNomePessoa(id, msgVazio, msgInvalido) {
  const el = document.getElementById(id);
  const v = el.value.trim();
  const palavras = v.split(/\s+/).filter(Boolean);
  if (!v) return setErro(el, msgVazio);
  if (palavras.length < 2 || !/^[A-Za-zÀ-ÿ\s'.-]+$/.test(v)) {
    return setErro(el, msgInvalido);
  }
  limparErro(el);
  return true;
}

function passaLuhn(num) {
  let soma = 0;
  let alternar = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let n = parseInt(num[i], 10);
    if (alternar) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    soma += n;
    alternar = !alternar;
  }
  return soma % 10 === 0;
}

function validarNumeroCartao(id) {
  const el = document.getElementById(id);
  const d = onlyDigits(el.value);
  if (!d) return setErro(el, 'Informe o número do cartão.');
  if (d.length < 13 || d.length > 19 || /^(\d)\1+$/.test(d) || !passaLuhn(d)) {
    return setErro(el, 'Número do cartão inválido.');
  }
  limparErro(el);
  return true;
}

function validarValidade(id) {
  const el = document.getElementById(id);
  const m = el.value.trim().match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m) return setErro(el, 'Informe a validade no formato MM / AA.');

  const mes = parseInt(m[1], 10);
  const ano = 2000 + parseInt(m[2], 10);
  if (mes < 1 || mes > 12) return setErro(el, 'Mês inválido (01 a 12).');

  const hoje = new Date();
  if (ano < hoje.getFullYear() || (ano === hoje.getFullYear() && mes < hoje.getMonth() + 1)) {
    return setErro(el, 'Este cartão está vencido.');
  }
  limparErro(el);
  return true;
}

function validarCvv(idCvv, idCartao) {
  const el = document.getElementById(idCvv);
  const d = onlyDigits(el.value);
  const cartao = onlyDigits(document.getElementById(idCartao).value);
  const isAmex = /^3[47]/.test(cartao);
  const esperado = isAmex ? 4 : 3;

  if (!d) return setErro(el, 'Informe o CVV.');
  if (d.length !== esperado) {
    return setErro(el, isAmex ? 'CVV Amex deve ter 4 dígitos.' : 'O CVV deve ter 3 dígitos.');
  }
  limparErro(el);
  return true;
}

function isCpfValido(cpf) {
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf[i], 10) * (10 - i);
  let d1 = (soma * 10) % 11;
  if (d1 === 10) d1 = 0;
  if (d1 !== parseInt(cpf[9], 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf[i], 10) * (11 - i);
  let d2 = (soma * 10) % 11;
  if (d2 === 10) d2 = 0;
  return d2 === parseInt(cpf[10], 10);
}

function isCnpjValido(cnpj) {
  if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;
  const p1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const p2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  let soma = 0;
  for (let i = 0; i < 12; i++) soma += parseInt(cnpj[i], 10) * p1[i];
  let d1 = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (d1 !== parseInt(cnpj[12], 10)) return false;

  soma = 0;
  for (let i = 0; i < 13; i++) soma += parseInt(cnpj[i], 10) * p2[i];
  let d2 = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  return d2 === parseInt(cnpj[13], 10);
}

function validarDocumento(idDoc, idTipo) {
  const el = document.getElementById(idDoc);
  const tipo = document.getElementById(idTipo).value;
  const d = onlyDigits(el.value);

  if (!d) return setErro(el, 'Informe o documento do titular.');
  if (tipo === 'cpf' && !isCpfValido(d)) return setErro(el, 'CPF inválido.');
  if (tipo === 'cnpj' && !isCnpjValido(d)) return setErro(el, 'CNPJ inválido.');

  limparErro(el);
  return true;
}

function validarCartaoCompleto(prefixo, exigirBanco) {
  if (
    !validarNomePessoa(
      `nome-cartao-${prefixo}`,
      'Informe o nome impresso no cartão.',
      'Informe nome e sobrenome como no cartão.'
    )
  )
    return false;

  if (exigirBanco) {
    const banco = document.getElementById(`banco-${prefixo}`);
    if (!banco.value) return setErro(banco, 'Selecione seu banco.');
    limparErro(banco);
  }

  if (!validarNumeroCartao(`numero-cartao-${prefixo}`)) return false;
  if (!validarValidade(`validade-${prefixo}`)) return false;
  if (!validarCvv(`cvv-${prefixo}`, `numero-cartao-${prefixo}`)) return false;

  if (
    !validarNomePessoa(
      `titular-${prefixo}`,
      'Informe o nome do titular.',
      'Informe o nome completo do titular.'
    )
  )
    return false;

  if (!validarDocumento(`doc-titular-${prefixo}`, `tipo-doc-${prefixo}`)) return false;
  return true;
}

function validarCheckout(e) {
  if (e) e.preventDefault();

  if (!validarCep()) return;
  if (!validarEstado()) return;
  if (!validarCidade()) return;
  if (!validarBairro()) return;
  if (!validarRua()) return;
  if (!validarNumeroEndereco()) return;

  const pagamento = document.querySelector('input[name="payment"]:checked');
  if (!pagamento) {
    const primeiroRadio = document.querySelector('input[name="payment"]');
    return setErro(primeiroRadio, 'Selecione uma forma de pagamento.');
  }

  if (pagamento.value === 'credito' && !validarCartaoCompleto('credito', false)) return;
  if (pagamento.value === 'debito' && !validarCartaoCompleto('debito', true)) return;

  alert('Dados validados com sucesso!');
}

checkoutForm.addEventListener('submit', validarCheckout);