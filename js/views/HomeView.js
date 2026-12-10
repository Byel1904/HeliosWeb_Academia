export class HomeView {
  constructor() {
    this.dayTabs = document.querySelectorAll('.day-tab');
    this.dayTitle = document.getElementById('dayTitle');
    this.exerciseList = document.getElementById('exerciseList');
    this.exerciseCount = document.getElementById('exerciseCount');

    // Day Shake
    this.btnShake = document.getElementById('btnShake');
    this.modalShake = document.getElementById('modalShake');
    this.shakeClose = document.getElementById('shakeClose');
    this.qrCanvas = document.getElementById('qrCanvas');
    this.activeTimer = document.getElementById('activeTimer');
    this.shakeDesc = document.querySelector('#shakeCard p');
  }

  renderizarTreino(nomeDia, exercicios, onDelete) {
    if (this.dayTitle) this.dayTitle.textContent = nomeDia;
    if (this.exerciseCount) {
      this.exerciseCount.textContent = `${exercicios.length} exercícios`;
    }

    if (!this.exerciseList) return;

    if (exercicios.length === 0) {
      this.exerciseList.innerHTML =
        '<p class="empty">Nenhum exercício cadastrado para este dia.</p>';
      return;
    }

    this.exerciseList.innerHTML = exercicios
      .map(
        (ex, index) => `
        <div class="exercise" draggable="true" data-index="${index}">
          <span class="grip"><i class="fa-solid fa-grip-vertical"></i></span>
          <span class="num">${index + 1}</span>
          <div class="info">
            <strong>${ex.nome}</strong>
            <small>${ex.detalhe}</small>
          </div>
          <button type="button" class="del" data-index="${index}" title="Remover exercício">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
      `
      )
      .join('');

    this.exerciseList.querySelectorAll('.del').forEach((btn) => {
      btn.addEventListener('click', () => {
        onDelete(Number(btn.dataset.index));
      });
    });
  }

  atualizarAbaAtiva(diaSelecionado) {
    this.dayTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.day === diaSelecionado);
    });
  }

  desenharQrCodeFicticio() {
    if (!this.qrCanvas) return;
    const ctx = this.qrCanvas.getContext('2d');
    const size = this.qrCanvas.width;
    const celulas = 11;
    const tamCelula = size / celulas;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#0c1b2b';

    // Desenha os 3 quadrados de canto típicos de QR Code
    const desenharCanto = (gx, gy) => {
      ctx.fillRect(
        gx * tamCelula,
        gy * tamCelula,
        3 * tamCelula,
        3 * tamCelula
      );
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(
        (gx + 0.6) * tamCelula,
        (gy + 0.6) * tamCelula,
        1.8 * tamCelula,
        1.8 * tamCelula
      );
      ctx.fillStyle = '#0c1b2b';
      ctx.fillRect(
        (gx + 1) * tamCelula,
        (gy + 1) * tamCelula,
        1 * tamCelula,
        1 * tamCelula
      );
    };

    desenharCanto(0, 0);
    desenharCanto(celulas - 3, 0);
    desenharCanto(0, celulas - 3);

    // Preenche o miolo com padrão aleatório
    for (let y = 0; y < celulas; y++) {
      for (let x = 0; x < celulas; x++) {
        const emCanto =
          (x < 4 && y < 4) ||
          (x > celulas - 5 && y < 4) ||
          (x < 4 && y > celulas - 5);

        if (!emCanto && Math.random() > 0.45) {
          ctx.fillRect(
            x * tamCelula + 1,
            y * tamCelula + 1,
            tamCelula - 2,
            tamCelula - 2
          );
        }
      }
    }
  }

  abrirModalShake() {
    this.modalShake?.classList.add('open');
  }

  fecharModalShake() {
    this.modalShake?.classList.remove('open');
  }

  atualizarTempoEspera(textoTempo, emEspera) {
    if (this.activeTimer) this.activeTimer.textContent = textoTempo;

    if (emEspera) {
      if (this.btnShake) {
        this.btnShake.innerHTML = `<i class="fa-regular fa-clock"></i> Aguarde (${textoTempo})`;
      }
      if (this.shakeDesc) {
        this.shakeDesc.textContent = 'Código ativo! Apresente no caixa.';
      }
    } else {
      if (this.btnShake) {
        this.btnShake.innerHTML = `<i class="fa-solid fa-qrcode"></i> Gerar Código`;
      }
      if (this.shakeDesc) {
        this.shakeDesc.textContent = 'Seu benefício exclusivo pós-treino';
      }
    }
  }
}
