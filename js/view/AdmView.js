export class AdmView {
  constructor() {
    this.botoesNav = document.querySelectorAll('.nav-item');
    this.telas = document.querySelectorAll('.tela');
    this.cardsPlano = document.querySelectorAll('.plano-card');
    this.inputPlano = document.getElementById('aluno-plano');
    this.inputBuscaMatricula = document.getElementById('busca-aluno-matricula');
  }

  alternarTela(botaoClicado) {
    const telaSelecionada = botaoClicado.dataset.tela;

    this.telas.forEach((tela) => tela.classList.remove('ativa'));
    this.botoesNav.forEach((item) => item.classList.remove('active'));

    document.getElementById(telaSelecionada)?.classList.add('ativa');
    botaoClicado.classList.add('active');
  }

  selecionarPlano(cardClicado) {
    this.cardsPlano.forEach((c) => c.classList.remove('selecionado'));
    cardClicado.classList.add('selecionado');

    if (this.inputPlano) {
      this.inputPlano.value = cardClicado.getAttribute('data-plano');
    }
  }

  filtrarTabelaMatriculas(termo) {
    const termoFormatado = termo.toLowerCase();
    const linhas = document.querySelectorAll('.tabela-matriculas tbody tr');

    linhas.forEach((linha) => {
      const nomeAluno = linha.cells[0].textContent.toLowerCase();
      linha.style.display = nomeAluno.includes(termoFormatado) ? '' : 'none';
    });
  }
}
