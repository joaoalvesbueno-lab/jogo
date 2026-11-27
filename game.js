/*
 * Astro Dash: Órbita Lunar
 * Autor: João Alves — Turma: Robótica (nº 18)
 * Disciplina: Ciências
 */
(function () {
  "use strict";

  // 1. As 8 fases do jogo (dificuldade aumenta aos poucos)
  var FASES = [
    {
      pergunta: "1/8 — Qual movimento da Terra cria o dia e a noite?",
      errada: "Translação",
      certa: "Rotação",
      explicacao: "A Rotação é o giro da Terra em torno de si mesma (leva 24 horas) e cria o dia e a noite.",
      velocidade: 240
    },
    {
      pergunta: "2/8 — Quanto tempo dura uma volta completa da Terra ao redor do Sol?",
      errada: "24 horas",
      certa: "365 dias",
      explicacao: "A Translação ao redor do Sol dura cerca de 365 dias e 6 horas (1 ano).",
      velocidade: 260
    },
    {
      pergunta: "3/8 — Em qual fase a Lua fica totalmente iluminada vista da Terra?",
      errada: "Lua Nova",
      certa: "Lua Cheia",
      explicacao: "Na Lua Cheia, a face voltada para a Terra recebe luz total do Sol.",
      velocidade: 280
    },
    {
      pergunta: "4/8 — O que causa as quatro estações do ano?",
      errada: "Fases da Lua",
      certa: "Translação + Inclinação",
      explicacao: "A Translação somada à inclinação do eixo da Terra faz cada hemisfério receber luz diferente.",
      velocidade: 300
    },
    {
      pergunta: "5/8 — Em qual fase a face da Lua voltada para nós fica escura?",
      errada: "Quarto Crescente",
      certa: "Lua Nova",
      explicacao: "Na Lua Nova, a Lua está entre a Terra e o Sol, e sua face iluminada fica virada para o Sol.",
      velocidade: 320
    },
    {
      pergunta: "6/8 — A Lua tem luz própria como o Sol?",
      errada: "Sim, é uma estrela",
      certa: "Não, reflete o Sol",
      explicacao: "A Lua é um satélite natural iluminado: ela apenas reflete a luz do Sol.",
      velocidade: 340
    },
    {
      pergunta: "7/8 — Qual fase aparece logo depois da Lua Cheia, diminuindo de brilho?",
      errada: "Quarto Crescente",
      certa: "Quarto Minguante",
      explicacao: "Depois da Lua Cheia, a parte iluminada vai diminuindo na fase Quarto Minguante.",
      velocidade: 360
    },
    {
      pergunta: "8/8 — Quanto tempo dura o ciclo completo das 4 fases da Lua?",
      errada: "7 dias",
      certa: "Cerca de 29,5 dias",
      explicacao: "Cada fase dura cerca de 7 dias, somando aproximadamente 29,5 dias no ciclo completo.",
      velocidade: 385
    }
  ];

  // 2. Estado atual da partida
  var estado = {
    faseAtual: 0,
    pontos: 0,
    jogando: false,
    pausado: false,
    terminado: false,
    inicioTempo: null,
    timerId: null,
    ultimoFrame: 0,
    estrelas: [],
    particulas: [],
    // Posição e física do jogador (cubo espacial)
    jogador: {
      x: 70,
      y: 0,
      tamanho: 36,
      velY: 0,
      noChao: true,
      angulo: 0
    },
    // Obstáculos da fase atual: primeiro o bloco errado (para pular), depois o portal certo
    blocoErrado: null,
    portalCerto: null
  };

  // 3. Elementos da tela
  var els = {
    canvas: document.getElementById("game-canvas"),
    board: document.getElementById("board"),
    round: document.getElementById("round"),
    total: document.getElementById("total"),
    score: document.getElementById("score"),
    timer: document.getElementById("timer"),
    questionText: document.getElementById("question-text"),
    startOverlay: document.getElementById("start-overlay"),
    startBtn: document.getElementById("start-btn"),
    jumpBtn: document.getElementById("jump-btn"),
    restart: document.getElementById("restart"),
    themeToggle: document.getElementById("theme-toggle"),
    feedbackBanner: document.getElementById("feedback-banner"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackDesc: document.getElementById("feedback-desc"),
    result: document.getElementBy