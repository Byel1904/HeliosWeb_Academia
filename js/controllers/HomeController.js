import { RotinaModel } from '../models/RotinaModel.js';
import { HomeView } from '../views/HomeView.js';

class HomeController {
  constructor() {
    this.model = new RotinaModel();
    this.view = new HomeView();
    this.diaAtual = 'seg';

    // Tempo de espera em segundos (ex: 30 * 60 = 30 min; para testar rápido, mude para 10)
    this.TEMPO_ESPERA_SEGUNDOS = 30 * 60;
    this.segundosRestantes = 0;
    this.intervaloTimer = null;

    this.init();
  }

  init() {
    // Carrega nome e plano do usuário no cabeçalho (se existirem)
    const nome = sessionStorage.getItem('nomeAluno');
    const plano = sessionStorage.getItem('planoAluno');
    if (nome && document.getElementById('userName')) {
      document.getElementById('userName').textContent = nome;
    }
    if (plano && document.getElementById('userPlan')) {
      document.getElementById('userPlan').textContent = `Plano ${plano}`;
    }

    // Renderiza a segunda-feira logo ao abrir
    this.carregarDia('seg');

    // Troca de dias da semana (SEG, TER, QUA, QUI, SEX)
    this.view.dayTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        this.carregarDia(tab.dataset.day);
      });
    });

    // Botão Day Shake: gera QR Code fictício e inicia tempo de espera
    this.view.btnShake?.addEventListener('click', () => {
      if (this.segundosRestantes <= 0) {
        this.view.desenharQrCodeFicticio();
        this.iniciarTempoEspera();
      }
      this.view.abrirModalShake();
    });

    // Fechar modal (o tempo de espera continua rodando no card até zerar)
    this.view.shakeClose?.addEventListener('click', () => {
      this.view.fecharModalShake();
    });
  }

  carregarDia(dia) {
    this.diaAtual = dia;
    this.view.atualizarAbaAtiva(dia);
    const nomeDia = this.model.obterNomeDia(dia);
    const exercicios = this.model.obterTreinoDoDia(dia);

    this.view.renderizarTreino(nomeDia, exercicios, (index) => {
      this.model.removerExercicio(this.diaAtual, index);
      this.carregarDia(this.diaAtual);
    });
  }

  formatarTempo(segundos) {
    const min = String(Math.floor(segundos / 60)).padStart(2, '0');
    const seg = String(segundos % 60).padStart(2, '0');
    return `${min}:${seg}`;
  }

  iniciarTempoEspera() {
    clearInterval(this.intervaloTimer);
    this.segundosRestantes = this.TEMPO_ESPERA_SEGUNDOS;
    this.view.atualizarTempoEspera(
      this.formatarTempo(this.segundosRestantes),
      true
    );

    this.intervaloTimer = setInterval(() => {
      this.segundosRestantes--;

      if (this.segundosRestantes > 0) {
        this.view.atualizarTempoEspera(
          this.formatarTempo(this.segundosRestantes),
          true
        );
      } else {
        // Tempo acabou: reseta e volta para a tela inicial do Day Shake
        clearInterval(this.intervaloTimer);
        this.segundosRestantes = 0;
        this.view.fecharModalShake();
        this.view.atualizarTempoEspera('30:00', false);
      }
    }, 1000);
  }
}

new HomeController();
