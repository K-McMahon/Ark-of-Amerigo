(function runtime(){
"use strict";
const $=id=>document.getElementById(id),clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t);
const reducedQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
let reduced=reducedQuery.matches;
const dates=["1896–2019","2020","2022 onward","2023 onward","2027–2040s","By 2050","2050s–2087","2087"];
const names=["THE WORLD BEFORE","THE FIRST WARNINGS","THE GREAT UNDOING","THE HUNGER AND THE HOLLOWED","THE GREAT MIGRATION","A FRACTURED CONTINENT","A NEW AMERIGO","THE LIVING WORLD"];
const W=480,H=270;
function random(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
function surface(w=W,h=H){const cv=document.createElement("canvas");cv.width=w;cv.height=h;return cv;}
function rect(c,x,y,w,h,color){if(w<=0||h<=0)return;c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function poly(c,pts,color){c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fill();}
function blocks(c,x,y,w,h,col,edge="#233c36"){rect(c,x-1,y-1,w+2,h+2,edge);rect(c,x,y,w,h,col);}
function specks(c,r,x,y,w,h,n,colors,size=2){for(let i=0;i<n;i++){const s=1+Math.floor(r()*size);rect(c,x+r()*w,y+r()*h,s,Math.max(1,Math.round(s*.55)),colors[Math.floor(r()*colors.length)]);}}
const pal=[
{sky:["#91bac9","#b5d1d3","#eed6a4"],hill:"#8eaaa0",far:"#5e8178",ground:"#78935f",road:"#807f75",pavement:"#c0b29a",leaf:["#304f43","#4b7950","#729750","#a7b963"],roof:"#9c543f"},
{sky:["#8c9fae","#c1c8c4","#ddd0ac"],hill:"#879991",far:"#647e76",ground:"#79875d",road:"#777c75",pavement:"#b5ad91",leaf:["#344c43","#516e4e","#718e51","#a2a35b"],roof:"#87523f"},
{sky:["#777e8b","#b4a895","#c9a279"],hill:"#848575",far:"#586e60",ground:"#758358",road:"#746f60",pavement:"#9b9073",leaf:["#304639","#556844","#80944f","#b5a56c"],roof:"#695245"},
{sky:["#94a2a2","#c7c8ac","#edd2a0"],hill:"#84968a",far:"#537668",ground:"#7e975e",road:"#aa9570",pavement:"#c1ad80",leaf:["#294c3e","#477552","#77a05e","#b1bd75"],roof:"#8b6042"},
{sky:["#76aabf","#bed7c2","#f6d6a0"],hill:"#80a69a",far:"#4f796d",ground:"#79a054",road:"#c1a271",pavement:"#d5bd8d",leaf:["#294b39","#46774b","#73a151","#b0c46b"],roof:"#a44f3d"},
{sky:["#668f9e","#a2b7ae","#eac18b"],hill:"#6d958e",far:"#4a7568",ground:"#6e9455",road:"#c7a66f",pavement:"#d8c29b",leaf:["#263f36","#47744c","#76a05c","#b4c878"],roof:"#96533e"}
];
function sky(c,p,r,variant=0){
  p.sky.forEach((col,i)=>rect(c,0,i*31,W,32,col));rect(c,0,93,W,45,p.sky[2]);
  rect(c,372,14,23,23,"#f7e4b6");rect(c,369,19,29,13,"#f7e4b6");rect(c,378,10,12,30,"#f7e4b6");
  for(let i=0;i<8;i++){let x=Math.floor(r()*W),y=12+Math.floor(r()*49),w=24+Math.floor(r()*34);rect(c,x,y,w,3,"#dce6d5");rect(c,x+5,y-3,w-10,3,"#e9ebd6");rect(c,x+10,y-6,w-21,3,"#e9ebd6");}
  const mt=variant===1?8:variant===2?17:41;
  let pts=[[0,120]];for(let x=0;x<=W;x+=8){const y=91+Math.sin(x*.027)*mt*.35+Math.sin(x*.071)*mt*.27-r()*mt*.25;pts.push([x,y]);}pts.push([W,137],[0,137]);poly(c,pts,p.hill);
  pts=[[0,137]];for(let x=0;x<=W;x+=5){pts.push([x,111+Math.sin(x*.024+1)*6-r()*8]);}pts.push([W,149],[0,149]);poly(c,pts,p.far);
  for(let i=0;i<42;i++){const x=r()*W,y=103+r()*19;rect(c,x,y,3+r()*7,1,"#6d9180");}
}
function tree(c,x,y,s,p,r,pine=false){const k=p.leaf;
 rect(c,x+Math.round(s*.43),y+s*.68,Math.max(2,s*.13),s*.4,"#604d35");rect(c,x+s*.46,y+s*.75,Math.max(1,s*.05),s*.27,"#8e7146");
 if(pine){for(let j=0;j<4;j++){let yy=y+j*s*.17,ww=s*(.29+j*.22);poly(c,[[x+s/2,yy-s*.05],[x+s/2-ww/2,yy+s*.32],[x+s/2+ww/2,yy+s*.32]],k[0]);poly(c,[[x+s/2,yy],[x+s/2-ww/2+2,yy+s*.24],[x+s/2+ww/2-1,yy+s*.24]],k[1]);rect(c,x+s*.43,yy+s*.12,ww*.28,2,k[2]);}return;}
 const f=(dx,dy,w,h,col)=>rect(c,x+dx*s,y+dy*s,w*s,h*s,col);
 f(.12,.21,.76,.56,k[0]);f(.24,.06,.52,.78,k[0]);f(0,.39,1,.26,k[0]);f(.12,.25,.76,.39,k[1]);f(.25,.1,.5,.47,k[1]);f(.19,.22,.47,.32,k[2]);f(.38,.1,.3,.21,k[2]);f(.21,.26,.2,.11,k[3]);f(.49,.13,.16,.07,k[3]);
 specks(c,r,x+s*.22,y+s*.18,s*.56,s*.4,Math.max(5,Math.floor(s/2)),[k[1],k[2],k[3]],3);
}
function grass(c,p,r,x,y,w,h){rect(c,x,y,w,h,p.ground);specks(c,r,x,y,w,h,Math.round(w*h/34),[p.leaf[1],p.leaf[2],p.leaf[3],"#929965"],3);}
function shrub(c,x,y,p,r){rect(c,x,y,12,5,p.leaf[0]);rect(c,x+2,y-3,8,6,p.leaf[1]);rect(c,x+3,y-2,4,2,p.leaf[2]);if(r()>.5)rect(c,x+7,y,2,2,"#d2b26f");}
function windowTile(c,x,y,w,h,broken,lit=false){blocks(c,x,y,w,h,broken?"#384944":lit?"#e7c887":"#567681","#51493d");if(!broken){rect(c,x+1,y+1,w-2,2,lit?"#f2dda4":"#9bb9b4");rect(c,x+w/2,y,1,h,"#a2977c");rect(c,x,y+h/2,w,1,"#a2977c");}else{rect(c,x+1,y+1,3,2,"#91a39a");rect(c,x+w-3,y+h-3,2,2,"#83918a");}rect(c,x-1,y+h,w+2,2,"#8f795d");}
function cityBlock(c,r,x,y,w,h,col,roof,condition,sign=""){const depth=13;
 poly(c,[[x+w,y],[x+w+depth,y-9],[x+w+depth,y+h-9],[x+w,y+h]],"#65594b");
 rect(c,x,y,w,h,"#5c5548");rect(c,x+1,y+1,w-2,h-2,col);
 poly(c,[[x,y],[x+depth,y-9],[x+w+depth,y-9],[x+w,y]],roof);
 rect(c,x-1,y,w+2,4,"#534739");rect(c,x,y+1,w,1,"#c8a783");
 for(let yy=y+6;yy<y+h-13;yy+=8){rect(c,x+2,yy,w-4,1,"#81745f");for(let xx=x+4+((yy%2)*6);xx<x+w-4;xx+=14)rect(c,xx,yy-3,1,3,"#877961");}
 for(let yy=y+10;yy<y+h-21;yy+=16)for(let xx=x+6;xx<x+w-9;xx+=16){let broken=condition>=2&&r()>.25;windowTile(c,xx,yy,9,11,broken,condition===0&&r()>.5);}
 rect(c,x+2,y+h-18,w-4,15,"#554c40");for(let xx=x+5;xx<x+w-10;xx+=15){windowTile(c,xx,y+h-16,11,10,condition===2||r()<condition*.15,condition===0);}
 blocks(c,x+w/2-4,y+h-19,9,19,condition===0?"#977854":"#554e40","#332f29");rect(c,x+w/2+2,y+h-9,1,2,"#d8b47c");
 if(sign){rect(c,x+4,y+h-28,w-8,9,condition===0?"#456e65":"#7f7963");c.fillStyle="#e9d8aa";c.font="6px monospace";c.fillText(sign,x+6,y+h-21,w-12);}
 if(condition>0){for(let i=0;i<condition*4;i++){const xx=x+2+r()*(w-4),yy=y+4+r()*(h-10);rect(c,xx,yy,1+r()*5,1,"#554f42");}if(condition===2){for(let i=0;i<12;i++){const xx=x+r()*w,yy=y+h-2-r()*22;rect(c,xx,yy,2,6+r()*7,"#5c7548");}poly(c,[[x+w*.6,y-9],[x+w*.8,y-9],[x+w*.75,y+11],[x+w*.55,y+4]],"#3b4b43");}}
 rect(c,x-2,y+h,w+5,2,"#424e40");}
function cottage(c,r,x,y,w,h,p,style="timber",damaged=false){const wall=style==="desert"?"#cbb58a":style==="civic"?"#d2ccb0":style==="swamp"?"#a5b3a0":"#b99b6d";
 const roof=style==="shogun"?"#435f75":style==="western"?"#876044":style==="swamp"?"#597b72":p.roof;
 const outline="#453f30",d=10;rect(c,x-3,y+h-3,w+18,7,"#455b3d");poly(c,[[x+w,y],[x+w+d,y-8],[x+w+d,y+h-8],[x+w,y+h]],"#7b7055");
 rect(c,x,y,w,h,outline);rect(c,x+1,y+1,w-2,h-2,wall);
 for(let yy=y+5;yy<y+h-2;yy+=6){rect(c,x+2,yy,w-4,1,style==="timber"?"#997b54":"#b0a17a");}
 if(style==="desert"||style==="swamp"){poly(c,[[x-3,y],[x+8,y-9],[x+w+d+3,y-9],[x+w+3,y]],roof);rect(c,x-3,y-1,w+6,4,"#6e6552");}
 else {poly(c,[[x-5,y+3],[x+7,y-12],[x+w/2,y-24],[x+w-4,y-12],[x+w+5,y+3]],outline);poly(c,[[x-3,y],[x+9,y-12],[x+w/2,y-22],[x+w-5,y-11],[x+w+3,y]],roof);for(let i=0;i<4;i++){const yy=y-i*5,margin=i*5;rect(c,x-1+margin,yy,w+3-margin*2,1,"#e0ac7a");}rect(c,x-5,y+1,w+10,3,"#704637");rect(c,x+w-13,y-21,6,14,"#836c59");rect(c,x+w-15,y-22,10,3,"#aa8e72");}
 windowTile(c,x+6,y+8,10,10,damaged,true);windowTile(c,x+w-17,y+8,10,10,damaged,true);
 blocks(c,x+w/2-5,y+h-17,10,17,"#6d5136",outline);rect(c,x+w/2-3,y+h-15,5,13,"#997447");rect(c,x+w/2+2,y+h-8,1,2,"#d9bd79");
 if(style==="western"||style==="swamp"){rect(c,x-4,y+h,w+8,3,"#7a5d41");rect(c,x-3,y+h-17,2,17,"#5e4a38");rect(c,x+w+1,y+h-17,2,17,"#5e4a38");}
 if(style==="swamp"){rect(c,x+2,y+h,3,6,"#5b5340");rect(c,x+w-5,y+h,3,6,"#5b5340");}
}
function fence(c,x,y,w){rect(c,x,y+3,w,2,"#9e8257");rect(c,x,y+9,w,2,"#8c6d47");for(let xx=x;xx<=x+w;xx+=12){rect(c,xx,y,3,14,"#654f34");rect(c,xx+1,y+1,1,12,"#c09d65");}}
function crate(c,x,y){blocks(c,x,y,9,8,"#b3915e","#654d36");rect(c,x+1,y+1,7,1,"#d8bc82");rect(c,x+1,y+6,7,1,"#796043");rect(c,x+4,y+2,1,4,"#896845");}
function cart(c,x,y,col="#964c3e"){rect(c,x+2,y+12,23,3,"#3c453e");blocks(c,x+1,y+6,25,7,col,"#39443e");poly(c,[[x+5,y+6],[x+10,y],[x+20,y],[x+24,y+6]],"#4e696c");rect(c,x+11,y+1,8,4,"#a8c6bf");rect(c,x+2,y+7,20,1,"#e1aa78");rect(c,x+4,y+11,5,5,"#293b37");rect(c,x+20,y+11,5,5,"#293b37");rect(c,x+5,y+12,2,2,"#a69d83");rect(c,x+21,y+12,2,2,"#a69d83");rect(c,x+25,y+7,2,2,"#ffe8ae");}
function lamp(c,x,y){rect(c,x,y,2,37,"#334840");rect(c,x+1,y,1,36,"#81988a");rect(c,x-5,y-3,13,3,"#354b43");rect(c,x-4,y,11,2,"#efdf9b");rect(c,x-2,y+37,6,2,"#4a5e51");}
function market(c,x,y,w=42,col="#ba654b"){rect(c,x+2,y+4,2,27,"#6b5136");rect(c,x+w-4,y+4,2,27,"#6b5136");rect(c,x-2,y+17,w+4,8,"#ad8c59");rect(c,x-2,y+24,w+4,3,"#5a4832");for(let i=0;i<Math.ceil(w/6);i++)rect(c,x+i*6,y,Math.min(6,w-i*6),10,i%2? "#e4d6a0":col);rect(c,x-1,y+10,w+2,2,"#543e33");for(let i=0;i<6;i++)rect(c,x+2+i*6,y+15,4,4,["#7c994c","#c68a42","#c86d48"][i%3]);}
function garden(c,r,x,y,w,h){rect(c,x,y,w,h,"#876a44");rect(c,x+2,y+2,w-4,h-4,"#a58451");for(let i=4;i<w-3;i+=8){rect(c,x+i,y+3,2,h-6,"#675937");for(let j=5;j<h-3;j+=6){rect(c,x+i-2,y+j,5,3,"#487748");rect(c,x+i,y+j-2,2,3,"#96b764");if(r()>.65)rect(c,x+i+1,y+j,2,2,"#d9944b");}}}
function tint(hex,toward,amount){const a=parseInt(hex.slice(1),16),b=parseInt(toward.slice(1),16);return "#"+[16,8,0].map(k=>Math.round(((a>>k)&255)*(1-amount)+((b>>k)&255)*amount).toString(16).padStart(2,"0")).join("");}
function ovalNose(c,x,y,skin,dark,gaunt=false){
 // Pixel-stepped oval; no pointed or triangular human nose.
 const shadow=tint(skin,"#9a4634",.32),light=tint(skin,"#fff4d5",.48);
 const rows=gaunt?[3,5,5,7,7,7,7,5,5,5,3,1]:[3,5,7,7,7,7,7,7,5,3];
 rows.forEach((w,i)=>rect(c,x-Math.floor(w/2),y+i,w,1,dark));
 for(let i=1;i<rows.length-1;i++){const w=rows[i]-2;rect(c,x-Math.floor(w/2),y+i,w,1,i>=rows.length-3?shadow:skin);}
 rect(c,x-2,y+3,1,4,shadow);rect(c,x+1,y+2,1,2,light);rect(c,x+2,y+4,1,1,light);
}
function sideTraveler(c,x,y,walk){
 // Side profile follows the same approved head, large nose and tiny body.
 const dark="#382522",skin="#edbd93",shade="#c78f6e",hair="#654331";
 rect(c,x-6,y+29,15,1,"#405442");rect(c,x-4,y+18,10,8,dark);rect(c,x-3,y+19,8,5,"#697d95");
 rect(c,x-5+(walk?1:0),y+24,5,5,"#3d4b4a");rect(c,x+1-(walk?1:0),y+24,5,5,"#3d4b4a");
 rect(c,x-6+(walk?1:0),y+28,7,2,dark);rect(c,x+1-(walk?1:0),y+28,7,2,dark);
 rect(c,x-5+(walk?1:0),y+20,3,5,skin);
 poly(c,[[x-8,y+2],[x+4,y+2],[x+8,y+6],[x+8,y+15],[x+4,y+19],[x-6,y+19],[x-10,y+15],[x-10,y+6]],dark);
 poly(c,[[x-7,y+3],[x+3,y+3],[x+7,y+7],[x+7,y+14],[x+3,y+18],[x-5,y+18],[x-9,y+14],[x-9,y+7]],skin);
 rect(c,x-8,y+13,3,3,shade);rect(c,x-5,y+16,8,2,shade);rect(c,x-7,y+4,3,2,"#f6d6ad");
 poly(c,[[x-9,y+6],[x-9,y+2],[x-5,y],[x+4,y],[x+7,y+3],[x+6,y+6],[x+2,y+4],[x-3,y+5],[x-7,y+7]],hair);
 rect(c,x+2,y+8,4,1,hair);rect(c,x+3,y+10,3,5,dark);rect(c,x+3,y+10,1,1,"#fff4d3");
 ovalNose(c,x+9,y+13,skin,dark);
}
function hollowedSprite(c,x,y){
 // Concept-art study: still human; gaunt posture, heavy brows, drooping oval nose and ragged clothes.
 const dark="#382522",s="#d5ae89",shade="#a47b66";
 rect(c,x-8,y+39,18,2,"#394839");poly(c,[[x-6,y+19],[x+5,y+19],[x+8,y+30],[x+4,y+33],[x-5,y+31],[x-8,y+27]],dark);
 rect(c,x-5,y+21,10,10,"#77684d");rect(c,x-1,y+21,3,8,s);rect(c,x-2,y+24,5,1,shade);rect(c,x-2,y+27,5,1,shade);
 rect(c,x-9,y+22,4,11,dark);rect(c,x-8,y+23,2,9,s);rect(c,x+6,y+23,4,10,dark);rect(c,x+7,y+24,2,8,s);
 rect(c,x-5,y+31,4,8,"#6e604a");rect(c,x+2,y+31,4,8,"#6e604a");rect(c,x-7,y+38,6,2,s);rect(c,x+2,y+38,7,2,s);
 poly(c,[[x-6,y],[x+5,y],[x+9,y+4],[x+9,y+14],[x+6,y+19],[x+3,y+21],[x-5,y+20],[x-9,y+15],[x-10,y+6]],dark);
 poly(c,[[x-5,y+1],[x+4,y+1],[x+8,y+5],[x+8,y+13],[x+5,y+18],[x+2,y+20],[x-4,y+19],[x-8,y+14],[x-9,y+6]],s);
 rect(c,x-5,y+2,5,2,"#e8ceb0");rect(c,x-8,y+12,3,5,shade);rect(c,x+5,y+12,3,5,shade);
 rect(c,x-7,y+7,6,2,dark);rect(c,x+2,y+7,6,2,dark);rect(c,x-6,y+10,4,4,dark);rect(c,x+3,y+10,4,4,dark);rect(c,x-5,y+10,1,1,"#e8ceb0");rect(c,x+4,y+10,1,1,"#e8ceb0");
 rect(c,x-6,y+5,1,2,shade);rect(c,x+5,y+4,1,2,shade);ovalNose(c,x,y+12,s,dark,true);
}
function person(c,x,y,skin,shirt,hair,walk=0,beard=false){
 // Same large round head, oversized oval nose, tiny torso and big feet as the supplied base model.
 x=Math.round(x);y=Math.round(y);const dark="#382522";
 rect(c,x-7,y+27,17,2,"#405442");rect(c,x-6,y+18,12,9,dark);
 rect(c,x-5,y+18,10,5,shirt);rect(c,x-7,y+19,3,6,skin);rect(c,x+5,y+19,3,6,skin);
 rect(c,x-5+(walk?1:0),y+24,5,4,"#3d4b4a");rect(c,x+1-(walk?1:0),y+24,5,4,"#3d4b4a");
 rect(c,x-6+(walk?1:0),y+27,6,2,dark);rect(c,x+1-(walk?1:0),y+27,6,2,dark);
 poly(c,[[x-8,y+1],[x+6,y+1],[x+10,y+5],[x+10,y+15],[x+6,y+19],[x-6,y+19],[x-10,y+15],[x-10,y+5]],dark);
 poly(c,[[x-7,y+2],[x+5,y+2],[x+9,y+6],[x+9,y+14],[x+5,y+18],[x-5,y+18],[x-9,y+14],[x-9,y+6]],skin);
 rect(c,x-8,y+12,3,4,"#c08769");rect(c,x+5,y+14,3,2,"#c08769");rect(c,x-6,y+3,4,2,"#f0d5b2");
 poly(c,[[x-9,y+6],[x-9,y+2],[x-6,y-1],[x+6,y-1],[x+9,y+2],[x+9,y+7],[x+5,y+4],[x+1,y+5],[x-3,y+3],[x-6,y+5]],hair);
 rect(c,x-5,y+8,3,5,dark);rect(c,x+3,y+8,3,5,dark);rect(c,x-5,y+8,1,1,"#fff4d3");rect(c,x+3,y+8,1,1,"#fff4d3");rect(c,x-6,y+6,3,1,hair);rect(c,x+3,y+6,3,1,hair);
 if(beard){rect(c,x-6,y+14,12,3,hair);rect(c,x-4,y+17,8,2,hair);}
 // An elongated, rounded oval, roughly one third of the head width and half its height.
 ovalNose(c,x,y+12,skin,dark);
}
const skin=["#edbd93","#c38b62","#916444","#d79d76","#f0cb9f"],shirts=["#697d95","#a45142","#7b954d","#c19454","#758b79"],hair=["#654331","#322b27","#ae7d43","#49382d","#b7b39c"];
function character(c,x,y,i,walk){person(c,x,y,skin[i%5],shirts[i%5],hair[i%5],walk,i%4===2);}
function cityScene(index){
 const p=pal[index],r=random(3109),cv=surface(),c=cv.getContext("2d");c.imageSmoothingEnabled=false;sky(c,p,r,1);
 for(let i=0;i<22;i++){const x=i*23+r()*7,y=94-r()*27,w=16+r()*12,h=28+r()*17;rect(c,x,y,w,h,"#6a8784");rect(c,x+2,y+2,w-4,2,"#a5b7a3");for(let yy=y+7;yy<y+h-4;yy+=7)for(let xx=x+3;xx<x+w-2;xx+=6)rect(c,xx,yy,2,3,"#8fa6a1");}
 grass(c,p,r,0,120,W,150);
 rect(c,0,164,W,60,p.pavement);rect(c,0,175,W,42,p.road);
 rect(c,0,173,W,2,"#645e50");rect(c,0,217,W,2,"#665d4d");rect(c,0,219,W,9,p.pavement);
 for(let x=0;x<W;x+=25){rect(c,x,166,22,1,"#8b8875");rect(c,x,223,21,1,"#a08d74");if(index<2)rect(c,x+3,194,14,2,"#c9b974");else if(r()>.5)rect(c,x+3,194,7,1,"#ab9c6e");}
 const b=[[-8,115,66,48,"#ad8769","#8e6555","BAKERY"],[76,95,70,67,"#bb9e7b","#7f6a5d","MARKET"],[164,109,60,54,"#a3a599","#626e68","PHARMACY"],[248,83,79,81,"#b48d71","#705c4e","AMERIGO"],[344,104,65,60,"#a6a48a","#6c7569","BOOKS"],[430,93,58,71,"#b89a7e","#86634f","CAFE"]];
 b.forEach(v=>cityBlock(c,r,...v.slice(0,6),index,v[6]));
 for(let i=0;i<8;i++){let x=62+i*62;lamp(c,x,133);if(index<2){rect(c,x-6,160,14,5,"#777c63");shrub(c,x-5,156,p,r);}else tree(c,x-8,145,15,p,r);}
 for(let i=0;i<12;i++){let x=r()*W,y=230+r()*36;tree(c,x,y,12+r()*17,p,r);}
 if(index===0){cart(c,184,181,"#ad5d4e");cart(c,352,201,"#577f86");cart(c,420,182,"#d1a05d");}
 if(index===1){cart(c,359,202,"#71858a");for(let i=0;i<4;i++){rect(c,253+i*17,145,10,11,"#dbcca1");rect(c,254+i*17,146,8,2,"#a85947");rect(c,254+i*17,150,7,1,"#766e5d");}}
 if(index===2){cart(c,349,203,"#777464");rect(c,359,204,7,4,"#423e35");for(let i=0;i<42;i++){let x=r()*W,y=175+r()*45;rect(c,x,y,1+r()*4,1,"#4d5c46");if(r()>.4)shrub(c,x,y,p,r);}for(let i=0;i<6;i++){let x=25+i*76;tree(c,x,154,21,p,r);}}
 return cv;
}
function frontierScene(index,kind="mountain"){
 const p=pal[index],r=random(4528+index*33),cv=surface(),c=cv.getContext("2d");c.imageSmoothingEnabled=false;
 const flat=["swamp","river","industrial","western","civic","harbor"].includes(kind),desert=kind==="desert";
 const pp=desert?{...p,ground:"#c1a570",leaf:["#5c6d45","#798553","#9b9c5c","#c1b976"],road:"#c8ad83"}:p;
 sky(c,pp,r,flat?1:desert?2:0);grass(c,pp,r,0,110,W,160);
 if(kind==="swamp"||kind==="river"||kind==="harbor"||kind==="coast"||kind==="rain"){poly(c,[[0,122],[140,119],[196,141],[290,132],[480,128],[480,168],[328,177],[217,154],[113,162],[0,150]],"#4e8289");for(let i=0;i<35;i++){rect(c,r()*W,131+r()*24,8+r()*12,1,"#7ea6a0");}}
 for(let i=0;i<23;i++){const x=i*22+r()*7,y=110+r()*12;if(desert){rect(c,x,y,3,12,"#617a4c");rect(c,x-4,y+4,5,2,"#698656");}else tree(c,x,y-24,20+r()*18,pp,r,kind==="mountain"||kind==="rain");}
 poly(c,[[0,187],[130,175],[227,185],[322,174],[480,194],[480,224],[321,210],[231,220],[134,207],[0,222]],pp.road);
 for(let i=0;i<85;i++){let x=r()*W,y=187+r()*26;rect(c,x,y,1+r()*4,1,"#a98f64");}
 if(index===3){ // Migration: temporary shelters and repaired utility outpost, no named location.
  cityBlock(c,r,264,111,89,67,"#9e9f8c","#718177",1,"WORKS");
  for(let x of [32,84,145,213]){poly(c,[[x,166],[x+18,134],[x+37,166]],"#776c50");poly(c,[[x+2,165],[x+18,136],[x+34,165]],"#b2a17b");rect(c,x+15,151,6,15,"#6f6549");}
  for(let x of [366,398,432]){rect(c,x,126,3,40,"#536b62");rect(c,x-5,134,13,2,"#9fa68b");}
  fence(c,260,172,128);for(let i=0;i<7;i++)crate(c,21+i*11,177);
 }else if(kind==="industrial"||kind==="rain"||kind==="river"){
   const isRiver=kind==="river";
   cityBlock(c,r,20,120,98,56,"#a67e65","#6c6960",1,isRiver?"FREIGHT":"REPAIR");
   cityBlock(c,r,161,106,105,70,"#a48b74","#696f64",1,kind==="rain"?"MUSIC":"WORKSHOP");
   if(isRiver){for(let x of [301,338,375]){rect(c,x,116,24,59,"#acaa8c");rect(c,x+2,111,20,7,"#d2c8a3");rect(c,x+3,122,3,50,"#cfcaab");rect(c,x+19,121,3,50,"#858773");}}
   else {for(let x of [38,189,226]){rect(c,x,81,10,31,"#756050");rect(c,x+1,81,2,29,"#9a8169");rect(c,x-1,79,12,3,"#504b40");}cottage(c,r,329,136,57,38,pp,"timber");}
   for(let x=15;x<465;x+=18){rect(c,x,230,5,17,"#785c43");}rect(c,0,233,W,2,"#626d67");rect(c,0,242,W,2,"#626d67");
 }else if(kind==="civic"){cityBlock(c,r,13,115,76,58,"#a9a89a","#767e72",1,"ARCHIVE");cottage(c,r,151,126,109,48,pp,"civic");rect(c,143,123,124,4,"#d2c8a3");for(let x=148;x<265;x+=18){rect(c,x,128,5,44,"#d8d3b6");rect(c,x+4,128,2,44,"#a9a38f");}rect(c,140,175,133,4,"#b5b29e");cityBlock(c,r,321,112,85,62,"#ae9a82","#777c70",1,"CIVIC");}
 else if(kind==="harbor"){cityBlock(c,r,15,88,50,87,"#969e99","#606f6f",2,"");cityBlock(c,r,401,77,55,100,"#8f9290","#626d6c",2,"");rect(c,118,123,220,54,"#a29e86");for(let x=118;x<=335;x+=25){rect(c,x,113,16,16,"#b7b199");rect(c,x+2,115,3,11,"#c8c0a4");}rect(c,217,144,21,33,"#4b594e");rect(c,132,133,9,24,"#835970");rect(c,313,133,9,24,"#835970");market(c,74,180,40);market(c,349,180,39,"#5b6f91");}
 else if(kind==="dam"){poly(c,[[0,116],[180,115],[180,178],[0,178]],"#578d98");for(let i=0;i<18;i++)rect(c,r()*175,121+r()*53,12,1,"#8db7b3");rect(c,177,108,17,78,"#b5b4a0");rect(c,177,108,4,78,"#ddd5b3");for(let x=201;x<300;x+=19){rect(c,x,158,17,7,"#6b9598");}cityBlock(c,r,282,117,91,58,"#a8a68f","#70796b",1,"WATER");cottage(c,r,390,145,57,29,pp);}
 else{let s=desert?"desert":kind==="western"?"western":kind==="swamp"?"swamp":kind==="coast"?"shogun":"timber";
  cottage(c,r,23,138,61,39,pp,s);cottage(c,r,110,127,74,50,pp,s);cottage(c,r,228,137,64,41,pp,s);cottage(c,r,365,128,82,50,pp,s);
  if(kind==="coast"){rect(c,313,131,5,44,"#a4493b");rect(c,344,131,5,44,"#a4493b");rect(c,306,130,49,4,"#593d38");rect(c,309,139,42,4,"#a4493b");}
  if(kind==="swamp"){rect(c,314,140,36,30,"#a7aba0");rect(c,312,138,40,4,"#5e837e");rect(c,318,151,11,8,"#658d90");rect(c,337,153,7,17,"#635a49");rect(c,318,170,3,8,"#645846");}
  if(desert){rect(c,305,150,42,19,"#70959a");rect(c,304,148,44,2,"#ab956d");rect(c,306,152,40,1,"#a9c7b6");}
  if(!desert){garden(c,r,16,233,74,30);garden(c,r,103,237,64,26);fence(c,16,228,151);}
  market(c,194,179,42,"#a65742");market(c,313,181,44,"#557d75");
 }
 for(let i=0;i<12;i++)crate(c,180+(i%6)*12,225+Math.floor(i/6)*10);
 for(let i=0;i<14;i++){let x=r()*W,y=245+r()*19;shrub(c,x,y,pp,r);}
 return cv;
}
// Preserve the original environments and their historical illustrations.
const archiveScenes=[cityScene(0),cityScene(1),cityScene(2),frontierScene(3),frontierScene(4,"mountain"),frontierScene(5,"coast")];
function aftermathScene(kind){
 const cv=surface(),c=cv.getContext("2d"),r=random(2022+kind);c.imageSmoothingEnabled=false;
 c.drawImage(kind===2?archiveScenes[3]:archiveScenes[2],0,0);
 if(kind===0){
  // An unevenly damaged watershed and blighted plants, not a universal infection.
  poly(c,[[315,221],[337,217],[369,223],[405,220],[446,228],[480,224],[480,247],[453,250],[406,243],[368,249],[336,240],[311,239]],"#567975");
  for(let i=0;i<28;i++){let x=330+r()*150,y=228+r()*13;rect(c,x,y,2+r()*7,1,i%2?"#89936d":"#3c625b");}
  for(let x of [288,344,428,461]){rect(c,x,240,3,21,"#62563c");rect(c,x-5,246,7,2,"#777448");rect(c,x+2,241,8,2,"#777448");rect(c,x-4,239,3,7,"#4d5137");}
 }else if(kind===1){
  // Abandoned street, barricaded windows; the Hollowed is a separate character.
  for(let x of [261,277,293,351,367]){rect(c,x,146,13,3,"#88714f");rect(c,x,151,13,3,"#9d8560");}
  for(let x of [312,324,336]){rect(c,x,216,5,12,"#68523b");rect(c,x-1,220,8,2,"#b09967");}
  rect(c,311,222,32,3,"#7e6b4a");
 }else{
  // Worn regional infrastructure and uneven maintenance.
  for(let i=0;i<21;i++){let x=265+r()*75,y=126+r()*43;rect(c,x,y,2+r()*4,1,"#786f56");}
  rect(c,362,155,3,13,"#7a6a4b");rect(c,365,155,17,2,"#7a6a4b");
  for(let x of [372,395,418]){rect(c,x,178,9,6,"#726b56");rect(c,x+1,179,5,1,"#9b9475");}
 }
 return cv;
}
const scenes=[archiveScenes[0],archiveScenes[1],aftermathScene(0),aftermathScene(1),archiveScenes[3],aftermathScene(2),archiveScenes[4],archiveScenes[5]];
const LAST_SCENE=scenes.length-1;
function drawPeople(c,idx,t,stationary=false){
 const data=idx===0?[[190,140,0],[266,166,1],[336,142,2],[388,180,3],[443,140,4],[128,191,5],[307,214,6]]:idx===1?[[282,145,0],[374,168,2]]:(idx===2||idx===3)?[]:idx===4?[[143,171,0],[206,190,1],[321,176,2],[399,190,3]]:idx===6?[[195,184,0],[264,170,1],[315,188,2],[366,206,3],[416,177,4],[120,210,5]]:idx===5?[[315,182,1],[390,182,3]]:[[166,189,0],[224,186,1],[270,205,2],[330,178,3],[396,190,4],[430,212,5]];
 data.forEach(([x,y,i])=>{let d=stationary?0:Math.sin(t*.55+i*1.8)*8;character(c,x+d,y,i,stationary?0:Math.floor(t*4+i)%2);});
}
const world=$("world"),ctx=world.getContext("2d");ctx.imageSmoothingEnabled=false;
let current=0,target=0,clock=0,lastTime=0,lastIndex=-1,visible=true,driver=null,progressState={p:0};
const sceneDate=$("scene-date"),sceneName=$("scene-name"),progress=$("journey-progress"),props=$("archive-props"),journey=$("journey");
const nav=[...document.querySelectorAll("[data-nav]")];
// Five independent Hollowed at varied depths; three added within the mobile crop.
// Foot positions are anchored to the street; reduced motion keeps every figure stationary.
function drawHollowedStreet(c,t,still){
 const figures=[
  {x:308,foot:181,scale:.62,phase:2.4,sway:2,flip:true},
  {x:285,foot:219,scale:.82,phase:.9,sway:3,flip:false},
  {x:337,foot:202,scale:.93,phase:0,sway:3,flip:false},
  {x:320,foot:237,scale:1,phase:3.6,sway:3,flip:true},
  {x:408,foot:228,scale:1,phase:1,sway:3,flip:false}
 ];
 figures.sort((a,b)=>a.foot-b.foot).forEach(f=>{
  const drift=still?0:Math.sin(t*.42+f.phase)*f.sway;
  c.save();c.translate(Math.round(f.x+drift),f.foot);c.scale(f.flip?-f.scale:f.scale,f.scale);
  hollowedSprite(c,0,-41);c.restore();
 });
}
function composite(index,alpha,t,zoom){
 if(alpha<=0)return;ctx.save();ctx.globalAlpha=alpha;const z=reduced?1:zoom;const dw=W*z,dh=H*z;ctx.translate(Math.round(-(dw-W)*.64),Math.round(-(dh-H)*.48));ctx.scale(z,z);ctx.drawImage(scenes[index],0,0);drawPeople(ctx,index,t,reduced);if(index===3)drawHollowedStreet(ctx,t,reduced);
 if(index===4||index===6||index===7){ctx.globalAlpha=alpha*.42;for(let j=0;j<7;j++){let xx=320+(j*17)%75,yy=66+(j*11)%22;rect(ctx,xx+Math.sin(t*.6+j)*3,yy,2,1,"#f2e1ab");}}
 ctx.restore();
}
function render(value,time){
 const v=clamp(value,0,LAST_SCENE),lower=Math.floor(v),next=Math.min(LAST_SCENE,lower+1),f=reduced?Math.round(v)-lower:smooth(v-lower),index=Math.round(v);
 ctx.clearRect(0,0,W,H);composite(lower,1,time,1+(.045*(v-lower)));if(next!==lower)composite(next,f,time,1.045-.045*f);
 const overlay=reduced?(index===1?1:0):clamp(1-Math.abs(v-1)*1.9,0,1);
 props.style.opacity=String(overlay);props.style.transform="translateY("+Math.round((1-overlay)*28)+"px) rotate(-5deg)";
 progress.style.transform="scaleX("+v/LAST_SCENE+")";
 if(lastIndex!==index){sceneDate.textContent=dates[index];sceneName.textContent=names[index];nav.forEach((el,i)=>{if(i===index)el.setAttribute("aria-current","step");else el.removeAttribute("aria-current");});lastIndex=index;}
}
function measure(raw=null){const b=journey.getBoundingClientRect(),span=Math.max(1,journey.offsetHeight-innerHeight),pos=raw===null?-b.top:raw*span/LAST_SCENE;const steps=[...document.querySelectorAll(".story-step")].map(el=>el.getBoundingClientRect().top-b.top);const trail=$("history").getBoundingClientRect();const hold=trail.bottom-b.top-Math.min(innerHeight*.48,360);if(pos<=hold)return 0;if(pos<steps[1])return clamp((pos-hold)/Math.max(1,steps[1]-hold),0,1);for(let k=1;k<LAST_SCENE;k++)if(pos<steps[k+1])return k+clamp((pos-steps[k])/Math.max(1,steps[k+1]-steps[k]),0,1);return LAST_SCENE;}
function setMotion(v){reduced=v;document.body.classList.toggle("reduce-motion",v);$("motion-toggle").setAttribute("aria-pressed",String(v));$("motion-state").textContent=v?"off":"on";try{localStorage.setItem("amerigo-reduced",v?"1":"0");}catch{}if(driver){driver.scrollTrigger?.kill();driver.kill();driver=null;}if(!v&&window.gsap&&window.ScrollTrigger){try{gsap.registerPlugin(ScrollTrigger);progressState.p=0;driver=gsap.fromTo(progressState,{p:0},{p:LAST_SCENE,ease:"none",scrollTrigger:{trigger:journey,start:"top top",end:"bottom bottom",scrub:.55,invalidateOnRefresh:true}});}catch{driver=null;}}target=measure();current=target;render(current,clock);}
let saved=null;try{saved=localStorage.getItem("amerigo-reduced");}catch{}
setMotion(reducedQuery.matches||saved==="1");
$("motion-toggle").addEventListener("click",()=>setMotion(!reduced));
reducedQuery.addEventListener?.("change",e=>setMotion(e.matches));
function tick(now){const elapsed=lastTime?Math.min((now-lastTime)/1000,.05):0;lastTime=now;
 if(visible&&!document.hidden){if(!reduced)clock+=elapsed;target=driver&&!reduced?measure(progressState.p):measure();const old=current;current=reduced?target:driver?target:mix(current,target,1-Math.exp(-elapsed*12));if(Math.abs(current-target)<.001)current=target;if(!reduced||Math.abs(old-current)>.001)render(current,clock);}
 requestAnimationFrame(tick);}
if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)render(measure(),clock);},{rootMargin:"200px"}).observe(journey);
requestAnimationFrame(tick);
const history=[["1896","A movement begins","In the Levant, merchant cities, kingdoms and religious communities had long shared trade routes. Qadir al-Huradi began preaching a movement that rejected secular government and demanded submission to his teachings. What began with followers and sermons grew into a movement seeking political and territorial power.",0],["1907","The conquest of Qasr Zahil","The trading city of Qasr Zahil fell to al-Huradi's forces. Its conquest established a pattern of coercive rule, property seizure and restrictions on communities that did not accept the new authority. Neighboring rulers began to confront a changing regional order.",0],["1921","An empire divided","Al-Huradi died, leaving commanders and descendants to compete for succession. Separate kingdoms emerged, each claiming legitimacy. Over the following decades, petroleum and mineral wealth strengthened their rulers, while censorship and inequality marked many of the territories.",0],["1939–1945","A world at war","Madoff Tittler's Third Try of Germoney and the Knotseers plunged Seurope into war. Among the era's disturbing legacies was Project Kibroth, a secret research program concerned with biological survival. Its incomplete findings would outlive the regime that created it.",2],["1945","Operation Paperweight","As Germoney collapsed, Amerigo recovered scientific records and recruited researchers through Operation Paperweight. Fragments of Project Kibroth survived the war. What the recovered research would ultimately mean for humanity was not yet understood.",0],["1947","A new charter","An international agreement negotiated through the United Nuisance established an autonomous scientific territory in the Levant. Its civilian charter supported medicine, agriculture, engineering and scientific cooperation. Existing residents received legal protections and access to developing services. Behind the agreement, Amerigonian officials also sought an overseas home for research they considered too dangerous to conduct on their own soil.",3],["1951","The city without gods","New Jeruzillum opened as a secular scientific city. Its universities, hospitals and water-treatment projects drew workers, students and patients from neighboring regions. Religious practice was protected under civil law, and its prosperity challenged surrounding monarchies. Beneath its universities and hospitals, Project Kibroth continued in classified underground laboratories, far from the Amerigonian mainland.",4],["1960","A new president","Pritchard Dixon defeated Ken F. Candy in Amerigo's presidential election. His administration confronted the growing influence of the Soviet Onion and its ties to Cubanana, where Pidél Cassholé's government had become a major concern for Amerigonian national security.",0],["1962","Thirteen days on the brink","The Cubanana missile standoff brought the Soviet Onion and Amerigo close to nuclear war. For thirteen days in October, tensions rose as both governments raised military readiness. Negotiation ultimately ended the crisis, but the fear of a catastrophic conflict remained.",1],["1963","A defense for the future","After the missile crisis, Kibroth research was ordered sealed. Amerigo authorized Project Ark to prepare for catastrophic biological emergencies. Over the following decades, specialists developed protected agriculture, water systems and regional infrastructure capable of supporting some communities under extreme conditions.",3],["1984","A city under pressure","An attack on New Jeruzillum's SPAMMMM medical academy changed the city's relationship with its neighbors. Border inspections and security measures tightened, complicating ordinary travel, education and commerce. The city remained a center of learning despite growing pressure.",1],["2001","The War on Huradi Terror","Attacks destroyed the Global Transaction Center in Yawk City and struck the Hexagon. President Gordon W. Shrub declared a global War on Huradi Terror. Amerigo deployed forces overseas and increased support for New Jeruzillum, reshaping international relations.",1],["2002","Old research resurfaces","After the attacks of 2001, Amerigonian officials reassessed unusual biological threats. Under Dr. Ronnie Couchy, classified Kibroth research was reopened with a defensive mandate. Much of the work remained unknown to the public.",0],["2012–2013","The fall of New Jeruzillum","Amerigo reduced its support in 2012. In 2013 New Jeruzillum fell to militant Huradist coalitions. Evacuation scattered its people. The underground research complex was seized, along with surviving Kibroth records. The city's disappearance would have consequences far beyond its borders.",2],["2014","Research crosses borders","A scientific partnership between Buyhran and Chynara began after the fall of New Jeruzillum. Later historical accounts connect this period to renewed Kibroth research, but the full circumstances and surviving evidence remain incomplete.",0],["Late 2019","The first cases","A research accident in Buyhran preceded the earliest cases of an unfamiliar respiratory illness. Reports and early evidence were concealed. The name that eventually reached the public was Modelo-virus 9D; the illness was only the first visible phase of a much wider catastrophe.",1],["2020","The Great Undoing begins","The illness called Modelo-virus 9D spread internationally. Governments initially understood it as a dangerous pandemic virus. It was the misunderstood respiratory precursor to the wider biological and ecological catastrophe associated with Kibroth. Amerigo activated Project Ark as the surrounding world deteriorated.",1]];
const dateBox=$("archive-dates"),trail=$("trail-window"),track=$("trail-track"),traveler=$("time-traveler"),sprite=$("traveler-sprite").getContext("2d"),range=$("trail-range");let archiveIndex=0,walkX=0,walkTarget=0,walkFrame=0,walkRAF=0,walkLast=0,walkFacing=1;
history.forEach((h,i)=>{const b=document.createElement("button");b.type="button";b.className="trail-stop";const year=document.createElement("strong"),title=document.createElement("span");year.textContent=h[0];title.textContent=h[1];b.append(year,title);b.addEventListener("click",()=>selectDate(i));dateBox.append(b);});
function spriteDraw(moving){sprite.clearRect(0,0,28,34);sprite.save();if(walkFacing<0){sprite.translate(28,0);sprite.scale(-1,1);}if(moving)sideTraveler(sprite,12,1,Math.floor(walkFrame/5)%2);else character(sprite,14,1,0,0);sprite.restore();}
function walkTick(ts){const dt=walkLast?Math.min(45,ts-walkLast):16;walkLast=ts;const delta=walkTarget-walkX;const moving=!reduced&&Math.abs(delta)>.6;walkX=moving?walkX+Math.sign(delta)*Math.min(Math.abs(delta),Math.max(2,Math.abs(delta)*.1)*dt/16):walkTarget;traveler.style.left=walkX+"px";walkFrame++;spriteDraw(moving);if(moving)walkRAF=requestAnimationFrame(walkTick);else{walkRAF=0;walkLast=0;}}
function moveTraveler(i,scroll){const b=dateBox.children[i];if(!b)return;walkTarget=b.offsetLeft+b.offsetWidth/2;walkFacing=walkTarget>=walkX?1:-1;if(reduced){walkX=walkTarget;traveler.style.left=walkX+"px";spriteDraw(false);}else if(!walkRAF)walkRAF=requestAnimationFrame(walkTick);if(scroll)trail.scrollTo({left:Math.max(0,walkTarget-trail.clientWidth/2),behavior:reduced?"auto":"smooth"});}
function selectDate(i,scroll=true){archiveIndex=clamp(i,0,history.length-1);const h=history[archiveIndex];$("archive-year").textContent=h[0];$("archive-title").textContent=h[1];$("archive-body").textContent=h[2];$("trail-count").textContent=String(archiveIndex+1).padStart(2,"0")+" / "+history.length;range.value=String(archiveIndex);range.setAttribute("aria-valuetext",h[0]+" — "+h[1]);[...dateBox.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(j===archiveIndex)));$("archive-prev").disabled=archiveIndex===0;$("archive-next").disabled=archiveIndex===history.length-1;const a=$("history-art").getContext("2d");a.imageSmoothingEnabled=false;a.clearRect(0,0,192,112);a.drawImage(archiveScenes[h[3]],110,65,320,187,0,0,192,112);moveTraveler(archiveIndex,scroll);}
range.max=String(history.length-1);range.addEventListener("input",()=>selectDate(Number(range.value)));$("archive-prev").addEventListener("click",()=>selectDate(archiveIndex-1));$("archive-next").addEventListener("click",()=>selectDate(archiveIndex+1));trail.addEventListener("keydown",e=>{if(e.target===trail&&["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();selectDate(e.key==="Home"?0:e.key==="End"?history.length-1:archiveIndex+(e.key==="ArrowRight"?1:-1));}});let trailTimer;trail.addEventListener("scroll",()=>{clearTimeout(trailTimer);trailTimer=setTimeout(()=>{const center=trail.scrollLeft+trail.clientWidth/2;const nearest=[...dateBox.children].reduce((best,b,i)=>Math.abs(b.offsetLeft+b.offsetWidth/2-center)<best.d?{i,d:Math.abs(b.offsetLeft+b.offsetWidth/2-center)}:best,{i:archiveIndex,d:Infinity});if(Math.abs(center-walkTarget)>trail.clientWidth*.47)selectDate(nearest.i,false);},160);},{passive:true});window.addEventListener("resize",()=>moveTraveler(archiveIndex,false));selectDate(0,false);
for(const cv of document.querySelectorAll(".vignette")){const c=cv.getContext("2d");c.imageSmoothingEnabled=false;c.drawImage(archiveScenes[4],160,119,144,88,0,0,144,88);const k=cv.dataset.vignette;if(k==="people"){character(c,35,43,0,0);character(c,68,42,2,0);character(c,101,46,4,0);}else if(k==="memory"){rect(c,25,45,95,32,"#917250");rect(c,27,45,91,3,"#c5a572");poly(c,[[48,51],[68,47],[78,52],[98,48],[98,70],[78,73],[68,69],[48,72]],"#e9dab2");rect(c,73,53,2,19,"#958363");for(let j=0;j<4;j++){rect(c,52,55+j*3,16,1,"#968a6c");rect(c,79,55+j*3,15,1,"#968a6c");}}else{market(c,12,35,40);garden(c,random(11),72,49,67,36);character(c,61,42,3,0);}}
const places=[["Sheatle","Specific Northwest",-122.33,47.61,"Rain, music and independent neighborhoods shape the former waterfront city. Repaired warehouses and improvised venues coexist with the infrastructure that residents depend on.","rain"],["Fishoula","Fontana",-114,46.87,"Once a center of scientific learning, Fishoula is now a dangerous landscape of damaged campuses, clinics, workshops and overgrown streets.","ruins"],["Peaceblossom Ranch","Fontana region",-113.2,47.25,"Founded in 2055, the remote mountain commune grew around a natural spring. Timber homes, gardens and practical skills shape everyday life. The map shows only its broad region.","mountain"],["San Guermo","Specific Coast",-117.16,32.72,"Inherited books, manga and tabletop culture helped shape a neo-feudal society within a repaired coastal city. Archives and knowledge are prized.","coast"],["Freenux","Desert Southwest",-112.07,33.45,"Dunubis culture and T-ism coexist with commerce and a hereditary emirate. Shade, water and skilled utility workers matter in the desert.","desert"],["Benvor","Rocky Mountain Front Range",-104.99,39.74,"Reservoirs and waterworks sustain the city. Skilled maintenance crews keep vital services running amid competing political visions.","dam"],["Houstank","Tejas · Gulf of Amerigo",-95.37,29.76,"A frontier republic with exaggerated Western culture. Ranching, merchants and old industrial infrastructure share a humid Gulf of Amerigo coastline.","western"],["St Lucian","Central river corridor",-90.2,38.63,"Freight depots, grain stores, river works and rail yards make this city a center for moving and preserving supplies.","river"],["Detroilet","Great Inland Lakes",-83.05,42.33,"Old factories, railways and repair shops sustain a tradition of manufacturing through finite materials and skilled labor.","industrial"],["Tempeh","Phloorduh · Gulf of Amerigo",-82.46,27.95,"Trailers, marinas, scrap yards and workshops conceal a tradition of practical invention. Storms and saltwater make repair a daily necessity.","swamp"],["Warrington","Mid-Gigantic Coast",-77.04,38.91,"Repaired civic buildings and archives preserve the symbols of old Amerigo. The capital's wider claims to authority remain contested.","civic"],["New Yawkershire","Northeastern harbor",-74,40.71,"A knightly society has taken root among metropolitan ruins, borough markets, fortified approaches and skilled metalworkers.","harbor"]];
const list=$("place-list"),indexText=$("atlas-text"),search=$("place-search"),status=$("map-status");let selected=0,map=null,markers=[],loaded=false;
const wikiLocationIds={"Warrington":"location-warrington","Detroilet":"location-detroilet","St Lucian":"location-st-lucian","Freenux":"location-freenux","Houstank":"location-houstank","Benvor":"location-benvor","Sheatle":"location-sheatle","Tempeh":"location-tempeh","San Guermo":"location-san-guermo","New Yawkershire":"location-new-yawkershire","Fishoula":"location-fishoula","Peaceblossom Ranch":"location-peaceblossom-ranch"};
const artCache={};
function locationArt(kind){if(!artCache[kind])artCache[kind]=kind==="ruins"?cityScene(2):frontierScene(4,kind);return artCache[kind];}
function selectPlace(i,fly=true){const p=places[i];if(!p)return;selected=i;$("place-name").textContent=p[0];$("place-region").textContent=p[1];$("place-description").textContent=p[4];$("place-wiki").href="./wiki.html#"+wikiLocationIds[p[0]];const c=$("place-art").getContext("2d");c.imageSmoothingEnabled=false;c.clearRect(0,0,240,144);c.drawImage(locationArt(p[5]),80,65,380,205,0,0,240,144);
 [...list.children].forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));markers.forEach((m,j)=>{m.classList.toggle("active",i===j);m.setAttribute("aria-pressed",String(i===j));});if(fly&&map&&loaded)map.focus(p[2],p[3],p[0]==="Peaceblossom Ranch"?2.5:3.3);}
places.forEach((p,i)=>{let b=document.createElement("button");b.type="button";let strong=document.createElement("strong"),small=document.createElement("small");strong.textContent=p[0];small.textContent=p[1];b.append(strong,small);b.addEventListener("click",()=>selectPlace(i));list.append(b);let a=document.createElement("article"),h=document.createElement("h3"),para=document.createElement("p");h.textContent=p[0];para.textContent=p[4];const link=document.createElement("a");link.className="text-link";link.href="./wiki.html#"+wikiLocationIds[p[0]];link.textContent="Read the location history ↗";a.append(h,para,link);indexText.append(a);});
search.addEventListener("input",()=>{let count=0,q=search.value.trim().toLowerCase();[...list.children].forEach((b,i)=>{b.hidden=!(places[i][0]+" "+places[i][1]).toLowerCase().includes(q);if(!b.hidden)count++;});$("no-results").hidden=count>0;});
selectPlace(0,false);
function overview(){if(map&&loaded)map.overview();}
$("map-reset").addEventListener("click",overview);
let mapStarted=false;
function mapFail(){status.hidden=false;status.textContent="The local geographic file could not be loaded. The settlement index remains available.";}
function startMap(){
 if(mapStarted)return;mapStarted=true;
 const frame=$("world-atlas"),svg=$("atlas-svg"),layer=$("geo-layer"),markerLayer=$("atlas-markers");
 const NS="http://www.w3.org/2000/svg", merc=lat=>Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*180/Math.PI, project=(lon,lat)=>[(lon+138)*16,(merc(60)-merc(lat))*16];
 let width=1,height=1,scale=1,minScale=1,tx=0,ty=0,anim=0,drag=null,pointers=new Map();
 const bounds=[1376,1013.9],west=project(-125,50),east=project(-66,24);
 const waterNames=[["Specific Ocean",-124.5,35.2],["Gigantic Ocean",-69.7,34.5],["Gulf of Amerigo",-89.5,25.3]];
 const waterLabels=document.createElementNS(NS,"g");waterLabels.setAttribute("class","atlas-water-labels");waterLabels.setAttribute("aria-hidden","true");svg.append(waterLabels);
 const waterText=waterNames.map(([name,lon,lat])=>{const el=document.createElementNS(NS,"text");el.textContent=name;el.setAttribute("text-anchor","middle");el.setAttribute("dominant-baseline","middle");waterLabels.append(el);return {el,p:project(lon,lat)};});

 function path(d,fill,stroke,sw){const p=document.createElementNS(NS,"path");p.setAttribute("d",d);p.setAttribute("fill",fill);p.setAttribute("stroke",stroke);p.setAttribute("stroke-width",sw);p.setAttribute("stroke-linejoin","round");p.setAttribute("stroke-linecap","round");p.setAttribute("fill-rule","evenodd");return p;}
 function clampView(){const margin=width*.12,w=bounds[0]*scale,h=bounds[1]*scale;tx=w<width?(width-w)/2:clamp(tx,width-w-margin,margin);ty=h<height?(height-h)/2:clamp(ty,height-h-height*.12,height*.12);}
 function paint(){layer.setAttribute("transform","translate("+tx+" "+ty+") scale("+scale+")");waterText.forEach(({el,p})=>{const x=tx+p[0]*scale,y=ty+p[1]*scale;el.setAttribute("x",x);el.setAttribute("y",y);el.setAttribute("visibility",x>45&&x<width-45&&y>25&&y<height-25?"visible":"hidden");});markers.forEach((b,i)=>{const p=project(places[i][2],places[i][3]),x=tx+p[0]*scale,y=ty+p[1]*scale;b.style.left=x+"px";b.style.top=y+"px";b.hidden=x<-18||x>width+18||y<-18||y>height+18;});}
 function moveTo(s,x,y,animate=true){cancelAnimationFrame(anim);const from=[scale,tx,ty],start=performance.now();if(reduced||!animate){scale=s;tx=x;ty=y;clampView();paint();return;}function step(now){const p=clamp((now-start)/460,0,1),t=smooth(p);scale=p===1?s:mix(from[0],s,t);tx=p===1?x:mix(from[1],x,t);ty=p===1?y:mix(from[2],y,t);clampView();paint();if(p<1)anim=requestAnimationFrame(step);else anim=0;}anim=requestAnimationFrame(step);}
 function fit(animate=true){const dx=east[0]-west[0],dy=east[1]-west[1],s=Math.min((width-48)/dx,(height-60)/dy);minScale=Math.max(.08,s*.75);const x=width/2-(west[0]+east[0])/2*s,y=height/2-(west[1]+east[1])/2*s;moveTo(s,x,y,animate);}
 function zoom(f,x=width/2,y=height/2,animate=true){const s=clamp(scale*f,minScale,Math.max(minScale*8,1.5)),r=s/scale;moveTo(s,x-(x-tx)*r,y-(y-ty)*r,animate);}
 function resize(){width=Math.max(1,frame.clientWidth);height=Math.max(1,frame.clientHeight);svg.setAttribute("viewBox","0 0 "+width+" "+height);fit(false);}
 function focus(lon,lat,factor){const p=project(lon,lat),s=clamp(minScale*factor,minScale,Math.max(minScale*8,1.5));moveTo(s,width/2-p[0]*s,height/2-p[1]*s);}
 map={overview:()=>fit(),focus};
 function point(e){const r=frame.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 function baseDrag(){const a=[...pointers.values()];if(!a.length){drag=null;frame.classList.remove("dragging");return;}drag={s:scale,x:tx,y:ty,mid:a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}:a[0],distance:a.length>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0};}
 frame.addEventListener("pointerdown",e=>{if(e.target.closest("button")||e.button>0)return;cancelAnimationFrame(anim);pointers.set(e.pointerId,point(e));frame.setPointerCapture(e.pointerId);frame.classList.add("dragging");baseDrag();});
 frame.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId)||!drag)return;pointers.set(e.pointerId,point(e));const a=[...pointers.values()];if(a.length>1&&drag.distance>0){const mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2},d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);scale=clamp(drag.s*d/drag.distance,minScale,Math.max(minScale*8,1.5));tx=mid.x-(drag.mid.x-drag.x)*scale/drag.s;ty=mid.y-(drag.mid.y-drag.y)*scale/drag.s;}else{tx=drag.x+a[0].x-drag.mid.x;ty=drag.y+a[0].y-drag.mid.y;}clampView();paint();});
 function release(e){pointers.delete(e.pointerId);baseDrag();}
 frame.addEventListener("pointerup",release);frame.addEventListener("pointercancel",release);frame.addEventListener("lostpointercapture",release);
 frame.addEventListener("wheel",e=>{if(!e.ctrlKey&&document.activeElement!==frame)return;e.preventDefault();const p=point(e);zoom(Math.exp(-e.deltaY*.0016),p.x,p.y,false);},{passive:false});
 frame.addEventListener("keydown",e=>{if(e.target!==frame)return;const k=e.key;if(["+","=","-","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home"].includes(k)){e.preventDefault();if(k==="+"||k==="=")zoom(1.4);else if(k==="-")zoom(1/1.4);else if(k==="Home")fit();else moveTo(scale,tx+(k==="ArrowLeft"?65:k==="ArrowRight"?-65:0),ty+(k==="ArrowUp"?65:k==="ArrowDown"?-65:0),false);}});
 $("map-plus").addEventListener("click",()=>zoom(1.4));$("map-minus").addEventListener("click",()=>zoom(1/1.4));
 fetch("./atlas-geography.json?v=1").then(r=>{if(!r.ok)throw Error("geography");return r.json();}).then(data=>{
 if(!data.land?.length||!data.lake?.length||!data.river?.length)throw Error("invalid geography");
 const g=document.createDocumentFragment();for(const d of data.land)g.append(path(d,"url(#land-tone)","#758f7b",.8));for(const d of data.lake)g.append(path(d,"#7da5a9","#72969a",.65));for(const d of data.river)g.append(path(d,"none","#6e9ba4",.75));layer.append(g);
 places.forEach((p,i)=>{const b=document.createElement("button");b.type="button";b.className="atlas-pin";b.setAttribute("aria-label",p[0]);b.setAttribute("aria-pressed",String(i===selected));const dot=document.createElement("i"),label=document.createElement("span");label.textContent=p[0];b.append(dot,label);b.addEventListener("click",()=>selectPlace(i));markers.push(b);markerLayer.append(b);});
 loaded=true;status.hidden=true;["map-reset","map-plus","map-minus"].forEach(id=>$(id).disabled=false);selectPlace(selected,false);resize();if("ResizeObserver" in window)new ResizeObserver(resize).observe(frame);else window.addEventListener("resize",resize);
 }).catch(mapFail);
}
if("IntersectionObserver" in window){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();startMap();}},{rootMargin:"650px"});o.observe($("atlas"));}else startMap();

/* Horizontal threat expedition. Reuses the original pixel-art rendering primitives. */
function initThreats(){
 const journey=$("threat-journey"),canvas=$("threat-world"),track=$("threat-track");
 if(!journey||!canvas||!track)return;
 const c=canvas.getContext("2d");if(!c)return;c.imageSmoothingEnabled=false;
 const buttons=[...document.querySelectorAll("[data-threat]")],slides=[...track.children],N=slides.length;
 const stage=journey.querySelector(".threat-stage"),prev=$("threat-prev"),next=$("threat-next"),caption=$("threat-caption");
 const r=random(2087),microDots=Array.from({length:48},()=>[r()*480,r()*270,1+Math.floor(r()*3),r()*6.28]);
 const art=[];
 function disk(g,x,y,r,col){for(let yy=-r;yy<=r;yy++){const w=Math.floor(Math.sqrt(r*r-yy*yy));rect(g,x-w,y+yy,w*2+1,1,col);}}
 function micro(g,x,y,r,t){
  for(let i=0;i<14;i++){const a=i*Math.PI*2/14+t*.06,dx=Math.cos(a),dy=Math.sin(a);for(let q=r-3;q<r+11;q+=2)rect(g,x+dx*q-2,y+dy*q-2,5,5,"#9966b6");disk(g,Math.round(x+dx*(r+11)),Math.round(y+dy*(r+11)),4,"#b38bd1");}
  disk(g,x,y,r,"#4e326a");disk(g,x-2,y-2,r-3,"#79539d");disk(g,x-4,y-5,r-8,"#946db2");disk(g,x+4,y+6,r-13,"#644483");
  for(let i=0;i<9;i++){const a=i*2.4;disk(g,Math.round(x+Math.cos(a)*(r*.55)),Math.round(y+Math.sin(a)*(r*.55)),3,i%2?"#b89bd5":"#51396f");}
 }
 function background(i){const cv=surface(),g=cv.getContext("2d"),rand=random(670+i*13);g.imageSmoothingEnabled=false;
  if(i===0){rect(g,0,0,W,H,"#211c36");for(let y=0;y<H;y+=6)rect(g,0,y,W,1,"#2a2341");return cv;}
  if(i===1){rect(g,0,0,W,H,"#262b31");for(let y=0;y<H;y+=8)rect(g,0,y,W,1,"#303a3b");rect(g,0,219,W,51,"#263b35");return cv;}
  if(i===2){g.drawImage(scenes[2],0,0);poly(g,[[0,188],[65,176],[131,186],[211,165],[320,172],[480,150],[480,205],[340,221],[240,215],[130,232],[0,216]],"#527a72");for(let z=0;z<64;z++){let x=rand()*480,y=185+rand()*27;rect(g,x,y,2+rand()*8,1,z%2?"#7c9875":"#365e56");}for(let x of [265,324,404,454]){rect(g,x,136,5,38,"#594e3c");rect(g,x-11,143,13,3,"#6a6042");rect(g,x+4,149,13,3,"#6a6042");rect(g,x-9,135,3,12,"#594e3c");}return cv;}
  if(i===3){const p=pal[5];sky(g,p,rand);grass(g,p,rand,0,105,W,165);for(let x=0;x<W;x+=24)tree(g,x,80+rand()*45,30+rand()*25,p,rand,true);poly(g,[[0,270],[0,231],[130,207],[248,222],[350,196],[480,215],[480,270]],"#9c8967");for(let x of [35,183,445])tree(g,x,168,53,p,rand,true);return cv;}
  if(i===4){g.drawImage(archiveScenes[4],0,0);fence(g,255,174,115);fence(g,376,174,87);rect(g,275,171,34,6,"#816849");return cv;}
  g.drawImage(archiveScenes[4],0,0);for(let x of [263,288,333,359,403]){rect(g,x,192,18,12,"#695841");rect(g,x+1,193,16,2,"#b49b70");rect(g,x+2,195,14,7,"#39392e");}return cv;
 }
 function human(g,x,foot,s,which,step){g.save();g.translate(x,foot);g.scale(s,s);character(g,0,-29,which,step);g.restore();}
 function hollow(g,x,foot,s){g.save();g.translate(x,foot);g.scale(s,s);hollowedSprite(g,0,-41);g.restore();}
 function animal(g,x,y,flip=false){g.save();g.translate(x,y);if(flip)g.scale(-1,1);rect(g,-14,-9,24,10,"#564d3d");rect(g,-12,-11,16,4,"#807561");rect(g,9,-12,8,8,"#514e42");rect(g,14,-8,6,4,"#514e42");rect(g,10,-16,3,5,"#45443b");rect(g,14,-14,2,3,"#45443b");rect(g,15,-10,1,1,"#c7b27e");rect(g,-10,0,3,8,"#45443b");rect(g,5,0,3,8,"#45443b");rect(g,-19,-13,5,3,"#645e4b");rect(g,-16,-10,3,4,"#645e4b");g.restore();}
 function layer(i,a,t,p){if(a<=0)return;if(!art[i])art[i]=background(i);c.save();c.globalAlpha=a;c.drawImage(art[i],0,0);
  if(i===0){for(const [x,y,s,ph] of microDots){rect(c,x+Math.sin(t*.24+ph)*5,y+Math.cos(t*.2+ph)*3,s,s,"#78628f");}micro(c,336,124,47,t);micro(c,423,62,17,t);micro(c,232,187,21,t);}
  if(i===1){const m=smooth(clamp((p-.85)/.70,0,1));const foot=222,x=337;c.globalAlpha=a*(1-m);human(c,x,foot,4.1,0,0);c.globalAlpha=a*m;hollow(c,x,foot,3);}
  if(i===2){animal(c,333,203);animal(c,410,219,true);}
  if(i===3){animal(c,327+Math.sin(t*.25)*6,205);animal(c,392,225,true);for(let k=0;k<24;k++){rect(c,(k*47+t*12)%480,(k*29+t*29)%270,1,4,"#a8c8c4");}}
  if(i===4){human(c,287,211,1.3,1,0);human(c,317,220,1.4,2,0);human(c,385,211,1.3,3,0);human(c,416,221,1.4,4,0);}
  if(i===5){human(c,312,224,1.4,0,0);human(c,375,229,1.5,3,0);human(c,426,209,1,2,0);}
  c.restore();
 }
 let p=0,selected=-1,last=0,active=false,raf=0,t=0,mode=null;
 const isReduced=()=>reduced||reducedQuery.matches;
 function sync(){const rm=isReduced();if(rm!==mode){mode=rm;selected=-1;journey.classList.toggle("threat-static",rm);track.style.transform="";if(rm){slides.forEach(el=>el.removeAttribute("aria-hidden"));caption.textContent="Explore the six threats";}else caption.textContent="Scroll to explore →";}return rm;}
 function position(){const box=journey.getBoundingClientRect(),span=Math.max(1,journey.offsetHeight-stage.offsetHeight);return clamp(-box.top/span*(N-1),0,N-1);}
 function draw(v,time){let low=Math.floor(v),hi=Math.min(N-1,low+1),f=smooth(v-low);c.clearRect(0,0,W,H);layer(low,1,time,v);if(hi!==low)layer(hi,f,time,v);}
 function update(now){raf=0;const rm=sync();if(!active)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;if(!rm){t+=dt;p=position();track.style.transform="translate3d("+(-p*100)+"%,0,0)";const i=Math.round(p);if(i!==selected){selected=i;buttons.forEach((b,k)=>{if(k===i)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");});slides.forEach((el,k)=>el.setAttribute("aria-hidden",String(k!==i)));prev.disabled=i===0;next.disabled=i===N-1;}draw(p,t);raf=requestAnimationFrame(update);}else{p=clamp(p,0,N-1);draw(Math.round(p),0);}}
 function start(){if(!raf)raf=requestAnimationFrame(update);}
 function go(i){i=clamp(i,0,N-1);if(sync()){p=i;slides[i].scrollIntoView({block:"start",behavior:"auto"});draw(i,0);return;}const y=window.scrollY+journey.getBoundingClientRect().top+(journey.offsetHeight-stage.offsetHeight)*i/(N-1);window.scrollTo({top:y,behavior:"smooth"});}
 buttons.forEach((b,i)=>b.addEventListener("click",()=>go(i)));prev.addEventListener("click",()=>go(Math.round(p)-1));next.addEventListener("click",()=>go(Math.round(p)+1));
 $("motion-toggle").addEventListener("click",()=>{sync();if(active)start();});reducedQuery.addEventListener?.("change",()=>{sync();if(active)start();});
 if("IntersectionObserver" in window)new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)start();else last=0;},{rootMargin:"100px"}).observe(journey);else{active=true;start();}
 sync();draw(0,0);
}
initThreats();

/* Field journal: native horizontal scroll, progressive enhancement and shared character art. */
function initJournal(){
 const book=$("field-book"),view=$("book-viewport"),frame=$("book-frame"),nav=$("book-navigation");
 if(!book||!view||!frame||!nav)return;
 const spreads=[...view.querySelectorAll(".book-spread")],tabs=[...nav.querySelectorAll("[data-book-page]")],prev=$("book-prev"),next=$("book-next"),count=$("book-count"),hint=book.querySelector(".book-hint");
 const N=spreads.length;if(!N)return;
 let engine=null,host=null,mode="fallback",entry=0,failed=false,coverIndex=0;
 const reduce=()=>reduced||reducedQuery.matches;
 function controls(index,other=-1,label=null){
  entry=clamp(index,0,N-1);
  count.textContent=label||String(entry+1).padStart(2,"0")+" / "+String(N).padStart(2,"0");
  tabs.forEach((tab,k)=>{tab.classList.toggle("book-visible-entry",k===index||k===other);if(k===index)tab.setAttribute("aria-current","page");else tab.removeAttribute("aria-current");});
 }
 function fallback(i){
  mode="fallback";book.classList.remove("has-pageflip");
  if(host)host.hidden=true;view.hidden=false;
  entry=clamp(i,0,N-1);spreads.forEach((s,k)=>s.hidden=k!==entry);
  controls(entry);prev.disabled=entry===0;next.disabled=entry===N-1;
  hint.textContent="Choose an entry or use the arrows to read.";nav.hidden=false;
 }
 function sync(){
  if(mode!=="flip"||!engine)return;
  const p=engine.getCurrentPageIndex(),land=engine.getOrientation()==="landscape",last=engine.getPageCount()-1;coverIndex=p;
  if(p===0){controls(-1,-1,"COVER");entry=0;}
  else if(p>=N+1){controls(-1,-1,p===last?"BACK COVER":"CLOSING NOTES");entry=N-1;}
  else {const second=land&&p<N?p+1:-1;controls(p-1,second>0?second-1:-1,String(p).padStart(2,"0")+(second>0?"–"+String(second).padStart(2,"0"):"")+" / "+String(N).padStart(2,"0"));}
  prev.disabled=p===0;next.disabled=p===last;
  // Only the visible leaves are exposed to screen readers.
  host.querySelectorAll(".journal-flip-page").forEach((el,k)=>el.setAttribute("aria-hidden",String(k!==p&&!(land&&p>0&&p<last&&k===p+1))));
 }
 function makePage(kind,content){
  const page=document.createElement("div");page.className="journal-flip-page "+kind;
  if(kind.includes("journal-cover"))page.dataset.density="hard";
  if(typeof content==="string")page.innerHTML=content;else page.append(content);
  return page;
 }
 function openEngine(){
  if(failed||reduce()||!window.St?.PageFlip)return false;
  try{
   if(engine){host.hidden=false;view.hidden=true;mode="flip";book.classList.add("has-pageflip");engine.update();engine.turnToPage(entry+1);sync();return true;}
   host=document.createElement("div");host.className="journal-flip-host";host.setAttribute("role","region");host.setAttribute("aria-label","Interactive Survivor's Journal");host.tabIndex=0;
   host.append(makePage("journal-cover journal-front",'<div class="cover-inset"><span class="cover-stamp">ARK OF AMERIGO</span><span class="cover-diamond">◆</span><small>FIELD NOTES · 2087</small><h3>The Survivor’s<br>Journal</h3><p>A life of your own.</p><span class="cover-open">Turn the cover to begin</span></div>'));
   spreads.forEach((s,i)=>{
    const content=document.createElement("div");content.className="journal-leaf-content";
    const figure=s.querySelector("figure").cloneNode(true),paper=s.querySelector(".book-paper").cloneNode(true),originalCanvas=s.querySelector("canvas"),clonedCanvas=figure.querySelector("canvas");
    if(originalCanvas&&clonedCanvas){const img=document.createElement("img");img.src=originalCanvas.toDataURL("image/png");img.width=192;img.height=128;img.alt="";img.draggable=false;clonedCanvas.replaceWith(img);}
    content.append(figure,paper);const page=makePage("journal-leaf",content);page.setAttribute("aria-label",s.getAttribute("aria-label"));host.append(page);
   });
   host.append(makePage("journal-leaf journal-closing",'<div class="closing-inscription"><span>FIELD NOTES · END</span><h3>Countless outcomes.<br>No two lives alike.</h3><p>A life may end. Its legacy lives on.</p><span>◆</span></div>'));
   host.append(makePage("journal-cover journal-back",'<div class="cover-inset"><span class="cover-diamond">◆</span><h3>ARK OF AMERIGO</h3><p>SPIKE N SURGE</p><small>The world carries on.</small></div>'));
   frame.insertBefore(host,view);book.classList.add("has-pageflip");
   mode="flip";
   engine=new window.St.PageFlip(host,{width:420,height:680,size:"stretch",minWidth:235,maxWidth:440,minHeight:380,maxHeight:713,showCover:true,usePortrait:true,autoSize:true,drawShadow:true,maxShadowOpacity:.55,flippingTime:760,mobileScrollSupport:true,startPage:0,startZIndex:2});
   engine.on("flip",sync);engine.on("changeOrientation",()=>requestAnimationFrame(sync));engine.on("changeState",e=>{if(e.data==="read")sync();});
   engine.loadFromHTML(host.querySelectorAll(".journal-flip-page"));
   view.hidden=true;host.addEventListener("keydown",key);sync();nav.hidden=false;
   hint.textContent="Grab a corner, swipe a page, or use the arrows.";
   return true;
  }catch(error){failed=true;mode="fallback";if(host)host.remove();host=null;engine=null;book.classList.remove("has-pageflip");console.warn("Journal book unavailable; using readable entries.",error);return false;}
 }
 function go(i){
  i=clamp(i,0,N-1);
  if(mode!=="flip"||!engine){fallback(i);return;}
  const p=i+1,current=engine.getCurrentPageIndex(),land=engine.getOrientation()==="landscape";
  if(p===current||(land&&current>0&&current<engine.getPageCount()-1&&p===current+1)){sync();return;}
  engine.turnToPage(p);sync();
 }
 function step(delta){
  if(mode!=="flip"||!engine){fallback(entry+delta);return;}
  if(engine.getState()!=="read")return;
  if(delta>0)engine.flipNext("bottom");else engine.flipPrev("bottom");
 }
 function key(e){
  if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;e.preventDefault();
  if(e.key==="Home"||e.key==="End"){if(mode==="flip"&&engine){engine.turnToPage(e.key==="Home"?0:engine.getPageCount()-1);sync();}else fallback(e.key==="Home"?0:N-1);}
  else step(e.key==="ArrowRight"?1:-1);
 }
 prev.addEventListener("click",()=>step(-1));next.addEventListener("click",()=>step(1));
 tabs.forEach((tab,i)=>tab.addEventListener("click",()=>go(i)));view.addEventListener("keydown",key);
 function motionChange(){if(reduce()){fallback(entry);}else if(!openEngine())fallback(entry);}
 $("motion-toggle")?.addEventListener("click",motionChange);reducedQuery.addEventListener?.("change",motionChange);
 if(!openEngine())fallback(0);
}
function paintJournalArt(){
 function scaled(c,x,y,s,i){c.save();c.translate(x,y);c.scale(s,s);character(c,0,0,i,0);c.restore();}
 const colors=["#31584c","#a28755","#b0a16d"];
 for(const canvas of document.querySelectorAll("[data-journal-art]")){
  const i=Number(canvas.dataset.journalArt),c=canvas.getContext("2d");if(!c)continue;c.imageSmoothingEnabled=false;
  const source=i===4?scenes[2]:i===0?archiveScenes[3]:archiveScenes[4];
  c.drawImage(source,i===0?100:165,89,290,181,0,0,192,128);
  if(i===0){scaled(c,110,65,1.55,0);rect(c,95,99,9,12,"#765638");}
  if(i===1){rect(c,20,78,151,42,"#725b40");rect(c,21,79,149,4,"#ba9b68");poly(c,[[53,85],[87,81],[96,85],[131,81],[131,105],[97,110],[86,105],[53,109]],"#edddb3");rect(c,94,85,2,21,"#9c8a60");for(let k=0;k<4;k++){rect(c,58,87+k*4,26,1,"#887b62");rect(c,100,87+k*4,25,1,"#887b62");}scaled(c,37,42,1.3,0);scaled(c,151,42,1.3,2);}
  if(i===2){market(c,71,55,53,"#ae624e");scaled(c,47,71,1.35,1);scaled(c,145,71,1.35,3);crate(c,79,85);crate(c,94,85);}
  if(i===3){garden(c,random(511),10,87,75,34);fence(c,105,92,75);scaled(c,57,59,1.25,2);scaled(c,132,64,1.4,4);crate(c,157,86);}
  if(i===4){scaled(c,82,64,1.55,0);scaled(c,129,68,1.4,3);rect(c,111,99,26,17,"#dcc8a4");rect(c,122,102,4,11,"#a45848");rect(c,118,106,12,4,"#a45848");}
  if(i===5){rect(c,62,78,72,24,"#856645");rect(c,61,77,74,3,"#c4a16a");for(let k=0;k<4;k++)scaled(c,31+k*43,45+(k%2)*12,1.22,k);rect(c,88,83,20,12,"#d9caa4");}
  if(i===6){ // a memorial, a surviving companion and a record carried forward
   rect(c,0,101,192,27,"#64764c");rect(c,0,113,192,15,"#576a44");
   rect(c,46,65,14,42,"#746d5d");rect(c,48,67,10,38,"#a89b7e");rect(c,35,77,36,7,"#746d5d");rect(c,37,78,32,4,"#a89b7e");
   rect(c,29,105,46,3,"#927f54");rect(c,35,108,34,2,"#ad9866");
   scaled(c,111,65,1.45,0);scaled(c,157,71,1.18,3);
   rect(c,126,94,14,11,"#46392b");rect(c,127,95,12,8,"#c7af7d");rect(c,132,95,1,8,"#8e7751");
  }
  rect(c,0,0,192,2,"#3e4938");rect(c,0,126,192,2,"#3e4938");
 }
 const cv=$("person-model-art");if(!cv)return;const c=cv.getContext("2d");if(!c)return;c.imageSmoothingEnabled=false;
 rect(c,0,0,192,128,"#1d352d");const nodes=[[36,28],[96,14],[156,28],[36,100],[96,114],[156,100]];
 c.strokeStyle="#76967b";c.lineWidth=1;c.beginPath();nodes.forEach(([x,y])=>{c.moveTo(96,64);c.lineTo(x,y);});c.stroke();
 for(let i=0;i<nodes.length;i++){const [x,y]=nodes[i];blocks(c,x-10,y-9,20,18,colors[i%3],"#d6bc7d");rect(c,x-5,y-4,10,2,"#ebd7a0");rect(c,x-5,y,7,2,"#ebd7a0");rect(c,x-5,y+4,9,2,"#ebd7a0");}
 rect(c,69,35,54,58,"#345345");scaled(c,96,39,1.7,0);
}
paintJournalArt();initJournal();
})();
