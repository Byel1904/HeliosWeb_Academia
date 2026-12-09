export class UserModel {
  constructor() {
    this.STORAGE_KEY = 'helios_users';
    this.SESSION_KEY = 'helios_session';
  }

  obterTodos() {
    return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]');
  }

  cadastrar({ nome, email, senha, senha2 }) {
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();

    if (!nomeLimpo || !emailLimpo || !senha) {
      return { sucesso: false, erro: 'Preencha todos os campos.' };
    }
    if (!/^\S+@\S+\.\S+$/.test(emailLimpo)) {
      return { sucesso: false, erro: 'Digite um e-mail válido.' };
    }
    if (senha.length < 6) {
      return {
        sucesso: false,
        erro: 'A senha precisa ter ao menos 6 caracteres.',
      };
    }
    if (senha !== senha2) {
      return { sucesso: false, erro: 'As senhas não coincidem.' };
    }

    const users = this.obterTodos();
    if (users.some((u) => u.email === emailLimpo)) {
      return { sucesso: false, erro: 'Este e-mail já está cadastrado.' };
    }

    users.push({ nome: nomeLimpo, email: emailLimpo, senha });
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(this.SESSION_KEY, emailLimpo);

    return { sucesso: true, destino: 'home.html' };
  }
}
