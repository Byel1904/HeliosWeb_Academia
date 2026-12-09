import { AuthModel } from '../models/AuthModel.js';
import { AdmView } from '../views/AdmView.js';

class AdmController {
  constructor() {
    this.authModel = new AuthModel();
    this.view = new AdmView();
    this.init();
  }

  init() {
    // Proteção de rota (antigo protegerAdm.js)
    if (!this.authModel.verificarAdmLogado()) {
      window.location.href = 'index.html';
      return;
    }

    this.registrarEventos();
  }

  registrarEventos() {
    this.view.botoesNav.forEach((botao) => {
      botao.addEventListener('click', () => this.view.alternarTela(botao));
    });

    this.view.cardsPlano.forEach((card) => {
      card.addEventListener('click', () => this.view.selecionarPlano(card));
    });

    if (this.view.inputBuscaMatricula) {
      this.view.inputBuscaMatricula.addEventListener('input', (e) => {
        this.view.filtrarTabelaMatriculas(e.target.value);
      });
    }
  }
}

new AdmController();
