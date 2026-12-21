/* ============================================================
   SLAYER — show-brasil.js
   Vídeos do show em São Paulo (17/12/2026): fachada com
   miniatura; o iframe do YouTube (nocookie) só é criado após
   o clique, um vídeo por vez, pausando o player global do
   topo. Se o vídeo estiver bloqueado, o card mantém o crédito
   e o link para assistir na publicação original.
   ============================================================ */
(function(){
  "use strict";
  var cards = Array.prototype.slice.call(document.querySelectorAll(".sb-video"));
  if(!cards.length) return;

  function closeOthers(except){
    cards.forEach(function(card){
      if(card === except) return;
      var frame = card.querySelector(".sb-frame");
      var btn = card.querySelector(".sb-video-btn");
      if(frame && frame.querySelector("iframe")){
        frame.innerHTML = "";
        frame.hidden = true;
      }
      if(btn) btn.hidden = false;
    });
  }

  cards.forEach(function(card){
    var btn = card.querySelector(".sb-video-btn");
    var frame = card.querySelector(".sb-frame");
    if(!btn || !frame) return;
    btn.addEventListener("click", function(){
      var id = card.getAttribute("data-youtube");
      if(!id) return;
      closeOthers(card);
      if(window.SLAYER_PAUSE_AUDIO) window.SLAYER_PAUSE_AUDIO();
      if(typeof VideoPlayer !== "undefined" && VideoPlayer.isOpen()) VideoPlayer.close();
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id +
        "?autoplay=1&rel=0&playsinline=1";
      iframe.title = btn.getAttribute("aria-label") || "Vídeo do show do Slayer em São Paulo";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.innerHTML = "";
      frame.appendChild(iframe);
      frame.hidden = false;
      btn.hidden = true;
    });
  });
})();
