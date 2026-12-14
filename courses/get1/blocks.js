/* Kurs: GET 1 – Grundlagen der Elektrotechnik I (Prof. Riedle), WS 2026/27 */
/* Doku: docs/README.md (zuerst lesen). Block-IDs nie umbenennen/wiederverwenden – Fortschritt hängt daran.
   GET 1 = IDs ohne Präfix (R.., N..). Jeder weitere Kurs bekommt ein eigenes Präfix (z. B. C-R01). Test: python3 tests/check.py <ordner> */
{ /* eigener Gültigkeitsbereich: Hilfsnamen wie r kollidieren nicht mit anderen Kursen */
const r=String.raw;
/* ---------- Typen: num (Wert+Einheit), num mit fix (fester Einheit), cnt (Anzahl ohne Einheit), mc ----------
   ans = Musterlösung in der Einheit "unit" | traps = typische Fehlwerte (gleiche Einheit) | hints = gestufte Hinweise | sol = Lösungsweg */
addCourse('get1',[
/* ======================= REGULÄR ======================= */
{id:'R01',kind:'reg',code:'8.3.H',title:'Stern-Dreieck-Umformung',fol:'158–163',opens:'2026-12-09T00:00:00+01:00',due:'2026-12-13T23:59:00+01:00',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Einstieg – alles ohne Taschenrechner machbar.',subs:[
  {t:'mc',l:'a) Wann brauchst du die Stern-Dreieck-Umformung?',o:['Wenn alle Widerstände in Reihe liegen','Wenn sich ein Netzwerk nicht allein durch Reihen- und Parallelschaltungen zusammenfassen lässt (z. B. Brückenschaltung)','Nur bei Wechselstromschaltungen','Nur wenn alle Widerstände gleich groß sind'],ans:1,hints:['Schau dir Folie 159 an: Warum kommt man dort mit „Reihe“ und „parallel“ allein nicht weiter?'],sol:'Bei einer Brückenschaltung liegt kein Widerstand eindeutig in Reihe oder parallel – erst die Umformung macht das Netz wieder „zusammenfassbar“.'},
  {t:'num',l:r`b) Ein symmetrisches **Dreieck** hat drei Widerstände von je $30\,\Omega$. Wie groß ist jeder Widerstand des äquivalenten **Sterns**?`,lab:r`R_\text{Stern} =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:90,m:'Das ist die falsche Richtung (Stern → Dreieck macht größer). Dreieck → Stern macht die Widerstände kleiner.'},{v:30,m:'Die Werte ändern sich bei der Umformung – setz in die Dreieck-Stern-Formel ein.'}],hints:[r`Dreieck → Stern: $R_X=\frac{R\cdot R}{R+R+R}$ mit drei gleichen Werten $R$.`],sol:r`$R_Y=\frac{R_\Delta^2}{3R_\Delta}=\frac{R_\Delta}{3}=10\,\Omega$`},
  {t:'num',l:r`c) Umgekehrt: Ein symmetrischer **Stern** hat drei Widerstände von je $10\,\Omega$. Wie groß ist jeder **Dreieckswiderstand**?`,lab:r`R_\Delta =`,ans:30,unit:'Ω',q:'ein Widerstand',traps:[{v:3.3333,m:'Falsche Richtung: Stern → Dreieck macht die Widerstände größer.'},{v:20,m:'Fast – bei Stern → Dreieck gibt es immer drei Summanden. Der Bruchterm fehlt.'}],hints:[r`Stern → Dreieck: $R_{XY}=R_X+R_Y+\frac{R_X\cdot R_Y}{R_Z}$.`],sol:r`$R_\Delta=10+10+\frac{10\cdot10}{10}=30\,\Omega=3R_Y$`},
  {t:'mc',l:'d) Was steht bei der Dreieck-Stern-Umrechnung immer im Nenner?',o:['Der gegenüberliegende Sternwiderstand','Die Summe aller drei Dreieckswiderstände','Das Produkt aller drei Widerstände','Die Summe der beiden angrenzenden Widerstände'],ans:1,hints:['Sieh dir die drei Formeln auf Folie 160 unten an – was haben alle drei Nenner gemeinsam?'],sol:r`Nenner ist immer $R_{XZ}+R_{XY}+R_{YZ}$.`}
 ]},
 {code:'Formel-Training Dreieck → Stern · Folie 160',text:r`Ein Dreieck hat die Widerstände $R_{XY}=20\,\Omega$, $R_{YZ}=30\,\Omega$ und $R_{XZ}=50\,\Omega$. Berechne den äquivalenten Stern.`,fig:()=>SV.tri(false),subs:[
  {t:'num',l:'a)',lab:r`R_X =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:6,m:'Du hast die Widerstände genommen, die nicht an X hängen. Für $R_X$ zählen die beiden Dreiecksseiten, die am Punkt X anliegen.'},{v:15,m:'Du hast die Widerstände genommen, die nicht an X hängen. Für $R_X$ zählen die beiden Dreiecksseiten, die am Punkt X anliegen.'}],hints:[r`Zähler: die zwei Dreieckswiderstände, die an X hängen ($R_{XZ}$ und $R_{XY}$). Nenner: Summe aller drei.`],sol:r`$R_X=\frac{R_{XZ}R_{XY}}{\Sigma}=\frac{50\cdot20}{100}=10\,\Omega$`},
  {t:'num',l:'b)',lab:r`R_Y =`,ans:6,unit:'Ω',q:'ein Widerstand',hints:[r`An Y hängen $R_{XY}$ und $R_{YZ}$.`],sol:r`$R_Y=\frac{20\cdot30}{100}=6\,\Omega$`},
  {t:'num',l:'c)',lab:r`R_Z =`,ans:15,unit:'Ω',q:'ein Widerstand',hints:[r`An Z hängen $R_{XZ}$ und $R_{YZ}$.`],sol:r`$R_Z=\frac{50\cdot30}{100}=15\,\Omega$`}
 ]},
 {code:'Formel-Training Stern → Dreieck · Folie 160',text:r`Ein Stern hat die Widerstände $R_X=10\,\Omega$, $R_Y=20\,\Omega$ und $R_Z=30\,\Omega$. Berechne das äquivalente Dreieck.`,fig:()=>SV.tri(true),subs:[
  {t:'num',l:'a)',lab:r`R_{XY} =`,ans:110/3,unit:'Ω',q:'ein Widerstand',traps:[{v:30,m:'Der Bruchterm fehlt: Stern → Dreieck hat immer drei Summanden.'}],hints:[r`$R_{XY}=R_X+R_Y+\frac{R_X R_Y}{R_Z}$ – unten im Bruch steht der Widerstand, der weder an X noch an Y hängt.`],sol:r`$R_{XY}=10+20+\frac{200}{30}=36{,}67\,\Omega$`},
  {t:'num',l:'b)',lab:r`R_{YZ} =`,ans:110,unit:'Ω',q:'ein Widerstand',traps:[{v:50,m:'Der Bruchterm fehlt: Stern → Dreieck hat immer drei Summanden.'}],hints:[r`$R_{YZ}=R_Y+R_Z+\frac{R_Y R_Z}{R_X}$`],sol:r`$R_{YZ}=20+30+\frac{600}{10}=110\,\Omega$`},
  {t:'num',l:'c)',lab:r`R_{XZ} =`,ans:55,unit:'Ω',q:'ein Widerstand',traps:[{v:40,m:'Der Bruchterm fehlt: Stern → Dreieck hat immer drei Summanden.'}],hints:[r`$R_{XZ}=R_X+R_Z+\frac{R_X R_Z}{R_Y}$`],sol:r`$R_{XZ}=10+30+\frac{300}{20}=55\,\Omega$`}
 ]},
 {code:'WN80 · Folie 161',text:r`Berechne den Ersatzwiderstand zwischen den Klemmen A und B. Nutze dazu die **Dreieck-Stern-Umformung**. Die Knoten X, Y, Z sind markiert.<br><span class="sub">Im Skript stehen keine Zahlen – Werte von mir ergänzt:</span> $R_1=30\,\Omega,\ R_2=60\,\Omega,\ R_3=20\,\Omega,\ R_4=40\,\Omega,\ R_5=10\,\Omega$.`,fig:()=>SV.bridge('d'),tip:r`Das Dreieck zwischen X, Y und Z bilden $R_1$, $R_2$ und $R_3$.`,subs:[
  {t:'num',l:'a) Sternwiderstand am Knoten X',lab:r`R_X =`,ans:1800/110,unit:'Ω',q:'ein Widerstand',hints:[r`An X hängen $R_1$ und $R_2$: $R_X=\frac{R_1R_2}{R_1+R_2+R_3}$.`],sol:r`$R_X=\frac{30\cdot60}{110}=16{,}36\,\Omega$`},
  {t:'num',l:'b) Sternwiderstand am Knoten Y',lab:r`R_Y =`,ans:600/110,unit:'Ω',q:'ein Widerstand',hints:[r`An Y hängen $R_1$ und $R_3$.`],sol:r`$R_Y=\frac{30\cdot20}{110}=5{,}45\,\Omega$`},
  {t:'num',l:'c) Sternwiderstand am Knoten Z',lab:r`R_Z =`,ans:1200/110,unit:'Ω',q:'ein Widerstand',hints:[r`An Z hängen $R_2$ und $R_3$.`],sol:r`$R_Z=\frac{60\cdot20}{110}=10{,}91\,\Omega$`},
  {t:'num',l:'d) Ersatzwiderstand',lab:r`R_{AB} =`,ans:30.6849,unit:'Ω',q:'ein Widerstand',traps:[{v:35,m:'Das wäre das Ergebnis, wenn $R_3$ gar nicht da wäre. $R_3$ steckt aber über die Umformung in $R_Y$ und $R_Z$ mit drin.'}],hints:[r`Nach der Umformung: $R_X$ in Reihe mit der Parallelschaltung aus $(R_Y+R_4)$ und $(R_Z+R_5)$.`,r`$R_{AB}=R_X+\frac{(R_Y+R_4)(R_Z+R_5)}{(R_Y+R_4)+(R_Z+R_5)}$`],sol:r`$R_{AB}=16{,}36+\frac{45{,}45\cdot20{,}91}{66{,}36}=16{,}36+14{,}32=30{,}68\,\Omega$`}
 ]},
 {code:'WN90 · Folie 162',text:r`Berechne den Ersatzwiderstand zwischen A und B, diesmal mit der **Stern-Dreieck-Umformung**. Die Knoten X, Y, Z sind markiert. Gleiche Werte wie in WN80: $R_1=30\,\Omega,\ R_2=60\,\Omega,\ R_3=20\,\Omega,\ R_4=40\,\Omega,\ R_5=10\,\Omega$.<br><span class="sub">Kontrolle: Am Ende muss dasselbe $R_{AB}$ herauskommen wie in WN80.</span>`,fig:()=>SV.bridge('s'),tip:r`Der Stern hat seinen Mittelpunkt oben in der Mitte; seine Arme sind $R_1$ (zu X), $R_4$ (zu Y) und $R_3$ (zu Z).`,subs:[
  {t:'num',l:'a) Dreieckswiderstand zwischen X und Y',lab:r`R_{XY} =`,ans:130,unit:'Ω',q:'ein Widerstand',hints:[r`$R_{XY}=R_1+R_4+\frac{R_1R_4}{R_3}$.`],sol:r`$R_{XY}=30+40+\frac{1200}{20}=130\,\Omega$`},
  {t:'num',l:'b) Dreieckswiderstand zwischen X und Z',lab:r`R_{XZ} =`,ans:65,unit:'Ω',q:'ein Widerstand',hints:[r`$R_{XZ}=R_1+R_3+\frac{R_1R_3}{R_4}$`],sol:r`$R_{XZ}=30+20+\frac{600}{40}=65\,\Omega$`},
  {t:'num',l:'c) Dreieckswiderstand zwischen Y und Z',lab:r`R_{YZ} =`,ans:260/3,unit:'Ω',q:'ein Widerstand',hints:[r`$R_{YZ}=R_4+R_3+\frac{R_4R_3}{R_1}$`],sol:r`$R_{YZ}=40+20+\frac{800}{30}=86{,}67\,\Omega$`},
  {t:'num',l:'d) Ersatzwiderstand',lab:r`R_{AB} =`,ans:30.6849,unit:'Ω',q:'ein Widerstand',hints:[r`Jetzt liegt $R_{XZ}\parallel R_2$ (beide zwischen X und Z) und $R_{YZ}\parallel R_5$ (beide zwischen Y und Z). Diese beiden in Reihe – und das Ganze parallel zu $R_{XY}$.`],sol:r`$(65\parallel60)+(86{,}67\parallel10)=31{,}2+8{,}97=40{,}17\,\Omega$; $\;130\parallel40{,}17=30{,}68\,\Omega$ ✓ gleich wie WN80`}
 ]},
 {code:'WN100 · Folie 163',text:r`Alle sieben Widerstände haben $R_i=1\,\Omega$. Berechne $R_{AB}$.<br><span class="sub">Die Knoten T, P und Q sind von mir zur Orientierung beschriftet.</span>`,fig:()=>SV.wn100(),subs:[
  {t:'num',l:r`a) Wandle ein geeignetes Dreieck in einen Stern um. Wie groß ist jeder Sternwiderstand?`,tip:r`$R_3$, $R_4$ und $R_6$ bilden ein Dreieck zwischen P, T und Q.`,lab:r`R_\text{Stern} =`,ans:1/3,unit:'Ω',q:'ein Widerstand',traps:[{v:3,m:'Falsche Richtung – Dreieck → Stern macht kleiner.'}],hints:[r`Symmetrisches Dreieck: $R_\text{Stern}=\frac{R_\Delta}{3}$.`],sol:r`$R_\text{Stern}=\frac{1\cdot1}{3}=\frac13\,\Omega$`},
  {t:'num',l:r`b) Widerstand von A über P bis zum Sternmittelpunkt S`,tip:r`Nach der Umformung hat P nur noch zwei Anschlüsse: $R_5$ und einen Sternarm.`,lab:r`R_{A\text{-}P\text{-}S} =`,ans:4/3,unit:'Ω',q:'ein Widerstand',hints:[r`Zwei Widerstände mit nur einem Knoten dazwischen liegen in Reihe.`],sol:r`$R_5+\frac13=\frac43\,\Omega$`},
  {t:'num',l:r`c) Ersatzwiderstand`,lab:r`R_{AB} =`,ans:8/7,unit:'Ω',q:'ein Widerstand',traps:[{v:1,m:'Nah dran, aber nicht ganz. Prüf, ob durch den Sternarm zwischen T und S überhaupt Strom fließt.'}],hints:[r`Analog ist Q–S–B: $\frac43\,\Omega$. Es bleibt eine Brücke: A–T (1 Ω), T–B (1 Ω), A–S ($\frac43$ Ω), S–B ($\frac43$ Ω) und dazwischen T–S.`,r`Die Brücke ist abgeglichen ($1:1 = \frac43:\frac43$) – durch den Querzweig T–S fließt kein Strom. Lass ihn einfach weg.`],sol:r`Abgeglichene Brücke: $R_{AB}=(1+1)\parallel(\frac43+\frac43)=2\parallel\frac83=\frac{8}{7}\approx1{,}143\,\Omega$`}
 ]}
]},
{id:'R02',kind:'reg',code:'9.1.H',title:'Unbelasteter & belasteter Spannungsteiler',fol:'164–177',opens:'2026-12-12T00:00:00+01:00',due:'2026-12-15T23:59:00+01:00',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Einstieg.',subs:[
  {t:'mc',l:'a) Die Spannungsteilerregel (Folie 170) lautet:',o:[r`$\frac{U_k}{U}=\frac{R_k}{R_\text{ges}}$`,r`$\frac{U_k}{U}=\frac{R_\text{ges}}{R_k}$`,r`$\frac{I_k}{I}=\frac{R_k}{R_\text{ges}}$`,r`$U_k=U\cdot R_k\cdot R_\text{ges}$`],ans:0,hints:['Die Teilspannung verhält sich zur Gesamtspannung wie …'],sol:'Teilspannung : Gesamtspannung = Teilwiderstand : Gesamtwiderstand.'},
  {t:'num',l:r`b) Zwei gleiche Widerstände in Reihe an $10\,\text{V}$. Spannung an einem davon?`,lab:r`U_2 =`,ans:5,unit:'V',q:'eine Spannung',sol:r`$U_2=10\,\text{V}\cdot\frac{R}{2R}=5\,\text{V}$`},
  {t:'num',l:r`c) $R_1=1\,\text{k}\Omega$, $R_2=3\,\text{k}\Omega$ in Reihe an $12\,\text{V}$. Spannung an $R_2$?`,lab:r`U_2 =`,ans:9,unit:'V',q:'eine Spannung',traps:[{v:3,m:r`Das ist die Spannung an $R_1$. Gefragt ist $R_2$.`},{v:4,m:r`Teil durch **Gesamt**widerstand, nicht durch den anderen Teilwiderstand: $\frac{R_2}{R_1+R_2}$.`}],sol:r`$U_2=12\,\text{V}\cdot\frac{3}{4}=9\,\text{V}$`},
  {t:'mc',l:r`d) Belasteter Spannungsteiler: Der Lastwiderstand $R_L$ wird kleiner. Was passiert mit $U_2$?`,o:[r`$U_2$ steigt`,r`$U_2$ sinkt`,r`$U_2$ bleibt gleich`,r`$U_2$ wird null`],ans:1,hints:[r`$R_L$ liegt parallel zu $R_2$. Was passiert mit $R_{2L}$, wenn $R_L$ kleiner wird?`],sol:r`$R_{2L}=R_2\parallel R_L$ wird kleiner, also auch sein Anteil an der Spannung: $U_2$ sinkt.`}
 ]},
 {code:'ST10 · Folie 171',text:r`Eine Glühlampe mit dem Aufdruck $6\,\text{V}/0{,}3\,\text{A}$ soll über einen Vorwiderstand $R_V$ an $U=24\,\text{V}$ betrieben werden.<br><span class="sub">Teil a) „Schaltbild zeichnen“ machst du auf dem iPad – hier geht’s ums Rechnen.</span>`,subs:[
  {t:'num',l:r`a) Spannung am Vorwiderstand`,lab:r`U_{R_V} =`,ans:18,unit:'V',q:'eine Spannung',hints:[r`Masche: $U=U_\text{Lampe}+U_{R_V}$`],sol:r`$24-6=18\,\text{V}$`},
  {t:'num',l:r`b) Wie groß muss $R_V$ sein?`,lab:r`R_V =`,ans:60,unit:'Ω',q:'ein Widerstand',traps:[{v:80,m:r`$\frac{24\,\text{V}}{0{,}3\,\text{A}}$ wäre der Gesamtwiderstand. Am Vorwiderstand liegt aber nur ein Teil der Spannung.`},{v:20,m:'Das ist der Widerstand der Lampe.'}],hints:[r`$R_V=\frac{U_{R_V}}{I}$ – durch beide fließt derselbe Strom.`],sol:r`$R_V=\frac{18\,\text{V}}{0{,}3\,\text{A}}=60\,\Omega$`},
  {t:'num',l:'c) Leistung in der Lampe',lab:r`P_L =`,ans:1.8,unit:'W',q:'eine Leistung',sol:r`$6\cdot0{,}3=1{,}8\,\text{W}$`},
  {t:'num',l:r`d) Leistung im Vorwiderstand`,lab:r`P_{R_V} =`,ans:5.4,unit:'W',q:'eine Leistung',sol:r`$18\cdot0{,}3=5{,}4\,\text{W}$ – dreimal so viel wie die Lampe!`}
 ]},
 {code:'ST20 · Folie 172',text:r`Drei Widerstände $R_1=20\,\Omega$, $R_2=10\,\Omega$ und $R_3=40\,\Omega$ sind in Reihe geschaltet. Die Spannung von Klemme B nach C beträgt $U_{BC}=12\,\text{V}$.`,fig:()=>SV.st20(),subs:[
  {t:'num',l:'a) Strom durch die Reihenschaltung',lab:'I =',ans:1.2,unit:'A',q:'ein Strom',hints:[r`Zwischen B und C liegt nur $R_2$.`],sol:r`$I=\frac{12\,\text{V}}{10\,\Omega}=1{,}2\,\text{A}$`},
  {t:'num',l:'b) Klemmenspannung',lab:r`U_{AD} =`,ans:84,unit:'V',q:'eine Spannung',traps:[{v:36,m:r`Zwischen A und D liegen alle drei Widerstände.`}],hints:[r`Spannungsteilerregel: $\frac{U_{AD}}{U_{BC}}=\frac{R_1+R_2+R_3}{R_2}$`],sol:r`$U_{AD}=12\,\text{V}\cdot\frac{70}{10}=84\,\text{V}$`}
 ]},
 {code:'ST30 · Folie 173',text:r`Ein unbelasteter Spannungsteiler aus Widerstandsdraht hat eine bewickelte Länge von $l=180\,\text{mm}$ und liegt an $220\,\text{V}$. Wie weit vom $0\,\text{V}$-Ende muss der Abgriff sitzen für …`,subs:[
  {t:'num',l:r`a) $110\,\text{V}$`,lab:r`l_1 =`,ans:90,unit:'mm',q:'eine Länge',sol:r`$180\,\text{mm}\cdot\frac{110}{220}=90\,\text{mm}$`},
  {t:'num',l:r`b) $90\,\text{V}$`,lab:r`l_2 =`,ans:180*90/220,unit:'mm',q:'eine Länge',traps:[{v:106.36,m:r`Das ist der Abstand vom anderen Ende (220-V-Seite).`}],hints:[r`Der Widerstand ist proportional zur Drahtlänge, also $\frac{l_2}{l}=\frac{U_2}{U}$.`],sol:r`$180\,\text{mm}\cdot\frac{90}{220}=73{,}6\,\text{mm}$`}
 ]},
 {code:'ST40 · Folie 174',text:r`Ein Messinstrument hat bei Endausschlag $U=100\,\text{mV}$ und $I=50\,\mu\text{A}$. Es soll durch Vorwiderstände auf die Messbereiche $1\,\text{V}$ (A–C), $5\,\text{V}$ (A–D) und $20\,\text{V}$ (A–E) erweitert werden.`,fig:()=>SV.st40(),subs:[
  {t:'num',l:'a) Innenwiderstand des Messinstruments',lab:r`R_i =`,ans:2,unit:'kΩ',q:'ein Widerstand',sol:r`$R_i=\frac{0{,}1\,\text{V}}{50\,\mu\text{A}}=2\,\text{k}\Omega$`},
  {t:'num',l:r`b) $R_1$ für den 1-V-Bereich`,lab:r`R_1 =`,ans:18,unit:'kΩ',q:'ein Widerstand',traps:[{v:20,m:r`Das wäre der Gesamtwiderstand für 1 V. $R_1$ muss nur das übernehmen, was nicht schon am Messwerk abfällt.`}],hints:[r`Bei Endausschlag fließen $50\,\mu\text{A}$. An $R_1$ liegen $1\,\text{V}-0{,}1\,\text{V}$.`],sol:r`$R_1=\frac{0{,}9\,\text{V}}{50\,\mu\text{A}}=18\,\text{k}\Omega$`},
  {t:'num',l:r`c) $R_2$ für den 5-V-Bereich`,lab:r`R_2 =`,ans:80,unit:'kΩ',q:'ein Widerstand',traps:[{v:98,m:r`$R_2$ liegt **zusätzlich** hinter $R_1$ – er muss nur die Spannung zwischen 1 V und 5 V übernehmen.`},{v:100,m:r`Das ist der Gesamtwiderstand für 5 V. Zieh ab, was schon da ist.`}],sol:r`$R_2=\frac{5\,\text{V}-1\,\text{V}}{50\,\mu\text{A}}=80\,\text{k}\Omega$`},
  {t:'num',l:r`d) $R_3$ für den 20-V-Bereich`,lab:r`R_3 =`,ans:300,unit:'kΩ',q:'ein Widerstand',traps:[{v:400,m:'Das ist der Gesamtwiderstand für 20 V. Zieh ab, was schon da ist.'}],sol:r`$R_3=\frac{20\,\text{V}-5\,\text{V}}{50\,\mu\text{A}}=300\,\text{k}\Omega$`}
 ]},
 {code:'ST50 · Folie 177',text:r`Eine Spannungsteilerschaltung an $U=60\,\text{V}$ soll so ausgelegt werden, dass im unbelasteten Zustand (Bild a) $U_2=10\,\text{V}$ ist und im Kurzschlussfall (Bild b) der Strom $I_K=1{,}0\,\text{A}$ fließt.`,fig:()=>SV.st50(),subs:[
  {t:'num',l:r`a) $R_1$`,lab:r`R_1 =`,ans:60,unit:'Ω',q:'ein Widerstand',traps:[{v:50,m:r`Beim Kurzschluss (Bild b) ist $R_2$ überbrückt – es bleibt nur $R_1$.`}],hints:['Fang mit Bild b) an: Welcher Widerstand begrenzt den Kurzschlussstrom noch?'],sol:r`Im Kurzschluss ist $R_2$ überbrückt: $R_1=\frac{60\,\text{V}}{1\,\text{A}}=60\,\Omega$`},
  {t:'num',l:r`b) $R_2$`,lab:r`R_2 =`,ans:12,unit:'Ω',q:'ein Widerstand',traps:[{v:10,m:r`Spannungsteiler: $\frac{U_2}{U}=\frac{R_2}{R_1+R_2}$ – im Nenner steht der Gesamtwiderstand.`}],hints:[r`$\frac{10}{60}=\frac{R_2}{60\,\Omega+R_2}$ nach $R_2$ auflösen.`],sol:r`$\frac{1}{6}=\frac{R_2}{60+R_2}\Rightarrow 5R_2=60\Rightarrow R_2=12\,\Omega$`},
  {t:'num',l:r`c) Zusatz (belasteter Teiler, Folie 176): Jetzt wird ein Lastwiderstand $R_L=12\,\Omega$ an den Ausgang angeschlossen. Wie groß ist $U_2$ jetzt?`,lab:r`U_2 =`,ans:60*6/66,unit:'V',q:'eine Spannung',traps:[{v:10,m:r`Das ist der unbelastete Wert. Mit $R_L$ parallel zu $R_2$ sinkt die Spannung.`},{v:17.143,m:r`$R_L$ liegt **parallel** zu $R_2$, nicht in Reihe.`}],hints:[r`$R_{2L}=R_2\parallel R_L$, dann $U_2=U\cdot\frac{R_{2L}}{R_1+R_{2L}}$.`],sol:r`$R_{2L}=12\parallel12=6\,\Omega$; $U_2=60\cdot\frac{6}{66}=5{,}45\,\text{V}$`}
 ]}
]},
{id:'R03',kind:'reg',code:'9.2.H',title:'Stromteiler & wissenschaftliche Diagramme',fol:'178–192',opens:'2026-12-14T00:00:00+01:00',due:'2026-12-17T23:59:00+01:00',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Einstieg.',subs:[
  {t:'mc',l:r`a) Zwei Widerstände $R_1$, $R_2$ parallel, Gesamtstrom $I$. Für den Teilstrom durch $R_1$ gilt:`,o:[r`$\frac{I_1}{I}=\frac{R_1}{R_1+R_2}$`,r`$\frac{I_1}{I}=\frac{R_2}{R_1+R_2}$`,r`$\frac{I_1}{I}=\frac{R_1}{R_2}$`,r`$I_1=I$`],ans:1,hints:['Durch den kleineren Widerstand fließt der größere Strom – welche Formel passt dazu?'],sol:r`$\frac{I_1}{I}=\frac{R_2}{R_1+R_2}$ – im Zähler steht der **andere** Widerstand (Folie 179).`},
  {t:'num',l:r`b) $6\,\text{A}$ teilen sich auf $2\,\Omega\parallel4\,\Omega$ auf. Strom durch den $2\,\Omega$-Widerstand?`,lab:r`I_{2\Omega} =`,ans:4,unit:'A',q:'ein Strom',traps:[{v:2,m:'Andersherum: Durch den kleineren Widerstand fließt der größere Strom.'}],sol:r`$I=6\,\text{A}\cdot\frac{4}{2+4}=4\,\text{A}$`},
  {t:'mc',l:'c) Beim Stromteiler gilt für die Spannungen an den parallelen Widerständen:',o:['Sie teilen sich im Verhältnis der Widerstände auf','Sie sind alle gleich der Gesamtspannung','Sie addieren sich zur Gesamtspannung','Am größeren Widerstand ist sie größer'],ans:1,sol:'Parallel geschaltet → gleiche Spannung an allen Zweigen (Folie 179).'},
  {t:'mc',l:'d) „Normierte Darstellung“ im Diagramm bedeutet (Folie 188):',o:['Alle Werte werden in SI-Basiseinheiten umgerechnet','Alle Werte werden durch einen Referenzwert, z. B. ihren Maximalwert, geteilt','Die Achsen werden logarithmisch skaliert','Ausreißer werden entfernt'],ans:1,sol:r`$f(x)=\frac{x}{x_\text{max}}$ – man trägt Verhältniswerte auf; Absolutwerte sind nicht mehr direkt ablesbar.`}
 ]},
 {code:'Stromteilerregel · Folie 179–181',text:r`Ein Strom $I=10\,\text{A}$ teilt sich auf zwei parallele Widerstände $R_1=30\,\Omega$ und $R_2=20\,\Omega$ auf.`,subs:[
  {t:'num',l:r`a) Strom durch $R_1$`,lab:r`I_1 =`,ans:4,unit:'A',q:'ein Strom',traps:[{v:6,m:'Das ist der Strom durch $R_2$. Durch den größeren Widerstand fließt weniger.'}],sol:r`$I_1=10\,\text{A}\cdot\frac{20}{50}=4\,\text{A}$`},
  {t:'num',l:r`b) Strom durch $R_2$`,lab:r`I_2 =`,ans:6,unit:'A',q:'ein Strom',sol:r`$I_2=10\,\text{A}\cdot\frac{30}{50}=6\,\text{A}$; Probe: $\frac{I_1}{I_2}=\frac{R_2}{R_1}=\frac23$ ✓`}
 ]},
 {code:'ST60 · Folie 182',text:r`Das Netzwerk enthält $R_1=20\,\Omega$, $R_2=10\,\Omega$, $R_3=20\,\Omega$, $R_4=60\,\Omega$ und die Spannungsquelle $U_q=15\,\text{V}$. Bestimme die Spannung $U_{R3}$ mithilfe der Stromteilerregel.`,fig:()=>SV.st60(),subs:[
  {t:'num',l:'a) Gesamtstrom aus der Quelle',lab:'I =',ans:0.375,unit:'A',q:'ein Strom',traps:[{v:0.13636,m:r`Nicht alle Widerstände liegen in Reihe: $R_4$ ist parallel zum Zweig aus $R_2$ und $R_3$.`}],hints:[r`Gesamtwiderstand: $R_1$ in Reihe mit $R_4\parallel(R_2+R_3)$.`],sol:r`$R_\text{ges}=20+(60\parallel30)=20+20=40\,\Omega$; $I=\frac{15}{40}=0{,}375\,\text{A}$`},
  {t:'num',l:r`b) Strom durch den Zweig $R_2$–$R_3$`,lab:r`I_{23} =`,ans:0.25,unit:'A',q:'ein Strom',traps:[{v:0.125,m:r`Das ist der Strom durch $R_4$. Gesucht ist der andere Zweig.`}],sol:r`$I_{23}=0{,}375\,\text{A}\cdot\frac{60}{60+30}=0{,}25\,\text{A}$`},
  {t:'num',l:r`c) Spannung an $R_3$`,lab:r`U_{R3} =`,ans:5,unit:'V',q:'eine Spannung',sol:r`$U_{R3}=0{,}25\,\text{A}\cdot20\,\Omega=5\,\text{V}$`}
 ]},
 {code:'Normierte Darstellung · Folie 189',text:r`Leistungsaufnahme dreier Verbraucher (Ausschnitt Tabelle 1, Folie 189):<br>Verbr. 2: $1351,\ 2960,\ 3078,\ 1118,\ 967\,\text{W}$ (bei $t=0\ldots4\,\text{h}$)<br>Verbr. 3: $12876,\ 96171,\ 88932,\ 46437,\ 77150\,\text{W}$<br>Normiert wird auf den jeweiligen Maximalwert.`,subs:[
  {t:'cnt',l:r`a) Normierter Wert von Verbraucher 3 bei $t=3\,\text{h}$`,lab:'',ans:46437/96171,tol:0.02,sol:r`$\frac{46437}{96171}=0{,}48$`},
  {t:'cnt',l:r`b) Normierter Wert von Verbraucher 2 bei $t=4\,\text{h}$`,lab:'',ans:967/3078,tol:0.02,traps:[{v:967/2960,m:r`Der Maximalwert von Verbraucher 2 ist $3078\,\text{W}$ (bei $t=2\,\text{h}$).`}],sol:r`$\frac{967}{3078}=0{,}31$`},
  {t:'mc',l:'c) Wann ist eine logarithmisch skalierte Achse sinnvoll (Folie 191)?',o:['Wenn die Werte über mehrere Zehnerpotenzen reichen','Wenn es negative Werte gibt','Wenn es nur wenige Messpunkte gibt','Immer bei Zeitachsen'],ans:0,sol:'Bei Werten über mehrere Größenordnungen (z. B. Frequenzen 10 Hz … 100 kHz).'}
 ]}
]},
{id:'R04',kind:'reg',code:'11.1.H',title:'Ideale & reale Quellen',fol:'193–212',opens:'2026-12-16T00:00:00+01:00',due:'2026-12-20T23:59:00+01:00',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Einstieg.',subs:[
  {t:'mc',l:'a) Eine ideale Spannungsquelle liefert …',o:['immer denselben Strom, egal welche Last','immer dieselbe Klemmenspannung, egal welche Last','nur im Leerlauf Spannung','eine Spannung, die mit der Last steigt'],ans:1,sol:'Ideale Spannungsquelle: $U_q$ konstant, der Strom richtet sich nach der Last (Folie 198).'},
  {t:'num',l:r`b) Eine reale Spannungsquelle mit $U_q=9\,\text{V}$ ist unbelastet (Leerlauf). Klemmenspannung?`,lab:r`U_{OC} =`,ans:9,unit:'V',q:'eine Spannung',sol:r`Leerlauf: kein Strom, kein Spannungsabfall an $R_i$ → $U=U_q=9\,\text{V}$`},
  {t:'mc',l:r`c) Kurzschluss einer realen Spannungsquelle ($R_L=0$): Es fließt …`,o:[r`$I_{SC}=\frac{U_q}{R_i}$`,r`$I_{SC}=0$`,r`$I_{SC}=U_q\cdot R_i$`,r`unendlich viel Strom`],ans:0,hints:[r`Was begrenzt den Strom noch, wenn $R_L=0$ ist?`],sol:r`Nur noch $R_i$ begrenzt: $I_{SC}=\frac{U_q}{R_i}$`},
  {t:'mc',l:'d) Beim Umwandeln einer realen Spannungsquelle in eine äquivalente Stromquelle ist der Innenwiderstand …',o:['danach null','danach unendlich','unverändert, nur parallel statt in Reihe','halb so groß'],ans:2,sol:r`$R_i$ bleibt gleich (Folie 210) – bei der Stromquelle liegt er parallel.`}
 ]},
 {code:'SQ10 · Folie 197',text:r`An einer idealen Stromquelle mit $I_q=2{,}5\,\text{A}$ werden nacheinander $R_1=1\,\Omega$, $R_2=2\,\Omega$ und $R_3=\infty$ angeschlossen.<br><span class="sub">b) und c) (Kennlinien zeichnen) machst du auf dem iPad.</span>`,subs:[
  {t:'num',l:r`a) Quellenspannung bei $R_1$`,lab:r`U_{q1} =`,ans:2.5,unit:'V',q:'eine Spannung',sol:r`$U=R\cdot I_q=2{,}5\,\text{V}$`},
  {t:'num',l:r`b) Quellenspannung bei $R_2$`,lab:r`U_{q2} =`,ans:5,unit:'V',q:'eine Spannung',sol:r`$U=2\cdot2{,}5=5\,\text{V}$`},
  {t:'mc',l:r`c) Was passiert bei $R_3=\infty$ (offene Klemmen)?`,o:['Die Spannung wird null','Die Spannung wird theoretisch unendlich – eine ideale Stromquelle darf man nicht im Leerlauf betreiben','Der Strom wird null und die Spannung bleibt 5 V','Nichts, die Spannung bleibt 2,5 V'],ans:1,sol:r`$U=R\cdot I_q\to\infty$. Leerlauf ist für eine ideale Stromquelle der „verbotene“ Fall (wie Kurzschluss für die ideale Spannungsquelle).`}
 ]},
 {code:'SQ20 · Folie 199',text:r`An einer idealen Spannungsquelle mit $U_q=20\,\text{V}$ werden nacheinander $R_1=20\,\Omega$, $R_2=40\,\Omega$ und $R_3=0\,\Omega$ angeschlossen.`,subs:[
  {t:'num',l:r`a) Strom bei $R_1$`,lab:r`I_1 =`,ans:1,unit:'A',q:'ein Strom',sol:r`$I=\frac{20}{20}=1\,\text{A}$`},
  {t:'num',l:r`b) Strom bei $R_2$`,lab:r`I_2 =`,ans:0.5,unit:'A',q:'ein Strom',sol:r`$I=\frac{20}{40}=0{,}5\,\text{A}$`},
  {t:'mc',l:r`c) Was passiert bei $R_3=0$?`,o:['Der Strom wird null','Der Strom wird theoretisch unendlich – Kurzschluss einer idealen Spannungsquelle ist nicht zulässig','Der Strom bleibt 1 A','Die Spannung steigt'],ans:1,sol:r`$I=\frac{U_q}{0}\to\infty$ – Kurzschluss ist bei der idealen Spannungsquelle der „verbotene“ Fall.`}
 ]},
 {code:'SQ30 · Folie 211',text:r`Eine reale Spannungsquelle hat eine Leerlaufspannung von $20\,\text{V}$ und einen Innenwiderstand von $5\,\Omega$. Angeschlossen wird $R_L=15\,\Omega$.<br><span class="sub">a) (Zeichnen) machst du auf dem iPad.</span>`,subs:[
  {t:'num',l:'a) Quellenstrom der äquivalenten Stromquelle',lab:r`I_q =`,ans:4,unit:'A',q:'ein Strom',hints:[r`Der Quellenstrom entspricht dem Kurzschlussstrom der Spannungsquelle.`],sol:r`$I_q=\frac{U_q}{R_i}=\frac{20}{5}=4\,\text{A}$, $R_i=5\,\Omega$ parallel`},
  {t:'num',l:r`b) Laststrom mit $R_L=15\,\Omega$`,lab:r`I_L =`,ans:1,unit:'A',q:'ein Strom',traps:[{v:1.3333,m:r`Der Innenwiderstand liegt mit im Stromkreis.`}],sol:r`$I_L=\frac{20}{5+15}=1\,\text{A}$`},
  {t:'num',l:'c) Spannung an der Last',lab:r`U_L =`,ans:15,unit:'V',q:'eine Spannung',sol:r`$U_L=15\,\Omega\cdot1\,\text{A}=15\,\text{V}$`},
  {t:'mc',l:'d) Wie ändern sich Strom und Spannung an der Last durch die Umformung in eine Stromquelle?',o:['Gar nicht – beide Ersatzschaltungen verhalten sich nach außen gleich','Der Strom verdoppelt sich','Die Spannung halbiert sich','Der Strom wird 4 A'],ans:0,hints:[r`Rechne es mit der Stromquelle nach: $4\,\text{A}$ teilen sich auf $5\,\Omega\parallel15\,\Omega$ auf.`],sol:r`Stromteiler: $I_L=4\cdot\frac{5}{20}=1\,\text{A}$, $U_L=15\,\text{V}$ – identisch. Äquivalent heißt: nach außen gleich.`}
 ]},
 {code:'SQ40 · Folie 212',text:r`Eine reale Quelle erzeugt im Leerlauf $12\,\text{V}$, im Kurzschluss fließen $6\,\text{A}$.<br><span class="sub">Die Kennlinie U = f(I) zeichnest du auf dem iPad – hier rechnest du die Werte dazu.</span>`,subs:[
  {t:'num',l:'a) Innenwiderstand',lab:r`R_i =`,ans:2,unit:'Ω',q:'ein Widerstand',sol:r`$R_i=\frac{U_{OC}}{I_{SC}}=\frac{12}{6}=2\,\Omega$`},
  {t:'num',l:'b) Maximale Leistung, die die Quelle an eine Last abgeben kann',lab:r`P_\text{max} =`,ans:18,unit:'W',q:'eine Leistung',traps:[{v:72,m:r`$U_{OC}\cdot I_{SC}$ kommt nie gleichzeitig vor – im Leerlauf fließt kein Strom, im Kurzschluss liegt keine Spannung an.`},{v:36,m:r`Am besten liegt der Punkt in der Mitte der Kennlinie: $\frac{I_{SC}}{2}$ und $\frac{U_{OC}}{2}$.`}],hints:[r`Auf der Kennlinie gilt $P=U\cdot I$. Prüf ein paar Punkte, z. B. $I=1,2,3,4,5\,\text{A}$.`],sol:r`Maximum in der Kennlinienmitte: $U=6\,\text{V}$, $I=3\,\text{A}$ → $P_\text{max}=18\,\text{W}$ (dann gilt $R_L=R_i$)`},
  {t:'num',l:r`c) Arbeitspunkt mit $R_L=4\,\Omega$: Strom`,lab:r`I_{AP} =`,ans:2,unit:'A',q:'ein Strom',traps:[{v:3,m:'Der Innenwiderstand liegt mit im Stromkreis.'}],sol:r`$I=\frac{12}{2+4}=2\,\text{A}$`},
  {t:'num',l:r`d) Arbeitspunkt mit $R_L=4\,\Omega$: Klemmenspannung`,lab:r`U_{AP} =`,ans:8,unit:'V',q:'eine Spannung',sol:r`$U=4\,\Omega\cdot2\,\text{A}=8\,\text{V}$ (oder $12-2\cdot2$)`}
 ]}
]},

/* ======================= NACHHOLEN ======================= */
{id:'N01',kind:'back',code:'3.2.H',title:'Einheiten, Vorsätze & Potenzen',fol:'28–44',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Warmwerden.',subs:[
  {t:'mc',l:r`a) Welcher Vorsatz steht für $10^{-9}$?`,o:['µ (Mikro)','n (Nano)','p (Piko)','m (Milli)'],ans:1,hints:['Milli 10⁻³, Mikro 10⁻⁶, … und dann?'],sol:r`n (Nano) $=10^{-9}$`},
  {t:'num',l:r`b) $0{,}25\,\text{A}$ in Milliampere:`,lab:'',ans:250,fix:'mA',unit:'mA',sol:r`$0{,}25\cdot1000=250\,\text{mA}$`},
  {t:'num',l:r`c) $1\,\text{m}^2$ in Quadratzentimeter:`,lab:'',ans:1e4,fix:'cm²',unit:'cm²',traps:[{v:100,m:r`Bei Flächen zählt der Vorsatz doppelt: $1\,\text{m}^2=(100\,\text{cm})^2$.`}],sol:r`$1\,\text{m}^2=100\cdot100\,\text{cm}^2=10^4\,\text{cm}^2$`},
  {t:'num',l:r`d) $1\,\text{kWh}$ in Joule:`,lab:'',ans:3.6e6,fix:'J',unit:'J',hints:[r`$1\,\text{W}=1\,\text{J/s}$ und $1\,\text{h}=3600\,\text{s}$.`],sol:r`$1000\,\text{W}\cdot3600\,\text{s}=3{,}6\cdot10^6\,\text{J}$`}
 ]},
 {code:'GP15 · Folie 42',text:r`Eine Plantage ist $1\,\text{km}^2$ groß. Pro $\text{m}^2$ soll ein Setzling gepflanzt werden.`,subs:[
  {t:'num',l:r`a) Wie viele Quadratmeter sind $1\,\text{km}^2$?`,lab:'A =',ans:1e6,fix:'m²',unit:'m²',traps:[{v:1000,m:r`$\text{km}^2$ heißt $(\text{km})^2$ – der Faktor 1000 kommt zweimal vor.`}],sol:r`$(10^3\,\text{m})^2=10^6\,\text{m}^2$`},
  {t:'cnt',l:'b) Wie viele Setzlinge braucht man?',lab:'N =',ans:1e6,sol:r`$10^6$ Setzlinge (eine Million)`}
 ]},
 {code:'GP16 · Folie 43',text:r`Eine Rolle Tapete ($30\,\text{m}$ lang, $50\,\text{cm}$ breit) wird mit einer $300\,\mu\text{m}$ dicken Schicht Kleister eingestrichen.`,subs:[
  {t:'num',l:'a) Fläche der Tapete',lab:'A =',ans:15,unit:'m²',q:'eine Fläche',sol:r`$30\,\text{m}\cdot0{,}5\,\text{m}=15\,\text{m}^2$`},
  {t:'num',l:'b) Benötigte Kleistermenge (Volumen)',lab:'V =',ans:4.5,unit:'L',q:'ein Volumen',hints:[r`Volumen = Fläche · Schichtdicke. Rechne $300\,\mu\text{m}$ zuerst in Meter um.`,r`$1\,\text{m}^3=1000\,\text{L}$`],sol:r`$15\,\text{m}^2\cdot3\cdot10^{-4}\,\text{m}=4{,}5\cdot10^{-3}\,\text{m}^3=4{,}5\,\text{L}$`}
 ]},
 {code:'GP17 · Folie 43',text:r`Die Periodendauer ist der Kehrwert der Frequenz: $T=\frac1f$. Rechne um und gib das Ergebnis mit sinnvollem Vorsatz an.<br><span class=\"sub\">Gleichwertige Schreibweisen zählen als richtig – du bekommst dann aber einen Hinweis auf die Klausur-Form.</span>`,subs:[
  {t:'num',l:r`a) $f=1\,\text{GHz}$`,pref:1,lab:'T =',ans:1,unit:'ns',q:'eine Zeit',sol:r`$T=\frac{1}{10^9\,\text{Hz}}=10^{-9}\,\text{s}=1\,\text{ns}$`},
  {t:'num',l:r`b) $f=180\,\text{kHz}$`,pref:1,lab:'T =',ans:1/0.18,unit:'µs',q:'eine Zeit',sol:r`$T=\frac{1}{180\cdot10^3\,\text{Hz}}=5{,}56\,\mu\text{s}$`},
  {t:'num',l:r`c) $T=60\,\text{ms}$`,pref:1,lab:'f =',ans:1/0.06,unit:'Hz',q:'eine Frequenz',sol:r`$f=\frac{1}{0{,}06\,\text{s}}=16{,}7\,\text{Hz}$`}
 ]},
 {code:'GP18 · Folie 43',text:r`Die Leistung in einem Widerstand ist $P=I^2\cdot R$ $\;[\text{W}=\text{A}^2\cdot\text{V/A}]$. Wie groß ist die Leistung bei …`,subs:[
  {t:'num',l:r`a) $I=1000\,\text{mA}$, $R=1\,\text{V/A}$`,lab:'P =',ans:1,unit:'W',q:'eine Leistung',sol:r`$(1\,\text{A})^2\cdot1\,\Omega=1\,\text{W}$`},
  {t:'num',l:r`b) $I=1\,\text{mA}$, $R=1\,\text{kV/A}$`,pref:1,lab:'P =',ans:1,unit:'mW',q:'eine Leistung',hints:[r`$(10^{-3})^2=10^{-6}$ – der Vorsatz wird mitquadriert.`],sol:r`$(10^{-3}\,\text{A})^2\cdot10^3\,\Omega=10^{-3}\,\text{W}=1\,\text{mW}$`},
  {t:'num',l:r`c) $I=1\,\text{kA}$, $R=1\,\text{mV/A}$`,pref:1,lab:'P =',ans:1,unit:'kW',q:'eine Leistung',sol:r`$(10^3\,\text{A})^2\cdot10^{-3}\,\Omega=10^3\,\text{W}=1\,\text{kW}$`}
 ]},
 {code:'GP19 · Folie 44',text:r`Ein Handy enthält 50 Kontakte von je $2\,\text{mm}\times5\,\text{mm}$, jeweils $2{,}5\,\mu\text{m}$ dick vergoldet. Dichte von Gold: $19{,}3\,\text{g/cm}^3$. Ein Handy wiegt $100\,\text{g}$.`,subs:[
  {t:'num',l:'a) Goldvolumen eines Kontakts',lab:'V =',ans:0.025,unit:'mm³',q:'ein Volumen',hints:[r`Alles in mm: $2{,}5\,\mu\text{m}=0{,}0025\,\text{mm}$.`],sol:r`$2\cdot5\cdot0{,}0025\,\text{mm}^3=0{,}025\,\text{mm}^3$`},
  {t:'num',l:'b) Goldmasse pro Handy',lab:'m =',ans:24.125,unit:'mg',q:'eine Masse',hints:[r`50 Kontakte; $1\,\text{cm}^3=1000\,\text{mm}^3$; $m=\rho\cdot V$.`],sol:r`$V=1{,}25\,\text{mm}^3=1{,}25\cdot10^{-3}\,\text{cm}^3$; $m=19{,}3\cdot1{,}25\cdot10^{-3}\,\text{g}=24{,}1\,\text{mg}$`},
  {t:'num',l:r`c) Gold in $1\,\text{t}$ Handyschrott`,lab:'m =',ans:241.25,unit:'g',q:'eine Masse',hints:[r`Wie viele Handys à $100\,\text{g}$ sind eine Tonne?`],sol:r`$1000\,\text{kg}/0{,}1\,\text{kg}=10^4$ Handys $\cdot\,24{,}1\,\text{mg}=241\,\text{g}$`}
 ]}
]},
{id:'N02',kind:'back',code:'4.1.H',title:'Ladung, Strom & Leistung',fol:'45–64',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Warmwerden.',subs:[
  {t:'mc',l:'a) Die technische Stromrichtung verläuft …',o:['vom Pluspol durch den Verbraucher zum Minuspol','vom Minuspol zum Pluspol, wie die Elektronen','je nach Leitermaterial unterschiedlich','immer von links nach rechts im Schaltplan'],ans:0,hints:['Die Elektronen fließen von − nach +. Die technische Richtung wurde vorher festgelegt – andersherum.'],sol:'Technische Stromrichtung: von + nach − (entgegen der Elektronenbewegung).'},
  {t:'mc',l:r`b) $1\,\text{C}$ (Coulomb) entspricht …`,o:[r`$1\,\text{V}\cdot\text{A}$`,r`$1\,\text{J/s}$`,r`$1\,\text{A}\cdot\text{s}$`,r`$1\,\text{A/s}$`],ans:2,hints:[r`$Q=I\cdot t$`],sol:r`$1\,\text{C}=1\,\text{A}\cdot\text{s}$`},
  {t:'num',l:r`c) Ein Gerät an $230\,\text{V}$ nimmt $2\,\text{A}$ auf. Leistung?`,lab:'P =',ans:460,unit:'W',q:'eine Leistung',sol:r`$P=U\cdot I=460\,\text{W}$`},
  {t:'num',l:r`d) $1\,\text{Ah}$ in Coulomb:`,lab:'',ans:3600,fix:'C',unit:'C',sol:r`$1\,\text{A}\cdot3600\,\text{s}=3600\,\text{C}$`}
 ]},
 {code:'ES10 + ES11 · Folie 61',text:r`Elementarladung $e=1{,}6\cdot10^{-19}\,\text{C}$.<br>**ES10:** Durch einen Leiter fließt für $300\,\mu\text{s}$ ein Strom von $25\,\text{mA}$.<br>**ES11:** In einer Galvanikanlage fließen $2{,}5\,\text{A}$; es schlagen sich zweiwertige Nickelionen ($\text{Ni}^{2+}$) nieder.`,subs:[
  {t:'num',l:'a) ES10: transportierte Ladung',lab:'Q =',ans:7.5,unit:'µC',q:'eine Ladung',hints:[r`$Q=I\cdot t$ – beide Vorsätze mitnehmen.`],sol:r`$Q=25\cdot10^{-3}\,\text{A}\cdot300\cdot10^{-6}\,\text{s}=7{,}5\,\mu\text{C}$`},
  {t:'cnt',l:'b) ES10: Anzahl der Elektronen',lab:'N =',ans:4.6875e13,hints:[r`$N=\frac{Q}{e}$`],sol:r`$N=\frac{7{,}5\cdot10^{-6}}{1{,}6\cdot10^{-19}}=4{,}69\cdot10^{13}$`},
  {t:'cnt',l:'c) ES11: Nickelionen pro Minute',lab:'N =',ans:4.6875e20,traps:[{v:9.375e20,m:'Nickel ist zweiwertig: Jedes Ion trägt zwei Elementarladungen.'}],hints:[r`Ladung in einer Minute: $Q=I\cdot t$. Dann durch die Ladung eines Ions teilen.`],sol:r`$Q=2{,}5\cdot60=150\,\text{C}$; $N=\frac{150}{2\cdot1{,}6\cdot10^{-19}}=4{,}69\cdot10^{20}$`}
 ]},
 {code:'ES12 · Folie 61',text:r`In einem Elektrolysebad sollen pro Tag ($24\,\text{h}$) $1\,\text{t}$ Kupfer abgeschieden werden. Gegeben: $u=1{,}66\cdot10^{-27}\,\text{kg}$, $A_\text{Cu}=63{,}55$, Wertigkeit $w=2$, $e=1{,}6\cdot10^{-19}\,\text{C}$.`,subs:[
  {t:'num',l:'a) Masse eines Kupferatoms',lab:r`m_\text{Cu} =`,ans:1.05493e-25,unit:'kg',q:'eine Masse',hints:[r`$m_\text{Cu}=A_\text{Cu}\cdot u$`],sol:r`$63{,}55\cdot1{,}66\cdot10^{-27}=1{,}055\cdot10^{-25}\,\text{kg}$`},
  {t:'num',l:'b) Benötigte Ladung pro Tag',lab:'Q =',ans:3.0334e9,unit:'C',q:'eine Ladung',traps:[{v:1.5167e9,m:'Kupfer ist zweiwertig (w = 2) – jedes Atom braucht zwei Elementarladungen.'}],hints:[r`Anzahl Atome $N=\frac{1000\,\text{kg}}{m_\text{Cu}}$, dann $Q=N\cdot w\cdot e$.`],sol:r`$N=9{,}48\cdot10^{27}$; $Q=N\cdot2e=3{,}03\cdot10^9\,\text{C}$`},
  {t:'num',l:'c) Erforderlicher Strom',lab:'I =',ans:35.1085,unit:'kA',q:'ein Strom',traps:[{v:17.554,m:'Kupfer ist zweiwertig (w = 2).'},{v:2106.5,m:'Ein Tag hat 86 400 Sekunden – hast du mit Minuten gerechnet?'}],hints:[r`$I=\frac{Q}{t}$ mit $t$ in Sekunden.`],sol:r`$I=\frac{3{,}03\cdot10^9\,\text{C}}{86400\,\text{s}}=35{,}1\,\text{kA}$`}
 ]},
 {code:'ES13 · Folie 62',text:r`Ein Positionslicht mit einer $25\,\text{W}$-Glühlampe wird aus einer $12\,\text{V}$-Batterie betrieben. Alternativ läuft nur ein Ankerlicht mit $10\,\text{W}$.`,subs:[
  {t:'num',l:r`a) Strom des Positionslichts ($25\,\text{W}$)`,lab:'I =',ans:25/12,unit:'A',q:'ein Strom',hints:[r`$P=U\cdot I$`],sol:r`$I=\frac{25}{12}=2{,}08\,\text{A}$`},
  {t:'num',l:r`b) Laufzeit mit einer $20\,\text{Ah}$-Batterie`,lab:'t =',ans:9.6,unit:'h',q:'eine Zeit',hints:[r`$t=\frac{Q}{I}$ – Ah durch A ergibt Stunden.`],sol:r`$t=\frac{20\,\text{Ah}}{2{,}08\,\text{A}}=9{,}6\,\text{h}$`},
  {t:'num',l:r`c) Strom des Ankerlichts ($10\,\text{W}$)`,lab:'I =',ans:10/12,unit:'A',q:'ein Strom',sol:r`$I=\frac{10}{12}=0{,}83\,\text{A}$`},
  {t:'num',l:r`d) Laufzeit des Ankerlichts mit $55\,\text{Ah}$`,lab:'t =',ans:66,unit:'h',q:'eine Zeit',sol:r`$t=\frac{55}{0{,}833}=66\,\text{h}$`}
 ]},
 {code:'ES14 · Folie 63',text:r`Eine HGÜ zu einem Offshore-Windpark arbeitet mit $300\,\text{kV}$ Gleichspannung.`,subs:[
  {t:'num',l:r`a) Strom bei $330\,\text{MW}$ Übertragungsleistung`,lab:'I =',ans:1100,unit:'A',q:'ein Strom',sol:r`$I=\frac{330\cdot10^6}{300\cdot10^3}=1100\,\text{A}$`},
  {t:'num',l:r`b) Bei Windstille bezieht der Park $500\,\text{kW}$ vom Festland. Betrag des Stroms?`,lab:'|I| =',ans:5/3,unit:'A',q:'ein Strom',sol:r`$|I|=\frac{500\cdot10^3}{300\cdot10^3}=1{,}67\,\text{A}$ (Richtung umgekehrt)`}
 ]},
 {code:'ES15 · Folie 64',text:r`In einer Bildröhre werden Elektronen durch $U=1\,\text{kV}$ beschleunigt. $m_e=9{,}1\cdot10^{-31}\,\text{kg}$, $e=1{,}6\cdot10^{-19}\,\text{C}$, $W=\frac12 mv^2$.`,subs:[
  {t:'num',l:'a) Gewonnene Energie eines Elektrons',lab:'W =',ans:1.6e-16,unit:'J',q:'eine Energie',hints:[r`$W=Q\cdot U=e\cdot U$`],sol:r`$W=1{,}6\cdot10^{-19}\cdot10^3=1{,}6\cdot10^{-16}\,\text{J}\;(=1\,\text{keV})$`},
  {t:'num',l:'b) Endgeschwindigkeit',lab:'v =',ans:1.87523e7,unit:'m/s',q:'eine Geschwindigkeit',traps:[{v:3.5165e14,m:r`Das ist $v^2$ – Wurzel ziehen nicht vergessen.`},{v:1.3260e7,m:r`Die 2 fehlt: $v=\sqrt{2W/m}$.`}],hints:[r`$v=\sqrt{\frac{2W}{m_e}}$`],sol:r`$v=\sqrt{\frac{2\cdot1{,}6\cdot10^{-16}}{9{,}1\cdot10^{-31}}}=1{,}88\cdot10^7\,\text{m/s}$`}
 ]}
]},
{id:'N03',kind:'back',code:'5.1.H',title:'Ohmsches Gesetz & Leiterwiderstand I',fol:'65–77',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Vier schnelle Fragen zum Warmwerden.',subs:[
  {t:'mc',l:'a) Die Einheit des Leitwerts G heißt …',o:['Ohm','Siemens','Henry','Tesla'],ans:1,hints:[r`$G=\frac1R$ – Folie 72.`],sol:r`Siemens: $1\,\text{S}=\frac{1}{\Omega}=\frac{\text{A}}{\text{V}}$`},
  {t:'num',l:r`b) An einem Widerstand liegen $12\,\text{V}$, es fließen $0{,}5\,\text{A}$.`,lab:'R =',ans:24,unit:'Ω',q:'ein Widerstand',traps:[{v:6,m:r`$R=\frac{U}{I}$, nicht $U\cdot I$.`}],sol:r`$R=\frac{12}{0{,}5}=24\,\Omega$`},
  {t:'num',l:r`c) Leitwert eines $50\,\Omega$-Widerstands`,lab:'G =',ans:20,unit:'mS',q:'ein Leitwert',sol:r`$G=\frac{1}{50\,\Omega}=0{,}02\,\text{S}=20\,\text{mS}$`},
  {t:'mc',l:'d) Ein Halbleiter wird mit 5-wertigen Fremdatomen dotiert. Das ergibt …',o:['p-Material (Löcherleitung)','n-Material (Elektronenleitung)','einen Nichtleiter','ein Plasma'],ans:1,hints:['5-wertig = ein Elektron „zu viel“ (Folie 68).'],sol:'5-wertig dotiert → n-Material (Elektronenleitung); 3-wertig → p-Material.'}
 ]},
 {code:'OG10 · Folie 77',text:r`Welchen Widerstand hat ein Kupferdraht von $20\,\text{m}$ Länge und $1{,}5\,\text{mm}^2$ Querschnitt?<br><span class="sub">Tabelle Folie 74: $\rho_\text{Cu}=0{,}0178\,\Omega\,\text{mm}^2/\text{m}$</span>`,subs:[
  {t:'num',l:'',lab:'R =',ans:0.23733,unit:'Ω',q:'ein Widerstand',traps:[{v:0.001335,m:'Länge gehört in den Zähler, Querschnitt in den Nenner.'}],hints:[r`$R=\frac{\rho\cdot l}{A}$ – mit $\rho$ in $\Omega\,\text{mm}^2/\text{m}$ setzt du $l$ in m und $A$ in mm² ein.`],sol:r`$R=\frac{0{,}0178\cdot20}{1{,}5}=0{,}237\,\Omega$`}
 ]},
 {code:'OG11 · Folie 77',text:r`Eine zweiadrige Kupferleitung ($2\times0{,}1\,\text{mm}^2$) hat irgendwo einen Kurzschluss zwischen den Adern. An einem Ende werden $10\,\Omega$ gemessen.`,subs:[
  {t:'num',l:'a) Drahtlänge, die zu den gemessenen 10 Ω gehört',lab:r`l_\text{ges} =`,ans:56.18,unit:'m',q:'eine Länge',hints:[r`$l=\frac{R\cdot A}{\rho}$`],sol:r`$l_\text{ges}=\frac{10\cdot0{,}1}{0{,}0178}=56{,}2\,\text{m}$`},
  {t:'num',l:'b) Wie weit vom Messende entfernt liegt der Kurzschluss?',lab:'x =',ans:28.09,unit:'m',q:'eine Länge',traps:[{v:56.18,m:'Der Strom fließt auf der einen Ader hin und auf der anderen zurück.'}],sol:r`Hin- und Rückleiter: $x=\frac{56{,}2}{2}=28{,}1\,\text{m}$`}
 ]},
 {code:'OG12 · Folie 77',text:r`Ein Drahtwiderstand aus Konstantandraht ($0{,}1\,\text{mm}^2$, $\rho=0{,}49\,\Omega\,\text{mm}^2/\text{m}$) wird auf ein Keramikrohr mit $25\,\text{mm}$ Durchmesser gewickelt und soll $1\,\text{k}\Omega$ haben.`,subs:[
  {t:'num',l:'a) Benötigte Drahtlänge',lab:'l =',ans:204.08,unit:'m',q:'eine Länge',sol:r`$l=\frac{R\cdot A}{\rho}=\frac{1000\cdot0{,}1}{0{,}49}=204{,}1\,\text{m}$`},
  {t:'num',l:'b) Drahtlänge einer Windung',lab:r`l_W =`,ans:78.54,unit:'mm',q:'eine Länge',traps:[{v:39.27,m:r`Umfang ist $\pi\cdot d$ (oder $2\pi r$) – nicht $\pi\cdot r$.`},{v:490.87,m:r`Das ist eine Fläche ($\pi r^2$). Gesucht ist der Umfang.`}],sol:r`$l_W=\pi\cdot25\,\text{mm}=78{,}5\,\text{mm}$`},
  {t:'cnt',l:'c) Anzahl der Windungen',lab:'N =',ans:2598.4,hints:['Drahtlänge durch Länge einer Windung – auf gleiche Einheiten achten!'],sol:r`$N=\frac{204{,}1\,\text{m}}{0{,}0785\,\text{m}}\approx2598$ Windungen`}
 ]},
 {code:'OG13 · Folie 77',text:r`Ein Widerstand $R$ liegt an einer Spannung $U$.`,subs:[
  {t:'expr',l:r`a) Leite die Formel für die Leistung aus $U$ und $R$ her.`,lab:'P =',ans:'U^2/R',vars:['U','R'],ex:'U/R',hints:[r`Starte mit $P=U\cdot I$ und ersetze $I$ mit dem ohmschen Gesetz.`],sol:r`$P=U\cdot I=U\cdot\frac{U}{R}=\frac{U^2}{R}$`},
  {t:'mc',l:r`b) Die Spannung wird verdoppelt ($R$ bleibt). Die Leistung …`,o:['halbiert sich','bleibt gleich','verdoppelt sich','vervierfacht sich'],ans:3,hints:[r`$U$ steht im Quadrat.`],sol:r`$P\sim U^2$: $\;2^2=4$ → vervierfacht`},
  {t:'mc',l:r`c) Der Widerstand wird verdoppelt ($U$ bleibt). Die Leistung …`,o:['halbiert sich','bleibt gleich','verdoppelt sich','vervierfacht sich'],ans:0,hints:[r`$R$ steht im Nenner.`],sol:r`$P=\frac{U^2}{R}$: doppeltes $R$ → halbe Leistung`}
 ]},
 {code:'OG14 · Folie 78',text:r`Ein Widerstand $R$ wird von einem Strom $I$ durchflossen.`,subs:[
  {t:'expr',l:r`a) Leite die Formel für die Leistung aus $I$ und $R$ her.`,lab:'P =',ans:'I^2*R',vars:['I','R'],ex:'I*R',hints:[r`Starte mit $P=U\cdot I$ und ersetze diesmal $U$.`],sol:r`$P=U\cdot I=(R\cdot I)\cdot I=I^2R$`},
  {t:'mc',l:r`b) Der Strom wird verdoppelt ($R$ bleibt). Die Leistung …`,o:['halbiert sich','bleibt gleich','verdoppelt sich','vervierfacht sich'],ans:3,sol:r`$P\sim I^2$ → vervierfacht`},
  {t:'mc',l:r`c) Der Widerstand wird verdoppelt ($I$ bleibt). Die Leistung …`,o:['halbiert sich','bleibt gleich','verdoppelt sich','vervierfacht sich'],ans:2,hints:[r`Achtung, anders als in OG13: Jetzt ist der **Strom** fest, nicht die Spannung.`],sol:r`$P=I^2R$: doppeltes $R$ → doppelte Leistung (bei festem Strom!)`}
 ]}
]},
{id:'N04',kind:'back',code:'5.2.H',title:'Ohmsches Gesetz & Leiterwiderstand II',fol:'72–80',qs:[
 {code:'Warm-up · Kopfrechnen',text:r`Tabelle Folie 74: $\rho_\text{Cu}=0{,}0178$, $\rho_\text{Al}=0{,}0278$, $\rho_\text{Stahl}=0{,}098\;\Omega\,\text{mm}^2/\text{m}$.`,subs:[
  {t:'mc',l:'a) Welcher Werkstoff leitet am besten (kleinstes ρ)?',o:['Kupfer','Gold','Silber','Aluminium'],ans:2,sol:r`Silber: $\rho=0{,}0167\,\Omega\,\text{mm}^2/\text{m}$`},
  {t:'mc',l:'b) Ein Draht wird doppelt so lang (gleicher Querschnitt). Sein Widerstand …',o:['halbiert sich','verdoppelt sich','vervierfacht sich','bleibt gleich'],ans:1,sol:r`$R\sim l$ → doppelt`},
  {t:'mc',l:'c) Ein Draht bekommt den doppelten Durchmesser (gleiche Länge). Sein Widerstand …',o:['halbiert sich','wird ein Viertel','verdoppelt sich','bleibt gleich'],ans:1,hints:[r`$A=\frac{\pi d^2}{4}$ – was passiert mit $A$ bei doppeltem $d$?`],sol:r`$A\sim d^2$ → 4-facher Querschnitt → $R$ wird $\frac14$`},
  {t:'num',l:r`d) Kupferdraht, $1\,\text{m}$ lang, $1\,\text{mm}^2$ Querschnitt:`,lab:'R =',ans:17.8,unit:'mΩ',q:'ein Widerstand',sol:r`$R=0{,}0178\,\Omega=17{,}8\,\text{m}\Omega$ – genau der Tabellenwert`}
 ]},
 {code:'OG15 · Folie 78',text:r`Ein Gleichrichter ist über Aluminium-Stromschienen ($140\,\text{mm}\times650\,\text{mm}$) mit Elektrolysebädern verbunden. Je drei Schienen sind parallel geschaltet. Plus- und Minusleitung sind jeweils $50\,\text{m}$ lang.`,subs:[
  {t:'num',l:'a) Wirksamer Querschnitt einer Leitung (3 Schienen parallel)',lab:'A =',ans:273000,unit:'mm²',q:'eine Fläche',traps:[{v:91000,m:'Das ist eine Schiene. Drei parallele Schienen wirken wie ein dreifacher Querschnitt.'}],sol:r`$A=3\cdot140\cdot650\,\text{mm}^2=273\,000\,\text{mm}^2$`},
  {t:'num',l:'b) Widerstand von Plus- und Minusleitung zusammen',lab:'R =',ans:10.183,unit:'µΩ',q:'ein Widerstand',traps:[{v:5.0916,m:'Das ist nur eine Leitung. Plus und Minus zusammen sind 100 m.'}],hints:[r`Gesamtlänge $2\cdot50\,\text{m}$; $R=\frac{\rho l}{A}$.`],sol:r`$R=\frac{0{,}0278\cdot100}{273\,000}=1{,}02\cdot10^{-5}\,\Omega=10{,}2\,\mu\Omega$`},
  {t:'num',l:r`c) Verlustleistung bei $80\,\text{kA}$`,lab:r`P_V =`,ans:65.17,unit:'kW',q:'eine Leistung',hints:[r`$P=I^2R$`],sol:r`$P_V=(80\cdot10^3)^2\cdot1{,}02\cdot10^{-5}=65{,}2\,\text{kW}$`}
 ]},
 {code:'OG16 · Folie 79',text:r`Ein HGÜ-Kabel hat einen Kupferleiter mit $630\,\text{mm}^2$ Querschnitt. Abstand zum Land: $120\,\text{km}$, Strom $1000\,\text{A}$, Nennspannung $300\,\text{kV}$.`,tip:'Wie beim Prof üblich: Hin- und Rückleiter zählen mit.',subs:[
  {t:'num',l:'a) Widerstand pro km',lab:"R' =",ans:28.254,unit:'mΩ/km',q:'ein Widerstand pro Länge',sol:r`$R'=\frac{0{,}0178\cdot1000}{630}=0{,}0283\,\Omega/\text{km}$`},
  {t:'num',l:r`b) Spannungsabfall bei $1000\,\text{A}$ (Hin- und Rückleiter)`,lab:r`\Delta U =`,ans:6.781,unit:'kV',q:'eine Spannung',traps:[{v:3.3905,m:'Das ist nur ein Leiter. Der Strom fließt hin und wieder zurück – also 240 km.'}],sol:r`$R=240\cdot0{,}0283=6{,}78\,\Omega$; $\Delta U=6{,}78\,\text{kV}$`},
  {t:'cnt',l:'c) Spannungsabfall bezogen auf die Nennspannung',lab:r`\frac{\Delta U}{U_N} =`,ans:2.2603,suf:'%',traps:[{v:1.1302,m:'Hin- und Rückleiter: doppelte Länge.'}],sol:r`$\frac{6{,}78}{300}=2{,}26\,\%$`}
 ]},
 {code:'OG17 · Folie 79',text:r`Eine Leitung soll $20\,\text{A}$ führen. Berechne die Verlustleistung **pro Meter** Leitungslänge für …`,subs:[
  {t:'num',l:r`a) $1{,}5\,\text{mm}^2$ Kupfer`,lab:"P' =",ans:4.7467,unit:'W/m',q:'eine Leistung pro Länge',hints:[r`$R'=\frac{\rho}{A}$ in $\Omega/\text{m}$, dann $P'=I^2R'$.`],sol:r`$R'=0{,}0119\,\Omega/\text{m}$; $P'=400\cdot0{,}0119=4{,}75\,\text{W/m}$`},
  {t:'num',l:r`b) $2{,}5\,\text{mm}^2$ Kupfer`,lab:"P' =",ans:2.848,unit:'W/m',q:'eine Leistung pro Länge',sol:r`$R'=0{,}00712\,\Omega/\text{m}$; $P'=2{,}85\,\text{W/m}$`},
  {t:'num',l:r`c) $4\,\text{mm}^2$ Aluminium`,lab:"P' =",ans:2.78,unit:'W/m',q:'eine Leistung pro Länge',sol:r`$R'=0{,}00695\,\Omega/\text{m}$; $P'=2{,}78\,\text{W/m}$`},
  {t:'mc',l:'d) Welche Konsequenz ergibt sich?',o:['Aluminium ist immer schlechter als Kupfer','Der Querschnitt ist egal, nur das Material zählt','Mehr Querschnitt senkt die Verluste – 4 mm² Aluminium ist etwa so gut wie 2,5 mm² Kupfer','1,5 mm² Kupfer ist die beste Wahl'],ans:2,sol:'Größerer Querschnitt → weniger Verluste und Erwärmung. Aluminium braucht für dieselbe Leistung etwa 1,6-fachen Querschnitt.'}
 ]},
 {code:'OG18 · Folie 80',text:r`Ein Draht hat $3\,\text{mm}$ Durchmesser und $50\,\text{m}$ Länge. Es fließen $10\,\text{A}$.`,subs:[
  {t:'num',l:'a) Widerstand aus Kupfer',lab:r`R_\text{Cu} =`,ans:0.12591,unit:'Ω',q:'ein Widerstand',traps:[{v:0.031477,m:r`Du hast den Durchmesser als Radius genommen: $A=\pi r^2$ mit $r=1{,}5\,\text{mm}$.`}],hints:[r`Querschnitt: $A=\pi\cdot(1{,}5\,\text{mm})^2$`],sol:r`$A=7{,}07\,\text{mm}^2$; $R=\frac{0{,}0178\cdot50}{7{,}07}=0{,}126\,\Omega$`},
  {t:'num',l:'b) Widerstand aus Stahl',lab:r`R_\text{St} =`,ans:0.69321,unit:'Ω',q:'ein Widerstand',traps:[{v:0.70736,m:r`Fast – nimm den Tabellenwert von Folie 74: $\rho_\text{Stahl}=0{,}098\,\Omega\,\text{mm}^2/\text{m}$ (nicht gerundet auf 0,1).`},{v:0.17331,m:'Durchmesser ≠ Radius.'}],sol:r`$R=\frac{0{,}098\cdot50}{7{,}07}=0{,}693\,\Omega$`},
  {t:'num',l:r`c) Leistung im Kupferdraht`,lab:r`P_\text{Cu} =`,ans:12.591,unit:'W',q:'eine Leistung',sol:r`$P=10^2\cdot0{,}126=12{,}6\,\text{W}$`},
  {t:'num',l:r`d) Leistung im Stahldraht`,lab:r`P_\text{St} =`,ans:69.321,unit:'W',q:'eine Leistung',sol:r`$P=10^2\cdot0{,}693=69{,}3\,\text{W}$`}
 ]},
 {code:'OG19 · Folie 80',text:'Warum werden elektrische Kontakte manchmal vergoldet, obwohl Gold gar nicht besser leitet als Kupfer?',subs:[
  {t:'mc',l:'',o:['Weil Gold einen kleineren spezifischen Widerstand hat','Weil Gold nicht oxidiert/korrodiert – es bildet sich keine isolierende Oxidschicht, der Übergangswiderstand bleibt klein','Weil Gold magnetisch ist','Nur aus optischen Gründen'],ans:1,hints:[r`Laut Tabelle: $\rho_\text{Au}=0{,}024 > \rho_\text{Cu}=0{,}0178$. Es muss also um die Oberfläche gehen.`],sol:'Gold ist korrosionsbeständig: Kupfer und Silber bilden Oxid- bzw. Sulfidschichten, die den Kontaktwiderstand erhöhen.'}
 ]}
]},
{id:'N05',kind:'back',code:'5.3.H',title:'Temperaturabhängigkeit & nichtlineare Widerstände',fol:'81–97',qs:[
 {code:'Warm-up · Kopfrechnen',text:r`Tabelle Folie 85: $\alpha_{20}$ in $1/\text{K}$ – Cu $3{,}9\cdot10^{-3}$, Al $3{,}8\cdot10^{-3}$, Stahl $5{,}6\cdot10^{-3}$, Konstantan $2\cdot10^{-6}$, Wolfram $4{,}1\cdot10^{-3}$.`,subs:[
  {t:'mc',l:'a) Ein NTC ist ein Widerstand, dessen Wert …',o:['mit steigender Temperatur steigt','mit steigender Temperatur sinkt','mit steigender Spannung sinkt','temperaturunabhängig ist'],ans:1,sol:'NTC = Negative Temperature Coefficient: R sinkt bei steigender Temperatur (Heißleiter).'},
  {t:'mc',l:'b) Welcher Werkstoff eignet sich für temperaturstabile Präzisionswiderstände?',o:['Kupfer','Wolfram','Konstantan','Stahl'],ans:2,hints:[r`Schau in der Tabelle, wessen $\alpha_{20}$ am kleinsten ist.`],sol:r`Konstantan: $\alpha_{20}\approx2\cdot10^{-6}\,\text{K}^{-1}$ – praktisch temperaturunabhängig`},
  {t:'num',l:r`c) Ein Kupferwiderstand hat $R_{20}=100\,\Omega$ und wird $10\,\text{K}$ wärmer.`,lab:r`R_\vartheta =`,ans:103.9,unit:'Ω',q:'ein Widerstand',traps:[{v:3.9,m:r`Das ist nur die Änderung $\Delta R$. Gefragt ist der neue Widerstand.`}],sol:r`$R=100\,(1+0{,}0039\cdot10)=103{,}9\,\Omega$`},
  {t:'mc',l:'d) Ein PT100 hat bei 0 °C einen Widerstand von …',o:['0 Ω','10 Ω','100 Ω','1000 Ω'],ans:2,sol:r`PT100: $R_0=100\,\Omega$ bei $0\,{}^\circ\text{C}$ (Folie 87)`}
 ]},
 {code:'NW10 · Folie 95',text:r`Welchen Widerstand hat ein Stahldraht von $1\,\text{mm}$ Durchmesser und $3\,\text{m}$ Länge bei $-30\,{}^\circ\text{C}$? ($\rho_\text{Stahl}=0{,}098\,\Omega\,\text{mm}^2/\text{m}$)`,subs:[
  {t:'num',l:r`a) Widerstand bei $20\,{}^\circ\text{C}$`,lab:r`R_{20} =`,ans:0.37433,unit:'Ω',q:'ein Widerstand',traps:[{v:0.093583,m:r`Durchmesser ≠ Radius: $r=0{,}5\,\text{mm}$.`}],sol:r`$A=\pi\cdot0{,}5^2=0{,}785\,\text{mm}^2$; $R_{20}=\frac{0{,}098\cdot3}{0{,}785}=0{,}374\,\Omega$`},
  {t:'num',l:r`b) Widerstand bei $-30\,{}^\circ\text{C}$`,lab:r`R_{-30} =`,ans:0.26952,unit:'Ω',q:'ein Widerstand',traps:[{v:0.47915,m:r`$\Delta\vartheta=\vartheta-20\,{}^\circ\text{C}=-50\,\text{K}$ ist hier negativ.`},{v:0.31145,m:r`$\Delta\vartheta$ ist $-30-20=-50\,\text{K}$, nicht $-30\,\text{K}$.`}],hints:[r`$R_\vartheta=R_{20}(1+\alpha_{20}\Delta\vartheta)$`],sol:r`$R=0{,}374\,(1+5{,}6\cdot10^{-3}\cdot(-50))=0{,}270\,\Omega$`}
 ]},
 {code:'NW11 + NW12 · Folie 95',text:r`**NW11:** Kupferwicklung einer Drosselspule: $R_{20}=900\,\text{m}\Omega$, nach Erwärmung $1{,}25\,\Omega$.<br>**NW12:** Aluminium-Stromschiene: $R_{20}=80\,\text{m}\Omega$, nach Erwärmung $95\,\text{m}\Omega$.<br>Gesucht ist jeweils die Temperatur nach der Erwärmung.`,subs:[
  {t:'cnt',l:'a) NW11: Wicklungstemperatur',lab:r`\vartheta =`,ans:119.72,suf:'°C',traps:[{v:99.715,m:r`Das ist die Erwärmung $\Delta\vartheta$. Gefragt ist die Temperatur: $+20\,{}^\circ\text{C}$.`}],hints:[r`Folie 86: $\vartheta=\frac{1}{\alpha_{20}}\left(\frac{R_\vartheta}{R_{20}}-1\right)+20\,{}^\circ\text{C}$`],sol:r`$\vartheta=\frac{1}{0{,}0039}\left(\frac{1{,}25}{0{,}9}-1\right)+20=119{,}7\,{}^\circ\text{C}$`},
  {t:'cnt',l:'b) NW12: Schienentemperatur',lab:r`\vartheta =`,ans:69.342,suf:'°C',traps:[{v:49.342,m:r`Das ist die Erwärmung $\Delta\vartheta$. Gefragt ist die Temperatur.`}],sol:r`$\vartheta=\frac{1}{0{,}0038}\left(\frac{95}{80}-1\right)+20=69{,}3\,{}^\circ\text{C}$`}
 ]},
 {code:'NW13 + NW14 · Folie 96',text:r`**NW13:** Zwei Drosselspulen: Kupferwicklung steigt von $1{,}0\,\Omega$ auf $1{,}3\,\Omega$, Aluminiumwicklung von $1{,}2\,\Omega$ auf $1{,}6\,\Omega$.<br>**NW14:** Ein Bremswiderstand erwärmt sich im Betrieb um $300\,\text{K}$.`,subs:[
  {t:'num',l:'a) NW13: Erwärmung der Kupferwicklung',lab:r`\Delta\vartheta =`,ans:76.923,fix:'K',unit:'K',hints:[r`$\Delta\vartheta=\frac{1}{\alpha}\left(\frac{R_\vartheta}{R_{20}}-1\right)$`],sol:r`$\Delta\vartheta=\frac{0{,}3}{0{,}0039}=76{,}9\,\text{K}$`},
  {t:'num',l:'b) NW13: Erwärmung der Aluminiumwicklung',lab:r`\Delta\vartheta =`,ans:87.719,fix:'K',unit:'K',traps:[{v:105.26,m:r`Bezugswert ist der Anfangswiderstand $1{,}2\,\Omega$, nicht $1\,\Omega$.`}],sol:r`$\Delta\vartheta=\frac{1}{0{,}0038}\cdot\frac{0{,}4}{1{,}2}=87{,}7\,\text{K}$`},
  {t:'cnt',l:'c) NW14: Faktor, um den sich ein Stahl-Bremswiderstand ändert',lab:r`\frac{R_\vartheta}{R_{20}} =`,ans:2.68,sol:r`$1+5{,}6\cdot10^{-3}\cdot300=2{,}68$ – fast dreifacher Widerstand!`},
  {t:'cnt',l:'d) NW14: prozentuale Änderung bei Konstantan',lab:r`\frac{\Delta R}{R_{20}} =`,ans:0.06,suf:'%',hints:[r`$\frac{\Delta R}{R_{20}}=\alpha\cdot\Delta\vartheta$ – dann in Prozent umrechnen.`],sol:r`$2\cdot10^{-6}\cdot300=6\cdot10^{-4}=0{,}06\,\%$`}
 ]},
 {code:'NW15 · Folie 97',text:r`Eine $5\,\text{W}$-Glühlampe für $12\,\text{V}$ hat kalt ($20\,{}^\circ\text{C}$) einen Widerstand von $2{,}7\,\Omega$. Der Glühfaden ist aus Wolfram.`,subs:[
  {t:'num',l:'a) Einschaltstrom (kalte Lampe an 12 V)',lab:r`I_\text{kalt} =`,ans:4.4444,unit:'A',q:'ein Strom',sol:r`$I=\frac{12}{2{,}7}=4{,}44\,\text{A}$`},
  {t:'num',l:'b) Leistung im Einschaltmoment',lab:r`P_\text{kalt} =`,ans:53.333,unit:'W',q:'eine Leistung',sol:r`$P=\frac{U^2}{R}=\frac{144}{2{,}7}=53{,}3\,\text{W}$ – über 10× die Nennleistung`},
  {t:'num',l:'c) Widerstand im Betrieb (5 W bei 12 V)',lab:r`R_\text{warm} =`,ans:28.8,unit:'Ω',q:'ein Widerstand',hints:[r`Erst $I=\frac{P}{U}$, dann $R=\frac{U}{I}$ – oder direkt $R=\frac{U^2}{P}$.`],sol:r`$I=\frac{5}{12}=0{,}417\,\text{A}$; $R=\frac{12}{0{,}417}=28{,}8\,\Omega$ (Faktor 10,7)`},
  {t:'cnt',l:'d) Welche Temperatur hat der Glühfaden im Betrieb?',lab:r`\vartheta =`,ans:2377.7,tol:0.003,suf:'°C',traps:[{v:2357.7,m:r`Das ist $\Delta\vartheta$ – noch $+20\,{}^\circ\text{C}$.`}],hints:[r`$\frac{R_\text{warm}}{R_\text{kalt}}=1+\alpha_{20}\Delta\vartheta$ mit $\alpha_W=4{,}1\cdot10^{-3}\,\text{K}^{-1}$.`],sol:r`$\Delta\vartheta=\frac{10{,}67-1}{0{,}0041}=2358\,\text{K}$; $\vartheta\approx2378\,{}^\circ\text{C}$ (linearisiert)`}
 ]},
 {code:'NW16 · Folie 97 (Formeln Folie 87–89)',text:r`Ein PT100 ($R_0=100\,\Omega$ bei $0\,{}^\circ\text{C}$, $\alpha=3{,}908\cdot10^{-3}\,\text{K}^{-1}$, $\beta=-0{,}5802\cdot10^{-6}\,\text{K}^{-2}$) zeigt $95\,\Omega$.`,subs:[
  {t:'cnt',l:'Welche Temperatur hat der PT100?',lab:r`\vartheta =`,ans:-12.77,suf:'°C',hints:[r`Linear reicht hier fast: $\vartheta\approx\frac{1}{\alpha}\left(\frac{R}{R_0}-1\right)$. Bezugstemperatur ist $0\,{}^\circ\text{C}$, nicht 20 °C!`],traps:[{v:7.23,m:r`Beim PT100 ist die Bezugstemperatur $0\,{}^\circ\text{C}$ – keine $+20$ addieren.`},{v:12.77,m:'Vorzeichen: 95 Ω ist weniger als 100 Ω – es ist kälter als 0 °C.'}],sol:r`Quadratisch (Folie 89): $\vartheta=-12{,}77\,{}^\circ\text{C}$; linear: $-12{,}79\,{}^\circ\text{C}$`}
 ]}
]},
{id:'N06',kind:'back',code:'6.1.H',title:'Grundbegriffe der Schaltungstechnik',fol:'98–124',qs:[
 {code:'Warm-up · Begriffe',text:'Vier Begriffsfragen zum Warmwerden.',subs:[
  {t:'mc',l:'a) Ein Knoten ist ein Punkt im Netzwerk, an dem …',o:['genau zwei Bauteile verbunden sind','mindestens drei Anschlüsse zusammentreffen','eine Spannungsquelle angeschlossen ist','der Strom null ist'],ans:1,sol:'Knoten: mindestens drei Anschlüsse treffen zusammen (Folie 112).'},
  {t:'mc',l:'b) Ein Transistor ist ein …',o:['Zweipol','Dreipol','Vierpol','Mehrpol mit 6 Anschlüssen'],ans:1,sol:'Transistor: drei Anschlüsse → Dreipol (Folie 105).'},
  {t:'mc',l:'c) Verbraucher-Zählpfeilsystem: Strom- und Spannungspfeil zeigen …',o:['in die gleiche Richtung','in entgegengesetzte Richtungen','senkrecht zueinander','beliebig'],ans:0,sol:'Passive Bauelemente: Verbraucher-Zählpfeilsystem, U und I gleich gerichtet (Folie 124).'},
  {t:'mc',l:'d) Eine Masche ist …',o:['jeder geschlossene Umlauf','ein Umlauf, der keine anderen Umläufe enthält','ein Zweig mit Spannungsquelle','die Verbindung zweier Knoten'],ans:1,sol:'Masche = innerer Umlauf, enthält keinen anderen Umlauf (Folie 119).'}
 ]},
 {code:'EN10 · Folie 114',text:'Reduziere die Anzahl der Knoten im Schaltbild A so weit wie möglich.',fig:()=>SV.knotA(),subs:[
  {t:'cnt',l:'a) Wie viele Knoten sind eingezeichnet?',lab:'',ans:4,sol:'4 Knotenpunkte'},
  {t:'cnt',l:'b) Wie viele Knoten bleiben nach dem Zusammenziehen übrig?',lab:'',ans:1,hints:['Zwischen welchen Knoten liegt ein Bauelement? Nur dann darf man nicht zusammenziehen (Folie 113).'],sol:'Zwischen den Knoten liegt nur Draht → alle lassen sich zu **einem** Knoten zusammenziehen.'}
 ]},
 {code:'EN20 · Folie 114',text:'Reduziere die Anzahl der Knoten im Schaltbild B so weit wie möglich.',fig:()=>SV.knotB(),subs:[
  {t:'cnt',l:'Wie viele Knoten bleiben übrig?',lab:'',ans:2,traps:[{v:1,m:'Zwischen den beiden Seiten liegt ein Bauelement – über das hinweg darf man nicht zusammenziehen.'}],sol:'Links zwei Knoten → einer, rechts zwei Knoten → einer. Der Widerstand dazwischen trennt sie: **2** Knoten.'}
 ]},
 {code:'EN50 + EN60 · Folie 118/120',text:'Widerstandsnetzwerk mit zwei Quellen.',fig:()=>SV.net50(),subs:[
  {t:'cnt',l:'a) Wie viele Knoten hat die Schaltung nach dem Zusammenziehen?',lab:'',ans:3,traps:[{v:4,m:'Zwei der vier Punkte sind nur durch Draht verbunden.'}],sol:'Unten liegt zwischen den beiden Punkten nur Draht → 3 Knoten.'},
  {t:'cnt',l:'b) EN50: Wie viele Zweige enthält die Schaltung?',lab:'',ans:5,traps:[{v:7,m:r`Bauteile, die ohne Knoten dazwischen in Reihe liegen, bilden **einen** Zweig – schau dir $R_2$, $I_q$ und $R_5$ an.`},{v:6,m:'Fast. Prüf, ob wirklich jedes Bauteil zwischen zwei Knoten liegt.'}],sol:r`$U_q$, $R_3$, $R_1$, $R_4$ und der Zweig $R_2$–$I_q$–$R_5$ → **5** Zweige`},
  {t:'cnt',l:'c) EN60: Wie viele Maschen?',lab:'',ans:3,hints:['Zähl die „Fenster“ im Schaltbild – jedes innere Fenster ist eine Masche.'],sol:r`3 Maschen (Kontrolle: $m=z-k+1=5-3+1=3$)`},
  {t:'cnt',l:'d) EN60: Wie viele Umläufe insgesamt?',lab:'',ans:6,hints:['Jede Kombination aus Fenstern, die zusammen einen geschlossenen Weg ergeben, ist ein Umlauf.'],sol:'Die 3 Maschen, dazu links+Mitte, Mitte+rechts und alle drei zusammen → **6** Umläufe'}
 ]},
 {code:'Zählpfeile · Folie 122–124',text:r`An einem Widerstand $R=5\,\Omega$ liegt eine Spannung $U=10\,\text{V}$. Der Strompfeil ist aber **entgegen** dem Spannungspfeil eingezeichnet.`,subs:[
  {t:'num',l:'a) Welcher Wert ergibt sich für I in Pfeilrichtung?',lab:'I =',ans:-2,unit:'A',q:'ein Strom',hints:[r`Wird ein Zählpfeil umgedreht, ändert sich das Vorzeichen (Folie 123).`],sol:r`$I=-\frac{U}{R}=-2\,\text{A}$ – der Strom fließt tatsächlich entgegen dem Pfeil.`},
  {t:'mc',l:'b) Spannungszählpfeile zeigen grundsätzlich …',o:['vom niedrigeren zum höheren Potential','vom höheren zum niedrigeren Potential','immer nach unten','in Elektronenflussrichtung'],ans:1,sol:'Vom höheren zum niedrigeren Potential (Folie 124).'}
 ]}
]},
{id:'N07',kind:'back',code:'7.1.H',title:'1. Kirchhoffsches Gesetz',fol:'125–133',qs:[
 {code:'Warm-up · Knotenregel',text:'Drei Konzeptfragen und eine Kopfrechnung zum Warmwerden.',subs:[
  {t:'mc',l:'a) Das 1. Kirchhoffsche Gesetz sagt: An einem Knoten ist …',o:['die Summe aller Spannungen null','die Summe aller Ströme null','der Strom in jedem Zweig gleich','die Summe aller Widerstände null'],ans:1,sol:r`$\sum I_i=0$ – zu jedem Zeitpunkt (Folie 129).`},
  {t:'mc',l:'b) Ströme, deren Zählpfeile in den Knoten hinein zeigen, werden …',o:['positiv gezählt','negativ gezählt','nicht mitgezählt','doppelt gezählt'],ans:0,sol:'Hinein = positiv, heraus = negativ (Folie 129).'},
  {t:'mc',l:'c) Die Rechnung liefert für einen Strom einen negativen Wert. Das bedeutet:',o:['Es ist ein Rechenfehler passiert.','Der Strom fließt tatsächlich entgegen seinem Zählpfeil.','Der Strom ist null.','Der Knoten ist falsch gewählt.'],ans:1,sol:'Der tatsächliche Strom fließt in Gegenrichtung zum Zählpfeil (Folie 129).'},
  {t:'num',l:r`d) Knoten von Folie 130 (Bild): $I_1=2\,\text{A}$, $I_2=5\,\text{A}$, $I_3=4\,\text{A}$. Wie groß ist $I_4$?`,lab:r`I_4 =`,ans:-1,unit:'A',q:'ein Strom',traps:[{v:11,m:'Achte auf die Zählpfeile: Welche Ströme fließen hinein, welche heraus?'},{v:-11,m:'Achte auf die Zählpfeile: Welche Ströme fließen hinein, welche heraus?'}],sol:r`$I_1-I_2+I_3+I_4=0\Rightarrow I_4=-2+5-4=-1\,\text{A}$ – fließt also tatsächlich aus dem Knoten heraus.`}
 ],fig:()=>SV.kn130()},
 {code:'GK10 · Folie 131',text:r`Stelle die Knotengleichungen für die Knoten $K_1$, $K_2$, $K_3$ und $K_4$ auf.<br><span class="sub">Eingabe: jede Knotengleichung nach dem angegebenen Strom aufgelöst, z. B. als I1+I2.</span>`,fig:()=>SV.gk10(),subs:[
  {t:'expr',l:r`a) Knoten $K_1$, aufgelöst nach $I_5$`,lab:r`I_5 =`,ans:'I1-I2',vars:['I1','I2'],ex:'Ix+Iy',hints:[r`Hinein zeigende Zählpfeile positiv, heraus zeigende negativ – dann nach $I_5$ umstellen.`],sol:r`$K_1:\ I_1-I_2-I_5=0\Rightarrow I_5=I_1-I_2$`},
  {t:'expr',l:r`b) Knoten $K_2$, aufgelöst nach $I_6$`,lab:r`I_6 =`,ans:'I2-I3',vars:['I2','I3'],ex:'Ix+Iy',sol:r`$K_2:\ I_2-I_3-I_6=0\Rightarrow I_6=I_2-I_3$`},
  {t:'expr',l:r`c) Knoten $K_3$, aufgelöst nach $I_4$`,lab:r`I_4 =`,ans:'I3+I5',vars:['I3','I5'],ex:'Ix+Iy',sol:r`$K_3:\ I_3+I_5-I_4=0\Rightarrow I_4=I_3+I_5$`},
  {t:'expr',l:r`d) Knoten $K_4$, aufgelöst nach $I_1$`,lab:r`I_1 =`,ans:'I4+I6',vars:['I4','I6'],ex:'Ix+Iy',sol:r`$K_4:\ I_4+I_6-I_1=0\Rightarrow I_1=I_4+I_6$`}
 ]},
 {code:'GK20 · Folie 132',text:r`Gesucht sind die auftretenden Ströme in den einzelnen Widerständen und Leitungen. $U_\text{Batt}=12\,\text{V}$, $R_1=3\,\Omega$, $R_2=3\,\Omega$, $R_3=120\,\Omega$.<br>Teil 1 mit dem Ohmschen Gesetz, Teil 2 mit dem 1. Kirchhoffschen Gesetz.`,fig:()=>SV.gk20(),subs:[
  {t:'num',l:r`a) Ohm: $I_2$`,lab:r`I_2 =`,ans:4,unit:'A',q:'ein Strom',sol:r`$I_2=\frac{12\,\text{V}}{3\,\Omega}=4\,\text{A}$`},
  {t:'num',l:r`b) Ohm: $I_4$`,lab:r`I_4 =`,ans:4,unit:'A',q:'ein Strom',sol:r`$I_4=\frac{12\,\text{V}}{3\,\Omega}=4\,\text{A}$`},
  {t:'num',l:r`c) Ohm: $I_5$`,lab:r`I_5 =`,ans:0.1,unit:'A',q:'ein Strom',sol:r`$I_5=\frac{12\,\text{V}}{120\,\Omega}=0{,}1\,\text{A}=100\,\text{mA}$`},
  {t:'num',l:r`d) Kirchhoff: $I_3$`,lab:r`I_3 =`,ans:4.1,unit:'A',q:'ein Strom',traps:[{v:4,m:r`Rechts vom Knoten teilt sich $I_3$ noch einmal auf – zähl alle abgehenden Ströme.`},{v:8.1,m:r`Das ist der Gesamtstrom. $I_3$ fließt erst hinter dem Knoten von $R_1$.`}],sol:r`$I_3=I_4+I_5=4{,}1\,\text{A}$`},
  {t:'num',l:r`e) Kirchhoff: $I_1$`,lab:r`I_1 =`,ans:8.1,unit:'A',q:'ein Strom',traps:[{v:4.1,m:r`Am ersten Knoten geht auch $I_2$ ab.`},{v:8,m:r`$I_5$ fehlt noch.`}],sol:r`$I_1=I_2+I_3=4+4{,}1=8{,}1\,\text{A}$`}
 ]},
 {code:'GK30 · Folie 133',text:'Berechne die auftretenden Ströme.',fig:()=>SV.gk30(),subs:[
  {t:'num',l:r`a) $I_5$`,lab:r`I_5 =`,ans:20,unit:'mA',q:'ein Strom',sol:r`$I_5=\frac{100\,\text{V}}{5\,\text{k}\Omega}=20\,\text{mA}$ (ebenso $I_4=25\,\text{mA}$)`},
  {t:'num',l:r`b) $I_6$`,lab:r`I_6 =`,ans:45,unit:'mA',q:'ein Strom',traps:[{v:20,m:r`Das ist nur $I_5$ – am Knoten unter $I_6$ geht noch ein zweiter Strom ab.`},{v:25,m:r`Das ist nur $I_4$ – am Knoten unter $I_6$ geht noch ein zweiter Strom ab.`},{v:11.111,m:r`Prüf noch einmal, an welcher Spannung $5\,\text{k}\Omega$ und $4\,\text{k}\Omega$ jeweils liegen.`}],hints:[r`Erst $I_4$ mit dem Ohmschen Gesetz, dann die Knotenregel.`],sol:r`$I_4=\frac{100\,\text{V}}{4\,\text{k}\Omega}=25\,\text{mA}$; $I_6=I_4+I_5=45\,\text{mA}$`},
  {t:'num',l:r`c) $I_3$`,lab:r`I_3 =`,ans:150,unit:'mA',q:'ein Strom',traps:[{v:50,m:r`Das ist nur $I_2$ – $I_1$ gehört auch dazu.`},{v:100,m:r`Das ist nur $I_1$ – $I_2$ gehört auch dazu.`}],sol:r`$I_2=50\,\text{mA}$, $I_1=100\,\text{mA}$; $I_3=I_1+I_2=150\,\text{mA}$`},
  {t:'num',l:r`d) Gesamtstrom $I$`,lab:r`I =`,ans:195,unit:'mA',q:'ein Strom',traps:[{v:150,m:r`$I_6$ fehlt noch.`},{v:45,m:r`$I_3$ fehlt noch.`}],sol:r`$I=I_6+I_3=45+150=195\,\text{mA}$`}
 ]}
]},
{id:'N08',kind:'back',code:'7.2.H',title:'2. Kirchhoffsches Gesetz',fol:'134–140',qs:[
 {code:'Warm-up · Maschenregel',text:'Drei Konzeptfragen und eine Kopfrechnung zum Warmwerden.',subs:[
  {t:'mc',l:'a) Das 2. Kirchhoffsche Gesetz sagt: In einer Masche ist …',o:['die Summe aller Ströme null','die Summe aller Spannungen null','die Summe aller Widerstände null','jede Spannung gleich groß'],ans:1,sol:r`$\sum U_i=0$ – zu jedem Zeitpunkt (Folie 135).`},
  {t:'mc',l:'b) Ein Spannungspfeil zeigt entgegen der Umlaufrichtung. Die Spannung wird …',o:['positiv gezählt','negativ gezählt','weggelassen','durch den Strom ersetzt'],ans:1,sol:'Entgegen dem Umlauf = negativ (Folie 135/136).'},
  {t:'mc',l:r`c) Für eine Spannung ergibt sich $-3\,\text{V}$. Das bedeutet:`,o:['Die tatsächliche Polarität ist dem Zählpfeil entgegengesetzt.','Die Masche ist falsch gewählt.','Die Spannung ist eigentlich 0 V.','Der Umlauf muss umgedreht werden.'],ans:0,sol:'Die tatsächliche Polarität ist entgegengesetzt zum Zählpfeil (Folie 135).'},
  {t:'num',l:r`d) Masche aus einer Quelle $U_q=12\,\text{V}$ und zwei Widerständen. An $R_1$ fallen $5\,\text{V}$ ab. Wie groß ist $U_{R2}$?`,lab:r`U_{R2} =`,ans:7,unit:'V',q:'eine Spannung',traps:[{v:17,m:'Die Widerstandsspannungen zusammen müssen die Quellenspannung ergeben.'}],sol:r`$-U_q+U_{R1}+U_{R2}=0\Rightarrow U_{R2}=12-5=7\,\text{V}$`}
 ]},
 {code:'GK40 · Folie 137',text:r`Wie groß ist die Summe der über die Widerstände $R_1$, $R_2$ und $R_3$ abfallenden Spannungen?`,fig:()=>SV.gk40(),subs:[
  {t:'mc',l:'a) Welche Spannungspfeile zeigen entgegen dem eingezeichneten Umlauf?',o:[r`nur $U_1$`,r`$U_1$ und $U_2$`,r`$U_1$ und $U_{R3}$`,r`$U_2$ und $U_{R2}$`],ans:0,sol:r`Nur $U_1$ – alle anderen Pfeile zeigen in Umlaufrichtung.`},
  {t:'expr',l:r`b) Summe der Widerstandsspannungen (Formel mit U1 und U2)`,lab:r`U_{R1}+U_{R2}+U_{R3} =`,ans:'U1-U2',vars:['U1','U2'],ex:'Ux+Uy',hints:[r`Stell die Maschengleichung auf: Pfeil in Umlaufrichtung $+$, dagegen $-$.`],sol:r`$-U_1+U_{R1}+U_{R2}+U_2+U_{R3}=0\Rightarrow U_{R1}+U_{R2}+U_{R3}=U_1-U_2$`}
 ]},
 {code:'GK50 · Folie 138',text:r`Berechne den Strom $I$.`,fig:()=>SV.gk50(),subs:[
  {t:'num',l:'a) Zwischenergebnis: Summe der Spannungen an beiden Widerständen',lab:r`U_{R1}+U_{R2} =`,ans:10,unit:'V',q:'eine Spannung',traps:[{v:20,m:r`Prüf die Richtung von $U_2$ im Vergleich zu $U_1$.`}],sol:r`Masche im Uhrzeigersinn: $-U_1+IR_1+U_2+IR_2=0\Rightarrow U_{R1}+U_{R2}=15-5=10\,\text{V}$`},
  {t:'num',l:r`b) Strom $I$`,lab:r`I =`,ans:2,unit:'A',q:'ein Strom',traps:[{v:4,m:r`Prüf die Richtung von $U_2$ im Vergleich zu $U_1$.`},{v:5,m:'Beide Widerstände liegen in der Masche.'},{v:3.3333,m:'Beide Widerstände liegen in der Masche.'}],sol:r`$I=\frac{10\,\text{V}}{2\,\Omega+3\,\Omega}=2\,\text{A}$`}
 ]},
 {code:'GK60 Teil 1 · Folie 139',text:r`Wie groß sind die Ströme in den einzelnen Widerständen?<br>$U_1=10\,\text{V}$, $U_2=5\,\text{V}$, $R_1=1\,\text{k}\Omega$, $R_2=2\,\text{k}\Omega$, $R_3=5\,\text{k}\Omega$, $R_4=100\,\Omega$, $R_5=10\,\text{k}\Omega$`,fig:()=>SV.gk60(),subs:[
  {t:'num',l:r`a) $I_{R1}$`,lab:r`I_{R1} =`,ans:15,unit:'mA',q:'ein Strom',traps:[{v:5,m:r`An der mittleren Leitung ist bei $R_1$ kein Knotenpunkt – wo ist $R_1$ wirklich angeschlossen?`},{v:10,m:r`An der mittleren Leitung ist bei $R_1$ kein Knotenpunkt – wo ist $R_1$ wirklich angeschlossen?`}],sol:r`$R_1$ liegt zwischen oberer und unterer Leitung: $U=U_1+U_2=15\,\text{V}$, $I_{R1}=15\,\text{mA}$`},
  {t:'num',l:r`b) $I_{R2}$`,lab:r`I_{R2} =`,ans:2.5,unit:'mA',q:'ein Strom',traps:[{v:7.5,m:r`Wo genau ist $R_2$ angeschlossen? Achte auf die Knotenpunkte.`},{v:5,m:r`Wo genau ist $R_2$ angeschlossen? Achte auf die Knotenpunkte.`}],sol:r`$I_{R2}=\frac{5\,\text{V}}{2\,\text{k}\Omega}=2{,}5\,\text{mA}$`},
  {t:'num',l:r`c) $I_{R3}$`,lab:r`I_{R3} =`,ans:2,unit:'mA',q:'ein Strom',sol:r`$I_{R3}=\frac{10\,\text{V}}{5\,\text{k}\Omega}=2\,\text{mA}$`},
  {t:'num',l:r`d) $I_{R4}$`,lab:r`I_{R4} =`,ans:50,unit:'mA',q:'ein Strom',sol:r`$I_{R4}=\frac{5\,\text{V}}{100\,\Omega}=50\,\text{mA}$`},
  {t:'num',l:r`e) $I_{R5}$`,lab:r`I_{R5} =`,ans:1.5,unit:'mA',q:'ein Strom',traps:[{v:1,m:r`An der mittleren Leitung ist bei $R_5$ kein Knotenpunkt.`}],sol:r`$R_5$ liegt an $15\,\text{V}$: $I_{R5}=1{,}5\,\text{mA}$`}
 ]},
 {code:'GK60 Teil 2 · Folie 139',text:r`Gleiche Schaltung. Wie groß sind $I_1$, $I_2$ und $I_3$? (Zählpfeile wie im Bild)`,tip:r`Ergebnisse aus Teil 1: $I_{R1}=15\,\text{mA}$, $I_{R2}=2{,}5\,\text{mA}$, $I_{R3}=2\,\text{mA}$, $I_{R4}=50\,\text{mA}$, $I_{R5}=1{,}5\,\text{mA}$`,fig:()=>SV.gk60(),subs:[
  {t:'num',l:r`a) $I_1$`,lab:r`I_1 =`,ans:18.5,unit:'mA',q:'ein Strom',traps:[{v:16.5,m:r`Welche Widerstände hängen an der oberen Leitung? Es sind drei.`},{v:17,m:r`Welche Widerstände hängen an der oberen Leitung? Es sind drei.`}],sol:r`Obere Leitung: $I_1=I_{R1}+I_{R3}+I_{R5}=15+2+1{,}5=18{,}5\,\text{mA}$`},
  {t:'num',l:r`b) $I_2$`,lab:r`I_2 =`,ans:50.5,unit:'mA',q:'ein Strom',traps:[{v:54.5,m:r`$I_{R3}$ fließt in die mittlere Leitung **hinein** – Vorzeichen prüfen.`},{v:52.5,m:r`$I_{R3}$ kommt von oben in die mittlere Leitung hinein.`},{v:67.5,m:r`$R_1$ ist an der mittleren Leitung nicht angeschlossen.`}],hints:[r`Knotenregel für die ganze mittlere Leitung: hinein $I_2$ und $I_{R3}$, heraus $I_{R2}$ und $I_{R4}$.`],sol:r`$I_2=I_{R2}+I_{R4}-I_{R3}=2{,}5+50-2=50{,}5\,\text{mA}$`},
  {t:'num',l:r`c) $I_3$`,lab:r`I_3 =`,ans:-69,unit:'mA',q:'ein Strom',hints:[r`Kontrolle: $I_1+I_2+I_3=0$ (Knotenregel für die Quellen).`],sol:r`Untere Leitung sammelt $I_{R1}+I_{R2}+I_{R4}+I_{R5}=69\,\text{mA}$, die zur Quelle zurückfließen – gegen den Zählpfeil: $I_3=-69\,\text{mA}$. Kontrolle: $18{,}5+50{,}5-69=0$ ✓`}
 ]},
 {code:'GK70 Teil 1 · Folie 140',text:r`Wie groß sind die Ströme in den einzelnen Widerständen?<br>$U_1=12\,\text{V}$, $U_2=30\,\text{V}$, $R_1=1\,\text{k}\Omega$, $R_2=20\,\Omega$, $R_3$: $P=100\,\text{W}$, $R_4=10\,\Omega$, $R_5=50\,\Omega$`,fig:()=>SV.gk70(),subs:[
  {t:'num',l:r`a) Zwischenergebnis: Spannung an $R_4$`,lab:r`U_{R4} =`,ans:42,unit:'V',q:'eine Spannung',traps:[{v:30,m:r`$U_2$ sitzt nicht direkt zwischen oberer und unterer Leitung – was liegt noch im Weg?`},{v:18,m:r`Prüf die Richtungen von $U_1$ und $U_2$.`}],hints:[r`Masche über $U_1$, $U_2$ und $R_4$.`],sol:r`$U_{R4}=U_1+U_2=12+30=42\,\text{V}$`},
  {t:'num',l:r`b) $I_{R1}$`,lab:r`I_{R1} =`,ans:42,unit:'mA',q:'ein Strom',traps:[{v:12,m:r`An der mittleren Leitung ist bei $R_1$ kein Knotenpunkt – wo ist $R_1$ wirklich angeschlossen?`},{v:30,m:r`Wo ist $R_1$ wirklich angeschlossen?`}],sol:r`$R_1$ hängt an der oberen Leitung: $I_{R1}=\frac{42\,\text{V}}{1\,\text{k}\Omega}=42\,\text{mA}$`},
  {t:'num',l:r`c) $I_{R2}$`,lab:r`I_{R2} =`,ans:0.6,unit:'A',q:'ein Strom',traps:[{v:2.1,m:r`An welcher Leitung hängt $R_2$ oben?`}],sol:r`$I_{R2}=\frac{12\,\text{V}}{20\,\Omega}=0{,}6\,\text{A}$`},
  {t:'num',l:r`d) $I_{R3}$`,lab:r`I_{R3} =`,ans:8.3333,unit:'A',q:'ein Strom',traps:[{v:2.381,m:r`An welcher Leitung hängt $R_3$ oben?`}],hints:[r`$P=U\cdot I$`],sol:r`$I_{R3}=\frac{100\,\text{W}}{12\,\text{V}}=8{,}33\,\text{A}$`}
 ]},
 {code:'GK70 Teil 2 · Folie 140',text:r`Gleiche Schaltung. Gesucht sind die übrigen Ströme.`,tip:r`Ergebnisse aus Teil 1: $U_{R4}=42\,\text{V}$, $I_{R1}=42\,\text{mA}$, $I_{R2}=0{,}6\,\text{A}$, $I_{R3}=8{,}33\,\text{A}$`,fig:()=>SV.gk70(),subs:[
  {t:'num',l:r`a) $I_{R4}$`,lab:r`I_{R4} =`,ans:4.2,unit:'A',q:'ein Strom',traps:[{v:3,m:r`An $R_4$ liegen $42\,\text{V}$, nicht $30\,\text{V}$.`}],sol:r`$I_{R4}=\frac{42\,\text{V}}{10\,\Omega}=4{,}2\,\text{A}$`},
  {t:'num',l:r`b) $I_{R5}$`,lab:r`I_{R5} =`,ans:0.84,unit:'A',q:'ein Strom',traps:[{v:0.6,m:r`An $R_5$ liegen $42\,\text{V}$, nicht $30\,\text{V}$.`}],sol:r`$I_{R5}=\frac{42\,\text{V}}{50\,\Omega}=0{,}84\,\text{A}$`},
  {t:'num',l:r`c) $I_\text{Batt2}$`,lab:r`I_\text{Batt2} =`,ans:5.082,unit:'A',q:'ein Strom',hints:[r`Knotenregel für die obere Leitung.`],sol:r`$I_\text{Batt2}=I_{R1}+I_{R4}+I_{R5}=0{,}042+4{,}2+0{,}84=5{,}082\,\text{A}$`},
  {t:'num',l:r`d) $I_2$`,lab:r`I_2 =`,ans:8.9333,unit:'A',q:'ein Strom',sol:r`$I_2=I_{R2}+I_{R3}=0{,}6+8{,}33=8{,}93\,\text{A}$`},
  {t:'num',l:r`e) $I_\text{Batt1}$`,lab:r`I_\text{Batt1} =`,ans:14.015,unit:'A',q:'ein Strom',traps:[{v:8.9333,m:r`Am Knoten unter $U_2$ geht auch $I_\text{Batt2}$ ab.`},{v:3.8513,m:r`Prüf die Richtung von $I_\text{Batt2}$ am Knoten unter $U_2$.`}],sol:r`$I_\text{Batt1}=I_\text{Batt2}+I_2=5{,}082+8{,}933=14{,}0\,\text{A}$`}
 ]}
]},
{id:'N09',kind:'back',code:'8.1.H',title:'Reihen- & Parallelschaltung',fol:'141–151',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Zwei Konzeptfragen und zwei Kopfrechnungen zum Warmwerden.',subs:[
  {t:'mc',l:'a) In einer Reihenschaltung haben alle Widerstände …',o:['die gleiche Spannung','den gleichen Strom','die gleiche Leistung','den gleichen Leitwert'],ans:1,sol:'Reihenschaltung: ein einziger Strompfad, also überall derselbe Strom (Folie 144).'},
  {t:'mc',l:'b) In einer Parallelschaltung liegt an allen Widerständen …',o:['der gleiche Strom','die gleiche Spannung','die gleiche Leistung','der halbe Strom'],ans:1,sol:'Parallelschaltung: gleiche Spannung, der Strom teilt sich auf (Folie 148).'},
  {t:'num',l:r`c) Drei Widerstände mit je $30\,\Omega$ parallel`,lab:r`R_G =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:90,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_G=\frac{30\,\Omega}{3}=10\,\Omega$`},
  {t:'num',l:r`d) Leitwerte $G_1=2\,\text{mS}$ und $G_2=3\,\text{mS}$ parallel`,lab:r`G_G =`,ans:5,unit:'mS',q:'ein Leitwert',traps:[{v:1.2,m:'Bei Parallelschaltung addieren sich die Leitwerte direkt.'}],sol:r`$G_G=G_1+G_2=5\,\text{mS}$`}
 ]},
 {code:'WN10 + WN11 · Folie 146',text:r`Reihenschaltungen – wie groß sind Gesamtwiderstand und Gesamtleitwert?<br>**WN10:** $R_1=4{,}7\,\Omega$, $R_2=10\,\Omega$, $R_3=22\,\Omega$, $R_4=47\,\Omega$<br>**WN11:** $R_1=220\,\text{k}\Omega$, $R_2=10\,\Omega$, $R_3=2{,}2\,\text{M}\Omega$, $R_4=4{,}7\,\text{k}\Omega$`,subs:[
  {t:'num',l:'a) WN10: Gesamtwiderstand',lab:r`R_G =`,ans:83.7,unit:'Ω',q:'ein Widerstand',sol:r`$R_G=4{,}7+10+22+47=83{,}7\,\Omega$`},
  {t:'num',l:'b) WN10: Gesamtleitwert',lab:r`G_G =`,ans:11.947,unit:'mS',q:'ein Leitwert',sol:r`$G_G=\frac{1}{83{,}7\,\Omega}=11{,}95\,\text{mS}$`},
  {t:'num',l:'c) WN11: Gesamtwiderstand',lab:r`R_G =`,ans:2.42471,unit:'MΩ',q:'ein Widerstand',traps:[{v:0.22471,m:r`$2{,}2\,\text{M}\Omega=2200\,\text{k}\Omega$ – Vorsätze prüfen.`}],hints:['Alles auf denselben Vorsatz bringen, z. B. Ω.'],sol:r`$R_G=220\,000+10+2\,200\,000+4700=2\,424\,710\,\Omega\approx2{,}42\,\text{M}\Omega$`},
  {t:'num',l:'d) WN11: Gesamtleitwert',lab:r`G_G =`,ans:412.42,unit:'nS',q:'ein Leitwert',sol:r`$G_G=\frac{1}{2{,}4247\,\text{M}\Omega}=412\,\text{nS}$`}
 ]},
 {code:'WN12 + WN13 · Folie 146',text:r`Reihenschaltungen – wie groß sind Gesamtwiderstand und Gesamtleitwert?<br>**WN12:** $G_1=2{,}2\,\mu\text{S}$, $G_2=10\,\text{mS}$, $G_3=4{,}7\,\mu\text{S}$, $G_4=0{,}01\,\text{S}$<br>**WN13:** $G_1=4{,}5\cdot10^{-3}\,\text{S}$, $G_2=2{,}2\cdot10^{-3}\,\text{S}$, $R_3=100\,\Omega$, $R_4=1\,\text{k}\Omega$`,subs:[
  {t:'num',l:'a) WN12: Gesamtwiderstand',lab:r`R_G =`,ans:667.51,unit:'kΩ',q:'ein Widerstand',traps:[{v:0.049983,m:'Leitwerte direkt addieren gilt nur bei der Parallelschaltung.'}],hints:[r`Folie 145: $\frac{1}{G_G}=\sum\frac{1}{G_n}$ – oder jeden Leitwert in einen Widerstand umrechnen.`],sol:r`$R_n=\frac1{G_n}$: $454{,}5\,\text{k}\Omega+100\,\Omega+212{,}8\,\text{k}\Omega+100\,\Omega=667{,}5\,\text{k}\Omega$`},
  {t:'num',l:'b) WN12: Gesamtleitwert',lab:r`G_G =`,ans:1.4981,unit:'µS',q:'ein Leitwert',traps:[{v:20006.9,m:'Leitwerte direkt addieren gilt nur bei der Parallelschaltung.'}],sol:r`$G_G=\frac{1}{667{,}5\,\text{k}\Omega}=1{,}50\,\mu\text{S}$`},
  {t:'num',l:'c) WN13: Gesamtwiderstand',lab:r`R_G =`,ans:1776.77,unit:'Ω',q:'ein Widerstand',traps:[{v:1100.0067,m:r`$G_1$ und $G_2$ sind Leitwerte – erst in Widerstände umrechnen.`}],sol:r`$222{,}2+454{,}5+100+1000=1776{,}8\,\Omega\approx1{,}78\,\text{k}\Omega$`},
  {t:'num',l:'d) WN13: Gesamtleitwert',lab:r`G_G =`,ans:0.56282,unit:'mS',q:'ein Leitwert',sol:r`$G_G=\frac{1}{1776{,}8\,\Omega}=563\,\mu\text{S}$`}
 ]},
 {code:'WN20 · Folie 151',text:r`Zeige die Äquivalenz: $\frac{1}{R_G}=\frac{1}{R_1}+\frac{1}{R_2}\ \Leftrightarrow\ R_G=\ ?$<br><span class="sub">Statt des Beweises: Forme nach $R_G$ um und gib die Formel ein.</span>`,subs:[
  {t:'expr',l:r`Formel für $R_G$ (mit R1 und R2)`,lab:r`R_G =`,ans:'R1*R2/(R1+R2)',vars:['R1','R2'],ex:'R1+R2',hints:[r`Bring die rechte Seite auf einen gemeinsamen Nenner, dann Kehrwert.`],sol:r`$\frac{1}{R_1}+\frac{1}{R_2}=\frac{R_2+R_1}{R_1R_2}\Rightarrow R_G=\frac{R_1R_2}{R_1+R_2}$`}
 ]},
 {code:'WN21 + WN22 · Folie 151',text:r`Parallelschaltungen – wie groß sind Gesamtwiderstand und Gesamtleitwert?<br>**WN21:** $R_1=220\,\Omega$, $R_2=100\,\Omega$<br>**WN22:** $R_1=470\,\text{k}\Omega$, $R_2=980\,\text{k}\Omega$`,subs:[
  {t:'num',l:'a) WN21: Gesamtwiderstand',lab:r`R_G =`,ans:68.75,unit:'Ω',q:'ein Widerstand',traps:[{v:320,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_G=\frac{220\cdot100}{220+100}=68{,}75\,\Omega$`},
  {t:'num',l:'b) WN21: Gesamtleitwert',lab:r`G_G =`,ans:14.545,unit:'mS',q:'ein Leitwert',sol:r`$G_G=\frac{1}{220}+\frac{1}{100}=14{,}5\,\text{mS}$`},
  {t:'num',l:'c) WN22: Gesamtwiderstand',lab:r`R_G =`,ans:317.66,unit:'kΩ',q:'ein Widerstand',traps:[{v:1450,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_G=\frac{470\cdot980}{470+980}\,\text{k}\Omega=317{,}7\,\text{k}\Omega$; $G_G=3{,}15\,\mu\text{S}$`}
 ]},
 {code:'WN23 + WN24 · Folie 151',text:r`Parallelschaltungen – wie groß sind Gesamtwiderstand und Gesamtleitwert?<br>**WN23:** $R_1=220\,\text{k}\Omega$, $R_2=680\,\text{k}\Omega$, $R_3=1{,}1\,\text{M}\Omega$, $R_4=0{,}47\,\text{M}\Omega$<br>**WN24:** $R_1=10\,\Omega$, $R_2=20\,\Omega$, $R_3=30\,\Omega$, $R_4=40\,\Omega$, $R_5=50\,\Omega$`,subs:[
  {t:'num',l:'a) WN23: Gesamtleitwert',lab:r`G_G =`,ans:9.0528,unit:'µS',q:'ein Leitwert',sol:r`$G_G=4{,}545+1{,}471+0{,}909+2{,}128=9{,}05\,\mu\text{S}$`},
  {t:'num',l:'b) WN23: Gesamtwiderstand',lab:r`R_G =`,ans:110.46,unit:'kΩ',q:'ein Widerstand',traps:[{v:2470,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_G=\frac{1}{9{,}053\,\mu\text{S}}=110{,}5\,\text{k}\Omega$`},
  {t:'num',l:'c) WN24: Gesamtleitwert',lab:r`G_G =`,ans:228.33,unit:'mS',q:'ein Leitwert',sol:r`$G_G=100+50+33{,}3+25+20=228{,}3\,\text{mS}$`},
  {t:'num',l:'d) WN24: Gesamtwiderstand',lab:r`R_G =`,ans:4.3796,unit:'Ω',q:'ein Widerstand',traps:[{v:150,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_G=\frac{1}{228{,}3\,\text{mS}}=4{,}38\,\Omega$ – kleiner als der kleinste Einzelwiderstand`}
 ]}
]},
{id:'N10',kind:'back',code:'8.2.H',title:'Gemischte Schaltungen',fol:'152–157',qs:[
 {code:'Warm-up · Kopfrechnen',text:'Eine Konzeptfrage und zwei Kopfrechnungen zum Warmwerden.',subs:[
  {t:'mc',l:'a) Zwei Widerstände liegen parallel, wenn …',o:['sie nebeneinander gezeichnet sind','beide Anschlüsse jeweils an denselben zwei Knoten liegen','sie denselben Widerstandswert haben','zwischen ihnen keine Abzweigung ist'],ans:1,sol:'Parallel = beide Enden an denselben zwei Knoten. (Keine Abzweigung dazwischen = Reihe, Folie 144.)'},
  {t:'num',l:r`b) $10\,\Omega$ in Reihe mit ($20\,\Omega\parallel20\,\Omega$)`,lab:r`R_G =`,ans:20,unit:'Ω',q:'ein Widerstand',traps:[{v:50,m:'Die beiden 20-Ω-Widerstände liegen parallel.'}],sol:r`$10+10=20\,\Omega$`},
  {t:'num',l:r`c) ($10\,\Omega+10\,\Omega$) parallel zu $20\,\Omega$`,lab:r`R_G =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:40,m:'Das wäre alles in Reihe.'}],sol:r`$20\,\Omega\parallel20\,\Omega=10\,\Omega$`}
 ]},
 {code:'WN30 · Folie 153',text:r`Berechne den Ersatzwiderstand der Schaltung mit $R_1=1\,\Omega$, $R_2=2\,\Omega$, $R_3=3\,\Omega$, $R_4=4\,\Omega$.`,fig:()=>SV.wn30(),subs:[
  {t:'num',l:r`a) Zwischenergebnis: Ersatzwiderstand des rechten Teils`,lab:r`R_{234} =`,ans:0.92308,unit:'Ω',q:'ein Widerstand',traps:[{v:9,m:'Diese drei liegen nicht in Reihe.'}],sol:r`$R_{234}=\left(\frac12+\frac13+\frac14\right)^{-1}=\frac{12}{13}\,\Omega=0{,}923\,\Omega$`},
  {t:'num',l:'b) Ersatzwiderstand gesamt',lab:r`R_{ers} =`,ans:1.9231,unit:'Ω',q:'ein Widerstand',traps:[{v:10,m:'Das wäre alles in Reihe.'},{v:0.48,m:r`$R_1$ liegt in Reihe zum Rest.`}],sol:r`$R=1+0{,}923=1{,}92\,\Omega$`}
 ]},
 {code:'WN31 · Folie 153',text:r`Berechne den Ersatzwiderstand der Schaltung mit $R_1=100\,\Omega$, $R_2=150\,\Omega$, $R_3=250\,\Omega$, $R_4=120\,\Omega$, $R_5=240\,\Omega$, $R_6=360\,\Omega$.`,fig:()=>SV.wn31(),subs:[
  {t:'num',l:r`a) Zwischenergebnis: $R_2\parallel R_3$`,lab:r`R_{23} =`,ans:93.75,unit:'Ω',q:'ein Widerstand',traps:[{v:400,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_{23}=\frac{150\cdot250}{400}=93{,}75\,\Omega$`},
  {t:'num',l:r`b) Zwischenergebnis: Ersatz von $R_4$, $R_5$, $R_6$`,lab:r`R_{456} =`,ans:65.455,unit:'Ω',q:'ein Widerstand',traps:[{v:720,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_{456}=\left(\frac1{120}+\frac1{240}+\frac1{360}\right)^{-1}=65{,}45\,\Omega$`},
  {t:'num',l:'c) Ersatzwiderstand gesamt',lab:r`R_{ers} =`,ans:259.2,unit:'Ω',q:'ein Widerstand',sol:r`$R=100+93{,}75+65{,}45=259{,}2\,\Omega$`}
 ]},
 {code:'WN40 · Folie 154',text:r`Berechne den Ersatzwiderstand der Schaltung (zwischen den beiden Klemmen unten) mit $R_1=R_4=R_5=R_8=20\,\Omega$, $R_2=R_3=R_6=R_7=40\,\Omega$.`,fig:()=>SV.wn40(),subs:[
  {t:'num',l:r`a) Zwischenergebnis: $R_1\parallel R_2$`,lab:r`R_{12} =`,ans:13.333,unit:'Ω',q:'ein Widerstand',traps:[{v:60,m:'Das wäre die Reihenschaltung.'}],sol:r`$R_{12}=\frac{20\cdot40}{60}=13{,}33\,\Omega$ – die anderen drei Paare ergeben denselben Wert.`},
  {t:'num',l:r`b) Zwischenergebnis: Ersatzwiderstand des Weges über $R_1/R_2$, $R_5/R_6$ und $R_3/R_4$`,lab:r`R_\text{Weg} =`,ans:40,unit:'Ω',q:'ein Widerstand',sol:r`$3\cdot13{,}33=40\,\Omega$ (drei Paare in Reihe)`},
  {t:'num',l:'c) Ersatzwiderstand zwischen den Klemmen',lab:r`R_{ers} =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:53.333,m:r`Der lange Weg und das Paar $R_7/R_8$ liegen zwischen denselben zwei Knoten.`},{v:13.333,m:'Der lange Weg oben herum fehlt.'}],sol:r`$R=13{,}33\parallel40=\frac{13{,}33\cdot40}{53{,}33}=10\,\Omega$`}
 ]},
 {code:'WN50 · Folie 155',text:r`Berechne den Ersatzwiderstand zwischen den Klemmen A und B mit $R_1=1\,\Omega$, $R_2=2\,\Omega$, $R_3=3\,\Omega$, $R_4=4\,\Omega$, $R_5=5\,\Omega$, $R_6=6\,\Omega$.<br><span class="sub">Teil a) Umzeichnen – hier als Auswahlfrage.</span>`,fig:()=>SV.wn50(),subs:[
  {t:'mc',l:'a) Wie sind die sechs Widerstände zwischen A und B geschaltet?',o:['alle sechs parallel','alle sechs in Reihe','zwei Dreiergruppen in Reihe','als Brücke, nicht in Reihe/parallel zerlegbar'],ans:0,hints:['Verfolge den Rahmen außen herum und die Leitung durch A: Wie viele verschiedene Knoten gibt es?'],sol:'Der äußere Rahmen ist ein einziger Knoten (B), die Mittellinie durch A ebenfalls. Jeder Widerstand liegt zwischen diesen beiden → alle parallel.'},
  {t:'num',l:r`b) Ersatzwiderstand $R_{AB}$`,lab:r`R_{AB} =`,ans:0.40816,unit:'Ω',q:'ein Widerstand',traps:[{v:21,m:'Das wäre die Reihenschaltung.'}],sol:r`$\frac1{R_{AB}}=\frac11+\frac12+\frac13+\frac14+\frac15+\frac16=2{,}45\,\text{S}\Rightarrow R_{AB}=0{,}408\,\Omega$`}
 ]},
 {code:'WN60 · Folie 156',text:r`Berechne den Ersatzwiderstand $R_{AB}$ zwischen den Klemmen A und B: Netzwerk umzeichnen, Teilwiderstände ermitteln, zusammenfassen.<br><span class="sub">Im Skript stehen keine Zahlen – Werte von mir ergänzt:</span> $R_1=30\,\Omega$, $R_2=60\,\Omega$, $R_3=20\,\Omega$, $R_4=40\,\Omega$, $R_5=20\,\Omega$, $R_6=60\,\Omega$, $R_7=40\,\Omega$.`,fig:()=>SV.wn60(),subs:[
  {t:'mc',l:r`a) Wie sind $R_1$, $R_2$ und $R_3$ zueinander geschaltet?`,o:['alle drei parallel',r`$R_1\parallel R_2$, dazu $R_3$ in Reihe`,'alle drei in Reihe',r`$R_3$ liegt parallel zu $R_7$`],ans:0,hints:[r`Wo endet $R_3$ unten? Folge der Leitung zurück nach A.`],sol:r`$R_3$ führt unten über die untere Leitung zurück zu A – alle drei liegen zwischen A und dem Knoten rechts von $R_1$/$R_2$.`},
  {t:'num',l:r`b) Teilwiderstand von $R_1$, $R_2$, $R_3$`,lab:r`R_{123} =`,ans:10,unit:'Ω',q:'ein Widerstand',traps:[{v:40,m:r`$R_3$ liegt nicht in Reihe.`},{v:110,m:'Das wäre die Reihenschaltung.'}],sol:r`$\left(\frac1{30}+\frac1{60}+\frac1{20}\right)^{-1}=10\,\Omega$`},
  {t:'num',l:r`c) Teilwiderstand von $R_4$, $R_5$, $R_6$`,lab:r`R_{456} =`,ans:30,unit:'Ω',q:'ein Widerstand',traps:[{v:120,m:r`$R_6$ liegt nicht in Reihe zu $R_4$, $R_5$.`},{v:10.909,m:r`$R_4$ und $R_5$ liegen in Reihe.`}],sol:r`$(R_4+R_5)\parallel R_6=60\parallel60=30\,\Omega$`},
  {t:'num',l:r`d) Ersatzwiderstand $R_{AB}$`,lab:r`R_{AB} =`,ans:20,unit:'Ω',q:'ein Widerstand',traps:[{v:40,m:r`$R_7$ fehlt noch.`},{v:80,m:r`$R_7$ liegt nicht in Reihe.`}],sol:r`$R_{AB}=(10+30)\parallel R_7=40\parallel40=20\,\Omega$`}
 ]},
 {code:'WN70 · Folie 157',text:r`Berechne den Ersatzwiderstand $R_{AB}$ zwischen den Klemmen A und B.<br><span class="sub">Im Skript stehen keine Zahlen – Werte von mir ergänzt:</span> $R_1=20\,\Omega$, $R_2=40\,\Omega$, $R_3=20\,\Omega$, $R_4=30\,\Omega$, $R_5=60\,\Omega$, $R_6=60\,\Omega$, $R_7=20\,\Omega$, $R_8=40\,\Omega$.`,fig:()=>SV.wn70(),subs:[
  {t:'num',l:r`a) Teilwiderstand zwischen A und dem mittleren Knoten`,lab:r`R_\text{oben} =`,ans:15,unit:'Ω',q:'ein Widerstand',traps:[{v:80,m:r`$R_1$–$R_2$ und $R_4\parallel R_5$ liegen zwischen denselben zwei Knoten.`},{v:60,m:r`$R_4$ und $R_5$ gehören auch dazu.`}],sol:r`$(R_1+R_2)\parallel R_4\parallel R_5=60\parallel30\parallel60=15\,\Omega$`},
  {t:'num',l:'b) Teilwiderstand zwischen dem mittleren Knoten und B',lab:r`R_\text{unten} =`,ans:12,unit:'Ω',q:'ein Widerstand',traps:[{v:48.571,m:r`$R_7$ und $R_8$ bilden zusammen **einen** Zweig.`},{v:8.5714,m:r`$R_8$ fehlt.`}],sol:r`$R_3\parallel R_6\parallel(R_7+R_8)=20\parallel60\parallel60=12\,\Omega$`},
  {t:'num',l:r`c) Ersatzwiderstand $R_{AB}$`,lab:r`R_{AB} =`,ans:27,unit:'Ω',q:'ein Widerstand',sol:r`$R_{AB}=15+12=27\,\Omega$`}
 ]}
]}
],{goal:{date:'2026-12-30T23:59:00+01:00',label:'Aufholziel: alles bis 30.12.'}});
}
