/* A régua das semanas em esperando.html: o tamanho do bebê, a comida que
   parece com ele e o bebê em 3D, que gira com o dedo.
   Os números e as frases vêm de lib/gestacao/conteudo/semanas.dart, e os
   quadros (arte/bebe/NN.bin) de assets/bebe3d: 1 byte com a quantidade, o
   tamanho de cada um em 4 bytes e as imagens webp em seguida.
   Sem JavaScript, a página mostra a semana 20 parada. */
(function () {
  'use strict';
  var PRIMEIRA = 4;
  // [parece com, milímetros, gramas, frase], da semana 4 à 40
  var SEMANAS = [
    ["uma semente de chia", 2, 0, "O embrião se instala no útero"],
    ["uma semente de gergelim", 2, 0, "Começam o cérebro, a coluna e o coração"],
    ["uma lentilha", 6, 0, "Surgem os brotinhos dos braços e das pernas"],
    ["um mirtilo", 10, 0, "A cabeça cresce mais depressa que o resto"],
    ["um feijão", 16, 0, "A cabeça desencosta do peito"],
    ["uma jabuticaba", 22, 0, "O rosto aparece: pálpebras e língua"],
    ["um morango", 30, 0, "As orelhas ganham forma"],
    ["um figo", 41, 0, "Os dedos se separam e nascem as unhas"],
    ["uma ameixa", 54, 0, "Os órgãos estão no lugar; agora é crescer"],
    ["um limão", 74, 0, "Mexe o corpo todo, ainda aos trancos"],
    ["uma laranja", 85, 90, "Engole líquido e faz xixi"],
    ["uma maçã", 101, 114, "Começa a ouvir"],
    ["um abacate", 116, 144, "Fecha a mão"],
    ["uma manga", 120, 179, "Reage a barulho alto; já tem digitais"],
    ["um pimentão", 142, 222, "Treina sugar e engolir"],
    ["um chuchu", 153, 272, "Os dentes de adulto se formam na gengiva"],
    ["uma banana", 256, 330, "Chupa o dedo: o mesmo reflexo de mamar"],
    ["uma cenoura", 267, 398, "Ouve vozes do lado de fora"],
    ["uma batata-doce", 278, 476, "Treina respirar e já sente gosto"],
    ["um mamão", 289, 565, "Dorme e acorda em horários parecidos"],
    ["uma espiga de milho", 300, 665, "O corpo fica proporcional"],
    ["uma abobrinha", 346, 778, "Tem soluço"],
    ["um pepino", 356, 902, "Abre os olhos e pisca"],
    ["uma couve-flor", 366, 1039, "A gordura começa a encher a pele"],
    ["uma berinjela", 376, 1189, "O cérebro cresce depressa"],
    ["uma abóbora", 386, 1350, "Os órgãos amadurecem"],
    ["um repolho", 399, 1523, "Os olhos conseguem focar"],
    ["um coco", 411, 1707, "Treina sugar e reconhece vozes"],
    ["uma folha de couve", 424, 1901, "Está formado; falta ganhar peso"],
    ["um abacaxi", 437, 2103, "Os ossos da cabeça seguem macios"],
    ["um melão", 450, 2312, "Fica encolhido, com pouco espaço"],
    ["uma acelga", 462, 2527, "Mais redondinho, e mexe com a mesma força"],
    ["uma mandioca", 474, 2745, "Já consegue sugar e digerir o leite"],
    ["um alho-poró", 486, 2966, "Faz caretas; tem horas agitadas e calmas"],
    ["um palmito", 498, 3186, "Perde quase toda a penugem"],
    ["uma melancia", 507, 3403, "A pele ganha uma camada nova"],
    ["uma jaca", 512, 3617, "Continua mexendo do jeito de sempre"]
  ];
  var FASES = [4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 22, 27, 32, 36];
  var DEDO = 10; // pontos que o dedo anda para trocar de quadro

  var palco = document.getElementById('bebe3d');
  var regua = document.getElementById('regua');
  if (!palco || !regua) return;
  var foto = palco.querySelector('img');
  var tela = palco.querySelector('canvas');
  var pincel = tela.getContext('2d');
  var numero = document.getElementById('semana-numero');
  var comida = document.getElementById('semana-comida');
  var medida = document.getElementById('semana-medida');
  var frase = document.getElementById('semana-frase');
  var fruta = document.getElementById('semana-fruta');
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)');
  var rede = navigator.connection;

  var fase = 18, quadros = null, giro = 0, volta = {}, animacao = 0, visivel = false, jaGirou = false;

  function dois(n) { return (n < 10 ? '0' : '') + n; }
  function repouso(f) { return f <= 7 ? 2 : f === 8 ? 3 : 4; }
  function faseDa(semana) {
    var f = FASES[0];
    FASES.forEach(function (x) { if (x <= semana) f = x; });
    return f;
  }
  function comprimento(mm) {
    if (mm < 10) return mm + ' mm';
    if (mm < 100) return (mm / 10).toFixed(1).replace('.', ',').replace(',0', '') + ' cm';
    return Math.round(mm / 10) + ' cm';
  }
  function peso(g) {
    if (g < 1000) return Math.round(g / 10) * 10 + ' g';
    return (g / 1000).toFixed(1).replace('.', ',') + ' kg';
  }

  function mostra(semana) {
    var i = semana - PRIMEIRA, s = SEMANAS[i];
    numero.textContent = 'Semana ' + semana;
    comida.textContent = 'Do tamanho de ' + s[0];
    medida.textContent = 'Cerca de ' + comprimento(s[1]) + (s[2] ? ' e ' + peso(s[2]) : '') +
      (semana < 20 ? ', da cabeça ao bumbum' : ', da cabeça aos pés');
    frase.textContent = s[3] + '.';
    fruta.style.backgroundPosition = (i % 8) / 7 * 100 + '% ' + Math.floor(i / 8) / 4 * 100 + '%';
    regua.value = semana;
    regua.setAttribute('aria-valuetext', 'Semana ' + semana + ', do tamanho de ' + s[0]);
    var nova = faseDa(semana);
    if (nova === fase) return;
    fase = nova;
    quadros = null;
    cancelAnimationFrame(animacao);
    palco.classList.remove('gira');
    foto.src = 'arte/bebe/' + dois(fase) + '.webp';
    esperaECarrega();
  }

  // ---- O giro ----
  function desenha() {
    if (!quadros) return;
    var n = quadros.length, k = ((Math.round(giro) % n) + n) % n;
    pincel.clearRect(0, 0, tela.width, tela.height);
    pincel.drawImage(quadros[k], 0, 0, tela.width, tela.height);
  }
  function carrega(f) {
    if (volta[f]) return volta[f];
    volta[f] = fetch('arte/bebe/' + dois(f) + '.bin').then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.arrayBuffer();
    }).then(function (dados) {
      var v = new DataView(dados), n = v.getUint8(0), aqui = 1 + 4 * n, partes = [];
      for (var i = 0; i < n; i++) {
        var tamanho = v.getUint32(1 + 4 * i, true);
        partes.push(createImageBitmap(new Blob([new Uint8Array(dados, aqui, tamanho)], { type: 'image/webp' })));
        aqui += tamanho;
      }
      return Promise.all(partes);
    });
    volta[f].catch(function () { delete volta[f]; });
    return volta[f];
  }
  function prepara() {
    var f = fase;
    return carrega(f).then(function (q) {
      if (f !== fase || quadros === q) return;
      quadros = q;
      giro = repouso(f);
      desenha();
      palco.classList.add('gira');
      if (!jaGirou && !calmo.matches) { jaGirou = true; umaVolta(); }
    }).catch(function () { /* fica a imagem parada */ });
  }
  var espera = 0;
  function esperaECarrega() {
    clearTimeout(espera);
    if (!visivel || (rede && rede.saveData)) return;
    espera = setTimeout(prepara, 300);
  }
  // Na primeira vez ele dá uma volta devagar, para contar que gira.
  function umaVolta() {
    var de = giro, inicio = 0, dura = 4200;
    (function passo(agora) {
      if (!inicio) inicio = agora || 0;
      var t = agora ? Math.min(1, (agora - inicio) / dura) : 0;
      giro = de + quadros.length * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
      desenha();
      if (t < 1) animacao = requestAnimationFrame(passo); else giro = de;
    })(0);
  }

  var dedo = null, antes = 0, veloz = 0;
  palco.addEventListener('pointerdown', function (e) {
    dedo = e.pointerId; antes = e.clientX; veloz = 0;
    cancelAnimationFrame(animacao);
    palco.setPointerCapture(dedo);
    prepara();
  });
  palco.addEventListener('pointermove', function (e) {
    if (e.pointerId !== dedo) return;
    var d = e.clientX - antes;
    antes = e.clientX;
    veloz = veloz * 0.6 + d * 0.4;
    giro -= d / DEDO;
    desenha();
  });
  function solta(e) {
    if (e.pointerId !== dedo) return;
    dedo = null;
    if (calmo.matches) return;
    (function embalo() {
      veloz *= 0.94;
      giro -= veloz / DEDO;
      desenha();
      if (Math.abs(veloz) > 0.3) animacao = requestAnimationFrame(embalo);
    })();
  }
  palco.addEventListener('pointerup', solta);
  palco.addEventListener('pointercancel', solta);

  // ---- A régua ----
  function vai(semana) { mostra(Math.max(PRIMEIRA, Math.min(40, semana))); }
  regua.addEventListener('input', function () { vai(+regua.value); });
  document.getElementById('semana-menos').addEventListener('click', function () { vai(+regua.value - 1); });
  document.getElementById('semana-mais').addEventListener('click', function () { vai(+regua.value + 1); });

  document.querySelector('.semanas').classList.add('pronta');
  mostra(20);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      visivel = e[0].isIntersecting;
      if (visivel && !quadros) esperaECarrega();
    }).observe(palco);
  }
})();
