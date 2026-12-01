{
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const YTS=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
/* ============ TECHNIK-ANIMATIONEN (übernommen aus BOXCAMP, erweitert) ============ */
const G={L:"58,40 68,52 70,30",R:"55,42 64,55 66,28"},LG={F:"55,80 70,101 74,126",B:"55,80 46,102 36,126"};
const MOVES={
 stance:{t:"Grundstellung",d:"Füße schulterbreit versetzt, hintere Ferse leicht hoch, Kinn runter, Fäuste an den Wangen.",g:["0 0","0 2","0 0"]},
 step:{t:"Step-Drag",d:"Fuß in Laufrichtung tritt zuerst, der andere zieht nach. Nie kreuzen.",g:["0 0","14 0","14 0","0 0"],gl:1},
 jab:{t:"Jab (1)",d:"Führhand gerade raus, Faust dreht am Ende, Schulter schützt das Kinn, gleicher Weg zurück.",L:[G.L,"58,40 82,36 106,32",G.L],g:["0 0","3 0","0 0"]},
 cross:{t:"Cross (2)",d:"Hintere Ferse dreht, Hüfte rotiert, Schlaghand gerade. Führhand bleibt am Kinn.",R:[G.R,"55,42 82,36 108,32",G.R],g:["0 0","7 0","0 0"]},
 hook:{t:"Lead Hook (3)",d:"Arm 90°, Ellbogen auf Fausthöhe, vorderer Fuß + Hüfte drehen. Nicht ausholen.",L:[G.L,"58,40 78,30 84,42",G.L],g:["0 0","4 0","0 0"]},
 upper:{t:"Uppercut (5/6)",d:"Kurz in die Knie, aus Beinen + Hüfte nach oben. Hand nicht fallen lassen.",R:[G.R,"55,42 62,64 70,58","55,42 70,52 80,30",G.R],g:["0 0","0 6","0 -2","0 0"]},
 slip:{t:"Slip",d:"Kopf aus der Schlaglinie – aus Knie & Hüfte, nur Zentimeter. Hände oben, Augen offen.",g:["0 0","6 7","0 0","-5 6","0 0"]},
 roll:{t:"Roll",d:"In die Knie, Oberkörper im U unter dem Haken durch. Rücken gerade.",g:["0 0","5 14","-4 14","-4 0","0 0"]},
 block:{t:"Block",d:"Deckung fest, Ellbogen eng. Schlag mit Unterarm fangen, sofort kontern.",L:[G.L,"58,40 66,48 66,26",G.L],R:[G.R,"55,42 62,50 62,24",G.R],g:["0 0","-2 2","0 0"]},
 body:{t:"Körperschlag",d:"In die Knie statt vorbeugen. Kopf bleibt hinter der Führhand.",L:[G.L,"58,40 80,52 104,58",G.L],g:["0 0","3 10","0 0"]},
 pivot:{t:"Pivot",d:"Auf dem vorderen Fußballen drehen, hinterer Fuß schwingt ~45°. Neuer Winkel.",g:["0 0","-8 0","-8 0","0 0"]},
 teep:{t:"Teep (Push Kick)",d:"Knie hoch, Ferse/Ballen gerade nach vorn in den Bauch schieben, Hüfte nach vorn.",FL:[LG.F,"55,80 76,76 100,74",LG.F],g:["0 0","-6 0","0 0"]},
 kick:{t:"Low/Middle Kick",d:"Auf dem Standbein-Ballen drehen, Hüfte durch, mit dem Schienbein treffen. Arm schwingt zum Ausgleich.",BL:[LG.B,"55,80 76,82 102,70",LG.B],R:[G.R,"55,42 46,56 38,64",G.R],g:["0 0","-4 0","0 0"]},
 knee:{t:"Knie",d:"Hüfte nach vorn schieben, Knie gerade hoch, Hände ziehen den Gegner runter.",BL:[LG.B,"55,80 78,70 76,96",LG.B],L:[G.L,"58,40 82,40 74,58",G.L],R:[G.R,"55,42 80,42 72,60",G.R]},
 sprawl:{t:"Sprawl",d:"Beine explosiv nach hinten, Hüfte schwer auf den Boden, Hände abstützen, sofort wieder hoch.",g:["0 0","-10 30","0 0"],FL:[LG.F,"45,110 26,118 6,124",LG.F],BL:[LG.B,"45,110 24,120 2,126",LG.B],L:[G.L,"58,40 64,70 66,94",G.L],R:[G.R,"55,42 60,70 62,94",G.R]},
 shot:{t:"Double-Leg Shot",d:"Level-Change (in die Knie), dann großer Schritt zwischen die Beine, Knie setzt ab, Kopf hoch, Rücken gerade.",g:["0 0","16 22","0 0"],FL:[LG.F,"71,102 92,112 96,126",LG.F],BL:[LG.B,"71,102 54,126 34,126",LG.B],L:[G.L,"58,40 78,50 94,54",G.L],R:[G.R,"55,42 76,54 92,58",G.R]},
 breakfall:{t:"Fallschule (Ukemi)",d:"Kinn zur Brust, rund abrollen, mit beiden Armen flach auf die Matte schlagen. Nur auf weichem Untergrund!",rot:["0","-80","-80","0"],L:[G.L,"58,40 50,56 38,66","58,40 50,56 38,66",G.L],R:[G.R,"55,42 46,58 34,68","55,42 46,58 34,68",G.R]},
 uchi:{t:"Wurf-Eingang (Uchikomi)",d:"Mit beiden Armen ziehen, eindrehen, Hüfte tiefer als die des Gegners, Knie gebeugt.",g:["0 0","10 10","0 0"],L:[G.L,"58,40 76,38 70,52",G.L],R:[G.R,"55,42 74,44 66,56",G.R]},
 squat:{t:"Kniebeuge",d:"Brust raus, Hüfte nach hinten-unten, Knie folgen den Zehen, Fersen bleiben am Boden.",g:["0 0","0 18","0 0"],FL:[LG.F,"55,98 76,104 74,126",LG.F],BL:[LG.B,"55,98 40,108 36,126",LG.B]}
};
function fig(k){const m=MOVES[k];if(!m)return"";const v=a=>a.join(";"),dur=k=="stance"?"2s":"1.5s",
 an=a=>a&&a.length>1?`<animate attributeName="points" values="${v(a)}" dur="${dur}" repeatCount="indefinite"/>`:"",
 tr=(a,t="translate")=>`<animateTransform attributeName="transform" type="${t}" values="${v(a)}" dur="${dur}" repeatCount="indefinite"/>`,
 L=m.L||[G.L],R=m.R||[G.R],F=m.FL||[LG.F],B=m.BL||[LG.B];
 return `<svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><line x1="0" y1="128" x2="130" y2="128" stroke="#2a2a2e" stroke-width="2"/>
 <g stroke-linecap="round" stroke-linejoin="round" fill="none">${m.rot?tr(m.rot.map(r=>r+" 40 126"),"rotate"):""}
 <g stroke="#666" stroke-width="5">${m.gl?tr(m.g):""}<polyline points="${B[0]}">${an(B)}</polyline><polyline points="${F[0]}" stroke="#999">${an(F)}</polyline></g>
 <g>${m.g?tr(m.g):""}<line x1="58" y1="32" x2="55" y2="80" stroke="#ddd" stroke-width="6"/><circle cx="60" cy="20" r="10" fill="#ddd" stroke="none"/>
 <polyline points="${R[0]}" stroke="#888" stroke-width="5">${an(R)}</polyline><polyline points="${L[0]}" stroke="#ff1f3d" stroke-width="5">${an(L)}</polyline></g></g></svg>`}
/* ============ ÜBUNGSBIBLIOTHEK ============ */
// d: box|mma|sambo|kraft|kond|mob · l: h=Heim b=Boxsack g=Studio · kg: Gewicht loggen
const EX=[
["stance","Grundstellung & Deckung","box","hbg","stance","Halten und alle 10 s checken: Füße versetzt, Ferse hoch, Kinn unten, Ellbogen eng.",[["Kinn hoch","Kinn zur Brust, Blick unter den Augenbrauen"],["Füße auf einer Linie","Füße wie auf zwei Bahngleisen"]],["Kinn runter","Ellbogen eng","Ferse hoch"],"Boxen Grundstellung Anfänger"],
["step","Step-Drag Beinarbeit","box","hbg","step","Kleine Schritte in alle Richtungen. Fuß in Laufrichtung zuerst.",[["Füße kreuzen","Immer der Fuß in Laufrichtung zuerst"],["Hüpfen statt Schritt","Flach über den Boden gleiten"]],["Vor","Zurück","Links","Rechts","Vor-Vor","Zurück-Zurück"],"boxing footwork step drag beginner"],
["jab","Jab-Technik","box","hbg","jab","Zeitlupe: raus – Faust drehen – zurück. Erst Qualität, dann Tempo.",[["Hand fällt beim Zurückholen","Gleicher Weg zurück an die Wange"],["Ellbogen fliegt raus","Ellbogen zeigt nach unten"]],["1","1-1","Vor + 1","1 + Zurück"],"how to throw a jab boxing"],
["cross","Cross-Technik","box","hbg","cross","Fuß → Hüfte → Schulter → Faust. Führhand bleibt am Kinn.",[["Nur aus dem Arm","Hintere Ferse dreht, Hüfte schiebt"],["Kippt über das vordere Knie","Kopf bleibt über der Mitte"]],["2","1-2","2"],"Jab Cross Technik Boxen"],
["onetwo","1-2 Kombination","box","hbg","cross","Jab misst die Distanz, Cross folgt sofort. Nach der Kombi raus.",[["Führhand fällt beim Cross","Führhand klebt an der Wange"],["Schlag hängt draußen","Schneller zurück als raus"]],["1-2","1-1-2","1-2 + Zurück","Vor + 1-2"],"boxing 1-2 combination beginner"],
["hook","Lead Hook","box","hbg","hook","Arm im 90°-Winkel einfrieren, nur Fuß + Hüfte drehen den Schlag.",[["Weit ausgeholt","Direkt aus der Deckung, kurzer Weg"],["Ellbogen tief","Ellbogen auf Fausthöhe"],["Nur der Arm dreht","Vorderer Fuß dreht ein, Hüfte führt"]],["3","1-2-3","3-2"],"lead hook tutorial boxing beginner"],
["upper","Uppercuts","box","hbg","upper","Leicht in die Knie laden, aus den Beinen hoch. Faust zeigt zu dir.",[["Hand fällt zum Ausholen","Über die Knie laden, nicht über den Arm"],["Hüfte springt hoch","Hüfte bleibt tief"]],["6","5","5-6","1-6-3-2"],"Uppercut Technik Boxen"],
["slip","Slip-Drill","box","hbg","slip","Slip außen am Jab, innen am Cross. Nur Zentimeter, aus den Knien.",[["Slip zu groß","Nur aus der Schlaglinie"],["Augen zu","Augen immer beim Gegner"],["Hände fallen","Deckung bleibt oben"]],["Slip rechts","Slip links","Doppel-Slip","1-2 Slip 2"],"Slip Abtauchen Boxen Anfänger"],
["roll","Roll-Drill","box","hbg","roll","U-Bewegung unter dem Haken durch, danach sofort kontern.",[["Runder Rücken","In die Knie, Rücken gerade"],["Hände fallen beim Roll","Deckung bleibt am Kopf"]],["Roll","Roll → 3","Roll → 2-3"],"boxing roll under hook tutorial"],
["block","Block & Konter","box","hbg","block","Auf Ansage blocken (Deckung fester, Ellbogen eng), dann sofort kontern.",[["Augen zu beim Block","Durch die Handschuhe schauen"],["Kein Konter","Jede Verteidigung endet mit einem Schlag"]],["Block → 2","Block → 1-2","Block → 3"],"boxing blocking and countering beginner"],
["pivot","Pivot & Winkel","box","hbg","pivot","Nach der Kombi auf dem vorderen Ballen drehen – neuer Winkel.",[["Pivot zu groß","Viertel-Drehung reicht"],["Stehenbleiben nach der Kombi","Jede Kombi endet mit Bewegung"]],["1-2 Pivot","1-2-3 Pivot","Pivot 2"],"Boxen Winkel Pivot Anfänger"],
["body","Körperschläge","box","hbg","body","In die Knie für den Körper. Kopf bleibt hinter der Deckung.",[["Oberkörper beugt sich vor","Kniebeuge statt Verbeugung"]],["1 Körper","1-2 Körper","3 Körper 3 Kopf"],"body shot technique boxing"],
["shadow","Schattenboxen-Runden","box","h","jab","Freies Schattenboxen. Ansagen folgen, Deckung bis zur Glocke.",[["Hände fallen bei Müdigkeit","Deckung ist Pflicht bis zur Glocke"],["Luft anhalten","Bei jedem Schlag kurz ausatmen"]],null,"shadow boxing workout follow along"],
["bag","Boxsack-Runden","box","bg","cross","Bandagen + Handschuhe! Locker bewegen, Kombis in den Sack, raus aus der Distanz.",[["Sack drücken statt schlagen","Schnappen: treffen und sofort zurück"],["Am Sack kleben","Rein – Kombi – raus"]],null,"heavy bag workout beginner"],
["sprawl","Sprawl","mma","hbg","sprawl","Beine explosiv zurück, Hüfte runter, sofort zurück in Stellung.",[["Knie landen auf dem Boden","Beine gestreckt nach hinten, Hüfte drückt"],["Zu langsam hoch","Sofort zurück in die Kampfstellung"]],["Sprawl!","1-2 Sprawl","Sprawl 1-2"],"MMA sprawl technique tutorial"],
["shot","Double-Leg Eingang","mma","hbg","shot","Level-Change, Penetration-Step, Knie setzt kurz ab, Kopf hoch. Auf weichem Boden üben.",[["Bücken statt Knie beugen","Hüfte runter, Rücken gerade"],["Kopf schaut nach unten","Kopf hoch, Blick nach vorn"]],["Shot!","1-2 Shot","Level-Change"],"double leg takedown penetration step drill"],
["teep","Teep / Push Kick","mma","hbg","teep","Knie hoch, Fuß gerade raus schieben, schnell zurück in Stellung.",[["Kick ohne Hüfte","Hüfte nach vorn schieben"],["Hände fallen","Deckung bleibt oben"]],["Teep","Teep 1-2","1-2 Teep"],"teep push kick tutorial"],
["kick","Low & Middle Kick","mma","hbg","kick","Standbein-Ballen dreht, Hüfte durch, Schienbein trifft. Kontrolliert, erst langsam.",[["Standbein dreht nicht","Ballen dreht – Ferse zeigt zum Ziel"],["Mit dem Fuß treffen","Mit dem Schienbein treffen"]],["Low Kick","1-2 Low Kick","1-2-3 Kick"],"roundhouse low kick tutorial beginner"],
["knee","Knie-Stöße","mma","hbg","knee","Hüfte vor, Knie hoch, mit den Händen runterziehen.",[["Oberkörper lehnt zurück","Hüfte nach vorn, Oberkörper aufrecht"]],["Knie!","Knie Knie","1-2 Knie"],"muay thai knee strike tutorial"],
["shrimp","Shrimp (Hüftflucht)","mma","hg",null,"Auf dem Rücken: Fuß aufstellen, Hüfte seitlich wegschieben, zum Kopf hin rutschen. Bahnen am Boden.",[["Nur rutschen ohne Hüfte","Hüfte hoch und seitlich wegschieben"]],["Shrimp links","Shrimp rechts"],"BJJ shrimp hip escape drill"],
["standup","Technical Stand-Up","mma","hg",null,"Aus dem Sitzen: Hand und Fuß abstützen, Bein nach hinten durchziehen, in Stellung aufstehen.",[["Kopf vorne ungeschützt","Freie Hand schützt den Kopf"]],null,"technical stand up tutorial"],
["gnp","Ground & Pound am Sack","mma","b","body","Sack auf den Boden legen, Knie drauf, kurze Schläge, Haltung behalten.",[["Zu weit ausholen","Kurze, schnelle Schläge"]],["Links-Rechts","Ellbogen-Position","Vollgas!"],"ground and pound heavy bag drill"],
["mmashadow","MMA-Schattenrunden","mma","hbg","kick","Schläge, Kicks, Sprawls und Shots frei kombinieren.",[["Nach dem Kick offen","Sofort zurück in die Deckung"],["Level-Change ohne Täuschung","Erst Schläge hoch, dann runter"]],null,"MMA shadow boxing workout"],
["breakfall","Fallschule (Ukemi)","sambo","hg","breakfall","Nur auf Matte/weichem Boden! Rückwärts und seitlich fallen, Kinn zur Brust, abschlagen.",[["Kopf schlägt auf","Kinn fest zur Brust"],["Mit der Hand abstützen","Ganzer Arm schlägt flach ab"]],["Rückwärts","Seitlich links","Seitlich rechts"],"Fallschule Judo Ukemi Anfänger"],
["uchi","Wurf-Eingänge (Uchikomi)","sambo","hbg","uchi","Solo oder mit Gummiband: Ziehen, eindrehen, Hüfte tief. Würfe selbst nur im Verein mit Partner & Matte.",[["Hüfte zu hoch","Knie beugen, unter die Hüfte des Gegners"],["Arme ziehen nicht","Beide Arme ziehen beim Eindrehen"]],["Eingang links","Eingang rechts","Hüfte rein"],"uchikomi hip throw entry solo drill"],
["sweep","Fußfeger-Drill","sambo","hbg","step","Seitwärts gleiten, mit der Fußsohle tief und im Timing fegen (Okuri/De-Ashi-Bewegung).",[["Fegen mit den Zehen","Mit der Fußsohle fegen"],["Steif in der Hüfte","Locker in den Knien bleiben"]],["Fegen links","Fegen rechts"],"de ashi barai solo drill"],
["grip","Griffkraft (Handtuch)","sambo","hbg",null,"Handtuch über Stange/Tür: Hängen oder Handtuch-Rudern. Griffkraft entscheidet im Sambo.",[["Schultern hängen passiv","Schultern aktiv nach unten ziehen"]],null,"towel grip training grappling"],
["bridge","Hüftbrücke & Bridge-Escape","sambo","hg",null,"Auf dem Rücken: Hüfte explosiv hoch, über die Schulter drehen. Kein Nackenbrücken ohne Trainer.",[["Druck auf den Nacken","Druck auf Schultern und Füße"]],["Brücke!","Brücke links","Brücke rechts"],"bridge and roll escape drill"],
["samboshadow","Sambo-Schattenrunden","sambo","hbg","uchi","Griffkampf simulieren, Eingänge, Feger und Fallschule-Rollen verbinden.",[["Statisch stehen","Ständig in Bewegung, Griffe wechseln"]],null,"sambo shadow drill"],
["pushup","Liegestütze","kraft","hb",null,"Körper gerade wie ein Brett, Ellbogen ~45°, Brust bis kurz über den Boden.",[["Hüfte hängt durch","Bauch und Po fest"],["Halbe Wiederholungen","Volle Bewegung, notfalls auf Knien"]],null,"perfect push up form"],
["squat","Kniebeugen","kraft","hb","squat","Hüfte nach hinten-unten, Knie folgen den Zehen, Fersen bleiben am Boden.",[["Fersen heben ab","Gewicht auf ganzen Fuß"],["Knie fallen nach innen","Knie nach außen drücken"]],null,"bodyweight squat form"],
["pike","Pike-Liegestütze (Schultern)","kraft","hb",null,"Hüfte hoch (umgedrehtes V), Kopf zwischen die Hände senken.",[["Ellbogen weit offen","Ellbogen eng nach hinten"]],null,"pike push up tutorial"],
["dips","Dips (Stuhl/Barren)","kraft","hbg",null,"Schultern nach hinten-unten, bis ~90° im Ellbogen.",[["Schultern rollen nach vorn","Brust raus, Schultern weg von den Ohren"]],null,"dips proper form"],
["plank","Plank","kraft","hbg",null,"Unterarme, Körper gerade, Bauch fest, ruhig atmen.",[["Po zu hoch","Linie Schulter–Hüfte–Ferse"]],null,"plank proper form"],
["rowh","Rudern (Tisch/Handtuch)","kraft","hb",null,"Unter stabilem Tisch: Brust zur Kante ziehen. Alternativ Handtuch um Türgriff.",[["Schultern hochgezogen","Schulterblätter zusammen und runter"]],null,"inverted row table at home"],
["lunge","Ausfallschritte","kraft","hbg",null,"Großer Schritt, hinteres Knie Richtung Boden, Oberkörper aufrecht.",[["Vorderes Knie knickt ein","Knie über dem Fuß halten"]],null,"lunge proper form"],
["glute","Hüftbrücke (einbeinig)","kraft","hb",null,"Rücken am Boden, Ferse drückt, Hüfte hoch, oben 1 s halten.",[["Hohlkreuz oben","Po anspannen, Rippen runter"]],null,"single leg glute bridge"],
["hollow","Hollow Hold","kraft","hbg",null,"Rücken flach am Boden, Arme und Beine gestreckt knapp über dem Boden.",[["Unterer Rücken hebt ab","Bauchnabel zum Boden drücken"]],null,"hollow body hold tutorial"],
["bench","Bankdrücken","kraft","g",null,"Schulterblätter zusammen, Stange zur unteren Brust, Füße fest. Mit Partner/Safety-Pins.",[["Ellbogen 90° ausgestellt","Ellbogen ~45°"],["Po hebt ab","Po bleibt auf der Bank"]],null,"bench press form beginner",1],
["bsquat","Kniebeuge (Langhantel)","kraft","g","squat","Stange auf dem oberen Rücken, Bauch fest, mindestens bis parallel.",[["Rundrücken","Brust raus, Bauch fest"],["Knie fallen ein","Knie nach außen"]],null,"barbell back squat form beginner",1],
["ohp","Schulterdrücken","kraft","g",null,"Stehend, Po und Bauch fest, Stange gerade über den Kopf.",[["Hohlkreuz","Po anspannen, Rippen runter"]],null,"overhead press form",1],
["rdl","Rumänisches Kreuzheben","kraft","g",null,"Hüfte nach hinten schieben, Rücken gerade, Stange nah am Bein, bis Dehnung hinten.",[["Rundrücken","Neutraler Rücken, Brust raus"],["Stange weg vom Körper","Stange streift die Oberschenkel"]],null,"romanian deadlift form",1],
["pullup","Klimmzüge / Latzug","kraft","g",null,"Brust zur Stange, Schulterblätter runter. Notfalls Band oder Latzug.",[["Schwung holen","Kontrolliert, kein Kipping"]],null,"pull up progression beginner",1],
["bbrow","Langhantelrudern","kraft","g",null,"Oberkörper ~45°, Stange zum Bauchnabel, Schulterblätter zusammen.",[["Aus dem Rücken reißen","Oberkörper bleibt ruhig"]],null,"barbell row form",1],
["hang","Hängendes Knieheben","kraft","g",null,"An der Stange hängen, Knie kontrolliert zur Brust, ohne Schwung.",[["Schaukeln","Langsam runter"]],null,"hanging knee raise form"],
["farmer","Farmer's Walk","kraft","g",null,"Schwere Kurzhanteln, aufrecht gehen, Schultern runter. Griffkraft!",[["Schultern hängen vorn","Brust raus, Schultern zurück"]],null,"farmers walk technique",1],
["rope","Seilspringen / Hopserlauf","kond","hbg",null,"Leicht auf den Fußballen. Ohne Seil: Hopserlauf auf der Stelle.",[["Auf den Fersen landen","Nur auf den Ballen"]],["Tempo!","Locker!","Doppelt so schnell!"],"jump rope beginner boxing"],
["burpee","Sprawl-Burpees","kond","hbg","sprawl","Sprawl runter, explosiv hoch, kleiner Sprung. Saubere Landung.",[["Durchhängende Hüfte","Bauch fest in der Plank-Position"]],["Hoch!","Weiter!","Durchziehen!"],"burpee proper form"],
["tabata","Tabata-Schlagserie","kond","hbg","jab","20 s Vollgas gerade Schläge, 10 s Pause, 8 Runden.",[["Schläge werden schlampig","Lieber sauber als schnell"]],["Vollgas!","Hände zurück!","Atmen!"],"boxing tabata workout"],
["mclimb","Mountain Climbers","kond","hbg",null,"Plank-Position, Knie abwechselnd schnell zur Brust.",[["Po hoch","Körper bleibt gerade"]],["Tempo!","Weiter!"],"mountain climbers form"],
["warm","Aufwärmen","mob","hbg","stance","Puls hoch, Gelenke mobilisieren.",[],["Hampelmann","Hopserlauf","Armkreisen","Hüftkreisen","Locker schattenboxen"],"boxing warm up routine"],
["cool","Abkühlen & Dehnen","mob","hbg",null,"Schultern, Brust, Hüftbeuger, Waden je 30 s pro Seite. Viel trinken.",[],null,"stretching routine after workout"],
["mob","Mobility-Flow","mob","hbg",null,"Hüftöffner, Brustwirbelsäule rotieren, Schulterkreisen, tiefe Hocke halten.",[],null,"full body mobility routine 15 minutes"],
["walk","Spaziergang","mob","hbg",null,"Locker an der frischen Luft – fördert die Regeneration.",[],null,""],
["mitts","Pratzenarbeit","box","p","jab","Der Trainer hält Pratzen, ruft Kombis und schlägt zurück – trainiert Timing, Distanz und Defense realistisch.",[["Pratzen jagen","Trainer gibt das Tempo vor, du reagierst"]],null,"boxing mitt work beginner"],
["spar","Technik-Sparring (leicht)","box","p","slip","Kontrolliert mit 30–50 % Kraft, Kopf- und Mundschutz – nur mit Trainer und passenden Partnern.",[["Zu hart starten","Technik vor Härte"]],null,"light technical sparring beginner"],
["tdfinish","Takedown abschließen","mma","p","shot","Double-Leg bis zum Boden durchziehen und kontrolliert landen – braucht Partner, Matte und Trainer.",[["Kopf nach unten","Kopf an der Seite, Druck nach vorn"]],null,"double leg takedown finish"],
["clinch","Clinch & Knie","mma","p","knee","Nackenklammer, Kopfposition, Knie – Kontrolle und Gleichgewicht lernst du nur am Partner.",[["Finger verschränkt","Hände übereinander am Hinterkopf"]],null,"muay thai clinch basics"],
["ground","Bodenkontrolle & Escapes","mma","p",null,"Mount, Side Control, Guard – Positionen und Befreiungen nur mit Partner im Training.",[["Nur Kraft","Hüfte bewegen, Rahmen bauen"]],null,"BJJ positions escapes beginner"],
["hipthrow","Hüftwurf (O-Goshi)","sambo","p","uchi","Gleichgewicht brechen, eindrehen, über die Hüfte werfen – Partner muss fallen können, Matte Pflicht.",[["Hüfte zu hoch","Tiefer als die Hüfte des Partners"]],null,"o goshi hip throw tutorial"],
["sweeppartner","Fußfeger mit Partner","sambo","p","step","Im Moment der Gewichtsverlagerung fegen – das Timing entsteht nur am Partner.",[["Zu früh fegen","Fegen, wenn das Bein entlastet wird"]],null,"de ashi barai tutorial"],
["locks","Arm- & Beinhebel","sambo","p",null,"Sambo-Spezialität, nur unter Trainer-Aufsicht – bei falscher Dosierung hohe Verletzungsgefahr.",[["Ruckartig ansetzen","Langsam ansetzen, Abklopfen = sofort loslassen"]],null,"sambo leg lock basics"],
["randori","Randori (freies Üben)","sambo","p","uchi","Freies Werfen und Bodenkampf mit Partner – Anwendung unter Druck.",[["Nur mit Kraft","Gleichgewichtsbruch und Technik zuerst"]],null,"sambo randori"]
].map(a=>({id:a[0],n:a[1],d:a[2],l:a[3],demo:a[4],i:a[5],e:a[6],c:a[7],q:a[8],kg:!!a[9]}));
const EXM=Object.fromEntries(EX.map(e=>[e.id,e]));
const GL={box:'<path d="M7 11V6a3 3 0 0 1 6 0v1h3a3 3 0 0 1 3 3v5a5 5 0 0 1-5 5H9a2 2 0 0 1-2-2z"/><path d="M7 15h9"/>',mma:'<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M9 12h6"/>',sambo:'<path d="M3 10h18v4H3z"/><path d="M12 14l-3 7M12 14l3 7"/>',kraft:'<path d="M2 9v6M5 6v12M19 6v12M22 9v6M5 12h14"/>',kond:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',mob:'<path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5"/><path d="M18 3v4h-4M6 21v-4h4"/>',fire:'<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',check:'<path d="M5 12l5 5 9-10"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',lock:'<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'};
const IC={play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',tv:'<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round">'+GL.tv+'</svg>'};
const CATI={box:"boxen",mma:"mma",sambo:"sambo",kraft:"muskelaufbau",kraftA:"muskelaufbau",kraftB:"muskelaufbau",kond:"heimtraining"};
const EMB=[1,2,2,3,3,4,5];
const ATIER={first:"bronze",s10:"bronze",k3:"bronze",mi10:"bronze",kg:"bronze",f10:"bronze",ex1:"bronze",t5:"bronze",tv:"bronze",p7:"bronze",l5:"bronze",s50:"silber",k7:"silber",r100:"silber",m600:"silber",mi50:"silber",ex3:"silber",l10:"silber",p30:"silber",s100:"gold",k30:"gold",r500:"gold",l20:"gold",p90:"gold"};
const AG=id=>/^s\d|^first/.test(id)?GL.box:/^k\d/.test(id)?GL.fire:/^r\d|^m6/.test(id)?GL.clock:/^l\d/.test(id)?GL.star:/^p\d/.test(id)?GL.trophy:/^mi/.test(id)?GL.target:id=="kg"||/^pr|^lg/.test(id)?GL.kraft:/^sk/.test(id)?GL.target:id=="f10"?GL.mob:id=="tv"?GL.tv:GL.check;
function banner(d){if(!d||d.f=="rest"||d.f=="exam")return"";const c=ST.prog&&ST.prog.cfg||{};const img=d.f=="box"&&c.loc=="b"?"boxsack":(CATI[d.f]||"boxen");return`<div class="cat ban" style="background-image:url(assets/cat-${img}.webp)"><span class="d">${esc(d.t)}</span></div>`}
const DISC={box:"Boxen",mma:"MMA",sambo:"Combat Sambo",kraft:"Muskelaufbau",kond:"Kondition",mob:"Mobility"};
const LOC={h:"Heimtraining",b:"Boxsack",g:"Fitnessstudio",p:"Partner/Trainer"};
// Über die Websuche geprüfte YouTube-Videos
const VID={box:[["BFnhWhaVt5c","Boxing Techniques – Stance & Footwork","Chad Howse"],["kKDHdsVN0b8","Basics of Boxing – Training for Beginners","Tony Jeffries, Olympia-Bronze 2008"],["oZOXsO_LN7M","Beginner to Boxer in 25 Minutes","Oliver Betts Boxing"],["2pG_tEmLej4","3 Beginner Footwork Drills","FightCamp"]],
 mma:[["z4ZoTmn1Gvs","How to Sprawl – Wrestling Basics for MMA","Grappling SMARTY"],["2pG_tEmLej4","3 Beginner Footwork Drills","FightCamp"]],
 sambo:[["VoktcQAxEPg","Ukemi – Fallschule","Kodokan (Judo-Weltzentrale, Tokio)"]]};
const EXV={stance:"BFnhWhaVt5c",step:"2pG_tEmLej4",jab:"oZOXsO_LN7M",cross:"oZOXsO_LN7M",onetwo:"oZOXsO_LN7M",hook:"oZOXsO_LN7M",upper:"oZOXsO_LN7M",slip:"oZOXsO_LN7M",roll:"oZOXsO_LN7M",block:"oZOXsO_LN7M",shadow:"kKDHdsVN0b8",sprawl:"z4ZoTmn1Gvs",breakfall:"VoktcQAxEPg"};
const TIP={stance:["Spiegel oder Handyvideo von der Seite nutzen","Step-Drag mit gehaltener Deckung"],step:["Kurze Schritte – Fußabstand bleibt immer gleich","Richtungswechsel auf Ansage"],jab:["Beim Schlag ausatmen, Schulter hoch zum Kinn","Doppel-Jab, Jab mit Schritt, Jab zum Körper"],cross:["Hintere Ferse dreht wie beim Ausdrücken einer Zigarette","1-2 mit Schritt zurück, Cross zum Körper"],onetwo:["Der Cross startet, wenn der Jab zurückkommt","1-1-2, 1-2-1, 1-2 mit Pivot raus"],hook:["Kurz und aus naher Distanz, nach dem Cross","Haken zum Körper, Doppel-Haken"],upper:["Kurzer Bogen, stoppt auf Kinnhöhe","6-3-2 und Uppercut-Haken-Kombis"],slip:["Mit gespanntem Seil oder Türrahmen als Linie üben","Slip + sofortiger Konter"],roll:["Seil auf Schulterhöhe spannen, darunter durchrollen","Roll + Doppelkonter"],block:["Ellbogen schließen die Körpermitte","Block + 3-Schlag-Konter"],pivot:["Klein drehen, Deckung bleibt oben","Pivot nach jeder Kombi in Rundenlänge"],body:["Knie beugen, nicht verbeugen","Kopf-Körper-Wechsel in einer Kombi"],sprawl:["Hüfte schwer, Oberkörper möglichst aufrecht","Sprawl aus der Kombi, Sprawl + Konter"],shot:["Erst nur Level-Change, dann der Schritt","Takedown abschließen – nur mit Partner im Verein"],teep:["Ziel ist der Bauchnabel","Teep mit Schritt, Teep als Konter"],kick:["Erst langsam ans Ziel, dann Tempo","Am Sack mit 50 % Kraft beginnen"],knee:["Hüfte vor, Zehen zeigen nach unten","Knie aus dem Clinch (Partner)"],breakfall:["Nur auf Matte, Matratze oder Rasen","Fallschule aus dem Stand – mit Trainer"],uchi:["Gummiband/Handtuch als Gegnerersatz","10 schnelle Eingänge in Serie; Würfe nur im Verein"],pushup:["Ellbogen ~45°, Kopf neutral","Füße erhöht, Archer-Liegestütze"],squat:["Fersen bleiben unten – filme dich seitlich","Bulgarian Split Squat, Sprungkniebeugen"],bench:["Schulterblätter zusammen, Füße fest","+2,5 kg, wenn alle Sätze sauber waren"],bsquat:["360° einatmen, Bauch fest, mindestens parallel","+2,5–5 kg, wenn alle Sätze sauber waren"],rdl:["Hüfte nach hinten, nicht nach unten","+5 kg, wenn alle Sätze sauber waren"],pullup:["Schulterblätter zuerst runterziehen","Band → ohne Band → Zusatzgewicht"],rowh:["Körper gerade wie ein Brett","Füße erhöhen = schwerer"],plank:["Po anspannen, ruhig atmen","Plank mit Arm-/Beinheben"]};
const COMBO={box:[["1","1-1","1-2","1-1-2","Vor + 1-2","1-2 + Zurück"],["1-2-3","3-2","1-2 Slip 2","Block 1-2","1-6-3-2","Slip rechts 2-3-2"],["1-2 Roll 2","1-2-3 Pivot","1-2 Körper 3","3 Körper 3 Kopf","6-3-2","1-2-5-2"]],
 mma:[["Sprawl!","1-2 Sprawl","Teep","1-2 Teep"],["1-2 Low Kick","Knie!","1-2-3 Kick","Shot!"],["Sprawl 1-2","1-2 Shot","Knie 3-2","Kick Sprawl Kick","Teep 1-2 Low Kick"]],
 sambo:[["Eingang links","Eingang rechts","Fegen!","Griff wechseln"],["Hüfte rein","Fegen + Eingang","Doppel-Eingang"],["Griff – Feger – Eingang","Sprawl!","Fallschule-Rolle"]]};
/* ============ DEHNEN & GYMNASTIK ============ */
// [Name, Ausführung, beidseitig?]
const STR={
post:{t:"Nach dem Training",s:"Cool-down: runterfahren, Muskeln entspannen",ex:[["Brust an der Wand","Unterarm an Wand/Türrahmen, Oberkörper sanft wegdrehen.",1],["Schulter-Querdehnung","Arm vor der Brust mit der anderen Hand heranziehen, Schulter tief.",1],["Trizeps über Kopf","Hand zwischen die Schulterblätter, Ellbogen sanft nach unten ziehen.",1],["Hüftbeuger-Dehnung","Tiefer Ausfallschritt, hinteres Knie am Boden, Becken nach vorn schieben, Po fest.",1],["Oberschenkel hinten","Sitzend, ein Bein gestreckt, mit geradem Rücken nach vorn lehnen.",1],["Waden an der Wand","Hinteres Bein gestreckt, Ferse am Boden, Gewicht nach vorn.",1],["Kindhaltung","Knie auseinander, Po zu den Fersen, Arme weit nach vorn, tief atmen.",0],["Liegende Rückendrehung","Rückenlage, Knie zur Seite fallen lassen, Blick zur Gegenseite.",1]]},
morning:{t:"Morgen-Gymnastik",s:"Wach werden, Gelenke mobilisieren",ex:[["Armkreisen","Große Kreise, erst vorwärts, dann rückwärts.",0],["Katze-Kuh","Vierfüßlerstand, Rücken rund machen und durchhängen lassen, mit dem Atem.",0],["World's Greatest Stretch","Ausfallschritt, Hand innen neben den Fuß, anderen Arm zur Decke drehen.",1],["Hüftkreisen","Hände an die Hüfte, große Kreise in beide Richtungen.",0],["Tiefe Hocke halten","Fersen am Boden, Ellbogen drücken die Knie sanft nach außen.",0],["Rumpfdrehung stehend","Arme locker schwingen lassen, Hüfte dreht mit.",0],["Hampelmann locker","Locker und leicht, Puls hochbringen.",0]]},
hips:{t:"Hüfte & Beine",s:"Beweglichkeit für Kicks, Sprawls und Würfe",ex:[["Beinschwingen vor/zurück","An der Wand festhalten, Bein locker und kontrolliert schwingen.",1],["Beinschwingen seitlich","Vor dem Körper quer schwingen, Hüfte bleibt gerade.",1],["Schmetterling","Sitzend, Fußsohlen zusammen, Knie sanft Richtung Boden.",0],["Cossack-Squat","Breiter Stand, seitlich in ein Bein sinken, anderes Bein gestreckt.",1],["Taubenhaltung","Vorderes Bein angewinkelt vor dem Körper, hinteres lang. Gerade bleiben.",1],["Oberschenkel vorne","Seitlich liegend oder stehend Ferse zum Po, Knie zeigt nach unten.",1],["Froschdehnung","Vierfüßler, Knie weit auseinander, Hüfte sanft nach hinten. Nur bis leichtes Ziehen!",0]]},
shoulder:{t:"Schultern & Nacken",s:"Für Boxer: Schultern frei, Nacken locker",ex:[["Schulterkreisen rückwärts","Langsam und groß, Schultern weg von den Ohren.",0],["Nacken seitlich","Ohr sanft Richtung Schulter, gegenüberliegende Schulter tief. Nicht ziehen.",1],["Brust am Türrahmen","Arm 90° an den Rahmen, einen Schritt nach vorn.",1],["Thread the Needle","Vierfüßler, Arm unter dem Körper durchfädeln, Schulter ablegen.",1],["Handgelenke","Im Vierfüßler oder stehend Handgelenke dehnen und kreisen.",0],["Wandengel","Rücken an der Wand, Arme in U-Form an der Wand hoch und runter schieben.",0]]},
back:{t:"Rücken & Haltung",s:"Gegen Sitzen & Schreibtisch",ex:[["Katze-Kuh","Langsam, mit dem Atem, Wirbel für Wirbel.",0],["Kindhaltung","Arme lang, Po zu den Fersen, in den Rücken atmen.",0],["Kobra","Bauchlage, mit den Händen sanft aufrichten, Hüfte bleibt am Boden.",0],["Brustwirbel-Rotation","Vierfüßler, Hand an den Hinterkopf, Ellbogen zur Decke drehen.",1],["Knie zur Brust","Rückenlage, beide Knie umarmen, leicht hin und her wiegen.",0],["Liegende Rückendrehung","Knie zur Seite, Schultern bleiben am Boden.",1],["Hüftbrücke halten","Rückenlage, Po anspannen, Hüfte hoch halten.",0]]},
gym:{t:"Gymnastik-Zirkel",s:"Aktiv, leicht schweißtreibend – ohne Geräte",act:1,ex:[["Hampelmann","Locker auf den Fußballen.",0],["Kniehebelauf","Knie bis Hüfthöhe, Arme mitnehmen.",0],["Inchworm","Mit den Händen nach vorn laufen bis zur Plank, zurück.",0],["Ausfallschritt mit Drehung","Im Ausfallschritt Oberkörper zum vorderen Bein drehen.",0],["Seitbeugen","Arm über den Kopf, sanft zur Seite neigen, abwechselnd.",0],["Squat to Stand","Tiefe Hocke, Hände an den Zehen, Po hoch strecken, aufrollen.",0],["Hampelmann-Kreuz","Arme und Beine diagonal kreuzen, Koordination!",0],["Bergsteiger langsam","Plank, Knie abwechselnd zur Brust, kontrolliert.",0]]}};
function strItems(rid,dur,i,j){const R=STR[rid],off=(ST.str.off[rid]||[]),L=R.ex.filter((_,k)=>!off.includes(k));
 const it=L.map(e=>({d:{n:e[0],i:e[1],r:e[2]?2:1,w:dur,p:e[2]?5:0,calm:R.act?0:1,act:R.act,side:e[2]}}));
 if(it.length&&i!=null){it[it.length-1].i=i;it[it.length-1].j=j}return it}
const strTime=(rid,dur)=>{const off=ST.str.off[rid]||[];return Math.round(STR[rid].ex.reduce((a,e,k)=>off.includes(k)?a:a+(e[2]?2*dur+5:dur)+5,0)/60)};
/* ============ 7-TAGE BOX-BOOTCAMP (aus BOXCAMP übernommen) ============ */
const BOOT=/*BOOT*/;
/* ============ STATE ============ */
const LS="cfa1",DEF=()=>({xp:0,dates:[],done:{},kg:{},ach:{},mis:{},misN:0,st:{s:0,r:0,m:0},prog:null,hist:[],set:{voice:1,tv:0,hf:0},str:{dur:60,off:{}},exam:{},ec:{},tests:{},rd:{},lg:{},sk:{},pr:0});
let ST;try{ST=JSON.parse(localStorage.getItem(LS))}catch(e){}
ST=Object.assign(DEF(),ST||{});ST.st=Object.assign({s:0,r:0,m:0,f:0},ST.st);ST.str=Object.assign({dur:60,off:{}},ST.str);for(const k of ["exam","ec","tests","rd","lg","sk","vid","bag"])ST[k]=ST[k]||{};
try{const o=JSON.parse(localStorage.getItem("boxcamp7"));if(o&&!ST.mig){ST.xp+=o.xp||0;ST.dates=[...new Set([...ST.dates,...(o.dates||[])])];ST.mig=1}}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(ST))}catch(e){}};
const dk=d=>d.toLocaleDateString("sv"),today=()=>dk(new Date());
function lvl(x){let l=1,need=200;while(x>=need){x-=need;l++;need=200+50*(l-1)}return{l,cur:x,need}}
const RANKS=[[1,"Rookie"],[3,"Sparringspartner"],[5,"Amateur"],[8,"Kämpfer"],[12,"Contender"],[16,"Champion"],[20,"Legende"]];
const rank=l=>RANKS.filter(r=>l>=r[0]).pop()[1];
function streak(){const s=new Set(ST.dates),d=new Date();let n=0;if(!s.has(dk(d)))d.setDate(d.getDate()-1);while(s.has(dk(d))){n++;d.setDate(d.getDate()-1)}return n}
function hud(){const L=lvl(ST.xp);$("hL").textContent=L.l;$("hR").textContent=rank(L.l);$("hX").textContent=ST.xp;$("hS").textContent=streak();$("hB").style.width=(L.cur/L.need*100)+"%";{const e=$("hE"),u="assets/rank-"+EMB[RANKS.filter(r=>L.l>=r[0]).length-1]+".webp";if(e&&e.getAttribute("src")!=u)e.src=u}document.documentElement.classList.toggle("tv",!!ST.set.tv)}
function toast(t){const e=document.createElement("div");e.className="toast d";e.style.fontSize="22px";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
function addXP(n,msg){const a=lvl(ST.xp).l;ST.xp+=n;const b=lvl(ST.xp).l;save();hud();toast((msg?msg+" · ":"")+"+"+n+" XP"+(b>a?" · LEVEL "+b+"!":""));if(b>a)setTimeout(()=>{beep(660,.12,3);say("Level "+b)},400)}
const trained=()=>{if(!ST.dates.includes(today()))ST.dates.push(today())};
/* ============ ERFOLGE ============ */
const ACH=[["first","Erster Gong","1 Training abgeschlossen",s=>s.st.s>=1],["s10","Stammgast","10 Trainings",s=>s.st.s>=10],["s50","Eiserne Disziplin","50 Trainings",s=>s.st.s>=50],["s100","Hundert Kämpfe","100 Trainings",s=>s.st.s>=100],
["k3","Am Ball","3 Tage Serie",()=>streak()>=3],["k7","Wochen-Krieger","7 Tage Serie",()=>streak()>=7],["k30","Unaufhaltsam","30 Tage Serie",()=>streak()>=30],
["r100","100 Runden","100 Runden absolviert",s=>s.st.r>=100],["r500","Ringveteran","500 Runden",s=>s.st.r>=500],["m600","10 Stunden Schweiß","600 Trainingsminuten",s=>s.st.m>=600],
["l5","Amateur","Level 5",s=>lvl(s.xp).l>=5],["l10","Kämpfer","Level 10",s=>lvl(s.xp).l>=10],["l20","Legende","Level 20",s=>lvl(s.xp).l>=20],
["p7","Bootcamp bestanden","Ein 7-Tage-Programm beendet",s=>s.hist.some(h=>h.len==7)],["p30","30 Tage Stahl","Ein 30-Tage-Programm beendet",s=>s.hist.some(h=>h.len==30)],["p90","Transformation","Ein 90-Tage-Programm beendet",s=>s.hist.some(h=>h.len==90)],
["mi10","Missionar","10 Tagesmissionen",s=>s.misN>=10],["mi50","Spezialeinheit","50 Tagesmissionen",s=>s.misN>=50],["kg","Gewichtheber","5 Gewichte geloggt",s=>Object.keys(s.kg).length>=5],["f10","Gelenkig","10 Dehn-/Gymnastik-Einheiten",s=>s.st.f>=10],["ex1","Geprüft","Erste Technikprüfung bestanden",s=>Object.keys(s.exam).length>=1],["ex3","Meisterschüler","Stufe 3 in einer Disziplin",s=>Object.keys(s.exam).some(k=>k.endsWith("-2"))],["t5","Vermessen","5 Leistungstests eingetragen",s=>Object.values(s.tests).flat().length>=5],["tv","Wohnzimmer-Arena","TV-Vollbildmodus genutzt",s=>s.tvU]];
function checkAch(){ACH.forEach(a=>{if(!ST.ach[a[0]]&&a[3](ST)){ST.ach[a[0]]=today();setTimeout(()=>{addXP(50,"🏆 "+a[1])},900)}});save()}
/* ============ TECHNIKPRÜFUNGEN & LEISTUNGSTESTS ============ */
const EXAM={box:[["Grundlagen",["Grundstellung 2 min halten: Kinn unten, Ellbogen eng, Ferse hoch","Step-Drag in alle 4 Richtungen, Füße kreuzen nie","20 Jabs: Faust dreht, Hand kehrt an die Wange zurück","20 × 1-2: hintere Ferse dreht, Führhand bleibt am Kinn","3 × 2 min Schattenboxen ohne fallende Hände (Video prüfen)"]],["Aufbau",["Lead Hook mit Fuß- und Hüftdrehung, Ellbogen auf Fausthöhe","Uppercuts ohne Ausholen nach unten","Slip links/rechts nur aus Knie & Hüfte, Augen offen","10 × Block → sofortiger Konter","4 × 3 min Schattenboxen mit 1-2-3-2 und Defense"]],["Fortgeschritten",["Roll unter dem Haken mit geradem Rücken + Konter","Pivot nach der Kombi ohne Gleichgewichtsverlust","Körper-Kopf-Kombis aus den Knien, Kopf hinter der Deckung","6 × 3 min Schatten/Sack mit Deckung bis zur Glocke","Mit Trainer: Pratzenrunde ohne grobe Fehler (empfohlen)"]]],
mma:[["Grundlagen",["10 Sprawls: Hüfte runter, sofort zurück in Stellung","10 Shot-Eingänge: Rücken gerade, Kopf hoch","Teep beidseitig mit Hüfteinsatz, Deckung oben","Technical Stand-Up 5 × pro Seite","Shrimp 4 Bahnen ohne Pause"]],["Aufbau",["Low Kick mit Standbein-Drehung, Treffen mit dem Schienbein","Knie mit Hüfte nach vorn","Schlag→Kick und Schlag→Shot fließend","Sprawl direkt nach einer Kombi","3 × 5 min MMA-Schattenrunden"]],["Fortgeschritten",["Kick → Sprawl → Konter ohne Pause","Level-Change mit Täuschung oben","Ground & Pound mit stabiler Basis (Sack)","5 × 5 min Runden in hoher Qualität","Mit Partner/Trainer: Takedown-Abwehr im Drill bestätigt"]]],
sambo:[["Grundlagen",["Fallschule rückwärts: Kinn zur Brust, beide Arme schlagen ab","Fallschule seitlich links und rechts","20 Wurf-Eingänge pro Seite mit tiefer Hüfte","Fußfeger-Bewegung mit der Sohle","Griffkraft: 30 s Handtuch halten"]],["Aufbau",["Bridge-Escape beidseitig explosiv","Eingänge mit Gummiband 3 × 30 s","3 min Sambo-Schattenrunde: Griff, Feger, Eingang verbunden","Griffkraft: 45 s halten","Fallschule aus der Hocke rückwärts und seitlich flüssig"]],["Fortgeschritten",["Eingänge links und rechts gleich sauber","3 × 5 min Sambo-Schattenrunden","Griffkraft: 60 s halten","Im Verein: Hüftwurf mit Partner (Trainer bestätigt)","Im Verein: kontrolliertes Randori"]]],
kraft:[["Grundlagen",["20 saubere Liegestütze am Stück","30 Kniebeugen am Stück","Plank 60 s","10 × Tischrudern oder 3 Klimmzüge","20 Ausfallschritte kontrolliert"]],["Aufbau",["35 Liegestütze","Plank 90 s","15 × Tischrudern oder 6 Klimmzüge","Hollow Hold 30 s","40 Kniebeugen oder Langhantel-Kniebeuge mit Körpergewicht × 5"]],["Fortgeschritten",["50 Liegestütze","Plank 120 s","10 Klimmzüge","Hollow Hold 60 s","20 Bulgarian Split Squats pro Seite oder RDL 1,25 × Körpergewicht × 5"]]]};
const TESTS=[["push","Liegestütze am Stück","Wdh"],["squat60","Kniebeugen in 60 s","Wdh"],["plank","Plank halten","s"],["burpee3","Burpees in 3 min","Wdh"],["pull","Klimmzüge (oder Tischrudern) am Stück","Wdh"],["punch30","Gerade Schläge in 30 s (laut zählen)","Schläge"],["bw","Körpergewicht","kg"]];
const EXD=(dsc,st)=>({n:"Technikprüfung "+DISC[dsc]+" · Stufe "+(st+1),exam:dsc+"-"+st,reps:"Selbsttest",i:"Prüfung öffnen, jede Anforderung ausführen (am besten filmen) und ehrlich abhaken.",x:60});
function examDay(prim,st){return{f:"exam",t:"Prüfungstag · Stufe "+(st+1),s:"Technikprüfung + Leistungstests",drills:[TD("warm",3,60,15),...prim.map(d=>EXD(d,st)),{n:"Leistungstests",tests:1,reps:"Tests eintragen",i:"Alle Tests ausgeruht durchführen und eintragen – so misst du deinen Fortschritt.",x:40},Object.assign(RD("cool",1,"ca. 6 min",0),{rt:"post",n:"Dehnen: Nach dem Training",x:10})]}}
/* ============ PLAN-GENERATOR ============ */
const PAT={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5]};
const TD=(id,r,w,p,c)=>{const e=EXM[id];return{ex:id,n:e.n,r,w,p,c:c||e.c,i:e.i,x:Math.max(10,Math.round(r*w/12))}};
const RD=(id,sets,reps,p)=>{const e=EXM[id];return{ex:id,n:e.n,sets,reps,p,i:e.i,x:sets*10,kg:e.kg}};
const ok=(id,loc)=>EXM[id].l.includes(loc);
function rot(arr,k,n){const o=[];for(let i=0;i<Math.min(n,arr.length);i++)o.push(arr[(k*n+i)%arr.length]);return o}
function gen(c){
 if(c.boot)return BOOT.map((d,i)=>Object.assign({f:"box"},d,i==6?{drills:[...d.drills,EXD("box",0)]}:{}));
 const comb=c.disc.filter(x=>x!="kraft"),K=c.disc.includes("kraft")?["kraftA","kraftB"]:[],r=[];
 for(let i=0;i<Math.max(comb.length,K.length);i++){if(comb.length)r.push(comb[i%comb.length]);if(K.length)r.push(K[i%K.length])}
 if((c.dpw>=5||(c.goal=="kond"&&c.dpw>=4))&&comb.length)r.push("kond");
 const pat=c.pat||PAT[c.dpw],W=Math.ceil(c.len/7),out=[];let k=0;
 for(let d=0;d<c.len;d++){const w=Math.floor(d/7);out.push(pat.includes(d%7)?sess(r[k%r.length],w,W,c,Math.floor(k++/r.length)):restDay())}
 const prim=[...comb,...(K.length?["kraft"]:[])],ph=w=>Math.min(2,Math.floor(3*w/W)),adv=c.lvl==2?1:0;
 const ends=c.len<=7?[[c.len,adv]]:[0,1,2].map(p=>{let l=-1;for(let w=0;w<W;w++)if(ph(w)==p)l=w;return l<0?null:[Math.min(c.len,(l+1)*7),Math.min(2,p+adv)]}).filter(Boolean);
 ends.forEach(([e,st])=>{for(let x=e-1;x>=0;x--)if(out[x].f!="rest"&&out[x].f!="exam"){if(c.len<=7){const D=out[x].drills,ed=examDay(prim,st).drills;out[x]={...out[x],t:out[x].t+" + Prüfung",drills:[...D.slice(0,-1),...ed.slice(1,-1),D[D.length-1]]}}else out[x]=examDay(prim,st);break}});
 return out}
function restDay(){return{f:"rest",t:"Aktive Erholung",s:"Regeneration ist Training",drills:[Object.assign(RD("mob",1,"ca. 10 min",0),{rt:"morning",n:"Morgen-Gymnastik"}),Object.assign(RD("cool",1,"ca. 8 min",0),{rt:"back",n:"Rücken & Haltung"}),RD("walk",1,"20–30 min",0)].map(d=>(d.x=10,d))}}
function sess(f,w,W,c,k){
 const P=Math.min(2,(c.len<=7?0:Math.floor(3*w/W))+(c.lvl==2?1:0)),del=c.len>=30&&w%4==3,v=del?-1:0,loc=c.loc,
 main={30:2,45:3,60:4,90:5}[c.min],WT=[120,150,180][P],R=Math.max(2,3+P+v),PH=["Grundlagen","Aufbau","Intensiv"][P];
 const d=[TD("warm",3,60,15)],bad=id=>(c.inj||[]).some(k=>AVOID[k].includes(id));let t,s;
 const fin=()=>{const o=[TD("rope",3+P,60,30),TD("tabata",8,20,10),RD("burpee",3+v,["8","10","12"][P],60),TD("mclimb",4,30,30)].filter(x=>!bad(x.ex));if(!o.length)o.push(TD("tabata",8,20,10));return o[(w+k)%o.length]};
 if(f=="box"||f=="mma"||f=="sambo"){
  const pools={box:[["stance","step","jab","cross","onetwo"],["hook","slip","block","upper"],["roll","pivot","body"]],
   mma:[["sprawl","shot","teep","step"],["kick","knee","shrimp"],["standup","gnp"]],
   sambo:[["breakfall","uchi","sweep"],["grip","bridge"],["uchi","sweep"]]};
  const newest=pools[f][P].filter(id=>ok(id,loc)&&!bad(id));let all=pools[f].slice(0,P+1).flat().filter(id=>ok(id,loc)&&!bad(id));if(!all.length)all=pools[f].slice(0,P+1).flat().filter(id=>ok(id,loc));
  const tech=[...new Set([...rot(newest,k,1),...rot(all,k,Math.max(1,main-2))])].slice(0,Math.max(1,main-1));for(let q=0;tech.length<Math.max(1,main-1)&&q<all.length;q++){const id=all[(k+q)%all.length];if(!tech.includes(id))tech.push(id)}
  if(f=="sambo"&&ok("breakfall",loc)&&!tech.includes("breakfall"))tech.unshift("breakfall");
  tech.forEach(id=>d.push(TD(id,P?2:3,P?90:120,30)));
  const calls=COMBO[f].slice(0,P+1).flat();
  if(f=="box")d.push(TD(loc=="h"?"shadow":"bag",R,WT,60,calls));
  if(f=="mma"){d.push(TD("mmashadow",R,f=="mma"&&P==2?240:WT,60,calls));if(loc!="h"&&P>0)d.push(TD("gnp",3,60,30))}
  if(f=="sambo"){d.push(TD("samboshadow",R-1,WT,60,calls));d.push(loc=="g"?RD("pullup",3,["5-8","6-10","8-12"][P],90):RD("grip",3,"20-40 s",60))}
  if(main>=3||(c.goal=="kond"&&main>=2))d.push(fin());
  t=DISC[f];s=tech.map(id=>EXM[id].n).join(" · ")}
 else if(f=="kond"){[TD("rope",4+P,60,30),TD("tabata",8,20,10),TD("mclimb",4,30,30),RD("burpee",3,["8","10","12"][P],60)].filter(x=>!bad(x.ex)).slice(0,main+1).forEach(x=>d.push(x));t="Kondition";s="Ausdauer für die letzte Runde"}
 else{const gym=loc=="g",A=gym?["bsquat","bench","ohp","dips","plank"]:["squat","pushup","pike","dips","plank"],B=gym?["rdl","pullup","bbrow","lunge","farmer","hang"]:["rowh","lunge","glute","pushup","hollow"],
  base=(f=="kraftA"?A:B),SAFE=f=="kraftA"?["pushup","plank","hollow","pike","dips","bench","ohp","squat","glute"]:["rowh","glute","hollow","hang","pullup","bbrow","plank","lunge"],G=c.goal||"muskel";let L=base.filter(id=>!bad(id));SAFE.forEach(id=>{if(L.length<base.length&&ok(id,gym?"g":"h")&&!bad(id)&&!L.includes(id))L.push(id)});L=L.slice(0,main+1);const sets=Math.max(2,(G=="kraft"&&gym?[4,5,5][P]:[3,4,4][P])+v),reps=G=="kraft"?(gym?["6-8","5-6","3-5"][P]:["8-12, langsam","10-15, 3 s runter","12-15, 3 s runter"][P]):G=="kond"?["12-15","15-20","15-20"][P]:(gym?["10-12","8-10","6-8"][P]:["10-15","12-20","15-20, 3 s runter"][P]),rest=G=="kraft"?(gym?[120,150,180][P]:[75,90,120][P]):G=="kond"?[45,45,60][P]:(gym?[90,120,150][P]:[60,75,90][P]);
  L.forEach(id=>d.push(RD(id,sets,["plank","hollow"].includes(id)?["30 s","45 s","60 s"][P]:id=="farmer"?"30 m":reps,rest)));
  t=f=="kraftA"?"Kraft A · Drücken & Beine":"Kraft B · Ziehen & Hüfte";s=L.map(id=>EXM[id].n).join(" · ")}
 d.forEach(x=>{if(x.sets&&del)x.dl=1});{const rt=f=="mma"||f=="sambo"?"hips":f=="box"?"shoulder":"post";d.push(Object.assign(RD("cool",1,"ca. 6 min",0),{rt,n:"Dehnen: "+STR[rt].t}))}d[d.length-1].x=10;
 return{f,t,s:s+" · "+PH+" · Intensität "+(del?"leicht (Deload)":["mittel","fordernd","hart"][P]),drills:d}}
let PC=null;
function days(){if(!ST.prog)return[];if(!PC||PC.id!=ST.prog.id)PC={id:ST.prog.id,d:gen(ST.prog.cfg)};return PC.d}
const key=(i,j)=>ST.prog.id+"-"+i+"-"+j;
const dayDone=i=>days()[i].drills.every((_,j)=>ST.done[key(i,j)]);
const curDay=()=>{const D=days();for(let i=0;i<D.length;i++)if(!dayDone(i))return i;return -1};
function info(day){const ex=[...new Set(day.drills.map(d=>d.ex).filter(Boolean))].map(id=>EXM[id]);
 return{demos:day.demos||[...new Set(ex.map(e=>e.demo).filter(Boolean))].slice(0,6),
  err:day.err||ex.flatMap(e=>e.e).slice(0,6),
  search:day.search||ex.filter(e=>e.q&&!["mob","kond"].includes(e.d)).map(e=>e.q).slice(0,3),
  vids:day.vids?day.vids.map(v=>[v.id,v.t,v.c]):(VID[day.f]||[]).slice(0,2)}}
const dur=day=>Math.round(day.drills.reduce((a,d)=>a+(d.rt?strTime(d.rt,day.f=="rest"?ST.str.dur:30)*60:d.r?d.r*(d.w+d.p):(d.sets||1)*(45+(d.p||0))),0)/60);
function complete(i,j,silent){const k=key(i,j);if(ST.done[k])return;const day=days()[i],dr=day.drills[j];ST.done[k]=1;trained();skPractice(dr.ex);let x=dr.x||20,msg=dr.n;
 if(dayDone(i)){ST.st.s++;x+=day.f=="rest"?20:100;msg=(day.f=="rest"?"Erholung":"Tag "+(i+1))+" geschafft!";
  if(curDay()<0){ST.hist.push({len:days().length,end:today(),n:ST.prog.name});x+=days().length*10;msg="PROGRAMM ABGESCHLOSSEN!"}}
 addXP(x,silent?null:msg);checkAch()}
/* ============ MISSIONEN ============ */
const MIS=[["200 Jabs im Schattenboxen",25,"box"],["5 Runden Schattenboxen à 2 min",30,"box"],["100 Schläge nur auf den Körper (Schatten/Sack)",25,"box"],["30 Sprawls über den Tag verteilt",25,"mma"],["50 Teeps (je Seite 25)",25,"mma"],["20 Shot-Eingänge in Zeitlupe",25,"mma"],["30 Wurf-Eingänge (je Seite 15)",25,"sambo"],["Griffkraft: 3 × max. hängen/Handtuch halten",25,"sambo"],["15 Fallschule-Rollen (nur auf weichem Boden)",20,"sambo"],
["50 Liegestütze über den Tag",25],["100 Kniebeugen über den Tag",25],["3 × 1 min Plank",20],["10 min Seilspringen/Hopserlauf",25],["10 min Mobility",15],["2,5 Liter Wasser trinken",10],["7+ Stunden Schlaf",10],["Proteinreich essen (zu jeder Mahlzeit)",10],["Ein Technik-Video ansehen und 10 min nachmachen",20],["1 Runde Schattenboxen filmen + Fehler-Check",30],["Tabata: 8 × 20 s Vollgas",25]];
function todayMis(){const t=today();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const disc=(ST.prog&&ST.prog.cfg&&ST.prog.cfg.disc)||["box","kraft"];
 const pool=MIS.map((m,i)=>[m,i]).filter(([m])=>!m[2]||disc.includes(m[2])),o=[];
 while(o.length<3&&pool.length){h=(h*1103515245+12345)>>>0;o.push(pool.splice(h%pool.length,1)[0])}return o}
/* ============ VIEWS ============ */
/* ============ RELEASE 1: Kraft-Tagebuch · Skill-Tree · Planung 2.0 ============ */
const WD=["Mo","Di","Mi","Do","Fr","Sa","So"],GOAL={muskel:"Muskelaufbau",kraft:"Maximalkraft",kond:"Fitness & Ausdauer"},INJ={schulter:"Schulter",knie:"Knie",ruecken:"Rücken",hand:"Handgelenk"};
const AVOID={schulter:["ohp","pike","dips","bench"],knie:["lunge","bsquat","burpee","rope","sprawl"],ruecken:["rdl","bbrow","bsquat","farmer"],hand:["pushup","pike","dips","bench","plank","mclimb","burpee"]};
const fD=d=>WD[(d.getDay()+6)%7]+" "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+".";
const dateOf=i=>{const d=new Date((ST.prog.start||today())+"T12:00:00");d.setDate(d.getDate()+i);return d};
const fk=k=>String(Math.round(k*2)/2).replace(".",",");
function planX(c){return(c.wd?" · "+c.wd.slice().sort().map(i=>WD[i]).join("/"):"")+(c.goal&&c.goal!="muskel"?" · Ziel: "+GOAL[c.goal]:"")+(c.inj&&c.inj.length?" · Rücksicht: "+c.inj.map(k=>INJ[k]).join(", "):"")}
function lateDays(){if(!ST.prog)return 0;const D=days(),ci=curDay();if(ci<0)return 0;let j=ci;while(j<D.length&&D[j].f=="rest")j++;if(j>=D.length)return 0;return Math.round((new Date(today()+"T12:00:00")-dateOf(j))/864e5)}
function lateBox(){if(!ST.prog||ST.prog.cfg.boot)return"";const ci=curDay();if(ci<0)return"";const n=lateDays();
 if(ci==0&&dateOf(0)>new Date(today()+"T12:00:00")&&!ST.done[key(0,0)])return`<div class="card"><h3>Dein Plan startet am ${fD(dateOf(0))}</h3><p class="note">Du kannst auch schon heute beginnen – der Plan richtet sich nach deinen Trainingstagen.</p></div>`;
 if(n>=2)return`<div class="card late"><h3>Du liegst ${n} Tage hinter dem Plan</h3><p class="note">Kein Problem: Trainiere den nächsten Tag einfach oder lege den Plan ab heute neu. Die Wochentage verschieben sich dabei entsprechend, Fortschritt bleibt erhalten.</p><div class="row" style="margin-top:10px"><button class="btn s" data-a="resched">Plan ab heute neu terminieren</button></div></div>`;return""}

/* --- Kraft-Tagebuch --- */
const MUS={Brust:["pushup","bench","dips"],Schultern:["pike","ohp"],Rücken:["rowh","pullup","bbrow"],Beine:["squat","bsquat","lunge","glute","rdl"],Rumpf:["plank","hollow","hang","farmer"]};
const MUSOF=id=>{for(const k in MUS)if(MUS[k].includes(id))return k;return null};
const KEX=EX.filter(e=>e.d=="kraft");
const rng=s=>{const m=String(s||"").match(/(\d+)\s*-\s*(\d+)/);if(m)return[+m[1],+m[2]];const n=String(s||"").match(/^(\d+)/);return n?[+n[1],+n[1]]:null};
const e1=(k,r)=>k>0?k*(1+Math.min(r,12)/30):0;
const lgAll=id=>(ST.lg&&ST.lg[id])||[];
const lgTxt=en=>en.s.map(x=>(x[0]?fk(x[0])+"×":"")+x[1]).join(" · ");
function lgBest(id){const b={e:0,r:0};lgAll(id).forEach(en=>en.s.forEach(s=>{if(s[0]>0){const e=e1(s[0],s[1]);if(e>b.e)b.e=e}else if(s[1]>b.r)b.r=s[1]}));return b}
function lgSug(id,reps,dl){const L=lgAll(id),last=L[L.length-1];if(!last)return null;const r=rng(reps)||[8,12],s=last.s,top=s.reduce((a,x)=>x[0]>a?x[0]:a,0);
 if(top>0){if(dl)return{k:Math.round(top*.9*2)/2,t:"Deload-Woche: ca. 10 % weniger Gewicht, locker und sauber."};
  const at=s.filter(x=>x[0]==top);if(at.every(x=>x[1]>=r[1]))return{k:top+2.5,t:"Letztes Mal alle Sätze bei "+r[1]+"+ Wdh → heute +2,5 kg versuchen."};
  return{k:top,t:"Gleiches Gewicht, Ziel "+r[1]+" Wdh in jedem Satz (zuletzt "+at.map(x=>x[1]).join("/")+")."}}
 if(dl)return{k:0,t:"Deload-Woche: kontrolliert, ohne bis ans Limit zu gehen."};
 if(s.every(x=>x[1]>=r[1]))return{k:0,t:"Alle Sätze am oberen Ende → schwerer machen (langsamer absenken, Pause unten, Zusatzgewicht)."};
 return{k:0,t:"Ziel: in jedem Satz eine Wdh mehr als zuletzt ("+s.map(x=>x[1]).join("/")+")."}}
function lgForm(id,sets,reps,ctx,i,j,sg){const L=lgAll(id),last=L[L.length-1],n=Math.max(1,Math.min(6,+sets||3)),r=rng(reps),k0=sg&&sg.k?sg.k:(last?last.s.reduce((a,x)=>x[0]>a?x[0]:a,0):0);let h="";
 for(let s=0;s<n;s++){const lp=last&&(last.s[s]||last.s[last.s.length-1]);h+=`<div class="lr"><span>${s+1}</span><input type="number" inputmode="decimal" step="0.5" min="0" id="lg_${ctx}_${s}_k" value="${k0||""}" placeholder="kg" aria-label="Satz ${s+1} Gewicht in kg"><input type="number" inputmode="numeric" min="0" id="lg_${ctx}_${s}_r" placeholder="${r?r[1]+" Wdh":lp?lp[1]+" Wdh":"Wdh"}" aria-label="Satz ${s+1} Wiederholungen"></div>`}
 const pl=i!==""&&i!=null&&ST.prog&&!ST.done[key(i,j)];
 return`${h}<p class="note">kg leer oder 0 = Körpergewicht. Gespeichert werden nur Sätze mit Wiederholungen.</p><button class="btn s" data-a="lgsave" data-ex="${id}" data-ctx="${ctx}" data-n="${n}" data-i="${i==null?"":i}" data-j="${j==null?"":j}">${pl?"Speichern & abschließen":"Speichern"}</button>`}
function lgBox(d,i,j){if(!d.sets||!d.ex||!EXM[d.ex]||EXM[d.ex].d!="kraft")return"";const L=lgAll(d.ex),last=L[L.length-1],sg=lgSug(d.ex,d.reps,d.dl);
 return`<p class="note sg">${sg?"📈 "+esc(sg.t)+(sg.k?" (≈ "+fk(sg.k)+" kg)":""):"Erster Eintrag: wähle ein Gewicht, mit dem alle Sätze sauber gelingen."}</p><details class="lg"><summary><b>Sätze protokollieren</b>${last?" · zuletzt "+esc(lgTxt(last)):""}</summary>${lgForm(d.ex,d.sets,d.reps,"d"+i+"_"+j,i,j,sg)}</details>`}
function lgChart(id){const H=lgAll(id).slice(-20),w=H.some(en=>en.s.some(x=>x[0]>0)),v=H.map(en=>Math.max.apply(null,en.s.map(x=>w?e1(x[0],x[1]):x[1])));
 if(v.length<2)return`<p class="note">Ab dem 2. Eintrag siehst du hier deinen Verlauf.</p>`;
 const mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),sp=mx-mn||1,P=10,pts=v.map((y,i)=>[P+i*(300-2*P)/(v.length-1),90-P-(y-mn)/sp*(90-2*P)]);
 return`<svg class="ch" viewBox="0 0 300 90" role="img" aria-label="Verlauf"><polyline points="${pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ")}" fill="none" stroke="#FF3B55" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#fff"/>`).join("")}</svg><p class="note">${w?"Geschätztes 1-Wdh-Maximum pro Einheit (kg)":"Beste Wiederholungszahl pro Einheit"}: ${fk(v[0])} → ${fk(v[v.length-1])}</p>`}
let lgSel=null;
function vLog(){const ids=Object.keys(ST.lg).filter(id=>EXM[id]&&ST.lg[id].length),sel=lgSel&&EXM[lgSel]&&EXM[lgSel].d=="kraft"?lgSel:(ids[0]||"pushup");
 const d0=new Date();d0.setDate(d0.getDate()-6);const s0=dk(d0),vol={};Object.keys(MUS).forEach(k=>vol[k]=0);
 ids.forEach(id=>{const m=MUSOF(id);if(m)ST.lg[id].forEach(en=>{if(en.d>=s0)vol[m]+=en.s.length})});
 const bw=ST.tests.bw,b0=bw&&bw.length?bw[bw.length-1]:null,b=lgBest(sel),H=lgAll(sel),sg=lgSug(sel,null,0);
 let h=`<h2 class="d">Kraft-Tagebuch</h2><div class="card vol"><h3>Sätze der letzten 7 Tage</h3>${Object.keys(MUS).map(k=>`<div class="vr"><span>${k}</span><div class="vb"><u style="left:${10/24*100}%;width:${10/24*100}%"></u><i class="${vol[k]>=10&&vol[k]<=20?"ok":""}" style="width:${Math.min(100,vol[k]/24*100)}%"></i></div><b>${vol[k]}</b></div>`).join("")}<p class="note">Faustregel für Muskelaufbau: etwa 10–20 harte Sätze pro Muskelgruppe und Woche (grüner Bereich). Individuell verschieden – Qualität vor Menge.</p></div>
 ${b0?`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Körpergewicht</h3><p class="note">${fk(b0[1])} kg (${b0[0]})${bw.length>1?" · seit Start "+(b0[1]-bw[0][1]>=0?"+":"")+fk(b0[1]-bw[0][1]).replace("-","−")+" kg":""}</p></div><button class="btn g s" data-a="tab" data-v="tests">Tests</button></div></div>`:""}
 <h2 class="d">Übung</h2><select data-lgsel="1" aria-label="Übung wählen">${KEX.map(e=>`<option value="${e.id}" ${e.id==sel?"selected":""}>${esc(e.n)}${lgAll(e.id).length?" •":""}</option>`).join("")}</select>
 <div class="card"><h3>${esc(EXM[sel].n)}</h3>${H.length?`<div class="stats" style="margin:8px 0"><div><b class="d">${b.e?fk(b.e):b.r||"–"}</b><small>${b.e?"≈ 1RM (kg)":"Beste Wdh. (Körpergewicht)"}</small></div><div><b class="d">${H.length}</b><small>Einträge</small></div></div>${lgChart(sel)}`:`<p class="note">Noch keine Einträge. Trag unten deinen ersten Satz ein.</p>`}</div>
 <div class="card"><h3>Neuen Eintrag speichern</h3>${sg?`<p class="note sg">📈 ${esc(sg.t)}${sg.k?" (≈ "+fk(sg.k)+" kg)":""}</p>`:""}${lgForm(sel,3,null,"free","",""+"",sg)}</div>
 ${H.length?`<h2 class="d" style="font-size:20px">Verlauf</h2><div class="card">${H.slice(-8).reverse().map(en=>`<div class="err" style="color:var(--txt)"><b>${en.d.split("-").reverse().slice(0,2).join(".")}.</b> · ${esc(lgTxt(en))}</div>`).join("")}<button class="btn g s" data-a="lgdel" data-ex="${sel}" style="margin-top:8px">Letzten Eintrag löschen</button></div>`:""}
 <p class="note">1RM = geschätztes Maximum für eine Wiederholung (Epley-Formel, Näherung). Bei Schmerzen Gewicht reduzieren und pausieren.</p>`;return h}

/* --- Skill-Tree --- */
const TREE={
 box:[["stance",[]],["step",["stance"]],["jab",["stance"]],["block",["stance"]],["cross",["jab"]],["onetwo",["jab","cross"]],["slip",["jab","step"]],["hook",["onetwo"]],["upper",["onetwo"]],["body",["hook"]],["roll",["slip"]],["pivot",["step","onetwo"]],["mitts",["onetwo","block"]],["spar",["slip","block","mitts"]]],
 mma:[["sprawl",[]],["teep",[]],["shrimp",[]],["shot",["sprawl"]],["kick",["teep"]],["standup",["shrimp"]],["knee",["kick"]],["gnp",["sprawl","shrimp"]],["tdfinish",["shot","sprawl"]],["clinch",["knee"]],["ground",["standup","shrimp"]]],
 sambo:[["breakfall",[]],["grip",[]],["bridge",[]],["uchi",["breakfall"]],["sweep",["breakfall"]],["hipthrow",["uchi","breakfall"]],["sweeppartner",["sweep"]],["locks",["grip","bridge"]],["randori",["hipthrow","sweeppartner"]]],
 kraft:[["pushup",[]],["squat",[]],["rowh",[]],["plank",[]],["dips",["pushup"]],["pike",["pushup"]],["lunge",["squat"]],["glute",["squat"]],["pullup",["rowh"]],["hollow",["plank"]],["bench",["dips"]],["ohp",["pike"]],["bsquat",["lunge"]],["rdl",["glute"]],["bbrow",["pullup"]],["hang",["hollow"]],["farmer",["bbrow"]]]};
const SKI={};Object.keys(TREE).forEach(d=>TREE[d].forEach(x=>{SKI[x[0]]=d}));
const dep=(d,id)=>{const t=TREE[d].find(x=>x[0]==id);return t[1].length?1+Math.max.apply(null,t[1].map(r=>dep(d,r))):1};
const skS=id=>(ST.sk&&ST.sk[id])||{n:0,c:[],m:""};
const skG=id=>{ST.sk=ST.sk||{};return ST.sk[id]||(ST.sk[id]={n:0,c:[],m:"",l:""})};
const skM=s=>Object.values(s.sk||{}).filter(x=>x.m).length;
function skState(id,d){const s=skS(id);if(s.m)return 3;if(s.n>0)return 2;return TREE[d].find(x=>x[0]==id)[1].every(r=>skS(r).n>0)?1:0}
function skMaster(id){const s=skG(id);if(s.m)return;const need=(EXM[id].e||[]).length;if(s.n>=3&&(s.c||[]).length>=need){s.m=today();save();addXP(40,"★ Skill gemeistert: "+EXM[id].n);checkAch()}}
function skPractice(id){if(!id||!SKI[id])return false;const s=skG(id);if(s.l==today())return false;s.l=today();s.n=(s.n||0)+1;save();skMaster(id);return true}
let skD="box",skSel=null;
const libModes=m=>`<div class="chips"><button class="chip ${m=="lib"?"on":""}" data-a="libm" data-v="lib">Bibliothek</button><button class="chip ${m=="tree"?"on":""}" data-a="libm" data-v="tree">Skill-Tree</button></div>`;
function nextSkill(){const ds=(ST.prog&&ST.prog.cfg&&ST.prog.cfg.disc)||["box"];for(const d of ds){const T=TREE[d];if(!T)continue;const o=T.filter(x=>skState(x[0],d)==1).sort((a,b)=>(dep(d,a[0])+(EXM[a[0]].l.includes("p")?10:0))-(dep(d,b[0])+(EXM[b[0]].l.includes("p")?10:0)));if(o.length)return{d,id:o[0][0]}}return null}
function nodeH(x){const id=x[0],s=skState(id,skD),e=EXM[id],n=skS(id).n;return`<button class="skn s${s}${skSel==id?" sel":""}" data-a="skopen" data-v="${id}"><i>${["🔒","○","●","★"][s]}</i><b>${esc(e.n)}</b><small>${["Gesperrt","Offen","Geübt · "+n+"×","Gemeistert"][s]}${e.l.includes("p")?" · Verein":""}</small></button>`}
function skDetail(id){const e=EXM[id],s=skS(id),T=TREE[skD].find(x=>x[0]==id),st=skState(id,skD),part=e.l.includes("p");
 return`<div class="card skd" id="skd"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><h3>${esc(e.n)}</h3><span class="tag ${part?"tp":""}">${part?"PARTNER/TRAINER":"SOLO"}</span></div>
 <p class="note">${esc(e.i)}</p>
 ${T[1].length?`<p class="note" style="margin-top:6px">Voraussetzung: ${T[1].map(r=>(skS(r).n>0?"✓ ":"○ ")+esc(EXM[r].n)).join(" · ")}</p>`:""}
 <p class="note" style="margin-top:6px">${st==3?"★ Gemeistert am "+s.m.split("-").reverse().join("."):"Geübt: "+(s.n||0)+" × (für „gemeistert“: mindestens 3 × + Fehler-Check)"}</p>
 ${e.e&&e.e.length?`<h3 style="margin-top:10px">Fehler-Check</h3>${e.e.map((x,i)=>`<button class="mis ${(s.c||[]).includes(i)?"ok":""}" data-a="skc" data-v="${id}" data-i="${i}"><i>${(s.c||[]).includes(i)?"✓":""}</i><span>${esc(x[1])}<br><small class="note">statt: ${esc(x[0])}</small></span></button>`).join("")}`:""}
 <div class="row" style="margin-top:10px"><button class="btn s" data-a="skp" data-v="${id}">${s.l==today()?"Heute gezählt ✓":part?"Im Verein geübt (+1)":"Heute geübt (+1)"}</button>${!part&&e.c?`<button class="btn g s" data-a="libt" data-v="${id}">▶ 3 × 2 min üben</button>`:""}<button class="btn g s" data-a="sklib" data-v="${id}">Technik ansehen</button></div></div>`}
function vTree(){const T=TREE[skD],st=x=>skState(x[0],skD),m=T.filter(x=>st(x)==3).length,l=T.filter(x=>st(x)>=2).length,mx=Math.max.apply(null,T.map(x=>dep(skD,x[0])));
 let h=`<h2 class="d">Skill-Tree</h2>${libModes("tree")}<div class="cats">${["box","mma","sambo","kraft"].map(k=>`<button class="cat ${skD==k?"on":""}" data-a="skdisc" data-v="${k}" style="background-image:url(assets/cat-${CATI[k]}.webp)"><span class="d">${DISC[k]}</span></button>`).join("")}</div>
 <div class="card"><div class="row" style="justify-content:space-between"><b>${DISC[skD]}</b><span class="note">${m} gemeistert · ${l}/${T.length} geübt</span></div><div class="bar" style="margin:8px 0"><i style="width:${l/T.length*100}%"></i></div><p class="note">○ offen · ● geübt · ★ gemeistert · 🔒 Voraussetzung fehlt. Der Plan zählt Übungen automatisch, sobald du sie abschließt. Gemeistert = 3 × geübt + Fehler-Check bestätigt.${skD=="sambo"||skD=="mma"?" Partner-Skills (Verein) trägst du selbst ein.":""}</p></div>`;
 for(let t=1;t<=mx;t++){const row=T.filter(x=>dep(skD,x[0])==t);h+=`<h2 class="d" style="font-size:20px">Stufe ${t}</h2><div class="sk">${row.map(nodeH).join("")}</div>`;if(skSel&&row.some(x=>x[0]==skSel))h+=skDetail(skSel)}
 return h}
function homeR1(){const ns=nextSkill(),nl=Object.values(ST.lg||{}).reduce((a,h)=>a+h.length,0);let h="";
 if(ns)h+=`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Nächster Skill</h3><p class="note">${DISC[ns.d]} · ${esc(EXM[ns.id].n)}</p></div><button class="btn g" data-a="skgo" data-d="${ns.d}" data-v="${ns.id}">Öffnen</button></div></div>`;
 return h+`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Kraft-Tagebuch</h3><p class="note">${nl?nl+" Einträge · Gewichte, Wiederholungen, Rekorde":"Gewichte und Wiederholungen protokollieren – mit Steigerungsvorschlag"}</p></div><button class="btn g" data-a="tab" data-v="log">Öffnen</button></div></div>`}
ACH.push(["pr1","Rekordjäger","Ersten Kraft-Rekord geknackt",s=>(s.pr||0)>=1],["lg10","Protokollant","10 Kraft-Einträge",s=>Object.values(s.lg||{}).reduce((a,h)=>a+h.length,0)>=10],["sk1","Skill sicher","Ersten Skill gemeistert",s=>skM(s)>=1],["sk8","Skill-Meister","8 Skills gemeistert",s=>skM(s)>=8]);
ATIER.pr1="silber";ATIER.lg10="bronze";ATIER.sk1="bronze";ATIER.sk8="gold";

/* ============ RELEASE 2: Lernprogramme · Fähigkeitsstufen · Videos · Boxsack/TV ============ */
/* --- Videos: nur geprüfte Metadaten (Titel/Kanal am 01.12.2026 abgefragt) + eigene Links --- */
Object.assign(EXV,{squat:"nhoikoUEI8U",bsquat:"nhoikoUEI8U",ohp:"8dacy5hjaE8",bench:"gBZkSn-zsD0"});
const VM={"nhoikoUEI8U":["Learning to Squat | The Starting Strength Method","Starting Strength"],"8dacy5hjaE8":["Learning to Press | The Starting Strength Method","Starting Strength"],"gBZkSn-zsD0":["BEGINNER'S GUIDE TO BENCH PRESS","Kelly Matthews"]};
Object.keys(VID).forEach(k=>VID[k].forEach(v=>{VM[v[0]]=[v[1],v[2]]}));
const ytId=u=>{const m=String(u||"").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:null};
function vidA(id){const v=EXV[id],o=ST.vid&&ST.vid[id],m=v&&VM[v];let h="";
 if(v)h+=`<a class="lnk" href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">▶ ${m?esc(m[0]):"Geprüftes Video"}${m?` · <span class="note">${esc(m[1])}</span>`:""}</a>`;
 if(o)h+=`<a class="lnk" href="https://www.youtube.com/watch?v=${o}" target="_blank" rel="noopener">▶ Eigenes Video <span class="note">(von dir, nicht geprüft)</span></a>`;return h}
function vidAdd(id){const o=ST.vid&&ST.vid[id];return`<details class="lg"><summary><b>${o?"Eigenes Video ändern":"Eigenes Video hinzufügen"}</b></summary><p class="note">YouTube-Link einfügen. Prüfe Kanal und Qualifikation des Trainers selbst – die App kann fremde Videos nicht bewerten.</p><input type="text" id="vid_${id}" placeholder="https://www.youtube.com/watch?v=…" inputmode="url" autocomplete="off"><div class="row" style="margin-top:8px"><button class="btn s" data-a="vidadd" data-v="${id}">Speichern</button>${o?`<button class="btn g s" data-a="vidrm" data-v="${id}">Entfernen</button>`:""}</div></details>`}
function vidH(id){return`<div class="vids">${vidA(id)}</div><p class="note" style="margin-top:4px">${EXV[id]?"Titel und Kanal des Videos am 01.12.2026 per YouTube-Abfrage geprüft. ":""}🔎 Weitere Videos: <a class="lnk" href="${YTS(EXM[id].q||EXM[id].n)}" target="_blank" rel="noopener">YouTube-Suche</a></p>${vidAdd(id)}`}

/* --- Zusätzliche Technik-Demos (liegende Figuren) --- */
const LIE={
 pushup:{u:{b:"16,120 92,100",a:"92,100 92,126",h:[101,94]},d:{b:"16,124 92,118",a:"92,118 84,122 92,126",h:[101,112]},bad:{u:{b:"16,122 55,116 92,100",a:"92,100 92,126",h:[101,94]},d:{b:"16,126 55,124 92,118",a:"92,118 84,122 92,126",h:[101,112]}}},
 plank:{u:{b:"16,118 92,100",a:"92,100 92,112 80,126",h:[101,94]},bad:{u:{b:"16,124 52,88 92,100",a:"92,100 92,112 80,126",h:[101,94]}}},
 hollow:{u:{b:"62,124 30,112",a:"30,112 8,104",l:"62,124 108,108",h:[24,116]},d:{b:"62,124 30,118",a:"30,118 8,112",l:"62,124 108,116",h:[24,122]}},
 bridge:{u:{b:"24,124 62,100 84,102",a:"24,124 40,124",l:"84,102 92,124",h:[16,120]},d:{b:"24,124 62,122 84,114",a:"24,124 40,124",l:"84,114 92,124",h:[16,120]}},
 rowh:{u:{b:"16,124 92,98",a:"92,98 92,70",h:[101,92]},d:{b:"16,124 92,114",a:"92,114 92,70",h:[101,108]}}};
const M2={pushup:{t:"Liegestütz",d:"Körper bleibt ein Brett, Ellbogen ~45°, Brust bis kurz über den Boden."},plank:{t:"Plank",d:"Unterarme am Boden, Körper in einer Linie, Po und Bauch fest."},hollow:{t:"Hollow Hold",d:"Unterer Rücken am Boden, Schultern und gestreckte Beine leicht angehoben."},bridge:{t:"Hüftbrücke",d:"Schultern am Boden, Hüfte explosiv nach oben, Po fest."},rowh:{t:"Rudern (Tisch)",d:"Körper gerade, Brust zur Kante ziehen, Schulterblätter zusammen."},
 lunge:{t:"Ausfallschritt",d:"Großer Schritt, Oberkörper aufrecht, vorderes Knie über dem Fuß.",FL:["55,80 70,101 74,126","55,80 80,100 84,126"],BL:["55,80 46,102 36,126","55,80 40,112 22,126"],g:["0 0","0 10","0 0"]}};Object.keys(M2).forEach(k=>{if(!MOVES[k])MOVES[k]=M2[k]});
["pushup","plank","hollow","bridge","rowh","lunge"].forEach(k=>{if(EXM[k]&&!EXM[k].demo)EXM[k].demo=k});if(EXM.bridge)EXM.bridge.demo="bridge";
function figL(k,bad){const m=LIE[k],S=bad&&m.bad?m.bad:m,u=S.u,d=S.d||u,col=bad?"#ff7a8a":"#ddd",v=(a,b)=>a+";"+b+";"+a,anim=(p,p2)=>d===u?"":`<animate attributeName="points" values="${v(p,p2)}" dur="1.6s" repeatCount="indefinite"/>`;
 const pl=(key,w,c)=>u[key]?`<polyline points="${u[key]}" stroke="${c||col}" stroke-width="${w}">${anim(u[key],d[key]||u[key])}</polyline>`:"";
 return`<svg viewBox="0 0 130 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><line x1="0" y1="128" x2="130" y2="128" stroke="#2a2a2e" stroke-width="2"/><g stroke-linecap="round" stroke-linejoin="round" fill="none">${pl("l",5,"#888")}${pl("b",6)}${pl("a",5,"#aaa")}<circle cx="${u.h[0]}" cy="${u.h[1]}" r="8" fill="${col}" stroke="none">${d===u?"":`<animate attributeName="cy" values="${u.h[1]};${d.h[1]};${u.h[1]}" dur="1.6s" repeatCount="indefinite"/>`}</circle></g></svg>`}
(function(){const f0=fig;fig=function(k,bad){return LIE[k]?figL(k,bad):f0(k)}})();

/* --- Fähigkeitsstufen: geübt → selbst geprüft → Trainer bestätigt --- */
function skState(id,d){const s=skS(id);if(s.t)return 4;if(s.m)return 3;if(s.n>0)return 2;return TREE[d].find(x=>x[0]==id)[1].every(r=>skS(r).n>0)?1:0}
function skMaster(id){const s=skG(id);if(s.m)return;const need=(EXM[id].e||[]).length;if(s.n>=3&&(s.c||[]).length>=need){s.m=today();save();addXP(40,"★ Selbst geprüft: "+EXM[id].n);checkAch()}}
const skT=s=>Object.values(s.sk||{}).filter(x=>x.t).length;
const nodeLbl=["Gesperrt","Offen",0,"Selbst geprüft","Trainer bestätigt"];
function nodeH(x){const id=x[0],s=skState(id,skD),e=EXM[id],n=skS(id).n;return`<button class="skn s${s}${skSel==id?" sel":""}" data-a="skopen" data-v="${id}"><i>${["🔒","○","●","★","✔"][s]}</i><b>${esc(e.n)}</b><small>${s==2?"Geübt · "+n+"×":nodeLbl[s]}${e.l.includes("p")?" · Verein":""}</small></button>`}
function skDetail(id){const e=EXM[id],s=skS(id),T=TREE[skD].find(x=>x[0]==id),st=skState(id,skD),part=e.l.includes("p"),tr=s.t;
 return`<div class="card skd" id="skd"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><h3>${esc(e.n)}</h3><span class="tag ${part?"tp":""}">${part?"PARTNER/TRAINER":"SOLO"}</span></div>
 ${e.demo?`<div class="demoRow"><div class="demo">${fig(e.demo)}<b>${LIE[e.demo]&&LIE[e.demo].bad?"✓ Richtig":MOVES[e.demo]?MOVES[e.demo].t:""}</b></div>${LIE[e.demo]&&LIE[e.demo].bad?`<div class="demo bad">${figL(e.demo,1)}<b>✗ Typischer Fehler</b></div>`:""}</div>`:""}
 <p class="note">${esc(e.i)}</p>
 ${T[1].length?`<p class="note" style="margin-top:6px">Voraussetzung: ${T[1].map(r=>(skS(r).n>0?"✓ ":"○ ")+esc(EXM[r].n)).join(" · ")}</p>`:""}
 <div class="lv3"><div class="${s.n>0?"on":""}"><b>1 · Geübt</b><small>${s.n||0}× (automatisch aus dem Plan)</small></div><div class="${s.m?"on":""}"><b>2 · Selbst geprüft</b><small>${s.m?s.m.split("-").reverse().join("."):"3× geübt + Fehler-Check"}</small></div><div class="${tr?"on":""}"><b>3 · Trainer bestätigt</b><small>${tr?esc(tr.n||"Trainer")+" · "+tr.d.split("-").reverse().join("."):"von dir eingetragen"}</small></div></div>
 ${e.e&&e.e.length?`<h3 style="margin-top:10px">Typische Fehler · Selbst-Check</h3>${e.e.map((x,i)=>`<button class="mis ${(s.c||[]).includes(i)?"ok":""}" data-a="skc" data-v="${id}" data-i="${i}"><i>${(s.c||[]).includes(i)?"✓":""}</i><span>${esc(x[1])}<br><small class="note">statt: ${esc(x[0])}</small></span></button>`).join("")}`:""}
 <div class="row" style="margin-top:10px"><button class="btn s" data-a="skp" data-v="${id}">${s.l==today()?"Heute gezählt ✓":part?"Im Verein geübt (+1)":"Heute geübt (+1)"}</button>${!part&&e.c?`<button class="btn g s" data-a="libt" data-v="${id}">▶ 3 × 2 min üben</button>`:""}<button class="btn g s" data-a="sklib" data-v="${id}">Technik ansehen</button></div>
 <details class="lg"><summary><b>Trainer-Bestätigung eintragen</b></summary><p class="note">Nur eintragen, wenn Trainer oder Verein die Technik tatsächlich abgenommen haben. Die App kann das nicht prüfen – der Eintrag stammt von dir.</p><input type="text" id="trn_${id}" placeholder="Name des Trainers (optional)" maxlength="40" value="${tr?esc(tr.n||""):""}"><div class="row" style="margin-top:8px"><button class="btn s" data-a="sktr" data-v="${id}">${tr?"Aktualisieren":"Trainer hat bestätigt"}</button>${tr?`<button class="btn g s" data-a="sktrx" data-v="${id}">Zurücknehmen</button>`:""}</div></details>
 <h3 style="margin-top:12px">Videos</h3>${vidH(id)}</div>`}
function vTree(){const T=TREE[skD],st=x=>skState(x[0],skD),g=T.filter(x=>st(x)>=2).length,m=T.filter(x=>st(x)>=3).length,t=T.filter(x=>st(x)==4).length,mx=Math.max.apply(null,T.map(x=>dep(skD,x[0])));
 let h=`<h2 class="d">Skill-Tree</h2>${libModes("tree")}<div class="cats">${["box","mma","sambo","kraft"].map(k=>`<button class="cat ${skD==k?"on":""}" data-a="skdisc" data-v="${k}" style="background-image:url(assets/cat-${CATI[k]}.webp)"><span class="d">${DISC[k]}</span></button>`).join("")}</div>
 <div class="card"><div class="row" style="justify-content:space-between"><b>${DISC[skD]}</b><span class="note">${g}/${T.length} geübt · ${m} selbst geprüft · ${t} Trainer</span></div><div class="bar" style="margin:8px 0"><i style="width:${g/T.length*100}%"></i></div><p class="note">○ offen · ● geübt · ★ selbst geprüft · ✔ Trainer bestätigt · 🔒 Voraussetzung fehlt. Der Plan zählt Übungen automatisch, sobald du sie abschließt.${skD=="sambo"||skD=="mma"?" Partner-Skills trägst du selbst ein.":""}</p></div>`;
 for(let q=1;q<=mx;q++){const row=T.filter(x=>dep(skD,x[0])==q);h+=`<h2 class="d" style="font-size:20px">Stufe ${q}</h2><div class="sk">${row.map(nodeH).join("")}</div>`;if(skSel&&row.some(x=>x[0]==skSel))h+=skDetail(skSel)}
 return h}
ACH.push(["tr1","Trainer-Siegel","Erste Technik vom Trainer bestätigt (eingetragen)",s=>skT(s)>=1],["bg10","Ringrichter","10 Boxsack-/TV-Trainings",s=>(s.bagN||0)>=10]);ATIER.tr1="silber";ATIER.bg10="silber";
ACH.forEach(a=>{if(a[0]=="sk1")a[2]="Ersten Skill selbst geprüft";if(a[0]=="sk8")a[2]="8 Skills selbst geprüft"});

/* --- Lernprogramme: Presets + Wochenziele (aus dem Plan abgeleitet, Generator unverändert) --- */
const PRE=[["Boxen 30 Tage",{disc:["box","kraft"],len:30,wd:[0,2,4,5],min:45,lvl:1,goal:"muskel"}],["MMA 30 Tage",{disc:["mma","box","kraft"],len:30,wd:[0,1,3,4,5],min:60,lvl:1,goal:"muskel"}],["Combat Sambo 30 Tage",{disc:["sambo","kraft"],len:30,wd:[0,2,4,5],min:60,lvl:1,goal:"muskel"}],["Muskelaufbau 30 Tage",{disc:["kraft"],len:30,wd:[0,2,4],min:45,lvl:1,goal:"muskel"}],["Einstieg 7 Tage",{disc:["box","kraft"],len:7,wd:[0,2,4,5],min:30,lvl:1,goal:"muskel"}],["Komplett 90 Tage",{disc:["box","mma","sambo","kraft"],len:90,wd:[0,1,3,4,5],min:60,lvl:1,goal:"muskel"}]];
function weekGoals(w){const D=days(),seen={};for(let i=0;i<w*7&&i<D.length;i++)D[i].drills.forEach(x=>{if(x.ex)seen[x.ex]=1});const o={};
 for(let i=w*7;i<Math.min(D.length,w*7+7);i++)D[i].drills.forEach(x=>{const e=x.ex&&EXM[x.ex];if(e&&!seen[x.ex]&&SKI[x.ex]){seen[x.ex]=1;(o[SKI[x.ex]]=o[SKI[x.ex]]||[]).push(e.n)}});
 const p=Object.keys(o).map(d=>DISC[d]+": "+o[d].slice(0,4).join(", ")+(o[d].length>4?" …":""));return p.length?`<p class="note wg">🎯 Neu: ${esc(p.join(" · "))}</p>`:(w?`<p class="note wg">🎯 Wiederholen & verbessern – Tempo und Sauberkeit.</p>`:"")}

/* --- Boxsack- & TV-Training --- */
const BAGD={box:"Boxen",mma:"MMA",sambo:"Combat Sambo"},BAGLV=["Anfänger","Mittel","Fortgeschritten"],TPN=["Langsam","Normal","Schnell"];
const bagO=()=>Object.assign({d:"box",loc:"b",lv:1,n:6,w:180,p:60,tp:2,warm:1,cool:1},ST.bag||{});
function bagQ(o){const q=[];if(o.warm){const e=EXM.warm;q.push({d:{ex:"warm",n:e.n,r:2,w:60,p:15,c:e.c,i:e.i}})}
 const bag=o.loc=="b"&&o.d!="sambo",ex=bag?"bag":o.d=="box"?"shadow":o.d=="mma"?"mmashadow":"samboshadow",pool=COMBO[o.d],B=Math.min(o.lv,o.n),sz=Math.ceil(o.n/B);let left=o.n;
 for(let b=0;b<B&&left>0;b++){const r=b==B-1?left:Math.min(sz,left);left-=r;const L=Math.min(b,pool.length-1);
  q.push({d:{ex,n:(bag?"Boxsack":"Schattenrunden")+" · "+BAGD[o.d]+(B>1?" · Block "+(b+1)+"/"+B:""),r,w:o.w,p:o.p,c:[].concat.apply([],pool.slice(0,L+1)),i:"Folge den Kommandos. Technik sauber, Deckung oben, atmen."+(bag?" Bandagen und Handschuhe an.":"")}})}
 if(o.cool)strItems("post",ST.str.dur,null,null).forEach(x=>q.push(x));return q}
const bagMin=o=>Math.round((o.warm?3:0)+o.n*(o.w+o.p)/60+(o.cool?6:0));
function vBag(){const o=bagO(),ch=(g,v,l)=>`<button class="chip ${o[g]==v?"on":""}" data-a="bagset" data-g="${g}" data-v="${v}">${l}</button>`,vo=window.speechSynthesis&&speechSynthesis.getVoices?speechSynthesis.getVoices():[];
 return`<button class="back" data-a="tab" data-v="timer">← Timer</button><h2 class="d">Boxsack- & TV-Training</h2>
 <div class="card"><div class="cat ban" style="background-image:url(assets/cat-${o.loc=="b"?"boxsack":"tv-training"}.webp)"><span class="d">${BAGD[o.d]} · ${o.n} × ${fmt(o.w)}</span></div><p class="note">Ca. ${bagMin(o)} min · automatischer Wechsel von Aufwärmen, Runden, Pausen und Cool-down · Kommandos per Sprache und Text.</p>
 <div class="row" style="margin-top:10px"><button class="btn" data-a="bagstart">${IC.play}Starten</button><button class="btn g" data-a="bagstart" data-tv="1">${IC.tv}TV-Modus</button></div></div>
 <h3>Schnellstart</h3><div class="chips"><button class="chip" data-a="bagpre" data-v="1">Einsteiger 4 × 2 min</button><button class="chip" data-a="bagpre" data-v="2">Standard 6 × 3 min</button><button class="chip" data-a="bagpre" data-v="3">Fight-Night 10 × 3 min</button></div>
 <div class="card"><h3>Disziplin</h3><div class="chips">${Object.keys(BAGD).map(k=>ch("d",k,BAGD[k])).join("")}</div>
 <h3>Ort</h3><div class="chips">${ch("loc","b","Boxsack")}${ch("loc","h","Schattenboxen (ohne Sack)")}</div>
 <h3>Kommando-Niveau (Blöcke)</h3><div class="chips">${BAGLV.map((l,i)=>ch("lv",i+1,l)).join("")}</div><p class="note" style="margin:-6px 0 8px">Bei „Mittel“ und „Fortgeschritten“ wird das Training in Blöcke geteilt – später kommen schwerere Kombis dazu.</p>
 <h3>Runden</h3><div class="chips">${[3,4,5,6,8,10,12].map(x=>ch("n",x,x)).join("")}</div>
 <h3>Rundenlänge</h3><div class="chips">${[60,120,180].map(x=>ch("w",x,fmt(x))).join("")}</div>
 <h3>Pause</h3><div class="chips">${[30,45,60].map(x=>ch("p",x,x+" s")).join("")}</div>
 <h3>Tempo der Kommandos</h3><div class="chips">${TPN.map((l,i)=>ch("tp",i+1,l)).join("")}</div>
 <h3>Ablauf</h3><div class="chips">${ch("warm",1,"mit Aufwärmen")}${ch("warm",0,"ohne")}${ch("cool",1,"mit Cool-down")}${ch("cool",0,"ohne")}</div></div>
 <div class="card"><h3>Steuerung am Fernseher</h3><p class="note">◀ ▶ Übung zurück/weiter · OK Pause · ▲ ▼ Kommando-Tempo schneller/langsamer · Zurück-Taste beendet. Bildschirm bleibt an. Sprachansagen: Profil → Einstellungen.</p>${window.speechSynthesis?(vo.length&&!vo.some(v=>/^de/i.test(v.lang))?`<p class="note sg" style="color:#ffb020">Auf diesem Gerät wurde keine deutsche Stimme gefunden – die Kommandos erscheinen dann nur als Text. Systemsprache oder Browser-Sprachpaket prüfen.</p>`:`<button class="btn g s" data-a="bagvoice" style="margin-top:6px">Sprache testen</button>`):`<p class="note">Dieser Browser hat keine Sprachausgabe – Kommandos erscheinen als Text.</p>`}</div>`}

let view="home",dayI=null,libF="box",WZ={disc:["box","kraft"],loc:"h",len:30,dpw:4,min:45,lvl:1,wd:[0,1,3,4],goal:"muskel",inj:[]},inst=null,tF={r:3,w:180,p:60,c:"box"};
function nav(v){view=v;dayI=null;document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.v==(v=="tree"?"lib":v=="log"?"prof":v=="bag"?"timer":v)));render();scrollTo(0,0)}
function render(){hud();const m=$("main");document.body.dataset.v=view;m.innerHTML=view=="day"?vDay():view=="plan"?vPlan():view=="lib"?vLib():view=="timer"?vTimer():view=="str"?vStretch():view=="exam"?vExam():view=="log"?vLog():view=="tree"?vTree():view=="bag"?vBag():view=="tests"?vTests():view=="prof"?vProf():vHome();if(m._v!==view){m._v=view;m.classList.remove("in");void m.offsetWidth;m.classList.add("in")}}
function vHome(){const L=lvl(ST.xp),ci=ST.prog?curDay():-2,D=days();let h=`<div class="card hero"><div class="sl">TRAIN. FIGHT. EVOLVE.</div><div class="t d">${["Bereit für die Runde","Zeit zu kämpfen","Heute zählt"][new Date().getDay()%3]}?</div><p class="mut">${rank(L.l)} · noch ${L.need-L.cur} XP bis Level ${L.l+1}</p></div>`;
 if(ci==-2)h+=`<div class="card"><h3>Noch kein Trainingsplan</h3><p class="note">Erstelle deinen individuellen Plan (7, 30 oder 90 Tage) – in 30 Sekunden.</p><div class="row" style="margin-top:10px"><button class="btn" data-a="tab" data-v="plan">Plan erstellen</button></div></div>`;
 else if(ci==-1)h+=`<div class="card"><h3>Programm abgeschlossen 🏆</h3><p class="note">Starke Leistung. Erstelle das nächste Programm im Plan-Tab.</p></div>`;
 else{const d=D[ci];h+=lateBox()+`<h2 class="d">Heutiges Training</h2><div class="card">${banner(d)}<div class="meta">Tag ${ci+1} / ${D.length} · ${fD(dateOf(ci))} · ca. ${dur(d)} min</div><h3>${esc(d.t)}</h3><p class="note">${esc(d.s)}</p>
 <div class="row" style="margin-top:12px"><button class="btn" data-a="guide" data-i="${ci}">${IC.play}Training starten</button><button class="btn g" data-a="open" data-i="${ci}">Details</button></div></div>
 <div class="card"><div class="cat ban" style="background-image:url(assets/cat-tv-training.webp)"><span class="d">TV-Training</span></div><p class="note">Geführt auf dem Fernseher – Timer, Ansagen und Pausen ohne Handy.</p><div class="row" style="margin-top:10px"><button class="btn" data-a="guide" data-i="${ci}" data-tv="1">${IC.tv}TV-Modus starten</button><button class="btn g" data-a="tab" data-v="bag">Boxsack</button></div></div>`}
 if(ci>=0){const r=ST.rd[today()];h+=`<div class="card"><h3>Wie fit bist du heute?</h3><div class="chips">${[["Top 💪",0],["Normal",1],["Müde / Muskelkater",2]].map(x=>`<button class="chip ${r===x[1]?"on":""}" data-a="rd" data-v="${x[1]}">${x[0]}</button>`).join("")}</div>${r===2?`<p class="note">Heute automatisch 1 Runde/Satz weniger. Technik sauber statt hart. Bei Schmerzen: nur Dehnen und Spaziergang.</p>`:r===0?`<p class="note">Stark – gib heute in der letzten Runde alles, aber sauber.</p>`:""}</div>`}
 {const ex=Object.keys(ST.exam).length,tt=Object.values(ST.tests).flat().length;h+=`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Prüfungen & Tests</h3><p class="note">${ex}/12 Stufen bestanden · ${tt} Testwerte</p></div><div class="row"><button class="btn g s" data-a="tab" data-v="exam">Prüfungen</button><button class="btn g s" data-a="tab" data-v="tests">Tests</button></div></div></div>`}
 h+=homeR1();
 h+=`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Dehnen & Gymnastik</h3><p class="note">6 geführte Routinen mit Timer</p></div><button class="btn g" data-a="tab" data-v="str">Öffnen</button></div></div>`;
 const M=todayMis(),md=ST.mis[today()]||{};
 h+=`<h2 class="d">Tagesmissionen</h2><div class="card">${M.map(([m,i])=>`<button class="mis ${md[i]?"ok":""}" data-a="mis" data-i="${i}"><i>${md[i]?"✓":""}</i><svg class="mi" viewBox="0 0 24 24">${GL[m[2]]||GL.target}</svg><span>${esc(m[0])}</span><em>+${m[1]}</em></button>`).join("")}</div>`;
 const wk=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return`<div>${"SoMoDiMiDoFrSa".substr(d.getDay()*2,2)}<b class="${ST.dates.includes(dk(d))?"on":""}"></b></div>`}).join("");
 h+=`<h2 class="d">Letzte 7 Tage</h2><div class="card"><div class="wk">${wk}</div></div>`;
 if(inst)h+=`<div class="card"><h3>Als App installieren</h3><button class="btn s" data-a="install">Jetzt installieren</button></div>`;
 return h}
function vPlan(){if(!ST.prog||WZ.show)return wiz();const D=days(),n=D.filter((_,i)=>dayDone(i)).length,ci=curDay(),c=ST.prog.cfg;
 let h=`<h2 class="d">${esc(ST.prog.name)}</h2><div class="card"><p class="note">${c.boot?"Klassiker aus BOXCAMP · Heimtraining":c.disc.map(x=>DISC[x]).join(" + ")+" · "+LOC[c.loc]+" · "+c.dpw+"×/Woche · "+c.min+" min"+planX(c)}</p><div class="bar" style="margin:8px 0"><i style="width:${n/D.length*100}%"></i></div><p class="note">${n} / ${D.length} Tage erledigt</p><div class="row" style="margin-top:10px"><button class="btn g s" data-a="newplan">Neuen Plan erstellen</button></div></div>`;
 h+=lateBox();
 h+=`<details class="card"><summary><b>So ist dein Plan aufgebaut</b></summary><p class="note" style="margin-top:8px">Kampfsport- und Krafttage wechseln sich ab, damit dieselben Muskeln mindestens 48 h Pause haben. Ruhetage sind aktive Erholung. Phasen: Grundlagen → Aufbau → Intensiv; in 30/90-Tage-Plänen ist jede 4. Woche leichter (Deload). Am Ende jeder Phase kommt ein Prüfungstag.<br><br><b>Muskelaufbau braucht:</b> steigende Gewichte/Wiederholungen (protokolliere deine Sätze im Kraft-Tagebuch – die App schlägt dir die nächste Steigerung vor), ausreichend Eiweiß über den Tag verteilt und 7–9 h Schlaf.<br><b>Warnsignale:</b> Gelenkschmerzen, Schlafprobleme, Leistung fällt mehrere Einheiten in Folge → Tagesform „Müde“ wählen oder einen Ruhetag einlegen.</p></details>`;
 D.forEach((d,i)=>{if(i%7==0)h+=`<h2 class="d" style="font-size:20px">Woche ${i/7+1}</h2>${weekGoals(i/7)}`;const dn=dayDone(i),lk=ci>=0&&i>ci,done=d.drills.filter((_,j)=>ST.done[key(i,j)]).length;
  h+=`<button class="card day ${dn?"done":""} ${i==ci?"cur":""} ${lk?"lock":""}" data-a="${lk?"locked":"open"}" data-i="${i}"><span class="n d">${dn?"✓":i+1}</span><span><b>${esc(d.t)}</b><small>${fD(dateOf(i))} · ${esc(d.s)}</small></span><span class="p">${lk?"🔒":d.f=="rest"?"":dur(d)+" min · "}${lk?"":done+"/"+d.drills.length}</span></button>`});
 return h}
function chip(group,val,label,multi){const on=multi?WZ[group].includes(val):WZ[group]==val;return`<button class="chip ${on?"on":""}" data-a="wz" data-g="${group}" data-v="${val}" data-m="${multi?1:""}">${label}</button>`}
function wiz(){return`<h2 class="d">Dein Trainingsplan</h2><div class="card"><h3>Lernprogramm wählen</h3><div class="chips">${PRE.map((p,i)=>`<button class="chip" data-a="wpre" data-v="${i}">${p[0]}</button>`).join("")}<button class="chip" data-a="wpre" data-v="-1" style="display:none"></button></div><p class="note" style="margin:-6px 0 10px">Aufeinander abgestimmt: Technik in Phasen (Grundlagen → Aufbau → Intensiv), Muskelaufbau ergänzt, Pausentage zur Erholung. Du kannst unten alles anpassen.</p>
 <h3>Disziplinen</h3><div class="chips">${["box","mma","sambo","kraft"].map(x=>chip("disc",x,DISC[x],1)).join("")}</div>
 <h3>Trainingsort</h3><div class="chips">${Object.entries(LOC).map(([k,v])=>chip("loc",k,v)).join("")}</div>
 <h3>Programmdauer</h3><div class="chips">${[7,30,90].map(x=>chip("len",x,x+" Tage")).join("")}</div>
 <h3>Trainingstage (2–6)</h3><div class="chips">${WD.map((x,i)=>chip("wd",i,x,1)).join("")}</div><p class="note" style="margin:-6px 0 10px">Dein Plan startet am ersten gewählten Tag und richtet sich nach deinen Wochentagen.</p>
 <h3>Zeit pro Training</h3><div class="chips">${[30,45,60,90].map(x=>chip("min",x,x+" min")).join("")}</div>
 <h3>Erfahrung</h3><div class="chips">${chip("lvl",1,"Anfänger")}${chip("lvl",2,"Fortgeschritten")}</div>
 <h3>Ziel im Krafttraining</h3><div class="chips">${Object.entries(GOAL).map(([k,v])=>chip("goal",k,v)).join("")}</div>
 <h3>Rücksicht auf (optional)</h3><div class="chips">${Object.entries(INJ).map(([k,v])=>chip("inj",k,v,1)).join("")}</div><p class="note" style="margin:-6px 0 10px">Belastende Übungen werden ersetzt. Das ersetzt keine ärztliche Beratung – bei Schmerzen pausieren.</p>
 <button class="btn" data-a="mkplan">Plan erstellen</button>${ST.prog?` <button class="btn g" data-a="cancelwz">Abbrechen</button>`:""}</div>
 <div class="card"><h3>Klassiker: 7-Tage Box-Bootcamp</h3><p class="note">Dein BOXCAMP-Kurs: Stand → 1-2 → Haken → Defense → Uppercuts → Winkel → Fight Day.</p><button class="btn g s" data-a="mkboot" style="margin-top:8px">Bootcamp starten</button></div>
 <p class="note">Im Plan sind Lernphasen (Grundlagen → Aufbau → Intensiv) und in 30/90-Tage-Programmen jede 4. Woche eine leichtere Deload-Woche eingebaut. Würfe und Takedowns mit Partner nur im Verein auf Matten.</p>`}
function drillCard(d,i,j){const done=i!=null&&ST.done[key(i,j)];
 return`<div class="card drill ${done?"ok":""}"><span class="xp">${done?"✓ ":""}${d.x||20} XP</span><h3>${esc(d.n)}</h3>
 <div class="meta">${d.r?`${d.r} × ${fmt(d.w)}${d.p?" · Pause "+fmt(d.p):""}`:(d.sets?d.sets+" × "+esc(d.reps)+(d.p?" · Pause "+fmt(d.p):""):"Aufgabe")}</div>
 <p class="note">${d.rt?"Geführt mit Timer: "+STR[d.rt].ex.map(e=>e[0]).join(" · "):(d.sets?"":d.reps?esc(d.reps)+"<br>":"")+esc(d.i)}</p>
 ${lgBox(d,i,j)}
 ${d.ex&&TIP[d.ex]?`<p class="note" style="margin-top:6px">💡 ${TIP[d.ex][0]}</p>`:""}${d.ex&&EXV[d.ex]?`<a class="lnk" href="https://www.youtube.com/watch?v=${EXV[d.ex]}" target="_blank" rel="noopener">▶ Video zur Technik</a>`:""}
 ${d.exam||d.tests?`<div class="row" style="margin-top:10px"><button class="btn s" data-a="tab" data-v="${d.exam?"exam":"tests"}" data-x="${d.exam||""}">${d.exam?(ST.exam[d.exam]?"Bestanden ✓":"Prüfung öffnen"):"Tests eintragen"}</button></div>`:i!=null?`<div class="row" style="margin-top:10px"><button class="btn s" data-a="one" data-i="${i}" data-j="${j}">▶ ${d.rt?"Dehn-Routine":d.r?"Timer":"Sätze"}</button><button class="btn g s" data-a="done" data-i="${i}" data-j="${j}">${done?"Abgeschlossen ✓":"Abschließen"}</button></div>`:""}</div>`}
function vDay(){const i=dayI,d=days()[i],I=info(d);
 return`<button class="back" data-a="tab" data-v="plan">← Plan</button>${banner(d)}<h2 class="d">Tag ${i+1}: ${esc(d.t)}</h2><p class="note">${esc(d.s)} · ca. ${dur(d)} min</p>
 <div class="row" style="margin:12px 0"><button class="btn" data-a="guide" data-i="${i}">${IC.play}Training starten</button><button class="btn g" data-a="guide" data-i="${i}" data-tv="1">${IC.tv}TV-Modus starten</button></div>
 ${I.demos.length?`<h2 class="d">Technik</h2><div class="demos">${I.demos.map(k=>`<div class="demo">${fig(k)}<b>${MOVES[k].t}</b><span>${MOVES[k].d}</span></div>`).join("")}</div><p class="note" style="margin-top:6px"><span style="color:var(--red)">■</span> Führhand · <span style="color:#888">■</span> Schlaghand · Rechtsauslage, Blick nach rechts</p>`:""}
 ${I.vids.length||I.search.length?`<h2 class="d">Videos</h2><div class="card">${I.vids.map(v=>`<a class="vid" href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener"><b>▶ ${esc(v[1])}</b><br><span class="note">${esc(v[2])}</span></a>`).join("")}${I.search.map(q=>`<a class="lnk" href="${YTS(q)}" target="_blank" rel="noopener">🔎 ${esc(q)}</a>`).join("")}</div>`:""}
 <h2 class="d">Training</h2>${d.drills.map((x,j)=>drillCard(x,i,j)).join("")}
 ${I.err.length?`<h2 class="d">Fehler-Check</h2><div class="card">${I.err.map(e=>`<div class="err"><span class="f">${esc(e[0])}</span><span class="k">${esc(e[1])}</span></div>`).join("")}</div>`:""}`}
function vLib(){const L=EX.filter(e=>e.d==libF&&e.id!="walk").sort((a,b)=>a.l.includes("p")-b.l.includes("p"));let ph=0;
 return`<h2 class="d">Technik-Bibliothek</h2>${libModes("lib")}<div class="cats">${["box","mma","sambo","kraft"].map(k=>`<button class="cat ${libF==k?"on":""}" data-a="lib" data-v="${k}" style="background-image:url(assets/cat-${CATI[k]}.webp)"><span class="d">${DISC[k]}</span></button>`).join("")}</div><div class="chips">${["kond","mob"].map(k=>`<button class="chip ${libF==k?"on":""}" data-a="lib" data-v="${k}">${DISC[k]}</button>`).join("")}</div>
 ${(VID[libF]||[]).map(v=>`<a class="vid" href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener"><b>▶ ${esc(v[1])}</b><br><span class="note">${esc(v[2])}</span></a>`).join("")}
 ${libF=="kraft"?`<div class="card"><div class="row" style="justify-content:space-between"><p class="note">Gewichte und Wiederholungen protokollieren, Rekorde und Wochenvolumen sehen.</p><button class="btn s" data-a="tab" data-v="log">Kraft-Tagebuch</button></div></div>`:""}
 ${libF=="sambo"||libF=="mma"?`<p class="note" style="margin-bottom:10px">Allein trainierst du Eingänge, Bewegungen und Fallschule. Würfe, Takedowns und Bodenkampf mit Partner gehören in einen Verein mit Matten und Trainer.</p>`:""}
 ${L.map(e=>`${e.l.includes("p")&&!ph++?`<h2 class="d" style="font-size:22px">Mit Partner / Trainer (Verein)</h2><p class="note" style="margin-bottom:8px">Diese Techniken nicht allein üben – sie brauchen Partner, Matten und Aufsicht. Allein trainierst du die Vorstufen oben.</p>`:""}<div class="card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap">${e.demo?`<div style="width:110px;flex:none">${fig(e.demo)}${LIE[e.demo]&&LIE[e.demo].bad?`<div class="badfig">${figL(e.demo,1)}<small>✗ typischer Fehler</small></div>`:""}</div>`:""}<div><h3>${esc(e.n)}</h3><div class="meta"><span class="tag ${e.l.includes("p")?"tp":""}">${e.l.includes("p")?"PARTNER/TRAINER":"SOLO"}</span> ${e.l.includes("p")?"":e.l.split("").map(x=>LOC[x]).join(" · ")}</div><p class="note">${esc(e.i)}</p></div></div>
 ${e.e.map(x=>`<div class="err"><span class="f">${esc(x[0])}</span><span class="k">${esc(x[1])}</span></div>`).join("")}
 ${TIP[e.id]?`<p class="note" style="margin-top:8px">💡 ${TIP[e.id][0]}<br>⬆ Steigerung: ${TIP[e.id][1]}</p>`:""}
 <div class="row">${vidA(e.id)}${e.q?`<a class="lnk" href="${YTS(e.q)}" target="_blank" rel="noopener">🔎 Weitere Videos</a>`:""}${e.c?`<button class="btn g s" data-a="libt" data-v="${e.id}">▶ 3 × 2 min üben</button>`:""}</div>${vidAdd(e.id)}</div>`).join("")}`}
function vStretch(){const D=ST.str.dur;
 return`<h2 class="d">Dehnen & Gymnastik</h2><p class="note">Routine wählen, Zeit pro Übung einstellen, Start drücken – die App sagt jede Übung an, wechselt automatisch weiter und sagt dir, wann du die Seite wechseln musst. Übungen antippen, um sie auszulassen.</p>
 <h3 style="margin-top:12px">Zeit pro Übung</h3><div class="chips">${[30,45,60,90,120].map(x=>`<button class="chip ${D==x?"on":""}" data-a="sdur" data-v="${x}">${x<60?x+" s":x/60+" min"}</button>`).join("")}</div>
 ${Object.entries(STR).map(([k,r])=>`<div class="card"><h3>${r.t}</h3><div class="meta">ca. ${strTime(k,D)} min · ${r.ex.length-(ST.str.off[k]||[]).length} Übungen</div><p class="note">${r.s}</p>
 <div class="chips">${r.ex.map((e,i)=>`<button class="chip ${(ST.str.off[k]||[]).includes(i)?"":"on"}" data-a="sx" data-r="${k}" data-i="${i}">${esc(e[0])}${e[2]?" ↔":""}</button>`).join("")}</div>
 <div class="row"><button class="btn" data-a="sgo" data-v="${k}">▶ Start</button><button class="btn g" data-a="sgo" data-v="${k}" data-tv="1">📺 TV</button></div></div>`).join("")}
 <p class="note">↔ = beide Seiten, je volle Zeit. Dehnen bis zu einem leichten Ziehen (etwa 6 von 10), nicht wippen, ruhig weiteratmen. Schmerz = sofort lockerer.</p>`}
let exF=null;
function vExam(){const disc=(ST.prog&&ST.prog.cfg&&ST.prog.cfg.disc)||["box","mma","sambo","kraft"];exF=exF&&EXAM[exF]?exF:disc[0];
 return`<button class="back" data-a="tab" data-v="prof">← Profil</button><h2 class="d">Technikprüfungen</h2><p class="note">Pro Disziplin 3 Stufen. Führe jede Anforderung aus, film dich am besten dabei und hake nur ehrlich ab. Die nächste Stufe wird nach dem Bestehen freigeschaltet. Partner-Punkte bestätigt dein Trainer im Verein.</p>
 <div class="chips">${Object.keys(EXAM).map(k=>`<button class="chip ${exF==k?"on":""}" data-a="exf" data-v="${k}">${DISC[k]}</button>`).join("")}</div>
 ${EXAM[exF].map((st,si)=>{const k=exF+"-"+si,pass=ST.exam[k],lock=si>0&&!ST.exam[exF+"-"+(si-1)],ch=ST.ec[k]||[];
 return`<div class="card ${pass?"hero":""}" style="${lock?"opacity:.45":""}"><div class="meta">Stufe ${si+1} · ${st[0]} ${pass?"· ✓ bestanden am "+pass:lock?"· 🔒 erst Stufe "+si:""}</div>
 ${st[1].map((c,ci)=>`<button class="mis ${pass||ch.includes(ci)?"ok":""}" data-a="ecx" data-k="${k}" data-i="${ci}" ${lock||pass?"disabled":""}><i>${pass||ch.includes(ci)?"✓":""}</i><span>${esc(c)}</span>${/Verein|Trainer|Partner/.test(c)?`<em>PARTNER</em>`:""}</button>`).join("")}
 ${!pass&&!lock?`<button class="btn" style="margin-top:10px" data-a="epass" data-k="${k}" ${ch.length<st[1].length?"disabled":""}>${ch.length<st[1].length?ch.length+"/"+st[1].length+" erfüllt":"Prüfung bestanden 🏆"}</button>`:""}</div>`}).join("")}`}
function vTests(){
 return`<button class="back" data-a="tab" data-v="prof">← Profil</button><h2 class="d">Leistungstests</h2><p class="note">Alle 2–4 Wochen ausgeruht testen (an Prüfungstagen automatisch dran). Gleiche Bedingungen = vergleichbare Werte.</p>
 ${TESTS.map(([id,n,u])=>{const H=ST.tests[id]||[],last=H[H.length-1],first=H[0],best=H.length?(id=="bw"?null:Math.max(...H.map(x=>x[1]))):null,mx=Math.max(1,...H.map(x=>x[1]));
 return`<div class="card"><h3>${n}</h3><div class="meta">${last?"Zuletzt "+last[1]+" "+u+" ("+last[0].slice(5).split("-").reverse().join(".")+")":"Noch kein Wert"}${best!=null?" · Bestwert "+best:""}${H.length>1?" · seit Start "+(last[1]-first[1]>=0?"+":"")+Math.round((last[1]-first[1])*10)/10+" "+u:""}</div>
 ${H.length?`<div class="tbars">${H.slice(-8).map(x=>`<div><i style="height:${Math.max(6,x[1]/mx*100)}%"></i><span>${x[1]}</span></div>`).join("")}</div>`:""}
 <div class="row" style="margin-top:8px"><input class="kg" type="number" inputmode="decimal" id="t_${id}" placeholder="${u}"><button class="btn s" data-a="tsave" data-v="${id}">Speichern</button></div></div>`}).join("")}`}
function vTimer(){return`<div class="card"><div class="row" style="justify-content:space-between"><div><h3>Boxsack- & TV-Training</h3><p class="note">Geführt mit Aufwärmen, Runden, Pausen und Cool-down.</p></div><button class="btn" data-a="tab" data-v="bag">Öffnen</button></div></div><h2 class="d">Rundentimer</h2><div class="card"><div class="g3">
 <label class="f">Runden<input type="number" id="tR" value="${tF.r}" min="1" max="30"></label><label class="f">Runde (s)<input type="number" id="tW" value="${tF.w}" min="5"></label><label class="f">Pause (s)<input type="number" id="tP" value="${tF.p}" min="0"></label></div>
 <label class="f">Sprachansagen<select id="tC">${[["box","Box-Kombis"],["mma","MMA-Kombis"],["sambo","Sambo-Ansagen"],["","Keine Kombis"]].map(o=>`<option value="${o[0]}" ${tF.c==o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></label>
 <div class="chips" style="margin-top:12px">${[["Boxen 3×3",3,180,60],["Anfänger 6×2",6,120,60],["MMA 3×5",3,300,60],["Sambo 3×5",3,300,60],["Tabata",8,20,10],["HIIT 10×40/20",10,40,20]].map(p=>`<button class="chip" data-a="preset" data-v="${p.slice(1).join(",")}">${p[0]}</button>`).join("")}</div>
 <div class="row"><button class="btn" data-a="free">▶ Start</button><button class="btn g" data-a="free" data-tv="1">📺 TV-Vollbild</button></div></div>
 <p class="note">Gong = Rundenstart/-ende · 3 Pieptöne = noch 10 s. Läuft offline, Display bleibt (wenn unterstützt) an.</p>`}
function vProf(){const L=lvl(ST.xp);
 return`<div class="card rk"><img src="assets/rank-${EMB[RANKS.filter(r=>L.l>=r[0]).length-1]}.webp" alt="" width="96" height="96"><div><div class="d" style="font-size:24px">${rank(L.l)}</div><p class="note">Level ${L.l} · ${ST.xp} XP · noch ${L.need-L.cur} XP bis Level ${L.l+1}</p><div class="bar" style="margin:8px 0 0"><i style="width:${L.cur/L.need*100}%"></i></div></div></div><div class="card stats"><div><b class="d">${ST.st.s}</b><small>Trainings</small></div><div><b class="d">${ST.st.r}</b><small>Runden</small></div><div><b class="d">${Math.round(ST.st.m)}</b><small>Minuten</small></div><div><b class="d">${streak()}</b><small>Serie</small></div></div>
 <h2 class="d">Erfolge ${Object.keys(ST.ach).length}/${ACH.length}</h2><div class="ach">${ACH.map(a=>{const on=ST.ach[a[0]];return`<div class="${on?"on":""}"><span class="bd"><img src="assets/badge-${on?ATIER[a[0]]||"bronze":"gesperrt"}.webp" alt="" loading="lazy" width="60" height="60"><svg viewBox="0 0 24 24">${on?AG(a[0]):GL.lock}</svg></span><b>${a[1]}</b><span class="note">${a[2]}</span></div>`}).join("")}</div>
 <div class="row" style="margin:12px 0"><button class="btn" data-a="tab" data-v="exam">Technikprüfungen</button><button class="btn g" data-a="tab" data-v="tests">Leistungstests</button><button class="btn" data-a="tab" data-v="log">Kraft-Tagebuch</button><button class="btn" data-a="libm" data-v="tree">Skill-Tree</button></div>
 <h2 class="d">Einstellungen</h2><div class="card"><button class="mis ${ST.set.voice?"ok":""}" data-a="set" data-v="voice" style="border:0"><i>${ST.set.voice?"✓":""}</i><span style="text-decoration:none;color:var(--txt)">Sprachansagen</span></button>
 <button class="mis ${ST.set.tv?"ok":""}" data-a="set" data-v="tv" style="border:0"><i>${ST.set.tv?"✓":""}</i><span style="text-decoration:none;color:var(--txt)">TV-Ansicht (große Oberfläche für Fernseher)</span></button>
 <button class="mis ${ST.set.hf?"ok":""}" data-a="set" data-v="hf" style="border:0"><i>${ST.set.hf?"✓":""}</i><span style="text-decoration:none;color:var(--txt)">Freihändig: Sätze laufen automatisch weiter (im TV-Modus immer an)</span></button></div>
 <h2 class="d">Installieren</h2><div class="card note">${inst?`<button class="btn s" data-a="install">App installieren</button><br><br>`:""}<b>iPhone:</b> in Safari öffnen → Teilen → „Zum Home-Bildschirm“.<br><b>PC (Chrome/Edge):</b> Installieren-Symbol in der Adressleiste.<br><b>Fernseher:</b> im TV-Browser öffnen, oder Handy/PC per AirPlay/Chromecast/HDMI spiegeln und „📺 TV-Modus“ nutzen.</div>
 <h2 class="d">Sicherung</h2><div class="card"><p class="note">Fortschritt liegt nur auf diesem Gerät. Für ein anderes Gerät: Code kopieren und dort einfügen.</p>
 <div class="row" style="margin:8px 0"><button class="btn g s" data-a="exp">Backup-Code anzeigen</button><button class="btn g s" data-a="imp">Backup einfügen</button><button class="btn g s" data-a="reset" id="rst">Alles zurücksetzen</button></div><textarea id="bk" rows="4" class="hide"></textarea><div class="row"><button class="btn s hide" id="bkGo" data-a="impGo">Importieren</button><button class="btn s g hide" id="bkCp" data-a="copy">Kopieren</button></div></div>
 <p class="note">Alle eingebundenen Videos wurden am 01.12.2026 per YouTube-Abfrage auf Existenz geprüft (Titel und Kanal stimmen). 🔎-Links öffnen eine YouTube-Suche.</p>
 <p class="note">Hinweis: Bei Schmerzen in Gelenken oder Rücken pausieren. Mit Boxsack immer Bandagen + Handschuhe.</p>`}
const fmt=s=>s>=60?(s%60?Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" min":s/60+" min"):s+" s";
/* ============ AUDIO ============ */
let AC;function beep(f=660,d=.2,n=1){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();for(let k=0;k<n;k++){const o=AC.createOscillator(),g=AC.createGain();o.type="square";o.frequency.value=f;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+k*(d+.08);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)}}catch(e){}}
const snd=d=>d.calm||d.act?(beep(880,.18),beep(1320,.18)):bell();
const bell=()=>{beep(1200,.5);beep(900,.5);try{navigator.vibrate&&navigator.vibrate([300,100,300])}catch(e){}};
const NUM={1:"eins",2:"zwei",3:"drei",4:"vier",5:"fünf",6:"sechs"};
function say(t){if(!ST.set.voice||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/\b[1-6]\b/g,m=>" "+NUM[m]+" ").replace(/[-→+!·]/g," "));u.lang="de-DE";u.rate=1.1;speechSynthesis.speak(u)}catch(e){}}
/* ============ PLAYER (geführtes Training, Einzel-Übung, Timer) ============ */
let P=null,WL=null;const hf=()=>!!(ST.set.hf||(P&&P.o.tv));
const setT=d=>{const m=String(d.reps||"").match(/^(\d+)\s*s/);return m?+m[1]+10:String(d.reps||"").length>14?240:45};
async function play(items,o={}){beep(1,.01);P={q:items,qi:0,paused:false,o,tm:o.tm||1};$("pl").classList.remove("hide");try{$("bNext").focus()}catch(e){}document.body.style.overflow="hidden";
 if(o.tv)fs(true);try{WL=await navigator.wakeLock.request("screen")}catch(e){}load();clearInterval(P.iv);P.iv=setInterval(tick,1000)}
function load(){const it=P.q[P.qi],d=it.d;P.phase="prep";P.left=d.calm||d.act?(P.qi?5:8):P.qi?15:10;P.round=1;P.set=1;P.next=2;
 $("pDemo").innerHTML=d.ex&&EXM[d.ex].demo?fig(EXM[d.ex].demo):"";$("pC").textContent="";
 $("pI").textContent=d.i||"";say((P.qi?"Nächste: ":"")+d.n+(P.q.length>1&&d.i&&!d.calm&&!d.act?". "+d.i.split(/[.!–]/)[0]:""));draw()}
function draw(){if(!P)return;const it=P.q[P.qi],d=it.d,nx=P.q[P.qi+1];
 $("pl").className=P.phase=="work"||P.phase=="set"?"work":P.phase=="rest"?"rest":"";
 $("pN").textContent=d.n;$("pR").textContent=(P.q.length>1?"Übung "+(P.qi+1)+"/"+P.q.length:"")+(d.side?" · Seite "+P.round+"/2":d.calm||d.act?"":(P.q.length>1?" · ":"")+(d.r?"Runde "+P.round+"/"+d.r:"Satz "+P.set+"/"+(d.sets||1)));
 $("pPh").textContent=({prep:d.calm||d.act?"GLEICH GEHT’S LOS":"BEREIT",work:d.calm?"HALTEN":d.act?"LOS":"KÄMPFEN",rest:d.side?"SEITE WECHSELN":"PAUSE",set:"SATZ "+P.set}[P.phase])+(P.paused?" ⏸":"");
 const lg=String(d.reps||"").length>14;$("pI").textContent=(P.phase=="set"&&lg?d.reps+" — ":"")+(d.i||"");
 $("pT").textContent=P.phase=="set"?(lg||!d.reps?"LOS":d.reps):Math.floor(P.left/60)+":"+String(P.left%60).padStart(2,"0");
 $("pT").style.fontSize=P.phase=="set"&&!lg&&String(d.reps).length>5?"clamp(48px,12vw,140px)":"";
 $("bNext").textContent=P.phase=="set"?"Satz fertig ✓":"Weiter →";$("pB").style.width=(P.qi/P.q.length*100)+"%";
 $("pC").style.fontSize=P.phase=="set"?"clamp(16px,2.6vw,30px)":"";if(P.phase=="set")$("pC").textContent=hf()?"automatisch weiter in "+Math.floor(P.left/60)+":"+String(P.left%60).padStart(2,"0"):"";
 $("pX").textContent=nx?"Danach: "+nx.d.n:"";
 if(d.kg&&P.phase=="set"){const sg=lgSug(d.ex,d.reps,d.dl);$("pX").textContent=(sg&&sg.k?"Heute ca. "+fk(sg.k)+" kg · ":ST.kg[d.ex]?"Gewicht: "+ST.kg[d.ex]+" kg · ":"")+$("pX").textContent}}
function tick(){if(!P||P.paused||(P.phase=="set"&&!hf()))return;const d=P.q[P.qi].d;P.left--;
 if(P.phase=="work"&&d.c&&d.c.length&&--P.next<=0){const c=d.c[Math.floor(Math.random()*d.c.length)];$("pC").textContent=c;say(c);P.next=d.w<=30?3:Math.max(2,Math.round((4+Math.floor(Math.random()*3))*P.tm))}
 if(P.phase=="work"){ST.st.m+=1/60}
 if(d.calm&&P.phase=="work"&&P.left==Math.floor(d.w/2)&&d.w>=60)say("Halbzeit. Weiter atmen.");
 if(P.left==10&&P.phase=="work"&&d.w>20&&!d.calm)beep(1000,.08,3);
 if(P.left<=3&&P.left>0&&P.phase!="work")beep(700,.1);
 if(P.left<=0)adv();draw()}
function adv(){const d=P.q[P.qi].d;
 if(P.phase=="prep"){if(d.r){P.phase="work";P.left=d.w;P.next=2;snd(d);say(d.side?"Erste Seite":d.calm?"Halten und atmen":d.r>1?"Runde eins":"Los")}else{P.phase="set";P.left=setT(d);beep(900,.2);say("Satz eins. "+(String(d.reps||"").length<15?d.reps||"":""))}}
 else if(P.phase=="work"){if(!d.calm&&!d.act)ST.st.r++;$("pC").textContent="";if(P.round<d.r){if(d.p>0){P.phase="rest";P.left=d.p;snd(d);$("pC").textContent=d.side?"↔":"Durchatmen";say(d.side?"Seite wechseln":"Pause")}else{P.round++;P.left=d.w;snd(d)}}else{snd(d);fin()}}
 else if(P.phase=="rest"){$("pC").textContent="";if(d.r){P.round++;P.phase="work";P.left=d.w;snd(d);say(d.side?"Andere Seite":P.round==d.r?"Letzte Runde":"Runde "+P.round)}else{P.set++;P.phase="set";P.left=setT(d);beep(900,.2);say("Satz "+P.set)}}
 else if(P.phase=="set"){if(P.set<(d.sets||1)){if(d.p>0){P.phase="rest";P.left=d.p;$("pC").textContent="Pause";say("Pause")}else P.set++}else fin()}
 draw()}
function fin(){const it=P.q[P.qi];if(it.i!=null)complete(it.i,it.j,true);P.qi++;
 if(P.qi<P.q.length)load();else{const cb=P.o.done;$("pC").textContent="GESCHAFFT!";$("pPh").textContent="FERTIG";say("Training beendet. Stark!");save();setTimeout(()=>{stop();cb&&cb()},1800)}}
function stop(){if(P)clearInterval(P.iv);P=null;$("pl").classList.add("hide");document.body.style.overflow="";try{speechSynthesis.cancel()}catch(e){}try{WL&&WL.release()}catch(e){}fs(false);save();render()}
function fs(on){try{if(on&&!document.fullscreenElement){{const rf=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;if(rf){const r=rf.call(document.documentElement);if(r&&r.catch)r.catch(()=>{})}}ST.tvU=1;checkAch()}else if(!on&&document.fullscreenElement)document.exitFullscreen()}catch(e){}}
let stopArm=0;
/* ============ AKTIONEN ============ */
const A={
 libm:b=>{view=b.dataset.v=="tree"?"tree":"lib";render();scrollTo(0,0)},
 wpre:b=>{const p=PRE[+b.dataset.v];if(!p)return;Object.assign(WZ,JSON.parse(JSON.stringify(p[1])));WZ.dpw=WZ.wd.length;if(!WZ.inj)WZ.inj=[];render();toast(p[0])},
 vidadd:b=>{const id=b.dataset.v,y=ytId($("vid_"+id).value);if(!y)return toast("Kein gültiger YouTube-Link");ST.vid[id]=y;save();render()},
 vidrm:b=>{delete ST.vid[b.dataset.v];save();render()},
 sktr:b=>{const id=b.dataset.v,s=skG(id),n=($("trn_"+id).value||"").trim().slice(0,40);const first=!s.t;s.t={d:today(),n};save();if(first){addXP(60,"✔ Trainer bestätigt: "+EXM[id].n);checkAch()}render()},
 sktrx:b=>{const s=skG(b.dataset.v);delete s.t;save();render()},
 bagset:b=>{const o=bagO(),g=b.dataset.g,v=b.dataset.v;o[g]=g=="d"||g=="loc"?v:+v;ST.bag=o;save();render()},
 bagpre:b=>{const o=bagO(),p={1:{n:4,w:120,p:60,lv:1},2:{n:6,w:180,p:60,lv:2},3:{n:10,w:180,p:60,lv:3}}[b.dataset.v];Object.assign(o,p);ST.bag=o;save();render()},
 bagvoice:()=>{say("Runde eins. Eins, zwei, Block, Eins zwei drei.")},
 bagstart:b=>{const o=bagO(),q=bagQ(o);play(q,{tv:b.dataset.tv,tm:[1.5,1,.65][o.tp-1]||1,done:()=>{trained();ST.st.s++;ST.bagN=(ST.bagN||0)+1;addXP(Math.round(o.n*o.w/12),"Boxsack-/TV-Training");checkAch()}})},
 skopen:b=>{skSel=skSel==b.dataset.v?null:b.dataset.v;render();if(skSel)setTimeout(()=>{const e=$("skd");if(e)e.scrollIntoView(false)},40)},
 skdisc:b=>{skD=b.dataset.v;skSel=null;render()},
 skc:b=>{const id=b.dataset.v,i=+b.dataset.i,s=skG(id),c=s.c||[];s.c=c.includes(i)?c.filter(x=>x!=i):[...c,i];save();skMaster(id);render()},
 skp:b=>{if(!skPractice(b.dataset.v))return toast("Heute schon gezählt");toast("Geübt ✓");render()},
 skgo:b=>{skD=b.dataset.d;skSel=b.dataset.v;view="tree";render();setTimeout(()=>{const e=$("skd");if(e)e.scrollIntoView(false)},40)},
 sklib:b=>{libF=EXM[b.dataset.v].d;view="lib";render();scrollTo(0,0)},
 lgsave:b=>{const id=b.dataset.ex,ctx=b.dataset.ctx,n=+b.dataset.n,s=[];for(let q=0;q<n;q++){const k=parseFloat($("lg_"+ctx+"_"+q+"_k").value)||0,r=parseInt($("lg_"+ctx+"_"+q+"_r").value,10);if(r>0)s.push([k,r])}
  if(!s.length)return toast("Mindestens einen Satz mit Wiederholungen eintragen");
  const prev=lgBest(id),had=lgAll(id).length>0,t=today();ST.lg=ST.lg||{};const H=ST.lg[id]=ST.lg[id]||[],fresh=!(H.length&&H[H.length-1].d==t);
  if(fresh)H.push({d:t,s});else H[H.length-1].s=s;if(H.length>60)H.shift();
  const top=Math.max.apply(null,s.map(x=>x[0]));if(top>0)ST.kg[id]=top;
  const cur=lgBest(id),pr=had&&((cur.e>prev.e+.01&&cur.e>0)||(cur.e==0&&prev.e==0&&cur.r>prev.r));trained();save();
  const i=b.dataset.i,j=b.dataset.j,pl=i!==""&&ST.prog&&!ST.done[key(+i,+j)];
  if(pr){ST.pr=(ST.pr||0)+1;addXP(25,"🏆 Neuer Rekord: "+EXM[id].n)}else if(fresh&&!pl)addXP(10,"Protokolliert");else if(!pl)toast("Gespeichert ✓");
  if(pl)complete(+i,+j);checkAch();render()},
 lgdel:b=>{const H=lgAll(b.dataset.ex);if(!H.length)return;H.pop();save();toast("Eintrag gelöscht");render()},
 resched:()=>{const D=days();let j=curDay();if(j<0)return;while(j<D.length&&D[j].f=="rest")j++;if(j>=D.length)return;const d=new Date();d.setDate(d.getDate()-j);ST.prog.start=dk(d);save();toast("Plan neu terminiert ✓");render()},
 tab:b=>nav(b.dataset.v),
 open:b=>{view="day";dayI=+b.dataset.i;render();scrollTo(0,0)},
 locked:()=>toast("Erst den aktuellen Tag abschließen"),
 guide:b=>{const i=+b.dataset.i,d=days()[i];const q=d.drills.map((x,j)=>({d:x,i,j})).filter(x=>!ST.done[key(i,x.j)]).filter(x=>!x.d.exam&&!x.d.tests).flatMap(x=>x.d.rt?strItems(x.d.rt,d.f=="rest"?ST.str.dur:30,i,x.j):[x]);if(!q.length)return toast(d.f=="exam"?"Jetzt Prüfung & Tests öffnen":"Alles erledigt ✓");const lo=ST.rd[today()]===2;play(lo?q.map(x=>({...x,d:{...x.d,r:x.d.r&&!x.d.calm&&!x.d.act&&x.d.r>2?x.d.r-1:x.d.r,sets:x.d.sets>2?x.d.sets-1:x.d.sets}})):q,{tv:b.dataset.tv})},
 one:b=>{const i=+b.dataset.i,j=+b.dataset.j,x=days()[i].drills[j];play(x.rt?strItems(x.rt,days()[i].f=="rest"?ST.str.dur:30,i,j):[{d:x,i,j}])},
 done:b=>{complete(+b.dataset.i,+b.dataset.j);render()},
 mis:b=>{const t=today(),i=b.dataset.i;ST.mis[t]=ST.mis[t]||{};if(ST.mis[t][i])return;ST.mis[t][i]=1;ST.misN++;trained();addXP(MIS[i][1],"Mission");checkAch();render()},
 wz:b=>{const g=b.dataset.g,v=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;if(b.dataset.m){const a=WZ[g];let n=a.includes(v)?a.filter(x=>x!=v):[...a,v];if(g=="wd"&&n.length<2)return toast("Mindestens 2 Trainingstage");if(g=="wd"&&n.length>6)return toast("Maximal 6 Trainingstage");if(!n.length&&g!="inj")n=[v];WZ[g]=n}else WZ[g]=v;render()},
 mkplan:()=>{const wd=WZ.wd.slice().sort(),w0=(new Date().getDay()+6)%7;let off=0;while(!wd.includes((w0+off)%7))off++;const sd=new Date();sd.setDate(sd.getDate()+off);const sw=(sd.getDay()+6)%7,pat=[0,1,2,3,4,5,6].filter(d=>wd.includes((sw+d)%7));
  const c={disc:WZ.disc,loc:WZ.loc,len:WZ.len,dpw:pat.length,min:WZ.min,lvl:WZ.lvl,wd,pat,goal:WZ.goal,inj:WZ.inj.slice()};ST.prog={id:"p"+Date.now().toString(36),cfg:c,name:c.len+"-Tage "+c.disc.map(x=>DISC[x]).join(" & "),start:dk(sd)};WZ.show=0;save();toast("Plan erstellt – los geht's!");nav("plan")},
 mkboot:()=>{ST.prog={id:"p"+Date.now().toString(36),cfg:{boot:1,disc:["box","kraft"],loc:"h",len:7},name:"7-Tage Box-Bootcamp",start:today()};WZ.show=0;save();nav("plan")},
 newplan:()=>{WZ.show=1;render()},cancelwz:()=>{WZ.show=0;render()},
 lib:b=>{libF=b.dataset.v;render()},
 libt:b=>{const e=EXM[b.dataset.v];play([{d:{ex:e.id,n:e.n,r:3,w:120,p:30,c:e.c,i:e.i}}],{done:()=>{trained();ST.st.s++;skPractice(e.id);addXP(25,e.n);checkAch()}})},
 preset:b=>{const[r,w,p]=b.dataset.v.split(",");$("tR").value=r;$("tW").value=w;$("tP").value=p},
 free:b=>{tF={r:+$("tR").value||3,w:+$("tW").value||180,p:+$("tP").value||0,c:$("tC").value};const c=tF.c?COMBO[tF.c].flat():null;
  play([{d:{n:"Freies Training",r:tF.r,w:tF.w,p:tF.p,c,i:c?"Folge den Ansagen.":""}}],{tv:b.dataset.tv,done:()=>{trained();ST.st.s++;addXP(Math.round(tF.r*tF.w/12),"Timer-Training");checkAch()}})},
 rd:b=>{ST.rd[today()]=+b.dataset.v;save();render()},
 exf:b=>{exF=b.dataset.v;render()},
 ecx:b=>{const k=b.dataset.k,i=+b.dataset.i,c=ST.ec[k]||[];ST.ec[k]=c.includes(i)?c.filter(x=>x!=i):[...c,i];save();render()},
 epass:b=>{const k=b.dataset.k;ST.exam[k]=today();trained();save();bell();say("Prüfung bestanden!");addXP(150,"Stufe bestanden");
  if(ST.prog)days().forEach((d,i)=>d.drills.forEach((x,j)=>{if(x.exam==k&&!ST.done[key(i,j)])complete(i,j,true)}));checkAch();render()},
 tsave:b=>{const id=b.dataset.v,v=parseFloat($("t_"+id).value);if(!(v>0))return toast("Wert eingeben");const H=ST.tests[id]=ST.tests[id]||[];const t=today();
  if(H.length&&H[H.length-1][0]==t)H[H.length-1][1]=v;else{H.push([t,v]);addXP(10,"Test gespeichert")}
  const ci=ST.prog?curDay():-1;if(ci>=0)days()[ci].drills.forEach((x,j)=>{if(x.tests&&!ST.done[key(ci,j)])complete(ci,j,true)});save();checkAch();render()},
 sdur:b=>{ST.str.dur=+b.dataset.v;save();render()},
 sx:b=>{const r=b.dataset.r,i=+b.dataset.i,o=ST.str.off[r]||[];ST.str.off[r]=o.includes(i)?o.filter(x=>x!=i):[...o,i];if(ST.str.off[r].length>=STR[r].ex.length){ST.str.off[r]=o;toast("Mindestens eine Übung")}save();render()},
 sgo:b=>{const k=b.dataset.v;play(strItems(k,ST.str.dur),{tv:b.dataset.tv,done:()=>{trained();ST.st.f++;ST.st.s++;addXP(Math.max(15,strTime(k,ST.str.dur)*4),STR[k].t);checkAch()}})},
 set:b=>{ST.set[b.dataset.v]=ST.set[b.dataset.v]?0:1;save();render()},
 install:async()=>{if(!inst)return;inst.prompt();await inst.userChoice;inst=null;render()},
 exp:()=>{$("bk").classList.remove("hide");$("bk").value=btoa(unescape(encodeURIComponent(JSON.stringify(ST))));$("bkCp").classList.remove("hide")},
 imp:()=>{$("bk").classList.remove("hide");$("bk").value="";$("bk").placeholder="Backup-Code hier einfügen";$("bkGo").classList.remove("hide")},
 impGo:()=>{try{ST=Object.assign(DEF(),JSON.parse(decodeURIComponent(escape(atob($("bk").value.trim())))));PC=null;save();toast("Backup geladen ✓");render()}catch(e){toast("Code ungültig")}},
 copy:()=>{try{navigator.clipboard.writeText($("bk").value).then(()=>toast("Kopiert ✓"),()=>{$("bk").select()})}catch(e){$("bk").select()}},
 reset:b=>{if(b.dataset.arm){ST=DEF();PC=null;save();render();toast("Zurückgesetzt")}else{b.dataset.arm=1;b.textContent="Sicher? Nochmal tippen";setTimeout(()=>{b.dataset.arm="";b.textContent="Alles zurücksetzen"},3000)}},
 pPause:()=>{if(!P)return;P.paused=!P.paused;$("bPause").textContent=P.paused?"Fortsetzen":"Pause";draw()},
 pNext:()=>{if(!P)return;if(P.phase=="set")adv();else{P.left=0;adv()}},
 pTv:()=>fs(!document.fullscreenElement),
 pStop:()=>{const b=$("bStop");if(Date.now()-stopArm<3000){b.textContent="Beenden";stop()}else{stopArm=Date.now();b.textContent="Nochmal = Abbruch";setTimeout(()=>b.textContent="Beenden",3000)}}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&A[b.dataset.a]){e.preventDefault();A[b.dataset.a](b)}});
document.addEventListener("change",e=>{if(e.target.dataset.lgsel){lgSel=e.target.value;render();return}const k=e.target.dataset.kg;if(k){const v=parseFloat(e.target.value);if(v>0){const first=!ST.kg[k];ST.kg[k]=v;save();checkAch();if(first)toast("Gewicht gespeichert")}}});
document.addEventListener("keydown",e=>{if(!P)return;if(e.key==" "){e.preventDefault();A.pPause()}else if(e.key=="Enter"&&!e.target.closest("button")){e.preventDefault();A.pNext()}else if(e.key=="ArrowRight"){A.pNext()}else if(e.key=="ArrowLeft"&&P.qi>0){P.qi--;load()}else if(e.key=="ArrowUp"||e.key=="ArrowDown"){e.preventDefault();P.tm=Math.max(.4,Math.min(2,P.tm*(e.key=="ArrowUp"?.8:1.25)));toast(P.tm<.9?"Kommandos schneller":P.tm>1.1?"Kommandos langsamer":"Kommando-Tempo normal")}else if(e.keyCode==10009||e.keyCode==461){stop()}else if(e.key=="Escape"&&!document.fullscreenElement){stop()}});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();inst=e;if(view=="home"||view=="prof")render()});
if("serviceWorker"in navigator&&/^https:|localhost|127\.0\.0\.1/.test(location.href))navigator.serviceWorker.register("sw.js").catch(()=>{});
checkAch();render();

(function(){var s=document.getElementById("sp");if(!s)return;var d=0;try{d=sessionStorage.getItem("spd")}catch(e){}if(d){s.parentNode.removeChild(s);return}try{sessionStorage.setItem("spd","1")}catch(e){}var c=function(){s.classList.add("out");setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},650)};setTimeout(c,1600);s.addEventListener("click",c)})();
}