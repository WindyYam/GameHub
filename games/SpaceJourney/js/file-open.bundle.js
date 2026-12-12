(()=>{function je(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Je(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ba(o){return o*o*o*(o*(o*6-15)+10)}function Ze(o,e,t){return o+(e-o)*t}function Ia(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),n=Math.floor(t),r=o-s,l=e-i,c=t-n,u=Ba(r),h=Ba(l),d=Ba(c),p=Je(s,i,n,a),y=Je(s+1,i,n,a),x=Je(s,i+1,n,a),M=Je(s+1,i+1,n,a),w=Je(s,i,n+1,a),k=Je(s+1,i,n+1,a),T=Je(s,i+1,n+1,a),m=Je(s+1,i+1,n+1,a),S=Ze(p,y,u),b=Ze(x,M,u),f=Ze(w,k,u),C=Ze(T,m,u),g=Ze(S,b,h),v=Ze(f,C,h);return Ze(g,v,d)*2-1}function _t(o,e,t,a,s,i=2.08,n=.5){let r=0,l=.5,c=1,u=0;for(let h=0;h<s;h++)r+=l*Ia(o*c,e*c,t*c,a+h*31),u+=l,c*=i,l*=n;return r/u}function Fa(o,e,t,a,s){let i=0,n=.5,r=1,l=1,c=0;for(let u=0;u<s;u++){let h=Ia(o*r,e*r,t*r,a+u*53),d=Math.max(0,1-Math.sqrt(h*h+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),i+=d*n,c+=n,r*=2.12,n*=.48}return i/c*2-1}function ms(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=o*r,u=e*r,h=t*r,d=Math.floor(c),p=Math.floor(u),y=Math.floor(h);if(Je(d,p,y,a+911+n*137)<s*.65){let M=d+.36+.28*Je(d+3,p,y,a+17),w=p+.36+.28*Je(d,p+5,y,a+29),k=y+.36+.28*Je(d,p,y+7,a+43),T=c-M,m=u-w,S=h-k,b=Math.sqrt(T*T+m*m+S*S),f=.15+.09*Je(d,p,y,a+71);if(b<f*1.45){let C=b/f;if(C<1){let g=(C*C-1)*.9;i+=g*l}else{let g=(C-1)/.45,v=Math.sin((1-g)*Math.PI*.5);i+=v*v*.22*l}}}}return i}function ps(o,e,t,a,s){let i=_t(o*1.3,e*1.3,t*1.3,a+611,2),n=_t(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=Fa(o*2.6+i*.9,e*2.6+n*.9,t*2.6-i*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*s)}function fs(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,n=o*i,r=e*i,l=t*i,c=Math.floor(n),u=Math.floor(r),h=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){let M=c+x,w=u+y,k=h+p;if(Je(M,w,k,a+1301)>=s)continue;let T=M+.25+.5*Je(M+3,w,k,a+1307),m=w+.25+.5*Je(M,w+5,k,a+1311),S=k+.25+.5*Je(M,w,k+7,a+1313),b=Math.sqrt(T*T+m*m+S*S),f=Math.max(-1,Math.min(1,(o*T+e*m+t*S)/b)),C=Math.acos(f),g=.035+.02*Je(M,w,k,a+1319),v=C/g;if(v>=1)continue;let H=.35+.25*Je(M,w,k,a+1327),G=Math.pow(1-v,2.2)*H;v<.22&&(G-=H*.3*(1-v/.22)),d+=G}return d}function mt(o,e,t=6,a,s){let[i,n,r]=o,l=e.seed,c=_t(i*1.9,n*1.9,r*1.9,l+11,Math.min(4,t)),u=Fa(i*4.8,n*4.8,r*4.8,l+101,Math.min(5,t)),h=Fa(i*26,n*26,r*26,l+307,2)*.11,d=a!==void 0?Math.max(0,Math.min(1,a)):t>4?1:0,p=s!==void 0?Math.max(0,Math.min(1,s)):t>5?1:0,y=ms(i,n,r,l,e.craterDensity),x=Math.max(0,Math.min(1,(c+.18)*1.3)),M=e.ridgeSharpness??.5,w=Math.max(0,Math.min(1,(c+.05)*2.2)),k=ps(i,n,r,l,M)*w*(.34+.3*M),T=fs(i,n,r,l,e.volcanoDensity??.15*M),m=c*.58+u*(.34+.28*M)*x+y+h*(.45+.55*x)+k+T,S=e.hasOcean?Math.min(1,Math.max(.12,Math.abs(m-e.oceanLevel)*7.5)):1,b=d>.001?(_t(i*44,n*44,r*44,l+433,3)*.032+_t(i*88,n*88,r*88,l+577,2)*.018)*d*S:0,f=p>.001?_t(i*120,n*120,r*120,l+709,2)*9e-4*p*(.35+.65*S):0,C=m+b*(.45+.55*x)+f,g=C,v=!1;e.hasOcean&&C<e.oceanLevel&&(v=!0,C=e.oceanLevel);let H=Math.abs(n),G=Math.max(0,Math.min(1,(H-.72+c*.08)*5)),D,R,K;if(v){let $=Math.max(0,e.oceanLevel-(c*.58+u*.34*x)),B=Math.exp(-$*8);D=e.oceanColor[0]+B*.06,R=e.oceanColor[1]+B*.19,K=e.oceanColor[2]+B*.18}else{let $=e.hasOcean?(C-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(C+.62)/1.4,B=Math.max(0,Math.min(1,$));if(B<.32){let Y=B/.32;D=Ze(e.lowColor[0],e.midColor[0],Y),R=Ze(e.lowColor[1],e.midColor[1],Y),K=Ze(e.lowColor[2],e.midColor[2],Y)}else if(B<.7){let Y=(B-.32)/.38;D=Ze(e.midColor[0],e.highColor[0],Y),R=Ze(e.midColor[1],e.highColor[1],Y),K=Ze(e.midColor[2],e.highColor[2],Y)}else{let Y=(B-.7)/.3;D=Ze(e.highColor[0],e.peakColor[0],Y),R=Ze(e.highColor[1],e.peakColor[1],Y),K=Ze(e.highColor[2],e.peakColor[2],Y)}let ee=.78+.36*Math.max(0,Math.min(1,.5+b*3.8))+.14*Ia(i*110,n*165,r*110,l+521);D*=ee,R*=ee,K*=ee}return G>.01&&e.hasOcean&&(D=Ze(D,.86,G*.85),R=Ze(R,.91,G*.85),K=Ze(K,.96,G*.85)),{elevationKm:C*e.maxElevation,normalized:C,rawNormalized:g,color:[Math.max(0,Math.min(1,D)),Math.max(0,Math.min(1,R)),Math.max(0,Math.min(1,K))],isOcean:v}}var vt=120,Da=4219,vo=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],go=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],yo=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],La={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function Mo(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function Va(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function Ct(o){let e=Mo(o.x,o.y,o.z,901),t=je(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let n=0;n<i;n++){let r,l,c;if(a&&n===0)l=Da,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=Mo(o.x,o.y,o.z,n*31+101);let f=t();f<.08?r="BH":f<.14?r="NS":f<.21?r="WD":f<.28?r="RG":f<.36?r="O":f<.45?r="B":f<.55?r="A":f<.67?r="F":f<.8?r="G":f<.91?r="K":r="M";let C=Math.floor(100+t()*899);r==="BH"?c=`${go[Math.floor(t()*go.length)]}-${C%99}`:r==="NS"?c=`${yo[Math.floor(t()*yo.length)]}-${C%99}`:c=`${vo[Math.floor(t()*vo.length)]}-${C}`}let u=n/i*Math.PI*2+(t()-.5)*.45,h=a&&n===0?0:12+Math.pow(t(),.72)*(vt*.44),d=Math.cos(u)*h,p=Math.sin(u)*h,y=a&&n===0?0:(t()-.5)*(vt*.28),x=[o.x*vt+d,o.y*vt+y,o.z*vt+p],M=La[r],w=M.massRange[0]+t()*(M.massRange[1]-M.massRange[0]),k=r==="BH"?5:r==="NS"?4:6+n%3,T=2+n%2,m=2,S=r==="WD"?1:2,b=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${n}`,seed:l,name:c,sector:{...o},galacticPosLy:x,spectralClass:r,classificationLabel:M.label,colorHex:M.colorHex,coronaColorHex:M.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:k,dwarfCount:T,cometCount:m,asteroidBeltCount:S,hasHabitableWorld:b,solarMasses:Number(w.toFixed(2))})}return s}function aa(){return Ct({x:0,y:0,z:0})[0]}var bo=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],Na=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],za=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],Ga=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],_a=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function Qt(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!1,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55}};case"gas_giant":default:return{landable:!1,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65}}}}function vs(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function Et(o){let e=null,t;typeof o=="number"?(t=o,t===Da&&(e=aa())):(e=o,t=o.seed);let a=je(t),s,i,n,r,l;if(e)s=e.spectralClass,i=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let g=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=g[Math.floor(a()*g.length)];let v=bo[Math.floor(a()*bo.length)],H=Math.floor(100+a()*899);i=`${v}-${H}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=La[s],u=s==="BH",h=s==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,y=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),x=u?d*9.8:h?d*9.5:d*3.6,M={name:u?`${i} Singularity`:h?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:c.label,isBlackHole:u,isPulsar:h,radius:d,safeOrbitRadius:x,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:u?"#fff5dc":h?"#d4f6ff":void 0,accretionOuterHex:u?"#ff5b14":h?"#2d8bff":void 0,hasRelativisticJets:u||h,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:y,luminosity:c.luminosity},w=vs(s),k=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],T=[.22,.55,.69,.41,.64,.85,.34,1.12],m=[];for(let g=0;g<w.length;g++){let v=w[g],H=Na[g%Na.length],G=H[Math.floor(a()*H.length)],D=`planet-${g}`,R=975+a()*325,K=8.6+a()*2.4;v==="volcanic"?(R=775+a()*188,K=7.4+a()*1.8):v==="terrestrial"?(R=1350+a()*275,K=9.81):v==="ocean_archipelago"?(R=1200+a()*238,K=9.2):v==="emerald_jungle"?(R=1450+a()*275,K=10.6):v==="arid_canyon"?(R=1025+a()*225,K=6.4+a()*1.4):v==="gas_giant"?(R=3200+a()*600,K=22.5):v==="ringed_ice_giant"?(R=2650+a()*475,K=16.4):v==="cryogenic"?(R=1050+a()*262,K=7.8+a()*1.5):v==="barren_crater"&&(R=850+a()*200,K=4.6+a()*1.1);let $=K/1e3*R*R,B=k[g]*(.96+a()*.08),Q=g===1?.012:.018+a()*.045,ee=(a()-.5)*.055,Y=g===1?.55:T[g]+(a()-.5)*.08,fe=Math.sqrt(M.mu/B),O=2*Math.PI*B/fe,se=Math.max(R*9.5,B*.068),W=Qt(v,a,R,t+(g+1)*7919),ie={enabled:v==="gas_giant"||v==="ringed_ice_giant"||v==="emerald_jungle"&&a()>.3||v==="cryogenic"&&a()>.4,innerRadius:v==="ringed_ice_giant"?1.35:1.44,outerRadius:v==="gas_giant"?2.65:v==="ringed_ice_giant"?2.45:2.05,tiltRad:v==="gas_giant"?.36:v==="ringed_ice_giant"?.48:.24,colorInner:v==="gas_giant"?"#e2caa3":v==="ringed_ice_giant"?"#92dcff":v==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:v==="gas_giant"?"#8c7254":v==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:v==="gas_giant"?.82:v==="ringed_ice_giant"?.76:.48};if(m.push({id:D,name:G,category:"planet",biome:v,landable:W.landable,radius:R,mu:$,surfaceGravity:K,soiRadius:se,orbitRadius:B,orbitEccentricity:Q,orbitInclination:ee,orbitPhase0:Y,orbitalSpeed:fe,orbitalPeriod:O,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:W.atmosphere,rings:ie,terrain:W.terrain}),g===1||v==="gas_giant"||v==="ringed_ice_giant"){let ae=m.length,Be=Na[5],Le=Be[ae%Be.length],Ye=g===1?"barren_crater":v==="gas_giant"?"volcanic":"cryogenic",Pe=g===1?385+a()*80:525+a()*120,Ue=Ye==="barren_crater"?2.2:4.1,V=Ue/1e3*Pe*Pe,U=g===1?R*4.2:R*3.9,A=Math.sqrt($/U),I=2*Math.PI*U/A,z=Qt(Ye,a,Pe,t+ae*13001);m.push({id:`moon-${D}`,name:Le,category:"moon",biome:Ye,landable:!0,radius:Pe,mu:V,surfaceGravity:Ue,soiRadius:Pe*4.8,orbitRadius:U,orbitEccentricity:.015,orbitInclination:.055,orbitPhase0:g===1?2.05:1.15,orbitalSpeed:A,orbitalPeriod:I,rotationPeriod:I,axialTilt:.05,parentId:D,atmosphere:z.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:z.terrain})}}let S=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&S.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let b=2;for(let g=0;g<b;g++){let v=_a[(Math.floor(a()*_a.length)+g*3)%_a.length],H=70+a()*55,G=.85+a()*.7,D=G/1e3*H*H,R=226500+g*14400+(a()-.5)*5400,K=Math.sqrt(M.mu/R),$=2*Math.PI*R/K,B=Qt("metallic_asteroid",a,H,t+(g+1)*31337);m.push({id:`asteroid-${g}`,name:v,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:H,mu:D,surfaceGravity:G,soiRadius:Math.max(H*14,1800),orbitRadius:R,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.14,orbitPhase0:.45+g*2.4+a()*.4,orbitalSpeed:K,orbitalPeriod:$,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:B.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:B.terrain})}let f=e?.dwarfCount??2;for(let g=0;g<f;g++){let v=za[(Math.floor(a()*za.length)+g*2)%za.length],H=240+a()*120,G=1.4+a()*.9,D=G/1e3*H*H,R=624e3+g*72e3+a()*24e3,K=Math.sqrt(M.mu/R),$=2*Math.PI*R/K,B=Qt("dwarf_ice",a,H,t+(g+1)*44221);m.push({id:`dwarf-${g}`,name:v,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:H,mu:D,surfaceGravity:G,soiRadius:Math.max(H*11,3750),orbitRadius:R,orbitEccentricity:.13+a()*.12,orbitInclination:(g%2===0?1:-1)*(.14+a()*.1),orbitPhase0:.8+g*2.1+a()*.4,orbitalSpeed:K,orbitalPeriod:$,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:B.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:B.terrain})}let C=e?.cometCount??2;for(let g=0;g<C;g++){let v=Ga[(Math.floor(a()*Ga.length)+g*3)%Ga.length],H=80+a()*35,G=.72+a()*.35,D=G/1e3*H*H,R=312e3+g*126e3+a()*36e3,K=.52+a()*.14,$=Math.sqrt(M.mu/R),B=2*Math.PI*R/$,Q=Qt("comet_nucleus",a,H,t+(g+1)*65537);m.push({id:`comet-${g}`,name:v,category:"comet",biome:"comet_nucleus",landable:!0,radius:H,mu:D,surfaceGravity:G,soiRadius:Math.max(H*16,2200),orbitRadius:R,orbitEccentricity:K,orbitInclination:(g%2===0?1:-1)*(.18+a()*.14),orbitPhase0:g===0?.38:2.35+a()*.6,orbitalSpeed:$,orbitalPeriod:B,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:Q.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:Q.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:g===0?"#4be0ff":"#74c6ff",dustColorHex:g===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:i,sector:n,galacticPosLy:r,star:M,planets:m,asteroidBelts:S}}function lt(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),n=o.orbitEccentricity,r=i+n*Math.sin(i);for(let g=0;g<8;g++){let v=r-n*Math.sin(r)-i,H=1-n*Math.cos(r);r-=v/Math.max(1e-6,H)}let l=Math.cos(r),c=Math.sin(r),u=o.orbitRadius,h=u*Math.sqrt(Math.max(1e-6,1-n*n)),d=u*(l-n),p=h*c,y=Math.cos(o.orbitInclination),x=Math.sin(o.orbitInclination),M=d,w=p*x,k=p*y,T=a/Math.max(1e-6,1-n*l),m=-u*c*T,S=h*l*T,b=m,f=S*x,C=S*y;if(o.parentId){let g=e.find(v=>v.id===o.parentId);if(g){let v=lt(g,e,t);M+=v.position[0],w+=v.position[1],k+=v.position[2],b+=v.velocity[0],f+=v.velocity[1],C+=v.velocity[2]}}return{position:[M,w,k],velocity:[b,f,C]}}function It(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),n=Math.cos(s*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-i*r,n*r,i*l,n*l]}function So(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-s*r),u=2*(s*n-t*l),h=2*(t*r-a*n);return[n+i*c+(a*h-s*u),r+i*u+(s*c-t*h),l+i*h+(t*u-a*c)]}function Ht(o,e,t){return So(It(o,e),t)}function Tt(o,e,t){let a=It(o,e);return So([-a[0],-a[1],-a[2],a[3]],t)}var kt={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},gs={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},ys={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},Ms={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},bs={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},Ss={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},oa={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Dt(o){let e=gs[o.hull],t=ys[o.engine],a=Ms[o.wings],s=bs[o.gear],i=Ss[o.utility],n=e.dryMass+t.mass+a.mass+s.mass+i.mass,r=e.fuelCap+i.fuelBonus,l=n+r,c=t.isp+i.ispBonus,u=9.80665,h=c*u*Math.log(l/n),d=t.thrustKN/(l*u);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(h),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function xe(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function Qe(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function He(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function Me(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function Pt(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function nt(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function be(o){let e=xe(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function Lt(o,e,t){let a=null,s=null,i=null;for(let n of e.planets){let r=lt(n,e.planets,t),l=xe(Qe(o,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!i||l<i.distanceKm)&&(i=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!s||l<s.distanceKm)&&(s=c))}return a||s||i}function wo(o,e,t,a){let s=Math.max(1e-6,xe(o)),i=xe(e),r=.5*(i*i)-t/s,l=nt(o,e),c=xe(l),u=nt(e,l),h=[u[0]/t-o[0]/s,u[1]/t-o[1]/s,u[2]/t-o[2]/s],d=xe(h),p=r>=0||d>=.999,y=Math.abs(r)>1e-9?-t/(2*r):1e9,x=c*c/t,M=x/(1+d),w=p?1/0:x/Math.max(1e-5,1-d),k=M-a,T=p?1/0:w-a,m=!p&&y>0?2*Math.PI*Math.sqrt(y*y*y/t):1/0,S=Math.sqrt(2*t/s)*1e3,b=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:y,eccentricity:d,apoapsisKm:T,periapsisKm:k,orbitalPeriodS:m,speedMs:i*1e3,escapeSpeedMs:S,circularSpeedMs:b,isEscaping:p}}function sa(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function Ea(o,e,t=6){let a=mt(e,o.terrain,t);return o.radius+a.elevationKm}function yt(o,e){let t=be(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=be(nt(a,t)),i=nt(t,s),n=18e-5,r=Ea(o,t,7),l=be(He(t,Me(s,n))),c=be(He(t,Me(i,n))),u=Ea(o,l,7),h=Ea(o,c,7),d=Me(t,r),p=Me(l,u),y=Me(c,h),x=Qe(p,d),M=Qe(y,d),w=be(nt(x,M));Pt(w,t)<0&&(w=Me(w,-1));let k=Math.max(-1,Math.min(1,Pt(w,t))),T=Math.acos(k)*180/Math.PI;return{normal:w,slopeDeg:T,surfaceRadiusKm:r}}function xo(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Co(o,e){return!o&&e>=4}function Ha(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function ia(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,n=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,n*.75)}}function To(o,e,t,a=.36){let s=lt(o,e,t),i=o.radius*(1+a),n=be(Me(s.position,-1)),l=be(nt([0,1,0],n)),c=be([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),u=be(nt([0,1,0],c)),h=Math.sqrt(o.mu/i),d=He(s.position,Me(c,i)),p=He(s.velocity,Me(u,h));return{position:d,velocity:p,forward:u,up:c}}function Po(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=be([a*.85,s,a*.52]),n=be(nt([0,1,0],i)),r=Math.sqrt(o.mu/e),l=be(Me(i,-1)),c=be(nt(l,nt([0,1,0],l))),u=be([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),h=be(nt(u,nt([0,1,0],u)));return{position:Me(i,e),velocity:Me(n,r),forward:u,up:h}}function ht(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function ko(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),n=Math.min(34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=a<s,c=a<n,u=1-ht(i,s,a),h=1-ht(r,n,a),d=1-ht(2.6,7.5,a),p=1-ht(2.2,6.5,a),y=1-ht(1,3.2,a),x=1-ht(.85,2.8,a),M=1-ht(5.5,14,a),w=1-ht(4,10.5,a),k=1-ht(1.8,5.2,a);return{mesoActive:l,microActive:c,mesoWeight:u,microWeight:h,rockFade:p,treeFade:d,shadowFade:y,grassFade:x,farTreeFade:M,farRockFade:w,farGrassFade:k}}function Ao(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-ht(.29,.48,t)}function gt(o){return Math.max(0,Math.min(1,o))}function et(o,e,t){return o+(e-o)*t}function Yt(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",u=1-ht(.18,.92,l),h=ht(1.15,2.85,l),[d,p,y]=s,[x,M,w]=i,k=et(.56,.14,u)*et(1,1.24,h),T=[gt(et(d*.42,d*.54+x*.18,h)*k),gt(et(p*.58,p*.76+M*.14,h)*k),gt(et(y*.92,y*.82+w*.16,h)*k)],m=et(.86,.42,u)*et(1,1.18,h),S=[gt(et(d*.62,d*.55+x*.34,h)*m),gt(et(p*.82,p*.78+M*.24,h)*m),gt(et(y*.98,y*.72+w*.22,h)*m)],b=et(.16,.54,h)+u*.18,f=et(.95,.68,u)*et(1,1.15,h),C=[gt(et(d*.86+.12,x*1.05,b)*f),gt(et(p*.92+.14,M*.98,b)*f),gt(et(y*.98+.16,w*.86,b)*f)],g=et(et(4.6,7.6,u),2.1,h),v=gt(et(.98,.44,u)+h*.02),H=gt(u*.62),G=Math.max(.28,Math.min(2.6,.45+l*.72)),D=Math.max(.14,Math.min(2.4,.24+l*.68)),R=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:T,midSkyColor:S,horizonColor:C,horizonPower:g,zenithSkyOpacity:v,dayStarVisibilityMax:H,limbDensity:G,aerialHazeScale:D,sunsetStrength:R}}var ws=500;function Ro(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(ws,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function ra(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),n=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,n-Math.max(3.4,(n-s)*.34)),topAlt:n}}function Bo(o,e,t,a,s){let i=s?s.baseAlt:5.2,n=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var L=globalThis.THREE,Mt=`
  float hash31(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yxz + 33.33);
    return fract((p3.xxy + p3.yxx) * p3.zyx);
  }

  float gradNoiseCorner(vec3 i, vec3 f) {
    vec3 g = hash33(i) * 2.0 - 1.0;
    return dot(g, f);
  }

  float vnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    return mix(
      mix(
        mix(gradNoiseCorner(i + vec3(0.0, 0.0, 0.0), f - vec3(0.0, 0.0, 0.0)),
            gradNoiseCorner(i + vec3(1.0, 0.0, 0.0), f - vec3(1.0, 0.0, 0.0)), u.x),
        mix(gradNoiseCorner(i + vec3(0.0, 1.0, 0.0), f - vec3(0.0, 1.0, 0.0)),
            gradNoiseCorner(i + vec3(1.0, 1.0, 0.0), f - vec3(1.0, 1.0, 0.0)), u.x),
        u.y
      ),
      mix(
        mix(gradNoiseCorner(i + vec3(0.0, 0.0, 1.0), f - vec3(0.0, 0.0, 1.0)),
            gradNoiseCorner(i + vec3(1.0, 0.0, 1.0), f - vec3(1.0, 0.0, 1.0)), u.x),
        mix(gradNoiseCorner(i + vec3(0.0, 1.0, 1.0), f - vec3(0.0, 1.0, 1.0)),
            gradNoiseCorner(i + vec3(1.0, 1.0, 1.0), f - vec3(1.0, 1.0, 1.0)), u.x),
        u.y
      ),
      u.z
    ) * 1.15;
  }

  // Rotation matrix eliminates axis-aligned grid artifacts across octaves
  const mat3 OCT_ROT = mat3(
     0.00,  0.80,  0.60,
    -0.80,  0.36, -0.48,
    -0.60, -0.48,  0.64
  );

  float fbm5(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = OCT_ROT * p * 2.06 + vec3(13.7, -7.3, 5.1);
      a *= 0.5;
    }
    return v;
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = OCT_ROT * p * 2.09 + vec3(7.1, 11.3, -4.9);
      a *= 0.5;
    }
    return v;
  }

  float ridged4(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    float weight = 1.0;
    for (int i = 0; i < 4; i++) {
      float nv = vnoise(p);
      float s = max(0.0, 1.0 - sqrt(nv * nv + 0.012));
      s = s * s * weight;
      weight = clamp(s * 1.85, 0.0, 1.0);
      v += s * a;
      p = OCT_ROT * p * 2.14 + vec3(-9.2, 4.7, 15.3);
      a *= 0.48;
    }
    return v;
  }

  // Fast 3D Worley billow noise (inverted cellular distance = puffy cauliflower cumulus domes!)
  float worleyBillow(vec3 p) {
    vec3 id = floor(p);
    vec3 f = fract(p);
    float minDist = 1.0;
    for (int z = -1; z <= 1; z++) {
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec3 nb = vec3(float(x), float(y), float(z));
          vec3 pt = hash33(id + nb);
          vec3 diff = nb + pt - f;
          minDist = min(minDist, dot(diff, diff));
        }
      }
    }
    return clamp(1.0 - sqrt(minDist), 0.0, 1.0);
  }

  // Procedural orbital cyclonic cloud density (shared by cloud deck AND planet cloud-shadow projection)
  float sampleCloudDensity(vec3 dir, float timeS, float seedOffset, float coverage) {
    float drift = timeS * 0.0014;
    float cd = cos(drift);
    float sd = sin(drift);
    vec3 p = vec3(dir.x * cd - dir.z * sd, dir.y, dir.x * sd + dir.z * cd);

    vec3 q = vec3(p.x * 2.5, p.y * 4.0, p.z * 2.5) + seedOffset;
    float w1 = fbm3(q * 1.15);
    float w2 = fbm3(q * 2.25 + vec3(w1 * 1.4, -w1 * 0.9, w1 * 1.1));
    vec3 warped = q + vec3(w2 * 1.05, w1 * 0.44, -w2 * 0.98);

    float macro = fbm5(warped * 1.45) * 0.5 + 0.5;
    float detail = fbm3(warped * 4.8 + vec3(3.1, -2.4, 1.7)) * 0.5 + 0.5;
    float cirrus = fbm3(vec3(warped.x * 7.2, warped.y * 11.0, warped.z * 7.2)) * 0.5 + 0.5;
    float wisps = macro * 0.65 + detail * 0.25 + cirrus * 0.14 - (1.0 - macro) * 0.14;

    float latBand = 0.95 + 0.14 * cos(dir.y * 6.5);
    float raw = wisps * latBand;
    float thresh = mix(0.62, 0.34, clamp(coverage, 0.0, 1.0));
    return smoothstep(thresh - 0.10, thresh + 0.20, raw);
  }

  // AAA Filmic ACES curve matching Three.js ACESFilmicToneMapping exposure pipeline
  vec3 acesFilmic(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }
`;function Fo(o,e){let t=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:11,a=Yt(o.atmosphere.enabled,o.atmosphere.surfacePressureAtm,o.atmosphere.height,o.radius,o.atmosphere.rayleighColor,o.atmosphere.mieColor);return new L.ShaderMaterial({uniforms:{uSunDir:{value:new L.Vector3(1,0,0)},uSunColor:{value:new L.Color(16774370)},uPlanetCenter:{value:new L.Vector3},uPlanetRadius:{value:o.radius},uAtmoHeight:{value:o.atmosphere.enabled?o.atmosphere.height:0},uAtmoPressure:{value:o.atmosphere.enabled?o.atmosphere.surfacePressureAtm:0},uOpticalDepth:{value:a.opticalDepth},uAerialScale:{value:a.aerialHazeScale},uSunsetStrength:{value:a.sunsetStrength},uAtmoZenithCol:{value:new L.Vector3(...a.zenithColor)},uAtmoHorizonCol:{value:new L.Vector3(...a.horizonColor)},uRayleighColor:{value:new L.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new L.Vector3(...o.atmosphere.mieColor)},uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uBiome:{value:t},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new L.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new L.Vector3(...o.terrain.lowColor)},uMidColor:{value:new L.Vector3(...o.terrain.midColor)},uHighColor:{value:new L.Vector3(...o.terrain.highColor)},uPeakColor:{value:new L.Vector3(...o.terrain.peakColor)},uCraterDensity:{value:o.terrain.craterDensity},uRoughnessBase:{value:o.terrain.roughnessBase},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new L.Vector3(0,1,0)},uDiscardUAxis:{value:new L.Vector3(1,0,0)},uDiscardVAxis:{value:new L.Vector3(0,0,1)},uDiscardCenterUV:{value:new L.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new L.Vector3(...e.detailMeans.grass)},uRockMean:{value:new L.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new L.Vector3(...e.detailMeans.soil)},uSandMean:{value:new L.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new L.Matrix3},uInvBodyMat:{value:new L.Matrix3}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aRawElev;
      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vElevNorm;
      varying float vRawElev;

      uniform float uPlanetRadius;
      uniform float uMaxElev;

      void main() {
        float r = length(position);
        vLocalDir = position / max(0.0001, r);
        vElevNorm = (r - uPlanetRadius) / max(0.001, uMaxElev);
        vRawElev = aRawElev;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uAtmoHeight;
      uniform float uAtmoPressure;
      uniform float uOpticalDepth;
      uniform float uAerialScale;
      uniform float uSunsetStrength;
      uniform vec3 uAtmoZenithCol;
      uniform vec3 uAtmoHorizonCol;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uCloudCoverage;
      uniform float uTime;
      uniform float uSeed;
      uniform int uBiome;
      uniform float uHasOcean;
      uniform float uOceanLevel;
      uniform float uMaxElev;
      uniform vec3 uOceanColor;
      uniform vec3 uLowColor;
      uniform vec3 uMidColor;
      uniform vec3 uHighColor;
      uniform vec3 uPeakColor;
      uniform float uCraterDensity;
      uniform float uRoughnessBase;
      uniform float uCamAltitudeKm;
      uniform vec3 uDiscardNormal;
      uniform vec3 uDiscardUAxis;
      uniform vec3 uDiscardVAxis;
      uniform vec2 uDiscardCenterUV;
      uniform float uDiscardHalfSpan;

      uniform sampler2D uGrassAlbedo;
      uniform sampler2D uGrassNormal;
      uniform sampler2D uRockAlbedo;
      uniform sampler2D uRockNormal;
      uniform sampler2D uSoilAlbedo;
      uniform sampler2D uSoilNormal;
      uniform sampler2D uSandAlbedo;
      uniform sampler2D uSandNormal;
      uniform vec3 uGrassMean;
      uniform vec3 uRockMean;
      uniform vec3 uSoilMean;
      uniform vec3 uSandMean;
      uniform mat3 uBodyMat;
      uniform mat3 uInvBodyMat;

      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vElevNorm;
      varying float vRawElev;

      ${Mt}

      // World-locked triplanar PBR albedo sampling (sRGB -> linear!)
      vec3 sampleTriplanarColor(sampler2D tex, vec3 p, vec3 blend) {
        vec3 cx = texture2D(tex, p.zy).rgb;
        vec3 cy = texture2D(tex, p.xz).rgb;
        vec3 cz = texture2D(tex, p.xy).rgb;
        vec3 srgb = cx * blend.x + cy * blend.y + cz * blend.z;
        return pow(max(srgb, vec3(0.0001)), vec3(2.2));
      }

      vec3 safeNormalize(vec3 v, vec3 fallback) {
        float l2 = dot(v, v);
        return l2 > 1e-10 ? v * inversesqrt(l2) : fallback;
      }

      // Physically accurate signed-hemisphere Whiteout/UDN triplanar normal mapping!
      // Works identically on all 6 axes (+X, -X, +Y, -Y, +Z, -Z) with ZERO inverted lighting!
      vec3 sampleTriplanarNormal(sampler2D tex, vec3 p, vec3 n, vec3 blend, float amp) {
        vec3 tx = texture2D(tex, p.zy).xyz * 2.0 - 1.0;
        vec3 ty = texture2D(tex, p.xz).xyz * 2.0 - 1.0;
        vec3 tz = texture2D(tex, p.xy).xyz * 2.0 - 1.0;
        // Stronger detail relief: more visible grain on rock, soil, sand and grass
        tx.xy = clamp(tx.xy * amp * 1.35, -0.75, 0.75);
        ty.xy = clamp(ty.xy * amp * 1.35, -0.75, 0.75);
        tz.xy = clamp(tz.xy * amp * 1.35, -0.75, 0.75);

        // Swizzle tangent slopes into world axes while preserving hemisphere sign of surface normal n
        vec3 nx = vec3(n.x * max(0.55, abs(tx.z)), n.y + tx.y, n.z + tx.x);
        vec3 ny = vec3(n.x + ty.x, n.y * max(0.55, abs(ty.z)), n.z + ty.y);
        vec3 nz = vec3(n.x + tz.x, n.y + tz.y, n.z * max(0.55, abs(tz.z)));
        return safeNormalize(nx * blend.x + ny * blend.y + nz * blend.z, n);
      }

      // Fixed world-space macro relief (NEVER shifts with camera distance!)
      float evalMacroRelief(vec3 d, out float moisture, out float ridgeVal, out float craterRim) {
        vec3 sp = d + vec3(uSeed * 0.7, -uSeed * 0.4, uSeed * 0.5);
        float warp = fbm3(sp * 2.4);
        vec3 wp = sp + vec3(warp * 0.24, -warp * 0.19, warp * 0.22);

        float continents = fbm5(wp * 2.2);
        float ridges = ridged4(wp * 6.2);
        ridgeVal = ridges;
        float meso = ridged4(sp * 22.0) * 0.24 + fbm3(sp * 48.0) * 0.10;

        craterRim = 0.0;
        float craterH = 0.0;
        if (uCraterDensity > 0.05) {
          vec3 cp = sp * 11.0;
          vec3 ci = floor(cp);
          vec3 cf = fract(cp) - 0.5;
          if (hash31(ci + 19.3) < uCraterDensity * 0.72) {
            float rad = 0.18 + 0.16 * hash31(ci + 7.1);
            float t = length(cf) / rad;
            if (t < 1.0) {
              craterH = (t * t - 1.0) * 0.24;
            } else if (t < 1.38) {
              float rt = (t - 1.0) / 0.38;
              float rim = sin((1.0 - rt) * 1.5707);
              craterH = rim * rim * 0.095;
              craterRim = rim;
            }
          }
        }

        moisture = fbm3(sp * 3.8 + vec3(5.2, -3.1, 8.4)) * 0.5 + 0.5;
        float mask = smoothstep(-0.32, 0.35, continents);
        return continents * 0.52 + ridges * (0.46 * mask + 0.12) + meso * (0.45 + 0.55 * mask) + craterH;
      }

      // Multi-octave directional ocean wave normal perturbation (swell + chop + capillary ripples)
      vec3 evalOceanWaveNormal(vec3 sphereUp, vec3 T, vec3 B, vec3 kmPos, float distToCam, float timeS, float shelf) {
        float wMid = 1.0 - smoothstep(18.0, 140.0, distToCam);
        float wNear = 1.0 - smoothstep(1.2, 24.0, distToCam);
        float wMicro = 1.0 - smoothstep(0.06, 2.8, distToCam);

        // 4 anisotropic wave trains with distinct travel speeds & angles
        vec3 p1 = kmPos * 4.8 + vec3(timeS * 0.18, 0.0, -timeS * 0.14);
        vec3 p2 = kmPos * 15.5 + vec3(-timeS * 0.26, timeS * 0.12, timeS * 0.22);
        vec3 p3 = kmPos * 52.0 + vec3(timeS * 0.42, -timeS * 0.28, timeS * 0.36);
        vec3 p4 = kmPos * 165.0 + vec3(-timeS * 0.65, timeS * 0.52, -timeS * 0.48);

        float sx = 0.0;
        float sz = 0.0;
        sx += vnoise(p1) * 0.015;
        sz += vnoise(p1 + vec3(4.1, 1.7, -2.9)) * 0.015;
        if (wMid > 0.01) {
          sx += vnoise(p2) * 0.018 * wMid;
          sz += vnoise(p2 + vec3(-3.3, 5.2, 2.1)) * 0.018 * wMid;
        }
        if (wNear > 0.01) {
          sx += vnoise(p3) * 0.022 * wNear;
          sz += vnoise(p3 + vec3(2.7, -4.4, 6.1)) * 0.022 * wNear;
        }
        if (wMicro > 0.01) {
          sx += vnoise(p4) * 0.018 * wMicro;
          sz += vnoise(p4 + vec3(-5.1, 2.3, 3.7)) * 0.018 * wMicro;
        }
        // Calm slightly in ultra-shallow coves
        float amp = mix(1.0, 0.55, shelf * 0.65);
        return normalize(sphereUp + (T * sx + B * sz) * amp);
      }

      // Cook-Torrance GGX specular BRDF
      float ggxSpecular(vec3 N, vec3 V, vec3 L, float roughness) {
        vec3 halfSum = L + V;
        float halfLen = length(halfSum);
        vec3 H = halfLen > 1e-4 ? halfSum / halfLen : N;
        float ndh = max(0.0, dot(N, H));
        float ndl = max(0.0, dot(N, L));
        float ndv = max(0.001, dot(N, V));
        float a = roughness * roughness;
        float a2 = a * a;
        float denom = (ndh * ndh * (a2 - 1.0) + 1.0);
        float D = a2 / max(0.0001, 3.14159 * denom * denom);
        float k = (roughness + 1.0);
        k = (k * k) * 0.125;
        float G = (ndv / (ndv * (1.0 - k) + k)) * (ndl / (ndl * (1.0 - k) + k));
        return (D * G) / max(0.001, 4.0 * ndv * ndl);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 d = normalize(vLocalDir);
        if (uDiscardHalfSpan > 0.0) {
          float dDenom = dot(d, uDiscardNormal);
          if (dDenom > 0.05) {
            float pu = dot(d, uDiscardUAxis) / dDenom;
            float pv = dot(d, uDiscardVAxis) / dDenom;
            vec2 dOff = abs(vec2(pu, pv) - uDiscardCenterUV);
            if (max(dOff.x, dOff.y) < uDiscardHalfSpan) discard;
          }
        }

        vec3 sunDir = normalize(uSunDir);
        vec3 viewVec = cameraPosition - vWorldPos;
        float distToCam = length(viewVec);
        vec3 V = viewVec / max(0.0001, distToCam);

        // Continuous log-distance sliding 2-octave cascade (seamless infinite zoom from 260km -> 10m with ZERO swap!)
        vec3 kmPos = d * max(120.0, uPlanetRadius) + vec3(uSeed * 3.7, -uSeed * 2.9, uSeed * 4.1);
        float detailFade = 1.0 - smoothstep(18.0, 240.0, distToCam);
        float normalFade = 1.0 - smoothstep(4.0, 110.0, distToCam);
        float logOct = clamp(log2(max(0.06, distToCam) / 0.12) / log2(3.0), 0.0, 2.99);
        float octLo = floor(logOct);
        float octFrac = smoothstep(0.0, 1.0, fract(logOct));
        float freqLo = 82.0 / pow(3.0, octLo);
        float freqHi = freqLo / 3.0;
        vec3 pLo = kmPos * freqLo + vec3(0.17, 0.53, 0.29) * octLo;
        vec3 pHi = kmPos * freqHi + vec3(0.17, 0.53, 0.29) * (octLo + 1.0);
        float bandNear = 1.0 - smoothstep(0.35, 9.0, distToCam);
        float bandMid = 1.0 - smoothstep(3.5, 58.0, distToCam);

        // ========================
        // GAS GIANT (4) & RINGED ICE GIANT (8)
        // ========================
        if (uBiome == 4 || uBiome == 8) {
          vec3 N = normalize(vWorldNormal);
          float lat = d.y;
          float speedMult = (uBiome == 8) ? 0.0030 : 0.0018;
          float turb = fbm5(vec3(d.x * 4.5, d.y * 14.0, d.z * 4.5) + uSeed + vec3(uTime * speedMult, 0.0, 0.0));
          float fineJet = fbm3(vec3(d.x * 9.5, d.y * 28.0, d.z * 9.5) + uSeed * 1.7 + vec3(-uTime * speedMult * 1.4, 0.0, 0.0));
          float bandFreq = (uBiome == 8) ? 10.5 : 13.0;
          float bandCoord = lat * bandFreq + turb * 1.35 + fineJet * 0.35;
          float b1 = sin(bandCoord) * 0.5 + 0.5;
          float b2 = cos(bandCoord * 2.2 + turb * 2.1) * 0.5 + 0.5;

          vec3 col = mix(uLowColor, uMidColor, b1);
          col = mix(col, uHighColor, smoothstep(0.50, 0.90, b2) * 0.65);
          col = mix(col, uPeakColor, smoothstep(0.66, 0.94, fineJet * 0.5 + 0.5) * 0.45);

          if (uBiome == 4) {
            float storm = exp(-pow(length(d - normalize(vec3(0.75, -0.26, 0.6))) * 9.5, 2.0));
            col = mix(col, vec3(0.78, 0.36, 0.20), storm * 0.78);
          } else {
            float darkSpot = exp(-pow(length(d - normalize(vec3(-0.62, 0.30, 0.72))) * 10.5, 2.0));
            float methaneWisp = smoothstep(0.55, 0.88, fineJet * 0.5 + 0.5) * smoothstep(0.4, 0.9, abs(sin(lat * 18.0)));
            col = mix(col, vec3(0.04, 0.12, 0.36), darkSpot * 0.72);
            col = mix(col, vec3(0.84, 0.94, 1.0), methaneWisp * 0.32);
          }

          float ndl = dot(N, sunDir);
          float diff = smoothstep(-0.08, 0.96, ndl);
          float twilight = exp(-pow((ndl - 0.02) * 6.8, 2.0));
          float rim = pow(1.0 - max(0.0, dot(N, V)), 3.2) * smoothstep(-0.15, 0.45, ndl);

          vec3 lit = col * (uSunColor * diff * 1.45 + vec3(0.012, 0.016, 0.026));
          lit += uMieColor * twilight * 0.20 + uRayleighColor * rim * 0.56;
          lit = acesFilmic(lit * 1.05);
          lit = pow(lit, vec3(1.0 / 2.2));
          gl_FragColor = vec4(lit, 1.0);
          return;
        }

        // ========================
        // SOLID LANDABLE WORLDS: ZERO-SHIFT MEAN-PRESERVING MACRO -> MICRO PBR
        // ========================
        float moisture, ridgeVal, craterRim;
        float hMacro = evalMacroRelief(d, moisture, ridgeVal, craterRim);

        float coastMicro = fbm3(d * 34.0 + uSeed) * 0.018;
        float rawElev = vRawElev + coastMicro * (1.0 - smoothstep(0.0, 0.22, abs(vRawElev - uOceanLevel)));
        float elevGeo = vElevNorm + coastMicro * (1.0 - smoothstep(0.0, 0.18, abs(vElevNorm - uOceanLevel)));

        vec3 sphereUp = normalize(vWorldPos - uPlanetCenter);
        vec3 refAxis = abs(d.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(refAxis, d));
        vec3 B = cross(d, T);

        // Smooth macro normal shading that gently hands off to displaced geometry + PBR normal maps
        float epsMacro = 0.0016;
        float m1, r1, c1, m2, r2, c2;
        float hT = evalMacroRelief(normalize(d + T * epsMacro), m1, r1, c1);
        float hB = evalMacroRelief(normalize(d + B * epsMacro), m2, r2, c2);
        vec3 gradMacro = (T * (hT - hMacro) + B * (hB - hMacro)) / epsMacro;
        float gradLen2 = dot(gradMacro, gradMacro);
        if (gradLen2 > 25.0) gradMacro *= 5.0 * inversesqrt(gradLen2);

        vec3 baseNormal = safeNormalize(vWorldNormal, sphereUp);
        vec3 surfNormal = safeNormalize(baseNormal - (uBodyMat * gradMacro) * mix(0.032, 0.004, bandMid), baseNormal);
        vec3 localSurfN = safeNormalize(uInvBodyMat * surfNormal, d);

        // True terrain slope (0 = level meadow, 1 = vertical cliff)
        float slope = clamp(1.0 - dot(surfNormal, sphereUp), 0.0, 1.0);
        float cliffMask = smoothstep(0.050, 0.20, slope);
        float talusMask = smoothstep(0.020, 0.10, slope) * (1.0 - cliffMask);

        // Polar ice cap latitude
        float absLat = abs(d.y);
        float iceCap = smoothstep(0.76, 0.91, absLat + (elevGeo - 0.15) * 0.14);

        // Coastline & true bathymetry synced to unclamped CPU terrain height
        float oceanCut = uOceanLevel + 0.004;
        bool isOcean = (uHasOcean > 0.5) && (rawElev < oceanCut);

        // Real-kilometer body-locked triplanar coordinates (zero swimming as camera moves or planet spins!)
        vec3 triBlend = pow(max(abs(localSurfN), vec3(1e-4)), vec3(4.5));
        triBlend /= max(0.0001, triBlend.x + triBlend.y + triBlend.z);

        vec3 albedo = uMidColor;
        float roughness = uRoughnessBase;
        vec3 emissive = vec3(0.0);
        vec3 N = surfNormal;
        float creviceAO = clamp(0.72 + 0.30 * ridgeVal, 0.54, 1.04);

        if (isOcean) {
          float depth = max(0.0, oceanCut - rawElev);
          if (uBiome == 3) {
            // Molten basaltic lava ocean with glowing convection cracks
            float crust = smoothstep(0.32, 0.68, fbm3(d * 52.0 + vec3(uTime * 0.015, 0.0, 0.0)) * 0.5 + 0.5);
            albedo = mix(vec3(0.06, 0.03, 0.02), vec3(0.015, 0.015, 0.018), crust);
            emissive = mix(vec3(2.8, 0.62, 0.06), vec3(0.18, 0.03, 0.01), crust) * (0.72 + 0.28 * sin(uTime * 1.2 + depth * 20.0));
            roughness = 0.54;
          } else {
            // Physical Beer-Lambert depth absorption over coastal sand/mineral seabed!
            vec3 absorbCoeff = uBiome == 6
              ? vec3(15.0, 4.6, 2.8)
              : uBiome == 7
              ? vec3(18.0, 5.4, 5.0)
              : uBiome == 1
              ? vec3(16.0, 5.8, 4.2)
              : uBiome == 2
              ? vec3(20.0, 7.2, 4.4)
              : vec3(21.0, 7.6, 3.8);
            vec3 transmittance = exp(-depth * absorbCoeff);
            float shelf = exp(-depth * (uBiome == 6 ? 7.5 : 11.0));

            vec3 seabedCol = uBiome == 6
              ? vec3(0.42, 0.38, 0.26)
              : uBiome == 1
              ? vec3(0.38, 0.24, 0.14)
              : uBiome == 2
              ? vec3(0.24, 0.34, 0.42)
              : vec3(0.26, 0.24, 0.18);
            vec3 deepWater = uOceanColor * 0.65;
            vec3 shallowScatter = uBiome == 6
              ? vec3(0.03, 0.38, 0.46)
              : uBiome == 7
              ? vec3(0.02, 0.30, 0.27)
              : uBiome == 1
              ? vec3(0.03, 0.28, 0.28)
              : uBiome == 2
              ? vec3(0.04, 0.24, 0.36)
              : vec3(0.02, 0.23, 0.32);

            albedo = mix(deepWater, shallowScatter, shelf * 0.85) + seabedCol * transmittance * 0.42;

            // Animated rolling coastal surf foam (attenuates cleanly at orbital altitudes so space view stays natural!)
            float foamDistFade = 1.0 - smoothstep(4.5, 42.0, distToCam);
            float surfWave = 0.5 + 0.5 * sin(depth * 320.0 - uTime * 2.2 + fbm3(kmPos * 9.5) * 4.0);
            float foamNoise = fbm3(kmPos * 32.0 + vec3(uTime * 0.12, 0.0, -uTime * 0.09)) * 0.5 + 0.5;
            float shoreFoam = smoothstep(0.009, 0.0, depth) * smoothstep(0.32, 0.78, foamNoise * 0.65 + surfWave * 0.55) * mix(0.22, 1.0, foamDistFade);
            float openCap = smoothstep(0.76, 0.94, foamNoise) * bandNear * 0.24 * (1.0 - shelf);
            float totalFoam = clamp(shoreFoam * 0.80 + openCap, 0.0, 0.88);
            // Surf foam fades out on the night side and blends toward the land tone, so the coastline never reads as a white line in the dark
            float foamDay = smoothstep(-0.12, 0.2, dot(sphereUp, sunDir));
            totalFoam *= mix(0.3, 1.0, foamDay);
            vec3 foamCol = mix(vec3(0.86, 0.92, 0.96), vec3(0.52, 0.47, 0.38), 0.5);
            albedo = mix(albedo, foamCol, totalFoam);

            N = evalOceanWaveNormal(sphereUp, normalize(uBodyMat * T), normalize(uBodyMat * B), kmPos, distToCam, uTime, shelf);
            roughness = mix(mix(0.055, 0.12, shelf), 0.58, totalFoam);
            creviceAO = 1.0;

            // Polar sea ice sheets on terrestrial/cryo worlds
            if (iceCap > 0.02 && uBiome != 6 && uBiome != 1) {
              float iceMask = clamp(iceCap * (uBiome == 2 ? 0.95 : 0.88), 0.0, 1.0);
              albedo = mix(albedo, vec3(0.80, 0.87, 0.93), iceMask);
              roughness = mix(roughness, 0.32, iceMask);
              N = normalize(mix(N, surfNormal, iceMask * 0.85));
            }
          }
        } else {
          float elevT = uHasOcean > 0.5
            ? clamp((elevGeo - oceanCut) / max(0.24, 0.88 - oceanCut), 0.0, 1.0)
            : clamp((elevGeo + 0.42) / 1.18, 0.0, 1.0);

          // Fixed-frequency body-locked multi-scale ground micro-relief (never swims as camera moves or planet spins!)
          vec3 microReliefN = localSurfN;
          float microClump = 1.0;
          if (normalFade > 0.01) {
            float hMid = fbm3(kmPos * 7.5);
            float epsMid = 0.016;
            float hxMid = fbm3(kmPos * 7.5 + T * epsMid * 7.5);
            float hzMid = fbm3(kmPos * 7.5 + B * epsMid * 7.5);
            vec3 gradMid = (T * (hxMid - hMid) + B * (hzMid - hMid)) / (epsMid * 7.5);

            float hNear = hMid;
            vec3 gradNear = vec3(0.0);
            if (bandNear > 0.01) {
              hNear = fbm3(kmPos * 22.0);
              float epsNear = 0.0055;
              float hxNear = fbm3(kmPos * 22.0 + T * epsNear * 22.0);
              float hzNear = fbm3(kmPos * 22.0 + B * epsNear * 22.0);
              gradNear = (T * (hxNear - hNear) + B * (hzNear - hNear)) / (epsNear * 22.0);
            }
            vec3 mGrad = gradMid * (1.0 - bandNear * 0.45) + gradNear * bandNear;
            mGrad -= localSurfN * dot(mGrad, localSurfN);
            float mg2 = dot(mGrad, mGrad);
            if (mg2 > 4.0) mGrad *= 2.0 * inversesqrt(mg2);
            microReliefN = safeNormalize(localSurfN - mGrad * (0.12 * normalFade), localSurfN);
            float clumpVal = mix(hMid, hNear, bandNear * 0.55);
            microClump = mix(1.0, clamp(0.86 + 0.28 * (clumpVal * 0.5 + 0.5), 0.76, 1.18), detailFade * 0.75);
          }

          // Wet darkened coastal fringe right above the waterline (only on water worlds!)
          float wetShoreMask = (uHasOcean > 0.5 && uBiome != 3)
            ? smoothstep(0.022, 0.0, elevT) * (1.0 - cliffMask * 0.55)
            : 0.0;

          if (uBiome == 0 || uBiome == 6 || uBiome == 7) {
            float beach = (uHasOcean > 0.5) ? smoothstep(0.048, 0.0, elevT) * (1.0 - cliffMask) : 0.0;

            // World-locked biome colors evaluated identically at ALL altitudes (zero far-to-close drift!)
            vec3 deepForest = uBiome == 7
              ? vec3(0.015, 0.098, 0.046)
              : uBiome == 6
              ? vec3(0.028, 0.118, 0.038)
              : vec3(0.026, 0.086, 0.028);
            vec3 meadowGreen = uBiome == 7
              ? vec3(0.038, 0.178, 0.076)
              : uBiome == 6
              ? vec3(0.082, 0.188, 0.056)
              : vec3(0.078, 0.152, 0.045);
            vec3 sunlitGrass = uBiome == 7
              ? vec3(0.075, 0.242, 0.102)
              : vec3(0.182, 0.205, 0.068);

            float meadowVar = smoothstep(0.28, 0.74, fbm3(kmPos * 0.85 + uSeed) * 0.5 + 0.5);
            vec3 macroLush = mix(meadowGreen, deepForest, smoothstep(0.30, 0.76, moisture));
            macroLush = mix(macroLush, sunlitGrass, meadowVar * 0.56);

            if (uBiome == 0) {
              float aridMask = smoothstep(0.58, 0.88, (1.0 - moisture) + (1.0 - absLat) * 0.15);
              macroLush = mix(macroLush, vec3(0.26, 0.18, 0.10), aridMask * 0.55);
            }

            // World-locked earthy clearings & hillside outcrops (consistent from orbit to landing!)
            float dirtClearing = smoothstep(0.56, 0.82, fbm3(kmPos * 1.45 + vec3(4.1, -1.7, 2.9)) * 0.5 + 0.5) * (1.0 - cliffMask);
            float rockyOutcrop = smoothstep(0.58, 0.80, fbm3(kmPos * 2.6 + vec3(-2.7, 5.1, 1.4)) * 0.5 + 0.5) * smoothstep(0.012, 0.068, slope);
            float soilMask = clamp(dirtClearing * 0.62 + talusMask * 0.68, 0.0, 0.85);
            float rockElev = smoothstep(0.42, 0.74, elevT);
            float totalRockMask = clamp(rockElev * 0.82 + cliffMask * 0.96 + rockyOutcrop * 0.85, 0.0, 1.0);

            // Mask-gated 2-octave mean-preserving PBR detail + crisp signed-hemisphere normals!
            vec3 grassDetail = vec3(1.0);
            vec3 soilDetail = vec3(1.0);
            vec3 rockDetail = vec3(1.0);
            vec3 sandDetail = vec3(1.0);
            vec3 triGrassN = microReliefN;
            vec3 triSoilN = microReliefN;
            vec3 triRockN = microReliefN;
            vec3 triSandN = microReliefN;

            if (detailFade > 0.01) {
              float grassVis = (1.0 - totalRockMask) * (1.0 - soilMask) * (1.0 - beach);
              if (grassVis > 0.02) {
                vec3 gComb = mix(
                  sampleTriplanarColor(uGrassAlbedo, pLo, triBlend),
                  sampleTriplanarColor(uGrassAlbedo, pHi, triBlend),
                  octFrac
                );
                vec3 gRatio = pow(clamp(gComb / uGrassMean, vec3(0.32), vec3(2.05)), vec3(1.36));
                grassDetail = mix(vec3(1.0), gRatio, detailFade);
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uGrassNormal, pLo, microReliefN, triBlend, 0.42 * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uGrassNormal, pHi, microReliefN, triBlend, 0.32 * normalFade);
                  triGrassN = normalize(mix(n1, n2, octFrac));
                }
              }
              if (soilMask * (1.0 - totalRockMask) * (1.0 - beach) > 0.02) {
                vec3 sComb = mix(
                  sampleTriplanarColor(uSoilAlbedo, pLo * 0.92, triBlend),
                  sampleTriplanarColor(uSoilAlbedo, pHi * 0.92, triBlend),
                  octFrac
                );
                vec3 sRatio = pow(clamp(sComb / uSoilMean, vec3(0.32), vec3(2.00)), vec3(1.34));
                soilDetail = mix(vec3(1.0), sRatio, detailFade);
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uSoilNormal, pLo * 0.92, microReliefN, triBlend, 0.44 * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uSoilNormal, pHi * 0.92, microReliefN, triBlend, 0.34 * normalFade);
                  triSoilN = normalize(mix(n1, n2, octFrac));
                }
              }
              if (totalRockMask > 0.02) {
                vec3 rComb = mix(
                  sampleTriplanarColor(uRockAlbedo, pLo * 0.85, triBlend),
                  sampleTriplanarColor(uRockAlbedo, pHi * 0.85, triBlend),
                  octFrac
                );
                vec3 rRatio = pow(clamp(rComb / uRockMean, vec3(0.28), vec3(2.15)), vec3(1.38));
                rockDetail = mix(vec3(1.0), rRatio, detailFade);
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uRockNormal, pLo * 0.85, microReliefN, triBlend, 0.48 * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uRockNormal, pHi * 0.85, microReliefN, triBlend, 0.38 * normalFade);
                  triRockN = normalize(mix(n1, n2, octFrac));
                }
              }
              if (beach > 0.02) {
                vec3 dComb = mix(
                  sampleTriplanarColor(uSandAlbedo, pLo * 0.88, triBlend),
                  sampleTriplanarColor(uSandAlbedo, pHi * 0.88, triBlend),
                  octFrac
                );
                vec3 dRatio = pow(clamp(dComb / uSandMean, vec3(0.40), vec3(1.85)), vec3(1.30));
                sandDetail = mix(vec3(1.0), dRatio, detailFade);
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uSandNormal, pLo * 0.88, microReliefN, triBlend, 0.42 * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uSandNormal, pHi * 0.88, microReliefN, triBlend, 0.32 * normalFade);
                  triSandN = normalize(mix(n1, n2, octFrac));
                }
              }
            }

            vec3 soilBaseCol = uBiome == 7 ? vec3(0.13, 0.11, 0.075) : vec3(0.18, 0.135, 0.092);
            vec3 lushFinal = mix(macroLush * grassDetail, soilBaseCol * soilDetail, soilMask) * microClump;

            vec3 cliffBase = uBiome == 7 ? vec3(0.16, 0.18, 0.17) : vec3(0.20, 0.185, 0.168);
            float strataBands = 0.90 + 0.14 * fbm3(vec3(d.x * 22.0, (hMacro + d.y * 0.4) * 16.0, d.z * 22.0) + uSeed);
            vec3 cliffFinal = cliffBase * strataBands * rockDetail;

            albedo = mix(lushFinal, cliffFinal, totalRockMask);

            vec3 beachBase = uBiome == 6 ? vec3(0.52, 0.45, 0.30) : vec3(0.42, 0.36, 0.25);
            albedo = mix(albedo, beachBase * sandDetail, beach * 0.88);
            albedo *= mix(1.0, 0.54, wetShoreMask);

            vec3 detailN = mix(triGrassN, triSoilN, soilMask);
            detailN = mix(detailN, triRockN, totalRockMask);
            detailN = mix(detailN, triSandN, beach * 0.90);
            N = normalize(mix(surfNormal, uBodyMat * detailN, normalFade * mix(0.92, 1.0, totalRockMask)));

            if (uBiome == 7) {
              float bioVein = smoothstep(0.75, 0.93, moisture) * smoothstep(0.26, 0.04, elevT) * (1.0 - cliffMask);
              emissive += vec3(0.015, 0.18, 0.16) * bioVein;
            }

            float snowThresh = uBiome == 6 ? 0.86 : 0.70;
            float snowLine = smoothstep(snowThresh - absLat * 0.20, snowThresh + 0.18 - absLat * 0.18, elevT) * (1.0 - cliffMask * 0.78);
            float polarSnow = uBiome == 6 ? 0.0 : iceCap * 0.88;
            float snowMask = clamp(snowLine + polarSnow, 0.0, 1.0);
            albedo = mix(albedo, vec3(0.78, 0.83, 0.89), snowMask);
            N = normalize(mix(N, surfNormal, snowMask * 0.55));
            roughness = mix(mix(0.88, 0.78, totalRockMask), 0.40, snowMask);
            roughness = mix(roughness, 0.22, wetShoreMask);
          } else {
            // Exotic Rocky / Arid Canyon / Cryogenic / Volcanic / Barren / Dwarf / Comet / Asteroid worlds!
            vec3 cLow = mix(uLowColor, uMidColor, smoothstep(0.0, 0.44, elevT));
            vec3 cHigh = mix(uHighColor, uPeakColor, smoothstep(0.46, 0.92, elevT));
            vec3 macroCol = mix(cLow, cHigh, smoothstep(0.28, 0.74, elevT));

            float strata = 0.90 + 0.14 * fbm3(vec3(d.x * 20.0, (hMacro + d.y * 0.4) * 14.0, d.z * 20.0) + uSeed);
            float rockMix = clamp(cliffMask + elevT * 0.42, 0.0, 1.0);

            vec3 plainDetail = vec3(1.0);
            vec3 rockDetail = vec3(1.0);
            vec3 plainN = microReliefN;
            vec3 triRockN = microReliefN;

            float isIcy = (uBiome == 2 || uBiome == 9) ? 1.0 : 0.0;
            float detPow = mix(1.34, 1.06, isIcy);
            float detMin = mix(0.32, 0.72, isIcy);
            float detMax = mix(2.05, 1.32, isIcy);
            float nBoost = mix(1.0, 0.58, isIcy);

            if (detailFade > 0.01) {
              if (rockMix < 0.98) {
                if (uBiome == 1) {
                  vec3 dComb = mix(
                    sampleTriplanarColor(uSandAlbedo, pLo * 0.88, triBlend),
                    sampleTriplanarColor(uSandAlbedo, pHi * 0.88, triBlend),
                    octFrac
                  );
                  vec3 dRatio = pow(clamp(dComb / uSandMean, vec3(0.40), vec3(1.85)), vec3(1.34));
                  plainDetail = mix(vec3(1.0), dRatio, detailFade);
                  if (normalFade > 0.01) {
                    vec3 n1 = sampleTriplanarNormal(uSandNormal, pLo * 0.88, microReliefN, triBlend, 0.44 * normalFade);
                    vec3 n2 = sampleTriplanarNormal(uSandNormal, pHi * 0.88, microReliefN, triBlend, 0.34 * normalFade);
                    plainN = normalize(mix(n1, n2, octFrac));
                  }
                } else {
                  vec3 sComb = mix(
                    sampleTriplanarColor(uSoilAlbedo, pLo * 0.92, triBlend),
                    sampleTriplanarColor(uSoilAlbedo, pHi * 0.92, triBlend),
                    octFrac
                  );
                  vec3 sRatio = pow(clamp(sComb / uSoilMean, vec3(detMin), vec3(detMax)), vec3(detPow));
                  plainDetail = mix(vec3(1.0), sRatio, detailFade * mix(1.0, 0.65, isIcy));
                  if (normalFade > 0.01) {
                    vec3 n1 = sampleTriplanarNormal(uSoilNormal, pLo * 0.92, microReliefN, triBlend, 0.42 * nBoost * normalFade);
                    vec3 n2 = sampleTriplanarNormal(uSoilNormal, pHi * 0.92, microReliefN, triBlend, 0.32 * nBoost * normalFade);
                    plainN = normalize(mix(n1, n2, octFrac));
                  }
                }
              }
              if (rockMix > 0.02 || craterRim > 0.05) {
                vec3 rComb = mix(
                  sampleTriplanarColor(uRockAlbedo, pLo * 0.84, triBlend),
                  sampleTriplanarColor(uRockAlbedo, pHi * 0.84, triBlend),
                  octFrac
                );
                vec3 rRatio = pow(clamp(rComb / uRockMean, vec3(detMin), vec3(detMax)), vec3(detPow));
                rockDetail = mix(vec3(1.0), rRatio, detailFade * mix(1.0, 0.72, isIcy));
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uRockNormal, pLo * 0.84, microReliefN, triBlend, 0.48 * nBoost * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uRockNormal, pHi * 0.84, microReliefN, triBlend, 0.38 * nBoost * normalFade);
                  triRockN = normalize(mix(n1, n2, octFrac));
                }
              }
            }

            vec3 detailRatio = mix(plainDetail, rockDetail, rockMix);
            albedo = macroCol * detailRatio * microClump * mix(1.0, strata, cliffMask * 0.86);
            albedo = mix(albedo, uPeakColor * 0.95 * rockDetail, craterRim * 0.42);
            albedo *= mix(1.0, 0.56, wetShoreMask);

            vec3 detailN = safeNormalize(mix(plainN, triRockN, rockMix), localSurfN);
            N = safeNormalize(mix(surfNormal, uBodyMat * detailN, normalFade * mix(0.92, 1.0, cliffMask)), surfNormal);
            roughness = clamp(uRoughnessBase + cliffMask * 0.08 - (uBiome == 2 ? 0.26 : 0.0), 0.22, 0.96);
            roughness = mix(roughness, 0.22, wetShoreMask);
          }

          if (uBiome == 3) {
            float crack = smoothstep(0.80, 0.96, ridgeVal) * smoothstep(0.45, 0.08, elevT);
            emissive += vec3(2.4, 0.42, 0.04) * crack;
          }
        }

        // ========================
        // PHYSICALLY ACCURATE LIGHTING (Aligned with Three.js PBR Pipeline!)
        // ========================
        float ndlSphere = dot(sphereUp, sunDir);
        float ndl = dot(N, sunDir);

        // Crisp physical planetary horizon terminator
        float terminator = smoothstep(-0.06, 0.14, ndlSphere);
        float macroDiffuse = max(0.0, dot(surfNormal, sunDir));
        float directDiffuse = max(max(0.0, ndl), macroDiffuse * 0.14) * terminator;

        // Atmospheric Rayleigh reddening of sunlight at low sun angles (scales with optical depth!)
        vec3 lowSunCol = mix(vec3(1.0, 0.62, 0.34), vec3(1.0, 0.36, 0.11), clamp(uOpticalDepth * 0.55, 0.0, 1.0));
        vec3 sunAtmoTint = mix(lowSunCol, vec3(1.0, 0.97, 0.93), smoothstep(-0.03, 0.36 * clamp(uSunsetStrength, 0.4, 1.4), ndlSphere));
        vec3 sunIrradiance = uSunColor * sunAtmoTint * 2.55;

        // Richer albedo so the ground keeps its colour from orbit (ACES tone curve otherwise washes it out)
        albedo = max(vec3(0.0), mix(vec3(dot(albedo, vec3(0.2126, 0.7152, 0.0722))), albedo, 1.12));

        // Real-time cloud shadows projected onto planet terrain & oceans
        float cloudShadow = 1.0;
        if (uCloudCoverage > 0.04 && terminator > 0.01) {
          vec3 shadowDir = normalize(d + normalize(uInvBodyMat * sunDir) * 0.020);
          float cd = sampleCloudDensity(shadowDir, uTime, uSeed * 0.25, uCloudCoverage);
          float shadowStrength = mix(0.62, 0.28, 1.0 - smoothstep(1.0, 20.0, uCamAltitudeKm));
          cloudShadow = 1.0 - cd * shadowStrength;
        }

        // Physically calibrated GGX specular (strong on water/wet sand/ice/metallic asteroids)
        float specStrength = isOcean
          ? 1.25
          : (uBiome == 2 || uBiome == 9)
          ? 0.36
          : uBiome == 11
          ? 0.58
          : uBiome == 10
          ? 0.32
          : (0.045 + (1.0 - roughness) * 0.24);
        float spec = ggxSpecular(N, V, sunDir, roughness) * specStrength * terminator * cloudShadow;
        float oneMinusNdotV = max(1e-4, 1.0 - max(0.0, dot(N, V)));
        float fresnel = pow(oneMinusNdotV, 4.6);

        // Physical Hemisphere Sky + Ground Bounce Ambient (driven by actual atmosphere thickness & gradient!)
        float hemiUp = clamp(dot(N, sphereUp) * 0.5 + 0.5, 0.0, 1.0);
        float daySkyFactor = smoothstep(-0.12, 0.28, ndlSphere);
        vec3 skyAmbCol = mix(uAtmoHorizonCol, uAtmoZenithCol * 1.4 + uRayleighColor * 0.35, 0.5);
        vec3 skyZenithAmb = skyAmbCol * (0.28 * daySkyFactor) * clamp(uOpticalDepth * 0.85, 0.06, 1.45);
        vec3 groundBounceAmb = albedo * 0.20 * daySkyFactor * clamp(uOpticalDepth * 0.8, 0.05, 1.25);
        vec3 hemiAmbient = mix(groundBounceAmb, skyZenithAmb, hemiUp);
        vec3 starlightAmb = vec3(0.005, 0.007, 0.012);

        vec3 color =
          albedo * creviceAO * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb) +
          sunIrradiance * spec * 0.68 +
          emissive;

        if (isOcean && uBiome != 3) {
          vec3 skyReflCol = mix(uAtmoZenithCol * 1.35 + uRayleighColor * 0.22, uAtmoHorizonCol * 0.92, pow(oneMinusNdotV, 1.6));
          vec3 skyRefl = mix(vec3(0.010, 0.022, 0.052), skyReflCol, daySkyFactor);
          color = mix(color, skyRefl, fresnel * 0.78);
        }

        // ========================
        // THICKNESS-DEPENDENT AERIAL PERSPECTIVE (Thin = Crystal Clear; Thick = Rich Tinted Horizon Haze!)
        // ========================
        if (uAtmoHeight > 0.5 && uOpticalDepth > 0.03) {
          float viewGrazing = max(1e-4, 1.0 - max(0.0, dot(sphereUp, V)));
          float dayFactor = smoothstep(-0.16, 0.30, ndlSphere);
          float twilight = exp(-pow((ndlSphere - 0.01) * (7.2 / max(0.55, uSunsetStrength)), 2.0));

          float insideAtmo = 1.0 - smoothstep(0.0, uAtmoHeight * 1.05, uCamAltitudeKm);
          float aerialDist = 1.0 - exp(-distToCam * 0.018 * uAerialScale);
          float orbitLimbHaze = pow(viewGrazing, mix(4.2, 2.5, clamp(uOpticalDepth * 0.4, 0.0, 1.0))) * clamp(0.32 + uOpticalDepth * 0.22, 0.14, 0.72) * (1.0 - insideAtmo);
          float hazeAmount = clamp(mix(orbitLimbHaze, aerialDist * clamp(0.42 + uOpticalDepth * 0.16, 0.18, 0.78), insideAtmo), 0.0, 0.80);

          vec3 hazeColor =
            mix(uAtmoHorizonCol * 0.82, uAtmoHorizonCol * 1.05, pow(viewGrazing, 1.3)) * dayFactor +
            uMieColor * twilight * (0.48 * uSunsetStrength);

          float sunAlign = pow(max(1e-4, dot(-V, sunDir)), 6.0);
          hazeColor += uMieColor * sunAlign * 0.34 * dayFactor * clamp(uOpticalDepth, 0.3, 1.5);

          color = mix(color, hazeColor, hazeAmount * clamp(0.28 + uOpticalDepth * 0.58, 0.16, 0.94));
        }

        // Subtle shoreline wet-sand AA feathering so coastlines never stair-step across coarse global triangles
        if (uHasOcean > 0.5 && uBiome != 3) {
          float shoreFeather = 1.0 - smoothstep(0.0, 0.008, abs(rawElev - oceanCut));
          if (shoreFeather > 0.01) {
            // Wet-sand shoreline lit with the same terms as the surrounding surface, so it fades with the land at night
            vec3 wetSandAlb = uBiome == 6 ? vec3(0.44, 0.38, 0.26) : vec3(0.28, 0.25, 0.18);
            vec3 wetSandLit = wetSandAlb * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb);
            color = mix(color, wetSandLit, shoreFeather * 0.36);
          }
        }

        color = acesFilmic(color * 1.05);
        color = pow(max(vec3(1e-5), color), vec3(1.0 / 2.2));
        float dither8 = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(clamp(color + dither8, 0.0, 1.0), 1.0);
      }
    `,toneMapped:!1})}function Io(o){let e=o.radius+o.atmosphere.height,t=o.terrain.hasOcean?o.terrain.oceanLevel*o.terrain.maxElevation:-o.terrain.maxElevation*.65,a=Math.max(o.radius*.92,o.radius+t-o.radius*.003),s=Yt(o.atmosphere.enabled,o.atmosphere.surfacePressureAtm,o.atmosphere.height,o.radius,o.atmosphere.rayleighColor,o.atmosphere.mieColor);return new L.ShaderMaterial({uniforms:{uPlanetCenter:{value:new L.Vector3},uSunDir:{value:new L.Vector3(1,0,0)},uPlanetRadius:{value:o.radius},uGroundRadius:{value:a},uAtmoRadius:{value:e},uScaleHeight:{value:o.atmosphere.scaleHeight},uRayleighColor:{value:new L.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new L.Vector3(...o.atmosphere.mieColor)},uOpticalDepth:{value:s.opticalDepth},uDensityScale:{value:s.limbDensity},uZenithColor:{value:new L.Vector3(...s.zenithColor)},uMidSkyColor:{value:new L.Vector3(...s.midSkyColor)},uHorizonColor:{value:new L.Vector3(...s.horizonColor)},uHorizonPower:{value:s.horizonPower},uZenithSkyOpacity:{value:s.zenithSkyOpacity},uSunsetStrength:{value:s.sunsetStrength}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uPlanetCenter;
      uniform vec3 uSunDir;
      uniform float uPlanetRadius;
      uniform float uGroundRadius;
      uniform float uAtmoRadius;
      uniform float uScaleHeight;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uOpticalDepth;
      uniform float uDensityScale;
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform float uHorizonPower;
      uniform float uZenithSkyOpacity;
      uniform float uSunsetStrength;

      varying vec3 vWorldPos;

      ${Mt}

      vec2 raySphere(vec3 ro, vec3 rd, vec3 center, float radius) {
        vec3 oc = ro - center;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - radius * radius;
        float h = b * b - c;
        if (h < 0.0) return vec2(1e9, -1e9);
        h = sqrt(h);
        return vec2(-b - h, -b + h);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 ro = cameraPosition;
        vec3 rd = normalize(vWorldPos - cameraPosition);

        vec2 atmoHit = raySphere(ro, rd, uPlanetCenter, uAtmoRadius);
        if (atmoHit.y < 0.0 || atmoHit.x > atmoHit.y) discard;

        vec2 groundHit = raySphere(ro, rd, uPlanetCenter, uGroundRadius);
        float tStart = max(0.0, atmoHit.x);
        float tEnd = atmoHit.y;
        bool hitsGround = (groundHit.x > 0.0 && groundHit.x < tEnd);

        if (hitsGround) {
          tEnd = groundHit.x;
        }
        float rayLen = max(0.0, tEnd - tStart);
        if (rayLen <= 0.0001) discard;

        // Smooth grazing factor around uGroundRadius prevents dark dotted limb artifacts at mesh facets
        vec3 camRel = ro - uPlanetCenter;
        float bDot = dot(camRel, rd);
        vec3 closestPt = camRel - rd * min(0.0, bDot);
        float rayMinR = length(closestPt);
        float groundFactor = hitsGround
          ? smoothstep(uGroundRadius, uGroundRadius - uPlanetRadius * 0.0035, rayMinR)
          : 0.0;

        float atmoThickness = max(1.0, uAtmoRadius - uPlanetRadius);
        float camR = length(camRel);
        float camAlt = max(0.0, camR - uPlanetRadius);
        float insideAtmo = 1.0 - smoothstep(0.0, atmoThickness * 0.94, camAlt);

        const int STEPS = 12;
        float stepSize = rayLen / float(STEPS);

        vec3 sunDir = normalize(uSunDir);
        float cosTheta = dot(rd, sunDir);

        float phaseR = 0.75 * (1.0 + cosTheta * cosTheta);
        float g = mix(0.76, 0.84, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
        float g2 = g * g;
        float phaseM = 0.18 * ((1.0 - g2) / pow(max(0.04, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));

        // Extinction coefficient increases with physical optical depth (deeper multi-scattering on thick worlds!)
        vec3 betaR = (vec3(1.08) - uRayleighColor * 0.56) * (1.45 + uOpticalDepth * 0.78);
        float scaleFalloffR = mix(7.2, 3.6, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
        float scaleFalloffM = mix(12.5, 6.2, clamp(uOpticalDepth * 0.35, 0.0, 1.0));

        vec3 sumR = vec3(0.0);
        vec3 sumM = vec3(0.0);
        float viewOptR = 0.0;

        for (int i = 0; i < STEPS; i++) {
          float t = tStart + (float(i) + 0.5) * stepSize;
          vec3 samplePos = ro + rd * t;
          vec3 rel = samplePos - uPlanetCenter;
          float r = length(rel);
          float h = max(0.0, r - uPlanetRadius);
          float hNorm = clamp(h / atmoThickness, 0.0, 1.0);

          float densR = exp(-hNorm * scaleFalloffR) * (1.0 - hNorm);
          float densM = exp(-hNorm * scaleFalloffM) * (1.0 - hNorm);
          float ds = stepSize / atmoThickness;

          viewOptR += densR * ds;

          vec3 up = rel / max(0.0001, r);
          float sunZenith = dot(up, sunDir);

          float sunAirMass = exp(-hNorm * 4.2) / max(0.08, sunZenith + 0.16);
          float dayMask = smoothstep(-0.24, 0.06, sunZenith);
          vec3 sunTrans = exp(-betaR * sunAirMass * (0.28 + uOpticalDepth * 0.16)) * dayMask;
          vec3 viewTrans = exp(-betaR * viewOptR * (0.48 + uOpticalDepth * 0.22));

          sumR += viewTrans * sunTrans * densR * ds;
          sumM += viewTrans * sunTrans * densM * ds;
        }

        // Physical orbital limb scattering color (thick worlds get richer Mie & multi-scatter tint!)
        float multiScatter = clamp((uOpticalDepth - 0.85) * 0.32, 0.0, 0.65);
        vec3 limbRayleigh = mix(uRayleighColor, uMidSkyColor * 1.15, multiScatter);
        vec3 col = (sumR * limbRayleigh * phaseR * 2.25 + sumM * uMieColor * phaseM * (1.15 + uOpticalDepth * 0.35)) * uDensityScale;
        float alpha = clamp(max(col.r, max(col.g, col.b)) * mix(1.12, 0.68, groundFactor), 0.0, 0.96);

        // Inside-atmosphere thickness-dependent sky gradient dome!
        float glareLift = 0.0;
        if (insideAtmo > 0.01) {
          vec3 camUp = camRel / max(0.0001, camR);
          float viewElev = clamp(dot(rd, camUp), 0.0, 1.0);
          float sunElev = dot(camUp, sunDir);
          float dayMask = smoothstep(-0.14, 0.20, sunElev);
          float sunsetBand = exp(-pow((sunElev - 0.02) * (5.6 / max(0.55, uSunsetStrength)), 2.0));

          // Multi-band sky gradient driven directly by physical optical thickness!
          vec3 horizonFinal = mix(uHorizonColor, uMieColor * 1.18, sunsetBand * clamp(0.52 * uSunsetStrength, 0.25, 0.82));
          float midPow = mix(1.85, 0.92, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
          vec3 skyGrad = mix(uZenithColor, uMidSkyColor, pow(1.0 - viewElev, midPow));
          skyGrad = mix(skyGrad, horizonFinal, pow(1.0 - viewElev, uHorizonPower));

          // Mie forward solar aureole & white-hot sun glare (broader glow on thick hazy worlds, sharper on thin worlds!)
          float aureoleExp = mix(14.0, 5.5, clamp(uOpticalDepth * 0.36, 0.0, 1.0));
          float sunCore = pow(max(0.0, cosTheta), 140.0);
          float glareScale = clamp(0.28 + uOpticalDepth * 0.72, 0.25, 1.15);
          float sunGlareAmt = (pow(max(0.0, cosTheta), 64.0) * 1.45 + sunCore * 4.0) * glareScale;
          vec3 sunAureole = uMieColor * pow(max(0.0, cosTheta), aureoleExp) * (0.28 + uOpticalDepth * 0.14);
          vec3 sunGlare = mix(uMieColor, vec3(1.0, 0.99, 0.96), 0.78) * sunGlareAmt;
          vec3 skyDome = (skyGrad + sunAureole + sunGlare) * dayMask;

          float groundAirglow = clamp(0.06 + uOpticalDepth * 0.07, 0.03, 0.20);
          float elevOpacity = mix(0.98, uZenithSkyOpacity, pow(viewElev, 0.72));
          vec3 skyColTarget = mix(skyDome, skyDome * groundAirglow, groundFactor);
          float skyAlphaTarget = mix(clamp(elevOpacity * dayMask + 0.04, 0.0, 0.99), groundAirglow * dayMask, groundFactor);
          float skyBlend = insideAtmo * mix(0.94, 0.85, groundFactor);
          col = mix(col, skyColTarget, skyBlend);
          alpha = mix(alpha, skyAlphaTarget, skyBlend);
          // Forward solar glare is scattered light added in front of space, not darkened by low sky opacity
          glareLift = insideAtmo * (1.0 - groundFactor) * sqrt(dayMask) * clamp(sunGlareAmt * 0.45, 0.0, 1.0);
        }

        vec3 mapped = acesFilmic(col * 1.05);
        mapped = pow(mapped, vec3(1.0 / 2.2));
        if (alpha < 0.004) discard;

        gl_FragColor = vec4(mapped * mix(alpha, 1.0, glareLift), alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.BackSide,blending:L.CustomBlending,blendEquation:L.AddEquation,blendSrc:L.OneFactor,blendDst:L.OneMinusSrcAlphaFactor,toneMapped:!1})}function Do(o){let e=ra(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new L.ShaderMaterial({uniforms:{uSunDir:{value:new L.Vector3(1,0,0)},uPlanetCenter:{value:new L.Vector3},uPlanetRadius:{value:o.radius},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new L.Vector3(...o.atmosphere.cloudTint)},uRayleighColor:{value:new L.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new L.Vector3(...o.atmosphere.mieColor)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uOpacityMult:{value:1},uCamAltitudeKm:{value:200},uCloudAltitudeKm:{value:o.atmosphere.cloudAltitude},uCloudBaseAlt:{value:e.baseAlt},uCloudTopAlt:{value:e.topAlt},uAtmoHeight:{value:o.atmosphere.height},uInvBodyMat:{value:new L.Matrix3}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormalWorld;
      varying vec3 vLocalDir;
      varying vec3 vWorldPos;
      void main() {
        vLocalDir = normalize(position);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uTime;
      uniform float uCoverage;
      uniform vec3 uCloudTint;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uSeed;
      uniform float uOpacityMult;
      uniform float uCamAltitudeKm;
      uniform float uCloudAltitudeKm;
      uniform float uCloudBaseAlt;
      uniform float uCloudTopAlt;
      uniform float uAtmoHeight;
      uniform mat3 uInvBodyMat;

      varying vec3 vNormalWorld;
      varying vec3 vLocalDir;
      varying vec3 vWorldPos;

      ${Mt}

      vec2 raySphereCloud(vec3 ro, vec3 rd, vec3 center, float radius) {
        vec3 oc = ro - center;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - radius * radius;
        float h = b * b - c;
        if (h < 0.0) return vec2(1e9, -1e9);
        h = sqrt(h);
        return vec2(-b - h, -b + h);
      }

      // Dual-lobe Henyey-Greenstein phase function (bright forward silver lining + soft backscatter)
      float cloudPhase(float cosTheta) {
        float g1 = 0.72;
        float g2 = -0.22;
        float p1 = (1.0 - g1 * g1) / pow(max(0.05, 1.0 + g1 * g1 - 2.0 * g1 * cosTheta), 1.5);
        float p2 = (1.0 - g2 * g2) / pow(max(0.05, 1.0 + g2 * g2 - 2.0 * g2 * cosTheta), 1.5);
        return mix(p2, p1, 0.72) * 0.26;
      }

      // Large-scale region & cluster masks: slowly varying, so evaluated once per pixel rather than per march step
      vec2 cloudRegionCluster(vec3 rel, float cov) {
        float r = length(rel);
        vec3 dir = normalize(uInvBodyMat * (rel / max(0.001, r)));
        vec3 pKm = dir * uPlanetRadius + vec3(uTime * 0.014, uSeed * 4.7, -uTime * 0.009);
        float region = smoothstep(0.32, 0.68, fbm3(pKm * 0.028 + vec3(uSeed * 1.3, -uSeed * 0.8, uSeed * 2.2)) * 0.5 + 0.5);
        float clusterRaw = fbm3(pKm * 0.034 + vec3(uSeed * 1.9, -uSeed * 0.7, uSeed * 1.3)) * 0.5 + 0.5;
        float clusterLo = mix(0.58, 0.42, clamp(cov, 0.0, 1.0));
        return vec2(region, smoothstep(clusterLo, clusterLo + 0.16, clusterRaw));
      }

      // Sun colour & sky ambient evaluated at a point's own local up, so each cloud is lit by the side of the planet it sits over
      void cloudSunLight(vec3 up, vec3 sunD, vec3 rayleigh, vec3 mie, out vec3 sunC, out vec3 amb, out float dayM, out float sunsetB) {
        float sunElev = dot(up, sunD);
        dayM = smoothstep(-0.14, 0.22, sunElev);
        sunsetB = exp(-pow((sunElev - 0.02) * 5.8, 2.0));
        sunC = mix(vec3(1.0, 0.54, 0.24), vec3(1.0, 0.97, 0.91), smoothstep(-0.02, 0.30, sunElev)) * 2.65 * dayM;
        // Sky light carries well past the terminator (twilight), with a small floor so cloud undersides match the atmosphere
        float skyM = 0.18 + 0.82 * smoothstep(-0.55, 0.25, sunElev);
        amb = mix(rayleigh * 0.30 + vec3(0.08, 0.14, 0.24), mie * 0.45, sunsetB * 0.5) * skyM;
      }

      // Fast macro volumetric cumulus shape modulated by planetary & regional weather systems
      float sampleCumulusMacro(vec3 worldPos, float cloudBaseR, float cloudTopR, float macroWeather, float cov, vec2 rc, out vec3 pKm, out float hNorm) {
        vec3 rel = worldPos - uPlanetCenter;
        float r = length(rel);
        hNorm = clamp((r - cloudBaseR) / max(0.5, cloudTopR - cloudBaseR), 0.0, 1.0);
        pKm = vec3(0.0);
        if (hNorm <= 0.001 || hNorm >= 0.999) return 0.0;

        vec3 dir = normalize(uInvBodyMat * (rel / max(0.001, r)));
        pKm = dir * uPlanetRadius + vec3(uTime * 0.014, uSeed * 4.7, -uTime * 0.009);

        // Clustering (region & cluster masks precomputed per pixel): patches of cloud separated by clear sky
        float region = rc.x;
        float cluster = rc.y;
        float fairWeather = max(0.0, region - 0.56) * 1.95 * smoothstep(0.12, 0.48, cov) * cluster;
        float localCov = clamp(macroWeather * (0.08 + 0.92 * cluster) * (0.72 + 0.28 * region) + fairWeather, 0.0, 1.0);
        if (localCov <= 0.02) return 0.0;

        // Flat condensation cloud base + rounded towering cauliflower dome top scaled by local weather intensity
        float topCutoff = clamp(0.48 + localCov * 0.52, 0.48, 1.0);
        float heightProfile = smoothstep(0.0, 0.12, hNorm) * smoothstep(topCutoff, 0.18, hNorm);
        if (heightProfile <= 0.001) return 0.0;

        float wRaw = fbm3(pKm * 0.14 + vec3(uSeed * 2.1, 0.0, -uSeed * 1.4)) * 0.5 + 0.5;
        float weather = smoothstep(0.26, 0.60, wRaw) * smoothstep(0.03, 0.68, localCov);
        float wMain = worleyBillow(vec3(pKm.x * 0.36, pKm.y * 0.36 + hNorm * 1.25, pKm.z * 0.36));

        float baseShape = weather * (0.36 + 0.64 * wMain) * heightProfile;
        float thresh = mix(0.30, 0.11, localCov);
        return smoothstep(thresh, thresh + 0.22, baseShape) * (0.48 + 0.52 * localCov);
      }

      // Full-detail volumetric cumulus density with crisp cauliflower edge carving
      float sampleVolumetricCumulus(vec3 worldPos, float cloudBaseR, float cloudTopR, float macroWeather, float cov, vec2 rc) {
        vec3 pKm;
        float hNorm;
        float cloud = sampleCumulusMacro(worldPos, cloudBaseR, cloudTopR, macroWeather, cov, rc, pKm, hNorm);
        if (cloud <= 0.002) return 0.0;

        float wFine = vnoise(pKm * 1.15 + vec3(4.1, hNorm * 2.6, 1.7)) * 0.5 + 0.5;
        float erosion = (1.0 - wFine) * 0.26 * (1.0 - cloud * 0.55);
        return clamp((cloud - erosion) * 1.75, 0.0, 1.0);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 d = normalize(vLocalDir);
        vec3 N = normalize(vNormalWorld);
        vec3 sunDir = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 camRel = cameraPosition - uPlanetCenter;
        float camRadialAlt = max(0.0, length(camRel) - uPlanetRadius);

        // Volumetric clouds only, at every altitude (the orbital texture deck is disabled)
        vec4 volCol = vec4(0.0);
        {
          vec3 ro = cameraPosition;
          vec3 rd = normalize(vWorldPos - cameraPosition);
          vec3 camUp = normalize(camRel);
          float elevAngle = dot(rd, camUp);

          float cloudBaseR = uPlanetRadius + uCloudBaseAlt;
          float cloudTopR = uPlanetRadius + uCloudTopAlt;
          float maxMarch = max(24.0, (uCloudTopAlt - uCloudBaseAlt) * 4.5);
          vec2 hitBase = raySphereCloud(ro, rd, uPlanetCenter, cloudBaseR);
          vec2 hitTop = raySphereCloud(ro, rd, uPlanetCenter, cloudTopR);

          float tStart = 0.0;
          float tEnd = 0.0;
          bool validRay = true;
          if (camRadialAlt < uCloudBaseAlt) {
            if (elevAngle < 0.008) validRay = false;
            tStart = max(0.0, hitBase.y);
            tEnd = min(hitTop.y, tStart + maxMarch);
          } else if (camRadialAlt <= uCloudTopAlt) {
            tStart = 0.0;
            tEnd = min(hitTop.y, maxMarch);
            if (hitBase.x <= hitBase.y && hitBase.x > 0.0) tEnd = min(tEnd, hitBase.x);
          } else {
            if (hitTop.x < 0.0 || hitTop.x > hitTop.y) validRay = false;
            tStart = max(0.0, hitTop.x);
            tEnd = (hitBase.x <= hitBase.y && hitBase.x > tStart) ? min(hitBase.x, tStart + maxMarch) : min(hitTop.y, tStart + maxMarch);
          }

          if (validRay && tEnd > tStart + 0.05) {
            const int MARCH_STEPS = 28;
            float marchLen = tEnd - tStart;
            float stepLen = marchLen / float(MARCH_STEPS);
            vec3 weatherDir = normalize((ro + rd * (0.5 * (tStart + tEnd))) - uPlanetCenter);
            float macroWeather = sampleCloudDensity(weatherDir, uTime, uSeed, uCoverage);
            vec2 rc = cloudRegionCluster(weatherDir, uCoverage);

            // Full-cell sub-step jitter eliminates horizontal contour slicing across thick cumulus towers
            float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            float jitter = 0.08 + 0.84 * ign;

            float transmittance = 1.0;
            vec3 lightEnergy = vec3(0.0);
            float cosTheta = dot(rd, sunDir);
            float phase = cloudPhase(cosTheta);

            // Horizon/mist tint uses the sun state at the middle of the view ray
            vec3 upMid = normalize(ro + rd * (0.5 * (tStart + tEnd)) - uPlanetCenter);
            vec3 midSunCol;
            vec3 midAmb;
            float midDayMask;
            float midSunsetBand;
            cloudSunLight(upMid, sunDir, uRayleighColor, uMieColor, midSunCol, midAmb, midDayMask, midSunsetBand);

            float avgDist = 0.0;
            float weightSum = 0.0;

            for (int i = 0; i < MARCH_STEPS; i++) {
              float t = tStart + (float(i) + jitter) * stepLen;
              vec3 pos = ro + rd * t;
              float dens = sampleVolumetricCumulus(pos, cloudBaseR, cloudTopR, macroWeather, uCoverage, rc);
              if (dens > 0.008) {
                vec3 sunColS;
                vec3 ambS;
                float dayS;
                float sunsetS;
                cloudSunLight(normalize(pos - uPlanetCenter), sunDir, uRayleighColor, uMieColor, sunColS, ambS, dayS, sunsetS);
                vec3 dummyP;
                float dummyH;
                float sunOD = 0.0;
                sunOD += sampleCumulusMacro(pos + sunDir * 0.65, cloudBaseR, cloudTopR, macroWeather, uCoverage, rc, dummyP, dummyH) * 0.72;
                sunOD += sampleCumulusMacro(pos + sunDir * 1.80, cloudBaseR, cloudTopR, macroWeather, uCoverage, rc, dummyP, dummyH) * 1.25;

                float hFrac = clamp((length(pos - uPlanetCenter) - cloudBaseR) / (cloudTopR - cloudBaseR), 0.0, 1.0);
                float beer = max(exp(-sunOD * 2.35), 0.16 * exp(-sunOD * 0.42));
                float topSunBoost = 0.32 + 0.85 * smoothstep(0.08, 0.72, hFrac);
                float powder = 1.0 - 0.52 * exp(-dens * 4.5);

                vec3 directScatter = sunColS * beer * topSunBoost * powder * (0.68 + phase * 1.45);
                vec3 ambScatter = ambS * (0.58 + 0.55 * hFrac);
                vec3 sampleCol = uCloudTint * (directScatter + ambScatter);

                float stepAlpha = 1.0 - exp(-dens * min(stepLen, 1.15) * 1.08);
                lightEnergy += transmittance * sampleCol * stepAlpha;
                transmittance *= (1.0 - stepAlpha);
                avgDist += t * stepAlpha;
                weightSum += stepAlpha;
                if (transmittance < 0.03) break;
              }
            }

            float vAlpha = 1.0 - transmittance;
            if (vAlpha > 0.005) {
              vec3 vCol = lightEnergy / max(0.001, vAlpha);
              float distKm = weightSum > 0.001 ? (avgDist / weightSum) : tStart;
              float horizonMist = 1.0 - exp(-distKm * 0.009);
              vec3 horizonSky = mix(uRayleighColor * vec3(0.56, 0.78, 1.05) + vec3(0.14, 0.22, 0.32), uMieColor * 1.10, midSunsetBand * 0.65) * midDayMask;
              vCol = mix(vCol, horizonSky, clamp(horizonMist * 0.52, 0.0, 0.70));

              float horizEdgeFade = camRadialAlt < uCloudBaseAlt ? smoothstep(0.008, 0.10, elevAngle) : 1.0;
              vAlpha *= horizEdgeFade * uOpacityMult * 0.96;
              vCol = acesFilmic(vCol * 1.05);
              vCol = pow(vCol, vec3(1.0 / 2.2));
              volCol = vec4(vCol, clamp(vAlpha, 0.0, 0.96));
            }
          }
        }

        float totalAlpha = clamp(volCol.a, 0.0, 0.96);
        if (totalAlpha < 0.008) discard;
        vec3 finalRgb = volCol.rgb;
        gl_FragColor = vec4(finalRgb, totalAlpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,toneMapped:!1})}function Lo(o){return new L.ShaderMaterial({uniforms:{uSunDir:{value:new L.Vector3(1,0,0)},uPlanetCenter:{value:new L.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new L.Color(o.rings.colorInner)},uColorOuter:{value:new L.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorldPos;
      varying float vRadialDist;
      void main() {
        vRadialDist = length(position.xy);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uInnerRadius;
      uniform float uOuterRadius;
      uniform vec3 uColorInner;
      uniform vec3 uColorOuter;
      uniform float uOpacity;

      varying vec3 vWorldPos;
      varying float vRadialDist;

      ${Mt}

      void main() {
        #include <logdepthbuf_fragment>

        float t = clamp((vRadialDist - uInnerRadius) / max(1.0, uOuterRadius - uInnerRadius), 0.0, 1.0);
        float bands =
          0.52 +
          0.22 * sin(t * 95.0) +
          0.16 * sin(t * 260.0 + 1.2) +
          0.10 * cos(t * 540.0);
        float cassini = 1.0 - 0.90 * (smoothstep(0.57, 0.59, t) * (1.0 - smoothstep(0.64, 0.66, t)));
        float encke = 1.0 - 0.72 * (smoothstep(0.83, 0.84, t) * (1.0 - smoothstep(0.855, 0.865, t)));
        float edgeFade = smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.93, 1.0, t));

        vec3 rel = vWorldPos - uPlanetCenter;
        vec3 sunDir = normalize(uSunDir);
        float proj = dot(rel, sunDir);
        float shadow = 1.0;
        if (proj < 0.0) {
          float perpDist = length(rel - sunDir * proj);
          shadow = smoothstep(uPlanetRadius * 0.985, uPlanetRadius * 1.025, perpDist);
        }

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float forwardScatter = pow(max(0.0, dot(viewDir, sunDir)), 4.0) * 0.55;

        vec3 baseCol = mix(uColorInner, uColorOuter, t) * (0.72 + 0.36 * bands);
        vec3 col = baseCol * (0.04 + 0.96 * shadow + forwardScatter * shadow);
        col = acesFilmic(col * 1.05);
        col = pow(col, vec3(1.0 / 2.2));
        float alpha = clamp(bands * cassini * encke * edgeFade * uOpacity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,toneMapped:!1})}function na(o){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new L.Color(o.colorHex)},uCoronaColor:{value:new L.Color(o.coronaColorHex)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vLocalDir;
      varying vec3 vViewDir;
      void main() {
        vLocalDir = normalize(position);
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uCoronaColor;
      varying vec3 vNormal;
      varying vec3 vLocalDir;
      varying vec3 vViewDir;

      ${Mt}

      void main() {
        #include <logdepthbuf_fragment>
        vec3 p = vLocalDir * 8.5 + vec3(uTime * 0.06, -uTime * 0.04, uTime * 0.05);
        float gran = fbm3(p) * 0.5 + 0.5;
        float limb = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
        float limbDark = pow(limb, 0.50);
        vec3 coreHDR = mix(uCoreColor, vec3(1.0), 0.55) * 9.0;
        vec3 limbHDR = mix(uCoronaColor * 1.75, uCoreColor * 3.2, 0.35);
        vec3 col = mix(limbHDR, coreHDR, limbDark * (0.82 + 0.22 * gran));
        col = acesFilmic(col);
        col = pow(col, vec3(1.0 / 2.2));
        gl_FragColor = vec4(col, 1.0);
      }
    `,toneMapped:!1})}function la(o){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new L.Color(o.colorHex)},uCoronaColor:{value:new L.Color(o.coronaColorHex)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uCoronaColor;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);
        float rays =
          0.52 +
          0.22 * sin(angle * 7.0 + uTime * 0.14) +
          0.16 * sin(angle * 15.0 - uTime * 0.21) +
          0.12 * cos(angle * 23.0 + uTime * 0.09);

        float anamorphic = exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 3.0) * 0.34;

        float coreGlow = exp(-r * 6.5) * 1.5;
        // Halo kept soft and low: the bloom pass supplies the wide glow around the bright core
        float midHalo = exp(-r * 3.6) * (0.30 + 0.20 * rays);
        float outerScatter = pow(max(0.0, 1.0 - r), 3.6) * (0.12 + 0.10 * rays);

        vec3 col = uCoreColor * (coreGlow + anamorphic) + uCoronaColor * (midHalo + outerScatter);
        float alpha = clamp(coreGlow + midHalo * 0.62 + outerScatter * 0.45 + anamorphic, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:L.AdditiveBlending,toneMapped:!1})}function Vo(o,e){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uThrottle:{value:0},uPressure:{value:0},uCoreColor:{value:new L.Color(o)},uOuterColor:{value:new L.Color(e)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      uniform float uPressure;
      uniform float uThrottle;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float vacExpand = mix(1.45, 0.72, clamp(uPressure, 0.0, 1.0));
        float axial = 1.0 - uv.y;
        pos.x *= mix(1.0, vacExpand, axial);
        pos.z *= mix(1.0, vacExpand, axial);
        pos.y *= (0.25 + 1.15 * uThrottle);
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uThrottle;
      uniform float uPressure;
      uniform vec3 uCoreColor;
      uniform vec3 uOuterColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        if (uThrottle < 0.01) discard;
        float axial = 1.0 - vUv.y;
        float fresnel = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);

        float diamondWave = pow(max(0.0, sin(axial * 24.0 - uTime * 36.0)), 4.0);
        float diamonds = diamondWave * (0.35 + 0.85 * clamp(uPressure, 0.0, 1.0)) * (1.0 - axial);

        float flicker = 0.92 + 0.08 * sin(uTime * 68.0 + axial * 12.0);
        float fadeTail = smoothstep(1.0, 0.05, axial) * smoothstep(0.0, 0.08, axial);

        vec3 col = mix(uOuterColor, uCoreColor * 1.8, clamp((1.0 - axial * 0.8) * fresnel + diamonds, 0.0, 1.0));
        float alpha = fadeTail * fresnel * uThrottle * flicker * (0.85 + diamonds * 0.5);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function No(){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        if (uIntensity < 0.02) discard;
        float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.9);
        float noseGlow = smoothstep(0.35, 1.0, vUv.y);
        float aftFade = smoothstep(0.0, 0.52, vUv.y);
        float streak = 0.65 + 0.35 * sin(vUv.x * 28.0 + uTime * 22.0) * sin(vUv.y * 14.0 - uTime * 34.0);
        vec3 hot = mix(vec3(1.0, 0.30, 0.05), vec3(1.0, 0.90, 0.56), clamp(rim * streak + noseGlow * 0.35, 0.0, 1.0));
        float alpha = clamp((0.18 + rim * 0.78 + noseGlow * 0.22) * aftFade * uIntensity * streak, 0.0, 0.85);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(hot * 1.45, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function zo(){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      ${Mt}

      float samplePlasmaStream(float angle, float zFlow, float seedShift) {
        vec3 p = vec3(cos(angle) * 1.45, sin(angle) * 1.45, zFlow * 0.85 + seedShift);
        float n = fbm3(p) * 0.5 + 0.5;
        // Sleek silky longitudinal plasma ribbons (smooth laminar relativistic flow, zero noisy squiggles!)
        float ribbons = pow(0.5 + 0.5 * sin(angle * 10.0 + n * 2.4 - zFlow * 0.7), 3.6);
        float fineStreaks = pow(0.5 + 0.5 * sin(angle * 22.0 - zFlow * 1.4 + n * 3.1), 3.5);
        return ribbons * 0.52 + fineStreaks * 0.6;
      }

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.65, 0.0, 1.35);
        if (power < 0.01) discard;

        // Cylindrical coords: vUv.y = 0 (far forward nose) -> 1 (aft behind camera)
        float angle = vUv.x * 6.2831853 + vUv.y * 0.95 - uTime * 0.28;
        float flow = vUv.y * 6.2 - uTime * (6.8 + uIntensity * 5.8 + uBurst * 4.5);

        // Relativistic RGB chromatic prism dispersion along laminar flow lines
        float eR = samplePlasmaStream(angle + 0.045, flow + 0.14, 1.1);
        float eG = samplePlasmaStream(angle, flow, 0.0);
        float eB = samplePlasmaStream(angle - 0.045, flow - 0.14, -1.1);

        // Subtle travelling spacetime compression ripples
        float shockRing = pow(0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 19.0), 4.0) * 0.22;

        // Smooth edge taper so forward aperture & aft behind camera blend invisibly
        float edgeFade = smoothstep(0.0, 0.26, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float grazing = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);

        vec3 colR = vec3(0.56, 0.14, 0.98) * eR * 0.76;
        vec3 colG = vec3(0.04, 0.78, 1.0) * eG * 0.98;
        vec3 colB = vec3(0.18, 0.44, 1.0) * eB * 1.12;
        vec3 coreWhite = vec3(0.86, 0.97, 1.0) * (pow(eG, 3.0) * 0.52 + shockRing * (0.55 + uBurst * 0.85));

        vec3 col = (colR + colG + colB + coreWhite) * (0.86 + uBurst * 0.55);
        col = acesFilmic(col);

        float energy = max(eG, max(eR, eB)) + shockRing;
        float alpha = clamp((0.06 + energy * 0.44) * (0.28 + 0.72 * grazing) * edgeFade * min(1.0, power), 0.0, 0.76);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function Go(){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;

      ${Mt}

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.45, 0.0, 1.25);
        if (power < 0.01) discard;

        float angle = vUv.x * 6.2831853 - vUv.y * 0.85 + uTime * 0.14;
        float zFlow = vUv.y * 4.4 - uTime * (3.8 + uIntensity * 4.2);

        vec3 p1 = vec3(cos(angle) * 1.45, sin(angle) * 1.45, zFlow);
        float warp = fbm3(p1);
        vec3 p2 = vec3(cos(angle + warp * 0.85) * 2.1, sin(angle + warp * 0.85) * 2.1, zFlow * 1.35 - uTime * 1.4);
        float clouds = fbm3(p2) * 0.5 + 0.5;

        float streaks = pow(0.5 + 0.5 * sin(angle * 7.0 + warp * 3.2), 2.4);
        float fineCaustics = pow(clouds, 2.3) * (0.42 + 0.78 * streaks);

        // Rich cinematic hyperspace palette: midnight cobalt -> royal violet -> sapphire cyan -> subtle gold
        vec3 deepIndigo = vec3(0.03, 0.07, 0.30);
        vec3 cosmicViolet = vec3(0.36, 0.10, 0.78);
        vec3 hyperCyan = vec3(0.04, 0.64, 0.96);
        vec3 warmGold = vec3(0.95, 0.66, 0.28);

        vec3 col = mix(deepIndigo, cosmicViolet, smoothstep(0.20, 0.68, clouds));
        col = mix(col, hyperCyan, smoothstep(0.45, 0.86, fineCaustics));
        col += warmGold * pow(max(0.0, fineCaustics - 0.66), 2.4) * 1.1;

        float edgeFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.66, vUv.y);
        float alpha = clamp((0.09 + fineCaustics * 0.48) * edgeFade * min(1.0, power) * 0.72, 0.0, 0.68);
        if (alpha < 0.004) discard;

        col = acesFilmic(col * (1.15 + uBurst * 0.45));
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.BackSide,blending:L.AdditiveBlending,toneMapped:!1})}function _o(){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.8, 0.0, 1.5);
        if (power < 0.01) discard;

        // vUv.y = 0 at nose stagnation tip -> 1 at trailing aft skirt
        float axial = vUv.y;
        float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndv, 1.85);

        // Crisp electric Cherenkov leading bow-shock rim + slipstream pulses racing aft over the wings!
        float noseHotspot = exp(-axial * 4.4) * 1.55;
        float wave = 0.68 + 0.32 * sin(axial * 28.0 - uTime * 24.0 + sin(vUv.x * 12.566) * 1.4);
        float slipstream = pow(0.5 + 0.5 * sin(vUv.x * 25.132 + axial * 8.0 - uTime * 9.0), 5.0) * 0.42;
        float aftFade = smoothstep(1.0, 0.22, axial);

        vec3 colCyan = vec3(0.08, 0.86, 1.0);
        vec3 colViolet = vec3(0.38, 0.28, 1.0);
        vec3 colWhite = vec3(0.92, 0.99, 1.0);

        vec3 col = mix(colViolet, colCyan, clamp(fresnel * 0.85 + (1.0 - axial) * 0.5, 0.0, 1.0));
        col = mix(col, colWhite, clamp(noseHotspot * 0.65 + pow(fresnel, 2.2) * 0.6 + uBurst * 0.3, 0.0, 1.0));

        float alpha = clamp((fresnel * 0.84 + noseHotspot * 0.42 + slipstream) * wave * aftFade * min(1.0, power) * 0.88, 0.0, 0.88);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col * (1.35 + uBurst * 0.55), alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function Eo(){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.8, 0.0, 1.5);
        if (power < 0.01) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);

        // Delicate radial starlight rays fanning from the blueshift vanishing point
        float rays1 = 0.55 + 0.45 * sin(angle * 12.0 + r * 5.0 - uTime * 3.4);
        float rays2 = 0.55 + 0.45 * cos(angle * 21.0 - r * 8.0 + uTime * 5.2);
        float rays = rays1 * 0.55 + rays2 * 0.45;

        // Sharp pinpoint optical core + wide atmospheric sapphire bloom + sleek anamorphic sci-fi flare
        float pinpoint = exp(-r * 15.0) * (1.25 + uBurst * 1.1);
        float softBloom = exp(-r * 4.2) * (0.48 + uBurst * 0.35);
        float einsteinRing = exp(-pow((r - 0.32 - 0.02 * sin(uTime * 4.5)) * 22.0, 2.0)) * 0.58;
        float outerRing = exp(-pow((r - 0.52) * 14.0, 2.0)) * 0.24 * rays;
        float anamorphicFlare = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 2.2) * (0.58 + uBurst * 0.9);
        float outerGlow = pow(max(0.0, 1.0 - r), 3.2) * (0.22 + 0.38 * rays);

        vec3 col =
          vec3(0.95, 0.99, 1.0) * (pinpoint + anamorphicFlare * 0.9) +
          vec3(0.08, 0.78, 1.0) * (softBloom + einsteinRing + anamorphicFlare * 0.65 + outerGlow * 0.85) +
          vec3(0.48, 0.18, 0.98) * (outerRing + outerGlow * 0.45);

        float alpha = clamp((pinpoint + softBloom * 0.82 + einsteinRing * 0.8 + outerRing + anamorphicFlare * 0.85 + outerGlow * 0.55) * min(1.0, power), 0.0, 0.92);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:L.AdditiveBlending,toneMapped:!1})}function Ho(){return new L.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uProgress;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.005) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);
        float ringCenter = mix(0.12, 0.88, uProgress);
        float ripple = 0.82 + 0.18 * sin(angle * 16.0 + uProgress * 10.0);

        // Crisp chromatic RGB prism split across the expanding relativistic shockwave crest!
        float ringR = exp(-pow((r - (ringCenter + 0.028)) * 20.0, 2.0));
        float ringG = exp(-pow((r - ringCenter) * 22.0, 2.0));
        float ringB = exp(-pow((r - (ringCenter - 0.028)) * 20.0, 2.0));

        vec3 col = vec3(
          ringR * 1.05 + ringG * 0.32,
          ringG * 1.18 + ringB * 0.45,
          ringB * 1.45 + ringR * 0.55
        ) * ripple;

        float alpha = clamp(max(ringG, max(ringR, ringB)) * uOpacity, 0.0, 0.88);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function Oo(){return new L.ShaderMaterial({uniforms:{uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vColor;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.55, 0.90, 1.0);
        #endif
        vec4 mvPosition = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uOpacity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vColor;

      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.01) discard;

        // vUv.x = across spear width (0.5 center core), vUv.y = 0 leading bright head -> 1 fading tail
        float radial = 1.0 - abs(vUv.x * 2.0 - 1.0);
        float coreBeam = pow(max(0.0, radial), 1.6);
        float headGlow = exp(-vUv.y * 7.5);
        float tailFade = smoothstep(0.0, 0.05, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.65);

        vec3 hotWhite = vec3(0.96, 0.99, 1.0);
        vec3 col = mix(vColor, hotWhite, clamp(headGlow * 0.72 + coreBeam * 0.28, 0.0, 1.0));
        float alpha = clamp(coreBeam * (tailFade + headGlow * 0.65) * uOpacity, 0.0, 0.94);
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col * (1.28 + uBurst * 0.65), alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function $o(o){let e=o.radius*1.48,t=o.radius*5.8;return new L.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new L.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new L.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldTangent;
      void main() {
        vLocalPos = position;
        vec2 rl = normalize(position.xy + vec2(1e-5, 0.0));
        vec3 tangentLocal = vec3(-rl.y, rl.x, 0.0);
        vWorldTangent = normalize(mat3(modelMatrix) * tangentLocal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uInnerRadius;
      uniform float uOuterRadius;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;

      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldTangent;

      ${Mt}

      void main() {
        #include <logdepthbuf_fragment>

        float r = length(vLocalPos.xy);
        float t = clamp((r - uInnerRadius) / max(1.0, uOuterRadius - uInnerRadius), 0.0, 1.0);
        if (t <= 0.001 || t >= 0.999) discard;

        float angle = atan(vLocalPos.y, vLocalPos.x);
        // Differential Keplerian orbital shear: inner plasma orbits much faster than outer disk!
        float omega = mix(1.45, 0.28, pow(t, 0.65));
        float spiralAngle = angle - uTime * omega + log(max(0.05, t + 0.08)) * 5.4;

        vec3 sampleCoord = vec3(cos(spiralAngle) * (2.6 + t * 4.5), sin(spiralAngle) * (2.6 + t * 4.5), t * 9.0 - uTime * 0.22);
        float turb = fbm3(sampleCoord) * 0.5 + 0.5;
        float filaments = 0.55 + 0.45 * sin(t * 48.0 - spiralAngle * 2.0 + turb * 5.2);
        float fineStreams = 0.62 + 0.38 * cos(t * 115.0 + turb * 7.4);

        // Relativistic Doppler beaming based on plasma orbital velocity projected toward camera
        vec3 worldTangent = normalize(vWorldTangent);
        vec3 toCam = normalize(cameraPosition - vWorldPos);
        float doppler = dot(worldTangent, toCam);
        float beaming = pow(clamp(1.0 + doppler * 0.55, 0.42, 1.88), 1.65);

        // Blackbody temperature ramp from incandescent blue-white ISCO rim to deep fiery orange outer disk
        float temp = pow(1.0 - t, 1.38);
        vec3 hotBlueWhite = vec3(0.88, 0.95, 1.0);
        vec3 baseCol = mix(uOuterColor, uInnerColor, clamp(temp * 1.18, 0.0, 1.0));
        baseCol = mix(baseCol, hotBlueWhite, smoothstep(0.15, 0.85, doppler) * temp * 0.55);
        baseCol *= mix(vec3(1.0, 0.62, 0.35), vec3(1.05, 1.08, 1.15), clamp(doppler * 0.5 + 0.5, 0.0, 1.0));

        float innerEdge = smoothstep(0.0, 0.06, t);
        float outerFade = pow(1.0 - smoothstep(0.32, 1.0, t), 1.5);
        float iscoPeak = exp(-t * 14.0) * 1.85;

        float intensity = (0.50 + 0.98 * filaments * fineStreams) * (0.40 + 1.55 * temp + iscoPeak) * beaming;
        vec3 col = baseCol * intensity * 1.55;
        float alpha = clamp(innerEdge * outerFade * (0.48 + 0.52 * filaments) * clamp(beaming * 0.84, 0.48, 1.0), 0.0, 0.96);
        if (alpha < 0.01) discard;

        col = acesFilmic(col * 0.94);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function Uo(o){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new L.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new L.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      varying vec2 vUv;

      ${Mt}

      void main() {
        #include <logdepthbuf_fragment>
        // Billboard quad spans [-4.2R, +4.2R] -> event horizon sits at r = 1.0 / 4.2 = 0.238
        vec2 p = (vUv * 2.0 - 1.0) * 4.2;
        float r = length(p);
        if (r > 4.15) discard;

        float angle = atan(p.y, p.x);

        // 1. Razor-sharp incandescent Einstein Photon Ring hugging the Schwarzschild shadow (r ~ 1.05..1.18)
        float photonRing = exp(-pow((r - 1.06) * 16.5, 2.0)) * 2.45;
        float innerGlow = exp(-pow((r - 1.16) * 5.8, 2.0)) * 0.72;

        // 2. Gravitationally lensed far-side accretion arch bending over top & bottom poles (strongest above/below)
        float polarWeight = pow(abs(p.y) / max(0.001, r), 1.25);
        float archDist = abs(r - (1.46 + 0.14 * sin(angle * 3.0 + uTime * 0.45)));
        float lensedArch = exp(-pow(archDist * 2.25, 2.0)) * (0.38 + 0.92 * polarWeight);

        // Swirling shear striations inside the lensed halo
        float shear = 0.72 + 0.28 * sin(r * 18.0 - uTime * 1.4 + angle * 4.0);
        // Subtle left-right Doppler asymmetry on the lensed arch
        float dopplerAsym = clamp(1.0 - p.x * 0.22, 0.55, 1.48);

        // Outer subtle gravitational distortion aureole
        float outerHalo = exp(-max(0.0, r - 1.0) * 1.32) * 0.28;

        // Cut cleanly outside event horizon shadow core (r < 0.99)
        float outsideHorizon = smoothstep(0.96, 1.04, r);

        vec3 ringCol = mix(uOuterColor, uInnerColor, 0.80) * (photonRing + innerGlow);
        vec3 archCol = mix(uOuterColor * 1.15, uInnerColor, exp(-archDist * 1.8) * 0.68) * lensedArch * shear * dopplerAsym * 1.45;
        vec3 haloCol = uOuterColor * outerHalo * 0.88;

        vec3 col = (ringCol + archCol + haloCol) * outsideHorizon;
        float alpha = clamp((photonRing * 0.95 + innerGlow * 0.65 + lensedArch * 0.85 + outerHalo) * outsideHorizon, 0.0, 0.98);
        if (alpha < 0.008) discard;

        col = acesFilmic(col);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:L.AdditiveBlending,toneMapped:!1})}function Oa(o){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new L.Color(o)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y = 0 at polar launch base -> 1 at distant tip
        float axial = vUv.y;
        float coreBeam = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.5);
        float pulse = 0.72 + 0.28 * sin(axial * 24.0 - uTime * 7.5 + sin(vUv.x * 12.566) * 1.4);
        float fade = smoothstep(0.0, 0.08, axial) * pow(1.0 - axial, 1.65);

        vec3 col = mix(uColor, vec3(0.94, 0.98, 1.0), coreBeam * (1.0 - axial * 0.65));
        float alpha = clamp(coreBeam * fade * pulse * 0.72, 0.0, 0.85);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col * 1.55, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}function Ko(o){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new L.Color(o)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float glow = pow(ndv, 2.2) * (0.88 + 0.12 * sin(uTime * 2.4));
        vec3 col = mix(uColor, vec3(0.92, 0.99, 1.0), pow(ndv, 3.0) * 0.75);
        float alpha = clamp(glow * 0.56, 0.0, 0.72);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col * 1.35, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.FrontSide,blending:L.AdditiveBlending,toneMapped:!1})}function $a(o,e=.78){return new L.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new L.Color(o)},uOpacityScale:{value:e}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacityScale;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y = 0 near comet coma -> 1 far anti-solar tip
        float axial = vUv.y;
        float core = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);
        float ribbons = 0.68 + 0.32 * sin(vUv.x * 18.849 + axial * 8.0 - uTime * 2.6);
        float fade = smoothstep(0.0, 0.06, axial) * pow(1.0 - axial, 1.55);

        vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), (1.0 - axial) * 0.45 * core);
        float alpha = clamp(core * fade * ribbons * uOpacityScale, 0.0, 0.85);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col * 1.4, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:L.DoubleSide,blending:L.AdditiveBlending,toneMapped:!1})}var Oe=globalThis.THREE,Xt=new Oe.Object3D;function xs(){let e=new Float32Array([-.5,0,0,.5,0,0,.5,0,1,-.5,0,0,.5,0,1,-.5,0,1,0,-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1]),t=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),a=new Oe.BufferGeometry;return a.setAttribute("position",new Oe.BufferAttribute(e,3)),a.setAttribute("uv",new Oe.BufferAttribute(t,2)),a}function Cs(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,n=-.0135+s*.0255;o.push(new Oe.Vector2(i,n))}let t=new Oe.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var ca=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;spearCount=280;spearData;jumpBurst=0;constructor(){this.group=new Oe.Group,this.group.visible=!1;let e=new Oe.CylinderGeometry(.036,.125,.46,40,1,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=Go(),this.outerTunnelMesh=new Oe.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Oe.CylinderGeometry(.017,.056,.38,36,1,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=zo(),this.innerTunnelMesh=new Oe.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=Cs();this.bowShockMat=_o(),this.bowShockMesh=new Oe.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new Oe.PlaneGeometry(.145,.145);this.apertureMat=Eo(),this.apertureMesh=new Oe.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new Oe.PlaneGeometry(.088,.088);this.shockwaveMat=Ho(),this.shockwaveMesh=new Oe.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=xs();this.spearMat=Oo(),this.spearsMesh=new Oe.InstancedMesh(n,this.spearMat,this.spearCount),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.spearData=new Float32Array(this.spearCount*6);let r=[new Oe.Color("#7ceaff"),new Oe.Color("#00c8ff"),new Oe.Color("#4a7cff"),new Oe.Color("#9c4dff"),new Oe.Color("#ffcc6e"),new Oe.Color("#e6f8ff")];for(let l=0;l<this.spearCount;l++){let c=Math.random()*Math.PI*2,u=l<this.spearCount*.42,h=u?.0125+Math.pow(Math.random(),.85)*.022:.029+Math.pow(Math.random(),.75)*.072,d=-.3+Math.random()*.39,p=u?1.05+Math.random()*.85:.72+Math.random()*.78,y=u?34e-5+Math.random()*36e-5:46e-5+Math.random()*52e-5,x=.75+Math.random()*1.1;this.spearData[l*6]=Math.cos(c)*h,this.spearData[l*6+1]=Math.sin(c)*h,this.spearData[l*6+2]=d,this.spearData[l*6+3]=p,this.spearData[l*6+4]=y,this.spearData[l*6+5]=x;let M=Math.random(),w=M<.32?r[1]:M<.56?r[0]:M<.74?r[2]:M<.88?r[3]:M<.95?r[4]:r[5];this.spearsMesh.setColorAt(l,w)}this.spearsMesh.instanceColor&&(this.spearsMesh.instanceColor.needsUpdate=!0),this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!i||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=ia(t,this.jumpBurst);this.outerTunnelMat.uniforms.uTime.value=s,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=s,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.outerTunnelMesh.rotation.z=s*.14,this.innerTunnelMesh.rotation.z=-s*.28,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let d=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(d)}else this.shockwaveMesh.visible=!1;let u=.004+r.spearLengthScale*.078,h=.08+Math.pow(t,1.35)*1+this.jumpBurst*.7;this.spearMat.uniforms.uOpacity.value=Math.min(.6,Math.pow(t,.85)*.62+this.jumpBurst*.4),this.spearMat.uniforms.uBurst.value=this.jumpBurst,Xt.rotation.set(0,0,0);for(let d=0;d<this.spearCount;d++){let p=d*6,y=this.spearData[p],x=this.spearData[p+1],M=this.spearData[p+2]+h*this.spearData[p+3]*a;M>.1&&(M-=.4),this.spearData[p+2]=M;let w=this.spearData[p+4]*(.85+n*.45),k=u*this.spearData[p+5]*this.spearData[p+3];Xt.position.set(y,x,M),Xt.scale.set(w,w,k),Xt.updateMatrix(),this.spearsMesh.setMatrixAt(d,Xt.matrix)}this.spearsMesh.instanceMatrix.needsUpdate=!0}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var it=globalThis.THREE,Ua=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ts=`
  uniform sampler2D tSrc;
  uniform vec2 texel;
  uniform float threshold;
  uniform float knee;
  varying vec2 vUv;
  void main() {
    // 4-tap box downsample of the source frame
    vec3 c = texture2D(tSrc, vUv + texel * vec2(-0.5, -0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2( 0.5, -0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2(-0.5,  0.5)).rgb
           + texture2D(tSrc, vUv + texel * vec2( 0.5,  0.5)).rgb;
    c *= 0.25;
    // Soft-knee threshold on luminance
    float l = max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
    float soft = clamp(l - threshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-4);
    float w = max(soft, l - threshold) / l;
    gl_FragColor = vec4(c * max(w, 0.0), 1.0);
  }
`,Ps=`
  uniform sampler2D tSrc;
  uniform vec2 dir;
  varying vec2 vUv;
  void main() {
    // 9-tap separable gaussian
    vec3 s = texture2D(tSrc, vUv).rgb * 0.2270270270;
    s += (texture2D(tSrc, vUv + dir * 1.3846153846).rgb + texture2D(tSrc, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
    s += (texture2D(tSrc, vUv + dir * 3.2307692308).rgb + texture2D(tSrc, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
    gl_FragColor = vec4(s, 1.0);
  }
`,ks=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,da=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new it.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new it.Mesh(new it.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new it.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new it.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new it.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:Ua,fragmentShader:Ts}),this.blurMat=new it.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new it.Vector2}},vertexShader:Ua,fragmentShader:Ps}),this.compMat=new it.ShaderMaterial({...i,blending:it.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:Ua,fragmentShader:ks})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:it.LinearFilter,magFilter:it.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new it.FramebufferTexture(this.width,this.height),this.halfA=new it.WebGLRenderTarget(s,i,a),this.halfB=new it.WebGLRenderTarget(s,i,a),this.quarterA=new it.WebGLRenderTarget(n,r,a),this.quarterB=new it.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var te=globalThis.THREE,ha=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new te.Group,this.group.rotation.z=.16;let t=new te.SphereGeometry(e.radius,64,48),a=new te.MeshBasicMaterial({color:0,toneMapped:!1}),s=new te.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new te.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=$o(e),this.diskMesh=new te.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new te.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new te.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new te.PlaneGeometry(r,r);this.lensMat=Uo(e),this.lensBillboard=new te.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Oa("#66c8ff");let c=e.radius*10.5,u=new te.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);u.translate(0,e.radius*1.05+c*.5,0);let h=u.attributes.uv;for(let d=0;d<h.count;d++)h.setY(d,1-h.getY(d));this.jetNorth=new te.Mesh(u,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new te.Mesh(u.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},ua=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new te.Group,this.coreMat=na(e);let t=new te.Mesh(new te.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=la(e),this.coronaMesh=new te.Mesh(new te.PlaneGeometry(e.radius*10.5,e.radius*10.5),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new te.Group;let a=new te.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Oa("#4ae4ff");let s=e.radius*18,i=new te.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new te.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new te.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.quaternion.copy(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},ma=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new te.Vector3(0,1,0);antiSun=new te.Vector3;constructor(e,t){this.group=new te.Group,this.tailPivot=new te.Group,this.group.add(this.tailPivot),this.comaMat=Ko(t.ionColorHex);let a=new te.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new te.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new te.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let n=i.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=$a(t.ionColorHex,.92),this.ionMesh=new te.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new te.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);r.translate(0,s*.34,0);let l=r.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new te.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=s*.82,u=new te.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);u.translate(0,c*.5,0);let h=u.attributes.uv;for(let d=0;d<h.count;d++)h.setY(d,1-h.getY(d));this.dustMat=$a(t.dustColorHex,.76),this.dustMesh=new te.Mesh(u,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},pa=class{group;instanced;angularRate;constructor(e,t=!1){this.group=new te.Group;let a=je(e.seed),s=new te.IcosahedronGeometry(1,1),i=s.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),y=i.getY(d),x=i.getZ(d),M=.72+.44*Math.abs(Math.sin(p*4.3+y*3.1)*Math.cos(x*5.2));i.setXYZ(d,p*M,y*M*.78,x*M)}s.computeVertexNormals();let n=new te.MeshStandardMaterial({color:16777215,roughness:e.composition==="icy"?.46:e.composition==="metallic"?.52:.88,metalness:e.composition==="metallic"?.58:e.composition==="icy"?.08:.12,envMapIntensity:.45}),r=t?Math.min(200,e.count):e.count;this.instanced=new te.InstancedMesh(s,n,r),this.instanced.frustumCulled=!1;let l=new te.Object3D,c=new te.Color,u=e.outerRadiusKm-e.innerRadiusKm;for(let d=0;d<r;d++){let p=a()*Math.PI*2,y=e.innerRadiusKm+a()*u,x=(a()-.5)*e.thicknessKm;l.position.set(Math.cos(p)*y,x,Math.sin(p)*y),l.rotation.set(a()*Math.PI*2,a()*Math.PI*2,a()*Math.PI*2);let M=260+Math.pow(a(),2.6)*850;l.scale.set(M*(.75+a()*.55),M*(.55+a()*.45),M*(.75+a()*.55)),l.updateMatrix(),this.instanced.setMatrixAt(d,l.matrix);let w=.55+a()*.45;e.composition==="icy"?c.setRGB(.68*w,.82*w,.96*w):e.composition==="metallic"?c.setRGB(.64*w,.62*w,.58*w):c.setRGB(.56*w,.48*w,.42*w),this.instanced.setColorAt(d,c)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let h=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,h)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},fa=class{points;spriteTex;constructor(e,t){let a=t.filter(u=>u.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),n=new te.Color,r=15e5;for(let u=0;u<a.length;u++){let h=a[u],d=h.galacticPosLy[0]-e.galacticPosLy[0],p=h.galacticPosLy[1]-e.galacticPosLy[1],y=h.galacticPosLy[2]-e.galacticPosLy[2],x=Math.sqrt(d*d+p*p+y*y)||1;s[u*3]=d/x*r,s[u*3+1]=p/x*r,s[u*3+2]=y/x*r,n.set(h.isBlackHole?h.coronaColorHex:h.colorHex),i[u*3]=n.r,i[u*3+1]=n.g,i[u*3+2]=n.b}let l=new te.BufferGeometry;if(l.setAttribute("position",new te.BufferAttribute(s,3)),l.setAttribute("color",new te.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let u=document.createElement("canvas");u.width=64,u.height=64;let h=u.getContext("2d");if(h){let d=h.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),h.fillStyle=d,h.fillRect(0,0,64,64),this.spriteTex=new te.CanvasTexture(u),this.spriteTex.needsUpdate=!0}}let c=new te.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:te.AdditiveBlending});this.points=new te.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var F=globalThis.THREE;function he(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function As(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new F.Vector3(i,0,0),uAxis:new F.Vector3(0,0,-i),vAxis:new F.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new F.Vector3(0,i,0),uAxis:new F.Vector3(1,0,0),vAxis:new F.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new F.Vector3(0,0,s),uAxis:new F.Vector3(s,0,0),vAxis:new F.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function Rs(o,e=128,t=96){let a=new F.SphereGeometry(o.radius,e,t),s=a.attributes.position,i=new Float32Array(s.count);for(let l=0;l<s.count;l++){let c=s.getX(l),u=s.getY(l),h=s.getZ(l),d=Math.sqrt(c*c+u*u+h*h)||1,p=c/d,y=u/d,x=h/d,M=mt([p,y,x],o.terrain,5,0,0),w=o.radius+M.elevationKm;s.setXYZ(l,p*w,y*w,x*w),i[l]=M.rawNormalized}a.setAttribute("aRawElev",new F.BufferAttribute(i,1)),a.computeVertexNormals();let n=a.attributes.normal,r=e+1;for(let l=0;l<=t;l++){let c=l*r,u=c+e,h=n.getX(c)+n.getX(u),d=n.getY(c)+n.getY(u),p=n.getZ(c)+n.getZ(u),y=Math.sqrt(h*h+d*d+p*p)||1;n.setXYZ(c,h/y,d/y,p/y),n.setXYZ(u,h/y,d/y,p/y)}return n.needsUpdate=!0,a}function At(o,e,t,a,s,i,n,r){let l=a.getX(s),c=a.getY(s),u=a.getZ(s),h=a.getX(i)-l,d=a.getY(i)-c,p=a.getZ(i)-u,y=a.getX(n)-l,x=a.getY(n)-c,M=a.getZ(n)-u,w=e*M-t*x,k=t*y-o*M,T=o*x-e*y,m=h*w+d*k+p*T;if(Math.abs(m)<1e-12)return!1;let S=1/m,b=-l,f=-c,C=-u,g=(b*w+f*k+C*T)*S,v=f*p-C*d,H=C*h-b*p,G=b*d-f*h,D=(o*v+e*H+t*G)*S,R=1-g-D,K=(y*v+x*H+M*G)*S;if(K<=0)return!1;let $=Math.min(R,g,D);return $>r.minB&&(r.minB=$,r.t=K,r.i0=s,r.i1=i,r.i2=n,r.w0=R,r.w1=g,r.w2=D),$>=-1e-4}function jo(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,{i0:i,i1:n,i2:r,w0:l,w1:c,w2:u,t:h}=e;t.r=h,t.rawElev=a.getX(i)*l+a.getX(n)*c+a.getX(r)*u;let d=s.getX(i)*l+s.getX(n)*c+s.getX(r)*u,p=s.getY(i)*l+s.getY(n)*c+s.getY(r)*u,y=s.getZ(i)*l+s.getZ(n)*c+s.getZ(r)*u,x=Math.sqrt(d*d+p*p+y*y)||1;t.nx=d/x,t.ny=p/x,t.nz=y/x}function Bs(o,e,t,a,s,i,n){let r=o.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,s))),c=Math.atan2(i,-a);c<0&&(c+=Math.PI*2);let u=(Math.floor(c/(Math.PI*2)*e)%e+e)%e,h=Math.max(0,Math.min(t-1,Math.floor(l/Math.PI*t))),d=e+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},y=!1;if(h<=1||h>=t-2){let x=Math.max(0,h-1),M=Math.min(t-1,h+1);for(let w=x;w<=M&&!y;w++)for(let k=0;k<e;k++){let T=w*d+k,m=T+1,S=T+d,b=S+1;if(At(a,s,i,r,m,T,b,p)||At(a,s,i,r,T,S,b,p)){y=!0;break}}}else{let x=[0,-1,1];for(let M=0;M<3&&!y;M++){let w=h+x[M];if(!(w<0||w>=t))for(let k=0;k<3;k++){let T=(u+x[k]+e)%e,m=w*d+T,S=m+1,b=m+d,f=b+1;if(At(a,s,i,r,S,m,f,p)||At(a,s,i,r,m,b,f,p)){y=!0;break}}}}return isFinite(p.minB)?(jo(o,p,n),!0):!1}function Fs(o,e,t,a,s,i){let n=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,u=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,h=e.gridSize,d=Math.max(0,Math.min(h-1,Math.floor(c))),p=Math.max(0,Math.min(h-1,Math.floor(u))),y=o.attributes.position,x=h+1,M={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},w=!1,k=[0,-1,1];for(let T=0;T<3&&!w;T++){let m=p+k[T];if(!(m<0||m>=h))for(let S=0;S<3;S++){let b=d+k[S];if(b<0||b>=h)continue;let f=m*x+b,C=f+1,g=f+x,v=g+1;if((b+m&1)===0?At(t,a,s,y,f,C,g,M)||At(t,a,s,y,C,v,g,M):At(t,a,s,y,f,C,v,M)||At(t,a,s,y,f,v,g,M)){w=!0;break}}}return isFinite(M.minB)?(jo(o,M,i),!0):!1}function ga(o){let e=o.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let u=c.attributes.position,h=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let y=0;y<u.count;y++){let x=(r+y)*3,M=(r+y)*2;a[x]=u.getX(y),a[x+1]=u.getY(y),a[x+2]=u.getZ(y),s[x]=h.getX(y),s[x+1]=h.getY(y),s[x+2]=h.getZ(y),d?(i[M]=d.getX(y),i[M+1]=d.getY(y)):(i[M]=.5,i[M+1]=.5),p?(n[x]=p.getX(y),n[x+1]=p.getY(y),n[x+2]=p.getZ(y)):(n[x]=1,n[x+1]=1,n[x+2]=1)}r+=u.count,c.dispose()}let l=new F.BufferGeometry;return l.setAttribute("position",new F.BufferAttribute(a,3)),l.setAttribute("normal",new F.BufferAttribute(s,3)),l.setAttribute("uv",new F.BufferAttribute(i,2)),l.setAttribute("color",new F.BufferAttribute(n,3)),l}function Ka(o,e,t,a,s){let i=new F.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let u=n.getY(l)/Math.max(.001,e),h=-t*u*u,d=Math.abs(n.getX(l))*.14;n.setZ(l,h+d);let p=a+(s-a)*u;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return i.setAttribute("color",new F.BufferAttribute(r,3)),i}function qo(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new F.Vector3;for(let n=0;n<a.count;n++)i.set(a.getX(n),a.getY(n)-e,a.getZ(n)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0}function Is(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let i=new F.ConeGeometry(.3,1.05,6);i.translate(0,.52,0);let n=new F.ConeGeometry(.2,.68,5);n.rotateZ(.26),n.translate(.16,.32,.08);let r=new F.ConeGeometry(.16,.5,5);return r.rotateZ(-.22),r.rotateX(.18),r.translate(-.14,.24,-.06),ga([i,n,r])}let e=[];if(o==="emerald_jungle"){let i=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],n=0;for(let l of i){for(let c=0;c<l.count;c++){let u=n+c/l.count*Math.PI*2,h=Ka(l.w,l.len,l.droop,l.aoB,l.aoT);h.rotateX(l.tilt),h.rotateY(u),h.translate(0,l.y,0),e.push(h)}n+=.52}let r=ga(e);return qo(r,.66,.45),r}let t=[{y:.2,count:4,w:.62,len:.62,tilt:1.28,droop:.12,aoB:.56,aoT:.88},{y:.45,count:4,w:.5,len:.5,tilt:1.14,droop:.1,aoB:.7,aoT:.96},{y:.72,count:4,w:.34,len:.34,tilt:.86,droop:.06,aoB:.84,aoT:1.02}],a=.25;for(let i of t){for(let n=0;n<i.count;n++){let r=a+n/i.count*Math.PI*2,l=Ka(i.w,i.len,i.droop,i.aoB,i.aoT);l.rotateX(i.tilt),l.rotateY(r),l.translate(0,i.y,0),e.push(l)}a+=.62}for(let i=0;i<2;i++){let n=Ka(.58,.84,.02,.68,1.02);n.rotateY(i/2*Math.PI+.35),n.translate(0,.2,0),e.push(n)}let s=ga(e);return qo(s,.5,.48),s}function Ds(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new F.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,n=new Float32Array(s.count*3);for(let r=0;r<s.count;r++){let l=s.getY(r),c=Math.max(0,Math.min(1,l));s.setZ(r,c*c*.16),i.setXYZ(r,0,1,0);let u=.46+.58*c;n[r*3]=u,n[r*3+1]=u,n[r*3+2]=u*.94}a.setAttribute("color",new F.BufferAttribute(n,3)),a.rotateY(t),o.push(a)}return ga(o)}function qa(o){let e=new F.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new F.InstancedBufferAttribute(t,2)),e}function Wa(o,e,t,a,s,i){let n={uPropFade:{value:0},uShipLocalDir:{value:new F.Vector3(0,1,0)},uPlanetRadius:{value:e},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=r=>{r.uniforms.uPropFade=n.uPropFade,r.uniforms.uShipLocalDir=n.uShipLocalDir,r.uniforms.uPlanetRadius=n.uPlanetRadius,r.uniforms.uFadeInStartKm=n.uFadeInStartKm,r.uniforms.uFadeInEndKm=n.uFadeInEndKm,r.uniforms.uFadeOutStartKm=n.uFadeOutStartKm,r.uniforms.uFadeOutEndKm=n.uFadeOutEndKm,r.vertexShader=`
      attribute vec2 aBillboardScale;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInStartKm;
      uniform float uFadeInEndKm;
      uniform float uFadeOutStartKm;
      uniform float uFadeOutEndKm;
      varying float vPropFade;
      `+r.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec3 bbOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          bbOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #endif
        vec3 bbUpDir = length(bbOrigin) > 1e-4 ? normalize(bbOrigin) : vec3(0.0, 1.0, 0.0);
        vec3 bbWorldPos = (modelMatrix * vec4(bbOrigin, 1.0)).xyz;
        vec3 bbToCam = normalize(cameraPosition - bbWorldPos);
        objectNormal = normalize(bbUpDir * 0.82 + bbToCam * 0.18);
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float dSurfaceKm = length(bbUpDir - uShipLocalDir) * uPlanetRadius;
        float fadeIn = smoothstep(uFadeInStartKm, uFadeInEndKm, dSurfaceKm);
        float fadeOut = 1.0 - smoothstep(uFadeOutStartKm, uFadeOutEndKm, dSurfaceKm);
        vPropFade = clamp(uPropFade * fadeIn * fadeOut, 0.0, 1.0);
        if (vPropFade <= 0.005 || aBillboardScale.x <= 0.0) {
          transformed = vec3(0.0);
        } else {
          vec3 bbSideRaw = cross(bbUpDir, bbToCam);
          vec3 bbRight = length(bbSideRaw) > 1e-4 ? normalize(bbSideRaw) : vec3(1.0, 0.0, 0.0);
          vec3 bbCamUp = normalize(cross(bbToCam, bbRight));
          float tiltToCam = clamp(dot(bbToCam, bbUpDir), 0.0, 1.0) * 0.28;
          vec3 bbUp = normalize(mix(bbUpDir, bbCamUp, tiltToCam));
          transformed = bbRight * (position.x * aBillboardScale.x) + bbUp * (position.y * aBillboardScale.y);
        }
        `),r.fragmentShader=`
      varying float vPropFade;
      `+r.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `)},n}function va(o,e,t,a){let s={uPropFade:{value:0},uShipLocalDir:{value:new F.Vector3(0,1,0)},uPlanetRadius:{value:e},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{i.uniforms.uPropFade=s.uPropFade,i.uniforms.uShipLocalDir=s.uShipLocalDir,i.uniforms.uPlanetRadius=s.uPlanetRadius,i.uniforms.uFadeInnerKm=s.uFadeInnerKm,i.uniforms.uFadeOuterKm=s.uFadeOuterKm,i.vertexShader=`
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInnerKm;
      uniform float uFadeOuterKm;
      varying float vPropFade;
      `+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float propScaleFade = uPropFade;
        #ifdef USE_INSTANCING
          vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          float dSurfaceKm = length(normalize(instOrigin) - uShipLocalDir) * uPlanetRadius;
          propScaleFade *= (1.0 - smoothstep(uFadeInnerKm, uFadeOuterKm, dSurfaceKm));
        #endif
        vPropFade = clamp(propScaleFade, 0.0, 1.0);
        if (vPropFade <= 0.005) transformed = vec3(0.0);
        `),i.fragmentShader=`
      varying float vPropFade;
      `+i.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `)},s}function Wo(o,e,t,a,s,i){let n={uTime:{value:0},uSunDir:{value:new F.Vector3(0,1,0)},uPropFade:{value:0},uShipLocalDir:{value:new F.Vector3(0,1,0)},uPlanetRadius:{value:a},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},r={value:e},l={value:new F.Color(t)};return o.onBeforeCompile=c=>{c.uniforms.uTime=n.uTime,c.uniforms.uSunDir=n.uSunDir,c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.uniforms.uPropFade=n.uPropFade,c.uniforms.uShipLocalDir=n.uShipLocalDir,c.uniforms.uPlanetRadius=n.uPlanetRadius,c.uniforms.uFadeInnerKm=n.uFadeInnerKm,c.uniforms.uFadeOuterKm=n.uFadeOuterKm,c.vertexShader=`
      uniform float uTime;
      uniform float uSwayAmp;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInnerKm;
      uniform float uFadeOuterKm;
      varying float vLeafHeight;
      varying float vPropFade;
      varying vec3 vFoliageWorldPos;
      `+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vLeafHeight = clamp(position.y, 0.0, 1.0);
        float phase = uTime * 1.85;
        float propScaleFade = uPropFade;
        #ifdef USE_INSTANCING
          vec3 instOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
          phase += instOrigin.x * 18.0 + instOrigin.z * 14.0;
          float dSurfaceKm = length(normalize(instOrigin) - uShipLocalDir) * uPlanetRadius;
          propScaleFade *= (1.0 - smoothstep(uFadeInnerKm, uFadeOuterKm, dSurfaceKm));
        #endif
        vPropFade = clamp(propScaleFade, 0.0, 1.0);
        if (vPropFade <= 0.005) {
          transformed = vec3(0.0);
        } else {
          float bend = vLeafHeight * vLeafHeight * uSwayAmp;
          transformed.x += sin(phase) * bend;
          transformed.z += cos(phase * 0.83) * bend * 0.7;
        }
        `).replace("#include <worldpos_vertex>",`
        #include <worldpos_vertex>
        vec4 fwp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          fwp = instanceMatrix * fwp;
        #endif
        fwp = modelMatrix * fwp;
        vFoliageWorldPos = fwp.xyz;
        `),c.fragmentShader=`
      uniform vec3 uSunDir;
      uniform vec3 uTransCol;
      varying float vLeafHeight;
      varying float vPropFade;
      varying vec3 vFoliageWorldPos;
      `+c.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `).replace("#include <normal_fragment_begin>",`
          // AAA SpeedTree foliage normal rule: keep smooth outward spherical crown normal on BOTH card faces!
          float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
          vec3 normal = normalize(vNormal);
          vec3 nonPerturbedNormal = normal;
          `).replace("#include <dithering_fragment>",`
          // Subsurface leaf translucency & soft ambient canopy bounce so pine shadows stay rich deep green!
          vec3 vToCam = normalize(cameraPosition - vFoliageWorldPos);
          float backLight = pow(clamp(dot(-vToCam, normalize(uSunDir)), 0.0, 1.0), 2.4);
          gl_FragColor.rgb += diffuseColor.rgb * uTransCol * (backLight * 0.62 + 0.08) * (0.35 + 0.65 * vLeafHeight);
          #include <dithering_fragment>
          `)},n}function Ls(o){let e=new F.IcosahedronGeometry(1,1),t=e.attributes.position,a=je(o+88),s=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;s.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let d of s){let p=r*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let y=(p-d.cut)*.62;r-=d.nx*y,l-=d.ny*y,c-=d.nz*y}}let u=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*u,l,c*u);let h=Math.max(.45,Math.min(1,.72+l*.42));i[n*3]=h,i[n*3+1]=h,i[n*3+2]=h}return e.setAttribute("color",new F.BufferAttribute(i,3)),e.computeVertexNormals(),e}var ya=class{planet;group;surfaceGroup;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;mesoGridSize=80;microGridSize=72;globalSegW=288;globalSegH=192;lastMesoKey="";lastMicroKey="";lastMesoWeight=-1;lastMicroWeight=-1;lastMesoCenter=new F.Vector3(0,1,0);lastMicroCenter=new F.Vector3(0,1,0);lastMesoSpec={normal:new F.Vector3(0,1,0),uAxis:new F.Vector3(1,0,0),vAxis:new F.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new F.Vector3(0,1,0),uAxis:new F.Vector3(1,0,0),vAxis:new F.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_morphParentNorm=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalPosTmp=new F.Vector3;_shipLocalDirTmp=new F.Vector3;_camLocalTmp=new F.Vector3;_bodyQuat=new F.Quaternion;_invBodyQuat=new F.Quaternion;_bodyMat4=new F.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=360;grassFarCount=1550;constructor(e,t){this.planet=e,this.group=new F.Group,this.surfaceGroup=new F.Group,this.group.add(this.surfaceGroup),this.surfaceMat=Fo(e,t);let a=e.category==="planet"&&e.landable?288:e.category==="planet"?128:96,s=e.category==="planet"&&e.landable?192:e.category==="planet"?88:64;this.globalSegW=a,this.globalSegH=s;let i=Rs(e,a,s);this.globalMesh=new F.Mesh(i,this.surfaceMat),this.surfaceGroup.add(this.globalMesh),this.mesoMat=this.surfaceMat.clone(),this.mesoMat.polygonOffset=!0,this.mesoMat.polygonOffsetFactor=-1,this.mesoMat.polygonOffsetUnits=-1,this.mesoMat.uniforms={...this.surfaceMat.uniforms,uDiscardNormal:{value:new F.Vector3(0,1,0)},uDiscardUAxis:{value:new F.Vector3(1,0,0)},uDiscardVAxis:{value:new F.Vector3(0,0,1)},uDiscardCenterUV:{value:new F.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},this.microMat=this.surfaceMat.clone(),this.microMat.polygonOffset=!0,this.microMat.polygonOffsetFactor=-3,this.microMat.polygonOffsetUnits=-3,this.microMat.uniforms={...this.surfaceMat.uniforms,uDiscardNormal:{value:new F.Vector3(0,1,0)},uDiscardUAxis:{value:new F.Vector3(1,0,0)},uDiscardVAxis:{value:new F.Vector3(0,0,1)},uDiscardCenterUV:{value:new F.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},this.mesoPatch=new F.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new F.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch);let n=Ls(e.terrain.seed),r=new F.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new F.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=va(r,e.radius,1,1.25);let l=new F.Color(1,1,1);this.rockInstanced=new F.InstancedMesh(n,r,this.rockCount),this.rockInstanced.setColorAt(0,l),this.rockInstanced.visible=!1,this.rockInstanced.frustumCulled=!1,this.rockInstanced.castShadow=!1,this.rockInstanced.receiveShadow=!0,this.surfaceGroup.add(this.rockInstanced);let c=qa(this.rockFarCount),u=new F.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:F.DoubleSide});this.rockFarFadeUniforms=Wa(u,e.radius,1,1.25,3,3.5),this.rockFarInstanced=new F.InstancedMesh(c,u,this.rockFarCount),this.rockFarInstanced.setColorAt(0,l),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.rockFarInstanced);let h=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",d=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(h||d)){if(h){let w=new F.CylinderGeometry(.036,.088,.68,6);w.translate(0,.32,0);let k=new F.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new F.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(va(k,e.radius,1.2,1.45)),this.treeTrunkInstanced=new F.InstancedMesh(w,k,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.surfaceGroup.add(this.treeTrunkInstanced);let T=new F.CircleGeometry(.42,10);T.rotateX(-Math.PI*.5);let m=new F.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=va(m,e.radius,1.1,1.4),this.treeShadowInstanced=new F.InstancedMesh(T,m,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.surfaceGroup.add(this.treeShadowInstanced)}let p=Is(e.biome),y=h?new F.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:F.DoubleSide}):new F.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(h){let w=Wo(y,.025,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",e.radius,1.2,1.45);this.foliageUniforms.push(w),this.treeFadeUniforms.push(w)}else this.treeFadeUniforms.push(va(y,e.radius,1.2,1.45));this.treeCanopyInstanced=new F.InstancedMesh(p,y,this.treeCount),this.treeCanopyInstanced.setColorAt(0,l),this.treeCanopyInstanced.visible=!1,this.treeCanopyInstanced.frustumCulled=!1,this.treeCanopyInstanced.castShadow=!0,this.treeCanopyInstanced.receiveShadow=!0,this.surfaceGroup.add(this.treeCanopyInstanced);let x=qa(this.treeFarCount),M=new F.MeshStandardMaterial({color:16777215,map:h?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:h?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:h?.16:.35,side:F.DoubleSide});if(this.treeFarFadeUniforms=Wa(M,e.radius,1.2,1.45,3.9,4.45),this.treeFarInstanced=new F.InstancedMesh(x,M,this.treeFarCount),this.treeFarInstanced.setColorAt(0,l),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.treeFarInstanced),h){let w=Ds(),k=new F.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:F.DoubleSide}),T=Wo(k,.085,"#b8df68",e.radius,.58,.78);this.foliageUniforms.push(T),this.grassFadeUniforms=T,this.grassInstanced=new F.InstancedMesh(w,k,this.grassCount),this.grassInstanced.setColorAt(0,l),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.surfaceGroup.add(this.grassInstanced);let m=qa(this.grassFarCount),S=new F.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:F.DoubleSide});this.grassFarFadeUniforms=Wa(S,e.radius,.58,.78,1.55,1.95),this.grassFarInstanced=new F.InstancedMesh(m,S,this.grassFarCount),this.grassFarInstanced.setColorAt(0,l),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=ra(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let p=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=p;let y=new F.SphereGeometry(p,112,72);this.cloudMat=Do(e),this.cloudMesh=new F.Mesh(y,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let p=e.radius+e.atmosphere.height,y=new F.SphereGeometry(p,112,72);this.atmosphereMat=Io(e),this.atmosphereMesh=new F.Mesh(y,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let p=e.radius*e.rings.innerRadius,y=e.radius*e.rings.outerRadius,x=new F.RingGeometry(p,y,144,4);this.ringMat=Lo(e),this.ringMesh=new F.Mesh(x,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.group.add(this.ringMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new ma(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=l*t+c,h=u+1,d=u+t,p=d+1;(c+l&1)===0?n.push(u,h,d,h,p,d):n.push(u,h,p,u,p,d)}let r=new F.BufferGeometry;return r.setAttribute("position",new F.BufferAttribute(s,3)),r.setAttribute("aRawElev",new F.BufferAttribute(i,1)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,s,i,n,r,l,c,u,h,d,p=0){let y=e.geometry,x=y.attributes.position,M=y.attributes.aRawElev,w=this.planet.radius,k=new F.Vector3,m=new F.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1;h.copy(a.normal).addScaledVector(a.uAxis,s).addScaledVector(a.vAxis,i).normalize(),d.normal.copy(a.normal),d.uAxis.copy(a.uAxis),d.vAxis.copy(a.vAxis),d.centerU=s,d.centerV=i,d.spanUv=n,d.gridSize=t,d.flipV=m;let S=x.count;this._morphConformT.length<S&&(this._morphConformT=new Float32Array(S),this._morphParentNorm=new Float32Array(S*3));let b=this._morphConformT,f=this._morphParentNorm,C=this._parentSampleTmp,g=this.globalMesh.geometry,v=this.mesoPatch.geometry,H=0;for(let D=0;D<=t;D++){let R=D/t-.5,K=R*m,$=i+K*n;for(let B=0;B<=t;B++){let Q=B/t-.5,ee=s+Q*n,Y=Math.max(Math.abs(Q),Math.abs(R)),fe=Ao(Q,R),O=l,se=u==="micro"?c:0;k.copy(a.normal).addScaledVector(a.uAxis,ee).addScaledVector(a.vAxis,$).normalize();let W=mt([k.x,k.y,k.z],this.planet.terrain,r,O,se),ge=w+W.elevationKm,ie=W.rawNormalized,ae=ht(.22,.472,Y);if(b[H]=0,ae>0&&(u==="meso"?Bs(g,this.globalSegW,this.globalSegH,k.x,k.y,k.z,C):Fs(v,this.lastMesoSpec,k.x,k.y,k.z,C))){b[H]=ae,ge=ge*(1-ae)+C.r*ae,ie=ie*(1-ae)+C.rawElev*ae;let Le=H*3;f[Le]=C.nx,f[Le+1]=C.ny,f[Le+2]=C.nz}x.setXYZ(H,k.x*ge,k.y*ge,k.z*ge),M.setX(H,ie),H++}}x.needsUpdate=!0,M.needsUpdate=!0,y.computeVertexNormals();let G=y.attributes.normal;for(let D=0;D<H;D++){let R=b[D];if(R>0){let K=D*3,$=G.getX(D)*(1-R)+f[K]*R,B=G.getY(D)*(1-R)+f[K+1]*R,Q=G.getZ(D)*(1-R)+f[K+2]*R,ee=Math.sqrt($*$+B*B+Q*Q)||1;G.setXYZ(D,$/ee,B/ee,Q/ee)}}if(G.needsUpdate=!0,p>0){let D=0;for(let R=0;R<=t;R++){let K=R===0||R===t;for(let $=0;$<=t;$++){if(K||$===0||$===t){let B=x.getX(D),Q=x.getY(D),ee=x.getZ(D),Y=Math.sqrt(B*B+Q*Q+ee*ee)||1,fe=(Y-p)/Y;x.setXYZ(D,B*fe,Q*fe,ee*fe)}D++}}x.needsUpdate=!0}}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new F.Object3D,l=new F.Object3D,c=new F.Vector3,u=new F.Vector3(0,1,0),h=new F.Color,d=.16,p=d/s,y=Math.round(t*s/d),x=Math.round(a*s/d),M=0;for(let w=-10;w<=10&&M<this.rockCount;w++)for(let k=-10;k<=10&&M<this.rockCount;k++){if((k*k+w*w)*d*d>2.45)continue;let T=y+k,m=x+w;if(he(T,m,e.face,i+101)>.7)continue;let b=(he(T,m,e.face,i+103)-.5)*.85,f=(he(T,m,e.face,i+107)-.5)*.85,C=(T+b)*p,g=(m+f)*p;c.copy(e.normal).addScaledVector(e.uAxis,C).addScaledVector(e.vAxis,g).normalize();let v=mt([c.x,c.y,c.z],this.planet.terrain,7);if(v.isOcean)continue;let H=he(T,m,e.face,i+109),G=.005+Math.pow(H,2)*.022,D=s+v.elevationKm-G*.14;r.position.copy(c).multiplyScalar(D),r.quaternion.setFromUnitVectors(u,c),r.rotateY(he(T,m,e.face,i+113)*Math.PI*2);let R=G*(.9+he(T,m,e.face,i+127)*.7),K=G*(.48+he(T,m,e.face,i+131)*.52),$=G*(.9+he(T,m,e.face,i+137)*.7);r.scale.set(R,K,$),r.updateMatrix(),this.rockInstanced.setMatrixAt(M,r.matrix);let B=.58+he(T,m,e.face,i+139)*.34;h.setRGB(Math.min(1,(.58+v.color[0]*.28)*B),Math.min(1,(.56+v.color[1]*.26)*B),Math.min(1,(.52+v.color[2]*.24)*B)),this.rockInstanced.setColorAt(M,h),M++}r.scale.set(0,0,0),r.updateMatrix();for(let w=M;w<this.rockCount;w++)this.rockInstanced.setMatrixAt(w,r.matrix);if(this.rockInstanced.instanceMatrix.needsUpdate=!0,this.rockInstanced.instanceColor&&(this.rockInstanced.instanceColor.needsUpdate=!0),this.rockInstanced.visible=M>0,this.treeCanopyInstanced){let k=.155/s,T=Math.round(t*s/.155),m=Math.round(a*s/.155),S=0;for(let b=-12;b<=12&&S<this.treeCount;b++)for(let f=-12;f<=12&&S<this.treeCount;f++){if((f*f+b*b)*.155*.155>3.45)continue;let C=T+f,g=m+b,v=he(C,g,e.face,i+211),H=Math.sin(C*.34+i)*Math.cos(g*.32-i*.5)+.45*Math.sin((C+g)*.22);if(v>(n==="emerald_jungle"?.8:n==="terrestrial"?.72:.54)+H*.3)continue;let D=(he(C,g,e.face,i+223)-.5)*.9,R=(he(C,g,e.face,i+227)-.5)*.9,K=(C+D)*k,$=(g+R)*k;c.copy(e.normal).addScaledVector(e.uAxis,K).addScaledVector(e.vAxis,$).normalize();let B=mt([c.x,c.y,c.z],this.planet.terrain,7);if(B.isOcean||n==="terrestrial"&&(B.normalized>.62||Math.abs(c.y)>.8))continue;let ee=.028+he(C,g,e.face,i+229)*.034,Y=ee*(.78+he(C,g,e.face,i+233)*.3),fe=s+B.elevationKm-.0045;r.position.copy(c).multiplyScalar(fe),r.quaternion.setFromUnitVectors(u,c),r.rotateY(he(C,g,e.face,i+239)*Math.PI*2),r.rotateX((he(C,g,e.face,i+251)-.5)*.07),r.rotateZ((he(C,g,e.face,i+257)-.5)*.07),r.scale.set(Y,ee,Y),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(S,r.matrix),this.treeCanopyInstanced.setMatrixAt(S,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(s+B.elevationKm+.0016),l.quaternion.setFromUnitVectors(u,c),l.scale.set(Y*1.1,Y*1.1,Y*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(S,l.matrix));let O=he(C,g,e.face,i+241);n==="terrestrial"?h.setRGB(.52+O*.22,.6+O*.18,.44+O*.16):n==="ocean_archipelago"?h.setRGB(.62+O*.2,.72+O*.16,.5+O*.16):n==="emerald_jungle"?h.setRGB(.46+O*.22,.74+O*.16,.62+O*.18):n==="cryogenic"?h.setRGB(.66+O*.22,.86+O*.14,.98):n==="volcanic"?h.setRGB(.24+O*.12,.22+O*.1,.22+O*.1):h.setRGB(.74+O*.18,.46+O*.14,.28+O*.1),this.treeCanopyInstanced.setColorAt(S,h),S++}r.scale.set(0,0,0),r.updateMatrix();for(let b=S;b<this.treeCount;b++)this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(b,r.matrix),this.treeShadowInstanced&&this.treeShadowInstanced.setMatrixAt(b,r.matrix),this.treeCanopyInstanced.setMatrixAt(b,r.matrix);this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=S>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=S>0),this.treeCanopyInstanced.instanceMatrix.needsUpdate=!0,this.treeCanopyInstanced.instanceColor&&(this.treeCanopyInstanced.instanceColor.needsUpdate=!0),this.treeCanopyInstanced.visible=S>0}if(this.grassInstanced){let k=.1/s,T=Math.round(t*s/.1),m=Math.round(a*s/.1),S=0;for(let b=-11;b<=11&&S<this.grassCount;b++)for(let f=-11;f<=11&&S<this.grassCount;f++){if((f*f+b*b)*.1*.1>1.15)continue;let C=T+f,g=m+b;if(he(C,g,e.face,i+307)>.84)continue;let H=(he(C,g,e.face,i+311)-.5)*.92,G=(he(C,g,e.face,i+313)-.5)*.92,D=(C+H)*k,R=(g+G)*k;c.copy(e.normal).addScaledVector(e.uAxis,D).addScaledVector(e.vAxis,R).normalize();let K=mt([c.x,c.y,c.z],this.planet.terrain,7);if(K.isOcean||K.normalized>.58)continue;let $=he(C,g,e.face,i+317),B=.014+$*.015,Q=.0065+$*.0075,ee=s+K.elevationKm-6e-4;r.position.copy(c).multiplyScalar(ee),r.quaternion.setFromUnitVectors(u,c),r.rotateY(he(C,g,e.face,i+331)*Math.PI*2),r.scale.set(B,Q,B),r.updateMatrix(),this.grassInstanced.setMatrixAt(S,r.matrix);let Y=he(C,g,e.face,i+337);n==="emerald_jungle"?h.setRGB(.54+Y*.24,.84+Y*.18,.62+Y*.2):h.setRGB(.64+Y*.26,.74+Y*.2,.46+Y*.16),this.grassInstanced.setColorAt(S,h),S++}r.scale.set(0,0,0),r.updateMatrix();for(let b=S;b<this.grassCount;b++)this.grassInstanced.setMatrixAt(b,r.matrix);this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=S>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new F.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new F.Vector3,c=new F.Color,u=.16,h=u/s,d=Math.round(t*s/u),p=Math.round(a*s/u),y=this.rockFarInstanced.geometry.attributes.aBillboardScale,x=0;for(let M=-24;M<=24&&x<this.rockFarCount;M++)for(let w=-24;w<=24&&x<this.rockFarCount;w++){let k=(w*w+M*M)*u*u;if(k<.3||k>15.2)continue;let T=d+w,m=p+M;if(he(T,m,e.face,i+101)>.7)continue;let b=(he(T,m,e.face,i+103)-.5)*.85,f=(he(T,m,e.face,i+107)-.5)*.85,C=(T+b)*h,g=(m+f)*h;l.copy(e.normal).addScaledVector(e.uAxis,C).addScaledVector(e.vAxis,g).normalize();let v=mt([l.x,l.y,l.z],this.planet.terrain,6);if(v.isOcean)continue;let H=he(T,m,e.face,i+109),G=.005+Math.pow(H,2)*.022,D=s+v.elevationKm-G*.14;r.position.copy(l).multiplyScalar(D),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(x,r.matrix);let R=G*(1.25+he(T,m,e.face,i+127)*.75),K=G*(.5+he(T,m,e.face,i+131)*.48);y.setXY(x,R,K);let $=.52+he(T,m,e.face,i+139)*.3;c.setRGB(Math.min(1,(.52+v.color[0]*.28)*$),Math.min(1,(.5+v.color[1]*.26)*$),Math.min(1,(.46+v.color[2]*.24)*$)),this.rockFarInstanced.setColorAt(x,c),x++}for(let M=x;M<this.rockFarCount;M++)y.setXY(M,0,0);if(this.rockFarInstanced.instanceMatrix.needsUpdate=!0,y.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=x>0,this.treeFarInstanced){let w=.155/s,k=Math.round(t*s/.155),T=Math.round(a*s/.155),m=this.treeFarInstanced.geometry.attributes.aBillboardScale,S=0;for(let b=-32;b<=32&&S<this.treeFarCount;b++)for(let f=-32;f<=32&&S<this.treeFarCount;f++){let C=(f*f+b*b)*.155*.155;if(C<.56||C>24)continue;let g=k+f,v=T+b,H=he(g,v,e.face,i+211),G=Math.sin(g*.34+i)*Math.cos(v*.32-i*.5)+.45*Math.sin((g+v)*.22);if(H>(n==="emerald_jungle"?.8:n==="terrestrial"?.72:.54)+G*.3)continue;let R=(he(g,v,e.face,i+223)-.5)*.9,K=(he(g,v,e.face,i+227)-.5)*.9,$=(g+R)*w,B=(v+K)*w;l.copy(e.normal).addScaledVector(e.uAxis,$).addScaledVector(e.vAxis,B).normalize();let Q=mt([l.x,l.y,l.z],this.planet.terrain,6);if(Q.isOcean||n==="terrestrial"&&(Q.normalized>.62||Math.abs(l.y)>.8))continue;let Y=.028+he(g,v,e.face,i+229)*.034,fe=Y*(.9+he(g,v,e.face,i+233)*.32),O=s+Q.elevationKm-.0045;r.position.copy(l).multiplyScalar(O),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(S,r.matrix),m.setXY(S,fe,Y);let se=he(g,v,e.face,i+241);n==="terrestrial"?c.setRGB(.44+se*.18,.52+se*.15,.38+se*.12):n==="ocean_archipelago"?c.setRGB(.54+se*.18,.64+se*.16,.44+se*.14):n==="emerald_jungle"?c.setRGB(.46+se*.2,.7+se*.16,.56+se*.16):n==="cryogenic"?c.setRGB(.66+se*.22,.86+se*.14,.98):n==="volcanic"?c.setRGB(.24+se*.12,.22+se*.1,.22+se*.1):c.setRGB(.74+se*.18,.46+se*.14,.28+se*.1),this.treeFarInstanced.setColorAt(S,c),S++}for(let b=S;b<this.treeFarCount;b++)m.setXY(b,0,0);this.treeFarInstanced.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=S>0}if(this.grassFarInstanced){let w=.1/s,k=Math.round(t*s/.1),T=Math.round(a*s/.1),m=this.grassFarInstanced.geometry.attributes.aBillboardScale,S=0;for(let b=-24;b<=24&&S<this.grassFarCount;b++)for(let f=-24;f<=24&&S<this.grassFarCount;f++){let C=(f*f+b*b)*.1*.1;if(C<.04||C>5.52)continue;let g=k+f,v=T+b;if(he(g,v,e.face,i+307)>.84)continue;let G=(he(g,v,e.face,i+311)-.5)*.92,D=(he(g,v,e.face,i+313)-.5)*.92,R=(g+G)*w,K=(v+D)*w;l.copy(e.normal).addScaledVector(e.uAxis,R).addScaledVector(e.vAxis,K).normalize();let $=mt([l.x,l.y,l.z],this.planet.terrain,6);if($.isOcean||$.normalized>.58)continue;let B=he(g,v,e.face,i+317),Q=.02+B*.02,ee=.008+B*.009,Y=s+$.elevationKm-8e-4;r.position.copy(l).multiplyScalar(Y),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(S,r.matrix),m.setXY(S,Q,ee);let fe=he(g,v,e.face,i+337);n==="emerald_jungle"?c.setRGB(.54+fe*.24,.84+fe*.18,.62+fe*.2):c.setRGB(.64+fe*.26,.74+fe*.2,.46+fe*.16),this.grassFarInstanced.setColorAt(S,c),S++}for(let b=S;b<this.grassFarCount;b++)m.setXY(b,0,0);this.grassFarInstanced.instanceMatrix.needsUpdate=!0,m.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=S>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+3),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,n,r,l=null){this.group.position.copy(e);let c=It(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let u=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius);this.cloudMat.uniforms.uCamAltitudeKm.value=n?p:9999,this.cloudMat.uniforms.uOpacityMult.value=1;let y=Bo(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);y.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(y.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=y.frontSide?F.FrontSide:F.BackSide}this.ringMat&&(this.ringMat.uniforms.uSunDir.value.copy(t),this.ringMat.uniforms.uPlanetCenter.value.copy(e)),this.cometTailVisual&&this.cometTailVisual.update(t,r);let h=this.planet.radius,d=ko(i,h);if(n&&this.planet.landable&&d.mesoActive){let p=As(u),y=Math.min(115,h*.62),M=Math.min(3.5,y*.05)/h,w=Math.round(p.u/M)*M,k=Math.round(p.v/M)*M,T=`${p.face}:${Math.round(p.u/M)}:${Math.round(p.v/M)}`,m=1;this.mesoPatch.visible=!0;let S=!1;if((T!==this.lastMesoKey||Math.abs(m-this.lastMesoWeight)>=.02)&&(this.lastMesoKey=T,this.lastMesoWeight=m,S=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,p,w,k,y/h,6,m,0,"meso",this.lastMesoCenter,this.lastMesoSpec,.08)),this.surfaceMat.uniforms.uDiscardNormal.value.copy(this.lastMesoSpec.normal),this.surfaceMat.uniforms.uDiscardUAxis.value.copy(this.lastMesoSpec.uAxis),this.surfaceMat.uniforms.uDiscardVAxis.value.copy(this.lastMesoSpec.vAxis),this.surfaceMat.uniforms.uDiscardCenterUV.value.set(this.lastMesoSpec.centerU,this.lastMesoSpec.centerV),this.surfaceMat.uniforms.uDiscardHalfSpan.value=(.5-.98/this.mesoGridSize)*this.lastMesoSpec.spanUv,d.microActive){let C=Math.min(8.4,h*.12),v=Math.min(.35,C*.06)/h,H=Math.round(p.u/v)*v,G=Math.round(p.v/v)*v,D=`${p.face}:${Math.round(p.u/v)}:${Math.round(p.v/v)}`,R=1;this.microPatch.visible=!0,(S||D!==this.lastMicroKey||Math.abs(R-this.lastMicroWeight)>=.02)&&(this.lastMicroKey=D,this.lastMicroWeight=R,this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,p,H,G,C/h,7,m,R,"micro",this.lastMicroCenter,this.lastMicroSpec,.015)),this.mesoMat.uniforms.uDiscardNormal.value.copy(this.lastMicroSpec.normal),this.mesoMat.uniforms.uDiscardUAxis.value.copy(this.lastMicroSpec.uAxis),this.mesoMat.uniforms.uDiscardVAxis.value.copy(this.lastMicroSpec.vAxis),this.mesoMat.uniforms.uDiscardCenterUV.value.set(this.lastMicroSpec.centerU,this.lastMicroSpec.centerV),this.mesoMat.uniforms.uDiscardHalfSpan.value=(.5-.98/this.microGridSize)*this.lastMicroSpec.spanUv}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let b=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,f=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005;if(this._shipLocalPosTmp.copy(u).normalize(),b){let C=.4/h,g=Math.round(p.u/C)*C,v=Math.round(p.v/C)*C,H=`${p.face}:${Math.round(p.u/C)}:${Math.round(p.v/C)}`;H!==this.lastPropKey&&(this.lastPropKey=H,this.rebuildSurfaceProps(p,g,v)),this.rockFadeUniforms.uPropFade.value=d.rockFade,this.rockFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);for(let G of this.treeFadeUniforms)G.uPropFade.value=d.treeFade,G.uShipLocalDir.value.copy(this._shipLocalPosTmp);this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade,this.shadowFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade,this.grassFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.rockInstanced.visible=d.rockFade>.005,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=d.treeFade>.005),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);if(f){let C=.75/h,g=Math.round(p.u/C)*C,v=Math.round(p.v/C)*C,H=`${p.face}:${Math.round(p.u/C)}:${Math.round(p.v/C)}`;H!==this.lastFarPropKey&&(this.lastFarPropKey=H,this.rebuildFarSurfaceProps(p,g,v)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.rockFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp),this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade,this.treeFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade,this.grassFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else this.mesoPatch.visible=!1,this.microPatch.visible=!1,this.rockInstanced.visible=!1,this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var Ge=globalThis.THREE;function ke(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function Ae(o,e,t,a=1,s=!1){let i=new Ge.CanvasTexture(o);return i.wrapS=s?Ge.ClampToEdgeWrapping:Ge.RepeatWrapping,i.wrapT=s?Ge.ClampToEdgeWrapping:Ge.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?Ge.SRGBColorSpace:Ge.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=Ge.LinearMipmapLinearFilter,i.magFilter=Ge.LinearFilter,i.needsUpdate=!0,i}function Ot(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[n,r]=ke(t),l=r.createImageData(t,a),c=l.data,u=(h,d)=>{let p=(h%t+t)%t,y=(d%a+a)%a;return i[(y*t+p)*4]/255};for(let h=0;h<a;h++)for(let d=0;d<t;d++){let p=u(d-1,h-1),y=u(d,h-1),x=u(d+1,h-1),M=u(d-1,h),w=u(d+1,h),k=u(d-1,h+1),T=u(d,h+1),m=u(d+1,h+1),S=(x+2*w+m-(p+2*M+k))*e,b=(k+2*T+m-(p+2*y+x))*e,f=1,C=1/Math.sqrt(S*S+b*b+f*f),g=(h*t+d)*4;c[g]=Math.round((-S*C*.5+.5)*255),c[g+1]=Math.round((b*C*.5+.5)*255),c[g+2]=Math.round((f*C*.5+.5)*255),c[g+3]=255}return r.putImageData(l,0,0),n}function Ma(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,n=o.width*o.height;for(let r=0;r<t.length;r+=4)a+=Math.pow(Math.max(1e-4,t[r]/255),2.2),s+=Math.pow(Math.max(1e-4,t[r+1]/255),2.2),i+=Math.pow(Math.max(1e-4,t[r+2]/255),2.2);return[Math.max(.01,a/n),Math.max(.01,s/n),Math.max(.01,i/n)]}function rt(o,e){let t=je(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,n)=>{let r=(i%o+o)%o,l=(n%o+o)%o;return a[l*o+r]};return(i,n)=>{let r=i*o,l=n*o,c=Math.floor(r),u=Math.floor(l),h=r-c,d=l-u,p=h*h*h*(h*(h*6-15)+10),y=d*d*d*(d*(d*6-15)+10),x=s(c,u),M=s(c+1,u),w=s(c,u+1),k=s(c+1,u+1);return x+(M-x)*p+(w-x)*y+(x-M-w+k)*p*y}}function $t(o,e,t){let a=0,s=.5,i=0;for(let n of t)a+=n(o,e)*s,i+=s,s*=.5;return a/i}function Qo(o){let e=new Ge.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=ke(t);s.width=t,s.height=a;let n=i.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#132238"),n.addColorStop(.49,"#39557a"),n.addColorStop(.52,"#222b38"),n.addColorStop(.72,"#10141b"),n.addColorStop(1,"#090b10"),i.fillStyle=n,i.fillRect(0,0,t,a);let r=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,t,a);let l=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=l,i.fillRect(0,0,t,a);let c=new Ge.CanvasTexture(s);c.mapping=Ge.EquirectangularReflectionMapping,c.colorSpace=Ge.SRGBColorSpace,c.needsUpdate=!0;let u=e.fromEquirectangular(c);return c.dispose(),e.dispose(),u.texture}function Yo(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=je(1337),[a,s]=ke(512),[i,n]=ke(512),[r,l]=ke(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let _=0;_<4;_++)for(let E=0;E<4;E++){let X=204+Math.floor(t()*34),Z=Math.floor(t()*8);s.fillStyle=`rgb(${X-Z*.4},${X},${X+Z*.5})`,s.fillRect(_*128+2,E*128+2,124,124);let oe=128+Math.floor(t()*20);n.fillStyle=`rgb(${oe},${oe},${oe})`,n.fillRect(_*128+3,E*128+3,122,122);let ue=72+Math.floor(t()*68);l.fillStyle=`rgb(${ue},${ue},${ue})`,l.fillRect(_*128+2,E*128+2,124,124);let ne=s.createLinearGradient(_*128,E*128,_*128,E*128+42);ne.addColorStop(0,"rgba(42, 48, 56, 0.22)"),ne.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=ne,s.fillRect(_*128+2,E*128+2,124,42),(_+E)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect(_*128+22,E*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect(_*128+22,E*128+26,44,34));for(let de of[10,64,118])for(let J of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc(_*128+de,E*128+J,2,0,Math.PI*2),s.fill(),n.fillStyle="#363636",n.beginPath(),n.arc(_*128+de,E*128+J,2.4,0,Math.PI*2),n.fill()}for(let _=0;_<2200;_++){let E=Math.floor(t()*512),X=Math.floor(t()*512),Z=18+t()*90,oe=114+Math.floor(t()*28);n.fillStyle=`rgba(${oe},${oe},${oe},0.35)`,n.fillRect(X,E,Z,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(X,E,Z,1);let ue=70+Math.floor(t()*55);l.fillStyle=`rgba(${ue},${ue},${ue},0.32)`,l.fillRect(X,E,Z,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let _ of c)for(let E of[s,n,l])E.beginPath(),E.moveTo(_,0),E.lineTo(_,512),E.stroke(),E.beginPath(),E.moveTo(0,_),E.lineTo(512,_),E.stroke();let u=Ot(i,2.4),[h,d]=ke(512),[p,y]=ke(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),y.fillStyle="#202020",y.fillRect(0,0,512,512);let x=22,M=x*1.5,w=x*Math.sqrt(3);for(let _=-1;_<512/w+2;_++)for(let E=-1;E<512/M+2;E++){let X=E*M,Z=_*w+(E%2===0?0:w*.5),oe=24+Math.floor(t()*20),ue=Math.floor(t()*7);d.fillStyle=`rgb(${oe+ue},${oe+2},${oe+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let ne=155+Math.floor(t()*45);y.fillStyle=`rgb(${ne},${ne},${ne})`,y.strokeStyle="#141414",y.lineWidth=2.8;let de=J=>{J.beginPath();for(let me=0;me<6;me++){let pe=me*Math.PI/3,ce=X+Math.cos(pe)*(x-1.2),Te=Z+Math.sin(pe)*(x-1.2);me===0?J.moveTo(ce,Te):J.lineTo(ce,Te)}J.closePath(),J.fill(),J.stroke()};de(d),de(y)}let[k,T]=ke(256);T.fillStyle="#808080",T.fillRect(0,0,256,256);for(let _=0;_<480;_++){let E=t()*256,X=t()*256,Z=8+t()*24,oe=45+Math.floor(t()*175);T.fillStyle=`rgba(${oe},${oe},${oe},0.48)`,T.beginPath(),T.moveTo(E,X),T.lineTo(E+(t()-.5)*Z,X+(t()-.5)*Z),T.lineTo(E+(t()-.5)*Z,X+(t()-.5)*Z),T.closePath(),T.fill()}let[m,S]=ke(512);S.fillStyle="#071226",S.fillRect(0,0,512,512);let b=8,f=16,C=512/b,g=512/f;for(let _=0;_<f;_++)for(let E=0;E<b;E++){let X=16+Math.floor(t()*16);S.fillStyle=`rgb(${8+Math.floor(X*.35)},${24+X},${58+X*2})`,S.fillRect(E*C+2,_*g+2,C-4,g-4),S.fillStyle="rgba(175, 200, 232, 0.32)",S.fillRect(E*C+C*.33,_*g+2,1,g-4),S.fillRect(E*C+C*.66,_*g+2,1,g-4)}S.strokeStyle="#7e8fa6",S.lineWidth=3,S.strokeRect(1.5,1.5,509,509);let v=512,[H,G]=ke(v),[D,R]=ke(v);{let _=rt(8,2101),E=rt(16,2102),X=rt(32,2103),Z=rt(64,2104),oe=G.createImageData(v,v),ue=R.createImageData(v,v),ne=oe.data,de=ue.data;for(let me=0;me<v;me++){let pe=me/v;for(let ce=0;ce<v;ce++){let Te=ce/v,Ie=$t(Te,pe,[_,E,X]),ze=Z(Te,pe),We=Math.max(0,Math.min(1,(Ie-.3)*2.4)),we=Math.max(0,Math.min(1,(.48-Ie)*2.8)),Ee=34+We*96-we*24+(ze-.5)*44,tt=62+Ie*84-we*32+(ze-.5)*48,dt=22+We*32-we*12+(ze-.5)*24,De=(me*v+ce)*4;ne[De]=Math.max(0,Math.min(255,Math.round(Ee))),ne[De+1]=Math.max(0,Math.min(255,Math.round(tt))),ne[De+2]=Math.max(0,Math.min(255,Math.round(dt))),ne[De+3]=255;let at=Math.max(0,Math.min(1,We*.58+ze*.42)),ut=Math.round(at*255);de[De]=ut,de[De+1]=ut,de[De+2]=ut,de[De+3]=255}}G.putImageData(oe,0,0),R.putImageData(ue,0,0);let J=je(3031);for(let me=0;me<16e3;me++){let pe=J()*v,ce=J()*v,Te=5+J()*14,Ie=(J()-.5)*1.65-Math.PI*.5,ze=pe+Math.cos(Ie)*Te,We=ce+Math.sin(Ie)*Te,we=J(),Ee=we<.34?`rgba(${28+Math.floor(we*36)}, ${52+Math.floor(we*48)}, ${20+Math.floor(we*20)}, 0.78)`:we<.76?`rgba(${72+Math.floor(we*52)}, ${122+Math.floor(we*48)}, ${38+Math.floor(we*24)}, 0.72)`:`rgba(${148+Math.floor(we*42)}, ${156+Math.floor(we*36)}, ${64+Math.floor(we*24)}, 0.65)`,tt=we>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",dt=pe<20?[0,v]:pe>v-20?[0,-v]:[0],De=ce<20?[0,v]:ce>v-20?[0,-v]:[0];G.lineWidth=1.2+J()*1.1,R.lineWidth=1.4,G.strokeStyle=Ee,R.strokeStyle=tt;for(let at of dt)for(let ut of De)G.beginPath(),G.moveTo(pe+at,ce+ut),G.lineTo(ze+at,We+ut),G.stroke(),R.beginPath(),R.moveTo(pe+at,ce+ut),R.lineTo(ze+at,We+ut),R.stroke()}}let K=Ot(D,4.8),[$,B]=ke(v),[Q,ee]=ke(v),[Y,fe]=ke(v);{let _=rt(6,4101),E=rt(12,4102),X=rt(24,4103),Z=rt(48,4104),oe=rt(96,4105),ue=B.createImageData(v,v),ne=ee.createImageData(v,v),de=fe.createImageData(v,v),J=ue.data,me=ne.data,pe=de.data;for(let ce=0;ce<v;ce++){let Te=ce/v;for(let Ie=0;Ie<v;Ie++){let ze=Ie/v,We=$t(ze,Te,[_,E])*.14,we=$t(ze+We,Te*1+We*.5,[_,E,X,Z]),Ee=X(ze+We,Te+We)*2-1,tt=Z(ze,Te)*2-1,dt=Math.max(0,1-Math.sqrt(Ee*Ee+.025)),De=Math.max(0,1-Math.sqrt(tt*tt+.025)),at=Math.pow(dt*.65+De*.35,2.2),ut=oe(ze,Te),jt=Math.max(0,Math.min(1,we*.54+at*.38+ut*.08)),Pa=at<.22?.55+at*2:1,ka=(92+jt*92+(ut-.5)*24)*Pa,ft=(ce*v+Ie)*4;J[ft]=Math.max(0,Math.min(255,Math.round(ka*1.02))),J[ft+1]=Math.max(0,Math.min(255,Math.round(ka*.99))),J[ft+2]=Math.max(0,Math.min(255,Math.round(ka*.94))),J[ft+3]=255;let Aa=Math.round(jt*255);me[ft]=Aa,me[ft+1]=Aa,me[ft+2]=Aa,me[ft+3]=255;let Ra=Math.max(120,Math.min(250,Math.round((.72+(1-jt)*.25)*255)));pe[ft]=Ra,pe[ft+1]=Ra,pe[ft+2]=Ra,pe[ft+3]=255}}B.putImageData(ue,0,0),ee.putImageData(ne,0,0),fe.putImageData(de,0,0)}let O=Ot(Q,5.2),[se,W]=ke(v),[ge,ie]=ke(v);{let _=rt(8,5101),E=rt(20,5102),X=rt(48,5103),Z=rt(96,5104),oe=W.createImageData(v,v),ue=ie.createImageData(v,v),ne=oe.data,de=ue.data;for(let me=0;me<v;me++){let pe=me/v;for(let ce=0;ce<v;ce++){let Te=ce/v,Ie=$t(Te,pe,[_,E,X]),ze=Z(Te,pe),We=Ie*.7+ze*.3,we=108+We*84+(ze-.5)*28,Ee=(me*v+ce)*4;ne[Ee]=Math.max(0,Math.min(255,Math.round(we*1.08))),ne[Ee+1]=Math.max(0,Math.min(255,Math.round(we*.96))),ne[Ee+2]=Math.max(0,Math.min(255,Math.round(we*.8))),ne[Ee+3]=255;let tt=Math.round(Math.max(0,Math.min(1,We))*255);de[Ee]=tt,de[Ee+1]=tt,de[Ee+2]=tt,de[Ee+3]=255}}W.putImageData(oe,0,0),ie.putImageData(ue,0,0);let J=je(5501);for(let me=0;me<2400;me++){let pe=J()*v,ce=J()*v,Te=1+J()*2.9,Ie=86+Math.floor(J()*124),ze=Te*(.58+J()*.5),We=J()*Math.PI,we=168+Math.floor(J()*82);W.fillStyle=`rgba(${Ie},${Math.round(Ie*.94)},${Math.round(Ie*.86)},0.66)`,ie.fillStyle=`rgba(${we},${we},${we},0.75)`;let Ee=pe<10?[0,v]:pe>v-10?[0,-v]:[0],tt=ce<10?[0,v]:ce>v-10?[0,-v]:[0];for(let dt of Ee)for(let De of tt)W.beginPath(),W.ellipse(pe+dt,ce+De,Te,ze,We,0,Math.PI*2),W.fill(),ie.beginPath(),ie.arc(pe+dt,ce+De,Te,0,Math.PI*2),ie.fill()}}let ae=Ot(ge,4.4),[Be,Le]=ke(v),[Ye,Pe]=ke(v);{let _=rt(6,6101),E=rt(16,6102),X=rt(40,6103),Z=rt(112,6104),oe=Le.createImageData(v,v),ue=Pe.createImageData(v,v),ne=oe.data,de=ue.data;for(let J=0;J<v;J++){let me=J/v;for(let pe=0;pe<v;pe++){let ce=pe/v,Te=$t(ce,me,[_,E])*.11,Ie=(ce*18+me*3+Te*9.5)*Math.PI*2,ze=Math.pow(.5+.5*Math.sin(Ie+.35*Math.sin(Ie)),1.25),We=.5+.5*Math.sin((ce*9-me*6+Te*5)*Math.PI*2),we=$t(ce,me,[_,E,X]),Ee=Z(ce,me),tt=Math.max(0,Math.min(1,ze*.52+We*.14+we*.24+Ee*.1)),dt=148+tt*68+(Ee-.5)*26,De=(J*v+pe)*4;ne[De]=Math.max(0,Math.min(255,Math.round(dt*1.08))),ne[De+1]=Math.max(0,Math.min(255,Math.round(dt*.98))),ne[De+2]=Math.max(0,Math.min(255,Math.round(dt*.8))),ne[De+3]=255;let at=Math.round(tt*255);de[De]=at,de[De+1]=at,de[De+2]=at,de[De+3]=255}}Le.putImageData(oe,0,0),Pe.putImageData(ue,0,0)}let Ue=Ot(Ye,4.2),V={grass:Ma(H),rock:Ma($),soil:Ma(se),sand:Ma(Be)},[U,A]=ke(512);A.clearRect(0,0,512,512);{let _=je(7001),E=(X,Z,oe,ue,ne)=>{let de=X+Math.cos(oe)*ue,J=Z+Math.sin(oe)*ue;A.strokeStyle=ne===0?"#423524":"#3a3320",A.lineWidth=ne===0?7:3.5,A.lineCap="round",A.beginPath(),A.moveTo(X,Z),A.lineTo(de,J),A.stroke();let me=Math.max(14,Math.floor(ue*.55));for(let pe=1;pe<=me;pe++){let ce=pe/me,Te=X+(de-X)*ce,Ie=Z+(J-Z)*ce,ze=Math.sin(Math.min(1,ce*.92+.08)*Math.PI*.78)*(ne===0?1.15:.92);for(let We of[-1,1])for(let we=0;we<3;we++){let Ee=oe+We*(.42+_()*.78)+(_()-.5)*.28,tt=(24+_()*34)*(.55+ze*.65),dt=Te+Math.cos(Ee)*tt,De=Ie+Math.sin(Ee)*tt,at=.42+ce*.34+_()*.24,ut=Math.min(255,Math.round(40*at+18)),jt=Math.min(255,Math.round(74*at+28)),Pa=Math.min(255,Math.round(38*at+16));A.strokeStyle=`rgb(${ut},${jt},${Pa})`,A.lineWidth=2.4+_()*1.8,A.beginPath(),A.moveTo(Te,Ie),A.lineTo(dt,De),A.stroke()}}if(ne===0)for(let pe=0;pe<11;pe++){let ce=.08+pe/10*.8,Te=X+(de-X)*ce,Ie=Z+(J-Z)*ce,ze=ue*(.62-ce*.4);E(Te,Ie,oe-.68-_()*.18,ze,1),E(Te,Ie,oe+.68+_()*.18,ze,1)}};E(256,492,-Math.PI*.5,448,0),E(256,476,-Math.PI*.5-.42,290,1),E(256,476,-Math.PI*.5+.42,290,1)}let[I,z]=ke(512);z.clearRect(0,0,512,512);{let _=je(7209);z.strokeStyle="#3d2d1d",z.lineWidth=6,z.lineCap="round";for(let E=0;E<5;E++){let X=-Math.PI*.5+(E-2)*.36;z.beginPath(),z.moveTo(256,485),z.lineTo(256+Math.cos(X)*320,485+Math.sin(X)*320),z.stroke()}for(let E=0;E<280;E++){let X=Math.pow(_(),.65)*205,Z=_()*Math.PI*2,oe=256+Math.cos(Z)*X,ue=250+Math.sin(Z)*X*.92,ne=14+_()*18,de=26+_()*34,J=Z+(_()-.5)*.8,me=.45+(1-X/240)*.25+_()*.42;z.save(),z.translate(oe,ue),z.rotate(J),z.fillStyle=`rgb(${Math.min(255,Math.round(46*me+18))},${Math.min(255,Math.round(145*me+34))},${Math.min(255,Math.round(78*me+20))})`,z.beginPath(),z.moveTo(0,-de*.5),z.quadraticCurveTo(ne*.65,0,0,de*.5),z.quadraticCurveTo(-ne*.65,0,0,-de*.5),z.fill(),z.restore()}}let[q,j]=ke(512);j.clearRect(0,0,512,512);{let _=je(8123);for(let E=0;E<95;E++){let X=56+_()*400,Z=508,oe=150+_()*310,ue=(_()-.5)*220,ne=6+_()*11,de=j.createLinearGradient(X,Z,X+ue,Z-oe),J=_();de.addColorStop(0,"rgb(34, 48, 22)"),de.addColorStop(.45,`rgb(${68+Math.floor(J*28)}, ${108+Math.floor(J*28)}, ${34+Math.floor(J*16)})`),de.addColorStop(1,`rgb(${128+Math.floor(J*46)}, ${154+Math.floor(J*36)}, ${56+Math.floor(J*24)})`),j.fillStyle=de,j.beginPath(),j.moveTo(X-ne*.5,Z),j.quadraticCurveTo(X+ue*.35-ne*.35,Z-oe*.55,X+ue,Z-oe),j.quadraticCurveTo(X+ue*.35+ne*.35,Z-oe*.55,X+ne*.5,Z),j.closePath(),j.fill()}}let[re,ye]=ke(256),[ve,Ve]=ke(256);{let _=je(9101);ye.fillStyle="#3d2d20",ye.fillRect(0,0,256,256),Ve.fillStyle="#707070",Ve.fillRect(0,0,256,256);for(let E=0;E<420;E++){let X=_()*256,Z=_()*256,oe=2+_()*6,ue=24+_()*88,ne=_()<.48;ye.fillStyle=ne?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",ye.fillRect(X,Z,oe,ue),Ve.fillStyle=ne?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",Ve.fillRect(X,Z,oe,ue)}}let Ke=Ot(ve,3.8),[Xe,Ne]=ke(128),ot=Ne.createRadialGradient(64,64,4,64,64,62);ot.addColorStop(0,"rgba(10, 18, 13, 0.46)"),ot.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),ot.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),ot.addColorStop(1,"rgba(10, 18, 13, 0.0)"),Ne.fillStyle=ot,Ne.fillRect(0,0,128,128);let[ct,_e]=ke(256);_e.clearRect(0,0,256,256);{let _=je(6411);_e.fillStyle="#261a10",_e.fillRect(122,214,12,40);let E=[{y:218,w:84,h:42},{y:182,w:72,h:40},{y:146,w:58,h:38},{y:112,w:45,h:34},{y:78,w:32,h:30},{y:48,w:20,h:24}];for(let X of E)for(let Z=0;Z<42;Z++){let oe=(Z/41-.5)*2,ue=128+oe*X.w*(.42+_()*.58),ne=X.y-(1-Math.abs(oe))*X.h*.62+(_()-.5)*16,de=10+_()*13,J=.36+(1-X.y/240)*.28+(1-Math.abs(oe))*.14+(_()-.5)*.18;_e.fillStyle=`rgb(${Math.min(255,Math.round(36*J+12))},${Math.min(255,Math.round(64*J+20))},${Math.min(255,Math.round(28*J+10))})`,_e.beginPath(),_e.arc(ue,ne,de,0,Math.PI*2),_e.fill()}}let[wt,st]=ke(256);st.clearRect(0,0,256,256);{let _=je(7417);st.fillStyle="#412e1d",st.fillRect(119,138,18,114);for(let E=0;E<95;E++){let X=_()*Math.PI*2,Z=Math.pow(_(),.55)*86,oe=128+Math.cos(X)*Z,ue=96+Math.sin(X)*Z*.68,ne=18+_()*20,de=.48+(1-ue/180)*.4+_()*.22;st.fillStyle=`rgb(${Math.min(255,Math.round(44*de+16))},${Math.min(255,Math.round(138*de+30))},${Math.min(255,Math.round(74*de+18))})`,st.beginPath(),st.arc(oe,ue,ne,0,Math.PI*2),st.fill()}}let[Ft,qe]=ke(256);qe.clearRect(0,0,256,256);{let _=[{bx:84,tipX:62,tipY:82,w:42,c1:"#b8c0c8",c2:"#7c8590"},{bx:174,tipX:194,tipY:98,w:38,c1:"#aeb6bf",c2:"#737c86"},{bx:128,tipX:126,tipY:16,w:62,c1:"#e6edf4",c2:"#959fa9"}];for(let E of _)qe.fillStyle=E.c1,qe.beginPath(),qe.moveTo(E.tipX,E.tipY),qe.lineTo(E.bx-E.w,254),qe.lineTo(E.bx,254),qe.closePath(),qe.fill(),qe.fillStyle=E.c2,qe.beginPath(),qe.moveTo(E.tipX,E.tipY),qe.lineTo(E.bx,254),qe.lineTo(E.bx+E.w,254),qe.closePath(),qe.fill()}let[pt,Fe]=ke(128);Fe.clearRect(0,0,128,128);{let _=Fe.createLinearGradient(0,32,0,124);_.addColorStop(0,"#6c665d"),_.addColorStop(.55,"#4c4841"),_.addColorStop(1,"#2c2925"),Fe.fillStyle=_,Fe.beginPath(),Fe.moveTo(8,124),Fe.lineTo(6,94),Fe.lineTo(24,58),Fe.lineTo(50,38),Fe.lineTo(80,42),Fe.lineTo(108,66),Fe.lineTo(122,98),Fe.lineTo(116,124),Fe.closePath(),Fe.fill(),Fe.fillStyle="rgba(24, 22, 19, 0.36)",Fe.beginPath(),Fe.moveTo(60,40),Fe.lineTo(80,42),Fe.lineTo(108,66),Fe.lineTo(122,98),Fe.lineTo(116,124),Fe.lineTo(66,124),Fe.closePath(),Fe.fill()}let xt=Ae(a,!0,e,2),Kt=Ae(u,!1,e,2),Jt=Ae(r,!1,e,2),qt=Ae(h,!0,e,2),ea=Ae(p,!1,e,2),Wt=Ae(k,!1,e,3),Nt=Ae(m,!0,e,1),ta=Ae(H,!0,e,1),zt=Ae(K,!1,e,1),Gt=Ae($,!0,e,1),Za=Ae(O,!1,e,1),Ja=Ae(se,!0,e,1),eo=Ae(ae,!1,e,1),to=Ae(Be,!0,e,1),ao=Ae(Ue,!1,e,1),oo=Ae(U,!0,e,1,!0),so=Ae(I,!0,e,1,!0),io=Ae(ct,!0,e,1,!0),ro=Ae(wt,!0,e,1,!0),no=Ae(Ft,!0,e,1,!0),lo=Ae(pt,!0,e,1,!0),co=Ae(q,!0,e,1,!0),ho=Ae(re,!0,e,1),uo=Ae(Ke,!1,e,1),mo=Ae(Xe,!0,e,1,!0),po=Ae(Q,!1,e,4),fo=Ae(Y,!1,e,4);return{hullPanelMap:xt,hullPanelNormal:Kt,hullPanelRoughness:Jt,heatshieldMap:qt,heatshieldBump:ea,goldFoilBump:Wt,solarCellMap:Nt,grassAlbedo:ta,grassNormal:zt,rockAlbedo:Gt,rockNormal:Za,soilAlbedo:Ja,soilNormal:eo,sandAlbedo:to,sandNormal:ao,detailMeans:V,pineBoughMap:oo,jungleLeafMap:so,pineBillboardMap:io,jungleBillboardMap:ro,spireBillboardMap:no,rockBillboardMap:lo,grassBladeMap:co,barkMap:ho,barkNormal:uo,softShadowDisc:mo,terrainDetailBump:po,terrainDetailRoughness:fo,dispose:()=>{xt.dispose(),Kt.dispose(),Jt.dispose(),qt.dispose(),ea.dispose(),Wt.dispose(),Nt.dispose(),ta.dispose(),zt.dispose(),Gt.dispose(),Za.dispose(),Ja.dispose(),eo.dispose(),to.dispose(),ao.dispose(),oo.dispose(),so.dispose(),io.dispose(),ro.dispose(),no.dispose(),lo.dispose(),co.dispose(),ho.dispose(),uo.dispose(),mo.dispose(),po.dispose(),fo.dispose()}}}function ba(o){let e=new Ge.Group,t=je(o+4201),a=4500,s=new Float32Array(a*3),i=new Float32Array(a*3),n=new Float32Array(a),r=[[.74,.85,1],[.92,.95,1],[1,.96,.88],[1,.84,.66],[1,.72,.56]];for(let y=0;y<a;y++){let x=t()<.42,M=t()*Math.PI*2,w=x?Math.PI*.5+(t()-.5)*.48+(t()-.5)*.22:Math.acos(2*t()-1),k=Math.sin(w)*Math.cos(M),T=Math.cos(w),m=Math.sin(w)*Math.sin(M),S=.49,b=T*Math.cos(S)-m*Math.sin(S),f=T*Math.sin(S)+m*Math.cos(S);T=b,m=f,s[y*3]=k*36e5,s[y*3+1]=T*36e5,s[y*3+2]=m*36e5;let C=r[Math.floor(t()*r.length)],g=Math.pow(t(),2.4)*.88+.14;i[y*3]=C[0]*g,i[y*3+1]=C[1]*g,i[y*3+2]=C[2]*g,n[y]=1+Math.pow(t(),4)*2.6}let l=new Ge.BufferGeometry;l.setAttribute("position",new Ge.BufferAttribute(s,3)),l.setAttribute("color",new Ge.BufferAttribute(i,3)),l.setAttribute("aSize",new Ge.BufferAttribute(n,1));let c=new Ge.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aSize;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = aSize;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uStarVisibility;
      varying vec3 vColor;
      void main() {
        #include <logdepthbuf_fragment>
        if (uStarVisibility < 0.01) discard;
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        float alpha = smoothstep(1.0, 0.15, d) * uStarVisibility;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ge.AdditiveBlending}),u=new Ge.Points(l,c);u.frustumCulled=!1,u.renderOrder=-100,e.add(u);let h=new Ge.SphereGeometry(42e5,32,24),d=new Ge.ShaderMaterial({side:Ge.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01},uStarVisibility:{value:1}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 vDir;
      uniform float uSeed;
      uniform float uStarVisibility;

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.07;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        float tilt = -0.49;
        vec3 gd = vec3(d.x, d.y * cos(tilt) - d.z * sin(tilt), d.y * sin(tilt) + d.z * cos(tilt));
        float band = exp(-abs(gd.y) * 5.2);
        float n1 = fbm(gd * 3.2 + uSeed);
        float dust = smoothstep(0.36, 0.72, fbm(gd * 7.5 - uSeed * 2.0));
        vec3 coreColor = vec3(0.075, 0.095, 0.135) * band * n1 * (1.0 - dust * 0.65);
        vec3 warmCore = vec3(0.10, 0.085, 0.065) * pow(band, 2.2) * smoothstep(0.3, 0.85, n1) * max(0.0, gd.x * 0.5 + 0.5);
        vec3 bg = vec3(0.003, 0.005, 0.009) + (coreColor + warmCore) * uStarVisibility;
        gl_FragColor = vec4(bg, 1.0);
      }
    `}),p=new Ge.Mesh(h,d);return p.frustumCulled=!1,p.renderOrder=-110,e.add(p),{group:e,setDaytimeSkyVisibility:y=>{let x=Math.max(0,Math.min(1,y));c.uniforms.uStarVisibility.value=x,d.uniforms.uStarVisibility.value=x,u.visible=x>.01},dispose:()=>{l.dispose(),c.dispose(),h.dispose(),d.dispose()}}}var P=globalThis.THREE;function ja(o,e){let t=new P.Group,a=.001;t.scale.setScalar(a);let s=oa[o.finish],i=Dt(o),n=new P.Color(s.primaryHex);n.r>.75&&n.g>.75&&n.b>.75&&n.multiplyScalar(.84);let r=new P.MeshPhysicalMaterial({color:n,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new P.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),l=new P.MeshStandardMaterial({color:new P.Color(s.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new P.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),c=new P.MeshStandardMaterial({color:new P.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),u=new P.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),h=new P.MeshPhysicalMaterial({color:3488840,metalness:.88,roughness:.32,anisotropy:.75,clearcoat:.18,clearcoatRoughness:.35,envMapIntensity:.95}),d=new P.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),p=new P.MeshPhysicalMaterial({color:726306,metalness:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new P.Color(596524),emissiveIntensity:.28,envMapIntensity:1.45}),y=new P.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.48,roughness:.16,clearcoat:.85,envMapIntensity:.95}),x=new P.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new P.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65});if(o.hull==="vanguard"){let A=new P.Shape;A.moveTo(-2.1,-1),A.lineTo(2.1,-1),A.lineTo(1.5,1.05),A.lineTo(-1.5,1.05),A.closePath();let I=new P.ExtrudeGeometry(A,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});I.translate(0,0,-5.25);let z=new P.Mesh(I,r);z.castShadow=!0,z.receiveShadow=!0,t.add(z);let q=[new P.Vector2(.01,5.2),new P.Vector2(.42,4.6),new P.Vector2(1.08,3),new P.Vector2(1.58,1.2),new P.Vector2(1.85,0)],j=new P.LatheGeometry(q,20);j.rotateX(-Math.PI/2),j.scale(1.12,.72,1);let re=new P.Mesh(j,r);re.position.set(0,.02,-5.65),re.castShadow=!0,t.add(re);let ye=new P.BoxGeometry(4.2,.28,12.2),ve=new P.Mesh(ye,u);ve.position.set(0,-1.25,-.4),t.add(ve);let Ve=new P.Mesh(new P.BoxGeometry(1.15,.48,7.6),l);Ve.position.set(0,1.52,.8),t.add(Ve);let Ke=new P.Mesh(new P.TorusGeometry(.68,.12,12,24),h);Ke.rotation.x=Math.PI/2,Ke.position.set(0,1.82,.4),t.add(Ke)}else if(o.hull==="meridian"){let A=new P.CylinderGeometry(1.85,2.05,8.8,24);A.rotateX(Math.PI/2);let I=new P.Mesh(A,r);I.position.set(0,0,-1.6),I.castShadow=!0,t.add(I);let z=new P.CylinderGeometry(.65,1.85,3.6,24);z.rotateX(-Math.PI/2);let q=new P.Mesh(z,r);q.position.set(0,0,-7.8),t.add(q);let j=new P.Mesh(new P.CylinderGeometry(1.65,1.65,4,16),d);j.rotation.x=Math.PI/2,j.position.set(0,0,4.6),t.add(j);for(let ye of[-1,1]){let ve=new P.Mesh(new P.CapsuleGeometry(.78,5.2,8,16),l);ve.rotation.x=Math.PI/2,ve.position.set(ye*2.55,-.2,1.2),t.add(ve)}let re=new P.Mesh(new P.BoxGeometry(3.5,.25,10.6),u);re.position.set(0,-1.92,-1),t.add(re)}else{let A=new P.CylinderGeometry(2.8,3.25,9.6,8);A.rotateX(Math.PI/2);let I=new P.Mesh(A,r);I.castShadow=!0,t.add(I);let z=new P.Mesh(new P.CylinderGeometry(1.65,2.8,3.2,8),l);z.rotation.x=-Math.PI/2,z.position.set(0,.1,-6.3),t.add(z);for(let j of[-1,1]){let re=new P.Mesh(new P.BoxGeometry(1.5,2.2,7.6),r);re.position.set(j*3.35,-.35,.6),t.add(re);let ye=new P.Mesh(new P.BoxGeometry(1.56,.34,4.2),c);ye.position.set(j*3.35,.45,.2),t.add(ye)}let q=new P.Mesh(new P.CylinderGeometry(3.45,3.45,.35,8),u);q.position.set(0,-2.65,.2),t.add(q)}let M=new P.Group,w=o.hull==="vanguard"?-4.3:o.hull==="meridian"?-6.1:-5.4,k=o.hull==="atlas"?1.55:1.02;M.position.set(0,k,w);let T=new P.SphereGeometry(1.18,18,12,0,Math.PI*2,0,Math.PI*.55);T.scale(1.05,.62,1.95);let m=new P.Mesh(T,p);M.add(m);let S=new P.Mesh(new P.TorusGeometry(1.18,.08,8,20,Math.PI),l);S.scale.set(1.05,.65,1),S.position.set(0,.02,.3),M.add(S);let b=new P.Mesh(new P.BoxGeometry(.42,.08,3.2),c);b.position.set(0,-.18,-2.1),M.add(b),t.add(M);let f=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05;if(o.wings==="delta"){let I=new P.Shape;I.moveTo(0,-4.4),I.lineTo(5.4,1.8),I.lineTo(5.4,3.8),I.lineTo(0,4.1),I.closePath();let z=new P.ExtrudeGeometry(I,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});z.rotateX(Math.PI/2);for(let q of[-1,1]){let j=q*(f-.35),re=new P.Mesh(z,r);re.scale.x=q,re.position.set(j,-.32,.35),re.castShadow=!0,t.add(re);let ye=j+q*(5.4-.08),ve=new P.Mesh(new P.BoxGeometry(.2,2.15,2.35),l);ve.position.set(ye+q*.2,.62,3.15),ve.rotation.z=q*-.22,t.add(ve);let Ve=new P.Mesh(new P.BoxGeometry(.24,.36,2.2),c);Ve.position.set(ye+q*.36,1.38,3.15),Ve.rotation.z=q*-.22,t.add(Ve)}}else if(o.wings==="swept"){let I=new P.Shape;I.moveTo(0,-2),I.lineTo(6.4,1.6),I.lineTo(6.4-.2,2.9),I.lineTo(0,1.2),I.closePath();let z=new P.ExtrudeGeometry(I,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});z.rotateX(Math.PI/2);for(let q of[-1,1]){let j=new P.Mesh(z,r);j.scale.x=q,j.position.set(q*(f-.25),-.15,.6),t.add(j);let re=new P.Mesh(new P.BoxGeometry(2.1,.14,.9),c);re.position.set(q*(f+.5),.1,-4.1),re.rotation.y=q*-.35,t.add(re)}for(let q of[-1,1]){let j=new P.Mesh(new P.BoxGeometry(.18,2.8,2.4),l);j.position.set(q*1.45,1.65,3.8),j.rotation.z=q*-.45,t.add(j)}}else for(let A of[-1,1]){let I=new P.Mesh(new P.BoxGeometry(1.1,.42,7.2),l);I.position.set(A*(f+.35),-.5,1),t.add(I);let z=new P.Mesh(new P.CylinderGeometry(.32,.42,4.4,12),c);z.rotation.x=Math.PI/2,z.position.set(A*(f+.95),-.5,1.4),t.add(z)}let C=[],g=[],v=[new P.Vector2(.34,0),new P.Vector2(.28,.35),new P.Vector2(.62,1.15),new P.Vector2(.88,2.15),new P.Vector2(.84,2.15),new P.Vector2(.56,1.15)],H=new P.LatheGeometry(v,24);H.rotateX(Math.PI/2);let G=o.hull==="meridian"?6.4:5.4,D=o.engine==="methalox"?[[0,.35,G],[-1.25,-.45,G],[1.25,-.45,G]]:o.engine==="nerva"?[[0,0,G+.5]]:[[-1.35,0,G],[1.35,0,G]],R=new P.CylinderGeometry(.42,1.15,16,18,1,!0);R.translate(0,-8,0);for(let[A,I,z]of D){let q=new P.Group;q.position.set(A,I,z);let j=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,re=new P.Mesh(H,h);re.scale.setScalar(j),re.castShadow=!0,re.receiveShadow=!0,q.add(re);let ye=new P.Mesh(new P.TorusGeometry(.68*j,.09,8,20),d);ye.position.z=1*j,q.add(ye);let ve=new P.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new P.Color(i.plumeColorCore),emissiveIntensity:0});g.push(ve);let Ve=new P.Mesh(new P.CircleGeometry(.46*j,16),ve);Ve.position.z=.55*j,q.add(Ve);let Ke=Vo(i.plumeColorCore,i.plumeColorOuter);C.push(Ke);let Xe=new P.Mesh(R,Ke);Xe.rotation.x=Math.PI/2,Xe.position.z=1.9*j,Xe.scale.set(j,j,j),Xe.renderOrder=800,q.add(Xe),t.add(q)}let K=new P.PointLight(new P.Color(i.plumeColorOuter),0,.036,0);if(K.position.set(0,-.4,G+6.5),t.add(K),o.utility==="solar_wings")for(let A of[-1,1]){let I=new P.Mesh(new P.CylinderGeometry(.08,.08,5.2,8),h);I.rotation.z=Math.PI/2,I.position.set(A*(f+2.4),.72,1.4),t.add(I);let z=new P.Mesh(new P.BoxGeometry(4.8,.08,2.2),y);z.position.set(A*(f+2.8),.72,1.4),t.add(z)}else if(o.utility==="deep_dish"){let A=new P.Mesh(new P.CylinderGeometry(.14,.2,1.8,10),h);A.position.set(0,2.15,2.1),t.add(A);let I=[new P.Vector2(.01,0),new P.Vector2(.5,.1),new P.Vector2(1.15,.35),new P.Vector2(1.65,.78)],z=new P.LatheGeometry(I,24),q=new P.Mesh(z,d);q.position.set(0,2.85,2.1),q.rotation.x=-.55,t.add(q)}else if(o.utility==="radiators")for(let A of[-1,1]){let I=new P.Mesh(new P.BoxGeometry(3.4,.12,4.6),x);I.position.set(A*(f+1.4),1.35,2.6),I.rotation.z=A*.42,t.add(I)}else if(o.utility==="aux_tanks")for(let A of[-1,1]){let I=new P.Mesh(new P.CapsuleGeometry(.72,4.6,8,16),d);I.rotation.x=Math.PI/2,I.position.set(A*(f+.55),.65,1.8),t.add(I)}let $=[],B=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],Q=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[A,I,z]of B){let q=new P.Group;q.position.set(A,I,z);let j=new P.Mesh(new P.CylinderGeometry(.14,.11,Q,10),h);j.position.y=-Q*.5,q.add(j);let re=new P.Mesh(new P.CylinderGeometry(.19,.19,Q*.45,10),l);if(re.position.y=-Q*.25,q.add(re),o.gear==="hydraulic_skids"){let ve=new P.Mesh(new P.BoxGeometry(.45,.18,2.2),l);ve.position.y=-Q,q.add(ve)}else{let ve=o.gear==="crater_legs"?.72:.48,Ve=new P.Mesh(new P.CylinderGeometry(ve*.65,ve,.22,12),l);Ve.position.y=-Q,q.add(Ve)}t.add(q);let ye=new P.Vector3(Math.sign(A),0,Math.sign(z)*.3).normalize();$.push({group:q,side:ye,baseAngle:Math.sign(A)*.34})}let ee=new P.SphereGeometry(.14,8,8),Y=new P.Mesh(ee,new P.MeshBasicMaterial({color:16726832,toneMapped:!1}));Y.position.set(-(f+1.2),.2,-1.2),t.add(Y);let fe=new P.Mesh(ee,new P.MeshBasicMaterial({color:3458905,toneMapped:!1}));fe.position.set(f+1.2,.2,-1.2),t.add(fe);let O=[],se=new P.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:P.AdditiveBlending,depthWrite:!1,toneMapped:!1}),W=new P.ConeGeometry(.24,1.8,8,1,!0);W.translate(0,.9,0);let ge=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[f+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(f+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let A of ge){let I=new P.Mesh(W,se);I.position.set(...A.pos),I.rotation.set(...A.rot),I.visible=!1,t.add(I),O.push({mesh:I,axis:A.axis})}let ie=No(),ae=new P.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);ae.rotateX(-Math.PI/2),ae.scale(1.38,.62,1.78);let Be=new P.Mesh(ae,ie);Be.position.set(0,-.15,-1.2),Be.renderOrder=801,t.add(Be);let Le=document.createElement("canvas");Le.width=128,Le.height=128;let Ye=Le.getContext("2d"),Pe=Ye.createRadialGradient(64,64,8,64,64,62);Pe.addColorStop(0,"rgba(0,0,0,0.68)"),Pe.addColorStop(.55,"rgba(0,0,0,0.32)"),Pe.addColorStop(1,"rgba(0,0,0,0)"),Ye.fillStyle=Pe,Ye.fillRect(0,0,128,128);let Ue=new P.CanvasTexture(Le),V=new P.Mesh(new P.CircleGeometry(7.5,24),new P.MeshBasicMaterial({map:Ue,transparent:!0,depthWrite:!1,opacity:0}));V.rotation.x=-Math.PI/2,V.position.y=-4.2,t.add(V),t.traverse(A=>{let I=A;I.isMesh&&I!==V&&I!==Be&&!O.some(z=>z.mesh===I)&&(I.castShadow=!0,I.receiveShadow=!0)});let U=(1.2+Q)*a;return{root:t,plumeMaterials:C,throatMaterials:g,entryPlasmaMaterial:ie,gearPivots:$,rcsCones:O,engineLight:K,contactShadow:V,shipScaleKm:a,gearFootOffsetKm:U,dispose:()=>{Ue.dispose(),t.traverse(A=>{A.geometry&&A.geometry.dispose();let I=A.material;Array.isArray(I)?I.forEach(z=>z.dispose()):I&&I.dispose()})}}}var Sa=class{ctx=null;masterGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),n=i.getChannelData(0),r=0,l=0,c=0;for(let b=0;b<s;b++){let f=Math.random()*2-1;r=.997*r+f*.029,l=.985*l+f*.032,c=.95*c+f*.048,n[b]=(r+l+c+f*.06)*1.4}let u=t.createBufferSource();u.buffer=i,u.loop=!0;let h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=120,h.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let y=t.createGain();y.gain.value=.16,u.connect(h),p.connect(y),y.connect(h),h.connect(d),d.connect(a),u.start(),p.start();let x=t.createBufferSource();x.buffer=i,x.loop=!0;let M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=320,M.Q.value=1.2;let w=t.createGain();w.gain.value=0,x.connect(M),M.connect(w),w.connect(a),x.start();let k=t.createOscillator();k.type="sine",k.frequency.value=112;let T=t.createOscillator();T.type="triangle",T.frequency.value=168.5;let m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=260,m.Q.value=1.8;let S=t.createGain();S.gain.value=0,k.connect(m),T.connect(m),m.connect(S),S.connect(a),k.start(),T.start(),this.engineGain=d,this.engineFilter=h,this.engineOsc=p,this.aeroGain=w,this.aeroFilter=M,this.hyperGain=S,this.hyperOscA=k,this.hyperOscB=T,this.hyperFilter=m,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let u=t*Math.min(1,a/800),h=Math.min(.32,u*.45);if(this.aeroGain.gain.setTargetAtTime(h,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter){let d=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.24:0,n,.09),this.hyperOscA.frequency.setTargetAtTime(84+d*124,n,.12),this.hyperOscB.frequency.setTargetAtTime(126+d*188,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12)}}playHyperJump(e){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sawtooth";let i=this.ctx.createBiquadFilter();i.type="lowpass",i.Q.value=3.2,e?(a.frequency.setValueAtTime(70,t),a.frequency.exponentialRampToValueAtTime(340,t+.42),i.frequency.setValueAtTime(180,t),i.frequency.exponentialRampToValueAtTime(2400,t+.42),s.gain.setValueAtTime(.01,t),s.gain.linearRampToValueAtTime(.28,t+.16),s.gain.exponentialRampToValueAtTime(.001,t+.52)):(a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(52,t+.36),i.frequency.setValueAtTime(1800,t),i.frequency.exponentialRampToValueAtTime(140,t+.36),s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.4)),a.connect(i),i.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.55)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var N=globalThis.THREE,Ce=new N.Vector3,Qa=new N.Vector3,Ut=new N.Vector3,Rt=new N.Vector3,$e=new N.Vector3,Re=new N.Vector3,bt=new N.Vector3,St=new N.Vector3,Bt=new N.Vector3,wa=new N.Vector3,Vt=new N.Vector3,Vs=new N.Vector3(1,0,0),Ns=new N.Vector3(0,1,0),zs=new N.Vector3(0,0,1),Ya=new N.Vector3,Xo=new N.Vector3,Xa=new N.Quaternion,xa=new N.Quaternion,Zt=new N.Quaternion,Zo=new N.Quaternion,Jo=new N.Quaternion,Ca=new N.Quaternion,es=new N.Quaternion,ts=new N.Matrix4;function as(o,e,t,a=1){let s=It(o,e),i=It(o,t);return Zo.set(s[0],s[1],s[2],s[3]),Jo.set(i[0],i[1],i[2],i[3]),Ca.copy(Jo).multiply(Zo.invert()),a<1&&(es.identity(),Ca.copy(es).slerp(Ca,Math.max(0,Math.min(1,a)))),Ca}function Gs(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var Ta=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new N.Quaternion;targetQuat=new N.Quaternion;hyperLockedQuat=new N.Quaternion;currentTurnRate=0;angularVel=new N.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new N.Vector3(.025,.012,.035);currentCamUp=new N.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=Gs(),this.shipConfig={...a},this.shipSpecs=Dt(this.shipConfig),this.audio=new Sa,this.renderer=new N.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.outputColorSpace=N.SRGBColorSpace,this.renderer.toneMapping=N.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=N.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new da(this.renderer),this.syncBloomSize(),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new N.Scene,this.scene.environment=Qo(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new N.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new N.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-3e-4,this.sunLight.shadow.normalBias=8e-4,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new N.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new N.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new N.DirectionalLight(12113138,0),this.hangarFillLight.position.set(-1,.7,1),this.scene.add(this.hangarFillLight),this.textures=Yo(this.renderer),this.backdrop=ba(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new N.Group,this.scene.add(this.starGroup);let r=new N.BufferGeometry,l=new N.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new N.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let x=0;x<this.dustCount;x++)this.dustPositions[x*3]=(Math.random()-.5)*.14,this.dustPositions[x*3+1]=(Math.random()-.5)*.14,this.dustPositions[x*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let u=c.getContext("2d"),h=u.createRadialGradient(16,16,1,16,16,15);h.addColorStop(0,"rgba(225,240,255,0.9)"),h.addColorStop(.5,"rgba(180,210,245,0.35)"),h.addColorStop(1,"rgba(180,210,245,0)"),u.fillStyle=h,u.fillRect(0,0,32,32);let d=new N.CanvasTexture(c),p=new N.BufferGeometry;p.setAttribute("position",new N.BufferAttribute(this.dustPositions,3));let y=new N.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:N.AdditiveBlending});this.dustPoints=new N.Points(p,y),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new ca,this.scene.add(this.hyperdriveVisual.group),this.builtShip=ja(this.shipConfig,this.textures),this.scene.add(this.builtShip.root),this.currentStarNode=aa(),this.system=Et(t===this.currentStarNode.seed?this.currentStarNode:t),this.buildSolarSystemScene(this.system),this.spawnAtPlanet(this.system.planets[1]?.id||this.system.planets[0].id),this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e){for(let a of this.planetVisuals.values())this.scene.remove(a.group),a.dispose();this.planetVisuals.clear();for(let a of this.asteroidBeltVisuals)this.scene.remove(a.group),a.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let a=this.starGroup.children[0];this.starGroup.remove(a),a.geometry&&a.geometry.dispose();let s=a.material;s&&!Array.isArray(s)&&s.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new ha(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new ua(e.star),this.starGroup.add(this.pulsarVisual.group);else{let a=new N.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=na(e.star);let s=new N.Mesh(a,this.starSurfaceMat);this.starGroup.add(s);let i=e.star.radius*9.5,n=new N.PlaneGeometry(i,i);this.starCoronaMat=la(e.star),this.starCoronaMesh=new N.Mesh(n,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let a of e.planets){let s=new ya(a,this.textures);this.planetVisuals.set(a.id,s),this.scene.add(s.group)}for(let a of e.asteroidBelts){let s=new pa(a,this.isSoftwareGl);this.asteroidBeltVisuals.push(s),this.scene.add(s.group)}let t=Ct(e.sector);this.neighborStarsVisual=new fa(this.currentStarNode,t),this.scene.add(this.neighborStarsVisual.points),this.callbacks.onSystemChanged(e)}regenerateSystem(e){if(this.system=Et(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=ba(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=Et(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=ba(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0),this.flushTelemetryNow()}spawnAtCentralStar(){let e=Po(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new N.Vector3(...e.forward).normalize(),a=new N.Vector3(...e.up).normalize(),s=new N.Vector3().crossVectors(t,a).normalize(),i=new N.Vector3().crossVectors(s,t).normalize(),n=new N.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),Re.set(0,0,-1).applyQuaternion(this.shipQuat),$e.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Re).multiplyScalar(-.029).addScaledVector($e,.0095),this.currentCamUp.copy($e),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24){if(e==="star-prime"){this.spawnAtCentralStar();return}let a=this.system.planets.find(h=>h.id===e)||this.system.planets[0],s=lt(a,this.system.planets,this.simTimeS),i,n,r;if(a.category==="comet"){let h=be(Me(s.position,-1)),d=Me(h,-1),p=be(nt([0,1,0],h)),y=be([p[0]*.88+h[0]*.34,.26,p[2]*.88+h[2]*.34]),x=a.radius*5.4;i=He(s.position,Me(y,x));let M=He(s.position,Me(d,a.radius*1.4)),w=be(Qe(M,i));n=new N.Vector3(...w).normalize(),r=new N.Vector3(0,1,0)}else{let h=a.category==="asteroid"?Math.max(t,1.55):a.category==="dwarf_planet"?Math.max(t,.62):t,d=To(a,this.system.planets,this.simTimeS,h);i=d.position,n=a.category==="asteroid"?new N.Vector3(...be(Qe(s.position,d.position))).normalize():new N.Vector3(...d.forward).normalize(),r=new N.Vector3(...d.up).normalize()}this.shipPos=[...i],this.relVel=[0,0,0],this.shipVel=[...s.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=a.id;let l=new N.Vector3().crossVectors(n,r).normalize(),c=new N.Vector3().crossVectors(l,n).normalize(),u=new N.Matrix4().makeBasis(l,c,n.clone().negate());this.shipQuat.setFromRotationMatrix(u),this.targetQuat.copy(this.shipQuat),Re.set(0,0,-1).applyQuaternion(this.shipQuat),$e.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Re).multiplyScalar(-.029).addScaledVector($e,.0115),this.currentCamUp.copy($e),this.lastTrajectoryMs=0,this.flushTelemetryNow()}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Dt(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.root),this.builtShip.dispose(),this.builtShip=ja(this.shipConfig,this.textures),this.scene.add(this.builtShip.root)}setGameState(e){this.gameState=e,e!=="playing"&&(this.keys.clear(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&this.keys.clear(),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036,Re.set(0,0,-1).applyQuaternion(this.shipQuat),$e.set(0,1,0).applyQuaternion(this.shipQuat),bt.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(bt).multiplyScalar(a).addScaledVector($e,s).addScaledVector(Re,-i),this.currentCamUp.copy($e)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){let t=Lt(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;let t=Lt(this.shipPos,this.system,this.simTimeS),a=Qe(this.shipPos,t.bodyPos),s=xe(a),i=Tt(t.body,this.simTimeS,be(a)),{surfaceRadiusKm:n}=yt(t.body,i),r=s-n;if(!Co(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=xe(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"&&(this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null),this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(w=>w.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=lt(a,this.system.planets,this.simTimeS),i=be(Me(s.position,-1)),n=be(nt([0,1,0],i)),r=be([i[0]*.78+n[0]*.52,.24,i[2]*.78+n[2]*.52]),l=-999;for(let w=0;w<42;w++){let k=(w-18)*.085,T=.06+w%7*.065,m=be([i[0]*Math.cos(k)+n[0]*Math.sin(k),T,i[2]*Math.cos(k)+n[2]*Math.sin(k)]),S=Tt(a,this.simTimeS,m),b=mt(S,a.terrain,6),{slopeDeg:f}=yt(a,S),C=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,g=0;b.normalized>C?g+=20:g-=50,b.normalized>C&&b.normalized<.44&&(g+=16),f<14&&(g+=10),g+=Pt(m,i)*12,g>l&&(l=g,r=m)}let c=Tt(a,this.simTimeS,r),{surfaceRadiusKm:u}=yt(a,c),h=.24;this.shipPos=He(s.position,Me(r,u+h));let d=be(nt([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let p=new N.Vector3(...r).normalize(),y=new N.Vector3(...d).normalize(),x=new N.Vector3().crossVectors(y,p).normalize(),M=new N.Vector3().crossVectors(x,y).normalize();this.shipQuat.setFromRotationMatrix(new N.Matrix4().makeBasis(x,M,y.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Re.set(0,0,-1).applyQuaternion(this.shipQuat),$e.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Re).multiplyScalar(-.028).addScaledVector($e,.0068),this.currentCamUp.copy($e),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&(this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0)};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),this.keys.add(a),!e.repeat){if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}};onKeyUp=e=>{this.keys.delete(e.code)};onPointerDown=e=>{e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0||(this.audio.unlock(),this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;xa.setFromAxisAngle(Ns,-t*s),Zt.setFromAxisAngle(Vs,-a*s),this.targetQuat.multiply(xa).multiply(Zt).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016,Math.min(.11,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new N.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),n=t.clone().normalize();Math.abs(i.dot(n))>.96&&n.set(1,0,0);let r=new N.Vector3().crossVectors(i,n).normalize(),l=new N.Vector3().crossVectors(r,i).normalize();ts.makeBasis(r,l,i.clone().negate()),Zt.setFromRotationMatrix(ts),this.targetQuat.copy(Zt),this.shipQuat.slerp(Zt,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,n=Lt(this.shipPos,this.system,i);this.simTimeS+=s;let r=Lt(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:lt(r.body,this.system.planets,this.simTimeS),u=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:lt(r.body,this.system.planets,i).position,h=Qe(c.position,u),d=Qe(this.shipPos,u),p=xe(d),y=be(d),x=Tt(r.body,i,y),{normal:M,surfaceRadiusKm:w}=yt(r.body,x),k=Ht(r.body,i,M),T=p-w,m=sa(r.body,p-r.body.radius),S=this.mousePitchInput,b=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let f=0,C=0,g=0;a&&(this.keys.has("KeyQ")&&(f+=1),this.keys.has("KeyE")&&(f-=1),f=Math.max(-1,Math.min(1,f+this.rollInput)),C=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),g=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),(C!==0||g!==0||f!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),f!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let v=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&(C!==0||g!==0)&&v>0){let U=this.system.planets.find(I=>I.id===this.landedBodyId)||r.body,A=Ht(U,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=He(this.shipPos,Me(A,.003))}if(!this.isLanded)if(this.autopilotMode==="descent"){let U=new N.Vector3(...k).normalize(),A=new N.Vector3().crossVectors(new N.Vector3(0,1,0),U);A.lengthSq()<.01&&A.set(1,0,0),this.alignShipToward(A.normalize(),U,t,4.5)}else if(this.sasMode==="surface_level"){let U=new N.Vector3(...k).normalize();Re.set(0,0,-1).applyQuaternion(this.targetQuat);let A=Re.clone().addScaledVector(U,-Re.dot(U));A.lengthSq()<.01&&A.set(1,0,0),this.alignShipToward(A.normalize(),U,t,4.2)}else{f!==0&&(xa.setFromAxisAngle(zs,f*1.75*t),this.targetQuat.multiply(xa).normalize());let U=this.shipQuat.angleTo(this.targetQuat);if(U>1e-5){let A=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),I=Math.min(A,U*6.5);this.currentTurnRate=N.MathUtils.damp(this.currentTurnRate,I,11,t);let z=Math.min(U,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,z)}else this.currentTurnRate=N.MathUtils.damp(this.currentTurnRate,0,12,t)}}let H=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let U of this.builtShip.rcsCones)U.mesh.visible=!this.isLanded&&(U.axis==="pitch+"&&S>.1||U.axis==="pitch-"&&S<-.1||U.axis==="yaw+"&&b>.1||U.axis==="yaw-"&&b<-.1||U.axis==="roll+"&&f>.1||U.axis==="roll-"&&f<-.1||H>.08&&(U.axis==="yaw+"||U.axis==="yaw-"));let G=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let U=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),U<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let A=Number.POSITIVE_INFINITY,I=!1,z=1;Re.set(0,0,-1).applyQuaternion(this.shipQuat);let q=[Re.x,Re.y,Re.z],re=Ha(this.hyperSpeedFactor,1e6)*s;for(let ve of this.system.planets){let Ve=lt(ve,this.system.planets,this.simTimeS),Ke=Qe(Ve.position,this.shipPos),Xe=xe(Ke),Ne=Math.max(0,Xe-ve.radius);Ne<A&&(A=Ne);let ot=ve.radius+(ve.terrain?.maxElevation??0)+4,ct=Pt(Ke,q);if(ct>0&&Xe<ot)I=!0;else if(re>.001&&ct>0&&ct<re+ot){let _e=Math.max(0,Xe*Xe-ct*ct);if(_e<ot*ot){let st=Math.max(0,ct-Math.sqrt(ot*ot-_e))/re;st<z&&(z=st,I=st<=.02)}}}let ye=Ha(this.hyperSpeedFactor,A);this.relVel=[q[0]*ye,q[1]*ye,q[2]*ye],this.shipVel=He(c.velocity,this.relVel),this.shipPos=He(this.shipPos,Me(this.relVel,s*z)),this.gForce=N.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=N.MathUtils.damp(this.hullTempC,22,2,t),(I||z<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let U=Math.max(this.hyperStopSpeedKmS/.2,15)*s,A=xe(this.relVel);A<=U?this.relVel=[0,0,0]:this.relVel=Me(this.relVel,(A-U)/A),this.shipPos=He(this.shipPos,He(h,Me(this.relVel,s))),this.shipVel=He(c.velocity,this.relVel),this.gForce=N.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=N.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&xe(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let U=this.system.planets.find(re=>re.id===this.landedBodyId)||r.body,A=lt(U,this.system.planets,this.simTimeS),{surfaceRadiusKm:I}=yt(U,this.landedLocalDir),z=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,q=Ht(U,this.simTimeS,this.landedLocalDir);this.shipPos=He(A.position,Me(q,I+z));let j=as(U,i,this.simTimeS,1);this.shipQuat.premultiply(j).normalize(),this.targetQuat.premultiply(j).normalize(),this.currentCamPos.applyQuaternion(j),this.currentCamUp.applyQuaternion(j).normalize(),this.relVel=[0,0,0],this.shipVel=[...A.velocity],this.gForce=0,this.hullTempC=N.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let U=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let Ne=Math.max(1,r.body.atmosphere.height);U=Math.max(0,Math.min(1,1-(T-Ne*.45)/(Ne*.55)))}else{let Ne=Math.max(12,r.body.radius*.12);U=Math.max(0,Math.min(1,1-(T-Ne*.35)/(Ne*.65)))}let A=[0,0,0],I=Math.max(v,xe(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){G=!0,T<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let Ne=T>8?Math.min(2.2,T*.08):T>1.2?.14:T>.25?.032:T>.04?.01:.004;A=Me(y,-Ne),I=Math.max(Ne*2.5,.08)}else a&&this.autopilotMode==="brake"?(A=[0,0,0],I=Math.max(v,xe(this.relVel)*2.5,.25)/.32,xe(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(C!==0||g!==0)&&v>0&&(G=!0,Re.set(0,0,-1).applyQuaternion(this.shipQuat),bt.set(1,0,0).applyQuaternion(this.shipQuat),Ce.copy(Re).multiplyScalar(C).addScaledVector(bt,g),Ce.lengthSq()>1e-6&&Ce.normalize(),A=[Ce.x*v,Ce.y*v,Ce.z*v],I=Math.max(v,.04)/1.5);let z=xe(this.relVel),q=this.timeWarp>10?8:this.timeWarp>1?4:1,j=s/q,re=Me(h,1/q);for(let Ne=0;Ne<q;Ne++){let ot=i+j*Ne,ct=i+j*(Ne+1),_e=He(u,Me(h,Ne/q)),wt=He(u,Me(h,(Ne+1)/q));if(U>1e-4){let pt=as(r.body,ot,ct,U);Ce.set(this.shipPos[0]-_e[0],this.shipPos[1]-_e[1],this.shipPos[2]-_e[2]).applyQuaternion(pt),this.shipPos=[_e[0]+Ce.x,_e[1]+Ce.y,_e[2]+Ce.z],Ce.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(pt),this.relVel=[Ce.x,Ce.y,Ce.z],Ce.set(A[0],A[1],A[2]).applyQuaternion(pt),A=[Ce.x,Ce.y,Ce.z],this.shipQuat.premultiply(pt).normalize(),this.targetQuat.premultiply(pt).normalize(),this.currentCamPos.applyQuaternion(pt),this.currentCamUp.applyQuaternion(pt).normalize()}let st=Qe(A,this.relVel),Ft=xe(st),qe=I*j;if(Ft<=qe?this.relVel=A:this.relVel=He(this.relVel,Me(st,qe/Ft)),this.shipPos=He(this.shipPos,He(re,Me(this.relVel,j))),this.shipVel=He(c.velocity,this.relVel),!l&&r.body.landable){let pt=Qe(this.shipPos,wt),Fe=xe(pt),xt=be(pt),Kt=Tt(r.body,ct,xt),{normal:Jt,surfaceRadiusKm:qt}=yt(r.body,Kt),ea=Ht(r.body,ct,Jt),Wt=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018;if(Fe<=qt+Wt){let Nt=Pt(this.relVel,xt),ta=G&&Pt(A,xt)>.01;if(this.shipPos=He(wt,Me(xt,qt+Wt)),!ta&&(this.autopilotMode==="descent"||Nt<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=Kt,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let zt=new N.Vector3(...ea).normalize();Re.set(0,0,-1).applyQuaternion(this.shipQuat);let Gt=Re.clone().addScaledVector(zt,-Re.dot(zt));Gt.lengthSq()<.01&&Gt.set(1,0,0),this.alignShipToward(Gt.normalize(),zt,1,20),this.audio.playTouchdown();break}else Nt<0&&(this.relVel=Qe(this.relVel,Me(xt,Nt)),this.shipVel=He(c.velocity,this.relVel))}}}let ye=xe(this.relVel),ve=Math.abs(ye-z)/Math.max(1e-4,s)*1e3/9.81;this.gForce=N.MathUtils.damp(this.gForce,ve,6,t);let Ve=ye*1e3,Xe=22+m*Math.pow(Math.max(0,Ve-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=N.MathUtils.damp(this.hullTempC,Math.min(950,Xe),2.8,t)}let D=this.isLanded&&this.landedBodyId?(()=>{let U=this.system.planets.find(I=>I.id===this.landedBodyId)||r.body,A=lt(U,this.system.planets,this.simTimeS);return{body:U,bodyPos:A.position,bodyVel:A.velocity,distanceKm:xe(Qe(this.shipPos,A.position))}})():Lt(this.shipPos,this.system,this.simTimeS),R=Qe(this.shipPos,D.bodyPos),$=this.orbitingStarMode||D.distanceKm>D.body.soiRadius?[...this.relVel]:Qe(this.shipVel,D.bodyVel),B=xe(R),Q=this.isLanded&&this.landedBodyId?Ht(D.body,this.simTimeS,this.landedLocalDir):be(R),ee=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Tt(D.body,this.simTimeS,Q),{slopeDeg:Y,surfaceRadiusKm:fe}=yt(D.body,ee),O=Math.max(0,B-fe),se=sa(D.body,B-D.body.radius),W=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=N.MathUtils.damp(this.gearDeployAnim,W,5.5,t);for(let U of this.builtShip.gearPivots){let A=1-this.gearDeployAnim;U.group.rotation.z=U.baseAngle*this.gearDeployAnim+Math.sign(U.baseAngle)*A*1.45,U.group.scale.y=.05+.95*this.gearDeployAnim,U.group.visible=this.gearDeployAnim>.04}let ge=v>1e-4?Math.min(1,xe(this.relVel)/v):0,ie=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,ge*.72+(G?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=N.MathUtils.damp(this.moveVisualFactor,ie,8,t);let ae=this.moveVisualFactor;for(let U of this.builtShip.plumeMaterials)U.uniforms.uTime.value=this.elapsedRealS,U.uniforms.uThrottle.value=ae,U.uniforms.uPressure.value=this.hyperSpeedFactor>.1?0:se;for(let U of this.builtShip.throatMaterials)U.emissiveIntensity=ae>.01?.35+ae*1.45:0;let Be=this.hyperdriveVisual.getJumpBurst(),Le=Math.max(this.hyperSpeedFactor,Be*.85);this.builtShip.engineLight.intensity=ae*(.42+Le*1.45)+Be*.85,Le>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900);let Ye=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Ye,this.elapsedRealS,this.overlayView==="none");let Pe=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Pe;let Ue=Math.max(0,O*1e3);if(Ue<110&&D.body.landable){let U=Math.max(0,1-Ue/110)*.68;this.builtShip.contactShadow.material.opacity=U,this.builtShip.contactShadow.position.y=-Math.max(3.6,Ue+1.2),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.updateCamera(t,Q,O),this.updateWorldVisuals(D,R,$,O,se,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:ae,se,xe($)*1e3,a,this.hyperSpeedFactor);let V=performance.now();V-this.lastTelemetryMs>100&&(this.lastTelemetryMs=V,this.emitTelemetry(D,R,$,B,O,se,Y)),this.emitNavMarkers(D,$)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Re.set(0,0,-1).applyQuaternion(this.shipQuat),$e.set(0,1,0).applyQuaternion(this.shipQuat),bt.set(1,0,0).applyQuaternion(this.shipQuat),this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055,n=.0155+Math.cos(this.titleOrbitAngle*.7)*.002;St.copy(Re).multiplyScalar(-.024).addScaledVector($e,n).addScaledVector(bt,.014+i),this.camera.position.copy(St),this.camera.up.copy($e),Bt.copy(bt).multiplyScalar(-.0045).addScaledVector($e,-.0045).addScaledVector(Re,.006),this.camera.lookAt(Bt),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i+.003,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;St.copy(bt).multiplyScalar(n).addScaledVector($e,r).addScaledVector(Re,-l),this.currentCamPos.lerp(St,1-Math.exp(-9*e)),this.currentCamUp.lerp($e,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),Ce.crossVectors(St,this.currentCamUp).normalize(),Bt.copy(Ce).multiplyScalar(-.0052),this.camera.lookAt(Bt),this.hangarFillLight.intensity=1.25;return}if(this.hangarFillLight.intensity=0,this.cameraMode==="cockpit")this.camera.position.copy($e).multiplyScalar(.0017).addScaledVector(Re,.0046),this.camera.up.copy($e),Bt.copy(this.camera.position).addScaledVector(Re,1),this.camera.lookAt(Bt);else if(this.cameraMode==="orbit"){let i=Math.max(.022,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;St.copy(bt).multiplyScalar(n).addScaledVector($e,r).addScaledVector(Re,-l),this.currentCamPos.lerp(St,1-Math.exp(-9*e)),this.currentCamUp.lerp($e,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;Xa.copy(this.shipQuat).slerp(this.targetQuat,i),Ya.set(0,0,-1).applyQuaternion(Xa),Xo.set(0,1,0).applyQuaternion(Xa),Ce.copy(Xo),(this.isLanded||a<4)&&(Qa.set(...t).normalize(),Ce.lerp(Qa,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=ia(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005,u=.0115-l*.0046-this.hyperSpeedFactor*.0024;St.copy(Ya).multiplyScalar(-c).addScaledVector(Ce,u);let h=1-Math.exp(-7.5*e);this.currentCamPos.lerp(St,h),this.currentCamUp.lerp(Ce,h).normalize(),this.camera.position.copy(this.currentCamPos);let d=s+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=-.003+l*.0042+this.hyperSpeedFactor*.0024;Bt.copy(Ya).multiplyScalar(.018).addScaledVector(Ce,p),this.camera.lookAt(Bt);let y=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-y)>.05&&(this.camera.fov=N.MathUtils.damp(this.camera.fov,y,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),wa.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(Ce.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(Ce.set(0,0,0),this.camera.quaternion,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.quaternion.copy(this.camera.quaternion)),Ce.set(r,l,c);for(let B of this.asteroidBeltVisuals)B.update(Ce,this.simTimeS);let u=Qa.set(t[0],t[1],t[2]).normalize(),h=u.dot(wa),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-s/(d*1.05))):0,y=Math.max(0,Math.min(1,(h+.12)/.36));this.sunLight.position.copy(wa).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let x=2.65+this.system.star.luminosity*.35,M=Math.max(0,Math.min(1,(h+.06)/.22)),w=x*(1-p*(1-M*.92));if(this.sunLight.intensity=this.overlayView==="hangar"?2.4:w,this.sunLight.color.set(this.system.star.colorHex),p>.02){let B=Math.max(0,Math.min(1,1-Math.max(0,h)/.34))*p;this.sunLight.color.r=N.MathUtils.lerp(this.sunLight.color.r,1,B*.65),this.sunLight.color.g=N.MathUtils.lerp(this.sunLight.color.g,.58,B*.65),this.sunLight.color.b=N.MathUtils.lerp(this.sunLight.color.b,.26,B*.72)}let k=Yt(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(u).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let B=k.midSkyColor,Q=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+B[0]*.95),Math.min(1,.2+B[1]*.95),Math.min(1,.24+B[2]*.95)),this.hemiLight.groundColor.setRGB(Q[0]*.42+.04,Q[1]*.42+.04,Q[2]*.42+.03);let ee=Math.max(.45,Math.min(1.25,.48+k.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*y*ee)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.34+p*y*Math.min(.36,.14+k.opticalDepth*.14),Ce.copy(u).negate();let T=Math.max(0,1-s/(e.body.radius*1.4)),m=Math.max(0,h);this.bounceLight.position.copy(Ce),this.bounceLight.intensity=this.overlayView==="hangar"?.35:T*m*N.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,k.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,k.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,k.horizonColor[2]*.95):.5);let b=p*Math.max(0,Math.min(1,(h+.08)/.24))*(1-k.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(1-b),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=Math.max(0,(1-b)*.94));let f=this.camera.position,C=r-f.x,g=l-f.y,v=c-f.z,H=[{kind:"star",pv:null,distSq:C*C+g*g+v*v,insideAtmo:!1,baseOrder:10,localSkyOrder:500}];for(let B of this.system.planets){let Q=this.planetVisuals.get(B.id);if(!Q)continue;let ee=lt(B,this.system.planets,this.simTimeS);Ut.set(ee.position[0]-this.shipPos[0],ee.position[1]-this.shipPos[1],ee.position[2]-this.shipPos[2]);let Y=!this.orbitingStarMode&&B.id===e.body.id,fe=Y?s:Ut.length()-B.radius;Q.update(Ut,wa,this.system.star.colorHex,u,fe,Y,this.simTimeS,f);let O=Ut.x-f.x,se=Ut.y-f.y,W=Ut.z-f.z,ge=O*O+se*se+W*W,ie=B.atmosphere.enabled?B.radius+B.atmosphere.height:0,ae=B.atmosphere.enabled&&ge<ie*ie;H.push({kind:"planet",pv:Q,distSq:ge,insideAtmo:ae,baseOrder:10,localSkyOrder:500})}Ro(H);for(let B of H)B.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(B.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(B.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=B.baseOrder+1):B.pv&&B.pv.setRenderOrder(B.baseOrder,B.insideAtmo,B.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let G=xe(a),D=Math.min(.18,G*.08)*Math.min(12,Math.max(1,this.timeWarp)),R=G>.002?be(a):[0,0,-1],K=.07;for(let B=0;B<this.dustCount;B++){let Q=this.dustPositions[B*3]-R[0]*D*n,ee=this.dustPositions[B*3+1]-R[1]*D*n,Y=this.dustPositions[B*3+2]-R[2]*D*n;Q>K&&(Q-=K*2),Q<-K&&(Q+=K*2),ee>K&&(ee-=K*2),ee<-K&&(ee+=K*2),Y>K&&(Y-=K*2),Y<-K&&(Y+=K*2),this.dustPositions[B*3]=Q,this.dustPositions[B*3+1]=ee,this.dustPositions[B*3+2]=Y}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let $=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||$<.02?0:$*Math.min(.32,Math.max(0,G-.06)*.09)}projectDirection(e){return Vt.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:Vt.z>=-1&&Vt.z<=1&&Math.abs(Vt.x)<=.96&&Math.abs(Vt.y)<=.94,x:(Vt.x+1)*.5,y:(1-Vt.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=xe(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Rt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Rt),Rt.negate(),i=this.projectDirection(Rt)),this.targetBodyId==="star-prime")Rt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=lt(r,this.system.planets,this.simTimeS);Rt.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=Rt.lengthSq()>1?this.projectDirection(Rt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Lt(this.shipPos,this.system,this.simTimeS),t=Qe(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:Qe(this.shipVel,e.bodyVel),i=xe(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:Tt(e.body,this.simTimeS,be(t)),{slopeDeg:r,surfaceRadiusKm:l}=yt(e.body,n),c=i-l,u=sa(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,c,u,r)}emitTelemetry(e,t,a,s,i,n,r){let l=xe(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,u=c?this.shipPos:t,h=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,y=c?l:s,x=wo(u,h,d,p),M=be(u),w=Pt(h,M),k=xe(Qe(h,Me(M,w))),T=e.body.id,m=e.body.name,S=s;if(this.targetBodyId==="star-prime")T="star-prime",m=this.system.star.name,S=l;else{let C=this.system.planets.find(v=>v.id===this.targetBodyId)||e.body,g=lt(C,this.system.planets,this.simTimeS);T=C.id,m=C.name,S=xe(Qe(g.position,this.shipPos))}let b=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":"orbit":xo(this.isLanded,i,e.body,x,s,this.hyperSpeedActive||this.hyperStopping),f=c?"star":e.body.category;this.callbacks.onTelemetry({altitudeKm:Math.max(0,y-p),terrainAltitudeM:c?Math.max(0,(y-p)*1e3):Math.max(0,i*1e3),speedMs:xe(h)*1e3,verticalSpeedMs:w*1e3,horizontalSpeedMs:k*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:b,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:f,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!1:e.body.landable,targetBodyId:T,targetBodyName:m,targetDistanceKm:S,orbital:x,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r})}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t),this.renderer.render(this.scene,this.camera),this.bloom?.render(),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var _s={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function le(o,e=16,t=""){let a=_s[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Se(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Es(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function Hs(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function os(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var Os={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},$s=[["surface_level","Level"]],Us=[1,10,100,1e3];function ss(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
    <div class="hyper-vignette" data-role="hyper-vignette" aria-hidden="true"></div>

    <div class="center-reticle">
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path data-reticle="wings" d="M16 28H23M33 28H40" stroke="#e2e8f0" stroke-opacity="0.6" stroke-width="1.4" />
        <path data-reticle="top" d="M28 19V24" stroke="#e2e8f0" stroke-opacity="0.55" stroke-width="1.2" />
        <circle data-reticle="dot" cx="28" cy="28" r="2" fill="#f59e0b" fill-opacity="0.9" />
        <path data-reticle="chevron" d="M22 33L28 36L34 33" stroke="#f59e0b" stroke-opacity="0.65" stroke-width="1.2" />
      </svg>
    </div>

    <div data-marker="prograde" class="nav-marker" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" class="nav-marker-inner">
        <circle cx="13" cy="13" r="6" stroke="#38bdf8" stroke-width="1.6" />
        <path d="M13 3V7M3 13H7M19 13H23" stroke="#38bdf8" stroke-width="1.6" />
      </svg>
    </div>

    <div data-marker="retrograde" class="nav-marker" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" class="nav-marker-inner">
        <circle cx="13" cy="13" r="6" stroke="#f59e0b" stroke-width="1.5" />
        <path d="M9 9L17 17M17 9L9 17" stroke="#f59e0b" stroke-width="1.5" />
      </svg>
    </div>

    <div data-marker="target" class="nav-marker" aria-hidden="true">
      <div class="nav-target-inner">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L20 11L11 20L2 11Z" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.2" />
        </svg>
        <span class="nav-target-label" data-role="target-label"></span>
      </div>
    </div>

    <!-- Compact Flight Telemetry -->
    <div class="telemetry-card" data-testid="flight-telemetry">
      <div class="telemetry-header">
        <div>
          <div class="telemetry-body-name" data-role="dom-name">Veridia</div>
          <div class="telemetry-body-meta" data-role="dom-meta">Eridani-122 \xB7 PLANET</div>
        </div>
        <span class="telemetry-phase phase-orbit" data-role="phase-label">ORBITAL</span>
      </div>

      <div class="telemetry-hero-grid">
        <div>
          <div class="telemetry-kicker">Velocity</div>
          <div class="telemetry-hero-val tabular-nums" data-role="vel-wrap">
            <span data-role="vel-val">2,140</span><span class="telemetry-hero-unit" data-role="vel-unit">m/s</span>
          </div>
        </div>
        <div>
          <div class="telemetry-kicker">Altitude</div>
          <div class="telemetry-hero-val tabular-nums" data-role="alt-wrap">
            <span data-role="alt-val">185</span><span class="telemetry-hero-unit" data-role="alt-unit">km</span>
          </div>
        </div>
      </div>

      <div class="telemetry-sec-grid tabular-nums">
        <div>
          <span class="telemetry-sec-label">APOAPSIS</span>
          <span data-role="apoapsis">186 km</span>
        </div>
        <div>
          <span class="telemetry-sec-label">PERIAPSIS</span>
          <span data-role="periapsis">184 km</span>
        </div>
        <div>
          <span class="telemetry-sec-label">V-SPEED</span>
          <span data-role="vspeed">+0 m/s</span>
        </div>
      </div>

      <div class="telemetry-env-row tabular-nums">
        <span data-role="atm-bar">ATM 0.00 bar</span>
        <span data-role="hull-temp">HULL 22\xB0C</span>
      </div>
    </div>

    <!-- Top-Right Utility Buttons -->
    <div class="top-right-actions">
      <button type="button" tabindex="-1" data-action="map" aria-label="Open Universe Map" title="Universe & System Map (N)" class="hud-util-btn">
        ${le("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${le("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${le("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${le("pause",16)}
      </button>
    </div>

    <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
      <span class="mobile-roll-label">ROLL</span>
      <button type="button" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
      <button type="button" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
    </div>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${le("chevronUp",14)}
        <span>Show Controls</span>
      </button>

      <div class="flight-dock hidden" data-role="flight-dock">
        <div class="dock-throttle-group">
          <label for="hud-throttle" class="dock-throttle-label" title="Maximum Speed Throttle (Z / X / Scroll)">
            MAX <span class="dock-throttle-val tabular-nums" data-role="thr-pct">50%</span>
          </label>
          <input id="hud-throttle" type="range" min="0" max="100" value="50" aria-label="Max Speed Throttle" class="dock-throttle-slider" />
          <button type="button" tabindex="-1" data-action="thr-toggle" class="dock-btn-sm" data-role="thr-toggle">Cut</button>
        </div>

        <div class="dock-sep"></div>

        <div class="sas-group" role="group" aria-label="Horizon Alignment">
          ${le("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${$s.map(([V,U])=>`
            <button type="button" tabindex="-1" data-sas="${V}" class="sas-btn" title="Align ship level with horizon">${U}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${le("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${le("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>

          <button type="button" tabindex="-1" data-action="gear" class="dock-action-btn btn-gear" data-role="gear-btn">
            Gear Up
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${le("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${Us.map(V=>`
              <button type="button" tabindex="-1" data-warp="${V}" class="warp-btn tabular-nums">${V}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),u=a.querySelector('[data-marker="retrograde"]'),h=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),y=a.querySelector('[data-role="dom-meta"]'),x=a.querySelector('[data-role="phase-label"]'),M=a.querySelector('[data-role="vel-wrap"]'),w=a.querySelector('[data-role="vel-val"]'),k=a.querySelector('[data-role="vel-unit"]'),T=a.querySelector('[data-role="alt-val"]'),m=a.querySelector('[data-role="alt-unit"]'),S=a.querySelector('[data-role="apoapsis"]'),b=a.querySelector('[data-role="periapsis"]'),f=a.querySelector('[data-role="vspeed"]'),C=a.querySelector('[data-role="atm-bar"]'),g=a.querySelector('[data-role="hull-temp"]'),v=a.querySelector('[data-role="mute-btn"]'),H=a.querySelector('[data-role="dock-toggle"]'),G=a.querySelector('[data-role="flight-dock"]'),D=a.querySelector("#hud-throttle"),R=a.querySelector('[data-role="thr-pct"]'),K=a.querySelector('[data-role="thr-toggle"]'),$=a.querySelector('[data-role="hyper-btn"]'),B=a.querySelector('[data-role="hyper-label"]'),Q=a.querySelector('[data-role="circ-btn"]'),ee=a.querySelector('[data-role="brake-btn"]'),Y=a.querySelector('[data-role="land-btn"]'),fe=a.querySelector('[data-role="land-label"]'),O=a.querySelector('[data-role="antigrav-btn"]'),se=a.querySelector('[data-role="gear-btn"]'),W=a.querySelector('[data-role="cam-label"]'),ge=[...a.querySelectorAll("[data-sas]")],ie=[...a.querySelectorAll("[data-warp]")],ae=null;D.addEventListener("input",()=>{o.onThrottleChange(Number(D.value)/100)}),a.addEventListener("pointerdown",V=>{let U=V.target.closest("button[data-roll]");!U||ae!==null||(V.preventDefault(),ae=V.pointerId,U.setPointerCapture(V.pointerId),o.onRollChange(Number(U.dataset.roll)))});let Be=V=>{V.pointerId===ae&&(ae=null,o.onRollChange(0))};a.addEventListener("pointerup",Be),a.addEventListener("pointercancel",Be),a.addEventListener("click",V=>{let U=V.target.closest("button[data-sas]");if(U){U.blur();let q=U.dataset.sas,j=t?.sasMode;o.onSASChange(j===q?"off":q);return}let A=V.target.closest("button[data-warp]");if(A){A.blur(),o.onTimeWarpChange(Number(A.dataset.warp));return}let I=V.target.closest("button[data-action]");if(!I)return;I.blur();let z=I.dataset.action;if(z==="map")o.onOpenMap();else if(z==="hangar")o.onOpenHangar();else if(z==="mute")o.onToggleMute();else if(z==="pause")o.onPause();else if(z==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),G.classList.toggle("hidden",e),H.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),H.innerHTML=e?`${le("chevronUp",14)}<span>Show Controls</span>`:`${le("chevronDown",14)}<span>Hide Controls</span>`;else if(z==="thr-toggle"){let q=t?.throttle??0;o.onThrottleChange(q>.05?0:1)}else if(z==="hyper")o.onToggleHyperSpeed();else if(z==="circularize")o.onAutopilot("circularize");else if(z==="brake")o.onBrake();else if(z==="land")(t?.altitudeKm??0)>28?o.onLowApproach():o.onAutopilot("descent");else if(z==="antigrav")o.onToggleAntiGravity();else if(z==="gear")o.onToggleGear();else if(z==="camera"){let q=["chase","cockpit","orbit"],j=t?.cameraMode||"chase",re=q[(q.indexOf(j)+1)%q.length];o.onCameraChange(re)}});function Le(V,U,A){let I=(z,q)=>{q.visible?(z.style.opacity="1",z.style.transform=`translate3d(${(q.x*U).toFixed(1)}px, ${(q.y*A).toFixed(1)}px, 0)`):z.style.opacity="0"};I(c,V.prograde),I(u,V.retrograde),I(h,V.target)}function Ye(V){v.setAttribute("aria-label",V?"Unmute Audio":"Mute Audio"),v.innerHTML=V?le("volumeX",16,"color:#94a3b8;"):le("volume2",16)}function Pe(V){t=V,a.dataset.flightPhase=V.flightPhase;let U=Math.max(0,Math.min(1,V.hyperSpeedFactor));s.style.opacity=U>.02?String(U*.72):"0",i.setAttribute("stroke",V.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",V.hyperSpeedActive?"0.85":"0.6"),n.setAttribute("stroke",V.hyperSpeedActive?"#67e8f9":"#e2e8f0"),r.setAttribute("fill",V.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",V.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=V.targetBodyName,p.textContent=V.dominantBodyName;let A=V.dominantBodyCategory==="star"?V.starClass==="BH"?"BLACK HOLE":V.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${V.starClass} STAR`:V.dominantBodyCategory.replace("_"," ").toUpperCase();y.textContent=`${V.systemName} \xB7 ${A}`,x.textContent=Os[V.flightPhase]||V.flightPhase.toUpperCase(),x.className="telemetry-phase "+(V.flightPhase==="hyperdrive"?"phase-hyperdrive":V.flightPhase==="landed"?"phase-landed":V.flightPhase==="descent"||V.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let I=Hs(V.speedMs);w.textContent=I.value,k.textContent=I.unit,M.classList.toggle("is-hyper",V.hyperSpeedActive);let z=Es(V.altitudeKm,V.terrainAltitudeM);T.textContent=z.value,m.textContent=z.unit,S.textContent=os(V.orbital.apoapsisKm),b.textContent=os(V.orbital.periapsisKm);let q=Math.round(V.verticalSpeedMs);f.textContent=`${q>=0?`+${q}`:q} m/s`,f.style.color=q<-25&&V.terrainAltitudeM<1e3?"#fbbf24":"",C.textContent=`ATM ${V.atmPressureAtm.toFixed(2)} bar`;let j=Math.round(V.hullTempC),re=j>340;g.className=re?"telemetry-heat-warn":"",g.innerHTML=re?`${le("flame",12)}HULL ${j}\xB0C`:`HULL ${j}\xB0C`;let ye=Math.round(V.throttle*100);R.textContent=`${ye}%`,document.activeElement!==D&&(D.value=String(ye)),K.textContent=V.throttle>.05?"Cut":"Full",ge.forEach(Ke=>{Ke.classList.toggle("is-active",V.sasMode===Ke.dataset.sas)});let ve=V.hyperSpeedActive||V.flightPhase!=="landed"&&V.terrainAltitudeM>=8e3;$.disabled=!ve,$.title=ve?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",$.classList.toggle("is-active",V.hyperSpeedActive),$.classList.toggle("is-ready",!V.hyperSpeedActive&&ve),B.textContent=V.hyperSpeedActive?"Hyper Active":"Hyper Speed",Q&&Q.classList.toggle("is-active",V.autopilotMode==="circularize"),ee.classList.toggle("is-active",V.autopilotMode==="brake"),ee.disabled=V.flightPhase==="landed"||V.speedMs<.5;let Ve=V.dominantBodyLandable&&V.flightPhase!=="landed";Y.classList.toggle("hidden",!Ve),Y.classList.toggle("is-active",V.autopilotMode==="descent"),fe.textContent=V.autopilotMode==="descent"?"Landing Active":V.altitudeKm>28?"Descend & Land":"Auto-Land",O&&(O.setAttribute("aria-checked",String(V.antiGravityEnabled)),O.classList.toggle("is-active",V.antiGravityEnabled)),se.classList.toggle("is-active",V.gearDeployed),se.textContent=`Gear ${V.gearDeployed?"Down":"Up"}`,W.textContent=V.cameraMode==="chase"?"Chase":V.cameraMode==="cockpit"?"Cockpit":"Orbit Cam",ie.forEach(Ke=>{Ke.classList.toggle("is-active",Number(Ke.dataset.warp)===V.timeWarp)})}function Ue(V){a.classList.toggle("hidden",!V)}return{element:a,updateTelemetry:Pe,updateNavMarkers:Le,updateMute:Ye,setVisible:Ue}}function is(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
    <div class="pause-card">
      <div class="pause-system" data-role="system"></div>
      <h2 class="pause-title">Flight Paused</h2>

      <div class="pause-snapshot tabular-nums">
        <div class="pause-stat">
          <div class="dossier-stat-label">BODY</div>
          <div class="dossier-stat-val" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" data-role="body"></div>
        </div>
        <div class="pause-stat">
          <div class="dossier-stat-label">SPEED</div>
          <div class="dossier-stat-val" data-role="speed"></div>
        </div>
        <div class="pause-stat">
          <div class="dossier-stat-label">PROPELLANT</div>
          <div class="dossier-stat-val" data-role="fuel"></div>
        </div>
      </div>

      <div class="pause-actions">
        <button type="button" data-action="resume" class="pause-btn-resume">
          ${le("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${le("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${le("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${le("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${le("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let u=c.dataset.action;u==="resume"?o.onResume():u==="hangar"?o.onOpenHangar():u==="map"?o.onOpenMap():u==="new-system"?o.onNewSystem():u==="title"&&o.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,s.textContent=`${Math.round(l.speedMs)} m/s`,i.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var Ks=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],qs=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],Ws=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],js=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Qs=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],Ys=Object.entries(oa);function rs(o){let e={...kt},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
    <div class="hangar-caption">
      <div class="hangar-caption-title" data-role="caption-name"></div>
      <div class="hangar-caption-sub">Drag viewport to inspect spacecraft \xB7 Scroll to zoom</div>
    </div>

    <aside aria-label="Ship Customization Hangar" class="hangar-drawer">
      <div class="hangar-header">
        <div>
          <h2 class="hangar-title">Spacecraft Hangar</h2>
          <p class="hangar-subtitle">Hardware changes update 3D airframe and flight physics live</p>
        </div>
        <div class="hangar-header-actions">
          <button type="button" data-action="reset" aria-label="Reset Ship to Default" title="Reset Default" class="icon-square-btn">
            ${le("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${le("x",16)}
          </button>
        </div>
      </div>

      <div class="hangar-specs" data-testid="ship-specs">
        <div>
          <div class="spec-label">DELTA-V</div>
          <div class="spec-val is-amber tabular-nums" data-spec="deltav"></div>
        </div>
        <div>
          <div class="spec-label">SURF TWR</div>
          <div class="spec-val tabular-nums" data-spec="twr"></div>
        </div>
        <div>
          <div class="spec-label">DRY MASS</div>
          <div class="spec-val tabular-nums" data-spec="mass"></div>
        </div>
        <div>
          <div class="spec-label">TPS HEAT</div>
          <div class="spec-val is-sky tabular-nums" data-spec="heat"></div>
        </div>
      </div>

      <div class="hangar-body">
        <div>
          <label for="ship-name-input" class="hangar-section-label">Vessel Designation</label>
          <input id="ship-name-input" type="text" maxlength="22" class="hangar-input" />
        </div>

        <div>
          <div class="hangar-section-label">Hull Surface Finish</div>
          <div class="hangar-swatches" data-group="finish"></div>
        </div>

        <div>
          <div class="hangar-section-label">Airframe Class</div>
          <div class="hangar-list" data-group="hull"></div>
        </div>

        <div>
          <div class="hangar-section-label">Main Propulsion</div>
          <div class="hangar-list" data-group="engine"></div>
        </div>

        <div>
          <div class="hangar-section-label">Aerodynamic Package</div>
          <div class="hangar-grid-3" data-group="wings"></div>
        </div>

        <div>
          <div class="hangar-section-label">Landing Gear</div>
          <div class="hangar-grid-3" data-group="gear"></div>
        </div>

        <div>
          <div class="hangar-section-label">Utility Payload</div>
          <div class="hangar-grid-2" data-group="utility"></div>
        </div>
      </div>

      <div class="hangar-footer">
        <button type="button" data-action="close" class="btn-primary-full">
          Confirm &amp; Return to Flight
        </button>
      </div>
    </aside>
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),u=t.querySelector('[data-group="hull"]'),h=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),y=t.querySelector('[data-group="utility"]');c.innerHTML=Ys.map(([T,m])=>`
    <button type="button" data-key="finish" data-val="${T}" aria-label="Select ${Se(m.label)} Finish" title="${Se(m.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${m.primaryHex};" data-swatch-check="${T}"></span>
      <span class="swatch-label">${Se(m.label.split(" ")[0])}</span>
    </button>
  `).join("");let x=(T,m,S)=>{T.innerHTML=S.map(b=>`
      <button type="button" data-key="${m}" data-val="${b.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Se(b.label)}</span>
        <span class="hangar-list-note">${Se(b.note)}</span>
      </button>
    `).join("")},M=(T,m,S,b=!1)=>{T.innerHTML=S.map(f=>`
      <button type="button" data-key="${m}" data-val="${f.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Se(f.label)}</div>
        <div class="hangar-tile-note ${b?"font-mono":""}">${Se(f.note)}</div>
      </button>
    `).join("")};x(u,"hull",Ks),x(h,"engine",qs),M(d,"wings",Ws),M(p,"gear",js),M(y,"utility",Qs,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",T=>{let m=T.target.closest("button[data-action]");if(m){m.blur(),m.dataset.action==="reset"?o.onChange({...kt}):m.dataset.action==="close"&&o.onClose();return}let S=T.target.closest("button[data-key][data-val]");if(S){let b=S.dataset.key,f=S.dataset.val;o.onChange({...e,[b]:f})}});function w(T){e={...T};let m=Dt(T);a.textContent=T.name,document.activeElement!==s&&s.value!==T.name&&(s.value=T.name),i.textContent="\u221E",n.textContent=m.surfaceTWR.toFixed(2),r.textContent=`${m.dryMassTons} t`,l.textContent=`${m.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(S=>{let b=T[S.dataset.key]===S.dataset.val;S.classList.toggle("is-active",b)}),t.querySelectorAll("[data-swatch-check]").forEach(S=>{let b=T.finish===S.dataset.swatchCheck;S.innerHTML=b?le("check",14):""})}function k(T){t.classList.toggle("hidden",!T)}return w(e),{element:t,update:w,setVisible:k}}var Xs={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Zs={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},ns={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function ls(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},n="all",r=Ct(i),l=(r.find(m=>m.isBlackHole)||r[0]).id,c=null,u="planet-1",h=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function y(){return n==="exotic"?r.filter(m=>m.isBlackHole||m.isPulsar||m.spectralClass==="WD"||m.spectralClass==="RG"||m.spectralClass==="O"):n==="habitable"?r.filter(m=>m.hasHabitableWorld):r}function x(m,S,b){i={x:i.x+m,y:i.y+S,z:i.z+b},r=Ct(i),l=(r.find(C=>C.isBlackHole)||r[0]).id,M()}function M(){if(!c||!h)return;let m=c,S=u,b=r.find($=>$.id===l)||r[0],f=y(),C=t==="star-prime",g=C?null:m.planets.find($=>$.id===t)||m.planets[0],v=m.planets.filter($=>$.parentId===null),H=Math.max(...v.map($=>$.orbitRadius*(1+$.orbitEccentricity*.45)),735e3),G=a==="all"?m.planets:a==="planet"?m.planets.filter($=>$.category==="planet"||$.category==="moon"):m.planets.filter($=>$.category===a),D=e==="system"?`${Se(m.star.classificationLabel)} \xB7 ${m.star.solarMasses} M\u2609 \xB7 ${m.planets.length} Bodies \xB7 ${m.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Se(m.name)}`,R=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Se(s)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${le("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${le("disc",14)}
            Jump to Black Hole
          </button>
        `,K="";if(e==="system"){let $=m.asteroidBelts.map(W=>{let ge=34+W.innerRadiusKm/H*204,ie=34+W.outerRadiusKm/H*204,ae=(ge+ie)*.5,Be=Math.max(4,ie-ge);return`<circle cx="270" cy="270" r="${ae}" fill="none" stroke="${W.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${W.composition==="icy"?.14:.16}" stroke-width="${Be}" stroke-dasharray="2 5" />`}).join(""),B="";m.star.isBlackHole?B=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:m.star.isPulsar?B=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:B=`
          <circle cx="270" cy="270" r="20" fill="${m.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${m.star.colorHex}" />
        `;let Q=v.map((W,ge)=>{let ie=34+W.orbitRadius/H*204,ae=W.orbitEccentricity,Be=ie*Math.sqrt(Math.max(.15,1-ae*ae)),Le=ie*ae,Ye=W.category==="comet"?ge*53%360:0,Pe=Ye*Math.PI/180,Ue=W.orbitPhase0+(W.category==="comet"?0:ge*.62),V=Math.cos(Ue)*ie-Le,U=Math.sin(Ue)*Be,A=270+V*Math.cos(Pe)-U*Math.sin(Pe),I=270+V*Math.sin(Pe)+U*Math.cos(Pe),z=t===W.id,q=S===W.id,j=m.planets.filter(_e=>_e.parentId===W.id),re=A-270,ye=I-270,ve=Math.sqrt(re*re+ye*ye)||1,Ve=A+re/ve*22,Ke=I+ye/ve*22,Xe=W.biome==="gas_giant"||W.biome==="ringed_ice_giant"?8:W.category==="planet"?5.6:W.category==="dwarf_planet"?4.4:3.8,Ne=270-Le*Math.cos(Pe),ot=270-Le*Math.sin(Pe),ct=j.map((_e,wt)=>{let st=A+Math.cos(_e.orbitPhase0+wt)*16,Ft=I+Math.sin(_e.orbitPhase0+wt)*16,qe=t===_e.id;return`
                <g data-select-body="${_e.id}" style="cursor:pointer;">
                  <circle cx="${A}" cy="${I}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${qe?`<circle cx="${st}" cy="${Ft}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${st}" cy="${Ft}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${Ne}" cy="${ot}" rx="${ie}" ry="${Be}" ${Ye?`transform="rotate(${Ye} ${Ne} ${ot})"`:""} fill="none" stroke="${z?"#f59e0b":W.category==="comet"?"#22d3ee":W.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${z?.95:W.category==="comet"?.42:.65}" stroke-width="${z?1.5:.9}" ${z?"":`stroke-dasharray="${W.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${W.id}" style="cursor:pointer;">
                ${W.category==="comet"?`<line x1="${A}" y1="${I}" x2="${Ve}" y2="${Ke}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${W.rings.enabled?`<ellipse cx="${A}" cy="${I}" rx="12.5" ry="4.2" transform="rotate(-22 ${A} ${I})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${z?`<circle cx="${A}" cy="${I}" r="${Xe+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${q?`<circle cx="${A}" cy="${I}" r="${Xe+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${A}" cy="${I}" r="${Xe}" fill="${ns[W.biome]}" />
                <text x="${A+Xe+5}" y="${I+3.5}" fill="${z?"#f8fafc":W.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Se(W.name)}</text>
              </g>
              ${ct}
            </g>
          `}).join(""),ee=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([W,ge])=>`
            <button type="button" data-body-filter="${W}" class="filter-pill-btn ${a===W?"is-active":""}">${ge}</button>
          `).join(""),Y=G.map(W=>{let ge=t===W.id,ae=S===W.id?'<span style="color:#38bdf8;">HERE</span>':W.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':W.category==="dwarf_planet"?"DWARF":W.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${W.id}" class="body-item-btn ${ge?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${ns[W.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${W.parentId?`\u21B3 ${Se(W.name)}`:Se(W.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ae}</span>
            </button>
          `}).join(""),fe="";C?fe=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Se(m.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${m.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Se(m.star.classificationLabel)}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">${m.star.isBlackHole?"EVENT HORIZON":"PHOTOSPHERE RADIUS"}</div>
                <div class="dossier-stat-val">${Math.round(m.star.radius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">STELLAR MASS</div>
                <div class="dossier-stat-val">${m.star.solarMasses} M\u2609</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SAFE ORBIT DISTANCE</div>
                <div class="dossier-stat-val">${Math.round(m.star.safeOrbitRadius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">PHENOMENA</div>
                <div class="dossier-stat-val">${m.star.isBlackHole?"Lensing & Jets":m.star.isPulsar?"Lighthouse Beams":`${m.star.temperatureK.toLocaleString()} K`}</div>
              </div>
            </div>
          </div>
        `:g&&(fe=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Se(g.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Zs[g.category]} \xB7 ${g.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Xs[g.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(g.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${g.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${g.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${g.cometTail?.enabled?`${Math.round(g.cometTail.tailLengthKm)} km Ion/Dust`:g.atmosphere.enabled?`${g.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${g.orbitEccentricity.toFixed(2)} \xB7 ${(g.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let O=C?"star-prime":g.id,se=C?m.star.name:g.name;K=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${$}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${C?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${S==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${B}
              </g>
              ${Q}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fbbf24;"></span>
                ${m.star.isBlackHole?"Black Hole":m.star.isPulsar?"Pulsar":"Host Star"}
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#60a5fa;"></span>
                Planets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#d8b4a0;"></span>
                Dwarf Planets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#67e8f9;"></span>
                Comets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#a8a29e;"></span>
                Asteroids &amp; Belts
              </span>
            </div>
          </div>

          <div class="map-sidebar">
            <div style="display:flex;flex-direction:column;">
              <div class="map-filter-bar">${ee}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${C?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${m.star.coronaColorHex};background-color:${m.star.isBlackHole?"#000000":m.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Se(m.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${m.star.isBlackHole?"BLACK HOLE":m.star.isPulsar?"PULSAR":`CLASS ${m.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${Y}</div>

              ${fe}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Se(O)}" class="btn-primary-full">
                ${le("orbit",16)}
                Transfer to ${Se(se)} Orbit
              </button>

              ${!C&&g?.landable?`<button type="button" data-action="approach" data-target="${Se(g.id)}" class="btn-map-secondary">
                      ${le("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Se(O)}" class="btn-map-ghost">
                ${le("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let $=r.find(O=>O.id===m.id||O.seed===m.seed),B="";if($&&b&&$.id!==b.id){let se=270+($.galacticPosLy[0]-i.x*vt)*3.55,W=230+($.galacticPosLy[2]-i.z*vt)*3.55,ge=270+(b.galacticPosLy[0]-i.x*vt)*3.55,ie=230+(b.galacticPosLy[2]-i.z*vt)*3.55;B=`<line x1="${se}" y1="${W}" x2="${ge}" y2="${ie}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let Q=r.map(O=>{let W=O.galacticPosLy[0]-i.x*vt,ge=O.galacticPosLy[2]-i.z*vt,ie=270+W*3.55,ae=230+ge*3.55,Be=b.id===O.id,Le=m.id===O.id||m.seed===O.seed,Ye=!f.some(Ue=>Ue.id===O.id),Pe="";if(O.isBlackHole)Pe=`
              <ellipse cx="${ie}" cy="${ae}" rx="12" ry="4.2" transform="rotate(-20 ${ie} ${ae})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${ie}" cy="${ae}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(O.isPulsar)Pe=`
              <line x1="${ie-8}" y1="${ae-10}" x2="${ie+8}" y2="${ae+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${ie}" cy="${ae}" r="4.8" fill="#d8f4ff" />
            `;else{let Ue=O.spectralClass==="RG"||O.spectralClass==="O"?6.2:4.6;Pe=`
              <circle cx="${ie}" cy="${ae}" r="9" fill="${O.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${ie}" cy="${ae}" r="${Ue}" fill="${O.colorHex}" />
            `}return`
            <g data-select-star="${O.id}" style="cursor:pointer;" opacity="${Ye?.22:1}">
              ${Le?`<circle cx="${ie}" cy="${ae}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Be?`<circle cx="${ie}" cy="${ae}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${Pe}
              ${Be||Le||O.isBlackHole||O.isPulsar?`<text x="${ie+12}" y="${ae+3.5}" fill="${Be?"#f8fafc":O.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Se(O.name)}</text>`:""}
            </g>
          `}).join(""),ee=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([O,se])=>`
            <button type="button" data-galaxy-filter="${O}" class="filter-pill-btn ${n===O?"is-active":""}" style="font-size:10px;padding:2px 8px;">${se}</button>
          `).join(""),Y=f.map(O=>{let se=b.id===O.id,W=m.id===O.id||m.seed===O.seed,ge=Va(m.galacticPosLy,O.galacticPosLy);return`
            <button type="button" data-select-star="${O.id}" class="star-list-btn ${se?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${O.coronaColorHex};background-color:${O.isBlackHole?"#000000":O.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Se(O.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Se(O.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${W?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${ge.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),fe=Va(m.galacticPosLy,b.galacticPosLy);K=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(O=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${O}</span>
                    <button type="button" data-sector-axis="${O}" data-sector-delta="-1" aria-label="Decrease Sector ${O.toUpperCase()}" class="sector-step-btn">
                      ${le("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[O]}</span>
                    <button type="button" data-sector-axis="${O}" data-sector-delta="1" aria-label="Increase Sector ${O.toUpperCase()}" class="sector-step-btn">
                      ${le("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${le("compass",12,"color:#38bdf8;")}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${B}
              ${Q}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span style="width:10px;height:10px;border-radius:9999px;background:#000;border:1px solid #fbbf24;"></span>
                Black Hole
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#67e8f9;"></span>
                Neutron Pulsar
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#93c5fd;"></span>
                O / B Giant
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fde68a;"></span>
                F / G / K Main Seq
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#f97316;"></span>
                Red Supergiant
              </span>
            </div>
          </div>

          <div class="map-sidebar">
            <div style="display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                <div style="font-size:12px;font-weight:500;color:#94a3b8;">Sector Star Systems</div>
                <div style="display:flex;align-items:center;gap:4px;">${ee}</div>
              </div>

              <div class="star-list">${Y}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Se(b.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${b.isBlackHole?"BLACK HOLE":b.isPulsar?"PULSAR":`CLASS ${b.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Se(b.classificationLabel)} \xB7 Sector (${b.sector.x}, ${b.sector.y}, ${b.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${fe.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${b.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${b.planetCount} Planets \xB7 ${b.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${b.cometCount} Comets \xB7 ${b.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${le("zap",16)}
                Engage Interstellar Hyperjump to ${Se(b.name)}
              </button>

              ${b.isBlackHole||b.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${le("globe",14,"color:#38bdf8;")}
                      Jump to Orbiting Exoplanet in System
                    </button>`:""}
            </div>
          </div>
        </div>
      `}p.innerHTML=`
      <div class="map-topbar">
        <div class="map-topbar-left">
          <div class="map-tabs">
            <button type="button" data-tab="system" class="map-tab-btn ${e==="system"?"is-active":""}">
              ${le("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${le("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${Se(m.name)} System`:`Galactic Sector (${i.x}, ${i.y}, ${i.z})`}
            </h2>
            <div class="map-subheading">${D}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${R}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${le("x",16)}
          </button>
        </div>
      </div>

      ${K}
    `}p.addEventListener("submit",m=>{let S=m.target.closest('[data-role="seed-form"]');if(!S)return;m.preventDefault();let b=S.querySelector("#system-seed-input"),f=parseInt(b?.value||"",10),C=Number.isFinite(f)&&f>0?f:Math.floor(1e3+Math.random()*89999);s=String(C),o.onGenerateSeed(C)}),p.addEventListener("input",m=>{m.target&&m.target.id==="system-seed-input"&&(s=m.target.value)}),p.addEventListener("click",m=>{let S=m.target.closest("button[data-tab]");if(S){e=S.dataset.tab,M();return}let b=m.target.closest("[data-select-body]");if(b){t=b.dataset.selectBody,o.onSelectTarget(t),M();return}let f=m.target.closest("button[data-body-filter]");if(f){if(a=f.dataset.bodyFilter,a!=="all"&&c){let D=a==="planet"?c.planets.filter(R=>R.category==="planet"||R.category==="moon"):c.planets.filter(R=>R.category===a);D.length>0&&!D.some(R=>R.id===t)&&(t=D[0].id,o.onSelectTarget(t))}M();return}let C=m.target.closest("[data-select-star]");if(C){l=C.dataset.selectStar,M();return}let g=m.target.closest("button[data-galaxy-filter]");if(g){n=g.dataset.galaxyFilter,M();return}let v=m.target.closest("button[data-sector-axis]");if(v){let D=v.dataset.sectorAxis,R=Number(v.dataset.sectorDelta);x(D==="x"?R:0,D==="y"?R:0,D==="z"?R:0);return}let H=m.target.closest("button[data-action]");if(!H)return;let G=H.dataset.action;if(G==="close")o.onClose();else if(G==="random-seed"){let D=Math.floor(1e3+Math.random()*89999);s=String(D),o.onGenerateSeed(D)}else if(G==="jump-bh"){let D=r.find(R=>R.isBlackHole)||Ct({x:0,y:0,z:0}).find(R=>R.isBlackHole);o.onJumpToStarSystem(D,!0),o.onClose()}else if(G==="home-sector")i={x:0,y:0,z:0},r=Ct(i),l=(r[1]||r[0]).id,M();else if(G==="transfer")o.onTransferToOrbit(H.dataset.target),o.onClose();else if(G==="approach")o.onApproachSurface(H.dataset.target),o.onClose();else if(G==="target-only")o.onSelectTarget(H.dataset.target),o.onClose();else if(G==="hyperjump-central"){let D=r.find(R=>R.id===l)||r[0];o.onJumpToStarSystem(D,D.isBlackHole||D.isPulsar),o.onClose()}else if(G==="hyperjump-exo"){let D=r.find(R=>R.id===l)||r[0];o.onJumpToStarSystem(D,!1),o.onClose()}});function w(m){c=m,s=String(m.seed),t!=="star-prime"&&!m.planets.some(S=>S.id===t)&&(t=m.planets[0]?.id||"star-prime"),h&&M()}function k(m){u=m}function T(m,S,b,f){h=m,d.classList.toggle("hidden",!m),m&&(S&&(c=S,s=String(S.seed)),b&&(u=b),t=f||u||"planet-1",M())}return{element:d,setSystem:w,setDominantBody:k,setVisible:T}}function cs(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
    <div class="title-scrim"></div>
    <div class="title-meta" data-role="meta"></div>

    <div class="title-hero">
      <div class="title-emblem">
        <svg width="64" height="44" viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <ellipse cx="32" cy="22" rx="29" ry="10" transform="rotate(-14 32 22)" stroke="#e2e8f0" stroke-opacity="0.45" stroke-width="1.25" />
          <circle cx="24" cy="22" r="8.5" stroke="#f59e0b" stroke-width="1.75" />
          <circle cx="24" cy="22" r="3.5" fill="#f59e0b" />
          <path d="M48 12L56 15.5L49.5 18.5L48 12Z" fill="#f8fafc" />
          <line x1="6" y1="22" x2="13" y2="22" stroke="#94a3b8" stroke-width="1.2" />
        </svg>
      </div>

      <h1 class="title-heading">APHELION</h1>

      <p class="title-desc">
        Chart an infinite procedural universe of stars, relativistic black holes, pulsars,
        planets, dwarf worlds, comets, and asteroid belts. Descend seamlessly and land anywhere.
      </p>

      <div class="title-actions">
        <button type="button" data-start="true" data-action="start" class="btn-launch">
          ${le("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${le("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${le("refreshCw",16,"color:#94a3b8;")}
          New System
        </button>
      </div>
    </div>

    <div class="title-hints">
      <div class="title-hints-keys">
        <span>WASD Move</span>
        <span aria-hidden="true">\xB7</span>
        <span>Mouse Steer</span>
        <span aria-hidden="true">\xB7</span>
        <span>Q/E Roll</span>
        <span aria-hidden="true">\xB7</span>
        <span>Z/X/Scroll Max Speed</span>
        <span aria-hidden="true">\xB7</span>
        <span>Space Hyperdrive</span>
        <span aria-hidden="true">\xB7</span>
        <span>G Gear</span>
        <span aria-hidden="true">\xB7</span>
        <span>V Camera</span>
        <span aria-hidden="true">\xB7</span>
        <span>Esc Pause</span>
      </div>
      <div class="title-hints-cta">
        ${le("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",i=>{let n=i.target.closest("button[data-action]");if(!n)return;n.blur();let r=n.dataset.action;r==="start"?o.onStart():r==="hangar"?o.onOpenHangar():r==="new-system"&&o.onNewSystem()});function a(i){let n=i.planets.filter(r=>r.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Se(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Se(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var us="aphelion_ship_config_v1",ds=4219,Js={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function ei(){try{let o=window.localStorage.getItem(us);if(!o)return{...kt};let e=JSON.parse(o);return{...kt,...e}}catch{return{...kt}}}function hs(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=Et(ds),n=ei(),r={...Js},l=null;function c(){M.setVisible(t==="title"&&a==="none"),w.setVisible(t==="playing"&&a==="none"),k.setVisible(a==="hangar"),T.setVisible(a==="map",i,r.dominantBodyId,r.targetBodyId),m.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&m.update(r,i.name)}function u(f){t=f,document.body.dataset.state=f,l?.setGameState(f),c()}function h(f){a=f,l?.setOverlayView(f),c()}function d(f){n=f,k.update(f),l?.updateShipConfig(f);try{window.localStorage.setItem(us,JSON.stringify(f))}catch{}}function p(){let f=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(f)}function y(f){l?.regenerateSystem(f)}function x(){s=!s,l?.audio.setMuted(s),w.updateMute(s)}let M=cs({onStart:()=>u("playing"),onOpenHangar:()=>{u("playing"),h("hangar")},onNewSystem:p}),w=ss({onThrottleChange:f=>l?.setThrottle(f),onRollChange:f=>l?.setRollInput(f),onSASChange:f=>l?.setSASMode(f),onToggleGear:()=>l?.toggleGear(),onCameraChange:f=>l?.setCameraMode(f),onTimeWarpChange:f=>l?.setTimeWarp(f),onAutopilot:f=>l?.engageAutopilot(f),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:x,onOpenMap:()=>h("map"),onOpenHangar:()=>h("hangar"),onPause:()=>u("paused")}),k=rs({onChange:d,onClose:()=>h("none")}),T=ls({onSelectTarget:f=>l?.setTargetBody(f),onTransferToOrbit:f=>l?.spawnAtPlanet(f,.34),onApproachSurface:f=>l?.initiateLowApproach(f),onJumpToStarSystem:(f,C)=>l?.jumpToStarSystem(f,C),onGenerateSeed:y,onClose:()=>h("none")}),m=is({onResume:()=>u("playing"),onOpenHangar:()=>{u("playing"),h("hangar")},onOpenMap:()=>{u("playing"),h("map")},onNewSystem:()=>{p(),u("playing")},onReturnTitle:()=>u("title")});o.appendChild(M.element),o.appendChild(w.element),o.appendChild(k.element),o.appendChild(T.element),o.appendChild(m.element),M.update(i),k.update(n),T.setSystem(i),w.updateTelemetry(r),w.updateMute(s);let b=new URLSearchParams(window.location.search).get("autostart")==="1";l=new Ta(e,ds,n,{onTelemetry:f=>{r=f,w.updateTelemetry(f),T.setDominantBody(f.dominantBodyId),t==="paused"&&a==="none"&&m.update(f,i.name)},onNavMarkers:f=>{let C=e.clientWidth||window.innerWidth,g=e.clientHeight||window.innerHeight;w.updateNavMarkers(f,C,g)},onSystemChanged:f=>{i=f,M.update(f),T.setSystem(f)}}),b?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",f=>{let C=f.target?.tagName;if(!(C==="INPUT"||C==="TEXTAREA")){if(t==="title"&&a==="none"){(f.code==="Enter"||f.code==="Space")&&(f.preventDefault(),u("playing"));return}if(f.code==="Escape"){f.preventDefault(),a!=="none"?h("none"):t==="playing"?u("paused"):t==="paused"&&u("playing");return}f.code==="KeyP"&&a==="none"?t==="playing"?u("paused"):t==="paused"&&u("playing"):f.code==="KeyH"&&t==="playing"?h(a==="hangar"?"none":"hangar"):f.code==="KeyN"&&t==="playing"?h(a==="map"?"none":"map"):f.code==="KeyM"&&t==="playing"&&x()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",hs):hs();})();
