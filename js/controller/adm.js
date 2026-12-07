document.addEventListener('DOMContentLoaded', () => {
  const botoesNav = document.querySelectorAll('.nav-item');
  const telas = document.querySelectorAll('.tela');

  // 1. FUNÇÃO CENTRAL DE NAVEGAÇÃO (usada pelo menu e por botões internos)
  function navegarParaTela(idTela) {
    const alvo = document.getElementById(idTela);
    if (!alvo) return;

    telas.forEach((tela) => tela.classList.remove('ativa'));
    botoesNav.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tela === idTela);
    });

    alvo.classList.add('ativa');
    window.location.hash = idTela; // Permite voltar/avançar no navegador
  }

  // Cliques no menu lateral
  botoesNav.forEach((botao) => {
    botao.addEventListener('click', () => {
      navegarParaTela(botao.dataset.tela);
    });
  });

  // Mantém a tela selecionada se recarregar a página com #hash
  if (window.location.hash) {
    const telaHash = window.location.hash.replace('#', '');
    navegarParaTela(telaHash);
  }

  // 2. BOTÃO "+ NOVA MATRÍCULA" -> Vai direto para o cadastro de alunos
  const btnNovaMatricula = document.querySelector('.btn-nova-matricula');
  if (btnNovaMatricula) {
    btnNovaMatricula.addEventListener('click', () => {
      navegarParaTela('alunos');
      document.getElementById('aluno-nome')?.focus();
    });
  }

  // 3. SELEÇÃO DE PLANOS NO CADASTRO DE ALUNOS
  const cardsPlano = document.querySelectorAll('.plano-card');
  const inputPlano = document.getElementById('aluno-plano');

  // Preenche o input inicialmente com o plano já marcado como .selecionado
  const planoInicial = document.querySelector('.plano-card.selecionado');
  if (planoInicial && inputPlano) {
    inputPlano.value = planoInicial.getAttribute('data-plano');
  }

  cardsPlano.forEach((card) => {
    card.addEventListener('click', () => {
      cardsPlano.forEach((c) => c.classList.remove('selecionado'));
      card.classList.add('selecionado');
      if (inputPlano) {
        inputPlano.value = card.getAttribute('data-plano');
      }
    });
  });

  // 4. SALVAR NOVO ALUNO (Adiciona nas tabelas e vai para Matrículas)
  const formAluno = document.getElementById('form-cadastro-aluno');
  if (formAluno) {
    formAluno.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('aluno-nome').value.trim();
      const plano =
        document.getElementById('aluno-plano').value || 'Plano Black';
      const inicioRaw = document.getElementById('aluno-inicio').value;

      const valoresPlano = {
        'Plano Basic': 'R$ 90,00',
        'Plano Fit': 'R$ 119,90',
        'Plano Black': 'R$ 159,90',
      };

      const dataFormatada = inicioRaw
        ? inicioRaw.split('-').reverse().join('/')
        : new Date().toLocaleDateString('pt-BR');

      // Adiciona na tabela de Matrículas
      const tbodyMatriculas = document.querySelector(
        '.tabela-matriculas tbody'
      );
      if (tbodyMatriculas && nome) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
                    <td>${nome}</td>
                    <td>${plano}</td>
                    <td class="data-col">${dataFormatada}</td>
                    <td class="data-col">--/--/----</td>
                    <td><span class="badge-status ativo">Ativo</span></td>
                    <td class="valor-col">${valoresPlano[plano] || 'R$ 159,90'}</td>
                    <td class="acoes-col">•••</td>
                `;
        tbodyMatriculas.prepend(tr);
      }

      formAluno.reset();
      if (planoInicial && inputPlano) {
        inputPlano.value = planoInicial.getAttribute('data-plano');
      }
      navegarParaTela('matriculas');
    });
  }

  // 5. BUSCA E FILTROS EM MATRÍCULAS
  const inputBuscaMatricula = document.getElementById('busca-aluno-matricula');
  const botoesFiltroMatricula = document.querySelectorAll(
    '.matriculas-filtros .filtro-btn'
  );

  const estadosFiltro = {
    status: ['', 'Ativo', 'Pendente', 'Inativo'],
    plano: ['', 'Plano Basic', 'Plano Fit', 'Plano Black'],
  };
  const indiceFiltro = { status: 0, plano: 0 };

  function filtrarMatriculas() {
    const termo = (inputBuscaMatricula?.value || '').toLowerCase();
    const statusAtivo = estadosFiltro.status[indiceFiltro.status].toLowerCase();
    const planoAtivo = estadosFiltro.plano[indiceFiltro.plano].toLowerCase();

    document
      .querySelectorAll('.tabela-matriculas tbody tr')
      .forEach((linha) => {
        const nome = linha.cells[0].textContent.toLowerCase();
        const plano = linha.cells[1].textContent.toLowerCase();
        const status = linha.cells[4].textContent.toLowerCase();

        const bateNome = nome.includes(termo);
        const bateStatus = !statusAtivo || status.includes(statusAtivo);
        const batePlano = !planoAtivo || plano.includes(planoAtivo);

        linha.style.display = bateNome && bateStatus && batePlano ? '' : 'none';
      });
  }

  if (inputBuscaMatricula) {
    inputBuscaMatricula.addEventListener('input', filtrarMatriculas);
  }

  botoesFiltroMatricula.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tipo = btn.dataset.filtro;
      if (!estadosFiltro[tipo]) return;

      indiceFiltro[tipo] =
        (indiceFiltro[tipo] + 1) % estadosFiltro[tipo].length;
      const valor = estadosFiltro[tipo][indiceFiltro[tipo]];
      const labelPadrao = tipo === 'status' ? 'Status' : 'Plano';

      btn.querySelector('span').textContent = valor
        ? `${labelPadrao}: ${valor}`
        : labelPadrao;
      filtrarMatriculas();
    });
  });

  // 6. BUSCA E SELECTS EM FUNCIONÁRIOS
  const buscaFunc = document.getElementById('busca-funcionarios');
  const filtroCargo = document.getElementById('filtro-cargo');
  const filtroTurno = document.getElementById('filtro-turno');
  const filtroStatusFunc = document.getElementById('filtro-status');

  function filtrarFuncionarios() {
    const termo = (buscaFunc?.value || '').toLowerCase();
    const cargo = (filtroCargo?.value || '').toLowerCase();
    const turno = (filtroTurno?.value || '').toLowerCase();
    const status = (filtroStatusFunc?.value || '').toLowerCase();

    document
      .querySelectorAll('.tabela-funcionarios tbody tr')
      .forEach((linha) => {
        const nome = linha.cells[0].textContent.toLowerCase();
        const cargoLinha = linha.cells[1].textContent.toLowerCase();
        const turnoLinha = linha.cells[2].textContent.toLowerCase();
        const statusLinha = linha.cells[4].textContent.toLowerCase();

        const visivel =
          nome.includes(termo) &&
          (!cargo || cargoLinha.includes(cargo)) &&
          (!turno || turnoLinha.includes(turno)) &&
          (!status || statusLinha.includes(status));

        linha.style.display = visivel ? '' : 'none';
      });
  }

  [buscaFunc, filtroCargo, filtroTurno, filtroStatusFunc].forEach((el) => {
    if (el) el.addEventListener('input', filtrarFuncionarios);
  });

  // 7. SUB-ABAS DE CONFIGURAÇÕES
  const abasConfig = document.querySelectorAll('.aba-configuracao');
  abasConfig.forEach((aba) => {
    aba.addEventListener('click', () => {
      abasConfig.forEach((a) => a.classList.remove('ativa'));
      aba.classList.add('ativa');

      // Se você criar painéis com data-conteudo="unidade" / "planos" / "perfil", eles alternam aqui:
      const paineisConfig = document.querySelectorAll('[data-conteudo-aba]');
      if (paineisConfig.length > 0) {
        paineisConfig.forEach((painel) => {
          painel.style.display =
            painel.dataset.conteudoAba === aba.dataset.aba ? 'block' : 'none';
        });
      }
    });
  });

  // 8. ALTERNAR STATUS AO CLICAR EM "..." NAS TABELAS
  document.addEventListener('click', (e) => {
    if (
      e.target.classList.contains('acoes-col') ||
      e.target.classList.contains('acoes-funcionario')
    ) {
      const linha = e.target.closest('tr');
      const badge = linha?.querySelector('.badge-status, .status-funcionario');
      if (!badge) return;

      const ciclo = ['Ativo', 'Pendente', 'Inativo'];
      const atual = badge.textContent.trim();
      const proximo = ciclo[(ciclo.indexOf(atual) + 1) % ciclo.length];

      badge.textContent = proximo;
      badge.classList.remove('ativo', 'pendente', 'inativo', 'ferias');
      badge.classList.add(proximo.toLowerCase());
    }
  });
});
