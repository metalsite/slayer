/* ============================================================
   SLAYER — player.js
   Player global do topo (capa do álbum, play/pause, anterior,
   próximo, progresso, tempo, volume e avanço automático de
   faixa em faixa e de álbum em álbum, pulando os sem áudio),
   renderização da discografia a partir dos dados de
   discografia.js, contagem regressiva, linha do tempo,
   lista de videoclipes e animações de rolagem.
   Carregar depois de discografia.js e videos.js.
   ============================================================ */
(function(){
  "use strict";
  var revealEls = document.querySelectorAll(".reveal");
  function showAll(){ Array.prototype.forEach.call(revealEls,function(el){ el.classList.add("in"); }); }
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },{threshold:.08});
    Array.prototype.forEach.call(revealEls,function(el){ io.observe(el); });
    setTimeout(showAll,2500);
  } else { showAll(); }

  /* Show de 17/12/2026 já realizado: o hero mostra os números da noite,
     sem contagem regressiva. */

  var yearsBox = document.getElementById("years");
  var tlY = document.getElementById("tl-year"), tlT = document.getElementById("tl-title"), tlX = document.getElementById("tl-text"), tlF = document.getElementById("tl-source");
  timeline.forEach(function(item,i){
    var b = document.createElement("button");
    b.type = "button"; b.textContent = item.y; b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){ select(i); });
    yearsBox.appendChild(b);
  });
  function select(i){
    var item = timeline[i];
    tlY.textContent = item.y; tlT.textContent = item.t; tlX.textContent = item.x;
    if(tlF) tlF.textContent = item.f ? "Fonte: " + item.f : "";
    Array.prototype.forEach.call(yearsBox.children,function(b,j){
      b.setAttribute("aria-pressed", j===i ? "true" : "false");
    });
  }
  select(4); /* 1986 — Reign in Blood */

  var albBox = document.getElementById("albums");
  var alY = document.getElementById("al-year"), alT = document.getElementById("al-title"),
      alMeta = document.getElementById("al-meta"), alX = document.getElementById("al-text"),
      alCover = document.getElementById("al-cover"),
      alHead = document.getElementById("al-trackhead"), alTracks = document.getElementById("al-tracks"),
      alAudioSrc = document.getElementById("al-audiosrc");
  var currentCat = "estudio", currentIdx = -1, currentEra = "todas";
  function eraOf(a){ var y = parseInt(a.y, 10); return y <= 1991 ? "classica" : y <= 2001 ? "meio" : "final"; }

  /* ===== PLAYER GLOBAL (cabeçalho fixo) =====
     Um único elemento de áudio, fora das seções de conteúdo. Trocar de
     álbum, de aba ou rolar a página nunca recria nem para este player. */
  var audio = new Audio();
  audio.preload = "auto";
  audio.volume = 0.9;
  var nextAudio = new Audio();
  nextAudio.preload = "metadata";
  var hpBox = document.getElementById("hplayer"),
      hpCover = document.getElementById("hp-cover"),
      hpPlay = document.getElementById("hp-play"),
      hpPrev = document.getElementById("hp-prev"),
      hpNext = document.getElementById("hp-next"),
      hpTrack = document.getElementById("hp-track"),
      hpAlbum = document.getElementById("hp-album"),
      hpCur = document.getElementById("hp-cur"),
      hpDur = document.getElementById("hp-dur"),
      hpProgress = document.getElementById("hp-progress"),
      hpVolume = document.getElementById("hp-volume"),
      hpStatus = document.getElementById("hp-status");
  var queue = [], queuePos = -1, current = null;
  var wantPlay = false, isLoading = false, hasStarted = false;
  var primedSrc = "", loadedSrc = "", headerNote = "", scrubbing = false;
  var trackRows = [], displayedAlbumTitle = "";
  var ICON_PLAY = '<svg class="icon-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3.4v11H3.5zM9.1 2.5h3.4v11H9.1z"/></svg>';
  var ICON_LOADING = '<span class="spinner" aria-hidden="true"></span>';
  function setBtn(btn, state, title){
    btn.innerHTML = state === "pause" ? ICON_PAUSE : state === "loading" ? ICON_LOADING : ICON_PLAY;
    btn.setAttribute("aria-pressed", state === "play" ? "false" : "true");
    if(state === "loading") btn.setAttribute("aria-busy", "true");
    else btn.removeAttribute("aria-busy");
    var label = (state === "pause" ? "Pausar " : state === "loading" ? "Carregando " : "Ouvir ") + title;
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }
  function fmtTime(sec){
    if(!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    var m = Math.floor(sec / 60), r = sec % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }
  function parseDur(text){
    if(!text) return 0;
    var parts = String(text).split(":"), total = 0;
    for(var i = 0; i < parts.length; i++) total = total * 60 + (parseInt(parts[i], 10) || 0);
    return total;
  }
  function trackSrc(album, idx){
    var tr = album.tracks[idx];
    if(tr[2]) return tr[2];
    var info = archiveAudio[album.t];
    if(info && info.files && info.files[idx]) return info.base + info.files[idx];
    return null;
  }
  function buildQueue(albumIdx){
    var a = albums[albumIdx], q = [];
    (a.tracks || []).forEach(function(tr, idx){
      var src = trackSrc(a, idx);
      if(src) q.push({albumIdx: albumIdx, trackIdx: idx, title: tr[0],
                       album: a.t, cover: a.img, durationText: tr[1] || "", src: src});
    });
    return q;
  }
  function currentDuration(){
    if(current && loadedSrc === current.src && isFinite(audio.duration) && audio.duration > 0)
      return audio.duration;
    return current ? parseDur(current.durationText) : 0;
  }
  function setRangeFill(input){
    var min = parseFloat(input.min) || 0, max = parseFloat(input.max) || 100;
    var pct = max > min ? ((parseFloat(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty("--fill", pct + "%");
  }
  function updateHeader(){
    var playing = !!(current && wantPlay && !audio.paused);
    hpBox.classList.toggle("is-playing", playing);
    if(current){
      hpTrack.textContent = current.title;
      hpAlbum.textContent = current.album + (headerNote ? " · " + headerNote : "");
      hpTrack.title = current.title + " — " + current.album;
    } else {
      hpTrack.textContent = "Selecione uma faixa";
      hpAlbum.textContent = displayedAlbumTitle
        ? displayedAlbumTitle + " · áudio indisponível"
        : "Na discografia";
      hpTrack.title = "";
    }
    hpAlbum.title = hpAlbum.textContent;
    /* Capa no player: a do álbum da faixa atual; sem faixa selecionada,
       a do álbum aberto na discografia. */
    var coverSrc = current ? current.cover
                 : (currentIdx >= 0 && albums[currentIdx] ? albums[currentIdx].img : "");
    var coverAlbum = current ? current.album : displayedAlbumTitle;
    if(coverSrc && hpCover.getAttribute("src") !== coverSrc) hpCover.src = coverSrc;
    hpCover.alt = coverAlbum ? "Capa do álbum " + coverAlbum : "";
    var state = isLoading && wantPlay ? "loading" : playing || (wantPlay && current) ? "pause" : "play";
    hpPlay.innerHTML = state === "pause" ? ICON_PAUSE : state === "loading" ? ICON_LOADING : ICON_PLAY;
    var label = state === "pause" ? "Pausar" : state === "loading" ? "Carregando faixa" : "Tocar";
    if(current) label += ": " + current.title;
    hpPlay.setAttribute("aria-label", label);
    hpPlay.title = label;
    if(state === "loading") hpPlay.setAttribute("aria-busy", "true");
    else hpPlay.removeAttribute("aria-busy");
    var dur = currentDuration();
    var cur = current && loadedSrc === current.src ? audio.currentTime : 0;
    hpCur.textContent = fmtTime(cur);
    hpDur.textContent = fmtTime(dur);
    if(!scrubbing){
      hpProgress.value = dur > 0 ? Math.round((cur / dur) * 1000) : 0;
      setRangeFill(hpProgress);
    }
    hpProgress.setAttribute("aria-valuetext", fmtTime(cur) + " de " + fmtTime(dur));
  }
  function syncTrackUI(){
    var playing = !!(current && wantPlay && !audio.paused);
    trackRows.forEach(function(row){
      var isCurrent = !!(current && row.albumIdx === current.albumIdx && row.trackIdx === current.trackIdx);
      row.li.classList.toggle("is-current", isCurrent);
      row.li.classList.toggle("playing", isCurrent && playing);
      if(!isCurrent) row.li.style.removeProperty("--p");
      if(row.btn){
        var state = isCurrent && isLoading && wantPlay ? "loading"
                  : isCurrent && (playing || wantPlay) ? "pause" : "play";
        setBtn(row.btn, state, row.title);
      }
      if(row.titleBtn && !row.hasVideo){
        row.titleBtn.setAttribute("aria-label",
          (isCurrent && (playing || wantPlay) ? "Pausar " : "Ouvir ") + row.title);
      }
    });
    updateHeader();
  }
  function slowConnection(){
    var c = navigator.connection;
    return !!(c && (c.saveData || c.effectiveType === "slow-2g" || c.effectiveType === "2g"));
  }
  /* Aquece a faixa antes do clique (resolve o redirect do Archive.org e
     baixa o começo do MP3), sem nunca trocar a faixa já selecionada. */
  function primeTrack(src, full){
    if(!src) return;
    if(hasStarted && current && src !== current.src) return;
    if(wantPlay && !audio.paused) return;
    if(primedSrc === src){ if(full) audio.preload = "auto"; return; }
    primedSrc = src;
    audio.preload = full ? "auto" : "metadata";
    audio.src = src;
    loadedSrc = src;
    audio.load();
  }
  /* Próximo álbum da discografia (na ordem da lista) que tenha áudio,
     pulando faixas e álbuns sem fonte confirmada — sem inventar links.
     dir = 1 avança, dir = -1 volta. Null quando não há outro álbum. */
  function albumWithAudio(fromIdx, dir){
    for(var i = fromIdx + dir; i >= 0 && i < albums.length; i += dir){
      var q = buildQueue(i);
      if(q.length) return {albumIdx: i, queue: q};
    }
    return null;
  }
  function warmNext(){
    if(slowConnection()) return;
    var nxt = queue[queuePos + 1];
    if(!nxt && current){
      var nextAlbum = albumWithAudio(current.albumIdx, 1);
      if(nextAlbum) nxt = nextAlbum.queue[0];
    }
    if(nxt && nextAudio.src !== nxt.src){ nextAudio.src = nxt.src; nextAudio.load(); }
  }
  function playCurrent(){
    if(!current) return;
    hasStarted = true;
    headerNote = "";
    wantPlay = true;
    VideoPlayer.close(); /* vídeo e áudio nunca tocam juntos — mesmo modelo do Pantera */
    if(loadedSrc !== current.src || audio.error){
      primedSrc = current.src;
      loadedSrc = current.src;
      audio.preload = "auto";
      audio.src = current.src;
      audio.load();
    } else {
      audio.preload = "auto";
    }
    if(audio.ended) audio.currentTime = 0;
    isLoading = audio.readyState < 3;
    syncTrackUI();
    var p;
    try { p = audio.play(); } catch(e) { p = null; }
    if(p && p.catch) p.catch(function(){
      if(wantPlay && audio.paused){ wantPlay = false; isLoading = false; syncTrackUI(); }
    });
  }
  function pauseAudio(){
    wantPlay = false;
    isLoading = false;
    audio.pause();
    syncTrackUI();
  }
  function toggleHeader(){
    if(!current){
      hpStatus.textContent = "Áudio indisponível para este álbum.";
      updateHeader();
      return;
    }
    if(audio.paused) playCurrent();
    else pauseAudio();
  }
  function playQueueAt(pos){
    if(pos < 0 || pos >= queue.length) return;
    queuePos = pos;
    current = queue[pos];
    hpStatus.textContent = "Tocando " + current.title + ", de " + current.album + ".";
    playCurrent();
    syncTrackUI();
  }
  function selectTrack(albumIdx, trackIdx){
    if(current && current.albumIdx === albumIdx && current.trackIdx === trackIdx && hasStarted){
      toggleHeader();
      return;
    }
    queue = buildQueue(albumIdx);
    for(var i = 0; i < queue.length; i++){
      if(queue[i].trackIdx === trackIdx){ playQueueAt(i); return; }
    }
  }
  /* Troca para outro álbum com áudio e toca a faixa indicada, abrindo
     esse álbum na discografia (sem rolar a página) para o destaque da
     faixa acompanhar a reprodução. */
  function playAlbumAt(found, pos){
    queue = found.queue;
    queuePos = pos;
    current = queue[pos];
    if(currentCat !== albums[found.albumIdx].cat){
      currentCat = albums[found.albumIdx].cat;
      Array.prototype.forEach.call(document.querySelectorAll("#tabs button"), function(b){
        var on = b.getAttribute("data-cat") === currentCat;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
    }
    pick(found.albumIdx);
    hpStatus.textContent = "Tocando " + current.title + ", de " + current.album + ".";
    playCurrent();
    syncTrackUI();
  }
  function nextTrack(auto){
    if(!current) return;
    if(queuePos + 1 < queue.length){ playQueueAt(queuePos + 1); return; }
    /* Fim do álbum: segue para o próximo álbum com áudio da discografia.
       No último álbum com áudio, para — sem inventar faixa nem link. */
    var nextAlbum = albumWithAudio(current.albumIdx, 1);
    if(nextAlbum){ playAlbumAt(nextAlbum, 0); return; }
    wantPlay = false;
    isLoading = false;
    hpStatus.textContent = auto
      ? "Fim de " + current.album + ", o último álbum com áudio da discografia."
      : "Não há próximo álbum com áudio depois de " + current.album + ".";
    syncTrackUI();
  }
  function prevTrack(){
    if(!current) return;
    if(loadedSrc === current.src && audio.currentTime > 3){
      audio.currentTime = 0;
      syncTrackUI();
      return;
    }
    if(queuePos > 0){ playQueueAt(queuePos - 1); return; }
    var prevAlbum = albumWithAudio(current.albumIdx, -1);
    if(prevAlbum){ playAlbumAt(prevAlbum, prevAlbum.queue.length - 1); return; }
    if(loadedSrc === current.src) audio.currentTime = 0;
    syncTrackUI();
  }
  audio.addEventListener("playing", function(){
    isLoading = false;
    warmNext();
    syncTrackUI();
  });
  audio.addEventListener("waiting", function(){
    if(wantPlay){ isLoading = true; syncTrackUI(); }
  });
  audio.addEventListener("canplay", function(){
    if(isLoading && !audio.paused) isLoading = false;
    syncTrackUI();
  });
  audio.addEventListener("pause", function(){ syncTrackUI(); });
  audio.addEventListener("loadedmetadata", function(){ updateHeader(); });
  audio.addEventListener("durationchange", function(){ updateHeader(); });
  audio.addEventListener("ended", function(){ nextTrack(true); });
  audio.addEventListener("error", function(){
    if(loadedSrc && current && loadedSrc === current.src && hasStarted){
      wantPlay = false;
      isLoading = false;
      headerNote = "áudio indisponível";
      hpStatus.textContent = "Áudio indisponível: " + current.title + ".";
      syncTrackUI();
    }
  });
  audio.addEventListener("timeupdate", function(){
    if(current && loadedSrc === current.src && audio.duration){
      trackRows.forEach(function(row){
        if(row.albumIdx === current.albumIdx && row.trackIdx === current.trackIdx)
          row.li.style.setProperty("--p", audio.currentTime / audio.duration);
      });
    }
    if(!scrubbing) updateHeader();
  });
  /* Hook usado pelo videos.js: abrir um videoclipe pausa o áudio global. */
  window.SLAYER_PAUSE_AUDIO = function(){ if(wantPlay && !audio.paused) pauseAudio(); };
  hpPlay.addEventListener("click", toggleHeader);
  hpNext.addEventListener("click", function(){ nextTrack(false); });
  hpPrev.addEventListener("click", prevTrack);
  hpProgress.addEventListener("input", function(){
    scrubbing = true;
    setRangeFill(hpProgress);
    var dur = currentDuration();
    var target = dur > 0 ? (parseFloat(hpProgress.value) / 1000) * dur : 0;
    hpCur.textContent = fmtTime(target);
    hpProgress.setAttribute("aria-valuetext", fmtTime(target) + " de " + fmtTime(dur));
    if(current && loadedSrc === current.src && isFinite(audio.duration) && audio.duration > 0)
      audio.currentTime = target;
  });
  hpProgress.addEventListener("change", function(){
    scrubbing = false;
    updateHeader();
  });
  hpVolume.addEventListener("input", function(){
    audio.volume = parseFloat(hpVolume.value) / 100;
    setRangeFill(hpVolume);
  });
  setRangeFill(hpVolume);
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && typeof VideoPlayer !== "undefined" && VideoPlayer.isOpen()){ VideoPlayer.close(); return; }
    if(e.code !== "Space" && e.key !== " ") return;
    var t = e.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : "";
    if(tag === "input" || tag === "textarea" || tag === "select" ||
       tag === "button" || tag === "a" || (t && t.isContentEditable)) return;
    e.preventDefault();
    toggleHeader();
  });

  function renderGrid(){
    albBox.innerHTML = "";
    var shown = 0;
    albums.forEach(function(a,i){
      if(a.cat !== currentCat) return;
      if(currentEra !== "todas" && eraOf(a) !== currentEra) return;
      shown++;
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", i===currentIdx ? "true" : "false");
      b.setAttribute("aria-label", a.t + " (" + a.y + "), " + a.label + " — abrir a tracklist");
      var wrap = document.createElement("span"); wrap.className = "coverwrap";
      var img = document.createElement("img");
      img.src = a.img;
      img.alt = "Capa oficial do álbum " + a.t + " (" + a.y + "), do Slayer";
      img.loading = "lazy"; img.width = 500; img.height = 500;
      img.addEventListener("error",function(){ wrap.classList.add("noimg"); img.remove(); });
      var fb = document.createElement("span"); fb.className = "fallback"; fb.textContent = a.t;
      wrap.appendChild(img); wrap.appendChild(fb);
      var playable = (a.tracks || []).filter(function(tr, ti){ return !!trackSrc(a, ti); }).length;
      var hasClip = (a.tracks || []).some(function(tr){ return !!OFFICIAL_VIDEOS[a.t + "|" + tr[0]]; });
      var badges = document.createElement("span"); badges.className = "cover-badges";
      var b1 = document.createElement("span");
      b1.className = "cover-badge" + (playable ? "" : " muted");
      b1.textContent = playable ? "▶ " + playable + "/" + a.tracks.length + " áudio" : "sem áudio";
      badges.appendChild(b1);
      if(hasClip){
        var b2 = document.createElement("span");
        b2.className = "cover-badge video";
        b2.textContent = "▶ vídeo";
        badges.appendChild(b2);
      }
      wrap.appendChild(badges);
      var y = document.createElement("span"); y.className = "y"; y.textContent = a.y;
      var t = document.createElement("span"); t.className = "t"; t.textContent = a.t;
      var l = document.createElement("span"); l.className = "label"; l.textContent = a.label;
      b.appendChild(wrap); b.appendChild(y); b.appendChild(t); b.appendChild(l);
      b.addEventListener("click",function(){ pick(i, true); });
      albBox.appendChild(b);
    });
    var eraStatus = document.getElementById("era-status");
    if(eraStatus) eraStatus.textContent = currentEra === "todas" ? "" :
      shown === 0 ? "Nenhum álbum desta categoria nesta era — troque a era ou a categoria." :
      shown + (shown === 1 ? " álbum nesta era." : " álbuns nesta era.");
  }
  function pick(i, scrollToTracklist){
    /* Trocar de álbum/aba NÃO interrompe a reprodução: o player vive no
       cabeçalho, fora desta seção. Só o videoclipe aberto é fechado,
       porque ele fica dentro da tracklist que será redesenhada. */
    VideoPlayer.close();
    currentIdx = i;
    var a = albums[i];
    displayedAlbumTitle = a.t;
    alY.textContent = a.y; alT.textContent = a.t; alX.textContent = a.x;
    alMeta.innerHTML = "";
    var strong = document.createElement("strong"); strong.textContent = a.kind;
    alMeta.appendChild(strong);
    alMeta.appendChild(document.createTextNode(" · Gravadora: " + a.label));
    alCover.src = a.img;
    alCover.alt = "Capa oficial do álbum " + a.t + " (" + a.y + "), do Slayer";
    alTracks.innerHTML = "";
    trackRows = [];
    var audioInfo = archiveAudio[a.t];
    var playableCount = 0;
    if(a.tracks && a.tracks.length){
      alHead.textContent = "Tracklist — " + a.tracks.length + " faixas";
      var albumHasAudio = a.tracks.some(function(tr, idx){ return !!trackSrc(a, idx); });
      a.tracks.forEach(function(tr, idx){
        var li = document.createElement("li");
        var src = trackSrc(a, idx);
        var videoId = OFFICIAL_VIDEOS[a.t + "|" + tr[0]] || null;
        var btn = null;
        if(src){
          playableCount++;
          btn = document.createElement("button");
          btn.type = "button"; btn.className = "play-btn";
          setBtn(btn, "play", tr[0]);
          btn.addEventListener("click", function(){ selectTrack(i, idx); });
          btn.addEventListener("pointerenter", function(){ primeTrack(src, true); });
          btn.addEventListener("pointerdown", function(){ primeTrack(src, true); });
          btn.addEventListener("touchstart", function(){ primeTrack(src, true); }, {passive: true});
          btn.addEventListener("focus", function(){ primeTrack(src, false); });
          li.appendChild(btn);
        } else if(audioInfo && audioInfo.files){
          var spacer = document.createElement("span");
          spacer.className = "play-spacer";
          spacer.setAttribute("aria-hidden", "true");
          li.appendChild(spacer);
        }
        var titleBtn = null;
        var videoPanel = null;
        if(videoId){
          titleBtn = document.createElement("button");
          titleBtn.type = "button";
          titleBtn.className = "track-title";
          titleBtn.setAttribute("aria-expanded", "false");
          titleBtn.setAttribute("aria-label",
            "Assistir ao videoclipe oficial de " + tr[0] + " incorporado nesta página");
          titleBtn.textContent = tr[0];
          li.appendChild(titleBtn);
          var badge = document.createElement("button");
          badge.type = "button";
          badge.className = "chip chip-video";
          badge.setAttribute("aria-label", "Assistir ao videoclipe oficial de " + tr[0]);
          badge.textContent = "▶ vídeo";
          li.appendChild(badge);
          /* Painel do vídeo dentro da própria faixa — mesmo modelo do Pantera */
          videoPanel = document.createElement("div");
          videoPanel.className = "video-panel";
          videoPanel.setAttribute("role", "region");
          videoPanel.setAttribute("aria-label", "Videoclipe oficial de " + tr[0]);
          var vpHead = document.createElement("div");
          vpHead.className = "video-panel-head";
          var vpStrong = document.createElement("strong");
          vpStrong.textContent = "▶ " + tr[0] + " — videoclipe oficial";
          var vpClose = document.createElement("button");
          vpClose.type = "button";
          vpClose.className = "video-close";
          vpClose.setAttribute("aria-label", "Fechar o vídeo de " + tr[0]);
          vpClose.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg>';
          vpClose.addEventListener("click", function(){ VideoPlayer.close(); });
          vpHead.appendChild(vpStrong);
          vpHead.appendChild(vpClose);
          var vpFrame = document.createElement("div");
          vpFrame.className = "video-frame";
          videoPanel.appendChild(vpHead);
          videoPanel.appendChild(vpFrame);
          (function(panelEl, btnEl, chipEl, key){
            btnEl.addEventListener("click", function(){ VideoPlayer.open(key, panelEl, btnEl); });
            chipEl.addEventListener("click", function(){ VideoPlayer.open(key, panelEl, btnEl); });
          })(videoPanel, titleBtn, badge, a.t + "|" + tr[0]);
        } else if(src){
          titleBtn = document.createElement("button");
          titleBtn.type = "button";
          titleBtn.className = "track-title";
          titleBtn.textContent = tr[0];
          titleBtn.setAttribute("aria-label", "Ouvir " + tr[0]);
          titleBtn.addEventListener("click", function(){ selectTrack(i, idx); });
          li.appendChild(titleBtn);
        } else {
          var name = document.createElement("span");
          name.className = "track-title";
          name.textContent = tr[0];
          li.appendChild(name);
        }
        if(!src && albumHasAudio){
          /* Faixa sem áudio confirmado num álbum que tem áudio (ex.:
             "Sick Boy"): aviso honesto no lugar do botão de play.
             Álbum inteiro sem áudio recebe o aviso único abaixo da
             tracklist, sem repetir o selo em todas as faixas. */
          li.classList.add("no-audio");
          var noAudio = document.createElement("span");
          noAudio.className = "chip chip-noaudio";
          noAudio.textContent = "Áudio indisponível";
          li.appendChild(noAudio);
        }
        var eq = document.createElement("span");
        eq.className = "eq";
        eq.setAttribute("aria-hidden", "true");
        eq.innerHTML = "<i></i><i></i><i></i>";
        li.appendChild(eq);
        if(tr[1]){
          var sm = document.createElement("small"); sm.textContent = tr[1]; li.appendChild(sm);
        }
        if(videoPanel) li.appendChild(videoPanel);
        alTracks.appendChild(li);
        trackRows.push({li: li, btn: btn, titleBtn: titleBtn, panel: videoPanel, hasVideo: !!videoId,
                        albumIdx: i, trackIdx: idx, title: tr[0]});
      });
    } else {
      alHead.textContent = a.note || "";
    }
    var albumPlayBtn = document.getElementById("album-play");
    if(albumPlayBtn){
      var q = buildQueue(i);
      albumPlayBtn.hidden = !q.length;
      albumPlayBtn.onclick = function(){
        queue = buildQueue(i);
        if(queue.length) playQueueAt(0);
      };
    }
    alAudioSrc.innerHTML = "";
    if(audioInfo && audioInfo.item && playableCount){
      alAudioSrc.appendChild(document.createTextNode("Áudio via "));
      var srcLink = document.createElement("a");
      srcLink.href = audioInfo.item;
      srcLink.target = "_blank";
      srcLink.rel = "noopener";
      srcLink.textContent = "Archive.org";
      alAudioSrc.appendChild(srcLink);
      alAudioSrc.appendChild(document.createTextNode("."));
    } else if(a.tracks && a.tracks.length){
      alAudioSrc.textContent = "Áudio indisponível para este álbum.";
    }
    if(!hasStarted){
      queue = buildQueue(i);
      if(queue.length){
        queuePos = 0;
        current = queue[0];
        headerNote = "";
        if(!slowConnection()) primeTrack(current.src, false);
      } else {
        queuePos = -1;
        current = null;
      }
    }
    syncTrackUI();
    renderGrid();
    /* Clique numa capa: desce suavemente até a tracklist do álbum e
       destaca o painel (scroll-margin no CSS impede o cabeçalho fixo
       de cobrir o título). Não começa a tocar sozinho. */
    if(scrollToTracklist){
      var panel = document.getElementById("album-panel");
      if(panel){
        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        panel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        panel.classList.remove("flash");
        void panel.offsetWidth;
        panel.classList.add("flash");
        setTimeout(function(){ panel.classList.remove("flash"); }, 1700);
        var heading = document.getElementById("al-heading");
        if(heading) heading.focus({ preventScroll: true });
      }
    }
  }
  var tabBtns = document.querySelectorAll("#tabs button");
  function activateTab(btn, focusIt){
    currentCat = btn.getAttribute("data-cat");
    Array.prototype.forEach.call(tabBtns,function(b){
      var on = b===btn;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    var grid = document.getElementById("albums");
    if(grid) grid.setAttribute("aria-labelledby", btn.id);
    var first = -1;
    albums.forEach(function(a,i){
      if(first<0 && a.cat===currentCat && (currentEra==="todas" || eraOf(a)===currentEra)) first = i;
    });
    if(first>=0) pick(first);
    if(focusIt) btn.focus();
  }
  Array.prototype.forEach.call(tabBtns,function(btn, idx){
    btn.addEventListener("click",function(){ activateTab(btn, false); });
    btn.addEventListener("keydown",function(e){
      var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if(!dir) return;
      e.preventDefault();
      var next = tabBtns[(idx + dir + tabBtns.length) % tabBtns.length];
      activateTab(next, true);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-era]"),function(btn){
    btn.addEventListener("click",function(){
      currentEra = btn.getAttribute("data-era");
      Array.prototype.forEach.call(document.querySelectorAll("[data-era]"),function(b){
        b.setAttribute("aria-pressed", b===btn ? "true" : "false");
      });
      renderGrid();
    });
  });
  pick(2);

  /* Faixa de abertura escolhida pelo dono do site: "Raining Blood".
     Ela já entra selecionada no player do topo (capa, álbum e destaque
     na tracklist de Reign in Blood). Como os navegadores bloqueiam
     autoplay com som, a reprodução começa no primeiro clique/toque do
     visitante em qualquer lugar da página — uma única vez por visita.
     Se esse primeiro clique for num botão de play, num vídeo ou num
     controle do player, a escolha do visitante prevalece e nada é
     forçado depois; pausar também nunca reinicia a faixa sozinho. */
  (function armOpeningTrack(){
    var albumIdx = -1, pos = -1, openingQueue = null;
    albums.forEach(function(a, i){ if(a.t === "Reign in Blood") albumIdx = i; });
    if(albumIdx < 0) return;
    openingQueue = buildQueue(albumIdx);
    openingQueue.forEach(function(item, i){ if(item.title === "Raining Blood") pos = i; });
    if(pos < 0) return;
    queue = openingQueue;
    queuePos = pos;
    current = queue[pos];
    headerNote = "";
    if(!slowConnection()) primeTrack(current.src, false);
    syncTrackUI();
    var consumed = false;
    function firstInteraction(e){
      if(consumed) return;
      if(e.type === "pointerdown" && e.button > 0) return;
      consumed = true;
      document.removeEventListener("pointerdown", firstInteraction, true);
      document.removeEventListener("touchstart", firstInteraction, true);
      document.removeEventListener("click", firstInteraction, true);
      var t = e.target;
      var visitorChoice = !!(t && t.closest &&
        t.closest("#hplayer, .play-btn, .track-title, .clip-btn, .chip-video, .video-panel, .sb-video-btn, .sb-vcard, .photo-btn, .hino-btn, .story-play, .story-toggle, #album-play, #reign-play, #reign-open"));
      if(visitorChoice || hasStarted || wantPlay || !audio.paused) return;
      queue = openingQueue;
      queuePos = pos;
      current = queue[pos];
      hpStatus.textContent = "Tocando " + current.title + ", de " + current.album + ".";
      playCurrent();
      syncTrackUI();
    }
    /* pointerdown/touchstart cobrem toque e sliders do player (que nem
       sempre geram click); click cobre teclado e navegadores antigos. */
    document.addEventListener("pointerdown", firstInteraction, true);
    document.addEventListener("touchstart", firstInteraction, true);
    document.addEventListener("click", firstInteraction, true);
  })();

  /* Hinos essenciais, histórias das músicas e banner Reign in Blood:
     play direto no player global do topo. */
  function playByName(albumTitle, trackTitle){
    var ai = -1, ti = -1;
    albums.forEach(function(a, i){ if(a.t === albumTitle) ai = i; });
    if(ai < 0) return;
    (albums[ai].tracks || []).forEach(function(tr, j){ if(tr[0] === trackTitle) ti = j; });
    if(ti >= 0) selectTrack(ai, ti);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".hino-btn, .story-play"), function(btn){
    btn.addEventListener("click", function(){
      playByName(btn.getAttribute("data-album"), btn.getAttribute("data-track"));
    });
  });

  /* Histórias das músicas: botão expansível de verdade (aria-expanded +
     corpo ocultável). No HTML o texto vem aberto (sem JS, lê-se tudo);
     aqui recolhe e o clique no título expande/recolhe cada história. */
  Array.prototype.forEach.call(document.querySelectorAll(".story"), function(story){
    var toggle = story.querySelector(".story-toggle");
    var body = story.querySelector(".story-body");
    if(!toggle || !body) return;
    body.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function(){
      var open = body.hidden;
      body.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      story.classList.toggle("open", open);
    });
  });
  var reignPlay = document.getElementById("reign-play");
  if(reignPlay) reignPlay.addEventListener("click", function(){
    playByName("Reign in Blood", "Angel of Death");
  });
  var reignOpen = document.getElementById("reign-open");
  if(reignOpen) reignOpen.addEventListener("click", function(){
    var ai = -1;
    albums.forEach(function(a, i){ if(a.t === "Reign in Blood") ai = i; });
    if(ai < 0) return;
    if(currentCat !== "estudio"){
      var tab = document.getElementById("tab-estudio");
      if(tab) activateTab(tab, false);
    }
    pick(ai, true);
  });

  /* Videoclipes: lista de atalhos que abre o álbum e expande o vídeo na
     tracklist — mesmo modelo do Pantera. Gerada a partir de OFFICIAL_VIDEOS,
     para listar todos os clipes cadastrados (não só os da galeria). */
  (function buildClipList(){
    var host = document.getElementById("clipList");
    if(!host) return;
    albums.forEach(function(album, albumIdx){
      (album.tracks || []).forEach(function(track, trackIdx){
        var key = album.t + "|" + track[0];
        if(!OFFICIAL_VIDEOS[key]) return;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "clip-btn";
        btn.setAttribute("aria-label", "Abrir o videoclipe oficial de " + track[0] + " na tracklist de " + album.t);
        var thumb = document.createElement("span");
        thumb.className = "clip-thumb";
        var timg = document.createElement("img");
        timg.src = "assets/img/clipe-" + OFFICIAL_VIDEOS[key] + ".jpg";
        timg.alt = "";
        timg.width = 480; timg.height = 360;
        timg.loading = "lazy"; timg.decoding = "async";
        timg.addEventListener("error", function(){ timg.remove(); });
        var vplay = document.createElement("span");
        vplay.className = "vplay";
        vplay.setAttribute("aria-hidden", "true");
        vplay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
        var selo = document.createElement("span");
        selo.className = "clip-selo";
        selo.textContent = "Oficial";
        thumb.appendChild(timg);
        thumb.appendChild(vplay);
        thumb.appendChild(selo);
        var txt = document.createElement("span");
        var strong = document.createElement("strong");
        strong.textContent = track[0];
        var small = document.createElement("small");
        small.textContent = album.t + " · " + album.y;
        txt.appendChild(strong);
        txt.appendChild(small);
        btn.appendChild(thumb);
        btn.appendChild(txt);
        btn.addEventListener("click", function(){
          if(currentCat !== album.cat){
            currentCat = album.cat;
            Array.prototype.forEach.call(tabBtns, function(b){
              var on = b.getAttribute("data-cat") === currentCat;
              b.setAttribute("aria-selected", on ? "true" : "false");
              b.tabIndex = on ? 0 : -1;
            });
          }
          pick(albumIdx);
          var disc = document.getElementById("discografia");
          var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if(disc) disc.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          setTimeout(function(){
            var row = null;
            trackRows.forEach(function(r){ if(r.albumIdx === albumIdx && r.trackIdx === trackIdx) row = r; });
            if(row && row.panel && row.titleBtn){
              VideoPlayer.open(key, row.panel, row.titleBtn);
              if(row.li && row.li.scrollIntoView) row.li.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
            }
          }, 350);
        });
        host.appendChild(btn);
      });
    });
  })();
})();
