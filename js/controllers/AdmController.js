import { AuthModel } from '../models/AuthModel.js';
import { AdmModel } from '../models/AdmModel.js';
import { AdmView } from '../views/AdmView.js';

class AdmController {
  constructor() {
    this.authModel = new AuthModel();
    this.admModel = new AdmModel();
    this.view = new AdmView();
    this.init();
  }

  init() {
    if (!this.authModel.verificarAdmLogado()) {
      window.location.href = 'index.html';
      return;
    }

    const cardInicial = document.querySelector('.plano-card.selecionado');
    if (cardInicial) this.view.selecionarPlano(cardInicial);

    this.carregarDadosSalvos();
    this.registrarEventos();
  }

  carregarDadosSalvos() {
    const alunosSalvos = this.admModel.obterAlunos();
    alunosSalvos.forEach((aluno) => this.view.adicionarAlunoNaTabela(aluno));
  }

  registrarEventos() {
    // 1. Navegação lateral
    this.view.botoesNav.forEach((botao) => {
      botao.addEventListener('click', () => {
        this.view.alternarTela(botao.dataset.tela);
      });
    });

    // 2. Seleção de plano e cadastro de aluno
    this.view.cardsPlano.forEach((card) => {
      card.addEventListener('click', () => this.view.selecionarPlano(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.view.selecionarPlano(card);
        }
      });
    });

    this.view.formCadastroAluno?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('aluno-nome').value.trim();
      const plano = this.view.inputPlano.value || 'Plano Black';

      if (!nome) return;

      const novoAluno = this.admModel.adicionarAluno({ nome, plano });
      this.view.adicionarAlunoNaTabela(novoAluno);
      this.view.formCadastroAluno.reset();
      this.view.mostrarToast(`Aluno ${nome} cadastrado com sucesso!`);
      this.view.alternarTela('matriculas');
    });

    // 3. Tela de Matrículas (Busca + Dropdowns)
    this.view.btnNovaMatricula?.addEventListener('click', () => {
      this.view.alternarTela('alunos');
    });

    this.view.inputBuscaMatricula?.addEventListener('input', () => {
      this.view.aplicarFiltrosMatriculas();
    });

    [this.view.filtroStatusMatricula, this.view.filtroPlanoMatricula].forEach(
      (select) => {
        select?.addEventListener('change', () => {
          this.view.aplicarFiltrosMatriculas();
        });
      }
    );

    // 4. Tela de Funcionários (Busca + Dropdowns)
    this.view.inputBuscaFuncionarios?.addEventListener('input', () => {
      this.view.aplicarFiltrosFuncionarios();
    });

    [
      this.view.filtroCargo,
      this.view.filtroTurno,
      this.view.filtroStatusFunc,
    ].forEach((select) => {
      select?.addEventListener('change', () => {
        this.view.aplicarFiltrosFuncionarios();
      });
    });

    // 5. Tela de Configurações (Abas e salvar)
    this.view.abasConfig.forEach((aba) => {
      aba.addEventListener('click', () => {
        this.view.alternarAbaConfiguracao(aba);
      });
    });

    this.view.formConfig?.addEventListener('submit', (e) => {
      e.preventDefault();
      const dados = {};
      this.view.formConfig.querySelectorAll('input').forEach((inp) => {
        if (inp.id) dados[inp.id] = inp.value;
      });
      this.admModel.salvarConfiguracoes(dados);
      this.view.mostrarToast('Alterações salvas com sucesso!');
    });
  }
}

new AdmController();
