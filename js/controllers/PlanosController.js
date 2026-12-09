import { UserModel } from '../models/UserModel.js';
import { AuthView } from '../views/AuthView.js';
import { ModalView } from '../views/ModalView.js';

class PlanosController {
  constructor() {
    this.userModel = new UserModel();
    this.view = new AuthView();
    this.registerModal = new ModalView('registerModal', 'regNome');
    this.init();
  }

  init() {
    const openBtn = document.getElementById('openRegister');
    const closeBtn = document.getElementById('closeRegister');

    openBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this.registerModal.abrir();
    });

    closeBtn?.addEventListener('click', () => {
      this.registerModal.fechar(
        this.view.registerForm,
        this.view.registerError
      );
    });

    this.registerModal.modal?.addEventListener('click', (e) => {
      if (e.target === this.registerModal.modal) {
        this.registerModal.fechar(
          this.view.registerForm,
          this.view.registerError
        );
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.registerModal.fechar(
          this.view.registerForm,
          this.view.registerError
        );
      }
    });

    this.view.registerForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const dados = this.view.obterDadosCadastro();
      const resultado = this.userModel.cadastrar(dados);

      if (resultado.sucesso) {
        window.location.href = resultado.destino;
      } else {
        this.view.mostrarErroCadastro(resultado.erro);
      }
    });

    document.querySelectorAll('.toggle-card-eye').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const input = btn.parentElement.querySelector('input');
        const icon = btn.querySelector('i');
        ModalView.alternarVisibilidadeSenha(input, icon, false);
      });
    });
  }
}

new PlanosController();
