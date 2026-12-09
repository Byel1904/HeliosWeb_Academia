export class AdmView {
  constructor() {
    // Navegação principal
    this.botoesNav = document.querySelectorAll('.nav-item');
    this.telas = document.querySelectorAll('.tela');

    // Tela Alunos
    this.formCadastroAluno = document.getElementById('form-cadastro-aluno');
    this.cardsPlano = document.querySelectorAll('.plano-card');
    this.inputPlano = document.getElementById('aluno-plano');

    // Tela Matrículas
    this.btnNovaMatricula = document.getElementById('btn-atalho-matricula');
    this.inputBuscaMatricula = document.getElementById('busca-aluno-matricula');
    this.filtroStatusMatricula = document.getElementById(
      'filtro-status-matricula'
    );
    this.filtroPlanoMatricula = document.getElementById(
      'filtro-plano-matricula'
    );
    this.tbodyMatriculas = document.getElementById('tbody-matriculas');
    this.tbodyPainelAlunos = document.querySelector(
      '#tabela-ultimos-alunos tbody'
    );

    // Tela Funcionários
    this.inputBuscaFuncionarios = document.getElementById('busca-funcionarios');
    this.filtroCargo = document.getElementById('filtro-cargo');
    this.filtroTurno = document.getElementById('filtro-turno');
    this.filtroStatusFunc = document.getElementById('filtro-status');
    this.tbodyFuncionarios = document.querySelector(
      '.tabela-funcionarios tbody'
    );

    // Tela Configurações
    this.abasConfig = document.querySelectorAll('.aba-configuracao');
    this.conteudosAbas = document.querySelectorAll('.aba-conteudo');
    this.formConfig = document.getElementById('form-configuracoes');

    // Notificação Toast
    this.toastEl = document.getElementById('toast');
  }

  alternarTela(idTela) {
    this.telas.forEach((tela) => tela.classList.remove('ativa'));
    this.botoesNav.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tela === idTela);
    });

    document.getElementById(idTela)?.classList.add('ativa');
  }

  selecionarPlano(cardClicado) {
    this.cardsPlano.forEach((c) => {
      c.classList.remove('selecionado');
      c.setAttribute('aria-pressed', 'false');
    });
    cardClicado.classList.add('selecionado');
    cardClicado.setAttribute('aria-pressed', 'true');

    if (this.inputPlano) {
      this.inputPlano.value = cardClicado.getAttribute('data-plano');
    }
  }

  aplicarFiltrosMatriculas() {
    const termo = (this.inputBuscaMatricula?.value || '').toLowerCase();
    const status = this.filtroStatusMatricula?.value || '';
    const plano = this.filtroPlanoMatricula?.value || '';

    this.tbodyMatriculas?.querySelectorAll('tr').forEach((linha) => {
      const nome = linha.cells[0].textContent.toLowerCase();
      const planoLinha = linha.cells[1].textContent.trim();
      const statusLinha = linha.cells[4].textContent.trim();

      const bateNome = nome.includes(termo);
      const bateStatus = !status || statusLinha === status;
      const batePlano = !plano || planoLinha === plano;

      linha.style.display = bateNome && bateStatus && batePlano ? '' : 'none';
    });
  }

  aplicarFiltrosFuncionarios() {
    const termo = (this.inputBuscaFuncionarios?.value || '').toLowerCase();
    const cargo = this.filtroCargo?.value || '';
    const turno = this.filtroTurno?.value || '';
    const status = this.filtroStatusFunc?.value || '';

    this.tbodyFuncionarios?.querySelectorAll('tr').forEach((linha) => {
      const nome = linha.cells[0].textContent.toLowerCase();
      const cargoLinha = linha.cells[1].textContent.trim();
      const turnoLinha = linha.cells[2].textContent.trim();
      const statusLinha = linha.cells[4].textContent.trim();

      const bateNome = nome.includes(termo);
      const bateCargo = !cargo || cargoLinha === cargo;
      const bateTurno = !turno || turnoLinha === turno;
      const bateStatus = !status || statusLinha === status;

      linha.style.display =
        bateNome && bateCargo && bateTurno && bateStatus ? '' : 'none';
    });
  }

  alternarAbaConfiguracao(abaClicada) {
    const alvoId = `aba-${abaClicada.dataset.aba}`;

    this.abasConfig.forEach((aba) => {
      const ativa = aba === abaClicada;
      aba.classList.toggle('ativa', ativa);
      aba.setAttribute('aria-selected', String(ativa));
    });

    this.conteudosAbas.forEach((sec) => {
      sec.classList.toggle('ativa', sec.id === alvoId);
    });
  }

  adicionarAlunoNaTabela(aluno) {
    const hoje = new Date().toLocaleDateString('pt-BR');
    const valores = {
      'Plano Basic': 'R$ 90,00',
      'Plano Fit': 'R$ 119,90',
      'Plano Black': 'R$ 159,90',
    };

    if (this.tbodyPainelAlunos) {
      const trPainel = document.createElement('tr');
      trPainel.innerHTML = `
        <td>${aluno.nome}</td>
        <td>${aluno.plano}</td>
        <td><mark class="badge ativo">Ativo</mark></td>
        <td>${hoje}</td>
      `;
      this.tbodyPainelAlunos.prepend(trPainel);
    }

    if (this.tbodyMatriculas) {
      const trMat = document.createElement('tr');
      trMat.innerHTML = `
        <td>${aluno.nome}</td>
        <td>${aluno.plano}</td>
        <td class="text-muted">${hoje}</td>
        <td class="text-muted">--/--/----</td>
        <td><mark class="badge ativo">Ativo</mark></td>
        <td class="fw-600">${valores[aluno.plano] || 'R$ 159,90'}</td>
      `;
      this.tbodyMatriculas.prepend(trMat);
    }
  }

  mostrarToast(mensagem) {
    if (!this.toastEl) return;
    this.toastEl.textContent = mensagem;
    this.toastEl.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, 3000);
  }
}
