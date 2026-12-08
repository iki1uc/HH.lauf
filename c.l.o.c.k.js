// stand.neu.vor.arbeit.js // 9.ort · SELBER KERN
"use strict";
const STAND = {
  silber: "NEU", zoom: "VOR ARBEIT", name: "stand.neu.vor.arbeit",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  stand: false, arbeit: false, cache: [],
  erstCache(){ this.cache = []; return "ERST CACHE = LEER"; },
  neuStand(){
    if(this.cache.length) return "HALT · erst CACHE";
    this.stand = true;
    return "STAND = NEU = STEHT · VOR ARBEIT";
  },
  doo(){ this.enter = true; return "ENTER = DOO"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE"; },
  arbeitStart(){
    if(!this.stand) return "HALT · erst STAND";
    if(!this.qyc) return "HALT · erst QYC";
    this.arbeit = true;
    return "ARBEIT = START · STAND = NEU = VOR ARBEIT = GEHALTEN";
  },
  halten(){ return "HALTEN = H B T · STAND = NEU = BLEIBT"; }
};
