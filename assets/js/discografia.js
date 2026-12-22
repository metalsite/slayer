/* ============================================================
   SLAYER — discografia.js
   Dados da discografia: álbuns, tracklists, fontes de áudio do
   Archive.org e a linha do tempo da banda. Sem lógica de tela:
   quem lê estes dados é o player.js.
   ============================================================ */
"use strict";

  /* ===== CONFIGURAÇÃO DE ÁUDIO =====
     Fontes autorizadas pelo dono do site (Archive.org). Para trocar ou
     acrescentar links, edite archiveAudio abaixo: cada álbum tem a URL
     base (base) e a lista de arquivos (files) na ordem da tracklist;
     use null numa posição para uma faixa sem áudio. Álbum sem entrada
     aqui aparece como "áudio indisponível". */
  var snmAudio = "https://archive.org/download/05-metal-storm-face-the-slayer_202509/%5B1983%5D%20-%20Show%20No%20Mercy/";
  var archiveAudio = {
    "Show No Mercy": {item:"https://archive.org/download/05-metal-storm-face-the-slayer_202509/%5B1983%5D%20-%20Show%20No%20Mercy/"},
    "Hell Awaits": {base:"https://archive.org/download/06.-crypts-of-eternity/", item:"https://archive.org/download/06.-crypts-of-eternity", files:["01.%20Hell%20Awaits.mp3","02.%20Kill%20Again.mp3","03.%20At%20Dawn%20They%20Sleep.mp3","04.%20Praise%20of%20Death.mp3","05.%20Necrophiliac.mp3","06.%20Crypts%20of%20Eternity.mp3","07.%20Hardening%20of%20the%20Arteries.mp3"]},
    "Reign in Blood": {base:"https://archive.org/download/01.-slayer-angel-of-death/", item:"https://archive.org/download/01.-slayer-angel-of-death", files:["01.%20Slayer%20-%20Angel%20Of%20Death.mp3","02.%20Slayer%20-%20Piece%20By%20Piece.mp3","03.%20Slayer%20-%20Necrophobic.mp3","04.%20Slayer%20-%20Altar%20Of%20Sacrifice.mp3","05.%20Slayer%20-%20Jesus%20Saves.mp3","06.%20Slayer%20-%20Criminally%20Insane.mp3","07.%20Slayer%20-%20Reborn.mp3","08.%20Slayer%20-%20Epidemic.mp3","09.%20Slayer%20-%20Postmortem.mp3","10.%20Slayer%20-%20Raining%20Blood.mp3"]},
    "South of Heaven": {base:"https://archive.org/download/01-slayer-south-of-heaven/", item:"https://archive.org/details/01-slayer-south-of-heaven", files:["01%20Slayer%20-%20South%20Of%20Heaven.mp3","02%20Slayer%20-%20Silent%20Scream.mp3","03%20Slayer%20-%20Live%20Undead.mp3","04%20Slayer%20-%20Behind%20The%20Crooked%20Cross.mp3","05%20Slayer%20-%20Mandatory%20Suicide.mp3","06%20Slayer%20-%20Ghosts%20Of%20War.mp3","07%20Slayer%20-%20Read%20Between%20The%20Lies.mp3","08%20Slayer%20-%20Cleanse%20The%20Soul.mp3","09%20Slayer%20-%20Dissident%20Aggressor.mp3","10%20Slayer%20-%20Spill%20The%20Blood.mp3"]},
    "Seasons in the Abyss": {base:"https://archive.org/download/10-slayer-seasons-in-the-abyss/", item:"https://archive.org/details/10-slayer-seasons-in-the-abyss", files:["01%20Slayer%20-%20War%20Ensemble.mp3","02%20Slayer%20-%20Blood%20Red.mp3","03%20Slayer%20-%20Spirit%20In%20Black.mp3","04%20Slayer%20-%20Expendable%20Youth.mp3","05%20Slayer%20-%20Dead%20Skin%20Mask.mp3","06%20Slayer%20-%20Hallowed%20Point.mp3","07%20Slayer%20-%20Skeletons%20Of%20Society.mp3","08%20Slayer%20-%20Temptation.mp3","09%20Slayer%20-%20Born%20Of%20Fire.mp3","10%20Slayer%20-%20Seasons%20In%20The%20Abyss.mp3"]},
    "Divine Intervention": {base:"https://archive.org/download/05-divine-intervention/", item:"https://archive.org/details/05-divine-intervention", files:["%5B1994%5D%20-%20Divine%20Intervention/01%20-%20Killing%20Fields.mp3","%5B1994%5D%20-%20Divine%20Intervention/02%20-%20Sex.%20Murder.%20Art..mp3","%5B1994%5D%20-%20Divine%20Intervention/03%20-%20Fictional%20Reality.mp3","%5B1994%5D%20-%20Divine%20Intervention/04%20-%20Dittohead.mp3","%5B1994%5D%20-%20Divine%20Intervention/05%20-%20Divine%20Intervention.mp3","%5B1994%5D%20-%20Divine%20Intervention/06%20-%20Circle%20Of%20Beliefs.mp3","%5B1994%5D%20-%20Divine%20Intervention/07%20-%20SS-3.mp3","%5B1994%5D%20-%20Divine%20Intervention/08%20-%20Serenity%20In%20Murder.mp3","%5B1994%5D%20-%20Divine%20Intervention/09%20-%20213.mp3","%5B1994%5D%20-%20Divine%20Intervention/10%20-%20Mind%20Control.mp3"]},
    "Undisputed Attitude": {base:"https://archive.org/download/14-gemini/", item:"https://archive.org/details/14-gemini", files:["%5B1996%5D%20-%20Undisputed%20Attitude/01%20-%20Disintegration_Free%20Money.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/02%20-%20Verbal%20Abuse_Leeches.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/03%20-%20Abolish%20Government_Superficial%20Love.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/04%20-%20Can%27t%20Stand%20You.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/05%20-%20Ddamm.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/06%20-%20Guilty%20Of%20Being%20White.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/07%20-%20I%20Hate%20You.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/08%20-%20Filler_I%20Don%27t%20Want%20To%20Hear%20It.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/09%20-%20Spiritual%20Law.mp3",null,"%5B1996%5D%20-%20Undisputed%20Attitude/10%20-%20Mr.%20Freeze.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/11%20-%20Violent%20Pacification.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/12%20-%20Richard%20Hung%20Himself.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/13%20-%20I%27m%20Gonna%20Be%20Your%20God.mp3","%5B1996%5D%20-%20Undisputed%20Attitude/14%20-%20Gemini.mp3"]},
    "Diabolus in Musica": {base:"https://archive.org/download/04-overt-enemy/", item:"https://archive.org/details/04-overt-enemy", files:["%5B1998%5D%20-%20Diabolus%20In%20Musica/01%20-%20Bitter%20Peace.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/02%20-%20Death%27s%20Head.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/03%20-%20Stain%20Of%20Mind.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/04%20-%20Overt%20Enemy.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/05%20-%20Perversions%20Of%20Pain.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/06%20-%20Love%20To%20Hate.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/07%20-%20Desire.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/08%20-%20In%20The%20Name%20Of%20God.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/09%20-%20Scrum.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/10%20-%20Screaming%20From%20The%20Sky.mp3","%5B1998%5D%20-%20Diabolus%20In%20Musica/11%20-%20Point.mp3"]},
    "God Hates Us All": {base:"https://archive.org/download/12-slayer-here-comes-the-pain/", item:"https://archive.org/details/12-slayer-here-comes-the-pain", files:["01%20Slayer%20-%20Darkness%20Of%20Christ.mp3","02%20Slayer%20-%20Disciple.mp3","03%20Slayer%20-%20God%20Send%20Death.mp3","04%20Slayer%20-%20New%20Faith.mp3","05%20Slayer%20-%20Cast%20Down.mp3","06%20Slayer%20-%20Threshold.mp3","07%20Slayer%20-%20Exile.mp3","08%20Slayer%20-%20Seven%20Faces.mp3","09%20Slayer%20-%20Bloodline.mp3","10%20Slayer%20-%20Deviance.mp3","11%20Slayer%20-%20War%20Zone.mp3","12%20Slayer%20-%20Here%20Comes%20The%20Pain.mp3","13%20Slayer%20-%20Payback.mp3"]},
    "Christ Illusion": {base:"https://archive.org/download/christ-illusion/", item:"https://archive.org/details/christ-illusion", files:["01%20-%20Flesh%20Storm.mp3","02%20-%20Catalyst.mp3","03%20-%20Skeleton%20Christ.mp3","04%20-%20Eyes%20of%20the%20Insane.mp3","05%20-%20Jihad.mp3","06%20-%20Consfearacy.mp3","07%20-%20Catatonic.mp3","08%20-%20Black%20Serenade.mp3","09%20-%20Cult.mp3","10%20-%20Supremist.mp3"]},
    "World Painted Blood": {base:"https://archive.org/download/SL_World-Painted-Blood_WAV/", item:"https://archive.org/details/SL_World-Painted-Blood_WAV", files:["01%20World%20Painted%20Blood.mp3","02%20Unit%20731.mp3","03%20Snuff.mp3","04%20Beauty%20Through%20Order.mp3","05%20Hate%20Worldwide.mp3","06%20Public%20Display%20Of%20Dismemberment.mp3","07%20Human%20Strain.mp3","08%20Americon.mp3","09%20Psychopathy%20Red.mp3","10%20Playing%20With%20Dolls.mp3","11%20Not%20Of%20This%20God.mp3"]}
  };

  var timeline = [
    {
      "f": "Wikipedia",
      "t": "Nasce o Slayer",
      "x": "Em Huntington Park, na Califórnia, Kerry King e Jeff Hanneman montam a banda com Tom Araya e Dave Lombardo. Começam com covers de Iron Maiden e Judas Priest — e logo querem algo muito mais rápido.",
      "y": "1981"
    },
    {
      "f": "Wikipedia",
      "t": "Show No Mercy",
      "x": "A estreia sai pela Metal Blade em dezembro, bancada em parte do bolso da banda. Vira sucesso no underground e abre caminho para tudo o que vem depois.",
      "y": "1983"
    },
    {
      "f": "Discografia oficial",
      "t": "Haunting the Chapel e Live Undead",
      "x": "O EP traz “Chemical Warfare” e “Captor of Sin”; o ao vivo Live Undead mostra a banda já dominando o palco na fase underground.",
      "y": "1984"
    },
    {
      "f": "Wikipedia",
      "t": "Hell Awaits",
      "x": "Mais sombrio e mais rápido, com a introdução invertida da faixa-título. O salto que prepara o terreno para o disco definitivo.",
      "y": "1985"
    },
    {
      "f": "Wikipedia",
      "t": "Reign in Blood",
      "x": "Produzido por Rick Rubin e lançado pela Def Jam em outubro de 1986: 10 faixas em cerca de 29 minutos. “Angel of Death” e “Raining Blood” colocam o Slayer no topo do thrash.",
      "y": "1986"
    },
    {
      "f": "Wikipedia",
      "t": "South of Heaven",
      "x": "A banda desacelera de propósito — e fica ainda mais ameaçadora. Peso arrastado, clima de filme de terror e a faixa-título eterna nos shows.",
      "y": "1988"
    },
    {
      "f": "Wikipedia",
      "t": "Seasons in the Abyss e Clash of the Titans",
      "x": "O álbum leva o Slayer às arenas com “War Ensemble” e a faixa-título; a turnê Clash of the Titans junta a banda a Megadeth e Anthrax.",
      "y": "1990"
    },
    {
      "f": "Discografia oficial",
      "t": "Decade of Aggression",
      "x": "O ao vivo duplo gravado na turnê de Seasons in the Abyss resume a primeira década em 21 faixas — o registro definitivo da era clássica.",
      "y": "1991"
    },
    {
      "f": "Wikimetal",
      "t": "Divine Intervention e a estreia no Brasil",
      "x": "Com Paul Bostaph na bateria, o álbum estreia no top 10 da Billboard. Em 27 de agosto, o Slayer toca no Brasil pela primeira vez: Monsters of Rock, no Pacaembu, São Paulo.",
      "y": "1994"
    },
    {
      "f": "Discografia oficial",
      "t": "Undisputed Attitude",
      "x": "Álbum de covers de punk e hardcore — as raízes escancaradas, com Minor Threat, Verbal Abuse e D.R.I. Fecha com “Gemini”, a única faixa original.",
      "y": "1996"
    },
    {
      "f": "Wikipedia / Wikimetal",
      "t": "Diabolus in Musica e volta ao Brasil",
      "x": "O disco mais experimental da carreira, com afinações graves e groove. No mesmo ano, a banda retorna ao Monsters of Rock, agora no Ibirapuera.",
      "y": "1998"
    },
    {
      "f": "Wikipedia",
      "t": "God Hates Us All",
      "x": "Lançado em 11 de setembro de 2001, traz “Disciple” e o refrão que virou lema dos fãs. No ano seguinte, Lombardo retorna à banda.",
      "y": "2001"
    },
    {
      "f": "Grammy.com",
      "t": "Christ Illusion e os Grammys",
      "x": "A formação original reunida em estúdio rende dois Grammys: “Eyes of the Insane” em 2007 e “Final Six” em 2008.",
      "y": "2006"
    },
    {
      "f": "Wikipedia",
      "t": "World Painted Blood",
      "x": "Último álbum com Jeff Hanneman. Riffs secos, bateria demolidora de Lombardo e nenhuma faixa de respiro.",
      "y": "2009"
    },
    {
      "f": "Wikipedia",
      "t": "Big Four ao vivo",
      "x": "Slayer, Metallica, Megadeth e Anthrax dividem o palco nos shows do Big Four, com datas históricas em Varsóvia e Sofia.",
      "y": "2010"
    },
    {
      "f": "Blabbermouth",
      "t": "A doença de Hanneman",
      "x": "Uma infecção grave afasta Hanneman dos palcos. Gary Holt, do Exodus, assume a guitarra como músico de turnê.",
      "y": "2011"
    },
    {
      "f": "Blabbermouth",
      "t": "A morte de Jeff Hanneman",
      "x": "Hanneman morre em 2 de maio de 2013, aos 49 anos. Holt é efetivado, Bostaph volta à bateria e a banda segue homenageando o cofundador em todos os shows.",
      "y": "2013"
    },
    {
      "f": "Wikipedia",
      "t": "Repentless",
      "x": "Primeiro álbum sem Hanneman. A faixa-título, tributo de Kerry King ao amigo, vira presença obrigatória nos shows da fase final.",
      "y": "2015"
    },
    {
      "f": "Revolver",
      "t": "A despedida",
      "x": "A Final World Tour — mais de 140 shows em 30 países — termina em 30 de novembro de 2019 no Forum, em Inglewood. O Slayer encerra as atividades após 38 anos.",
      "y": "2019"
    },
    {
      "f": "Revolver",
      "t": "O retorno",
      "x": "Cinco anos depois, a banda volta aos palcos com shows pontuais: Riot Fest, em Chicago, e Aftershock, em Sacramento — Araya, King, Holt e Bostaph.",
      "y": "2024"
    },
    {
      "f": "Blabbermouth",
      "t": "Shows especiais",
      "x": "A agenda de retorno segue com apresentações especiais, incluindo o Back to the Beginning, a despedida do Black Sabbath em Birmingham.",
      "y": "2025"
    },
    {
      "f": "Wikimetal / Moodgate",
      "t": "40 anos de Reign in Blood em São Paulo",
      "x": "Em 17 de dezembro, o Nubank Parque ouve Reign in Blood na íntegra, com Korzus e Kreator abrindo a noite — sete anos depois da despedida.",
      "y": "2026"
    }
  ];

  var albums = [{"cat": "estudio", "kind": "Álbum de estúdio", "y": "1983", "t": "Show No Mercy", "label": "Metal Blade", "img": "assets/img/capa-show-no-mercy.jpg", "x": "A estreia: thrash ainda com sotaque de heavy metal tradicional, gravado com dinheiro do próprio bolso da banda. Virou item de culto e apresentou a fúria que viria a seguir. Use os botões vermelhos para ouvir cada faixa.", "tracks": [["Evil Has No Boundaries", "3:10", snmAudio + "01%20-%20Evil%20Has%20No%20Boundaries.mp3"], ["The Antichrist", "2:50", snmAudio + "02%20-%20The%20Antichrist.mp3"], ["Die by the Sword", "3:37", snmAudio + "03%20-%20Die%20by%20the%20Sword.mp3"], ["Fight Till Death", "3:38", snmAudio + "04%20-%20Fight%20Till%20Death.mp3"], ["Metal Storm / Face the Slayer", "4:54", snmAudio + "05%20-%20Metal%20Storm%20_%20Face%20the%20Slayer.mp3"], ["Black Magic", "4:04", snmAudio + "06%20-%20Black%20Magic.mp3"], ["Tormentor", "3:46", snmAudio + "07%20-%20Tormentor.mp3"], ["The Final Command", "2:33", snmAudio + "08%20-%20The%20Final%20Command.mp3"], ["Crionics", "3:30", snmAudio + "09%20-%20Crionics.mp3"], ["Show No Mercy", "3:06", snmAudio + "10%20-%20Show%20No%20Mercy.mp3"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1985", "t": "Hell Awaits", "label": "Metal Blade", "img": "assets/img/capa-hell-awaits.jpg", "x": "Mais sombrio, mais rápido e com letras mergulhadas no ocultismo. A faixa-título, com sua introdução invertida, virou ritual de abertura de shows.", "tracks": [["Hell Awaits", "6:16"], ["Kill Again", "4:56"], ["At Dawn They Sleep", "6:17"], ["Praise of Death", "5:21"], ["Necrophiliac", "3:46"], ["Crypts of Eternity", "6:40"], ["Hardening of the Arteries", "3:55"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1986", "t": "Reign in Blood", "label": "Def Jam", "img": "assets/img/capa-reign-in-blood.jpg", "x": "O disco definitivo do thrash metal: 10 faixas, cerca de 29 minutos, produção de Rick Rubin. Frequentemente citado como um dos álbuns mais pesados e influentes já feitos.", "tracks": [["Angel of Death", "4:51"], ["Piece by Piece", "2:02"], ["Necrophobic", "1:40"], ["Altar of Sacrifice", "2:50"], ["Jesus Saves", "2:54"], ["Criminally Insane", "2:23"], ["Reborn", "2:11"], ["Epidemic", "2:23"], ["Postmortem", "3:27"], ["Raining Blood", "4:14"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1988", "t": "South of Heaven", "label": "Def Jam", "img": "assets/img/capa-south-of-heaven.jpg", "x": "Depois da velocidade máxima, a banda desacelera de propósito — e fica ainda mais ameaçadora. Peso arrastado e clima de filme de terror.", "tracks": [["South of Heaven", "4:58"], ["Silent Scream", "3:06"], ["Live Undead", "3:50"], ["Behind the Crooked Cross", "3:14"], ["Mandatory Suicide", "4:05"], ["Ghosts of War", "3:53"], ["Read Between the Lies", "3:20"], ["Cleanse the Soul", "3:02"], ["Dissident Aggressor", "2:35"], ["Spill the Blood", "4:49"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1990", "t": "Seasons in the Abyss", "label": "Def American", "img": "assets/img/capa-seasons-in-the-abyss.jpg", "x": "O equilíbrio perfeito entre velocidade e peso, e o álbum que levou o Slayer às arenas. Fecha a fase clássica com a formação original.", "tracks": [["War Ensemble", "4:51"], ["Blood Red", "2:48"], ["Spirit in Black", "4:07"], ["Expendable Youth", "4:10"], ["Dead Skin Mask", "5:19"], ["Hallowed Point", "3:23"], ["Skeletons of Society", "4:40"], ["Temptation", "3:25"], ["Born of Fire", "3:07"], ["Seasons in the Abyss", "6:34"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1994", "t": "Divine Intervention", "label": "American Recordings", "img": "assets/img/capa-divine-intervention.jpg", "x": "Primeiro disco com Paul Bostaph na bateria. Estreou no top 10 da Billboard sem fazer nenhuma concessão ao mainstream.", "tracks": [["Killing Fields", "3:57"], ["Sex. Murder. Art.", "1:50"], ["Fictional Reality", "3:37"], ["Dittohead", "2:30"], ["Divine Intervention", "5:33"], ["Circle of Beliefs", "4:29"], ["SS-3", "4:06"], ["Serenity in Murder", "2:36"], ["213", "4:51"], ["Mind Control", "3:05"]]}, {"cat": "estudio", "kind": "Álbum de estúdio · covers", "y": "1996", "t": "Undisputed Attitude", "label": "American Recordings", "img": "assets/img/capa-undisputed-attitude.jpg", "x": "Álbum de covers de punk e hardcore — as raízes da banda escancaradas, com versões de Minor Threat, Verbal Abuse e D.R.I. Fecha com “Gemini”, a única faixa original. “Sick Boy” não consta no item do Archive.org, por isso é a única faixa sem botão de play.", "tracks": [["Disintegration / Free Money", "1:42"], ["Verbal Abuse / Leeches", "1:59"], ["Abolish Government / Superficial Love", "1:49"], ["Can't Stand You", "1:29"], ["Ddamm", "1:03"], ["Guilty of Being White", "1:08"], ["I Hate You", "2:18"], ["Filler / I Don't Want to Hear It", "2:30"], ["Spiritual Law", "3:02"], ["Sick Boy", "2:14"], ["Mr. Freeze", "2:25"], ["Violent Pacification", "2:40"], ["Richard Hung Himself", "3:23"], ["I'm Gonna Be Your God", "3:00"], ["Gemini", "4:53"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "1998", "t": "Diabolus in Musica", "label": "American Recordings", "img": "assets/img/capa-diabolus-in-musica.jpg", "x": "O disco mais experimental da carreira, com afinações mais graves e groove. Dividiu os fãs na época e foi redescoberto depois.", "tracks": [["Bitter Peace", "4:34"], ["Death's Head", "3:31"], ["Stain of Mind", "3:27"], ["Overt Enemy", "4:43"], ["Perversions of Pain", "3:32"], ["Love to Hate", "3:07"], ["Desire", "4:20"], ["In the Name of God", "3:40"], ["Scrum", "2:20"], ["Screaming From the Sky", "3:14"], ["Point", "4:12"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "2001", "t": "God Hates Us All", "label": "American Recordings", "img": "assets/img/capa-god-hates-us-all.jpg", "x": "Lançado em 11 de setembro de 2001, é um dos trabalhos mais brutais da banda — e traz o refrão mais famoso da fase moderna.", "tracks": [["Darkness of Christ", "1:30"], ["Disciple", "3:35"], ["God Send Death", "3:45"], ["New Faith", "3:05"], ["Cast Down", "3:26"], ["Threshold", "2:29"], ["Exile", "3:55"], ["Seven Faces", "3:41"], ["Bloodline", "3:36"], ["Deviance", "3:08"], ["War Zone", "2:45"], ["Here Comes the Pain", "4:32"], ["Payback", "3:03"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "2006", "t": "Christ Illusion", "label": "American Recordings", "img": "assets/img/capa-christ-illusion.jpg", "x": "A formação original reunida em estúdio. Rendeu os dois Grammys da banda e recolocou o Slayer no centro do metal mundial.", "tracks": [["Flesh Storm", "4:14"], ["Catalyst", "3:07"], ["Skeleton Christ", "4:22"], ["Eyes of the Insane", "3:23"], ["Jihad", "3:31"], ["Consfearacy", "3:07"], ["Catatonic", "4:54"], ["Black Serenade", "3:16"], ["Cult", "4:40"], ["Supremist", "3:51"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "2009", "t": "World Painted Blood", "label": "American Recordings", "img": "assets/img/capa-world-painted-blood.jpg", "x": "Último álbum com Jeff Hanneman. Riffs secos, bateria demolidora de Lombardo e nenhuma faixa de respiro.", "tracks": [["World Painted Blood", "5:53"], ["Unit 731", "2:39"], ["Snuff", "3:42"], ["Beauty Through Order", "4:36"], ["Hate Worldwide", "2:52"], ["Public Display of Dismemberment", "2:34"], ["Human Strain", "3:09"], ["Americon", "3:22"], ["Psychopathy Red", "2:26"], ["Playing With Dolls", "4:13"], ["Not of This God", "4:20"]]}, {"cat": "estudio", "kind": "Álbum de estúdio", "y": "2015", "t": "Repentless", "label": "Nuclear Blast", "img": "assets/img/capa-repentless.jpg", "x": "O capítulo final da discografia: primeiro disco sem Hanneman, com Gary Holt na guitarra e Bostaph de volta. Uma despedida à altura.", "tracks": [["Delusions of Saviour", "1:55"], ["Repentless", "3:19"], ["Take Control", "3:13"], ["Vices", "3:32"], ["Cast the First Stone", "3:43"], ["When the Stillness Comes", "4:20"], ["Chasing Death", "3:44"], ["Implode", "3:49"], ["Piano Wire", "2:48"], ["Atrocity Vendor", "2:54"], ["You Against You", "4:20"], ["Pride in Prejudice", "4:13"]]}, {"cat": "aovivo", "kind": "Álbum ao vivo", "y": "1984", "t": "Live Undead", "label": "Metal Blade", "img": "assets/img/capa-live-undead.jpg", "x": "O primeiro registro ao vivo da banda, gravado ainda na fase underground. Seis faixas cruas que mostram o Slayer já dominando o palco em 1984.", "tracks": [["Black Magic", "4:06"], ["Die by the Sword", "4:02"], ["Show No Mercy", "3:03"], ["Captor of Sin", "3:31"], ["Haunting the Chapel", "3:57"], ["The Final Command", "2:33"]]}, {"cat": "aovivo", "kind": "Álbum ao vivo duplo", "y": "1991", "t": "Decade of Aggression", "label": "Def American", "img": "assets/img/capa-decade-of-aggression.jpg", "x": "O ao vivo definitivo da era clássica: dois discos gravados na turnê de Seasons in the Abyss, resumindo a primeira década da banda em 21 faixas.", "tracks": [["Hell Awaits", "6:50"], ["The Anti-Christ", "3:54"], ["War Ensemble", "4:53"], ["South of Heaven", "4:25"], ["Raining Blood", "2:32"], ["Altar of Sacrifice", "2:48"], ["Jesus Saves", "4:12"], ["Dead Skin Mask", "4:58"], ["Seasons in the Abyss", "7:01"], ["Mandatory Suicide", "4:01"], ["Angel of Death", "5:20"], ["Hallowed Point", "3:36"], ["Blood Red", "3:12"], ["Die by the Sword", "3:17"], ["Black Magic", "3:35"], ["Captor of Sin", "3:28"], ["Born of Fire", "2:59"], ["Postmortem", "4:04"], ["Spirit in Black", "4:22"], ["Expendable Youth", "4:27"], ["Chemical Warfare", "5:24"]]}, {"cat": "aovivo", "kind": "Álbum ao vivo", "y": "2019", "t": "The Repentless Killogy", "label": "Nuclear Blast", "img": "assets/img/capa-repentless-killogy.jpg", "x": "Gravado no The Forum, em Inglewood, durante a turnê final. O retrato ao vivo da última formação — lançado no ano da despedida.", "tracks": [["Delusions of Saviour", "1:54"], ["Repentless", "3:24"], ["The Antichrist", "3:04"], ["Disciple", "3:48"], ["Postmortem", "3:47"], ["Hate Worldwide", "5:06"], ["War Ensemble", "4:59"], ["When the Stillness Comes", "4:15"], ["You Against You", "4:21"], ["Mandatory Suicide", "3:58"], ["Hallowed Point", "4:09"], ["Dead Skin Mask", "5:05"], ["Born of Fire", "3:22"], ["Cast the First Stone", "3:43"], ["Bloodline", "3:46"], ["Seasons in the Abyss", "5:50"], ["Hell Awaits", "5:02"], ["South of Heaven", "4:09"], ["Raining Blood", "3:17"], ["Chemical Warfare", "5:20"], ["Angel of Death", "5:02"]]}, {"cat": "coletaneas", "kind": "EP", "y": "1984", "t": "Haunting the Chapel", "label": "Metal Blade", "img": "assets/img/capa-haunting-the-chapel.jpg", "x": "O EP que fez a ponte entre a estreia e Hell Awaits. Três faixas — incluindo “Chemical Warfare” e “Captor of Sin” — que viraram presença eterna nos shows.", "tracks": [["Chemical Warfare", "6:01"], ["Captor of Sin", "3:27"], ["Haunting the Chapel", "3:57"]]}, {"cat": "coletaneas", "kind": "Coletânea · box com 4 discos", "y": "2003", "t": "Soundtrack to the Apocalypse", "label": "American Recordings", "img": "assets/img/capa-soundtrack-to-the-apocalypse.jpg", "x": "Box comemorativo dos 20 anos da banda: clássicos de estúdio e ao vivo, raridades, demos e um DVD, reunidos em quatro discos e embalados como uma caixa de munição.", "tracks": [], "note": "Box com 4 discos — clássicos, raridades, demos e DVD"}];
