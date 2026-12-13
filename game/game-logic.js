// Monsoon Ledger — pure game logic (browser + Node tests). By Karan Chhunchha.
(function (root) {
  'use strict';
  function mulberry32(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const SPECIES=[
    {id:'rohu',name:'Rohu',minD:0.15,maxD:0.45,base:0.8,maxW:4.5,value:38,rarity:'common',color:'#c8a24a',fight:0.35},
    {id:'catla',name:'Catla',minD:0.1,maxD:0.4,base:1.0,maxW:6,value:44,rarity:'common',color:'#9db8c4',fight:0.4},
    {id:'mrigal',name:'Mrigal',minD:0.45,maxD:0.8,base:0.6,maxW:3.5,value:36,rarity:'common',color:'#b08968',fight:0.35},
    {id:'tilapia',name:'Tilapia',minD:0.1,maxD:0.5,base:0.3,maxW:1.6,value:26,rarity:'common',color:'#7fae8e',fight:0.3},
    {id:'silver-carp',name:'Silver Carp',minD:0.15,maxD:0.5,base:0.9,maxW:5,value:40,rarity:'common',color:'#d7dee2',fight:0.45},
    {id:'grass-carp',name:'Grass Carp',minD:0.2,maxD:0.55,base:1.1,maxW:7,value:48,rarity:'uncommon',color:'#8fbc6b',fight:0.5},
    {id:'snakehead',name:'Snakehead',minD:0.25,maxD:0.6,base:0.7,maxW:4,value:72,rarity:'uncommon',color:'#5d7a52',fight:0.7},
    {id:'wallago',name:'Wallago Catfish',minD:0.5,maxD:0.9,base:1.2,maxW:9,value:85,rarity:'uncommon',color:'#8d99ae',fight:0.75},
    {id:'mahseer',name:'Golden Mahseer',minD:0.3,maxD:0.7,base:1.4,maxW:11,value:160,rarity:'rare',color:'#e3b341',fight:0.9},
    {id:'hilsa',name:'Hilsa',minD:0.2,maxD:0.55,base:0.5,maxW:2.2,value:120,rarity:'rare',color:'#cfd8dc',fight:0.6},
    {id:'goonch',name:'Goonch',minD:0.7,maxD:1.0,base:2.0,maxW:18,value:190,rarity:'rare',color:'#6d6875',fight:1.0},
    {id:'pangas',name:'Pangas',minD:0.4,maxD:0.85,base:1.0,maxW:8,value:66,rarity:'uncommon',color:'#a7c4bc',fight:0.55},
    {id:'koi',name:'River Koi',minD:0.2,maxD:0.5,base:0.6,maxW:3,value:210,rarity:'epic',color:'#e76f51',fight:0.65},
    {id:'albino',name:'Albino Rohu',minD:0.3,maxD:0.65,base:0.9,maxW:5,value:260,rarity:'epic',color:'#f4f1de',fight:0.7},
    {id:'electric',name:'Electric Eel',minD:0.6,maxD:0.95,base:0.8,maxW:6,value:240,rarity:'epic',color:'#4361ee',fight:0.95},
    {id:'monsoon-king',name:'Monsoon King',minD:0.75,maxD:1.0,base:3.0,maxW:24,value:600,rarity:'legendary',color:'#7209b7',fight:1.25},
    {id:'moonfish',name:'Moonfish',minD:0.1,maxD:0.35,base:0.4,maxW:2,value:320,rarity:'epic',color:'#caf0f8',fight:0.5,night:true},
    {id:'boot',name:'Old Boot',minD:0.0,maxD:1.0,base:0.4,maxW:0.4,value:2,rarity:'junk',color:'#7f5539',fight:0.05}
  ];
  const WEATHERS=[
    {id:'clear',name:'Clear dawn',bite:1.0,price:1.0},
    {id:'cloudy',name:'Cloud cover',bite:1.15,price:1.05},
    {id:'rain',name:'Monsoon rain',bite:1.35,price:1.15},
    {id:'storm',name:'Storm edge',bite:0.8,price:1.3},
    {id:'mist',name:'River mist',bite:1.1,price:1.1}
  ];
  const LURES=[
    {id:'worm',name:'Earthworm',cost:0,attract:1.0,rare:1.0},
    {id:'spinner',name:'Brass Spinner',cost:120,attract:1.15,rare:1.25},
    {id:'monsoon-fly',name:'Monsoon Fly',cost:300,attract:1.25,rare:1.6},
    {id:'moon-pearl',name:'Moon Pearl',cost:650,attract:1.35,rare:2.2}
  ];
  function rarityWeight(r){return {common:100,uncommon:42,rare:14,epic:4.5,legendary:1.1,junk:6}[r]||10;}
  function pickSpecies(rng,depth,opts){
    opts=opts||{};const lure=opts.lure||LURES[0],weather=opts.weather||WEATHERS[0],night=!!opts.night;
    const pool=SPECIES.filter(s=>depth>=s.minD-0.08&&depth<=s.maxD+0.08&&(!s.night||night));
    const list=pool.length?pool:SPECIES.filter(s=>!s.night||night);
    let total=0;const weights=list.map(s=>{
      const center=(s.minD+s.maxD)/2,dist=Math.abs(depth-center);
      let w=rarityWeight(s.rarity)*Math.max(0.15,1-dist*1.4);
      if(s.rarity==='rare'||s.rarity==='epic'||s.rarity==='legendary')w*=lure.rare;
      w*=lure.attract*weather.bite;total+=w;return w;});
    let roll=rng()*total;
    for(let i=0;i<list.length;i++){roll-=weights[i];if(roll<=0)return list[i];}
    return list[list.length-1];
  }
  function rollWeight(rng,species,rodLevel){
    const luck=1+(rodLevel||0)*0.06;
    const t=Math.pow(rng(),1.7); // most fish modest, few trophies
    return +(species.base+(species.maxW-species.base)*t*luck).toFixed(2);
  }
  function fishValue(species,weight,weather,order){
    let v=species.value*Math.pow(Math.max(weight,0.1),0.82)*(weather?weather.price:1);
    if(order&&order.speciesId===species.id&&weight>=order.minWeight)v*=order.multiplier;
    return Math.max(1,Math.round(v));
  }
  function makeOrder(rng,day){
    const candidates=SPECIES.filter(s=>s.rarity!=='junk'&&s.rarity!=='legendary'&&!s.night);
    const s=candidates[Math.floor(rng()*candidates.length)];
    const minWeight=+(s.base+(s.maxW-s.base)*(0.25+Math.min(day,7)*0.05)).toFixed(1);
    return {speciesId:s.id,speciesName:s.name,minWeight,multiplier:+(1.6+day*0.12).toFixed(2),bonus:40+day*25,done:false};
  }
  function weatherForDay(seed,day){const rng=mulberry32(seed*97+day*131);return WEATHERS[Math.floor(rng()*WEATHERS.length)];}
  // Tension model: holding reels in (+tension), releasing slackens.
  function tensionStep(state,holding,dt,lineLevel){
    const fight=state.fight||0.5;
    const surge=state.surge||0;
    let tension=state.tension+(holding?26+fight*10:-30)*dt+surge*dt;
    tension=Math.max(0,Math.min(120,tension));
    const safeMax=82+(lineLevel||0)*6;
    let strain=state.strain||0,slack=state.slack||0;
    strain=tension>safeMax?strain+dt*(tension-safeMax)/18:Math.max(0,strain-dt*0.7);
    slack=tension<14?slack+dt:Math.max(0,slack-dt*1.4);
    let distance=state.distance;
    if(holding&&tension>18&&tension<=safeMax)distance-=dt*(7+ (state.rodLevel||0)*1.2);
    if(!holding)distance+=dt*fight*3.2;
    if(tension>safeMax)distance+=dt*1.5;
    const stamina=Math.max(0,(state.stamina==null?100:state.stamina)-dt*(holding&&tension>=22&&tension<=safeMax?9:2.2));
    let outcome=null;
    if(strain>=1)outcome='line-break';
    else if(slack>=2.4)outcome='escaped';
    else if(distance<=0||stamina<=0&&distance<18)outcome='caught';
    return {tension,strain,slack,distance:Math.max(0,distance),stamina,outcome,safeMax};
  }
  function castDistance(power,angleDeg,rodLevel){
    const p=Math.max(0,Math.min(100,power))/100;
    const a=Math.max(15,Math.min(75,angleDeg))*Math.PI/180;
    return +(18+p*62*Math.sin(2*a)*(1+(rodLevel||0)*0.07)).toFixed(1);
  }
  function depthFromDistance(distance){return Math.max(0.05,Math.min(1,distance/95));}
  function upgradeCost(kind,level){return Math.round(({rod:150,line:120,boat:200}[kind]||150)*Math.pow(1.75,level));}
  function scoreRun(s){return Math.round(s.coins+s.caught*25+s.bestWeight*40+s.ordersDone*150+(s.legendary?500:0));}
  const api={mulberry32,SPECIES,WEATHERS,LURES,pickSpecies,rollWeight,fishValue,makeOrder,weatherForDay,tensionStep,castDistance,depthFromDistance,upgradeCost,scoreRun,rarityWeight};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.FishingLogic=api;
})(typeof window!=='undefined'?window:globalThis);
