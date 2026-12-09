export class AdmModel {
  constructor() {
    this.ALUNOS_KEY = 'master_adm_alunos';
    this.CONFIG_KEY = 'master   _adm_config';
  }

  obterAlunos() {
    return JSON.parse(localStorage.getItem(this.ALUNOS_KEY) || '[]');
  }

  adicionarAluno(aluno) {
    const alunos = this.obterAlunos();
    alunos.push({ ...aluno, status: 'Ativo' });
    localStorage.setItem(this.ALUNOS_KEY, JSON.stringify(alunos));
    return aluno;
  }

  salvarConfiguracoes(dados) {
    localStorage.setItem(this.CONFIG_KEY, JSON.stringify(dados));
  }

  obterConfiguracoes() {
    return JSON.parse(localStorage.getItem(this.CONFIG_KEY) || 'null');
  }
}
