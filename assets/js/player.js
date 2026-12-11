/* ============================================================
   SLAYER — player.js
   Player global do topo (play/pause, anterior, próximo,
   progresso, tempo, volume e avanço automático dentro do
   álbum), renderização da discografia a partir dos dados de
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

  var alvo = new Date("2026-12-17T21:05:00-03:00").getTime();
  var el = {d:document.getElementById("cd-d"),h:document.getElementById("cd-h"),
            m:document.getElementById("cd-m"),s:document.getElementById("cd-s")};
  function pad(n){ return (n<10?"0":"")+n; }
  function tick(){
    var diff = alvo - Date.now();
    if(diff <= 0){
      el.d.textContent = el.h.textContent = el.m.textContent = el.s.textContent = "00";
      document.getElementById("showline").innerHTML = "É hoje: <strong>Reign in Blood na íntegra</strong> no Nubank Parque, em São Paulo.";
      return;
    }
    el.d.textContent = Math.floor(diff/864e5);
    el.h.textContent = pad(Math.floor(diff/36e5)%24);
    el.m.textContent = pad(Math.floor(diff/6e4)%60);
    el.s.textContent = pad(Math.floor(diff/1e3)%60);
  }
  tick(); setInterval(tick,1000);

  var yearsBox = document.getElementById("years");
  var tlY = document.getElementById("tl-year"), tlT = document.getElementById("tl-title"), tlX = document.getElementById("tl-text");
  timeline.forEach(function(item,i){
    var b = document.createElement("button");
    b.type = "button"; b.textContent = item.y; b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){ select(i); });
    yearsBox.appendChild(b);
  });
  function select(i){
    var item = timeline[i];
    tlY.textContent = item.y; tlT.textContent = item.t; tlX.textContent = item.x;
    Array.prototype.forEach.call(yearsBox.children,function(b,j){
      b.setAttribute("aria-pressed", j===i ? "true" : "false");
    });
  }
  select(2);

  var albBox = document.getElementById("albums");
  var alY = document.getElementById("al-year"), alT = document.getElementById("al-title"),
      alMeta = document.getElementById("al-meta"), alX = document.getElementById("al-text"),
      alCover = document.getElementById("al-cover"),
      alHead = document.getElementById("al-trackhead"), alTracks = document.getElementById("al-tracks"),
      alAudioSrc = document.getElementById("al-audiosrc");
  var currentCat = "estudio", currentIdx = -1;

  /* ===== PLAYER GLOBAL (cabeçalho fixo) =====
     Um único elemento de áudio, fora das seções de conteúdo. Trocar de
     álbum, de aba ou rolar a página nunca recria nem para este player. */
  var audio = new Audio();
  audio.preload = "auto";
  audio.volume = 0.9;
  var nextAudio = new Audio();
  nextAudio.preload = "metadata";
  var hpBox = document.getElementById("hplayer"),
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
                       album: a.t, durationText: tr[1] || "", src: src});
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
    if(anthemBtns){
      anthemBtns.forEach(function(rec){
        var isCurrent = !!(current && rec.albumIdx === current.albumIdx && rec.trackIdx === current.trackIdx);
        var state = isCurrent && isLoading && wantPlay ? "loading"
                  : isCurrent && (playing || wantPlay) ? "pause" : "play";
        setBtn(rec.btn, state, rec.title);
      });
    }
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
  function warmNext(){
    if(slowConnection()) return;
    var nxt = queue[queuePos + 1];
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
  function nextTrack(auto){
    if(!current) return;
    if(queuePos + 1 < queue.length){ playQueueAt(queuePos + 1); return; }
    wantPlay = false;
    isLoading = false;
    if(auto) hpStatus.textContent = "Fim do álbum " + current.album + ".";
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
  /* Hook público: toca uma faixa pelo título do álbum e da faixa,
     trocando de aba/álbum na discografia se preciso. Usado pelos
     botões de play da seção Hinos Essenciais e pelas fichas do
     Behind the Lyrics. */
  window.SLAYER_PLAY_TRACK = function(albumTitle, trackTitle){
    var ai = -1, ti = -1;
    albums.forEach(function(a, i){
      if(a.t !== albumTitle) return;
      ai = i;
      (a.tracks || []).forEach(function(tr, j){ if(tr[0] === trackTitle) ti = j; });
    });
    if(ai < 0 || ti < 0) return;
    var album = albums[ai];
    if(currentCat !== album.cat){
      currentCat = album.cat;
      Array.prototype.forEach.call(tabBtns, function(b){
        b.setAttribute("aria-selected", b.getAttribute("data-cat") === currentCat ? "true" : "false");
      });
    }
    if(currentIdx !== ai) pick(ai);
    selectTrack(ai, ti);
  };
  /* Botões de play da seção Hinos Essenciais */
  var anthemBtns = [];
  Array.prototype.forEach.call(document.querySelectorAll(".anthem-play"), function(btn){
    var albumTitle = btn.getAttribute("data-album"), trackTitle = btn.getAttribute("data-track");
    var ai = -1, ti = -1;
    albums.forEach(function(a, i){
      if(a.t !== albumTitle) return;
      ai = i;
      (a.tracks || []).forEach(function(tr, j){ if(tr[0] === trackTitle) ti = j; });
    });
    if(ai < 0 || ti < 0) return;
    anthemBtns.push({btn: btn, albumIdx: ai, trackIdx: ti, title: trackTitle});
    btn.addEventListener("click", function(){ window.SLAYER_PLAY_TRACK(albumTitle, trackTitle); });
  });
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
    albums.forEach(function(a,i){
      if(a.cat !== currentCat) return;
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", i===currentIdx ? "true" : "false");
      b.setAttribute("aria-label", a.t + " (" + a.y + "), " + a.label + " — ver capa e tracklist");
      var wrap = document.createElement("span"); wrap.className = "coverwrap";
      var img = document.createElement("img");
      img.src = a.img;
      img.alt = "Capa oficial do álbum " + a.t + " (" + a.y + "), do Slayer";
      img.loading = "lazy"; img.width = 500; img.height = 500;
      img.addEventListener("error",function(){ wrap.classList.add("noimg"); img.remove(); });
      var fb = document.createElement("span"); fb.className = "fallback"; fb.textContent = a.t;
      wrap.appendChild(img); wrap.appendChild(fb);
      var y = document.createElement("span"); y.className = "y"; y.textContent = a.y;
      var t = document.createElement("span"); t.className = "t"; t.textContent = a.t;
      var l = document.createElement("span"); l.className = "label"; l.textContent = a.label;
      b.appendChild(wrap); b.appendChild(y); b.appendChild(t); b.appendChild(l);
      b.addEventListener("click",function(){ pick(i); });
      albBox.appendChild(b);
    });
  }
  function pick(i){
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
          var badge = document.createElement("span");
          badge.className = "chip chip-video";
          badge.setAttribute("title", "Esta faixa tem videoclipe oficial");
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
          (function(panelEl, btnEl, key){
            btnEl.addEventListener("click", function(){ VideoPlayer.open(key, panelEl, btnEl); });
          })(videoPanel, titleBtn, a.t + "|" + tr[0]);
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
  }
  var tabBtns = document.querySelectorAll("#tabs button");
  Array.prototype.forEach.call(tabBtns,function(btn){
    btn.addEventListener("click",function(){
      currentCat = btn.getAttribute("data-cat");
      Array.prototype.forEach.call(tabBtns,function(b){
        b.setAttribute("aria-selected", b===btn ? "true" : "false");
      });
      var first = -1;
      albums.forEach(function(a,i){ if(first<0 && a.cat===currentCat) first = i; });
      if(first>=0) pick(first);
    });
  });
  pick(2);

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
        var vplay = document.createElement("span");
        vplay.className = "vplay";
        vplay.setAttribute("aria-hidden", "true");
        vplay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
        var txt = document.createElement("span");
        var strong = document.createElement("strong");
        strong.textContent = track[0];
        var small = document.createElement("small");
        small.textContent = album.t + " · " + album.y;
        txt.appendChild(strong);
        txt.appendChild(small);
        btn.appendChild(vplay);
        btn.appendChild(txt);
        btn.addEventListener("click", function(){
          if(currentCat !== album.cat){
            currentCat = album.cat;
            Array.prototype.forEach.call(tabBtns, function(b){
              b.setAttribute("aria-selected", b.getAttribute("data-cat") === currentCat ? "true" : "false");
            });
          }
          pick(albumIdx);
          var disc = document.getElementById("discografia");
          if(disc) disc.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(function(){
            var row = null;
            trackRows.forEach(function(r){ if(r.albumIdx === albumIdx && r.trackIdx === trackIdx) row = r; });
            if(row && row.panel && row.titleBtn){
              VideoPlayer.open(key, row.panel, row.titleBtn);
              if(row.li && row.li.scrollIntoView) row.li.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 350);
        });
        host.appendChild(btn);
      });
    });
  })();
})();
