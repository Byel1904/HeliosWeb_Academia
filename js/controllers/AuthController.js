import { AuthModel } from '../models/AuthModel.js';
import { AuthView } from '../views/AuthView.js';
import { ModalView } from '../views/ModalView.js';

class AuthController {
  constructor() {
    this.model = new AuthModel();
    this.view = new AuthView();
    this.loginModal = new ModalView('loginModal');
    this.init();
  }

  init() {
    const openLogin = document.getElementById('openLogin');
    const closeLogin = document.getElementById('closeLogin');
    const togglePassword = document.getElementById('togglePassword');

    openLogin?.addEventListener('click', () => this.loginModal.abrir());
    closeLogin?.addEventListener('click', () => this.loginModal.fechar());

    this.loginModal.modal?.addEventListener('click', (e) => {
      if (e.target === this.loginModal.modal) this.loginModal.fechar();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.loginModal.fechar();
    });

    // Alternar abas (Entrar / Criar conta)
    const tabs = document.querySelectorAll('.auth-tabs .tab');
    const panels = document.querySelectorAll('.auth-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const alvo = tab.dataset.tab;
        tabs.forEach((t) => t.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        tab.classList.add('active');
        document
          .querySelector(`.auth-panel[data-panel="${alvo}"]`)
          ?.classList.add('active');
      });
    });

    // Olhinho da senha no login
    togglePassword?.addEventListener('click', () => {
      ModalView.alternarVisibilidadeSenha(
        this.view.inputSenha,
        togglePassword,
        true
      );
    });

    // Olhinho das senhas no cadastro
    document.querySelectorAll('.toggle-pass').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inputAlvo = document.getElementById(btn.dataset.target);
        ModalView.alternarVisibilidadeSenha(inputAlvo, btn, true);
      });
    });

    // Submit do Login
    this.view.loginForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const { usuario, senha } = this.view.obterDadosLogin();
      const resultado = this.model.autenticar(usuario, senha);

      if (resultado.sucesso) {
        window.location.href = resultado.destino;
      } else {
        this.view.mostrarErroLogin(resultado.mensagem);
      }
    });

    // Submit do Cadastro
    this.view.registerForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const dados = this.view.obterDadosCadastro();
      const resultado = this.model.cadastrar(dados);

      if (resultado.sucesso) {
        window.location.href = resultado.destino;
      } else {
        this.view.mostrarErroCadastro(resultado.mensagem);
      }
    });
  }
}

new AuthController();
