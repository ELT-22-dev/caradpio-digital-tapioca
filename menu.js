// Destaca na barra a seção que está na tela.
const abas = [...document.querySelectorAll(".tabs a")];
const secoes = abas.map((a) => document.querySelector(a.hash));

const marcar = () => {
  const linha = innerHeight * 0.4;
  let atual = 0;
  secoes.forEach((s, i) => { if (s.getBoundingClientRect().top <= linha) atual = i; });
  abas.forEach((a, i) => (i === atual ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
};

addEventListener("scroll", marcar, { passive: true });
addEventListener("resize", marcar);
marcar();
