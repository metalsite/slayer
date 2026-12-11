/* ============================================================
   SLAYER — behind-lyrics.js
   Seção "Behind the Lyrics": arquivo documental com as histórias,
   inspirações, contextos e leituras editoriais de 25 músicas.
   Conteúdo editorial próprio (sem reprodução de letras). Cada
   ficha separa fato documentado/declaração dos integrantes de
   leitura editorial e lista as fontes consultadas.
   Lê `albums` e `archiveAudio` de discografia.js para saber quais
   faixas têm áudio e usa window.SLAYER_PLAY_TRACK (player.js).
   ============================================================ */
"use strict";

  var BTL_CATEGORIES = [
    {id:"serial",   name:"Serial Killers & True Crime"},
    {id:"war",      name:"War & Genocide"},
    {id:"satan",    name:"Satanism & Hell"},
    {id:"religion", name:"Religion & Blasphemy"},
    {id:"psych",    name:"Psychology & Violence"},
    {id:"politics", name:"Politics & Society"},
    {id:"terror",   name:"Terrorism & Extremism"},
    {id:"apoc",     name:"Apocalypse & Destruction"}
  ];
  function catName(id){
    for(var i=0;i<BTL_CATEGORIES.length;i++) if(BTL_CATEGORIES[i].id===id) return BTL_CATEGORIES[i].name;
    return id;
  }
  var W = "https://en.wikipedia.org/wiki/";
  var BTL_SONGS = [
    {title:"Angel of Death", album:"Reign in Blood", year:"1986", cover:"assets/img/capa-reign-in-blood.jpg",
     composer:"Jeff Hanneman (letra e música)", cats:["war"],
     story:"Hanneman escreveu a faixa depois de ler livros sobre Josef Mengele, o médico nazista de Auschwitz. A letra descreve os experimentos com frieza clínica, sem condenar nem elogiar o personagem — e foi justamente essa ausência de julgamento que provocou a controvérsia: a Columbia Records, distribuidora da Def Jam, recusou-se inicialmente a distribuir o álbum, o que atrasou o lançamento de Reign in Blood.",
     inspiration:"O fascínio de Hanneman por história militar e pela Segunda Guerra Mundial, alimentado desde a infância pelas histórias e medalhas do pai, veterano de guerra.",
     context:"Mengele realizou experimentos pseudocientíficos em prisioneiros de Auschwitz entre 1943 e 1945. Após a guerra, fugiu para a América do Sul e morreu em Bertioga, no litoral paulista, em 1979, sem nunca ter sido julgado.",
     narrative:"Leitura editorial: o horror da faixa nasce do tom documental — a narrativa cataloga atrocidades como um relatório, e o ouvinte é quem faz o julgamento que a letra se recusa a fazer.",
     people:"Josef Mengele, médico e oficial da SS conhecido como o “Anjo da Morte” de Auschwitz.",
     trivia:"Em entrevistas, Hanneman respondeu às críticas dizendo que não precisava escrever que Mengele era um homem mau, porque isso era óbvio. A faixa, com 4:51, é a mais longa de Reign in Blood e abre o álbum.",
     sources:[["Angel of Death (Slayer song) — Wikipedia", W+"Angel_of_Death_(Slayer_song)"],["Reign in Blood — Wikipedia", W+"Reign_in_Blood"]]},
    {title:"Raining Blood", album:"Reign in Blood", year:"1986", cover:"assets/img/capa-reign-in-blood.jpg",
     composer:"Jeff Hanneman (letra e música) e Kerry King (música)", cats:["satan","apoc"],
     story:"Hanneman imaginou um homem expulso do céu que, em vingança, faz chover sangue sobre os anjos. A faixa fecha Reign in Blood colada a “Postmortem”, e a dupla virou um dos momentos mais aguardados dos shows da banda por décadas.",
     inspiration:"Declaração de Hanneman: a ideia era narrar a vingança de uma alma banida do paraíso contra o próprio céu.",
     context:"Lançada em 1986, no auge da velocidade do thrash, a faixa abre com trovões e chuva — efeitos de estúdio que viraram sua assinatura sonora antes mesmo do primeiro riff.",
     narrative:"Leitura editorial: é uma fantasia de vingança cósmica — o expulso não pede perdão nem redenção; ele devolve destruição ao lugar que o rejeitou.",
     people:"Nenhum personagem real: a narrativa é ficcional, com um protagonista expulso do paraíso.",
     trivia:"A cantora Tori Amos gravou uma versão lenta e sombria de “Raining Blood” no álbum Strange Little Girls (2001), elogiada pela própria banda.",
     sources:[["Raining Blood — Wikipedia", W+"Raining_Blood"],["Reign in Blood — Wikipedia", W+"Reign_in_Blood"]]},
    {title:"Dead Skin Mask", album:"Seasons in the Abyss", year:"1990", cover:"assets/img/capa-seasons-in-the-abyss.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["serial","psych"],
     story:"A letra retrata Ed Gein, o assassino e ladrão de túmulos de Plainfield, Wisconsin, que confeccionava objetos e “máscaras” com pele humana retirada de cadáveres — daí o título, “máscara de pele morta”.",
     inspiration:"Araya leu sobre o caso Gein e escreveu a letra em primeira pessoa, como se o próprio assassino falasse com suas criações.",
     context:"Gein foi preso em 1957; dois assassinatos foram confirmados, e a investigação revelou restos humanos de exumações em sua casa. O caso inspirou personagens como Norman Bates (Psicose) e Leatherface (O Massacre da Serra Elétrica).",
     narrative:"Leitura editorial: ao dar voz ao assassino, a faixa transforma o ouvinte em testemunha desconfortável da intimidade doentia entre Gein e os objetos que ele criava.",
     people:"Ed Gein (1906–1984), assassino e ladrão de túmulos americano.",
     trivia:"No trecho final, ouve-se uma voz infantil pedindo para não brincar mais com “Mr. Gein” — recurso gravado em estúdio para aumentar o desconforto da narrativa.",
     sources:[["Dead Skin Mask — Wikipedia", W+"Dead_Skin_Mask"],["Seasons in the Abyss — Wikipedia", W+"Seasons_in_the_Abyss"]]},
    {title:"213", album:"Divine Intervention", year:"1994", cover:"assets/img/capa-divine-intervention.jpg",
     composer:"Tom Araya (letra), Jeff Hanneman e Kerry King (música)", cats:["serial","psych"],
     story:"“213” era o número do apartamento de Jeffrey Dahmer em Milwaukee, onde ele assassinou parte de suas vítimas. A faixa mergulha na rotina solitária e na mente do assassino.",
     inspiration:"Araya escreveu a letra depois de ler sobre o caso Dahmer, preso em 1991, quando os crimes chocaram os Estados Unidos.",
     context:"Dahmer assassinou 17 homens e adolescentes entre 1978 e 1991. Foi condenado em 1992 e morto por outro detento em novembro de 1994 — o mesmo ano do lançamento de Divine Intervention.",
     narrative:"Leitura editorial: narrada de dentro do apartamento 213, a faixa trata o mal como algo banal e doméstico — o vizinho silencioso que ninguém suspeitava.",
     people:"Jeffrey Dahmer (1960–1994), assassino em série americano.",
     trivia:"Araya, católico declarado, já explicou em entrevistas que escreve sobre assassinos reais por fascínio pela mente criminosa — como retrato, nunca como celebração.",
     sources:[["Divine Intervention (Slayer album) — Wikipedia", W+"Divine_Intervention_(Slayer_album)"],["Jeffrey Dahmer — Wikipedia", W+"Jeffrey_Dahmer"]]},
    {title:"War Ensemble", album:"Seasons in the Abyss", year:"1990", cover:"assets/img/capa-seasons-in-the-abyss.jpg",
     composer:"Jeff Hanneman e Tom Araya (letra e música)", cats:["war","politics"],
     story:"A faixa de abertura de Seasons in the Abyss trata a guerra como espetáculo: batalhas narradas com a linguagem de uma competição esportiva, com direito ao trocadilho do refrão — “sport the war, war support”.",
     inspiration:"O interesse compartilhado de Hanneman e Araya por história militar, combinado à ideia de guerra como entretenimento transmitido para as massas.",
     context:"O álbum saiu em outubro de 1990, meses antes do início da Guerra do Golfo (janeiro de 1991), a primeira guerra transmitida ao vivo pela TV — coincidência temporal muito comentada pelos fãs.",
     narrative:"Leitura editorial: ao narrar a guerra como esporte, a faixa critica a espetacularização do conflito e a torcida distante de quem assiste de casa.",
     people:"Nenhum personagem real específico: os protagonistas são soldados e espectadores genéricos da guerra-espetáculo.",
     trivia:"É uma das faixas mais rápidas do álbum e presença constante nos repertórios ao vivo da banda desde 1990.",
     sources:[["War Ensemble — Wikipedia", W+"War_Ensemble"],["Seasons in the Abyss — Wikipedia", W+"Seasons_in_the_Abyss"]]},
    {title:"Mandatory Suicide", album:"South of Heaven", year:"1988", cover:"assets/img/capa-south-of-heaven.jpg",
     composer:"Tom Araya, Jeff Hanneman e Kerry King", cats:["war","psych"],
     story:"Um jovem soldado é enviado a uma missão da qual sabe que não vai voltar: o “suicídio obrigatório” do título é a ordem de lutar até a morte em nome de uma causa que não escolheu.",
     inspiration:"Hanneman e Araya escreveram do ponto de vista do soldado comum, descartável para quem comanda a guerra de longe.",
     context:"A figura do recruta enviado à linha de frente remete à memória da Guerra do Vietnã e aos jovens americanos convocados para um conflito do qual muitos não retornaram.",
     narrative:"Leitura editorial: em primeira pessoa, a letra coloca o ouvinte dentro do capacete do soldado — o inimigo importa menos do que a certeza de não voltar.",
     people:"Nenhum personagem real: o protagonista é o soldado anônimo.",
     trivia:"A faixa faz parte da decisão deliberada de South of Heaven de reduzir a velocidade depois de Reign in Blood — em vez de rapidez, o peso vem do andamento arrastado e inevitável.",
     sources:[["Mandatory Suicide — Wikipedia", W+"Mandatory_Suicide"],["South of Heaven — Wikipedia", W+"South_of_Heaven"]]},
    {title:"Behind the Crooked Cross", album:"South of Heaven", year:"1988", cover:"assets/img/capa-south-of-heaven.jpg",
     composer:"Jeff Hanneman (letra e música)", cats:["war","politics","terror"],
     story:"A “cruz torta” do título é a suástica: a faixa retrata soldados alemães marchando sob ordens, doutrinados a obedecer sem questionar o regime que serviam.",
     inspiration:"O pai de Hanneman lutou na Segunda Guerra e trouxe para casa medalhas tomadas de soldados alemães mortos; o menino Jeff cresceu cercado por esses objetos, origem de seu fascínio histórico pelo conflito.",
     context:"Entre 1933 e 1945, a Alemanha nazista doutrinou uma geração inteira; a faixa foi escrita quatro décadas depois, quando Hanneman colecionava medalhas e livros sobre o período.",
     narrative:"Leitura editorial: mais do que sobre nazismo, a música é sobre obediência cega — o que acontece quando um símbolo passa a pensar pelas pessoas.",
     people:"Os soldados da Wehrmacht como coletivo; nenhum personagem individual é nomeado.",
     trivia:"Questionado ao longo da carreira sobre o tema, Hanneman sempre respondeu que seu interesse era histórico e vinha do pai veterano — nunca uma declaração de simpatia pelo regime.",
     sources:[["South of Heaven — Wikipedia", W+"South_of_Heaven"],["Jeff Hanneman — Wikipedia", W+"Jeff_Hanneman"]]},
    {title:"Skeletons of Society", album:"Seasons in the Abyss", year:"1990", cover:"assets/img/capa-seasons-in-the-abyss.jpg",
     composer:"Kerry King (letra e música)", cats:["apoc","politics"],
     story:"King descreve um mundo depois do colapso: sobreviventes vagando entre os “esqueletos” do que um dia foi a sociedade, sem lei, sem futuro e sem saída.",
     inspiration:"A visão de King de um apocalipse feito pelo próprio homem — não um juízo final divino, mas a ruína produzida pela sociedade.",
     context:"Escrita no fim da Guerra Fria, quando a ansiedade nuclear ainda pairava sobre a cultura popular, a faixa dialoga com o medo coletivo de um mundo pós-catástrofe.",
     narrative:"Leitura editorial: os “esqueletos” são tanto os mortos quanto as instituições vazias que restaram — a sociedade continua de pé na forma, mas oca por dentro.",
     people:"Nenhum personagem real: os protagonistas são os sobreviventes de um colapso genérico.",
     trivia:"Com andamento pesado e cadenciado, é uma das faixas mais voltadas ao groove do período clássico — contraste deliberado com a velocidade de “War Ensemble”, que abre o mesmo álbum.",
     sources:[["Seasons in the Abyss — Wikipedia", W+"Seasons_in_the_Abyss"]]},
    {title:"Chemical Warfare", album:"Haunting the Chapel (EP)", year:"1984", cover:"assets/img/capa-haunting-the-chapel.jpg",
     composer:"Jeff Hanneman e Kerry King", cats:["war","apoc"],
     story:"Escrita para o EP Haunting the Chapel, de 1984, a faixa descreve um ataque com armas químicas e o sofrimento de soldados e civis sob o gás — e se tornou um dos primeiros clássicos absolutos da banda.",
     inspiration:"Hanneman e King, ainda no segundo ano de carreira, já escolhiam a guerra como tema central — caminho que marcaria o Slayer para sempre.",
     context:"Armas químicas haviam sido usadas em larga escala na Primeira Guerra Mundial e, nos anos 1980, na Guerra Irã-Iraque (1980–1988), contemporânea ao lançamento do EP.",
     narrative:"Leitura editorial: a letra funciona como um boletim do front — imagens de sufocamento e morte invisível, sem heróis nem glória.",
     people:"Nenhum personagem real específico.",
     trivia:"A faixa ganhou uma “continuação” temática quatro anos depois: “Ghosts of War”, de South of Heaven, revisita o campo de batalha pelos olhos dos mortos.",
     sources:[["Haunting the Chapel — Wikipedia", W+"Haunting_the_Chapel"]]},
    {title:"Hell Awaits", album:"Hell Awaits", year:"1985", cover:"assets/img/capa-hell-awaits.jpg",
     composer:"Kerry King e Jeff Hanneman", cats:["satan","religion"],
     story:"A faixa-título do segundo álbum apresenta um exército de demônios aguardando a chegada das almas — o inferno como destino certo e iminente, tema central da fase mais ocultista da banda.",
     inspiration:"A estética satânica que o jovem Slayer herdou do metal britânico e levou ao extremo, em letras escritas por King e Hanneman.",
     context:"Os Estados Unidos viviam o “pânico satânico” dos anos 1980, com grupos religiosos acusando o rock pesado de corromper jovens — o Slayer respondeu dobrando a aposta na imagem infernal.",
     narrative:"Leitura editorial: o inferno da faixa não é metáfora psicológica, é cenário literal — uma ameaça anunciada na segunda pessoa, diretamente ao ouvinte.",
     people:"Nenhum personagem real: o “elenco” é formado por demônios e almas condenadas.",
     trivia:"A introdução traz vozes gravadas ao contrário que, tocadas de trás para frente, repetem “join us” (“junte-se a nós”) — um dos exemplos mais famosos de backmasking do metal.",
     sources:[["Hell Awaits — Wikipedia", W+"Hell_Awaits"]]},
    {title:"Black Magic", album:"Show No Mercy", year:"1983", cover:"assets/img/capa-show-no-mercy.jpg",
     composer:"Kerry King (letra) e Jeff Hanneman (música)", cats:["satan"],
     story:"Uma das primeiras composições da banda: o narrador se entrega a forças ocultas em troca de poder, selando um pacto do qual não há retorno.",
     inspiration:"Os temas de ocultismo e magia negra que circulavam pelo heavy metal do início dos anos 1980, filtrados pela velocidade que o Slayer estava inventando.",
     context:"Gravada para a estreia Show No Mercy (1983), quando a banda ainda dividia o som entre o heavy metal tradicional e a agressividade do hardcore punk.",
     narrative:"Leitura editorial: é a clássica narrativa de pacto — poder imediato em troca da alma — contada pelo lado de quem assina o contrato.",
     people:"Nenhum personagem real: o protagonista é um praticante fictício de magia negra.",
     trivia:"Mesmo sendo do primeiro álbum, “Black Magic” permaneceu nos repertórios ao vivo durante toda a carreira, incluindo a turnê de despedida.",
     sources:[["Show No Mercy — Wikipedia", W+"Show_No_Mercy"]]},
    {title:"The Antichrist", album:"Show No Mercy", year:"1983", cover:"assets/img/capa-show-no-mercy.jpg",
     composer:"Jeff Hanneman (letra), Jeff Hanneman e Kerry King (música)", cats:["satan","religion"],
     story:"A segunda faixa de Show No Mercy anuncia a chegada do Anticristo e o fim dos tempos, com a banda ainda adolescente despejando toda a iconografia satânica que tinha à mão.",
     inspiration:"O imaginário ocultista juvenil de Hanneman, autor da letra, na fase em que o Slayer usava maquiagem e estética abertamente satânica nos palcos.",
     context:"Em 1983, o metal extremo ainda não existia como cena: faixas como esta ajudaram a definir o vocabulário — blasfêmia, velocidade e imagens do Apocalipse bíblico.",
     narrative:"Leitura editorial: a letra funciona como profecia invertida — em vez de alertar contra o mal, o narrador celebra sua chegada iminente.",
     people:"O Anticristo, figura do imaginário bíblico cristão.",
     trivia:"Escrita quando os integrantes ainda eram adolescentes, a faixa segue entre as mais lembradas do álbum de estreia e reapareceu em registros ao vivo de todas as fases da banda.",
     sources:[["Show No Mercy — Wikipedia", W+"Show_No_Mercy"]]},
    {title:"South of Heaven", album:"South of Heaven", year:"1988", cover:"assets/img/capa-south-of-heaven.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["religion","satan"],
     story:"A faixa-título de 1988 define o lugar do título: “ao sul do céu” é a própria Terra — um mundo abandonado por Deus, onde a inocência não sobrevive.",
     inspiration:"Araya escreveu sobre um mundo sem proteção divina; Hanneman construiu a música em andamento lento e ameaçador, na contramão da velocidade de Reign in Blood.",
     context:"O álbum South of Heaven foi uma resposta deliberada ao disco anterior: em vez de competir em velocidade, a banda escolheu peso e clima — decisão documentada em entrevistas da época.",
     narrative:"Leitura editorial: o inferno aqui não fica embaixo da terra; é o mundo cotidiano, onde o mal acontece à luz do dia e ninguém desce para impedir.",
     people:"Nenhum personagem real específico.",
     trivia:"A abertura lenta, com guitarras em harmonia, virou um dos momentos mais reconhecíveis dos shows — o silêncio antes da tempestade que os fãs aprendem a esperar.",
     sources:[["South of Heaven (song) — Wikipedia", W+"South_of_Heaven_(song)"],["South of Heaven — Wikipedia", W+"South_of_Heaven"]]},
    {title:"Disciple", album:"God Hates Us All", year:"2001", cover:"assets/img/capa-god-hates-us-all.jpg",
     composer:"Kerry King (letra) e Jeff Hanneman (música)", cats:["religion","politics"],
     story:"O refrão — “God hates us all” — nasceu como provocação de King à religião organizada e acabou batizando o álbum inteiro, substituindo o título originalmente planejado.",
     inspiration:"King escreveu a letra como um ataque à fé cega e à capacidade humana de se destruir em nome de Deus.",
     context:"God Hates Us All foi lançado em 11 de setembro de 2001 — coincidência com os atentados daquele dia que a banda e a imprensa comentaram por anos, já que o disco já estava pronto e nas lojas.",
     narrative:"Leitura editorial: o “discípulo” da faixa é um fiel desiludido que devolve a Deus a hostilidade que sente receber do mundo.",
     people:"Nenhum personagem real específico.",
     trivia:"O título descartado do álbum, Soundtrack to the Apocalypse, não foi desperdiçado: batizou a caixa comemorativa de 4 discos lançada em 2003.",
     sources:[["Disciple (song) — Wikipedia", W+"Disciple_(song)"],["God Hates Us All — Wikipedia", W+"God_Hates_Us_All"]]},
    {title:"Jihad", album:"Christ Illusion", year:"2006", cover:"assets/img/capa-christ-illusion.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["terror","religion"],
     story:"A faixa é narrada do ponto de vista de um terrorista dos ataques de 11 de setembro — uma das decisões mais controversas da carreira da banda, defendida por Araya como exercício de perspectiva, não como endosso.",
     inspiration:"Araya se inspirou em textos atribuídos a Mohammed Atta, um dos sequestradores dos aviões, incluindo a carta encontrada na bagagem dele com instruções espirituais para os ataques.",
     context:"Christ Illusion enfrentou protestos religiosos em vários países; na Índia, o álbum foi retirado das lojas após pressão de grupos cristãos. Nos EUA, organizações de veteranos e famílias de vítimas criticaram “Jihad” publicamente.",
     narrative:"Leitura editorial: ao emprestar a voz ao extremista, a faixa expõe a lógica da fé usada como arma — o desconforto do ouvinte é parte do mecanismo.",
     people:"Mohammed Atta (1978–2001), um dos líderes dos sequestradores do 11 de setembro, referência indireta da letra.",
     trivia:"Araya, que é católico, declarou em entrevistas que ninguém na banda concordava com o personagem — a faixa pergunta como alguém chega àquele ponto, não celebra o ato.",
     sources:[["Jihad (song) — Wikipedia", W+"Jihad_(song)"],["Christ Illusion — Wikipedia", W+"Christ_Illusion"]]},
    {title:"God Send Death", album:"God Hates Us All", year:"2001", cover:"assets/img/capa-god-hates-us-all.jpg",
     composer:"Jeff Hanneman (música), Tom Araya e Jeff Hanneman (letra)", cats:["serial","religion","psych"],
     story:"Um assassino convicto de que Deus lhe envia as vítimas: a faixa mistura crime real e fanatismo religioso na mente de um homem que transforma fé em licença para matar.",
     inspiration:"Hanneman e Araya exploraram um tipo recorrente nos noticiários americanos — o criminoso que alega agir por ordem divina.",
     context:"Casos de assassinos que declararam obedecer a vozes ou mandamentos divinos são um tema clássico do true crime americano, e a faixa se apoia nesse imaginário documentado.",
     narrative:"Leitura editorial: a letra é o monólogo de um fanático — a “voz de Deus” funciona como espelho da psicopatia do narrador, não como presença real.",
     people:"Nenhum assassino específico é documentado como fonte direta da letra; o personagem é um arquétipo do fanático violento.",
     trivia:"É uma das faixas de God Hates Us All com a letra assinada em parceria por Araya e Hanneman — dupla que também responde por retratos de assassinos como “Dead Skin Mask” e “213”.",
     sources:[["God Hates Us All — Wikipedia", W+"God_Hates_Us_All"]]},
    {title:"Payback", album:"God Hates Us All", year:"2001", cover:"assets/img/capa-god-hates-us-all.jpg",
     composer:"Kerry King (letra e música)", cats:["psych"],
     story:"Sem metáfora nem contexto histórico: “Payback” é uma fantasia de vingança direta, olho por olho, que fecha God Hates Us All no tom mais raivoso do disco.",
     inspiration:"King descreveu a faixa em entrevistas como um acerto de contas — a resposta imaginada a quem trai, prejudica ou cruza o caminho do narrador.",
     context:"Lançada em 2001, no álbum que marcou o retorno do Slayer a um som mais seco e direto depois das experimentações dos anos 1990.",
     narrative:"Leitura editorial: a letra funciona como catarse — a violência é prometida em detalhes justamente porque acontece só dentro da música.",
     people:"Nenhum personagem real: o alvo da vingança é genérico, qualquer um que o ouvinte queira imaginar.",
     trivia:"Com pouco mais de 3 minutos, é a faixa de encerramento do álbum e uma das mais curtas e diretas de God Hates Us All.",
     sources:[["God Hates Us All — Wikipedia", W+"God_Hates_Us_All"]]},
    {title:"Dittohead", album:"Divine Intervention", year:"1994", cover:"assets/img/capa-divine-intervention.jpg",
     composer:"Kerry King (letra e música)", cats:["politics"],
     story:"“Dittohead” é o apelido dos ouvintes fiéis do radialista conservador Rush Limbaugh, que ligavam para o programa dizendo “ditto” (“idem”). King usa a voz desse cidadão furioso para atacar um sistema de justiça que, na visão do personagem, protege criminosos.",
     inspiration:"A indignação de King com casos de criminosos libertados por brechas legais — tema constante do debate público americano e do talk radio da época.",
     context:"Em 1994, os Estados Unidos discutiam crime, pena de morte e o crescimento do rádio conservador; Limbaugh era a maior voz desse movimento, e o termo “dittohead” era conhecido nacionalmente.",
     narrative:"Leitura editorial: a faixa é um retrato, não um manifesto — o narrador quer fazer justiça com as próprias mãos, e a banda expõe essa raiva em vez de assiná-la.",
     people:"Rush Limbaugh (1951–2021), radialista americano cujos ouvintes dão título à faixa.",
     trivia:"É a faixa mais rápida e curta de Divine Intervention (2:30), com andamento herdado do hardcore punk que King sempre citou como influência.",
     sources:[["Divine Intervention (Slayer album) — Wikipedia", W+"Divine_Intervention_(Slayer_album)"]]},
    {title:"Expendable Youth", album:"Seasons in the Abyss", year:"1990", cover:"assets/img/capa-seasons-in-the-abyss.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["politics","psych"],
     story:"A “juventude descartável” do título é a dos jovens recrutados pelas gangues de Los Angeles, usados como soldados de rua em guerras de território das quais raramente saem vivos.",
     inspiration:"Araya, criado na área de Los Angeles, escreveu observando a violência de gangues que cercava a vida da banda na Califórnia.",
     context:"Entre o fim dos anos 1980 e o início dos 1990, a guerra entre gangues como Crips e Bloods fez de Los Angeles uma das cidades mais violentas dos Estados Unidos, com centenas de homicídios por ano.",
     narrative:"Leitura editorial: “descartável” é o ponto central — para a sociedade e para as próprias gangues, aqueles jovens valem menos do que o território que defendem.",
     people:"Nenhum personagem real específico: os protagonistas são os jovens das gangues de Los Angeles como coletivo.",
     trivia:"É uma das várias letras de Seasons in the Abyss em que Araya troca o ocultismo dos primeiros discos por temas sociais americanos contemporâneos.",
     sources:[["Seasons in the Abyss — Wikipedia", W+"Seasons_in_the_Abyss"]]},
    {title:"Fight Till Death", album:"Show No Mercy", year:"1983", cover:"assets/img/capa-show-no-mercy.jpg",
     composer:"Jeff Hanneman (letra e música)", cats:["psych"],
     story:"Uma das primeiras letras de Hanneman: um confronto sem possibilidade de rendição, lutar até a morte como único destino dos envolvidos.",
     inspiration:"A fase inicial da banda, em que a agressividade do hardcore punk se misturava às letras de batalha do heavy metal tradicional.",
     context:"Gravada em 1983 para o álbum de estreia, financiado em parte pela própria banda e lançado pela independente Metal Blade Records.",
     narrative:"Leitura editorial: sem vilão sobrenatural nem contexto histórico, a faixa é violência em estado puro — o embrião do que o Slayer faria com temas bem mais pesados depois.",
     people:"Nenhum personagem real: os combatentes são genéricos.",
     trivia:"A faixa já mostrava, em 1983, a velocidade acima do padrão do heavy metal da época — assinatura que o Slayer levaria ao extremo três anos depois, em Reign in Blood.",
     sources:[["Show No Mercy — Wikipedia", W+"Show_No_Mercy"]]},
    {title:"Ghosts of War", album:"South of Heaven", year:"1988", cover:"assets/img/capa-south-of-heaven.jpg",
     composer:"Jeff Hanneman e Kerry King", cats:["war"],
     story:"Os “fantasmas da guerra” são os soldados mortos que não deixam o campo de batalha: a faixa revisita o tema de “Chemical Warfare” (1984) do ponto de vista de quem já morreu lutando.",
     inspiration:"O fascínio contínuo de Hanneman por história militar — aqui, menos pela batalha em si e mais pelo que sobra dela.",
     context:"Quatro anos depois do EP Haunting the Chapel, a banda retorna ao front: onde “Chemical Warfare” descrevia o ataque, “Ghosts of War” descreve o rescaldo eterno.",
     narrative:"Leitura editorial: a guerra não termina para os mortos da faixa — a assombração é a memória do conflito, que continua matando muito depois do último tiro.",
     people:"Nenhum personagem real: os protagonistas são soldados mortos anônimos.",
     trivia:"A ligação entre as duas faixas é assumida pela própria banda: “Ghosts of War” funciona como uma segunda parte temática de “Chemical Warfare”.",
     sources:[["South of Heaven — Wikipedia", W+"South_of_Heaven"]]},
    {title:"Seasons in the Abyss", album:"Seasons in the Abyss", year:"1990", cover:"assets/img/capa-seasons-in-the-abyss.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["psych","apoc"],
     story:"A faixa-título que fecha o álbum de 1990 retrata uma mente presa dentro de si mesma: o “abismo” é interno, e as “estações” são os ciclos de uma insanidade que sempre retorna.",
     inspiration:"Araya escreveu sobre isolamento mental e loucura, em contraste com os temas externos — guerra e crime — que dominam o restante do disco.",
     context:"Seasons in the Abyss consolidou o Slayer nas arenas em 1990; a faixa-título, mais longa e climática, ganhou um videoclipe filmado no Egito, com a banda diante das pirâmides.",
     narrative:"Leitura editorial: o narrador não luta contra um inimigo, mas contra a própria percepção — o terror aqui é não conseguir sair da própria cabeça.",
     people:"Nenhum personagem real: o protagonista é uma mente em colapso.",
     trivia:"O videoclipe oficial de “Seasons in the Abyss” foi gravado no Cairo, com a banda tocando em frente às pirâmides de Gizé — um dos clipes mais lembrados da era clássica.",
     sources:[["Seasons in the Abyss (song) — Wikipedia", W+"Seasons_in_the_Abyss_(song)"],["Seasons in the Abyss — Wikipedia", W+"Seasons_in_the_Abyss"]]},
    {title:"World Painted Blood", album:"World Painted Blood", year:"2009", cover:"assets/img/capa-world-painted-blood.jpg",
     composer:"Jeff Hanneman e Kerry King", cats:["apoc","politics"],
     story:"A faixa-título do álbum de 2009 descreve a humanidade destruindo a si mesma até “pintar o mundo de sangue” — um apocalipse sem deuses nem demônios, causado apenas pelo homem.",
     inspiration:"Hanneman falou, à época, sobre o fim do mundo como obra humana, em meio às profecias populares que apontavam 2012 como data do juízo final.",
     context:"O álbum saiu em 2009, no auge do burburinho sobre o calendário maia e o suposto fim do mundo em 2012 — a faixa transforma a profecia da moda em retrato da autodestruição real.",
     narrative:"Leitura editorial: diferente das faixas satânicas dos anos 1980, aqui não há inferno esperando — o homem dispensa ajuda sobrenatural para destruir tudo.",
     people:"Nenhum personagem real: a protagonista é a própria humanidade.",
     trivia:"World Painted Blood teve quatro capas alternativas em edição limitada que, colocadas lado a lado, formam um mapa-múndi desenhado em manchas de sangue.",
     sources:[["World Painted Blood (song) — Wikipedia", W+"World_Painted_Blood_(song)"],["World Painted Blood — Wikipedia", W+"World_Painted_Blood"]]},
    {title:"Repentless", album:"Repentless", year:"2015", cover:"assets/img/capa-repentless.jpg",
     composer:"Kerry King (letra e música)", cats:["religion"],
     story:"A faixa-título do último álbum é um manifesto: viver sem arrependimento, sem pedir desculpas pelo que se é — atitude que King transformou em homenagem ao parceiro que havia perdido.",
     inspiration:"King chamou a faixa de sua “canção Hanneman”: escreveu pensando no jeito de Jeff viver e tocar — intenso, teimoso e sem nunca se desculpar por isso.",
     context:"Repentless (2015) foi o primeiro álbum sem Hanneman, morto em 2013. A faixa-título abriu os shows da fase final e virou o lema da despedida da banda.",
     narrative:"Leitura editorial: “sem arrependimento” aqui não é só provocação religiosa — é uma declaração de identidade de uma banda que nunca negociou o próprio som.",
     people:"Jeff Hanneman (1964–2013), cofundador do Slayer, homenageado por King na composição.",
     trivia:"O videoclipe oficial foi gravado dentro de uma prisão, com participação de atores conhecidos do cinema de terror, como Danny Trejo, e abre a trilogia de clipes interligados do álbum.",
     sources:[["Repentless — Wikipedia", W+"Repentless"]]},
    {title:"Eyes of the Insane", album:"Christ Illusion", year:"2006", cover:"assets/img/capa-christ-illusion.jpg",
     composer:"Tom Araya (letra) e Jeff Hanneman (música)", cats:["war","psych"],
     story:"Um soldado volta da guerra incapaz de desligar: insônia, paranoia e colapso mental narrados por dentro, até o desfecho trágico que a faixa sugere sem precisar mostrar.",
     inspiration:"Araya escreveu a letra depois de ler uma reportagem da revista Texas Monthly sobre a saúde mental e os suicídios de soldados americanos que voltavam da Guerra do Iraque.",
     context:"Em 2006, os Estados Unidos debatiam publicamente o custo humano da Guerra do Iraque sobre os veteranos — transtorno de estresse pós-traumático, abandono e suicídio entre militares.",
     narrative:"Leitura editorial: os “olhos do insano” são os de quem viu o que não consegue desaprender a ver; a loucura da faixa é consequência, não essência do personagem.",
     people:"Os veteranos americanos da Guerra do Iraque como coletivo — a reportagem que inspirou Araya reunia histórias reais de soldados.",
     trivia:"A faixa venceu o Grammy de Melhor Performance de Metal em 2007 — o primeiro Grammy da carreira do Slayer.",
     sources:[["Eyes of the Insane — Wikipedia", W+"Eyes_of_the_Insane"],["Christ Illusion — Wikipedia", W+"Christ_Illusion"]]}
  ];

  /* ===== Áudio: reaproveita os dados da discografia ===== */
  function btlDiscAlbum(albumTitle){ return albumTitle.replace(/ \(EP\)$/, ""); }
  function btlTrackSrc(albumTitle, trackTitle){
    if(typeof albums === "undefined" || typeof archiveAudio === "undefined") return null;
    albumTitle = btlDiscAlbum(albumTitle);
    for(var i=0;i<albums.length;i++){
      if(albums[i].t !== albumTitle) continue;
      var tracks = albums[i].tracks || [];
      for(var j=0;j<tracks.length;j++){
        if(tracks[j][0] !== trackTitle) continue;
        if(tracks[j][2]) return tracks[j][2];
        var info = archiveAudio[albumTitle];
        if(info && info.files && info.files[j]) return info.base + info.files[j];
        return null;
      }
      return null;
    }
    return null;
  }

  (function initBehindLyrics(){
    var grid = document.getElementById("btlGrid");
    if(!grid) return;
    var chipsBox = document.getElementById("btlCats");
    var searchInput = document.getElementById("btlSearch");
    var albumSelect = document.getElementById("btlAlbum");
    var countEl = document.getElementById("btlCount");
    var emptyEl = document.getElementById("btlEmpty");
    var detail = document.getElementById("btlDetail");
    var activeCat = "all", openTitle = null;

    /* Filtro por álbum */
    var albumNames = [];
    BTL_SONGS.forEach(function(s){ if(albumNames.indexOf(s.album) < 0) albumNames.push(s.album); });
    albumNames.sort(function(a,b){
      var ya = 0, yb = 0;
      BTL_SONGS.forEach(function(s){ if(s.album===a) ya = +s.year; if(s.album===b) yb = +s.year; });
      return ya - yb;
    });
    var optAll = document.createElement("option");
    optAll.value = "all"; optAll.textContent = "Todos os álbuns";
    albumSelect.appendChild(optAll);
    albumNames.forEach(function(name){
      var year = "";
      BTL_SONGS.forEach(function(s){ if(s.album===name) year = s.year; });
      var o = document.createElement("option");
      o.value = name; o.textContent = name + " (" + year + ")";
      albumSelect.appendChild(o);
    });

    /* Chips de categoria */
    var chipDefs = [{id:"all", name:"Todas as categorias"}].concat(BTL_CATEGORIES);
    var chipBtns = [];
    chipDefs.forEach(function(def){
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = def.name;
      b.setAttribute("aria-pressed", def.id === "all" ? "true" : "false");
      b.addEventListener("click", function(){
        activeCat = def.id;
        chipBtns.forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        render();
      });
      chipsBox.appendChild(b);
      chipBtns.push(b);
    });

    function matches(s){
      if(activeCat !== "all" && s.cats.indexOf(activeCat) < 0) return false;
      if(albumSelect.value !== "all" && s.album !== albumSelect.value) return false;
      var q = searchInput.value.trim().toLowerCase();
      if(q && s.title.toLowerCase().indexOf(q) < 0) return false;
      return true;
    }

    function render(){
      grid.innerHTML = "";
      var shown = 0;
      BTL_SONGS.forEach(function(s){
        if(!matches(s)) return;
        shown++;
        var card = document.createElement("button");
        card.type = "button";
        card.className = "btl-card";
        card.setAttribute("aria-expanded", openTitle === s.title ? "true" : "false");
        card.setAttribute("aria-label", "Abrir a história de " + s.title + ", de " + s.album + " (" + s.year + ")");
        var img = document.createElement("img");
        img.src = s.cover; img.alt = "Capa oficial do álbum " + s.album + " (" + s.year + "), do Slayer";
        img.loading = "lazy"; img.width = 500; img.height = 500;
        var body = document.createElement("span"); body.className = "btl-card-body";
        var h = document.createElement("span"); h.className = "btl-card-title"; h.textContent = s.title;
        var meta = document.createElement("span"); meta.className = "btl-card-meta";
        meta.textContent = s.album + " · " + s.year;
        var cats = document.createElement("span"); cats.className = "btl-card-cats";
        s.cats.forEach(function(c){
          var chip = document.createElement("span"); chip.className = "chip chip-cat"; chip.textContent = catName(c);
          cats.appendChild(chip);
        });
        var go = document.createElement("span"); go.className = "btl-card-go"; go.textContent = "Ler a história →";
        body.appendChild(h); body.appendChild(meta); body.appendChild(cats); body.appendChild(go);
        card.appendChild(img); card.appendChild(body);
        card.addEventListener("click", function(){ openDetail(s, card); });
        grid.appendChild(card);
      });
      countEl.textContent = shown === BTL_SONGS.length
        ? BTL_SONGS.length + " histórias no arquivo"
        : shown + " de " + BTL_SONGS.length + " histórias";
      emptyEl.hidden = shown !== 0;
    }

    function field(label, text){
      var wrap = document.createElement("div");
      wrap.className = "btl-field";
      var h = document.createElement("h4"); h.textContent = label;
      var p = document.createElement("p"); p.textContent = text;
      wrap.appendChild(h); wrap.appendChild(p);
      return wrap;
    }

    function closeDetail(){
      openTitle = null;
      detail.hidden = true;
      detail.innerHTML = "";
      Array.prototype.forEach.call(grid.querySelectorAll(".btl-card"), function(c){
        c.setAttribute("aria-expanded", "false");
      });
    }

    function openDetail(s, card){
      if(openTitle === s.title && !detail.hidden){ closeDetail(); return; }
      openTitle = s.title;
      Array.prototype.forEach.call(grid.querySelectorAll(".btl-card"), function(c){
        c.setAttribute("aria-expanded", "false");
      });
      if(card) card.setAttribute("aria-expanded", "true");
      detail.innerHTML = "";
      detail.hidden = false;

      var head = document.createElement("div"); head.className = "btl-detail-head";
      var img = document.createElement("img");
      img.src = s.cover; img.alt = "Capa oficial do álbum " + s.album + " (" + s.year + "), do Slayer";
      img.width = 500; img.height = 500;
      var hinfo = document.createElement("div"); hinfo.className = "btl-detail-info";
      var kicker = document.createElement("p"); kicker.className = "btl-detail-kicker";
      kicker.textContent = s.album + " · " + s.year;
      var h3 = document.createElement("h3"); h3.textContent = s.title;
      var comp = document.createElement("p"); comp.className = "btl-detail-comp";
      comp.textContent = "Composição: " + s.composer;
      var cats = document.createElement("div"); cats.className = "btl-card-cats";
      s.cats.forEach(function(c){
        var chip = document.createElement("span"); chip.className = "chip chip-cat"; chip.textContent = catName(c);
        cats.appendChild(chip);
      });
      hinfo.appendChild(kicker); hinfo.appendChild(h3); hinfo.appendChild(comp); hinfo.appendChild(cats);
      var src = btlTrackSrc(s.album, s.title);
      if(src){
        var play = document.createElement("button");
        play.type = "button"; play.className = "btl-play";
        play.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
        var lbl = document.createElement("span"); lbl.textContent = "Ouvir a faixa no player do topo";
        play.appendChild(lbl);
        play.setAttribute("aria-label", "Ouvir " + s.title + " no player do topo");
        play.addEventListener("click", function(){
          if(window.SLAYER_PLAY_TRACK) window.SLAYER_PLAY_TRACK(btlDiscAlbum(s.album), s.title);
          var nav = document.querySelector("nav");
          if(nav) nav.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        hinfo.appendChild(play);
      }
      var close = document.createElement("button");
      close.type = "button"; close.className = "video-close btl-close";
      close.setAttribute("aria-label", "Fechar a história de " + s.title);
      close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg>';
      close.addEventListener("click", closeDetail);
      head.appendChild(img); head.appendChild(hinfo); head.appendChild(close);
      detail.appendChild(head);

      var fields = document.createElement("div"); fields.className = "btl-fields";
      fields.appendChild(field("História por trás da composição", s.story));
      fields.appendChild(field("Inspiração do compositor", s.inspiration));
      fields.appendChild(field("Contexto histórico", s.context));
      fields.appendChild(field("Narrativa e interpretação", s.narrative));
      fields.appendChild(field("Personagens históricos ou reais", s.people));
      fields.appendChild(field("Curiosidades", s.trivia));
      detail.appendChild(fields);

      var srcBox = document.createElement("div"); srcBox.className = "btl-sources";
      var sh = document.createElement("h4"); sh.textContent = "Fontes e referências";
      srcBox.appendChild(sh);
      var ul = document.createElement("ul");
      s.sources.forEach(function(pair){
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = pair[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = pair[0];
        li.appendChild(a); ul.appendChild(li);
      });
      srcBox.appendChild(ul);
      var note = document.createElement("p"); note.className = "btl-note";
      note.textContent = "Fatos e declarações seguem as fontes acima; trechos identificados como “leitura editorial” são interpretação deste arquivo de fã, não declarações da banda. As letras não são reproduzidas por direitos autorais.";
      srcBox.appendChild(note);
      detail.appendChild(srcBox);

      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    searchInput.addEventListener("input", render);
    albumSelect.addEventListener("change", render);
    render();
  })();
