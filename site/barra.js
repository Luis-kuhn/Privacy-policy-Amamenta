/* A barra do convite no celular: some enquanto a abertura ou o convite do fim
   estão na tela. */
(function () {
  var barra = document.getElementById('barra-baixar');
  if (!barra || !('IntersectionObserver' in window)) return;
  var verAbertura = true, verFinal = false;
  function atualiza() { barra.hidden = verAbertura || verFinal; }
  new IntersectionObserver(function (e) { verAbertura = e[0].isIntersecting; atualiza(); }).observe(document.querySelector('.abertura'));
  new IntersectionObserver(function (e) { verFinal = e[0].isIntersecting; atualiza(); }).observe(document.querySelector('.chamada-final'));
})();
