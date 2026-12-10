export class AuthModel {
  constructor() {
    this.ADM_USER = 'adm123@gmail.com';
    this.ADM_PASS = '123456';
    this.ALUNO_USER = 'byel123@gmail.com';
    this.ALUNO_PASS = '123456';
    this.STORAGE_KEY = 'master_usuarios';
  }

  obterUsuarios() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
  }

  cadastrar({ nome, email, senha, senha2 }) {
    const nomeLimpo = nome.trim();
    const emailFormatado = email.trim().toLowerCase();

    if (!nomeLimpo || !emailFormatado || !senha) {
      return { sucesso: false, mensagem: 'Preencha todos os campos.' };
    }

    if (senha.length < 8) {
      return {
        sucesso: false,
        mensagem: 'A senha deve ter no mínimo 8 caracteres.',
      };
    }

    if (senha !== senha2) {
      return { sucesso: false, mensagem: 'As senhas não coincidem.' };
    }

    const usuarios = this.obterUsuarios();
    const jaExiste =
      emailFormatado === this.ADM_USER ||
      emailFormatado === this.ALUNO_USER ||
      usuarios.some((u) => u.email === emailFormatado);

    if (jaExiste) {
      return { sucesso: false, mensagem: 'Este e-mail já está cadastrado.' };
    }

    usuarios.push({
      nome: nomeLimpo,
      email: emailFormatado,
      senha,
      plano: 'Basic',
    });

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(usuarios));

    // Já deixa o aluno logado após cadastrar
    sessionStorage.setItem('alunoLogado', 'true');
    sessionStorage.setItem('nomeAluno', nomeLimpo);
    sessionStorage.setItem('planoAluno', 'Basic');

    return { sucesso: true, destino: 'home.html' };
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

    const usuarios = this.obterUsuarios();
    const contaEncontrada = usuarios.find(
      (u) => u.email === emailFormatado && u.senha === senha
    );

    if (contaEncontrada) {
      sessionStorage.setItem('alunoLogado', 'true');
      sessionStorage.setItem('nomeAluno', contaEncontrada.nome);
      sessionStorage.setItem('planoAluno', contaEncontrada.plano);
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
