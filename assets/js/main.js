/* ==========================================================
   main.js
   Comportamentos da página. Cada função cuida de UMA coisa e
   só roda se o bloco dela existir no HTML.

     iniciarMenu         abre e fecha o menu no celular
     iniciarTopo         fundo do topo ao rolar e esconder/mostrar
     iniciarMenuAtivo    sublinha no menu a seção que está na tela
     iniciarRevelar      faz os blocos aparecerem ao rolar
     iniciarParallax     move devagar as fotos marcadas com data-parallax
     iniciarPreviaAreas  foto que segue o mouse na lista de áreas
     iniciarCarrossel    botões, contador e arrastar do carrossel
     iniciarVideo        troca a capa pelo vídeo ao clicar
     iniciarFormulario   monta a mensagem e abre o WhatsApp
     iniciarFlutuante    mostra o botão do WhatsApp depois da primeira tela
     atualizarAno        ano atual no rodapé
   ========================================================== */

const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Menu do celular ---------- */
function iniciarMenu() {
  const botao = document.querySelector("[data-botao-menu]");
  const menu = document.querySelector("[data-menu]");
  if (!botao || !menu) return;

  const alternar = (abrir) => {
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("menu--aberto", abrir);
    document.body.classList.toggle("sem-rolagem", abrir);
  };

  botao.addEventListener("click", () => {
    alternar(botao.getAttribute("aria-expanded") !== "true");
  });

  // Fecha ao escolher um link
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => alternar(false));
  });

  // Fecha com a tecla Esc
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") alternar(false);
  });
}

/* ---------- Topo: ganha fundo ao rolar e some ao descer ---------- */
function iniciarTopo() {
  const topo = document.querySelector("[data-topo]");
  if (!topo) return;

  let ultimaPosicao = window.scrollY;

  const atualizar = () => {
    const posicao = window.scrollY;
    const menuAberto = document.body.classList.contains("sem-rolagem");
    const descendo = posicao > ultimaPosicao && posicao > 400;

    topo.classList.toggle("topo--rolado", posicao > 20);
    topo.classList.toggle("topo--escondido", descendo && !menuAberto);
    ultimaPosicao = posicao;
  };

  atualizar();
  window.addEventListener("scroll", atualizar, { passive: true });
}

/* ---------- Menu: destaca a seção visível ---------- */
function iniciarMenuAtivo() {
  const links = document.querySelectorAll(".menu__link");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      links.forEach((link) => {
        const ativo = link.getAttribute("href") === `#${entrada.target.id}`;
        link.classList.toggle("menu__link--ativo", ativo);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  links.forEach((link) => {
    const secao = document.querySelector(link.getAttribute("href"));
    if (secao) observador.observe(secao);
  });
}

/* ---------- Blocos que aparecem ao rolar ---------- */
function iniciarRevelar() {
  const elementos = document.querySelectorAll(".revelar, .mascara");
  if (!elementos.length) return;

  // Sem suporte (navegador muito antigo): mostra tudo de uma vez
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((elemento) => elemento.classList.add("visivel"));
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: "0px 0px -10% 0px" });

  elementos.forEach((elemento) => observador.observe(elemento));
}

/* ---------- Parallax leve nas fotos ---------- */
function iniciarParallax() {
  const imagens = document.querySelectorAll("[data-parallax]");
  if (!imagens.length || prefereMenosMovimento) return;

  let agendado = false;

  const mover = () => {
    imagens.forEach((imagem) => {
      const caixa = imagem.parentElement.getBoundingClientRect();
      // -1 quando a foto está saindo por cima, 1 quando está entrando por baixo
      const progresso = (caixa.top + caixa.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const limitado = Math.max(-1, Math.min(1, progresso));
      imagem.style.setProperty("--deslocamento", `${(limitado * 4).toFixed(2)}%`);
    });
    agendado = false;
  };

  const agendar = () => {
    if (agendado) return;
    agendado = true;
    window.requestAnimationFrame(mover);
  };

  mover();
  window.addEventListener("scroll", agendar, { passive: true });
  window.addEventListener("resize", agendar);
}

/* ---------- Foto que segue o mouse nas áreas de atuação ---------- */
function iniciarPreviaAreas() {
  const lista = document.querySelector("[data-areas]");
  const temMouse = window.matchMedia("(hover: hover) and (min-width: 960px)").matches;
  if (!lista || !temMouse || prefereMenosMovimento) return;

  const previa = document.createElement("div");
  previa.className = "previa";
  previa.setAttribute("aria-hidden", "true");
  const imagemPrevia = document.createElement("img");
  imagemPrevia.alt = "";
  previa.append(imagemPrevia);
  document.body.append(previa);

  lista.querySelectorAll(".area").forEach((area) => {
    const resumo = area.querySelector(".area__resumo");
    const imagem = area.querySelector(".area__imagem");
    if (!resumo || !imagem) return;

    resumo.addEventListener("mouseenter", () => {
      if (area.open) return; // aberta, a foto já aparece no corpo
      imagemPrevia.src = imagem.currentSrc || imagem.src;
      previa.classList.add("previa--visivel");
    });

    resumo.addEventListener("mouseleave", () => previa.classList.remove("previa--visivel"));
    resumo.addEventListener("click", () => previa.classList.remove("previa--visivel"));
  });

  lista.addEventListener("mousemove", (evento) => {
    previa.style.setProperty("--x", `${evento.clientX + 180}px`);
    previa.style.setProperty("--y", `${evento.clientY}px`);
  });
}

/* ---------- Carrossel ---------- */
function iniciarCarrossel() {
  const faixa = document.querySelector("[data-carrossel]");
  if (!faixa) return;

  const itens = Array.from(faixa.children);
  const atual = document.querySelector("[data-carrossel-atual]");
  const total = document.querySelector("[data-carrossel-total]");
  const anterior = document.querySelector("[data-carrossel-anterior]");
  const proximo = document.querySelector("[data-carrossel-proximo]");
  const doisDigitos = (numero) => String(numero).padStart(2, "0");

  if (total) total.textContent = doisDigitos(itens.length);

  // Qual foto está encostada no começo da faixa
  const indiceAtual = () => {
    const recuo = parseFloat(getComputedStyle(faixa).paddingLeft);
    const inicio = faixa.getBoundingClientRect().left + recuo;
    let melhor = 0;
    let menorDistancia = Infinity;
    itens.forEach((item, indice) => {
      const distancia = Math.abs(item.getBoundingClientRect().left - inicio);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        melhor = indice;
      }
    });
    return melhor;
  };

  const noFim = () => faixa.scrollLeft >= faixa.scrollWidth - faixa.clientWidth - 2;

  const atualizarControles = () => {
    const indice = noFim() ? itens.length - 1 : indiceAtual();
    if (atual) atual.textContent = doisDigitos(indice + 1);
    if (anterior) anterior.disabled = faixa.scrollLeft <= 2;
    if (proximo) proximo.disabled = noFim();
  };

  const irPara = (indice) => {
    const alvo = itens[Math.max(0, Math.min(itens.length - 1, indice))];
    faixa.scrollTo({
      left: alvo.offsetLeft - itens[0].offsetLeft,
      behavior: prefereMenosMovimento ? "auto" : "smooth",
    });
  };

  anterior?.addEventListener("click", () => irPara(indiceAtual() - 1));
  proximo?.addEventListener("click", () => irPara(indiceAtual() + 1));
  faixa.addEventListener("scroll", atualizarControles, { passive: true });
  window.addEventListener("resize", atualizarControles);

  ativarArrastar(faixa);
  atualizarControles();
}

/* Arrastar com o mouse (no celular o dedo já rola sozinho) */
function ativarArrastar(faixa) {
  let inicioX = 0;
  let rolagemInicial = 0;
  let arrastando = false;

  faixa.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType !== "mouse") return;
    arrastando = true;
    inicioX = evento.clientX;
    rolagemInicial = faixa.scrollLeft;
    faixa.classList.add("carrossel--arrastando");
    faixa.setPointerCapture(evento.pointerId);
  });

  faixa.addEventListener("pointermove", (evento) => {
    if (!arrastando) return;
    faixa.scrollLeft = rolagemInicial - (evento.clientX - inicioX);
  });

  const soltar = () => {
    if (!arrastando) return;
    arrastando = false;
    // Religar o encaixe faz a faixa parar certinho numa foto
    faixa.classList.remove("carrossel--arrastando");
  };

  faixa.addEventListener("pointerup", soltar);
  faixa.addEventListener("pointercancel", soltar);
}

/* ---------- Vídeo: troca a capa pelo player ao clicar ---------- */
function iniciarVideo() {
  document.querySelectorAll("[data-video]").forEach((quadro) => {
    const botao = quadro.querySelector("[data-video-play]");
    if (!botao) return;

    botao.addEventListener("click", () => {
      const player = criarPlayer(quadro.dataset);
      if (!player) return;
      quadro.replaceChildren(player);
      player.focus();
    });
  });
}

/* Cria o <video> (arquivo do site) ou o <iframe> (YouTube, sem cookies) */
function criarPlayer(dados) {
  if (dados.videoYoutube) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(dados.videoYoutube)}?autoplay=1&rel=0`;
    iframe.title = "Vídeo de apresentação";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    return iframe;
  }

  if (dados.videoArquivo) {
    const video = document.createElement("video");
    video.src = dados.videoArquivo;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    return video;
  }

  return null;
}

/* ---------- Formulário: monta a mensagem e abre o WhatsApp ---------- */
function iniciarFormulario() {
  const formulario = document.querySelector("[data-formulario]");
  if (!formulario) return;

  const erro = formulario.querySelector("[data-formulario-erro]");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const campos = Array.from(formulario.querySelectorAll("[required]"));
    const vazios = campos.filter((campo) => !campo.value.trim());
    campos.forEach((campo) => campo.setAttribute("aria-invalid", String(vazios.includes(campo))));

    if (vazios.length) {
      erro.textContent = "Preencha os campos marcados para continuar.";
      vazios[0].focus();
      return;
    }

    erro.textContent = "";
    const dados = new FormData(formulario);
    const texto = [
      `Olá, meu nome é ${dados.get("nome").trim()}.`,
      `Assunto: ${dados.get("assunto")}.`,
      "",
      dados.get("mensagem").trim(),
    ].join("\n");

    const endereco = `https://wa.me/${formulario.dataset.whatsapp}?text=${encodeURIComponent(texto)}`;
    window.open(endereco, "_blank", "noopener,noreferrer");
  });
}

/* ---------- Botão flutuante do WhatsApp ---------- */
function iniciarFlutuante() {
  const botao = document.querySelector("[data-flutuante]");
  const hero = document.querySelector(".hero");
  const contato = document.querySelector("#contato");
  if (!botao || !hero || !("IntersectionObserver" in window)) {
    botao?.classList.add("flutuante--visivel");
    return;
  }

  // Aparece fora da primeira tela e some na seção de contato (que já tem o WhatsApp)
  const visiveis = new Set();
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) visiveis.add(entrada.target);
      else visiveis.delete(entrada.target);
    });
    botao.classList.toggle("flutuante--visivel", visiveis.size === 0);
  });

  observador.observe(hero);
  if (contato) observador.observe(contato);
}

/* ---------- Ano no rodapé ---------- */
function atualizarAno() {
  document.querySelectorAll("[data-ano]").forEach((elemento) => {
    elemento.textContent = String(new Date().getFullYear());
  });
}

iniciarMenu();
iniciarTopo();
iniciarMenuAtivo();
iniciarRevelar();
iniciarParallax();
iniciarPreviaAreas();
iniciarCarrossel();
iniciarVideo();
iniciarFormulario();
iniciarFlutuante();
atualizarAno();
