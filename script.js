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

  /* ---------- Terminal do hero: log simulado do Maestro ---------- */
  var term = document.getElementById("heroTerm");

  var linhas = [
    ["c-muted", "$ maestro run coleta-crm --agente go"],
    ["c-acc", "[ambiente] uv sync ......................... ok"],
    ["", "[agente]   robô resolvido na pasta aprovada"],
    ["", "[robô]     abrindo navegador (headless)"],
    ["", "[robô]     login no CRM ........................ ok"],
    ["c-warn", "[robô]     timeout no download, tentativa 2/3"],
    ["", "[robô]     baixando relatório .................. ok"],
    ["", "[robô]     consolidando 12.480 linhas com pandas"],
    ["c-ok", "✔ execução concluída em 00:01:42 · código 0"],
    ["c-muted", "→ log salvo · notificação enviada · próxima: 08:00"]
  ];

  function escreverTerminal() {
    if (!term) return;

    if (reduzMovimento) {
      linhas.forEach(function (l) {
        term.appendChild(criarLinha(l));
      });
      return;
    }

    var i = 0;
    var cursor = document.createElement("span");
    cursor.className = "cursor";

    (function proxima() {
      if (i >= linhas.length) {
        term.appendChild(cursor);
        return;
      }
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      term.appendChild(criarLinha(linhas[i]));
      term.appendChild(cursor);
      i += 1;
      setTimeout(proxima, i === 1 ? 650 : 520);
    })();
  }

  function criarLinha(par) {
    var el = document.createElement("span");
    el.className = "ln " + par[0];
    el.textContent = par[1];
    return el;
  }

  escreverTerminal();
})();
