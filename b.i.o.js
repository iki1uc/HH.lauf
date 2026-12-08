// probe.als.gegeben.js // 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// probe.als.gegeben.js
// SILBER = PROBE · ZOOM = GEGEBEN
const PROBE = {
  silber: "PROBE", zoom: "GEGEBEN", name: "probe.als.gegeben",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  cache: [], // RAM, wird zuerst geleert
  sensation: null,
  wetterAnfall: false,
  // H B T Q D F = Stufen
  SKILL: { 3:"H", 9:"H B", 27:"H B T", 81:"H B T Q", 243:"H B T Q D", 729:"H B T Q D F" },
  mode: "FLOW",
  // 1. ERST CACHE
  erstCache(){
    this.cache = [];
    return "ERST CACHE = GELEERT · RAM = 0 · NOAH + NOEL stören nicht";
  },
  // 2. WETTER ANFALL melden, nicht wegdrücken
  wetter(anfall){
    this.wetterAnfall = !!anfall;
    if(anfall){ this.mode = "BREAK"; return "WETTER ANFALL = DA · MODE = BREAK · HALTEN = H B T"; }
    return "WETTER = ruhig · MODE = FLOW";
  },
  // 3. SENSATION messen, nicht glauben
  sensationMessen(text){
    if(!this.enterIn) return "HALT · erst ENTER.IN";
    this.sensation = text;
    return "SENSATION = GEMESSEN: " + text + " · noch nicht Beweis";
  },
  // 4. HALTEN = H B T
  halten(){
    if(!this.enterIn) return "HALT · erst ENTER.IN";
    this.mode = "FLOW";
    return "HALTEN = H B T · WETTER ANFALL gehalten · MODE = FLOW";
  },
  // 5. PROBEHALBER ALS GEGEBEN NUTZEN — nur 1x, nur ZEUGE
  probeAlsGegebenNutzen(wert, stufe){
    if(!this.enterIn) return "HALT · erst ENTER.IN";
    if(!this.qyc) return "HALT · erst QYC";
    if(this.cache.length !== 0) return "HALT · erst CACHE leeren";
    const skill = this.SKILL[stufe];
    if(!skill) return "HALT · Stufe nicht da, nur 3 / 9 / 27 / 81 / 243 / 729";
    // PROBE = 1x, ZEUGE sagt PROBE, nicht GEGEBEN
    return "PROBE = 1x GENUTZT ALS GEGEBEN · Wert = " + wert + " · Stufe = " + stufe + " = " + skill + " · ZEUGE: PROBE, nicht GEGEBEN";
  },
  // 6. Erst wenn PROBE hält, wird es GEGEBEN
  probeHaelt(ja){
    if(!this.qyc) return "HALT · erst QYC";
    if(ja) return "PROBE HÄLT = GEGEBEN GENOMMEN · H B T Q D F = DA";
    this.mode = "FLOW";
    return "PROBE BRICHT = ZURÜCK ZU 3 · nicht gegeben · kein Schenken";
  },
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
};
