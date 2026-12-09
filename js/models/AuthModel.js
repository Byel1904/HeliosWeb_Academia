export class AuthModel {
  constructor() {
    this.ADM_USER = 'adm123@gmail.com';
    this.ADM_PASS = '123456';
    this.ALUNO_USER = 'byel123@gmail.com';
    this.ALUNO_PASS = '123456';
  }

  autenticar(usuario, senha) {
    const emailFormatado = usuario.trim().toLowerCase();

    if (emailFormatado === this.ADM_USER && senha === this.ADM_PASS) {
      sessionStorage.setItem('admLogado', 'true');
      return { sucesso: true, destino: 'adm.html' };
    }

    if (emailFormatado === this.ALUNO_USER && senha === this.ALUNO_PASS) {
      sessionStorage.setItem('alunoLogado', 'true');
      sessionStorage.setItem('nomeAluno', 'Gabriel Silva');
      sessionStorage.setItem('planoAluno', 'Black');
      return { sucesso: true, destino: 'home.html' };
    }

    return { sucesso: false, mensagem: 'Usuário ou senha incorretos.' };
  }

  verificarAdmLogado() {
    return sessionStorage.getItem('admLogado') === 'true';
  }

  verificarAlunoLogado() {
    return (
      sessionStorage.getItem('alunoLogado') === 'true' ||
      Boolean(localStorage.getItem('helios_session'))
    );
  }
}
