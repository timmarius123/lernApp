"""Automatischer Test für die LernApp (alle Kurse).
Aufruf:  python3 tests/check.py <App-Ordner> [BlockID ...]   (ohne IDs: alle gefüllten Blöcke)
Prüft (KaTeX lokal ist neuer als 0.16.9 der App – bekannte Unterschiede werden zusätzlich per Regel geprüft): Musterlösung -> "ok", jede Falle -> "no" mit genau ihrem Hinweis, MC falsch -> "no",
expr-Beispiel != Lösung, KaTeX aller Texte/Labels/Lösungen, Schaltbilder liefern SVG, keine Seitenfehler.
Benötigt: playwright (python) und KaTeX lokal unter /opt/npm-tools/node_modules/katex.
Hinweis: math.js wird im Test nicht geladen (Fallback-Parser der Engine)."""
import sys,os,json
from playwright.sync_api import sync_playwright
APP=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '.');IDS=sys.argv[2:]
K='/opt/npm-tools/node_modules/katex/dist/'
def route(r):
    u=r.request.url
    if 'katex' in u:
        try: return r.fulfill(path=K+u.split('/dist/')[1])
        except Exception: return r.fulfill(body='')
    if u.startswith('file://'): return r.continue_()
    return r.fulfill(body='',status=200)
JS=r'''(ids)=>{const out=[];
 const tex=(s,w)=>{if(!s)return;(String(s).match(/\$[^$]+\$/g)||[]).forEach(g=>{if(/\\[,;:! ]\s*[\^_]/.test(g))out.push('FEHLER KaTeX-Kompatibilität (Hoch/Tiefstellung direkt nach Abstand, z. B. \\,^\\circ → \\,{}^\\circ; die App nutzt KaTeX 0.16.9) '+w+': '+g);try{katex.renderToString(g.slice(1,-1),{throwOnError:true})}catch(e){out.push('FEHLER KaTeX '+w+': '+g)}})};
 const fv=v=>String(+v.toPrecision(6));let n=0;
 for(const b of BLOCKS.filter(b=>b.qs&&(!ids.length||ids.includes(b.id)))){
  b.qs.forEach((q,qi)=>{tex(q.text,b.id+' Q'+(qi+1));tex(q.tip,b.id+' Tipp');if(q.fig&&!String(q.fig()).startsWith('<svg'))out.push('FEHLER Bild '+b.id+' Q'+(qi+1));
   q.subs.forEach((s,si)=>{n++;const w=b.id+' Q'+(qi+1)+String.fromCharCode(97+si);tex(s.l,w);tex(s.sol,w+' Lösung');(s.hints||[]).forEach(h=>tex(h,w+' Hinweis'));(s.traps||[]).forEach(t=>tex(t.m,w+' Falle'));(s.o||[]).forEach(o=>tex(o,w+' Option'));
    if(s.lab){try{katex.renderToString(s.lab,{throwOnError:true})}catch(e){out.push('FEHLER KaTeX lab '+w)}}
    if(s.t==='mc'){if(check(s,{v:s.ans}).st!=='ok')out.push('FEHLER Lösung '+w);if(check(s,{v:(s.ans+1)%s.o.length}).st!=='no')out.push('FEHLER MC '+w)}
    else if(s.t==='expr'){const r=check(s,{v:s.ans});if(r.st!=='ok')out.push('FEHLER Lösung '+w+' '+JSON.stringify(r));if(check(s,{v:s.ex}).st==='ok')out.push('FEHLER Beispiel = Lösung '+w)}
    else{const u=s.t==='num'&&!s.fix?s.unit:'';const r=check(s,{v:fv(s.ans).replace('.',','),u});if(r.st!=='ok')out.push('FEHLER Lösung '+w+' '+JSON.stringify(r));
     (s.traps||[]).forEach(t=>{const rr=check(s,{v:fv(t.v),u});if(rr.st!=='no'||rr.hint!==t.m)out.push('FEHLER Falle '+w+' '+t.v+' '+JSON.stringify(rr))})}})});
  out.push('Block '+b.id+' geprüft')}
 const ids2=BLOCKS.map(b=>b.id);if(new Set(ids2).size!==ids2.length)out.push('FEHLER doppelte Block-ID');
 out.push(n+' Teilaufgaben geprüft');return out}'''
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':420,'height':900});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/*',route)
    pg.goto('file://'+APP+'/index.html');pg.wait_for_timeout(1500)
    res=pg.evaluate(JS,IDS);b.close()
for l in res: print(l)
for e in errs: print('FEHLER Seite:',e)
bad=[l for l in res if l.startswith('FEHLER')]+errs
print('BESTANDEN' if not bad else f'{len(bad)} FEHLER');sys.exit(1 if bad else 0)
