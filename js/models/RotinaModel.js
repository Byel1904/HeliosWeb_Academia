export class RotinaModel {
  constructor() {
    this.STORAGE_KEY = 'master_rotina_semanal';
    this.nomesDias = {
      seg: 'Segunda-feira',
      ter: 'Terça-feira',
      qua: 'Quarta-feira',
      qui: 'Quinta-feira',
      sex: 'Sexta-feira',
    };

    this.rotinaPadrao = {
      seg: [
        { nome: 'Supino Reto', detalhe: '3 séries • 12 repetições' },
        { nome: 'Agachamento Livre', detalhe: '4 séries • 10 repetições' },
        { nome: 'Desenvolvimento', detalhe: '3 séries • 12 repetições' },
        { nome: 'Rosca Direta', detalhe: '3 séries • 12 repetições' },
      ],
      ter: [
        { nome: 'Agachamento Livre', detalhe: '4 séries • 10 repetições' },
        { nome: 'Leg Press 45°', detalhe: '3 séries • 12 repetições' },
        { nome: 'Cadeira Extensora', detalhe: '3 séries • 15 repetições' },
        { nome: 'Mesa Flexora', detalhe: '3 séries • 12 repetições' },
      ],
      qua: [
        { nome: 'Puxada Frontal', detalhe: '4 séries • 10 repetições' },
        { nome: 'Remada Curvada', detalhe: '3 séries • 12 repetições' },
        { nome: 'Rosca Direta', detalhe: '3 séries • 12 repetições' },
        { nome: 'Rosca Martelo', detalhe: '3 séries • 12 repetições' },
      ],
      qui: [
        {
          nome: 'Desenvolvimento Militar',
          detalhe: '4 séries • 10 repetições',
        },
        { nome: 'Elevação Lateral', detalhe: '4 séries • 15 repetições' },
        { nome: 'Tríceps Pulley', detalhe: '3 séries • 12 repetições' },
        { nome: 'Tríceps Testa', detalhe: '3 séries • 12 repetições' },
      ],
      sex: [
        { nome: 'Esteira / Cardio', detalhe: '1 sessão • 30 minutos' },
        { nome: 'Abdominal Supra', detalhe: '4 séries • 20 repetições' },
        { nome: 'Prancha Ventral', detalhe: '3 séries • 60 segundos' },
        { nome: 'Elevação de Pernas', detalhe: '3 séries • 12 repetições' },
      ],
    };

    this.dados = this.carregar();
  }

  carregar() {
    const salvo = localStorage.getItem(this.STORAGE_KEY);
    return salvo ? JSON.parse(salvo) : structuredClone(this.rotinaPadrao);
  }

  salvar() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.dados));
  }

  obterTreinoDoDia(dia) {
    return this.dados[dia] || [];
  }

  obterNomeDia(dia) {
    return this.nomesDias[dia] || 'Segunda-feira';
  }

  adicionarExercicio(dia, exercicio) {
    if (!this.dados[dia]) this.dados[dia] = [];
    this.dados[dia].push(exercicio);
    this.salvar();
  }

  removerExercicio(dia, index) {
    if (!this.dados[dia]) return;
    this.dados[dia].splice(index, 1);
    this.salvar();
  }
}
