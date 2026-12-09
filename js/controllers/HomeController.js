import { AuthModel } from '../models/AuthModel.js';

class HomeController {
  constructor() {
    this.authModel = new AuthModel();
    this.init();
  }

  init() {
    // Protege a página: se não estiver logado, volta para o login
    if (!this.authModel.verificarAlunoLogado()) {
      window.location.href = 'index.html';
      return;
    }

    this.registrarEventos();
  }

  registrarEventos() {
    // Aqui você vai conectar os cliques das abas (SEG a SEX),
    // o botão "+ Adicionar Exercício" e o "Day Shake"
  }
}

new HomeController();
