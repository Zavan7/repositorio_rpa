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

  /* ---------- Hélice de partículas (canvas) ---------- */
  var canvas = document.getElementById("heroCanvas");

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var largura = 0;
    var altura = 0;
    var mouseX = 0;
    var mouseY = 0;
    var alvoX = 0;
    var alvoY = 0;
    var visivel = true;

    var particulas = [];
    var TOTAL = 520;
    for (var p = 0; p < TOTAL; p += 1) {
      particulas.push({
        t: Math.random(),
        fita: p % 2,
        dx: (Math.random() - 0.5) * 14,
        dy: (Math.random() - 0.5) * 10,
        vel: 0.00012 + Math.random() * 0.00018,
        tam: 0.6 + Math.random() * 1.4
      });
    }

    var orbes = [
      { x: 0.12, y: 0.32, r: 14, f: 0.7 },
      { x: 0.86, y: 0.46, r: 18, f: 1.1 },
      { x: 0.32, y: 0.78, r: 10, f: 0.9 },
      { x: 0.7, y: 0.14, r: 8, f: 1.3 }
    ];

    var ajustar = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // cor ao longo da altura: ciano (topo) para o azul do acento (base)
    var cor = function (t, a) {
      var r = Math.round(94 + (123 - 94) * t);
      var g = Math.round(226 + (147 - 226) * t);
      var b = 255;
      return "rgba(" + r + "," + g + "," + b + "," + a.toFixed(3) + ")";
    };

    var desenhar = function (tempo) {
      ctx.clearRect(0, 0, largura, altura);
      mouseX += (alvoX - mouseX) * 0.05;
      mouseY += (alvoY - mouseY) * 0.05;

      var cx = largura / 2 + mouseX * 18;
      var cy = altura / 2 + mouseY * 12;
      var alto = altura * 0.78;
      var raio = Math.min(largura * 0.16, 78);
      var giro = tempo * 0.0005 + mouseX * 0.8;
      var incl = mouseY * 0.25;

      // orbes ao fundo
      orbes.forEach(function (o) {
        var ox = o.x * largura + Math.sin(tempo * 0.0004 * o.f) * 12;
        var oy = o.y * altura + Math.cos(tempo * 0.0003 * o.f) * 10;
        var grad = ctx.createRadialGradient(ox - o.r / 3, oy - o.r / 3, 1, ox, oy, o.r);
        grad.addColorStop(0, "rgba(123,147,255,0.35)");
        grad.addColorStop(1, "rgba(36,51,74,0.15)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // brilho na base
      var halo = ctx.createRadialGradient(cx, cy + alto * 0.35, 0, cx, cy + alto * 0.35, raio * 2.6);
      halo.addColorStop(0, "rgba(1,20,193,0.35)");
      halo.addColorStop(1, "rgba(1,20,193,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, largura, altura);

      ctx.globalCompositeOperation = "lighter";
      particulas.forEach(function (q) {
        if (!reduzMovimento) {
          q.t -= q.vel * 16;
          if (q.t < 0) q.t += 1;
        }
        var ang = q.t * Math.PI * 4.2 + giro + q.fita * Math.PI;
        var z = Math.sin(ang);
        var x = cx + Math.cos(ang) * raio + q.dx * (0.6 + 0.4 * z);
        var y = cy + (q.t - 0.5) * alto + z * raio * incl + q.dy;
        var prof = (z + 1) / 2;
        var tam = q.tam * (0.7 + prof * 1.1);
        ctx.fillStyle = cor(q.t, 0.25 + prof * 0.7);
        ctx.beginPath();
        ctx.arc(x, y, tam, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = "source-over";
    };

    var quadro = function (tempo) {
      if (visivel) desenhar(tempo);
      if (!reduzMovimento) requestAnimationFrame(quadro);
    };

    ajustar();
    window.addEventListener("resize", ajustar);

    if (!reduzMovimento) {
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
    } else {
      desenhar(0);
    }
  }
})();
