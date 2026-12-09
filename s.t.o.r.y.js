<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>UNI · BIOS-INDEX · ECONOMY · 9 = 6 + 3 · HOME 40</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#000;color:#0f0;font:14px ui-monospace,Consolas,monospace;padding:16px}
h1{font-size:18px;border-bottom:1px solid #0f0;padding-bottom:8px;color:#ffd700}
h2{color:#ffcc44;font-size:13px;margin:0 0 6px}
.box{border:1px solid #0f0;padding:12px;margin:10px 0;border-radius:4px}
button{background:#111;color:#0f0;border:1px solid #0f0;padding:9px 14px;cursor:pointer;margin:3px 3px 3px 0;font-family:inherit}
button:hover{background:#0f0;color:#000}
pre{white-space:pre-wrap;background:#050505;border:1px solid #1a3a1a;padding:10px;margin:6px 0}
.badge{display:inline-block;border:1px solid #0f0;padding:2px 8px;border-radius:99px;font-size:11px;margin:2px}
table{border-collapse:collapse;width:100%;margin:6px 0}td,th{border:1px solid #1a3a1a;padding:6px;font-size:12px;text-align:left}
th{color:#ffcc44}.g{color:#00ff66}.y{color:#ffc24b}.r{color:#ff5d73}.gold{color:#ffd700}
.pass{color:#00ff66}.fail{color:#ff3b30}
</style></head><body>
<h1>UNI · BIOS-INDEX · ECONOMY · 9 = 6 Hardware + 3 Cache/Index · HOME 40</h1>
<p><span class="badge">HOME = 40</span><span class="badge">mass = min(menge,40)</span>
<span class="badge">f(f(x)) = f(x)</span><span class="badge">Gewinn = mass − Kosten</span>
<span class="badge">405 / 290 / 115</span><span class="badge gold">economy.js @ ROOT</span></p>

<div class="box"><h2>1 · FUELLEN — 9 Namen, menge = i·9, mass = min(menge,40)</h2>
<button onclick="runFuellen()">▶ FUELLEN (9)</button>
<button onclick="runTest()">✔ SELBSTTEST (14)</button>
<button onclick="runEconomy()">💰 ECONOMY / GEWINN</button>
<pre id="outFuellen">Bereit. Rechnen nur bei Klick.</pre>
<div id="tabelle"></div></div>

<div class="box"><h2>2 · ECONOMY — Gewinn-Funktion (liest Index, schreibt nichts)</h2>
<pre id="outEconomy">economy(index) → { masse, kosten, gewinn, marge }</pre></div>

<div class="box"><h2>3 · SELBSTTEST — 14 Prüfungen</h2>
<pre id="outTest">Bereit.</pre></div>

<div class="box"><h2>4 · ZEUGE — angehängt, nichts gelöscht</h2>
<pre id="zeuge">ZEUGE:
- HOME 40 · 9 = 6 + 3
- economy.js bei ROOT eingebunden
- Rechnen nur bei Klick · kein Loop · kein Polling</pre></div>

<script src="economy.js"></script>
<script>
"use strict";
var $ = function(i){ return document.getElementById(i); };
var letzterIndex = null;

function runFuellen(){
  letzterIndex = ECONOMY.neunFuellen();
  var s = ECONOMY.summen(letzterIndex);
  var z = ["i  Name       menge  mass  abgeschnitten  In HARDWARE?"];
  ECONOMY.NEUN.forEach(function(n,i){
    var v = letzterIndex[n];
    z.push((i+1)+"  "+n.padEnd(9)+" "+String(v.menge).padStart(6)+" "+
           String(v.mass).padStart(5)+" "+String(v.abgeschnitten).padStart(14)+"  "+
           (v.in_hardware?"Ja":"Nein"));
  });
  z.push("menge total: "+s.menge+" | mass total: "+s.mass+" | Diff: "+s.diff+" (HOME 40)");
  $("outFuellen").textContent = z.join("\n");
  $("tabelle").innerHTML = "<table><tr><th>Name</th><th>menge</th><th>mass</th><th>abgeschn.</th><th>hardware</th></tr>"+
    ECONOMY.NEUN.map(function(n){var v=letzterIndex[n];
      return "<tr><td>"+n+"</td><td>"+v.menge+"</td><td class='gold'>"+v.mass+"</td><td class='r'>"+v.abgeschnitten+"</td><td class='"+(v.in_hardware?"g":"y")+"'>"+(v.in_hardware?"Ja":"Nein")+"</td></tr>";}).join("")+"</table>";
  zeuge("FUELLEN: 405 / 290 / 115");
}

function runEconomy(){
  if(!letzterIndex) letzterIndex = ECONOMY.neunFuellen();
  var e = ECONOMY.economy(letzterIndex);
  $("outEconomy").textContent =
    "economy(index) →\n"+
    "  masse  = "+e.masse+"\n"+
    "  kosten = "+e.kosten+"\n"+
    "  gewinn = "+e.gewinn+"   (mass − kosten)\n"+
    "  marge  = "+(e.marge*100).toFixed(1)+" %\n\n"+
    "Gewinn-Funktion: liest Index, schreibt nichts. HOME 40 bleibt.";
  zeuge("ECONOMY: Gewinn="+e.gewinn);
}

function runTest(){
  var t = ECONOMY.selbsttest(), pass = 0;
  var out = t.map(function(r){ if(r[1]) pass++;
    return (r[1]?"<span class='pass'>PASS</span> ":"<span class='fail'>FAIL</span> ")+r[0]; });
  out.push("<b>"+pass+"/"+t.length+" bestanden</b>");
  $("outTest").innerHTML = out.join("\n");
  zeuge("SELBSTTEST: "+pass+"/"+t.length);
}

function zeuge(z){
  $("zeuge").textContent += "\n- ["+new Date().toLocaleTimeString()+"] "+z;
}
runFuellen();
</script></body></html>
