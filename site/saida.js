/* Quem chega por um link do Instagram (ou Facebook, Threads, TikTok) abre a página
   no navegador de dentro do app. No Android, a Play Store não abre dali: mostra
   como sair. No iPhone, avisa que ainda não tem. */
(function () {
  var quem = navigator.userAgent;
  function mostra(id) {
    document.getElementById(id).hidden = false;
    document.getElementById('botao-play').hidden = true;
  }
  if (/iPhone|iPad|iPod/.test(quem)) {
    mostra('saida-iphone');
  } else if (/Android/.test(quem) && /Instagram|FBAN|FBAV|FB_IAB|Barcelona|musical_ly|TikTok|BytedanceWebview/i.test(quem)) {
    mostra('saida-android');
  }
})();
