/* GET 1 – Schaltungs-Zeichnungen (SVG-Helfer SV.*). Neue Bilder nur per SV.xyz=… am Ende anhängen. */
/* ---------- Schaltungs-Zeichnungen ---------- */
const SV={
 lab(x,y,t,s,c){return `<text x="${x}" y="${y}" font-family="Georgia,serif" font-style="italic" font-size="17" fill="${c||'#1d2125'}" text-anchor="middle">${t}<tspan dy="5" font-size="12">${s}</tspan></text>`},
 rh(x,y,s,c){return `<rect x="${x-26}" y="${y-10}" width="52" height="20" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.lab(x-2,y+5,'R',s,c)},
 rv(x,y,s,c){return `<rect x="${x-10}" y="${y-26}" width="20" height="52" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.lab(x-1,y+5,'R',s,c)},
 dot(x,y){return `<circle cx="${x}" cy="${y}" r="4" fill="#1d2125"/>`},
 term(x,y,t){return `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/><text x="${x}" y="${y-12}" font-family="Georgia,serif" font-size="17" text-anchor="middle" fill="#1f4e8c">${t}</text>`},
 w(d){return `<path d="${d}" fill="none" stroke="#1d2125" stroke-width="2"/>`},
 nl(x,y,t){return `<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="16" font-weight="bold" fill="#c96d18" text-anchor="middle">${t}</text><circle cx="${x}" cy="${y}" r="0"/>`},
 bridge(mode){
  let s=`<svg viewBox="0 0 380 180" width="380">`;
  s+=SV.w('M26 90H55M55 40V140M55 40H84M136 40H220H244M296 40H330V140H296M244 140H220H136M84 140H55M330 90H354M190 40V64M190 116V140');
  s+=SV.rh(110,40,'1')+SV.rh(270,40,'4')+SV.rh(110,140,'2')+SV.rh(270,140,'5')+SV.rv(190,90,'3');
  s+=SV.dot(55,90)+SV.dot(190,40)+SV.dot(190,140)+SV.dot(330,90)+SV.term(20,90,'A')+SV.term(360,90,'B');
  if(mode==='d')s+=`<circle cx="55" cy="90" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/><circle cx="190" cy="40" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/><circle cx="190" cy="140" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/>`+SV.nl(42,120,'X')+SV.nl(190,22,'Y')+SV.nl(190,166,'Z');
  if(mode==='s')s+=`<circle cx="55" cy="90" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/><circle cx="330" cy="90" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/><circle cx="190" cy="140" r="6" fill="#fdeedd" stroke="#c96d18" stroke-width="2"/>`+SV.nl(42,120,'X')+SV.nl(344,120,'Y')+SV.nl(190,166,'Z');
  return s+'</svg>'},
 wn100(){
  let s=`<svg viewBox="0 0 430 205" width="430">`;
  s+=SV.w('M26 105H60M60 32V175M60 32H110M162 32H232H300M352 32H385V175M385 105H404M232 32V97M150 97H168M212 97H250M294 97H312M150 97V175M312 97V175M60 175H88M140 175H150H205M257 175H312H330M382 175H385');
  s+=SV.rh(136,32,'1')+SV.rh(326,32,'2')+SV.rh(190,97,'3')+SV.rh(272,97,'4')+SV.rh(114,175,'5')+SV.rh(231,175,'6')+SV.rh(356,175,'7');
  s+=SV.dot(60,105)+SV.dot(232,32)+SV.dot(232,97)+SV.dot(150,175)+SV.dot(312,175)+SV.dot(385,105)+SV.term(20,105,'A')+SV.term(410,105,'B');
  s+=SV.nl(244,24,'T')+SV.nl(150,198,'P')+SV.nl(312,198,'Q');
  return s+'</svg>'},
 st20(){let s=`<svg viewBox="0 0 380 100" width="380">`+SV.w('M20 75H66M118 75H166M218 75H266M318 75H362M40 75V38M142 75V38M242 75V38M342 75V38');
  s+=SV.rh(92,75,'1')+SV.rh(192,75,'2')+SV.rh(292,75,'3');[[40,'A'],[142,'B'],[242,'C'],[342,'D']].forEach(([x,t])=>s+=SV.dot(x,75)+SV.term(x,32,t));return s+'</svg>'},
 st40(){let s=`<svg viewBox="0 0 450 100" width="450">`+SV.w('M14 75H62M98 75H159M211 75H254M306 75H349M401 75H440M30 75V38M130 75V38M230 75V38M330 75V38M425 75V38');
  s+=`<circle cx="80" cy="75" r="18" fill="#fff" stroke="#1d2125" stroke-width="2"/><text x="80" y="81" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="16">V</text>`;
  s+=SV.rh(185,75,'1')+SV.rh(280,75,'2')+SV.rh(375,75,'3');[[30,'A'],[130,'B'],[230,'C'],[330,'D'],[425,'E']].forEach(([x,t])=>s+=SV.dot(x,75)+SV.term(x,32,t));return s+'</svg>'},
 st50(){const one=(o,short,lab)=>{let s=SV.w(`M${o+40} 72V30H${o+120}V34M${o+120} 86V94M${o+40} 108V150H${o+120}V146`);
   s+=`<circle cx="${o+40}" cy="90" r="18" fill="#fff" stroke="#1d2125" stroke-width="2"/><path d="M${o+40} 72V108" stroke="#1d2125" stroke-width="2"/><text x="${o+12}" y="95" font-family="Georgia,serif" font-style="italic" font-size="16" text-anchor="middle">U</text>`;
   s+=SV.rv(o+120,60,'1')+SV.rv(o+120,120,'2')+SV.dot(o+120,90)+SV.dot(o+120,150)+SV.w(`M${o+120} 90H${o+175}M${o+120} 150H${o+175}`);
   s+=short?SV.w(`M${o+175} 90V150`)+`<text x="${o+190}" y="125" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#c0392b">I<tspan dy="4" font-size="11">K</tspan></text>`:`<circle cx="${o+175}" cy="90" r="5" fill="#fff" stroke="#1d2125" stroke-width="2"/><circle cx="${o+175}" cy="150" r="5" fill="#fff" stroke="#1d2125" stroke-width="2"/><text x="${o+192}" y="125" font-family="Georgia,serif" font-style="italic" font-size="15">U<tspan dy="4" font-size="11">2</tspan></text>`;
   return s+`<text x="${o+8}" y="168" font-size="15" font-family="Roboto,sans-serif">${lab}</text>`};
  return `<svg viewBox="0 0 440 176" width="440">${one(0,false,'a)')+one(225,true,'b)')}</svg>`},
 tri(star){
  const X=[160,22],Y=[290,215],Z=[30,215];let s=`<svg viewBox="0 0 320 240" width="320">`;
  const rr=(a,b,lab,sub)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;let k=ang>90||ang<-90?ang+180:ang;
   return SV.w(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`)+`<g transform="translate(${mx} ${my}) rotate(${k})"><rect x="-26" y="-10" width="52" height="20" fill="#fff" stroke="#1d2125" stroke-width="2"/>${SV.lab(-2,5,lab,sub)}</g>`};
  if(!star){s+=rr(X,Y,'R','XY')+rr(Y,Z,'R','YZ')+rr(Z,X,'R','XZ')}
  else{const C=[160,145];s+=rr(X,C,'R','X')+rr(C,Y,'R','Y')+rr(C,Z,'R','Z')+SV.dot(C[0],C[1])}
  s+=SV.term(X[0],X[1]+2,'')+SV.term(Y[0],Y[1],'')+SV.term(Z[0],Z[1],'');
  s+=SV.nl(X[0]+22,X[1]+8,'X')+SV.nl(Y[0]+2,Y[1]-16,'Y')+SV.nl(Z[0]-2,Z[1]-16,'Z');
  return s+'</svg>'}
};
/* ---- Erweiterungen Paket 2 ---- */
SV.vsrc=(x,y,lab)=>`<circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="#1d2125" stroke-width="2"/><path d="M${x} ${y-18}V${y+18}" stroke="#1d2125" stroke-width="2"/><text x="${x-34}" y="${y+5}" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#1f4e8c" text-anchor="middle">${lab||'U'}<tspan dy="4" font-size="11">q</tspan></text>`;
SV.isrc=(x,y,lab)=>`<circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="#1d2125" stroke-width="2"/><path d="M${x-18} ${y}H${x+18}" stroke="#1d2125" stroke-width="2"/><text x="${x+34}" y="${y+5}" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#c0392b" text-anchor="middle">${lab||'I'}<tspan dy="4" font-size="11">q</tspan></text>`;
SV.knotA=()=>{let s=`<svg viewBox="0 0 320 130" width="320">`+SV.w('M20 65H300M90 65V115M130 65L100 20M130 65L160 20M170 65V110M235 65V15');
 [90,130,170,235].forEach(x=>s+=SV.dot(x,65));return s+'</svg>'};
SV.knotB=()=>{let s=`<svg viewBox="0 0 340 130" width="340">`+SV.w('M15 65H118M182 65H330M50 20V115M80 20V115M245 20V65M285 20V65M285 65L255 112M285 65L315 112');
 s+=`<rect x="118" y="55" width="64" height="20" fill="#fff" stroke="#1d2125" stroke-width="2.5"/>`;[50,80,245,285].forEach(x=>s+=SV.dot(x,65));return s+'</svg>'};
SV.net50=()=>{let s=`<svg viewBox="0 0 480 190" width="480">`+SV.w('M60 40H199M251 40H339M391 40H430V82M430 118V160H391M339 160H60V118M60 82V40M160 40V74M160 126V160M300 40V74M300 126V160');
 s+=SV.vsrc(60,100)+SV.isrc(430,100)+SV.rh(225,40,'1')+SV.rh(365,40,'2')+SV.rh(365,160,'5')+SV.rv(160,100,'3')+SV.rv(300,100,'4');
 [[160,40],[300,40],[160,160],[300,160]].forEach(([x,y])=>s+=SV.dot(x,y));return s+'</svg>'};
SV.st60=()=>{let s=`<svg viewBox="0 0 400 190" width="400">`+SV.w('M60 40H199M251 40H330V82M330 118V160H60V126M60 74V40M160 40V46M160 98V104M160 156V160');
 s+=SV.rv(60,100,'4')+SV.rh(225,40,'1')+SV.rv(160,72,'2')+SV.rv(160,130,'3')+SV.vsrc(330,100).replace('x="296"','x="366"');
 s+=SV.dot(160,40)+SV.dot(160,160)+`<path d="M190 108V152M184 144L190 154L196 144" fill="none" stroke="#1f4e8c" stroke-width="2"/><text x="210" y="135" font-family="Georgia,serif" font-style="italic" font-size="15" fill="#1f4e8c">U<tspan dy="4" font-size="11">R3</tspan></text>`;
 return s+'</svg>'};
/* ---- Erweiterungen Paket 2b (Kirchhoff, Widerstandsnetzwerke) ---- */
SV.tx=(x,y,t,s,c,a,fs)=>`<text x="${x}" y="${y}" font-family="Roboto,Arial,sans-serif" font-size="${fs||14}" fill="${c||'#1d2125'}" text-anchor="${a||'middle'}">${t}${s?`<tspan dy="4" font-size="${(fs||14)-4}">${s}</tspan>`:''}</text>`;
SV.ar=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),L=9,b=0.45;c=c||'#e0261b';
 return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y2}L${(x2-L*Math.cos(a-b)).toFixed(1)} ${(y2-L*Math.sin(a-b)).toFixed(1)}L${(x2-L*Math.cos(a+b)).toFixed(1)} ${(y2-L*Math.sin(a+b)).toFixed(1)}Z" fill="${c}"/>`};
SV.ps=(x,y)=>`<circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="#1d2125" stroke-width="2"/>`;
SV.G='#1e8a3a';SV.B='#1f4ec8';
SV.ph=(x1,x2,y,s1,s2)=>{const a=x1+22,b=x2-22,m=(x1+x2)/2;return SV.w(`M${x1} ${y}H${a}M${a} ${y-18}V${y+18}M${b} ${y-18}V${y+18}M${b} ${y}H${x2}M${a} ${y-18}H${m-26}M${m+26} ${y-18}H${b}M${a} ${y+18}H${m-26}M${m+26} ${y+18}H${b}`)+SV.rh(m,y-18,s1)+SV.rh(m,y+18,s2)+SV.dot(a,y)+SV.dot(b,y)};
SV.pv=(x,y1,y2,s1,s2)=>{const a=y1+22,b=y2-22,m=(y1+y2)/2;return SV.w(`M${x} ${y1}V${a}M${x-22} ${a}H${x+22}M${x-22} ${b}H${x+22}M${x} ${b}V${y2}M${x-22} ${a}V${m-26}M${x-22} ${m+26}V${b}M${x+22} ${a}V${m-26}M${x+22} ${m+26}V${b}`)+SV.rv(x-22,m,s1)+SV.rv(x+22,m,s2)+SV.dot(x,a)+SV.dot(x,b)};
SV.kn130=()=>{let s=`<svg viewBox="0 0 260 170" width="260">`+SV.w('M130 15V155M50 85H210')+SV.dot(130,85);
 s+=SV.ar(130,25,130,55)+SV.tx(150,38,'I','1','#e0261b','start',17)+SV.ar(165,85,200,85)+SV.tx(185,72,'I','2','#e0261b','middle',17)+SV.ar(130,148,130,115)+SV.tx(150,145,'I','3','#e0261b','start',17)+SV.ar(60,85,95,85)+SV.tx(75,72,'I','4','#e0261b','middle',17);
 return s+'</svg>'};
SV.gk10=()=>{const K={1:[200,30],2:[350,100],3:[190,170],4:[40,110]};let s=`<svg viewBox="0 0 400 200" width="400">`;
 [[1,2],[2,3],[3,4],[4,1],[1,3],[2,4]].forEach(([a,b])=>s+=SV.w(`M${K[a][0]} ${K[a][1]}L${K[b][0]} ${K[b][1]}`));
 const arr=(a,b,f,lab,dx,dy)=>{const[x1,y1]=K[a],[x2,y2]=K[b],px=x1+(x2-x1)*f,py=y1+(y2-y1)*f,L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L*14,uy=(y2-y1)/L*14;
  return SV.ar(px-ux,py-uy,px+ux,py+uy)+SV.tx(px+dx,py+dy,'I',lab,'#e0261b','middle',16)};
 s+=arr(4,1,.55,'1',-8,-12)+arr(1,2,.55,'2',6,-12)+arr(2,3,.5,'3',14,18)+arr(3,4,.5,'4',-8,22)+arr(1,3,.25,'5',-16,2)+arr(2,4,.3,'6',4,-12);
 [[1,0,-10],[2,22,5],[3,0,26],[4,-22,5]].forEach(([k,dx,dy])=>s+=SV.dot(K[k][0],K[k][1])+SV.tx(K[k][0]+dx,K[k][1]+dy,'K',k,'#1d2125','middle',16));
 return s+'</svg>'};
SV.gk20=()=>{let s=`<svg viewBox="0 0 400 210" width="400">`+SV.w('M40 92V40H380V180H40V128M150 40V74M150 126V180M260 40V74M260 126V180M380 74V40M380 126V180');
 s+=SV.ps(40,110)+SV.ar(68,90,68,135,SV.G)+SV.tx(76,118,'U','Batt',SV.G,'start',15)+SV.rv(150,100,'1')+SV.rv(260,100,'2')+SV.rv(380,100,'3');
 [[150,40],[260,40],[150,180],[260,180]].forEach(([x,y])=>s+=SV.dot(x,y));
 s+=SV.ar(85,40,108,40)+SV.tx(97,30,'I','1','#e0261b')+SV.ar(195,40,218,40)+SV.tx(207,30,'I','3','#e0261b');
 [[150,'2'],[260,'4'],[380,'5']].forEach(([x,k])=>s+=SV.ar(x,46,x,68)+SV.tx(x+8,62,'I',k,'#e0261b','start'));
 return s+'</svg>'};
SV.gk30=()=>{let s=`<svg viewBox="0 0 470 230" width="470">`+SV.w('M40 97V30H420V84M40 133V210H420V136M180 30V90M140 90H230M140 90V124M140 176V210M230 90V124M230 176V210M330 30V124M330 176V210');
 s+=SV.ps(40,115)+SV.ar(70,95,70,140,SV.G)+SV.tx(78,124,'100 V','',SV.G,'start')+SV.rv(140,150,'')+SV.rv(230,150,'')+SV.rv(330,150,'')+SV.rv(420,110,'');
 s+=SV.tx(156,155,'5 kΩ','','#1d2125','start',13)+SV.tx(246,155,'4 kΩ','','#1d2125','start',13)+SV.tx(346,155,'2 kΩ','','#1d2125','start',13)+SV.tx(436,115,'1 kΩ','','#1d2125','start',13);
 [[180,30],[330,30],[180,90],[140,210],[230,210],[330,210]].forEach(([x,y])=>s+=SV.dot(x,y));
 s+=SV.ar(95,30,118,30)+SV.tx(107,22,'I','','#e0261b')+SV.ar(245,30,268,30)+SV.tx(257,22,'I','3','#e0261b')+SV.ar(180,40,180,70)+SV.tx(188,62,'I','6','#e0261b','start');
 [[140,'5'],[230,'4'],[330,'2']].forEach(([x,k])=>s+=SV.ar(x,96,x,118)+SV.tx(x+8,112,'I',k,'#e0261b','start'));
 s+=SV.ar(420,40,420,62)+SV.tx(428,56,'I','1','#e0261b','start');
 return s.replace(/>R<tspan dy="5" font-size="12"><\/tspan>/g,'><tspan></tspan>')+'</svg>'};
SV.gk40=()=>{let s=`<svg viewBox="0 0 360 240" width="360">`+SV.w('M60 67V40H154M206 40H300V64M300 116V142M300 178V205H60V186M60 134V103');
 s+=SV.ps(60,85)+SV.ps(300,160)+SV.rh(180,40,'1')+SV.rv(300,90,'2')+SV.rv(60,160,'3');
 s+=SV.ar(100,40,124,40)+SV.tx(110,30,'I','','#e0261b')+SV.ar(160,60,200,60,SV.G)+SV.tx(180,80,'U','R1',SV.G)+SV.ar(275,70,275,110,SV.G)+SV.tx(268,95,'U','R2',SV.G,'end')+SV.ar(325,140,325,185,SV.G)+SV.tx(333,167,'U','2',SV.G,'start');
 s+=SV.ar(88,65,88,110,SV.G)+SV.tx(96,92,'U','1',SV.G,'start')+SV.ar(88,180,88,140,SV.G)+SV.tx(96,166,'U','R3',SV.G,'start');
 s+=`<path d="M185 92A42 42 0 1 1 152 160" fill="none" stroke="${SV.B}" stroke-width="2.5"/>`+SV.ar(160,166,147,152,SV.B)+SV.tx(186,142,'Masche','',SV.B,'middle',15);
 return s+'</svg>'};
SV.gk50=()=>{let s=`<svg viewBox="0 0 410 220" width="410">`+SV.w('M60 102V40H154M206 40H300V102M300 138V190H206M154 190H60V138');
 s+=SV.ps(60,120)+SV.ps(300,120)+SV.rh(180,40,'1')+SV.rh(180,190,'2')+SV.tx(180,72,'R','1','#1d2125','middle',14).replace('</text>',' = 2 Ω</text>').replace(/<tspan dy="4" font-size="10">1<\/tspan> = 2 Ω/,'<tspan dy="4" font-size="10">1</tspan><tspan dy="-4"> = 2 Ω</tspan>');
 s+=SV.tx(180,170,'R','2','#1d2125','middle',14).replace(/<tspan dy="4" font-size="10">2<\/tspan>/,'<tspan dy="4" font-size="10">2</tspan><tspan dy="-4"> = 3 Ω</tspan>');
 s+=SV.ar(95,40,120,40)+SV.tx(107,30,'I','','#e0261b')+SV.ar(90,98,90,143,SV.G)+SV.tx(98,126,'U','1',SV.G,'start').replace(/1<\/tspan>/,'1</tspan><tspan dy="-4"> = 15 V</tspan>')+SV.ar(330,98,330,143,SV.G)+SV.tx(338,126,'U','2',SV.G,'start').replace(/2<\/tspan>/,'2</tspan><tspan dy="-4"> = 5 V</tspan>');
 return s+'</svg>'};
SV.gk60=()=>{const T=30,M=125,Bo=220;let s=`<svg viewBox="0 0 450 250" width="450">`;
 s+=SV.w(`M40 ${T}H430M40 ${M}H430M40 ${Bo}H430M40 ${T}V${(T+M)/2-18}M40 ${(T+M)/2+18}V${M}M40 ${M}V${(M+Bo)/2-18}M40 ${(M+Bo)/2+18}V${Bo}`);
 s+=SV.ps(40,(T+M)/2)+SV.ps(40,(M+Bo)/2)+SV.ar(68,55,68,100,SV.G)+SV.tx(76,82,'U','1',SV.G,'start')+SV.ar(68,150,68,195,SV.G)+SV.tx(76,177,'U','2',SV.G,'start');
 s+=SV.ar(95,T,118,T)+SV.tx(106,T+18,'I','1','#e0261b')+SV.ar(95,M,118,M)+SV.tx(106,M+18,'I','2','#e0261b')+SV.ar(95,Bo,118,Bo)+SV.tx(106,Bo+18,'I','3','#e0261b');
 const R=(x,y1,y2,k,c)=>{const m=c||(y1+y2)/2;return SV.w(`M${x} ${y1}V${m-26}M${x} ${m+26}V${y2}`)+SV.rv(x,m,k)+SV.ar(x,Math.max(y1+4,m-52),x,m-30)+SV.tx(x+8,m-34,'I','R'+k,'#e0261b','start',13)};
 s+=R(180,T,Bo,'1',(M+Bo)/2+12)+R(250,M,Bo,'2')+R(320,T,M,'3')+R(320,M,Bo,'4')+R(400,T,Bo,'5',(T+M)/2+6);
 [[180,T],[250,M],[320,T],[320,M],[400,T],[180,Bo],[250,Bo],[320,Bo],[400,Bo],[40,M]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+'</svg>'};
SV.gk70=()=>{const T=35,M=140,Bo=235;let s=`<svg viewBox="0 0 500 260" width="500">`;
 s+=SV.w(`M40 ${M}V${(M+Bo)/2-18}M40 ${(M+Bo)/2+18}V${Bo}H450V${T}H110V${Bo}M40 ${M}H330V${Bo}M190 ${T}V${(T+M)/2-18}M190 ${(T+M)/2+18}V${M}M270 ${M}V${Bo}M390 ${T}V${Bo}`);
 s=s.replace(`M110 ${Bo}`,`M110 ${Bo}`);
 s+=SV.ps(40,(M+Bo)/2)+SV.ar(68,165,68,210,SV.G)+SV.tx(76,192,'U','1',SV.G,'start')+SV.ps(190,(T+M)/2)+SV.ar(218,65,218,110,SV.G)+SV.tx(226,92,'U','2',SV.G,'start');
 s+=SV.ar(190,62,190,42)+SV.tx(198,52,'I','Batt2','#e0261b','start',13)+SV.ar(55,M,78,M)+SV.tx(66,M-10,'I','Batt1','#e0261b','middle',13)+SV.ar(225,M,248,M)+SV.tx(236,M+18,'I','2','#e0261b');
 const R=(x,y1,y2,k)=>{const m=(y1+y2)/2+(y1===T?40:0);return SV.rv(x,m,k)+SV.ar(x,y1===T?m-52:y1+4,x,m-30)+SV.tx(x+8,m-34,'I','R'+k,'#e0261b','start',13)};
 s+=R(110,M,Bo,'1')+R(270,M,Bo,'2')+R(330,M,Bo,'3')+R(390,T,Bo,'4')+R(450,T,Bo,'5');
 [[190,T],[390,T],[190,M],[270,M],[110,Bo],[270,Bo],[330,Bo],[390,Bo]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+'</svg>'};
SV.wn30=()=>{let s=`<svg viewBox="0 0 330 130" width="330">`+SV.w('M26 65H54M106 65H130M270 65H300')+SV.rh(80,65,'1');
 s+=SV.w('M130 25V105M270 25V105M130 25H174M226 25H270M130 65H174M226 65H270M130 105H174M226 105H270')+SV.rh(200,25,'2')+SV.rh(200,65,'3')+SV.rh(200,105,'4')+SV.dot(130,65)+SV.dot(270,65)+SV.term(20,65,'')+SV.term(306,65,'');
 return s+'</svg>'};
SV.wn31=()=>{let s=`<svg viewBox="0 0 470 140" width="470">`+SV.w('M26 70H44M96 70H120M120 40V100M120 40H158M210 40H240M120 100H158M210 100H240M240 40V100M240 70H280M280 25V115M280 25H318M370 25H400M280 70H318M370 70H400M280 115H318M370 115H400M400 25V115M400 70H440');
 s+=SV.rh(70,70,'1')+SV.rh(184,40,'2')+SV.rh(184,100,'3')+SV.rh(344,25,'4')+SV.rh(344,70,'5')+SV.rh(344,115,'6');
 [[120,70],[240,70],[280,70],[400,70]].forEach(([x,y])=>s+=SV.dot(x,y));return s+SV.term(20,70,'')+SV.term(446,70,'')+'</svg>'};
SV.wn40=()=>{const L=70,Rr=330,T=60,Bo=200;let s=`<svg viewBox="0 0 400 270" width="400">`;
 s+=SV.ph(L,Rr,T,'5','6')+SV.ph(L,Rr,Bo,'7','8')+SV.pv(L,T,Bo,'1','2')+SV.pv(Rr,T,Bo,'3','4');
 s+=SV.w(`M${L} ${Bo}V245M${Rr} ${Bo}V245`)+[[L,T],[Rr,T],[L,Bo],[Rr,Bo]].map(([x,y])=>SV.dot(x,y)).join('');
 s+=`<circle cx="${L}" cy="251" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/><circle cx="${Rr}" cy="251" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.tx(L-18,256,'A','','#1f4e8c','middle',16)+SV.tx(Rr+18,256,'B','','#1f4e8c','middle',16);
 return s+'</svg>'};
SV.wn50=()=>{let s=`<svg viewBox="0 0 400 320" width="400">`+SV.w('M40 20H360V300H40ZM40 160H74M126 160H274M326 160H360M170 20V54M170 106V214M170 266V300M230 20V54M230 106V214M230 266V300');
 s+=SV.rh(100,160,'6')+SV.rh(300,160,'3')+SV.rv(170,80,'1')+SV.rv(230,80,'2')+SV.rv(170,240,'5')+SV.rv(230,240,'4');
 [[170,20],[230,20],[40,160],[170,160],[230,160],[360,160],[170,300],[230,300]].forEach(([x,y])=>s+=SV.dot(x,y));
 s+=`<circle cx="200" cy="160" r="5" fill="#fff" stroke="#1d2125" stroke-width="2"/><circle cx="200" cy="300" r="5" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.tx(200,182,'A','','#1f4e8c','middle',16)+SV.tx(200,318,'B','','#1f4e8c','middle',16);
 return s+'</svg>'};
SV.wn60=()=>{let s=`<svg viewBox="0 0 600 290" width="600">`+SV.w('M26 150H80M80 30V260M80 30H139M191 30H250M80 80H139M191 80H250M250 30V144M250 196V260M250 55H300M300 55H364M416 55H454M506 55H545V260M300 55V165H394M446 165H500V260M80 260H349M401 260H545M545 150H574');
 s+=SV.rh(165,30,'1')+SV.rh(165,80,'2')+SV.rv(250,170,'3')+SV.rh(390,55,'4')+SV.rh(480,55,'5')+SV.rh(420,165,'6')+SV.rh(375,260,'7');
 [[80,80],[80,150],[250,55],[250,80],[300,55],[250,260],[500,260],[545,150]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+SV.term(20,150,'A')+SV.term(580,150,'B')+'</svg>'};
SV.wn70=()=>{let s=`<svg viewBox="0 0 470 370" width="470">`+SV.w('M26 30H280V65M120 30V54M120 106V124M120 176V220M240 65H320M240 65V84M240 136V160M320 65V84M320 136V160M240 160H320M280 160V220M120 220H334M386 220H430V254M430 306V340M26 340H430M120 220V254M120 306V340M280 220V254M280 306V340');
 s+=SV.rv(120,80,'1')+SV.rv(120,150,'2')+SV.rv(240,110,'4')+SV.rv(320,110,'5')+SV.rv(120,280,'3')+SV.rv(280,280,'6')+SV.rh(360,220,'7')+SV.rv(430,280,'8');
 [[120,30],[280,65],[280,160],[120,220],[280,220],[120,340],[280,340]].forEach(([x,y])=>s+=SV.dot(x,y));
 s+=`<circle cx="20" cy="30" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/><circle cx="20" cy="340" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.tx(20,16,'A','','#1f4e8c','middle',16)+SV.tx(20,362,'B','','#1f4e8c','middle',16);
 return s+'</svg>'};
/* ---- Paket R05/R06: Quellen-Verschaltung, Überlagerung ---- */
SV.q=(x,y,k,o)=>{const along=(k==='U')===(o==='v');return SV.ps(x,y)+SV.w(along?`M${x} ${y-18}V${y+18}`:`M${x-18} ${y}H${x+18}`)};
SV.pm=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Roboto,Arial,sans-serif" font-size="16" fill="#1d2125" text-anchor="middle">${t}</text>`;
SV.kl=(x,y,t,dy)=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#1d2125" stroke-width="2"/>`+SV.tx(x+(dy?0:16),y+(dy||5),t,'','#1f4e8c',dy?'middle':'start',16);
SV.sq50=()=>{let s=`<svg viewBox="0 0 420 210" width="420">`+SV.w('M60 40H374M60 170H374M60 40V87M60 123V170M140 40V79M140 131V170M230 40V87M230 123V170M310 40V79M310 131V170');
 s+=SV.q(60,105,'I','v')+SV.pm(38,86,'+')+SV.pm(38,132,'−')+SV.tx(22,110,'I','q1','#c0392b')+SV.rv(140,105,'1');
 s+=SV.q(230,105,'I','v')+SV.pm(208,86,'+')+SV.pm(208,132,'−')+SV.tx(192,110,'I','q2','#c0392b')+SV.rv(310,105,'2');
 [[140,40],[230,40],[310,40],[140,170],[230,170],[310,170]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+SV.kl(380,40,'A',22)+SV.kl(380,170,'B',-14)+'</svg>'};
SV.sq60=()=>{let s=`<svg viewBox="0 0 430 230" width="430">`+SV.w('M60 40H384M60 190H384M60 40V97M60 133V190M150 40V60M150 96V119M150 171V190M240 40V97M240 133V190M320 40V89M320 141V190');
 s+=SV.q(60,115,'I','v')+SV.pm(38,96,'+')+SV.pm(38,142,'−')+SV.tx(22,120,'I','q1','#c0392b');
 s+=SV.q(150,78,'U','v')+SV.pm(128,58,'+')+SV.pm(128,106,'−')+SV.tx(108,83,'U','q2',SV.G)+SV.rv(150,145,'1');
 s+=SV.q(240,115,'I','v')+SV.pm(218,96,'+')+SV.pm(218,142,'−')+SV.tx(202,120,'I','q3','#c0392b')+SV.rv(320,115,'2');
 [[150,40],[240,40],[320,40],[150,190],[240,190],[320,190]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+SV.kl(390,40,'A',22)+SV.kl(390,190,'B',-14)+'</svg>'};
SV.sq70=()=>{let s=`<svg viewBox="0 0 430 290" width="430">`;const br=(y,n,left)=>SV.w(`M${left} ${y}H172M208 ${y}H244M296 ${y}H${n<4?330:374}`)+SV.q(190,y,'U','h')+SV.rh(270,y,String(n))+SV.pm(165,y+30,n<4?'−':'+')+SV.pm(215,y+30,n<4?'+':'−')+SV.tx(190,y+36,'U','q'+n,SV.G);
 s+=br(40,1,140)+br(105,2,140)+br(170,3,140)+br(235,4,90)+SV.w('M140 40V170M330 40V170M330 105H374M140 105H90V235');
 [[140,105],[330,105]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+SV.kl(380,105,'A',24)+SV.kl(380,235,'B',-14)+'</svg>'};
SV.ue10=()=>{let s=`<svg viewBox="0 0 380 250" width="380">`+SV.w('M60 40H164M216 40H330V220H216M164 220H60V193M60 157V103M60 67V40M60 130H164M216 130H330');
 s+=SV.q(60,85,'U','v')+SV.ar(88,65,88,107,SV.G)+SV.tx(96,92,'U','1',SV.G,'start')+SV.q(60,175,'U','v')+SV.ar(88,155,88,197,SV.G)+SV.tx(96,182,'U','2',SV.G,'start');
 s+=SV.rh(190,40,'1')+SV.rh(190,130,'3')+SV.rh(190,220,'2');
 s+=SV.ar(255,40,285,40)+SV.tx(270,62,'I','1','#e0261b')+SV.ar(290,130,260,130)+SV.tx(275,152,'I','3','#e0261b')+SV.ar(290,220,260,220)+SV.tx(275,206,'I','2','#e0261b');
 return s+SV.dot(60,130)+SV.dot(330,130)+'</svg>'};
SV.nb60=()=>{let s=`<svg viewBox="0 0 400 280" width="400">`+SV.w('M60 40H124M176 40H360V250H60V113M60 77V40M220 40V69M220 121V174M220 226V250M60 150H114M166 150H282M318 150H360');
 s+=SV.q(60,95,'U','v')+SV.ar(88,74,88,116,SV.G)+SV.tx(96,101,'U','',SV.G,'start');
 s+=SV.rh(150,40,'1')+SV.rv(220,95,'2')+SV.rh(140,150,'3')+SV.rv(220,200,'4');
 s+=SV.q(300,150,'I','h')+SV.ar(262,150,238,150)+SV.tx(252,174,'I','','#e0261b');
 s+=SV.ar(280,40,306,40)+SV.tx(293,28,'I','x','#e0261b');
 [[220,40],[60,150],[220,150],[360,150],[220,250]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+'</svg>'};
SV.nb70=()=>{let s=`<svg viewBox="0 0 400 290" width="400">`+SV.w('M60 40H340M60 40V69M60 121V182M60 218V260H340M200 40V69M200 121V260M200 150H244M296 150H340M340 40V69M340 121V187M340 223V260');
 s+=SV.rv(60,95,'1')+SV.q(60,200,'U','v')+SV.ar(88,179,88,221,SV.G)+SV.tx(96,206,'U','',SV.G,'start');
 s+=SV.rv(200,95,'2')+SV.rv(340,95,'3')+SV.rh(270,150,'4');
 s+=SV.ar(200,190,200,216)+SV.tx(212,210,'I','x','#e0261b','start');
 s+=SV.q(340,205,'I','v')+SV.ar(262,260,288,260)+SV.tx(275,282,'I','','#e0261b');
 [[200,40],[200,150],[340,150],[200,260]].forEach(([x,y])=>s+=SV.dot(x,y));
 return s+'</svg>'};
/* ---- Paket R07/R08: Zweigstromverfahren ---- */
/* Umlaufpfeil gegen den Uhrzeigersinn (oben offen, Spitze oben rechts), t = Beschriftung in der Mitte */
SV.ul=(x,y,t)=>`<path d="M${x-13} ${y-13}A18 18 0 1 0 ${x+14} ${y-12}" fill="none" stroke="#c96d18" stroke-width="2"/><path d="M${x+7} ${y-18}L${x+18} ${y-14}L${x+11} ${y-7}Z" fill="#c96d18"/>`+(t?`<text x="${x}" y="${y+6}" font-family="Georgia,serif" font-size="16" fill="#c96d18" text-anchor="middle">${t}</text>`:'');
SV.zs10=()=>{const T=30,Bo=225;let s=`<svg viewBox="0 0 430 245" width="430">`+SV.w(`M90 ${T}H370M90 ${Bo}H370M90 ${T}V57M90 93V144M90 196V${Bo}M230 ${T}V57M230 93V144M230 196V${Bo}M370 ${T}V104M370 156V${Bo}`);
 [[90,'1'],[230,'2']].forEach(([x,k])=>{s+=SV.q(x,75,'U','v')+SV.ar(x-28,54,x-28,96,SV.G)+SV.tx(x-34,80,'U',k,SV.G,'end')+SV.ar(x,136,x,112)+SV.tx(x+9,128,'I',k,'#e0261b','start')+SV.rv(x,170,k)+SV.ar(x-20,192,x-20,148,SV.G)+SV.tx(x-41,175,'I',k,SV.G,'end')+SV.tx(x-25,175,'R',k,SV.G,'end')});
 s+=SV.ar(370,56,370,82)+SV.tx(379,75,'I','3','#e0261b','start')+SV.rv(370,130,'3')+SV.ar(390,108,390,152,SV.G)+SV.tx(396,135,'I','3',SV.G,'start')+SV.tx(411,135,'R','3',SV.G,'start');
 s+=SV.ul(150,122,'I')+SV.ul(300,122,'II')+SV.dot(230,T)+SV.dot(230,Bo);
 return s+'</svg>'};
SV.zs20=()=>{const T=50,Bo=235;let s=`<svg viewBox="0 0 420 270" width="420"><rect x="22" y="26" width="376" height="232" rx="30" fill="none" stroke="#c96d18" stroke-width="2" stroke-dasharray="8 6"/>`;
 s+=SV.ar(92,26,106,26,'#c96d18')+SV.tx(98,16,'M','1','#c96d18');
 s+=SV.w(`M100 ${T}H134M186 ${T}H350M100 ${Bo}H350M100 ${T}V${Bo}M230 ${T}V102M230 138V164M230 216V${Bo}M350 ${T}V124M350 176V${Bo}`)+SV.rh(160,T,'1');
 s+=SV.q(100,145,'U','v')+SV.pm(80,126,'+')+SV.pm(80,176,'−')+SV.ar(70,125,70,167,SV.G)+SV.tx(64,151,'U','q1',SV.G,'end')+SV.ar(100,98,100,72)+SV.tx(91,92,'I','1','#e0261b','end');
 s+=SV.ar(230,64,230,90)+SV.tx(218,83,'I','q','#e0261b','end')+SV.q(230,120,'I','v')+SV.pm(205,108,'−')+SV.pm(205,143,'+')+SV.rv(230,190,'2')+SV.tx(172,196,'I','q','#e0261b')+SV.tx(186,196,'=','')+SV.tx(202,196,'I','2','#e0261b');
 s+=SV.rv(350,150,'3')+SV.ar(350,100,350,74)+SV.tx(341,94,'I','3','#e0261b','end')+SV.tx(250,70,'K','1');
 return s+SV.dot(230,T)+SV.dot(230,Bo)+'</svg>'};
SV.nb10=()=>{const T=40,Bo=240;let s=`<svg viewBox="0 0 440 260" width="440">`+SV.w(`M80 ${T}H134M186 ${T}H254M306 ${T}H360M80 ${Bo}H360M80 ${T}V122M80 158V${Bo}M220 ${T}V77M220 113V154M220 206V${Bo}M360 ${T}V122M360 158V${Bo}`);
 s+=SV.q(80,140,'U','v')+SV.ar(52,119,52,161,SV.G)+SV.tx(46,146,'U','1',SV.G,'end')+SV.q(360,140,'U','v')+SV.ar(388,119,388,161,SV.G)+SV.tx(394,146,'U','3',SV.G,'start');
 s+=SV.q(220,95,'U','v')+SV.ar(192,74,192,116,SV.G)+SV.tx(186,90,'U','2',SV.G,'end')+SV.rv(220,180,'2')+SV.rh(160,T,'1')+SV.rh(280,T,'3');
 s+=SV.ar(94,T,120,T)+SV.tx(107,62,'I','1','#e0261b')+SV.ar(318,T,344,T)+SV.tx(331,62,'I','3','#e0261b')+SV.ar(220,120,220,146)+SV.tx(229,138,'I','2','#e0261b','start');
 return s+SV.ul(145,150)+SV.ul(295,150)+SV.dot(220,T)+SV.dot(220,Bo)+'</svg>'};
