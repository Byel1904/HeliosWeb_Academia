export class AuthView {
  constructor() {
    this.loginForm = document.getElementById('loginForm');
    this.inputUsuario = document.getElementById('loginEmail');
    this.inputSenha = document.getElementById('loginPassword');
    this.msgErroLogin = document.getElementById('msgErro');

    this.registerForm = document.getElementById('registerForm');
    this.registerError = document.getElementById('msgRegErro');
  }

  obterDadosLogin() {
    return {
      usuario: this.inputUsuario?.value || '',
      senha: this.inputSenha?.value || '',
    };
  }

  mostrarErroLogin(mensagem) {
    if (this.msgErroLogin) {
      this.msgErroLogin.textContent = mensagem;
      this.msgErroLogin.style.display = 'block';
    }
  }

  obterDadosCadastro() {
    return {
      nome: document.getElementById('regNome')?.value || '',
      email: document.getElementById('regEmail')?.value || '',
      senha: document.getElementById('regSenha')?.value || '',
      senha2: document.getElementById('regConfirma')?.value || '',
    };
  }

  mostrarErroCadastro(mensagem) {
    if (this.registerError) {
      this.registerError.textContent = mensagem;
      this.registerError.style.display = 'block';
    }
  }
}
