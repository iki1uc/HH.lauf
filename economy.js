// economy.js // D:\TR\hh.lauf\ · ROOT · 4. ELEMENT · ATOMAR
"use strict";
const ECONOMY = {
  silber: "GEWINN", zoom: "LIES NUR", name: "economy",
  home: 40,
  fuellen(menge){ return Math.min(menge, 40); },
  economy(index){
    // liest nur, schreibt nichts
    let masse = 0;
    for(const k in index) masse += index[k].mass || 0;
    return { masse, kosten: 0, gewinn: masse, marge: 1 };
  },
  zeuge(){ return "ECONOMY = liest Index · schreibt nichts · Gewinn = Masse"; }
};
