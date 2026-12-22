/* Portfólio Vitor Zavan — comportamento do site (sem dependências) */
(function () {
  "use strict";

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("menu");

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var aberto = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(aberto));
    });

    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Entrada suave das seções ---------- */
  var revelaveis = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduzMovimento) {
    var io = new IntersectionObserver(
      function (itens) {
        itens.forEach(function (item) {
          if (item.isIntersecting) {
            item.target.classList.add("in");
            io.unobserve(item.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revelaveis.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revelaveis.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- Link ativo no menu ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".menu a[href^='#']:not(.btn)"));
  var secoes = links
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var ioMenu = new IntersectionObserver(
      function (itens) {
        itens.forEach(function (item) {
          if (item.isIntersecting) {
            links.forEach(function (a) {
              a.classList.toggle("ativo", a.getAttribute("href") === "#" + item.target.id);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secoes.forEach(function (s) {
      ioMenu.observe(s);
    });
  }

  /* ---------- Brilho que segue o mouse nos cartões de vidro ---------- */
  document.querySelectorAll(".glass").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Abas do Sobre (RPA, Django, FastAPI, IA, Liderança) ---------- */
  var abas = Array.prototype.slice.call(document.querySelectorAll(".dtab"));

  function abrirAba(aba, focar) {
    abas.forEach(function (outra) {
      var ativa = outra === aba;
      outra.setAttribute("aria-selected", String(ativa));
      outra.tabIndex = ativa ? 0 : -1;
      var painel = document.getElementById(outra.getAttribute("aria-controls"));
      if (painel) painel.hidden = !ativa;
    });
    if (focar) aba.focus();
  }

  if (abas.length) {
    abrirAba(abas[0], false);
    abas.forEach(function (aba, i) {
      aba.addEventListener("click", function () {
        abrirAba(aba, false);
      });
      aba.addEventListener("keydown", function (e) {
        var alvo = null;
        if (e.key === "ArrowRight") alvo = abas[(i + 1) % abas.length];
        if (e.key === "ArrowLeft") alvo = abas[(i - 1 + abas.length) % abas.length];
        if (e.key === "Home") alvo = abas[0];
        if (e.key === "End") alvo = abas[abas.length - 1];
        if (alvo) {
          e.preventDefault();
          abrirAba(alvo, true);
        }
      });
    });
  }

  /* ---------- Filtro de projetos por frente ---------- */
  var filtros = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll("#projetos .pcard");
  var contador = document.getElementById("filterCount");
  var nomesFiltro = { todos: "", rpa: " de rpa", web: " de web", lead: " com liderança" };

  function aplicarFiltro(f) {
    var visiveis = 0;
    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-c") || "").split(" ");
      var mostrar = f === "todos" || cats.indexOf(f) !== -1;
      card.hidden = !mostrar;
      card.classList.remove("filtrado");
      if (mostrar) {
        visiveis += 1;
        card.classList.add("in");
        // reinicia a animação para dar retorno visual a cada clique
        void card.offsetWidth;
        card.classList.add("filtrado");
      }
    });
    if (contador) {
      contador.textContent = visiveis + (visiveis === 1 ? " projeto" : " projetos") + (nomesFiltro[f] || "");
    }
  }

  filtros.forEach(function (botao) {
    botao.addEventListener("click", function () {
      filtros.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === botao));
      });
      aplicarFiltro(botao.getAttribute("data-f"));
    });
  });

  if (filtros.length) {
    var inicial = cards.length;
    if (contador) contador.textContent = inicial + " projetos";
  }

  /* ---------- Cargo rotativo no hero ---------- */
  var roleEl = document.getElementById("roleText");
  var cargos = [
    "Desenvolvedor Python · RPA · Backend",
    "Automação de processos críticos",
    "Dados e regras de negócio",
    "Django · FastAPI · Celery · Go",
    "Liderança técnica em formação"
  ];

  if (roleEl && !reduzMovimento) {
    var ci = 0;
    var pos = cargos[0].length;
    var apagando = false;

    (function digitar() {
      var alvo = cargos[ci];
      if (apagando) {
        pos -= 1;
        if (pos <= 0) {
          apagando = false;
          ci = (ci + 1) % cargos.length;
        }
      } else {
        pos += 1;
      }
      roleEl.textContent = cargos[ci].slice(0, Math.max(pos, 0));
      var espera = apagando ? 28 : 55;
      if (!apagando && pos >= cargos[ci].length) {
        apagando = true;
        espera = 2200;
      }
      setTimeout(digitar, espera);
    })();
  }

  /* ---------- Fluxo de RPA animado (canvas) ----------
     Dados entram (CRM, Excel, SQL, Web), passam pelo robô, pelas regras
     de negócio e saem como relatório, banco ou alerta. Parte volta em
     laranja: é a retentativa. */
  var canvas = document.getElementById("heroCanvas");

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0;
    var H = 0;
    var escala = 1;
    var mx = 0;
    var my = 0;
    var alvoX = 0;
    var alvoY = 0;
    var visivel = true;
    var ultimo = 0;
    var acumulado = 0;

    var CIANO = [94, 226, 255];
    var AZUL = [123, 147, 255];
    var LARANJA = [232, 152, 58];
    var VERDE = [77, 174, 80];

    // posições normalizadas (0 a 1) e profundidade para o parallax
    var nos = {
      crm: { x: 0.13, y: 0.16, rotulo: "CRM", tipo: "in", p: 0.5 },
      excel: { x: 0.11, y: 0.39, rotulo: "Excel", tipo: "in", p: 0.5 },
      sql: { x: 0.12, y: 0.62, rotulo: "SQL", tipo: "in", p: 0.5 },
      web: { x: 0.14, y: 0.85, rotulo: "Web", tipo: "in", p: 0.5 },
      bot: { x: 0.43, y: 0.5, rotulo: "robo.py", tipo: "bot", p: 1 },
      regras: { x: 0.67, y: 0.5, rotulo: "regras", tipo: "rule", p: 0.8 },
      rel: { x: 0.87, y: 0.22, rotulo: "relatório", tipo: "out", p: 0.5 },
      banco: { x: 0.9, y: 0.5, rotulo: "banco", tipo: "out", p: 0.5 },
      alerta: { x: 0.87, y: 0.78, rotulo: "alerta", tipo: "out", p: 0.5 }
    };
    var entradas = ["crm", "excel", "sql", "web"];
    var saidas = ["rel", "banco", "alerta"];
    Object.keys(nos).forEach(function (k) {
      nos[k].pulso = 0;
      nos[k].corPulso = AZUL;
    });

    var particulas = [];

    var posNo = function (no) {
      return {
        x: no.x * W + mx * 22 * no.p,
        y: no.y * H + my * 16 * no.p
      };
    };

    // curva cúbica entre dois nós; "volta" é o arco da retentativa
    var curva = function (de, para, volta) {
      var a = posNo(nos[de]);
      var b = posNo(nos[para]);
      if (volta) {
        var alto = 0.26 * H;
        return [a, { x: a.x - 10, y: a.y - alto }, { x: b.x + 10, y: b.y - alto }, b];
      }
      var dx = (b.x - a.x) * 0.55;
      return [a, { x: a.x + dx, y: a.y }, { x: b.x - dx, y: b.y }, b];
    };

    var ponto = function (c, t) {
      var u = 1 - t;
      return {
        x: u * u * u * c[0].x + 3 * u * u * t * c[1].x + 3 * u * t * t * c[2].x + t * t * t * c[3].x,
        y: u * u * u * c[0].y + 3 * u * u * t * c[1].y + 3 * u * t * t * c[2].y + t * t * t * c[3].y
      };
    };

    var rgba = function (c, a) {
      return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")";
    };

    var mistura = function (c1, c2, t) {
      return [
        Math.round(c1[0] + (c2[0] - c1[0]) * t),
        Math.round(c1[1] + (c2[1] - c1[1]) * t),
        Math.round(c1[2] + (c2[2] - c1[2]) * t)
      ];
    };

    var novaParticula = function (progresso) {
      var origem = entradas[Math.floor(Math.random() * entradas.length)];
      var destino = saidas[Math.floor(Math.random() * saidas.length)];
      var rota = [[origem, "bot"], ["bot", "regras"]];
      var retry = Math.random() < 0.16;
      if (retry) rota.push(["regras", "bot", true], ["bot", "regras"]);
      rota.push(["regras", destino]);
      return {
        rota: rota,
        seg: 0,
        t: progresso || 0,
        vel: 0.006 + Math.random() * 0.004,
        tam: 1.4 + Math.random() * 1.6,
        rastro: []
      };
    };

    var ajustar = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      escala = Math.max(0.7, Math.min(1.15, Math.min(W / 520, H / 440)));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    var pilula = function (x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    var desenharNo = function (k, tempo) {
      var no = nos[k];
      var c = posNo(no);
      var pulso = no.pulso;
      ctx.font = 500 + " " + Math.round(11 * escala) + "px 'IBM Plex Mono', monospace";

      if (no.tipo === "bot") {
        var R = 34 * escala;
        // halo
        var halo = ctx.createRadialGradient(c.x, c.y, R * 0.4, c.x, c.y, R * 3.2);
        halo.addColorStop(0, "rgba(1,20,193," + (0.32 + pulso * 0.25).toFixed(3) + ")");
        halo.addColorStop(1, "rgba(1,20,193,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(c.x, c.y, R * 3.2, 0, Math.PI * 2);
        ctx.fill();
        // anel tracejado girando (engrenagem)
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(tempo * 0.0006);
        ctx.setLineDash([4 * escala, 7 * escala]);
        ctx.strokeStyle = rgba(AZUL, 0.55);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, R + 11 * escala, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.setLineDash([]);
        // corpo
        ctx.fillStyle = "#131a26";
        ctx.strokeStyle = rgba(mistura(AZUL, CIANO, pulso), 0.7 + pulso * 0.3);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(c.x, c.y, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // cabeça do robô
        var hw = 30 * escala;
        var hh = 22 * escala;
        ctx.strokeStyle = "#eef1f6";
        ctx.lineWidth = 2;
        pilula(c.x - hw / 2, c.y - hh / 2 + 3 * escala, hw, hh, 6 * escala);
        ctx.stroke();
        // antena
        ctx.beginPath();
        ctx.moveTo(c.x, c.y - hh / 2 + 3 * escala);
        ctx.lineTo(c.x, c.y - hh / 2 - 5 * escala);
        ctx.stroke();
        ctx.fillStyle = rgba(CIANO, 0.6 + 0.4 * Math.sin(tempo * 0.006));
        ctx.beginPath();
        ctx.arc(c.x, c.y - hh / 2 - 7 * escala, 2.6 * escala, 0, Math.PI * 2);
        ctx.fill();
        // olhos (piscam de vez em quando)
        var piscando = tempo % 4200 < 140 ? 0.15 : 1;
        ctx.fillStyle = rgba(CIANO, 1);
        [-1, 1].forEach(function (lado) {
          ctx.beginPath();
          ctx.ellipse(c.x + lado * 6.5 * escala, c.y + 3 * escala, 3 * escala, 3 * escala * piscando, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = "#9aa4b2";
        ctx.textAlign = "center";
        ctx.fillText(no.rotulo, c.x, c.y + R + 26 * escala);
        return;
      }

      var texto = no.rotulo;
      var w = ctx.measureText(texto).width + 26 * escala;
      var h = 26 * escala;
      var cor = no.corPulso;
      ctx.fillStyle = "#131a26";
      ctx.strokeStyle = pulso > 0.02 ? rgba(cor, 0.35 + pulso * 0.65) : "#31456a";
      ctx.lineWidth = 1.3;
      pilula(c.x - w / 2, c.y - h / 2, w, h, h / 2);
      ctx.fill();
      ctx.stroke();
      if (pulso > 0.02) {
        ctx.shadowColor = rgba(cor, 0.8);
        ctx.shadowBlur = 14 * pulso;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      // marcador: ponto à esquerda (entrada) ou ícone de regra
      ctx.fillStyle = no.tipo === "in" ? rgba(CIANO, 0.9) : no.tipo === "rule" ? rgba(LARANJA, 0.9) : rgba(VERDE, 0.9);
      ctx.beginPath();
      ctx.arc(c.x - w / 2 + 11 * escala, c.y, 2.6 * escala, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pulso > 0.02 ? "#eef1f6" : "#9aa4b2";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(texto, c.x - w / 2 + 18 * escala, c.y + 0.5);
      ctx.textBaseline = "alphabetic";
    };

    var desenharArestas = function () {
      var lista = [];
      entradas.forEach(function (e) {
        lista.push(curva(e, "bot"));
      });
      lista.push(curva("bot", "regras"));
      saidas.forEach(function (s2) {
        lista.push(curva("regras", s2));
      });
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(49,69,106,0.75)";
      lista.forEach(function (c) {
        ctx.beginPath();
        ctx.moveTo(c[0].x, c[0].y);
        ctx.bezierCurveTo(c[1].x, c[1].y, c[2].x, c[2].y, c[3].x, c[3].y);
        ctx.stroke();
      });
      // arco da retentativa, tracejado e em laranja suave
      var r = curva("regras", "bot", true);
      ctx.setLineDash([3, 6]);
      ctx.strokeStyle = rgba(LARANJA, 0.3);
      ctx.beginPath();
      ctx.moveTo(r[0].x, r[0].y);
      ctx.bezierCurveTo(r[1].x, r[1].y, r[2].x, r[2].y, r[3].x, r[3].y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = rgba(LARANJA, 0.55);
      ctx.font = Math.round(10 * escala) + "px 'IBM Plex Mono', monospace";
      ctx.textAlign = "center";
      var topo = ponto(r, 0.5);
      ctx.fillText("retry", topo.x, topo.y - 6);
    };

    var avancar = function (dt) {
      // novas partículas entrando
      acumulado += dt;
      while (acumulado > 170) {
        acumulado -= 170;
        if (particulas.length < 60) particulas.push(novaParticula());
      }
      for (var i = particulas.length - 1; i >= 0; i -= 1) {
        var q = particulas[i];
        var seg = q.rota[q.seg];
        q.t += q.vel * (seg[2] ? 0.8 : 1) * (dt / 16);
        if (q.t >= 1) {
          var chegou = nos[seg[1]];
          chegou.pulso = 1;
          if (seg[1] === "regras" && q.rota[q.seg + 1] && q.rota[q.seg + 1][2]) {
            chegou.corPulso = LARANJA;
          } else if (chegou.tipo === "out") {
            chegou.corPulso = VERDE;
          } else if (chegou.tipo === "rule") {
            chegou.corPulso = AZUL;
          }
          q.seg += 1;
          q.t = 0;
          if (q.seg >= q.rota.length) {
            particulas.splice(i, 1);
            continue;
          }
        }
      }
      Object.keys(nos).forEach(function (k) {
        nos[k].pulso *= Math.pow(0.94, dt / 16);
      });
    };

    var desenharParticulas = function () {
      ctx.globalCompositeOperation = "lighter";
      particulas.forEach(function (q) {
        var seg = q.rota[q.seg];
        var c = curva(seg[0], seg[1], seg[2]);
        var p = ponto(c, q.t);
        q.rastro.push(p);
        if (q.rastro.length > 7) q.rastro.shift();
        // cor: ciano nas entradas, azul depois do robô, laranja no retry, verde perto da saída
        var cor = CIANO;
        if (q.seg >= 1) cor = AZUL;
        if (seg[2]) cor = LARANJA;
        if (nos[seg[1]].tipo === "out") cor = mistura(AZUL, VERDE, q.t * 0.8);
        q.rastro.forEach(function (r, idx) {
          var a = ((idx + 1) / q.rastro.length) * 0.5;
          ctx.fillStyle = rgba(cor, a);
          ctx.beginPath();
          ctx.arc(r.x, r.y, q.tam * escala * (0.4 + idx / q.rastro.length * 0.6), 0, Math.PI * 2);
          ctx.fill();
        });
        // brilho leve: um círculo maior e translúcido em vez de shadowBlur
        ctx.fillStyle = rgba(cor, 0.1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, q.tam * escala * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = rgba(cor, 1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, q.tam * escala, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    };

    var desenhar = function (tempo) {
      ctx.clearRect(0, 0, W, H);
      mx += (alvoX - mx) * 0.05;
      my += (alvoY - my) * 0.05;
      desenharArestas();
      desenharParticulas();
      Object.keys(nos).forEach(function (k) {
        desenharNo(k, tempo);
      });
    };

    var quadro = function (tempo) {
      var dt = ultimo ? Math.min(tempo - ultimo, 50) : 16;
      ultimo = tempo;
      if (visivel) {
        avancar(dt);
        desenhar(tempo);
      }
      requestAnimationFrame(quadro);
    };

    ajustar();
    window.addEventListener("resize", ajustar);

    if (reduzMovimento) {
      // quadro estático com partículas espalhadas pelo fluxo
      for (var n = 0; n < 26; n += 1) {
        var pq = novaParticula(Math.random());
        pq.seg = Math.floor(Math.random() * pq.rota.length);
        particulas.push(pq);
      }
      var redesenhar = function () {
        particulas.forEach(function (q) {
          q.rastro = [];
        });
        desenhar(1000);
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(redesenhar);
      redesenhar();
      window.addEventListener("resize", redesenhar);
    } else {
      // começa com o fluxo já em andamento
      for (var m = 0; m < 30; m += 1) {
        var pm = novaParticula(Math.random());
        pm.seg = Math.floor(Math.random() * 2);
        particulas.push(pm);
      }
      window.addEventListener("pointermove", function (e) {
        alvoX = e.clientX / window.innerWidth - 0.5;
        alvoY = e.clientY / window.innerHeight - 0.5;
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (itens) {
          visivel = itens[0].isIntersecting;
        }).observe(canvas);
      }
      requestAnimationFrame(quadro);
    }
  }
})();
