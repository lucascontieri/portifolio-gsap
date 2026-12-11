//Criação de uma timeline do GSAP com animações sincronizada com o scroll

gsap.registerPlugin(ScrollTrigger);

var tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.two',
    start: '0% 95%',
    end: '70% 50%',
    scrub: true,
    // markers: true, //depuração
  },
});

tl.to(
  "#tablet",
  {
    width: '45%',
    top: '115%', //Move o elemento id=tablet para 120% do topo
    left: '0%',
  },
  "animation-live",
); // Nomeando este trecho de animação como 'animation-live' para sincronização

tl.to(
  '#duke-java',
  {
    width: '15%', // Reduz a largura do elemento com o id 'tablet' para 15%
    top: '155%', // Move o elemento com id 'tablet' para 160% do topo
    left: '21%', // Move o elemento com id 'tablet' para 23% a esquerda
  },
  "animation-live",
); // Sincronizando com a animação nomeada 'animation-live'

tl.to(
  '#smartphone',
  {
    width: '15%', // Reduz a largura do elemento com o id 'tablet' para 15%
    top: '167%', // Move o elemento com id 'tablet' para 160% do topo
    right: '10%',
  },
  "animation-live",
);

tl.to(
  '#profile',
  {
    top: '110%',
    rotate: '375deg',
    left: '70%',
  },
  "animation-live",
);

tl.to(
  '#ia',
  {
    top: '100%',
    rotate: '375deg',
    left: '0%',
  },
  "animation-live",
);

// Criando a outra timeline

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: '.three',
    start: '0% 95%',
    end: '20% 50%', // Fim da animação (topo da tela atinge 50% da altura quando estiver 20% da seção 'three')
    scrub: true,
    // markers: true, //depuração
  },
});

// Definindo animação dos elementos da timeline 'tl2'
tl2.from(
  ".badge1",
  {
    rotate: '-90deg', // Inicia o elemento com classe '#tablet' rotacionando
    left: '-100%', // Inicia o elemnento fora da tela , à esquerda (-100%)
    top: '110%', // Inicia o elemnento ligeiramente abaixo da tela (-110%)
  },
  "animation-three",
); // Nomeando este trecho de animação como 'animation-three' para sincronização

tl2.from(
  "#denna",
  {
    rotate: '-90deg', // Inicia o elemento com classe '#tablet' rotacionando
    left: '-100%', // Inicia o elemnento fora da tela , à esquerda (-100%)
    top: '110%', // Inicia o elemnento ligeiramente abaixo da tela (-110%)
  },
  "animation-three",
);

tl2.from(
  ".badge2",
  {
    rotate: '-90deg', // Inicia o elemento com classe '#tablet' rotacionando
    right: '100%', // Inicia o elemnento fora da tela , à esquerda (-100%)
    top: '110%', // Inicia o elemnento ligeiramente abaixo da tela (-110%)
  },
  "animation-three",
);

tl2.from(
  "#chatbot",
  {
    rotate: '-180deg', // Inicia o elemento com classe '#tablet' rotacionando
    right: '100%', // Inicia o elemnento fora da tela , à esquerda (-100%)
    top: '110%', // Inicia o elemnento ligeiramente abaixo da tela (-110%)
  },
  "animation-three",
);

tl2.to(
  '#duke-java',
  {
    width: '18%', // Reduz a largura do elemento com o id 'tablet' para 15%
    top: '204%', // Move o elemento com id 'tablet' para 160% do topo
    left: '42%', // Move o elemento com id 'tablet' para 23% a esquerda
  },
  "animation-three",
);

tl2.to(
  '#tablet',
  {
    width: '35%', // Reduz a largura do elemento com o id 'tablet' para 15%
    top: '210%', // Move o elemento com id 'tablet' para 160% do topo
    left: '33%', // Move o elemento com id 'tablet' para 23% a esquerda
  },
  "animation-three",
);