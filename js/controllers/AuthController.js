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
    // Eventos do Modal de Login (antigo script.js)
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

    togglePassword?.addEventListener('click', () => {
      ModalView.alternarVisibilidadeSenha(
        this.view.inputSenha,
        togglePassword,
        true
      );
    });

    // Evento de Submit do Login (antigo login.js)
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
  }
}

new AuthController();
