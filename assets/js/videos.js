/* ============================================================
   SLAYER — videos.js
   Videoclipes oficiais incorporados: os IDs do YouTube e o
   módulo VideoPlayer, que abre o clipe dentro da própria faixa
   da tracklist (mesmo modelo do site do Pantera).
   ============================================================ */
"use strict";

  /* ===== VIDEOCLIPES (YouTube) =====
     Vídeos do canal oficial da banda (Slayer / SlayerVEVO), mais os IDs
     indicados pelo dono do site (ex.: "Dittohead", yCCRHVPgDHg).
     Chave: "Álbum|Faixa" -> ID do vídeo no YouTube. Faixas sem entrada
     aqui não têm videoclipe e não mostram o selo de vídeo.
     ("Stain of Mind" e "Beauty Through Order" têm clipe, mas ele não
     está no canal oficial, por isso ficam de fora.) */
  var OFFICIAL_VIDEOS = {
    "Seasons in the Abyss|War Ensemble": "jqnC54vbUbU",
    "Seasons in the Abyss|Seasons in the Abyss": "DECp8LKurKs",
    "Divine Intervention|Dittohead": "yCCRHVPgDHg",
    "Divine Intervention|Serenity in Murder": "SiupR-aRO4A",
    "Undisputed Attitude|I Hate You": "mjmjVL-E500",
    "God Hates Us All|Bloodline": "WfKUWvVCwvE",
    "Christ Illusion|Eyes of the Insane": "FhwRunMCNAo",
    "World Painted Blood|World Painted Blood": "_wRH9esYgnk",
    "Repentless|Repentless": "yjb0j9l1sz4",
    "Repentless|You Against You": "2zhi3FmTUFg",
    "Repentless|Pride in Prejudice": "eF5iMLldBzE"
  };

  /* ===== MÓDULO video-player — videoclipes oficiais incorporados =====
     Mesmo modelo do site do Pantera: YouTube IFrame Player API via
     youtube-nocookie.com; o iframe só é criado após o clique. Um vídeo
     por vez; abrir um vídeo pausa o áudio global e fechar o vídeo NÃO
     retoma o áudio automaticamente. O painel (.video-panel) fica dentro
     da própria faixa, logo abaixo da linha da faixa — nunca numa linha
     separada da tracklist e nunca num iframe fixo na galeria. */
  var VideoPlayer = (function(){
    var ytApiPromise = null;
    var ytPlayer = null;
    var openKey = null;
    function loadYtApi(){
      if(window.YT && window.YT.Player) return Promise.resolve(window.YT);
      if(ytApiPromise) return ytApiPromise;
      ytApiPromise = new Promise(function(resolve, reject){
        var prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function(){ if(prev) prev(); resolve(window.YT); };
        var s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        s.async = true;
        s.onerror = function(){ reject(new Error("youtube-api")); };
        document.head.appendChild(s);
      });
      return ytApiPromise;
    }
    function showUnavailable(panel){
      var frame = panel.querySelector(".video-frame");
      frame.innerHTML = "";
      var box = document.createElement("div");
      box.className = "video-unavailable";
      var strong = document.createElement("strong");
      strong.textContent = "Vídeo indisponível para exibição no site.";
      box.appendChild(strong);
      box.appendChild(document.createTextNode("O videoclipe oficial desta faixa ainda não foi configurado ou não permite incorporação."));
      frame.appendChild(box);
    }
    function close(){
      if(ytPlayer){ try { ytPlayer.destroy(); } catch(e){} ytPlayer = null; }
      var panels = document.querySelectorAll(".video-panel.open");
      Array.prototype.forEach.call(panels, function(p){
        p.classList.remove("open");
        var frame = p.querySelector(".video-frame");
        if(frame) frame.innerHTML = "";
        if(p.parentNode && p.parentNode.classList) p.parentNode.classList.remove("has-open-video");
      });
      Array.prototype.forEach.call(document.querySelectorAll('.tracklist .track-title[aria-expanded="true"]'), function(b){
        b.setAttribute("aria-expanded", "false");
      });
      openKey = null;
    }
    function open(key, panel, titleBtn){
      if(!panel) return;
      var videoId = OFFICIAL_VIDEOS[key] || "";
      var wasOpen = openKey === key && panel.classList.contains("open");
      close();
      if(wasOpen) return;
      if(window.SLAYER_PAUSE_AUDIO) window.SLAYER_PAUSE_AUDIO(); /* prioridade: o vídeo pausa o áudio global (hook definido em player.js) */
      openKey = key;
      panel.classList.add("open");
      if(panel.parentNode && panel.parentNode.classList) panel.parentNode.classList.add("has-open-video");
      if(titleBtn) titleBtn.setAttribute("aria-expanded", "true");
      var frame = panel.querySelector(".video-frame");
      if(!videoId){ showUnavailable(panel); return; }
      frame.innerHTML = "";
      var host = document.createElement("div");
      host.id = "yt-host-" + key.replace(/[^a-z0-9_-]/gi, "-");
      frame.appendChild(host);
      loadYtApi().then(function(YT){
        if(openKey !== key) return; /* foi fechado/trocado */
        ytPlayer = new YT.Player(host.id, {
          width: "100%", height: "100%",
          videoId: videoId,
          host: "https://www.youtube-nocookie.com",
          playerVars: { rel: 0, playsinline: 1 },
          events: {
            onError: function(){ showUnavailable(panel); },
            onReady: function(ev){ try { ev.target.playVideo(); } catch(e){} }
          }
        });
      }).catch(function(){ if(openKey === key) showUnavailable(panel); });
    }
    return { open: open, close: close, isOpen: function(){ return !!openKey; } };
  })();

window.VideoPlayer = VideoPlayer;
