(() => {
  const topo = document.querySelector('.top');
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
  const aoRolar = () => topo.classList.toggle('is-scrolled', window.scrollY > 24);
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });
})();
