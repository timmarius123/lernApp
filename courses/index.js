/* Kursliste der LernApp – Doku: docs/README.md (Teil A).
   Neuer Kurs: Ordner courses/<id>/ mit figures.js (Grafiken) + blocks.js (addCourse('<id>',[…])) anlegen und hier eintragen.
   Block-IDs neuer Kurse bekommen ein eigenes Präfix (z. B. C-R01); GET 1 hat keins. */
const COURSES=[
 {id:'get1',prefix:'',short:'GET 1',title:'Grundlagen der Elektrotechnik I',prof:'Prof. Riedle',term:'WS 2026/27',folder:'courses/get1/'}
];
const BLOCKS=[];
function addCourse(id,blocks,extra){const c=COURSES.find(c=>c.id===id);if(!c)return;blocks.forEach(b=>{b.course=id;BLOCKS.push(b)});Object.assign(c,extra||{});c.loaded=true}
