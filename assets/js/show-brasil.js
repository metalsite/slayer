/* ============================================================
   SLAYER — show-brasil.js
   Vídeos do show em São Paulo (17/12/2026) e, em subseção
   separada, da Tour 2026 nos outros países (tags de país,
   cidade, local e data em cada card). Filtros e navegação
   do lightbox têm escopo por seção: SP e tour não se misturam.
   Diretriz de formato:
   - HORIZONTAIS em mosaico de miniaturas (YouTube/Dailymotion);
   - VERTICAIS (reels/registros de celular) em carrossel lateral
     com scroll-snap: no PC cabem quantos couberem na largura e
     há setas; no celular, deslize com o dedo.
   Clicar em qualquer item abre o vídeo maior DENTRO do site
   (lightbox com youtube-nocookie / embed da fonte), um por vez,
   pausando o player global do topo — nunca sai para fora.
   Crédito e link da publicação original acompanham cada item.
   Filtros por fonte e por banda sobre todos os registros.
   ============================================================ */
(function(){
  "use strict";

  var lb = document.getElementById("sb-lightbox");
  var stage = document.getElementById("sb-lb-stage");
  var lbTitle = document.getElementById("sb-lb-title");
  var lbCredit = document.getElementById("sb-lb-credit");
  var lbOriginal = document.getElementById("sb-lb-original");
  var lbPrev = document.getElementById("sb-lb-prev");
  var lbNext = document.getElementById("sb-lb-next");
  var lbBox = lb ? lb.querySelector(".sb-lb-box") : null;
  var lastFocus = null;
  var current = null;

  /* ---------- itens tocáveis ---------- */
  function items(){
    return Array.prototype.slice.call(
      document.querySelectorAll(".sb-video, .sb-vcard")
    );
  }
  function isVisible(el){
    if(el.hidden) return false;
    var group = el.closest(".sb-vgroup");
    return !(group && group.hidden);
  }
  /* Escopo por seção: Anterior/Próximo navega só entre os itens
     visíveis da mesma seção (show de SP ou Tour 2026). */
  function sectionOf(el){
    return el ? el.closest("#show-brasil, #tour-2026") : null;
  }
  function visibleItems(){
    var section = sectionOf(current);
    return items().filter(function(el){
      return isVisible(el) && (!section || sectionOf(el) === section);
    });
  }

  function metaOf(el){
    var titleEl = el.querySelector("h4, strong");
    var creditEl = el.querySelector(".sb-credit");
    var linkEl = el.querySelector('a[href^="http"]');
    var group = el.closest(".sb-vgroup");
    var tagsEl = el.querySelector(".tour-tags");
    var tags = tagsEl ? Array.prototype.map.call(
      tagsEl.querySelectorAll(".tour-tag"),
      function(t){ return t.textContent.trim(); }).join(" · ") : "";
    var credit = creditEl ? creditEl.textContent.trim() : "";
    return {
      title: titleEl ? titleEl.textContent.trim() : "Vídeo do show",
      credit: tags ? (credit ? credit + " — " + tags : tags) : credit,
      original: el.tagName === "A" ? el.href : (linkEl ? linkEl.href : "#"),
      source: el.getAttribute("data-source") ||
        (group ? group.getAttribute("data-source") : ""),
      vertical: el.getAttribute("data-format") === "vertical"
    };
  }

  function embedUrl(el, meta){
    var yt = el.getAttribute("data-youtube");
    var dm = el.getAttribute("data-dailymotion");
    if(yt) return "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&playsinline=1";
    if(dm) return "https://www.dailymotion.com/embed/video/" + dm + "?autoplay=1";
    var url = meta.original;
    if(meta.source === "instagram") return url.replace(/\/?$/, "/") + "embed/";
    if(meta.source === "threads") return url.replace(/\/?$/, "") + "/embed";
    if(meta.source === "facebook"){
      var plugin = /\/posts\/|\/permalink\//.test(url) ? "post" : "video";
      return "https://www.facebook.com/plugins/" + plugin + ".php?href=" +
        encodeURIComponent(url) + "&show_text=false&width=430";
    }
    return url;
  }

  /* ---------- lightbox ---------- */
  function openLightbox(el){
    if(!lb) return;
    var meta = metaOf(el);
    current = el;
    lastFocus = document.activeElement;
    if(window.SLAYER_PAUSE_AUDIO) window.SLAYER_PAUSE_AUDIO();
    if(typeof VideoPlayer !== "undefined" && VideoPlayer.isOpen()) VideoPlayer.close();

    lbOriginal.style.display = "";
    lbBox.classList.remove("is-photo");
    lbTitle.textContent = meta.title;
    lbCredit.textContent = meta.credit;
    lbOriginal.href = meta.original;
    lbBox.classList.toggle("is-vertical", meta.vertical);

    stage.innerHTML = "";
    var mp4 = el.getAttribute("data-mp4");
    if(mp4){
      /* Arquivo próprio da fonte (Bogotá Suena): toca aqui mesmo. */
      var video = document.createElement("video");
      video.src = mp4;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.title = meta.title + (meta.credit ? " — " + meta.credit : "");
      stage.appendChild(video);
    } else {
      var iframe = document.createElement("iframe");
      iframe.src = embedUrl(el, meta);
      iframe.title = meta.title + (meta.credit ? " — " + meta.credit : "");
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      stage.appendChild(iframe);
    }

    lb.hidden = false;
    document.documentElement.style.overflow = "hidden";
    updateNav();
    var closeBtn = lb.querySelector(".sb-lb-close");
    if(closeBtn) closeBtn.focus();
  }

  function closeLightbox(){
    if(!lb || lb.hidden) return;
    stage.innerHTML = "";
    lb.hidden = true;
    current = null;
    document.documentElement.style.overflow = "";
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(dir){
    var list = visibleItems();
    var i = list.indexOf(current);
    if(i === -1) return;
    var next = list[i + dir];
    if(next) openLightbox(next);
  }
  function updateNav(){
    var list = visibleItems();
    var i = list.indexOf(current);
    if(lbPrev) lbPrev.disabled = i <= 0;
    if(lbNext) lbNext.disabled = i === -1 || i >= list.length - 1;
  }

  /* ---------- fotos ampliáveis (mesmo lightbox, com crédito) ----------
     Clique delegado no documento: qualquer .photo-btn (hero do show,
     fotos da noite, história, arquivo) abre o lightbox com a foto
     grande, o crédito do fotógrafo e o link da publicação original. */
  function openPhoto(btn){
    if(!lb) return;
    var img = btn.querySelector("img");
    var fig = btn.closest("figure");
    var cap = fig ? fig.querySelector("figcaption") : null;
    var creditEl = cap ? cap.querySelector(".sb-credit") : null;
    var linkEl = cap ? cap.querySelector('a[href^="http"]') : null;
    current = null;
    lastFocus = document.activeElement;
    if(window.SLAYER_PAUSE_AUDIO) window.SLAYER_PAUSE_AUDIO();
    if(typeof VideoPlayer !== "undefined" && VideoPlayer.isOpen()) VideoPlayer.close();
    lbTitle.textContent = img ? img.alt : "Foto";
    lbCredit.textContent = creditEl ? creditEl.textContent.trim() : (cap ? cap.textContent.trim() : "");
    lbOriginal.href = linkEl ? linkEl.href : "#";
    lbOriginal.style.display = linkEl ? "" : "none";
    lbBox.classList.remove("is-vertical");
    lbBox.classList.add("is-photo");
    stage.innerHTML = "";
    var big = document.createElement("img");
    big.src = img ? img.getAttribute("src") : "";
    big.alt = img ? img.alt : "";
    big.className = "sb-lb-photo";
    stage.appendChild(big);
    lb.hidden = false;
    document.documentElement.style.overflow = "hidden";
    if(lbPrev) lbPrev.disabled = true;
    if(lbNext) lbNext.disabled = true;
    var closeBtn = lb.querySelector(".sb-lb-close");
    if(closeBtn) closeBtn.focus();
  }
  document.addEventListener("click", function(ev){
    var btn = ev.target && ev.target.closest ? ev.target.closest(".photo-btn") : null;
    if(btn) openPhoto(btn);
  });

  items().forEach(function(el){
    var target = el.classList.contains("sb-vcard") ? el : el.querySelector(".sb-video-btn");
    if(!target) return;
    target.addEventListener("click", function(ev){
      ev.preventDefault();
      openLightbox(el);
    });
  });

  if(lb){
    Array.prototype.forEach.call(lb.querySelectorAll("[data-lb-close]"), function(el){
      el.addEventListener("click", closeLightbox);
    });
    if(lbPrev) lbPrev.addEventListener("click", function(){ step(-1); });
    if(lbNext) lbNext.addEventListener("click", function(){ step(1); });
    document.addEventListener("keydown", function(ev){
      if(lb.hidden) return;
      if(ev.key === "Escape") closeLightbox();
      else if(ev.key === "ArrowLeft") step(-1);
      else if(ev.key === "ArrowRight") step(1);
    });
  }

  /* ---------- carrosséis verticais ---------- */
  var carousels = Array.prototype.slice.call(document.querySelectorAll("[data-carousel]"));
  function updateArrows(car){
    var track = car.querySelector(".sb-track");
    var prev = car.querySelector(".sb-car-prev");
    var next = car.querySelector(".sb-car-next");
    if(!track) return;
    var max = track.scrollWidth - track.clientWidth - 4;
    if(prev) prev.disabled = track.scrollLeft <= 4;
    if(next) next.disabled = track.scrollLeft >= max;
    var counter = car.querySelector(".sb-car-count");
    var bar = car.querySelector(".sb-car-bar i");
    var visible = Array.prototype.filter.call(track.children, function(c){ return !c.hidden; });
    if(counter && visible.length){
      var first = 0;
      visible.forEach(function(c, i){
        if(c.offsetLeft - track.offsetLeft <= track.scrollLeft + 8) first = i;
      });
      counter.textContent = (first + 1) + " / " + visible.length;
    }
    if(bar) bar.style.width = (max > 0 ? Math.min(100, (track.scrollLeft / max) * 100) : 100) + "%";
  }
  carousels.forEach(function(car){
    var track = car.querySelector(".sb-track");
    var prev = car.querySelector(".sb-car-prev");
    var next = car.querySelector(".sb-car-next");
    if(!track) return;
    var meta = document.createElement("div");
    meta.className = "sb-car-meta";
    meta.innerHTML = '<span class="sb-car-bar" aria-hidden="true"><i></i></span><span class="sb-car-count" aria-hidden="true"></span>';
    car.appendChild(meta);
    function page(dir){
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollBy({ left: dir * Math.max(track.clientWidth * 0.85, 240), behavior: reduced ? "auto" : "smooth" });
    }
    if(prev) prev.addEventListener("click", function(){ page(-1); });
    if(next) next.addEventListener("click", function(){ page(1); });
    track.addEventListener("scroll", function(){ updateArrows(car); }, { passive: true });
    updateArrows(car);
  });
  window.addEventListener("resize", function(){
    carousels.forEach(updateArrows);
  });

  /* ---------- filtros com escopo por seção ----------
     Show de SP: fonte + banda. Tour 2026: país + banda.
     Cada seção filtra só os próprios itens/grupos/carrosséis. */
  function itemSource(item){
    if(item.getAttribute("data-source")) return item.getAttribute("data-source");
    var group = item.closest(".sb-vgroup");
    return group ? group.getAttribute("data-source") : "";
  }
  function setupFilters(sectionId, statusId){
    var section = document.getElementById(sectionId);
    if(!section) return;
    var status = document.getElementById(statusId);
    var state = { source: "todas", country: "todos", band: "todas" };
    var groups = Array.prototype.slice.call(section.querySelectorAll(".sb-vgroup"));

    function apply(){
      closeLightbox();
      var visible = 0;
      groups.forEach(function(group){
        var groupItems = group.querySelectorAll(".sb-video, .sb-vcard");
        var groupVisible = 0;
        Array.prototype.forEach.call(groupItems, function(item){
          var sourceOk = state.source === "todas" || itemSource(item) === state.source;
          var countryOk = state.country === "todos" ||
            item.getAttribute("data-country") === state.country;
          var bands = (item.getAttribute("data-band") || "").split(" ");
          var bandOk = state.band === "todas" || bands.indexOf(state.band) !== -1;
          var show = sourceOk && countryOk && bandOk;
          item.hidden = !show;
          if(show) groupVisible++;
        });
        /* Subgrupos (horizontais/verticais da tour) somem se vazios. */
        Array.prototype.forEach.call(
          group.querySelectorAll(".tour-subgroup"), function(sub){
            var any = Array.prototype.some.call(
              sub.querySelectorAll(".sb-video, .sb-vcard"),
              function(item){ return !item.hidden; });
            sub.hidden = !any;
          });
        group.hidden = groupVisible === 0;
        visible += groupVisible;
      });
      Array.prototype.forEach.call(
        section.querySelectorAll("[data-carousel]"), function(car){
          var track = car.querySelector(".sb-track");
          if(track) track.scrollLeft = 0;
          updateArrows(car);
        });
      if(status){
        var filtered = state.source !== "todas" || state.country !== "todos" ||
          state.band !== "todas";
        status.textContent = !filtered ? ""
          : visible + (visible === 1 ? " registro exibido." : " registros exibidos.");
      }
    }

    function wire(attr, key){
      var btns = Array.prototype.slice.call(
        section.querySelectorAll("[" + attr + "]"));
      btns.forEach(function(btn){
        btn.addEventListener("click", function(){
          btns.forEach(function(b){
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          state[key] = btn.getAttribute(attr);
          apply();
        });
      });
    }
    wire("data-filter-source", "source");
    wire("data-filter-country", "country");
    wire("data-filter-band", "band");
  }
  setupFilters("show-brasil", "sb-filter-status");
  setupFilters("tour-2026", "tour-filter-status");
})();
