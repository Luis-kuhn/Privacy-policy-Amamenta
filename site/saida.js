/* Quem chega por um link do Instagram (ou Facebook, Threads, TikTok) abre a página
   no navegador de dentro do app. No Android, o endereço comum da Play quebra ali:
   o botão passa a chamar o app da Play Store direto (intent://). No iPhone, avisa
   que ainda não tem. */
(function () {
  var quem = navigator.userAgent;
  var botao = document.getElementById('botao-play');
  if (/iPhone|iPad|iPod/.test(quem)) {
    document.getElementById('saida-iphone').hidden = false;
    botao.hidden = true;
  } else if (/Android/.test(quem) && /Instagram|FBAN|FBAV|FB_IAB|Barcelona|musical_ly|TikTok|BytedanceWebview/i.test(quem)) {
    var link = botao.querySelector('a');
    link.href = 'intent://details?' + link.href.split('?')[1] +
      '#Intent;scheme=market;package=com.android.vending;end';
    document.getElementById('saida-android').hidden = false;
  }
})();
