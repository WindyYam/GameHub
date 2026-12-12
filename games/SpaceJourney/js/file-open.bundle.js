(()=>{function qe(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function nt(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function qa(o){return o*o*o*(o*(o*6-15)+10)}function rt(o,e,t){return o+(e-o)*t}function ua(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),r=Math.floor(t),n=o-s,l=e-i,c=t-r,h=qa(n),u=qa(l),d=qa(c),p=nt(s,i,r,a),v=nt(s+1,i,r,a),m=nt(s,i+1,r,a),g=nt(s+1,i+1,r,a),x=nt(s,i,r+1,a),C=nt(s+1,i,r+1,a),T=nt(s,i+1,r+1,a),f=nt(s+1,i+1,r+1,a),S=rt(p,v,h),w=rt(m,g,h),M=rt(x,C,h),k=rt(T,f,h),b=rt(S,w,u),y=rt(M,k,u);return rt(b,y,d)*2-1}function ta(o,e,t,a,s,i=2.08,r=.5){let n=0,l=.5,c=1,h=0;for(let u=0;u<s;u++)n+=l*ua(o*c,e*c,t*c,a+u*31),h+=l,c*=i,l*=r;return n/h}function Wa(o,e,t,a,s){let i=0,r=.5,n=1,l=1,c=0;for(let h=0;h<s;h++){let u=ua(o*n,e*n,t*n,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),i+=d*r,c+=r,n*=2.12,r*=.48}return i/c*2-1}function li(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let r=0;r<2;r++){let n=r===0?5.5:18,l=r===0?.32:.12,c=o*n,h=e*n,u=t*n,d=Math.floor(c),p=Math.floor(h),v=Math.floor(u);if(nt(d,p,v,a+911+r*137)<s*.65){let g=d+.36+.28*nt(d+3,p,v,a+17),x=p+.36+.28*nt(d,p+5,v,a+29),C=v+.36+.28*nt(d,p,v+7,a+43),T=c-g,f=h-x,S=u-C,w=Math.sqrt(T*T+f*f+S*S),M=.15+.09*nt(d,p,v,a+71);if(w<M*1.45){let k=w/M;if(k<1){let b=(k*k-1)*.9;i+=b*l}else{let b=(k-1)/.45,y=Math.sin((1-b)*Math.PI*.5);i+=y*y*.22*l}}}}return i}function ci(o,e,t,a,s){let i=ta(o*1.3,e*1.3,t*1.3,a+611,2),r=ta(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),n=Wa(o*2.6+i*.9,e*2.6+r*.9,t*2.6-i*.6,a+601,3),l=Math.max(0,(n-.05)/.95);return Math.pow(l,2+1.6*s)}function di(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,r=o*i,n=e*i,l=t*i,c=Math.floor(r),h=Math.floor(n),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){let g=c+m,x=h+v,C=u+p;if(nt(g,x,C,a+1301)>=s)continue;let T=g+.25+.5*nt(g+3,x,C,a+1307),f=x+.25+.5*nt(g,x+5,C,a+1311),S=C+.25+.5*nt(g,x,C+7,a+1313),w=Math.sqrt(T*T+f*f+S*S),M=Math.max(-1,Math.min(1,(o*T+e*f+t*S)/w)),k=Math.acos(M),b=.035+.02*nt(g,x,C,a+1319),y=k/b;if(y>=1)continue;let N=.35+.25*nt(g,x,C,a+1327),R=Math.pow(1-y,2.2)*N;y<.22&&(R-=N*.3*(1-y/.22)),d+=R}return d}var Ka=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function hi(o,e,t,a){let s=ta(o*37,e*37,t*37,a+433,3)*.018,i=e*.8-t*.6+s,r=o*.8+e*.36+t*.48-s*.7,n=o*.6-e*.48-t*.64+s*.4,l=0;for(let c=0;c<Ka.length;c++){let h=Ka[c],u=h[0],d=ua(i*u,r*u,n*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function _t(o,e,t=6,a,s){let[i,r,n]=o,l=e.seed,c=ta(i*1.9,r*1.9,n*1.9,l+11,4),h=Wa(i*4.8,r*4.8,n*4.8,l+101,5),u=Wa(i*26,r*26,n*26,l+307,2)*.11,d=a??1,p=s??(t>5?1:0),v=li(i,r,n,l,e.craterDensity),m=Math.max(0,Math.min(1,(c+.18)*1.3)),g=e.ridgeSharpness??.5,x=Math.max(0,Math.min(1,(c+.05)*2.2)),C=ci(i,r,n,l,g)*x*(.34+.3*g),T=di(i,r,n,l,e.volcanoDensity??.15*g),f=c*.58+h*(.34+.28*g)*m+v+u*(.45+.55*m)+C+T,S=Math.min(1,Math.max(0,(f-(e.hasOcean?e.oceanLevel:-.25))*5)),w=d>0?hi(i,r,n,l)*d:0,M=w*(.6+.4*S),k=f+M,b=p>0?ta(i*21500,r*21500,n*21500,l+709,3)*13e-5*p:0,y=k+b,N=y,R=!1;e.hasOcean&&y<e.oceanLevel&&(R=!0,y=e.oceanLevel);let B=Math.abs(r),I=Math.max(0,Math.min(1,(B-.72+c*.08)*5)),L,F,_;if(R){let G=Math.max(0,e.oceanLevel-(c*.58+h*.34*m)),W=Math.exp(-G*8);L=e.oceanColor[0]+W*.06,F=e.oceanColor[1]+W*.19,_=e.oceanColor[2]+W*.18}else{let G=e.hasOcean?(y-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(y+.62)/1.4,W=Math.max(0,Math.min(1,G));if(W<.32){let D=W/.32;L=rt(e.lowColor[0],e.midColor[0],D),F=rt(e.lowColor[1],e.midColor[1],D),_=rt(e.lowColor[2],e.midColor[2],D)}else if(W<.7){let D=(W-.32)/.38;L=rt(e.midColor[0],e.highColor[0],D),F=rt(e.midColor[1],e.highColor[1],D),_=rt(e.midColor[2],e.highColor[2],D)}else{let D=(W-.7)/.3;L=rt(e.highColor[0],e.peakColor[0],D),F=rt(e.highColor[1],e.peakColor[1],D),_=rt(e.highColor[2],e.peakColor[2],D)}let ee=.78+.36*Math.max(0,Math.min(1,.5+M*3.8))+.14*ua(i*110,r*165,n*110,l+521);L*=ee,F*=ee,_*=ee}return I>.01&&e.hasOcean&&(L=rt(L,.86,I*.85),F=rt(F,.91,I*.85),_=rt(_,.96,I*.85)),{features:v+T,relief:w,regionalHeight:k,elevationKm:y*e.maxElevation,normalized:y,rawNormalized:N,color:[Math.max(0,Math.min(1,L)),Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,_))],isOcean:R}}var Oo=`
  vec4 terrainHash(uvec4 n) {
    n = (n ^ (n >> 13u)) * 1274126177u;
    return vec4(n ^ (n >> 16u)) * (1.0 / 4294967296.0);
  }
  float terrainNoise(vec3 p, uint seed) {
    uvec3 i = uvec3(ivec3(floor(p)));
    uint h = i.x * 374761393u + i.y * 668265263u + i.z * 2147483647u + seed * 1597334677u;
    uvec4 xy = h + uvec4(0u, 374761393u, 668265263u, 1043026656u);
    vec3 f = fract(p);
    vec3 t = f*f*f * (f * (f * 6.0 - 15.0) + 10.0);
    vec4 z = mix(terrainHash(xy), terrainHash(xy + 2147483647u), t.z);
    vec2 y = mix(z.xy, z.zw, t.y);
    return mix(y.x, y.y, t.x) * 2.0 - 1.0;
  }
  float terrainFbm(vec3 p, uint seed, int count) {
    float sum = 0.0, weight = 1.0, norm = 0.0;
    for (int i = 0; i < count; ++i) {
      sum += weight * terrainNoise(p, seed + uint(i) * 31u);
      norm += weight;
      weight *= 0.5;
      p *= 2.08;
    }
    return sum / norm;
  }
  float terrainRidges(vec3 p, uint seed, int count) {
    float sum = 0.0, amp = 1.0, weight = 1.0, norm = 0.0;
    for (int i = 0; i < count; ++i) {
      float n = terrainNoise(p, seed + uint(i) * 53u);
      float r = max(0.0, 1.0 - sqrt(n * n + 0.012));
      r *= r * weight;
      weight = min(1.0, r * 1.8);
      sum += r * amp;
      norm += amp;
      p *= 2.12;
      amp *= 0.48;
    }
    return sum / norm * 2.0 - 1.0;
  }
  float regionalTerrain(vec3 d, uint s, float sharp, float sea, float features, out float relief) {
    float continents = terrainFbm(d * 1.9, s + 11u, 4);
    float mountain = clamp((continents + 0.18) * 1.3, 0.0, 1.0);
    float ranges = clamp((continents + 0.05) * 2.2, 0.0, 1.0);
    float w1 = terrainFbm(d * 1.3, s + 611u, 2);
    float w2 = terrainFbm(d * 1.3 + vec3(3.7,-1.9,0.8), s + 613u, 2);
    float belt = terrainRidges(d * 2.6 + vec3(w1*0.9,w2*0.9,-w1*0.6), s + 601u, 3);
    float crest = pow(max(0.0, (belt - 0.05) / 0.95), 2.0 + sharp * 1.6);
    float base = continents * 0.58 + features + crest * ranges * (0.34 + 0.3 * sharp)
      + terrainRidges(d * 4.8, s + 101u, 5) * (0.34 + sharp * 0.28) * mountain
      + terrainRidges(d * 26.0, s + 307u, 2) * 0.11 * (0.45 + 0.55 * mountain);
    vec3 p = vec3(0.8*d.y - 0.6*d.z, 0.8*d.x + 0.36*d.y + 0.48*d.z, 0.6*d.x - 0.48*d.y - 0.64*d.z)
      + vec3(1.0,-0.7,0.4) * (terrainFbm(d * 37.0, s + 433u, 3) * 0.018);
    relief = 0.0;
    ${Ka.map(([o,e],t)=>`{
      float n = terrainNoise(p * ${o}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var wt=120,ja=4219,$o=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],Uo=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],qo=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],Qa={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function Wo(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function Ya(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function Lt(o){let e=Wo(o.x,o.y,o.z,901),t=qe(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let r=0;r<i;r++){let n,l,c;if(a&&r===0)l=ja,n="G",c="Eridani-122";else if(a&&r===1)l=88401,n="BH",c="Gargantua-X1";else if(a&&r===2)l=77319,n="NS",c="Vela Pulsar-7";else if(a&&r===3)l=55210,n="O",c="Rigel Hyperion";else if(a&&r===4)l=66104,n="WD",c="Sirius-B Remnant";else if(a&&r===5)l=33928,n="RG",c="Antares-904";else{l=Wo(o.x,o.y,o.z,r*31+101);let M=t();M<.08?n="BH":M<.14?n="NS":M<.21?n="WD":M<.28?n="RG":M<.36?n="O":M<.45?n="B":M<.55?n="A":M<.67?n="F":M<.8?n="G":M<.91?n="K":n="M";let k=Math.floor(100+t()*899);n==="BH"?c=`${Uo[Math.floor(t()*Uo.length)]}-${k%99}`:n==="NS"?c=`${qo[Math.floor(t()*qo.length)]}-${k%99}`:c=`${$o[Math.floor(t()*$o.length)]}-${k}`}let h=r/i*Math.PI*2+(t()-.5)*.45,u=a&&r===0?0:12+Math.pow(t(),.72)*(wt*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,v=a&&r===0?0:(t()-.5)*(wt*.28),m=[o.x*wt+d,o.y*wt+v,o.z*wt+p],g=Qa[n],x=g.massRange[0]+t()*(g.massRange[1]-g.massRange[0]),C=n==="BH"?5:n==="NS"?4:6+r%3,T=2+r%2,f=2,S=n==="WD"?1:2,w=n==="G"||n==="F"||n==="K"||n==="BH"&&r%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${r}`,seed:l,name:c,sector:{...o},galacticPosLy:m,spectralClass:n,classificationLabel:g.label,colorHex:g.colorHex,coronaColorHex:g.coronaColorHex,isBlackHole:n==="BH",isPulsar:n==="NS",planetCount:C,dwarfCount:T,cometCount:f,asteroidBeltCount:S,hasHabitableWorld:w,solarMasses:Number(x.toFixed(2))})}return s}function pa(){return Lt({x:0,y:0,z:0})[0]}var Ko=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],Xa=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],Za=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],Ja=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],eo=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function aa(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,r=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:r?-.28:-1,hasOcean:r,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function ui(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function Kt(o){let e=null,t;typeof o=="number"?(t=o,t===ja&&(e=pa())):(e=o,t=o.seed);let a=qe(t),s,i,r,n,l;if(e)s=e.spectralClass,i=e.name,r={...e.sector},n=[...e.galacticPosLy],l=e.id;else{let b=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=b[Math.floor(a()*b.length)];let y=Ko[Math.floor(a()*Ko.length)],N=Math.floor(100+a()*899);i=`${y}-${N}`,r={x:0,y:0,z:0},n=[0,0,0],l=`sys-seed-${t}`}let c=Qa[s],h=s==="BH",u=s==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,v=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),m=h?d*9.8:u?d*9.5:d*3.6,g={name:h?`${i} Singularity`:u?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:m,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:v,luminosity:c.luminosity},x=ui(s),C=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],T=[.22,.55,.69,.41,.64,.85,.34,1.12],f=[];for(let b=0;b<x.length;b++){let y=x[b],N=Xa[b%Xa.length],R=N[Math.floor(a()*N.length)],B=`planet-${b}`,I=975+a()*325,L=8.6+a()*2.4;y==="volcanic"?(I=775+a()*188,L=7.4+a()*1.8):y==="terrestrial"?(I=1350+a()*275,L=9.81):y==="ocean_archipelago"?(I=1200+a()*238,L=9.2):y==="emerald_jungle"?(I=1450+a()*275,L=10.6):y==="arid_canyon"?(I=1025+a()*225,L=6.4+a()*1.4):y==="gas_giant"?(I=3200+a()*600,L=22.5):y==="ringed_ice_giant"?(I=2650+a()*475,L=16.4):y==="cryogenic"?(I=1050+a()*262,L=7.8+a()*1.5):y==="barren_crater"&&(I=850+a()*200,L=4.6+a()*1.1);let F=L/1e3*I*I,_=C[b]*(.96+a()*.08),G=b===1?.012:.018+a()*.045,W=(a()-.5)*.055,q=b===1?.55:T[b]+(a()-.5)*.08,ee=Math.sqrt(g.mu/_),D=2*Math.PI*_/ee,me=Math.max(I*9.5,_*.068),K=aa(y,a,I,t+(b+1)*7919),te={enabled:y==="gas_giant"||y==="ringed_ice_giant"||y==="emerald_jungle"&&a()>.3||y==="cryogenic"&&a()>.4,innerRadius:y==="ringed_ice_giant"?1.35:1.44,outerRadius:y==="gas_giant"?2.65:y==="ringed_ice_giant"?2.45:2.05,tiltRad:y==="gas_giant"?.36:y==="ringed_ice_giant"?.48:.24,colorInner:y==="gas_giant"?"#e2caa3":y==="ringed_ice_giant"?"#92dcff":y==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:y==="gas_giant"?"#8c7254":y==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:y==="gas_giant"?.82:y==="ringed_ice_giant"?.76:.48};if(f.push({id:B,name:R,category:"planet",biome:y,landable:K.landable,radius:I,mu:F,surfaceGravity:L,soiRadius:me,orbitRadius:_,orbitEccentricity:G,orbitInclination:W,orbitPhase0:q,orbitalSpeed:ee,orbitalPeriod:D,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:K.atmosphere,rings:te,terrain:K.terrain}),b===1||y==="gas_giant"||y==="ringed_ice_giant"){let ve=f.length,Me=Xa[5],Ke=Me[ve%Me.length],Xe=b===1?"barren_crater":y==="gas_giant"?"volcanic":"cryogenic",Oe=b===1?385+a()*80:525+a()*120,st=Xe==="barren_crater"?2.2:4.1,Mt=st/1e3*Oe*Oe,P=b===1?I*4.2:I*3.9,O=Math.sqrt(F/P),re=2*Math.PI*P/O,X=aa(Xe,a,Oe,t+ve*13001);f.push({id:`moon-${B}`,name:Ke,category:"moon",biome:Xe,landable:!0,radius:Oe,mu:Mt,surfaceGravity:st,soiRadius:Oe*4.8,orbitRadius:P,orbitEccentricity:.015,orbitInclination:.055,orbitPhase0:b===1?2.05:1.15,orbitalSpeed:O,orbitalPeriod:re,rotationPeriod:re,axialTilt:.05,parentId:B,atmosphere:X.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:X.terrain})}}let S=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&S.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let w=2;for(let b=0;b<w;b++){let y=eo[(Math.floor(a()*eo.length)+b*3)%eo.length],N=70+a()*55,R=.85+a()*.7,B=R/1e3*N*N,I=226500+b*14400+(a()-.5)*5400,L=Math.sqrt(g.mu/I),F=2*Math.PI*I/L,_=aa("metallic_asteroid",a,N,t+(b+1)*31337);f.push({id:`asteroid-${b}`,name:y,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:N,mu:B,surfaceGravity:R,soiRadius:Math.max(N*14,1800),orbitRadius:I,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.14,orbitPhase0:.45+b*2.4+a()*.4,orbitalSpeed:L,orbitalPeriod:F,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:_.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:_.terrain})}let M=e?.dwarfCount??2;for(let b=0;b<M;b++){let y=Za[(Math.floor(a()*Za.length)+b*2)%Za.length],N=240+a()*120,R=1.4+a()*.9,B=R/1e3*N*N,I=624e3+b*72e3+a()*24e3,L=Math.sqrt(g.mu/I),F=2*Math.PI*I/L,_=aa("dwarf_ice",a,N,t+(b+1)*44221);f.push({id:`dwarf-${b}`,name:y,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:N,mu:B,surfaceGravity:R,soiRadius:Math.max(N*11,3750),orbitRadius:I,orbitEccentricity:.13+a()*.12,orbitInclination:(b%2===0?1:-1)*(.14+a()*.1),orbitPhase0:.8+b*2.1+a()*.4,orbitalSpeed:L,orbitalPeriod:F,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:_.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:_.terrain})}let k=e?.cometCount??2;for(let b=0;b<k;b++){let y=Ja[(Math.floor(a()*Ja.length)+b*3)%Ja.length],N=80+a()*35,R=.72+a()*.35,B=R/1e3*N*N,I=312e3+b*126e3+a()*36e3,L=.52+a()*.14,F=Math.sqrt(g.mu/I),_=2*Math.PI*I/F,G=aa("comet_nucleus",a,N,t+(b+1)*65537);f.push({id:`comet-${b}`,name:y,category:"comet",biome:"comet_nucleus",landable:!0,radius:N,mu:B,surfaceGravity:R,soiRadius:Math.max(N*16,2200),orbitRadius:I,orbitEccentricity:L,orbitInclination:(b%2===0?1:-1)*(.18+a()*.14),orbitPhase0:b===0?.38:2.35+a()*.6,orbitalSpeed:F,orbitalPeriod:_,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:G.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:G.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:b===0?"#4be0ff":"#74c6ff",dustColorHex:b===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:i,sector:r,galacticPosLy:n,star:g,planets:f,asteroidBelts:S}}function dt(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),r=o.orbitEccentricity,n=i+r*Math.sin(i);for(let b=0;b<8;b++){let y=n-r*Math.sin(n)-i,N=1-r*Math.cos(n);n-=y/Math.max(1e-6,N)}let l=Math.cos(n),c=Math.sin(n),h=o.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-r*r)),d=h*(l-r),p=u*c,v=Math.cos(o.orbitInclination),m=Math.sin(o.orbitInclination),g=d,x=p*m,C=p*v,T=a/Math.max(1e-6,1-r*l),f=-h*c*T,S=u*l*T,w=f,M=S*m,k=S*v;if(o.parentId){let b=e.find(y=>y.id===o.parentId);if(b){let y=dt(b,e,t);g+=y.position[0],x+=y.position[1],C+=y.position[2],w+=y.velocity[0],M+=y.velocity[1],k+=y.velocity[2]}}return{position:[g,x,C],velocity:[w,M,k]}}function zt(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),r=Math.cos(s*.5),n=Math.sin(a*.5),l=Math.cos(a*.5);return[-i*n,r*n,i*l,r*l]}function jo(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],r=e[0],n=e[1],l=e[2],c=2*(a*l-s*n),h=2*(s*r-t*l),u=2*(t*n-a*r);return[r+i*c+(a*u-s*h),n+i*h+(s*c-t*u),l+i*u+(t*h-a*c)]}function Pt(o,e,t){return jo(zt(o,e),t)}function St(o,e,t){let a=zt(o,e);return jo([-a[0],-a[1],-a[2],a[3]],t)}var Dt={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},pi={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},mi={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},fi={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},vi={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},gi={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},ma={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Nt(o){let e=pi[o.hull],t=mi[o.engine],a=fi[o.wings],s=vi[o.gear],i=gi[o.utility],r=e.dryMass+t.mass+a.mass+s.mass+i.mass,n=e.fuelCap+i.fuelBonus,l=r+n,c=t.isp+i.ispBonus,h=9.80665,u=c*h*Math.log(l/r),d=t.thrustKN/(l*h);return{dryMassTons:Number(r.toFixed(1)),fuelCapacityTons:Number(n.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Pe(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function We(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function Le(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function oe(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function bt(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function ot(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function ie(o){let e=Pe(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function Vt(o,e,t){let a=null,s=null,i=null;for(let r of e.planets){let n=dt(r,e.planets,t),l=Pe(We(o,n.position)),c={body:r,bodyPos:n.position,bodyVel:n.velocity,distanceKm:l};(!i||l<i.distanceKm)&&(i=c),l<=r.soiRadius&&(r.parentId?(!a||l<a.distanceKm)&&(a=c):(!s||l<s.distanceKm)&&(s=c))}return a||s||i}function Qo(o,e,t,a){let s=Math.max(1e-6,Pe(o)),i=Pe(e),n=.5*(i*i)-t/s,l=ot(o,e),c=Pe(l),h=ot(e,l),u=[h[0]/t-o[0]/s,h[1]/t-o[1]/s,h[2]/t-o[2]/s],d=Pe(u),p=n>=0||d>=.999,v=Math.abs(n)>1e-9?-t/(2*n):1e9,m=c*c/t,g=m/(1+d),x=p?1/0:m/Math.max(1e-5,1-d),C=g-a,T=p?1/0:x-a,f=!p&&v>0?2*Math.PI*Math.sqrt(v*v*v/t):1/0,S=Math.sqrt(2*t/s)*1e3,w=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:v,eccentricity:d,apoapsisKm:T,periapsisKm:C,orbitalPeriodS:f,speedMs:i*1e3,escapeSpeedMs:S,circularSpeedMs:w,isEscaping:p}}function fa(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function oa(o,e,t=6){let a=_t(e,o.terrain,t);return o.radius+a.elevationKm}function kt(o,e){let t=ie(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=ie(ot(a,t)),i=ot(t,s),r=Math.min(18e-5,.008/o.radius),n=oa(o,t,7),l=ie(Le(t,oe(s,r))),c=ie(Le(t,oe(i,r))),h=oa(o,l,7),u=oa(o,c,7),d=oe(t,n),p=oe(l,h),v=oe(c,u),m=We(p,d),g=We(v,d),x=ie(ot(m,g));bt(x,t)<0&&(x=oe(x,-1));let C=Math.max(-1,Math.min(1,bt(x,t))),T=Math.acos(C)*180/Math.PI;return{normal:x,slopeDeg:T,surfaceRadiusKm:n}}function Yo(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Xo(o,e){return!o&&e>=4}function to(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function va(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,r=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,r*.75)}}function Zo(o,e,t,a=.36){let s=dt(o,e,t),i=o.radius*(1+a),r=ie(oe(s.position,-1)),l=ie(ot([0,1,0],r)),c=ie([r[0]*.62+l[0]*.72+0,.26,r[2]*.62+l[2]*.72]),h=ie(ot([0,1,0],c)),u=Math.sqrt(o.mu/i),d=Le(s.position,oe(c,i)),p=Le(s.velocity,oe(h,u));return{position:d,velocity:p,forward:h,up:c}}function Jo(o,e,t){let a=dt(o,e,t),s=ie(oe(a.position,-1)),i=ie(ot([0,1,0],s)),r=ie([s[0]*.15+i[0]*.99,s[1]*.15+i[1]*.99,s[2]*.15+i[2]*.99]),n=o.radius*4,l=Le(a.position,oe(r,n)),c=null,h=1/0;for(let C of e){if(C.id===o.id||C.category!=="planet")continue;let T=Pe(We(dt(C,e,t).position,a.position));T<h&&(h=T,c=C)}let u=ie(We(a.position,l)),d=u;if(c){let C=dt(c,e,t).position,T=ie(We(C,l));d=ie(Le(oe(u,.72),oe(T,.28)))}let p=ie(ot([0,1,0],r)),v=Math.sqrt(o.mu/n),m=Le(a.velocity,oe(p,v)),g=[0,1,0],x=ie(We(g,oe(d,bt(g,d))));return{position:l,velocity:m,forward:d,up:x,secondaryId:c?c.id:null}}function es(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=ie([a*.85,s,a*.52]),r=ie(ot([0,1,0],i)),n=Math.sqrt(o.mu/e),l=ie(oe(i,-1)),c=ie(ot(l,ot([0,1,0],l))),h=ie([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=ie(ot(h,ot([0,1,0],h)));return{position:oe(i,e),velocity:oe(r,n),forward:h,up:u}}function vt(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function ts(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),r=Math.min(i,34,Math.max(10,t*.42)),n=Math.min(8.5,r*.28),l=a<s,c=a<r,h=1-vt(i,s,a),u=1-vt(n,r,a),d=1-vt(2.6,7.5,a),p=1-vt(2.2,6.5,a),v=1-vt(1,3.2,a),m=1-vt(.06,.18,a),g=1-vt(5.5,14,a),x=1-vt(4,10.5,a),C=1-vt(.08,.22,a);return{mesoActive:l,microActive:c,mesoWeight:h,microWeight:u,rockFade:p,treeFade:d,shadowFade:v,grassFade:m,farTreeFade:g,farRockFade:x,farGrassFade:C}}function as(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-vt(.29,.48,t)}function Tt(o){return Math.max(0,Math.min(1,o))}function lt(o,e,t){return o+(e-o)*t}function ga(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let r=t/Math.max(20,a),n=Math.pow(Math.max(.02,e),.72)*(.65+r*3.1),l=Math.max(.06,Math.min(3.8,n)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-vt(.18,.92,l),u=vt(1.15,2.85,l),[d,p,v]=s,[m,g,x]=i,C=lt(.56,.14,h)*lt(1,1.24,u),T=[Tt(lt(d*.42,d*.54+m*.18,u)*C),Tt(lt(p*.58,p*.76+g*.14,u)*C),Tt(lt(v*.92,v*.82+x*.16,u)*C)],f=lt(.86,.42,h)*lt(1,1.18,u),S=[Tt(lt(d*.62,d*.55+m*.34,u)*f),Tt(lt(p*.82,p*.78+g*.24,u)*f),Tt(lt(v*.98,v*.72+x*.22,u)*f)],w=lt(.16,.54,u)+h*.18,M=lt(.95,.68,h)*lt(1,1.15,u),k=[Tt(lt(d*.86+.12,m*1.05,w)*M),Tt(lt(p*.92+.14,g*.98,w)*M),Tt(lt(v*.98+.16,x*.86,w)*M)],b=lt(lt(4.6,7.6,h),2.1,u),y=Tt(lt(.98,.44,h)+u*.02),N=Tt(h*.62),R=Math.max(.28,Math.min(2.6,.45+l*.72)),B=Math.max(.14,Math.min(2.4,.24+l*.68)),I=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:T,midSkyColor:S,horizonColor:k,horizonPower:b,zenithSkyOpacity:y,dayStarVisibilityMax:N,limbDensity:R,aerialHazeScale:B,sunsetStrength:I}}function os(o,e,t,a,s){if(a<=0||e>=a)return 1;let i=Math.max(0,e),r=Math.sqrt(1-(t/(t+i))**2),n=vt(-.21,-.025,o+r*.68);return 1-(1-vt(.15,1,i/a))*n*(1-s)}var yi=500;function ss(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(yi,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function sa(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),r=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,r-Math.max(3.4,(r-s)*.34)),topAlt:r}}function is(o,e,t,a,s){let i=s?s.baseAlt:5.2,r=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=r+.15?{mode:"planet",radiusKm:e+r,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+r,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var z=globalThis.THREE,At=`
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

  #ifndef TERRAIN_VERTEX
  // Recover the tangent gradient from one height evaluation, including at the poles.
  vec3 surfaceGradient(vec3 dir, float height) {
    vec3 dx = dFdx(dir);
    vec3 dy = dFdy(dir);
    vec3 rx = cross(dy, dir);
    vec3 ry = cross(dir, dx);
    float det = dot(dx, rx);
    return (rx * dFdx(height) + ry * dFdy(height)) * sign(det) / max(abs(det), 1e-12);
  }
  #endif

  uniform highp sampler3D uCloudNoise;
  vec4 cloudNoise(vec3 cells, float footprint) {
    float lod = log2(max(1.0, footprint * 8.0));
    return textureLod(uCloudNoise, cells / 8.0, lod) - 0.5;
  }

  vec3 windRotation(vec3 dir, float timeS) {
    float drift = timeS * 0.000018;
    float cd = cos(drift);
    float sd = sin(drift);
    return vec3(dir.x * cd - dir.z * sd, dir.y, dir.x * sd + dir.z * cd);
  }

  // Coverage, convection and high ice share the same wind field at every altitude.
  vec3 cloudWeather(vec3 p, float seed, float coverage, float footprint) {
    vec3 q = OCT_ROT * p * 2.8 + seed;
    vec3 flow = cloudNoise(q, footprint * 3.0).xyz;
    vec3 wind = p + cross(p, flow) * 0.18;
    vec3 frontDir = wind + cross(p, cloudNoise(wind * 7.0 + seed, footprint * 10.0).xyz) * 0.055;
    vec4 front = cloudNoise(OCT_ROT * frontDir * vec3(3.6, 10.0, 4.8) + seed, footprint * 13.0);
    vec4 banks = cloudNoise(frontDir * 23.0 + seed + front.xyz * 0.8, footprint * 38.0);
    vec4 cells = cloudNoise(OCT_ROT * p * 85.0 + banks.xyz * 1.3 + seed, footprint * 112.0);
    float convection = smoothstep(-0.19, 0.24, flow.g + banks.r * 0.48);
    float humidity = front.r * 0.76 + banks.g * 0.44 + cells.b * (0.18 + 0.16 * convection);
    float threshold = mix(0.30, -0.19, coverage);
    float cover = smoothstep(threshold - 0.14, threshold + 0.23, humidity);
    // Shear stretches fine ice into strands along the edges of fronts.
    float ice = smoothstep(-0.09, 0.27, front.b * 0.58 + banks.b * 0.50 - threshold);
    if (ice > 0.0) {
      vec3 shear = OCT_ROT * (frontDir + 0.025 * cross(p, banks.xyz) + 0.006 * cells.xyz);
      float streak = cloudNoise(shear * vec3(47.0, 163.0, 63.0), footprint * 202.0).g;
      ice *= smoothstep(-0.19, 0.33, streak * 0.79 + cells.g * 0.46 + banks.r * 0.32);
    }
    return vec3(cover, convection, ice);
  }

  float cloudTransmission(vec3 d, vec3 localSun, float layer, float time, float seed, float coverage, float footprint) {
    float sunHeight = max(0.0, dot(localSun, d));
    float offset = sqrt(sunHeight * sunHeight + layer * (2.0 + layer)) - sunHeight;
    vec3 shadowDir = normalize(d + localSun * offset);
    vec3 weather = cloudWeather(windRotation(shadowDir, time), seed * 0.25, coverage, footprint);
    float opacity = smoothstep(0.16, 0.74, weather.x);
    return (1.0 - opacity * 0.76) * (1.0 - 0.22 * weather.z);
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
`;function ao(o){let e=o.atmosphere,t=ga(e.enabled,e.surfacePressureAtm,e.height,o.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:o.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new z.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new z.Vector3(...t.horizonColor)},uRayleighColor:{value:new z.Vector3(...e.rayleighColor)},uMieColor:{value:new z.Vector3(...e.mieColor)}}}var oo=`
  uniform float uAtmoHeight;
  uniform float uScaleHeight;
  uniform float uOpticalDepth;
  uniform float uSunsetStrength;
  uniform vec3 uAtmoZenithCol;
  uniform vec3 uAtmoHorizonCol;
  uniform vec3 uRayleighColor;
  uniform vec3 uMieColor;

  vec2 sphereInterval(vec3 origin, vec3 ray, float radius) {
    float t = -dot(origin, ray);
    vec3 closest = origin + t * ray;
    float chord2 = radius * radius - dot(closest, closest);
    if (chord2 < 0.0) return vec2(1e9, -1e9);
    float halfChord = sqrt(chord2);
    return vec2(t - halfChord, t + halfChord);
  }

  // Approximate the column to space in scale heights. Below the horizontal,
  // sunlight traverses the denser tangent region before reaching the sample.
  vec2 sunColumn(float sun, float radius, float H, vec2 density) {
    vec2 curvature = vec2(0.63662, 0.63662 / 3.4) * H / radius;
    vec2 column = 2.0 * density / (abs(sun) + sqrt(sun * sun + 4.0 * curvature));
    if (sun < 0.0) {
      float tangent = radius * sqrt(max(0.0, 1.0 - sun * sun));
      float altitude = max(0.0, tangent - uPlanetRadius);
      vec2 tangentDensity = exp(-altitude / H * vec2(1.0, 3.4));
      column = 2.0 * tangentDensity * inversesqrt(curvature) - column;
    }
    return column;
  }

  // Integrate from the near end of the air column, not from the camera in space.
  // The same source and extinction apply up to a surface, a cloud, or the sky.
  vec3 scatterAir(vec3 start, vec3 ray, float distanceKm, int steps, out vec3 transmission) {
    float H = max(0.5, uScaleHeight * 0.68);
    float ds = distanceKm / float(steps);
    float mu = clamp(dot(ray, uSunDir), -1.0, 1.0);
    float phaseR = 0.75 * (1.0 + mu * mu);
    float phaseM = 0.20 + 0.065 / pow(1.045 - mu, 1.5);
    vec3 betaR = (0.012 + vec3(0.25, 0.27, 0.33) * uRayleighColor) * uOpticalDepth;
    float betaM = 0.072 * uOpticalDepth;
    vec3 radiance = vec3(0.0);
    transmission = vec3(1.0);
    for (int i = 0; i < steps; ++i) {
      vec3 p = start + ray * ((float(i) + 0.5) * ds);
      float r = length(p);
      float h = max(0.0, r - uPlanetRadius);
      float fade = 1.0 - smoothstep(0.72 * uAtmoHeight, uAtmoHeight, h);
      vec2 density = exp(-h / H * vec2(1.0, 3.4)) * fade;
      vec3 molecular = betaR * density.x;
      float aerosol = betaM * 3.4 * density.y;
      vec3 extinction = molecular + aerosol;

      // Curvature limits grazing air mass. High air stays lit beyond local sunset.
      float sun = dot(p, uSunDir) / r;
      float dip = sqrt(max(0.0, 1.0 - uPlanetRadius * uPlanetRadius / (r * r)));
      float lit = smoothstep(-0.045, 0.045, sun + dip);
      vec2 column = sunColumn(sun, r, H, density);
      vec3 sunlight = lit * exp(-betaR * column.x - betaM * column.y);
      sunlight *= mix(vec3(1.0, 0.52, 0.38), vec3(1.0), smoothstep(-0.13, 0.16, sun));
      vec3 source = (molecular * phaseR + aerosol * phaseM * uMieColor) / max(extinction, vec3(1e-6));
      float indirect = smoothstep(-0.14, 0.15, sun + 0.18 * dip);
      vec3 ambient = (0.075 * uAtmoZenithCol + 0.035 * uAtmoHorizonCol) * indirect;
      vec3 segment = exp(-extinction * ds / H);
      radiance += transmission * (1.0 - segment) * (source * sunlight * 0.64 + ambient);
      // Faint high-altitude emission is strongest along long tangential paths.
      float layer = (h / H - 2.6) * 1.6;
      float airglow = exp(-layer * layer) * fade * min(uOpticalDepth, 1.0) * (1.0 - indirect);
      radiance += transmission * mix(uRayleighColor, uAtmoHorizonCol, 0.4) * airglow * (0.00046 * ds / H);
      transmission *= segment;
    }
    return radiance;
  }

  vec3 throughAir(vec3 color, vec3 endpoint, vec3 ray, float distanceKm, int steps) {
    float path = min(distanceKm, sphereInterval(endpoint, -ray, uPlanetRadius + uAtmoHeight).y);
    if (path <= 0.0) return color;
    vec3 transmission;
    vec3 scatter = scatterAir(endpoint - ray * path, ray, path, steps, transmission);
    return color * transmission + scatter;
  }
`,rs=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function ns(o,e){let t=sa(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel),a=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:11;return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uSunColor:{value:new z.Color(16774370)},uPlanetCenter:{value:new z.Vector3},uPatchOrigin:{value:new z.Vector3},uPatchWorldOrigin:{value:new z.Vector3},...ao(o),uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uTerrainSeed:{value:o.terrain.seed>>>0},uRidgeSharpness:{value:o.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new z.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new z.Vector3(...o.terrain.lowColor)},uMidColor:{value:new z.Vector3(...o.terrain.midColor)},uHighColor:{value:new z.Vector3(...o.terrain.highColor)},uPeakColor:{value:new z.Vector3(...o.terrain.peakColor)},uRoughnessBase:{value:o.terrain.roughnessBase},uCoreColor:{value:new z.Vector3(...o.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:o.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new z.Vector3(0,1,0)},uDiscardUAxis:{value:new z.Vector3(1,0,0)},uDiscardVAxis:{value:new z.Vector3(0,0,1)},uDiscardCenterUV:{value:new z.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new z.Vector3(...e.detailMeans.grass)},uRockMean:{value:new z.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new z.Vector3(...e.detailMeans.soil)},uSandMean:{value:new z.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new z.Matrix3},uInvBodyMat:{value:new z.Matrix3}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aRawElev;
      attribute float aFeatures;
      varying float vFeatures;
      #ifdef NEAR_TERRAIN
        uniform mat3 uInvBodyMat;
        uniform vec3 uSunDir;
        uniform float uWeatherHeight;
        uniform float uCloudCoverage;
        uniform float uTime;
        uniform float uSeed;
        uniform int uBiome;
        uniform float uHasOcean;
        uniform float uOceanLevel;
        uniform float uMaxElev;
        ${rs}
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${At}
      #endif
      #ifdef TERRAIN_PATCH
        attribute vec4 aParent;
        attribute vec2 aParentElev;
        uniform float uPatchWeight;
        uniform vec3 uPatchOrigin;
        uniform vec3 uPatchWorldOrigin;
      #endif
      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vRawElev;

      uniform float uPlanetRadius;

      void main() {
        float r = length(position);
        vLocalDir = position / max(0.0001, r);
        vRawElev = aRawElev;
        vFeatures = aFeatures;
        vec3 n = normal;
        #ifdef TERRAIN_PATCH
          float offset = aParent.w * (1.0 - uPatchWeight);
          r += offset;
          // Subtract in body space before rotation, while the operands are still exact.
          vec3 relative = (position - uPatchOrigin) + vLocalDir * offset;
          vec4 wp = vec4(mat3(modelMatrix) * relative + uPatchWorldOrigin, 1.0);
          n = mix(aParent.xyz, n, uPatchWeight);
          vRawElev = mix(aParentElev.x, aRawElev, uPatchWeight);
          vFeatures = mix(aParentElev.y, aFeatures, uPatchWeight);
        #else
          vec4 wp = modelMatrix * vec4(position, 1.0);
        #endif
        #ifdef NEAR_TERRAIN
          // Only displace swells resolved by the near grid, tapering before its apron.
          if (uHasOcean > 0.5 && uBiome != 3 && vRawElev < uOceanLevel) {
            float wave = dot(sin(swellPhase(relative)), vec2(0.00009, 0.000055));
            wave *= smoothstep(0.0, 0.003, (uOceanLevel - vRawElev) * uMaxElev);
            wave *= (1.0 - seaIce(vLocalDir.y, vRawElev)) * (1.0 - smoothstep(0.035, 0.080, length(wp.xyz)));
            wp.xyz += mat3(modelMatrix) * vLocalDir * wave;
          }
          // Interpolate small local offsets, not planet-sized texture coordinates.
          vec3 anchor = floor(normalize(uPatchOrigin) * uPlanetRadius);
          vDetail = (vLocalDir * uPlanetRadius - anchor) * 54.0 + mod(anchor * 54.0, 100.0);
          vRegional = aRegional;
          float layer = max(0.0, uWeatherHeight - (r - uPlanetRadius)) / r;
          vCloudShadow = uCloudCoverage > 0.04 ? cloudTransmission(vLocalDir, uInvBodyMat * uSunDir,
            layer, uTime, uSeed, uCloudCoverage, 0.0) : 1.0;
        #endif
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * n);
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
      ${oo}
      uniform float uCloudCoverage;
      uniform float uTime;
      uniform float uSeed;
      uniform highp uint uTerrainSeed;
      uniform float uRidgeSharpness;
      uniform int uBiome;
      uniform float uHasOcean;
      uniform float uOceanLevel;
      uniform float uMaxElev;
      uniform vec3 uOceanColor;
      uniform vec3 uLowColor;
      uniform vec3 uMidColor;
      uniform vec3 uHighColor;
      uniform vec3 uPeakColor;
      uniform float uRoughnessBase;
      uniform vec3 uCoreColor;
      uniform float uCloudAltKm;
      uniform float uWeatherHeight;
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
      #ifdef TERRAIN_PATCH
        uniform vec3 uPatchWorldOrigin;
      #endif

      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vRawElev;
      varying float vFeatures;
      #ifdef NEAR_TERRAIN
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
          uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
        #endif
      #endif

      ${At}
      ${Oo}

      // sRGB texture samplers already return linear albedo.
      vec3 sampleTriplanarColor(sampler2D tex, vec3 p, vec3 blend) {
        vec3 cx = texture2D(tex, p.zy).rgb;
        vec3 cy = texture2D(tex, p.xz).rgb;
        vec3 cz = texture2D(tex, p.xy).rgb;
        return cx * blend.x + cy * blend.y + cz * blend.z;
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

      ${rs}

      // Cross seas in body space, projected onto the sphere without UV seams or a polar axis.
      vec3 oceanSlope(vec3 p, float pixelM, out float crest, out vec3 wash) {
        crest = 0.0;
        wash = vec3(0.0);
        if (pixelM >= 16.0) return vec3(0.0);
        vec2 swell = cos(swellPhase(p)) * vec2(0.00009, 0.000055);
        vec3 swellNoise = cloudNoise(p * 32.0 - vec3(0.17, 0.06, -0.12) * uTime + uSeed, pixelM * 0.032).xyz;
        vec3 slope = 6.283185 * (swell.x * swellA + swell.y * swellB) + swellNoise * 0.11;
        slope *= 1.0 - smoothstep(4.0, 16.0, pixelM);
        const mat3 directions = mat3(8.0, 3.0, -4.0, 5.0, -7.0, -8.0, 4.0, 10.0, 6.0);
        vec3 cycles = transpose(directions) * p;
        vec3 bend = vec3(uSeed) + swellNoise * 9.0;
        float frequency = 12.0;
        float speed = 2.65;
        float strength = 0.0075;
        for (int i = 0; i < 4; ++i) {
          // Filter by the projected pixel (including foreshortening), not camera altitude.
          float width = pixelM * frequency * 0.01;
          if (width >= 0.48) break;
          float weight = 1.0 - smoothstep(0.09, 0.48, width);
          vec3 flow = cloudNoise(p * (frequency * 8.0) - vec3(0.20, 0.08, -0.12) * (speed * uTime) + uSeed, width).xyz;
          vec3 phase = cycles * (6.283185 * frequency) - vec3(1.0, 1.12, 1.19) * (speed * uTime) + bend + flow * 7.0;
          vec3 peaks = sin(phase);
          vec3 gradient = cos(phase) * (1.0 + 0.48 * peaks);
          slope += (directions * (gradient * vec3(1.0, 0.65, 0.48)) + flow * 15.0) * (strength * weight);
          if (i < 2) crest += dot(peaks, vec3(0.24, 0.16, 0.10)) * weight;
          wash += (flow + peaks * 0.12) * weight;
          bend = peaks * 0.72 + flow * 6.0;
          frequency *= 4.0;
          speed *= 2.0;
          strength *= 0.89;
        }
        if (pixelM < 0.05) {
          vec3 ripples = cloudNoise(p * 16000.0 + vec3(-4.0, 0.8, 2.0) * uTime, pixelM * 16.0).xyz;
          slope += ripples * 0.16 * (1.0 - smoothstep(0.01, 0.05, pixelM));
        }
        return slope;
      }

      vec3 reflectedSky(vec3 up, vec3 ray, float day, float pixelM) {
        float altitude = clamp(dot(ray, up), 0.0, 1.0);
        float horizon = exp(-3.5 * altitude);
        float sunward = max(dot(ray, uSunDir), 0.0);
        vec3 sky = mix(uAtmoZenithCol * 0.63, uAtmoHorizonCol * 0.82, horizon);
        sky += uMieColor * pow(sunward, 12.0) * (0.14 + 0.38 * horizon);
        if (uCloudCoverage > 0.04 && pixelM < 18.0 && day > 0.0) {
          vec3 origin = up * (uPlanetRadius + uOceanLevel * uMaxElev);
          vec3 skyRay = safeNormalize(ray - up * min(0.0, dot(ray, up)), up);
          float path = sphereInterval(origin, skyRay, uPlanetRadius + uWeatherHeight).y;
          vec3 cloudDir = normalize(uInvBodyMat * (origin + skyRay * path));
          vec3 weather = cloudWeather(windRotation(cloudDir, uTime), uSeed * 0.25, uCloudCoverage, 0.002);
          float cloud = smoothstep(0.12, 0.8, weather.x) * (1.0 - smoothstep(2.0, 18.0, pixelM));
          sky = mix(sky, vec3(0.39, 0.43, 0.48) + uMieColor * sunward * 0.22, cloud * 0.76);
        }
        sky *= mix(vec3(1.0, 0.44, 0.24), vec3(1.0), smoothstep(-0.06, 0.25, dot(up, uSunDir)));
        return mix(vec3(0.002, 0.004, 0.010), sky, day);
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

        // Both scales stay anchored. Mip filtering removes subpixel detail, not the material.
        vec3 kmPos = d * uPlanetRadius + vec3(uSeed * 3.7, -uSeed * 2.9, uSeed * 4.1);
        float detailFade = 1.0 - smoothstep(0.35, 3.0, distToCam);
        float normalFade = 1.0 - smoothstep(0.2, 2.0, distToCam);
        float octFrac = 0.36;
        vec3 pLo = kmPos * 54.0;
        #ifdef NEAR_TERRAIN
          pLo = vDetail + mod(vec3(uSeed * 3.7, -uSeed * 2.9, uSeed * 4.1) * 54.0, 100.0);
        #endif
        vec3 pHi = kmPos * 5.7 + vec3(0.17, 0.53, 0.29);

        // ========================
        // GAS GIANT (4) & RINGED ICE GIANT (8)
        // ========================
        // Gas & ice giants: banded cloud tops above the deck, solid core revealed below it
        bool isGiant = (uBiome == 4 || uBiome == 8);
        vec3 gasColor = vec3(0.0);
        if (isGiant) {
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
          float twilight = exp(-pow(abs(ndl - 0.02) * 6.8, 2.0));
          float rim = pow(1.0 - max(0.0, dot(N, V)), 3.2) * smoothstep(-0.15, 0.45, ndl);

          vec3 lit = col * (uSunColor * diff * 1.45 + vec3(0.012, 0.016, 0.026));
          lit += uMieColor * twilight * 0.20 + uRayleighColor * rim * 0.56;
          gasColor = lit;
        }

        // ========================
        // SOLID LANDABLE WORLDS: ZERO-SHIFT MEAN-PRESERVING MACRO -> MICRO PBR
        // ========================
        vec3 climate = d + vec3(uSeed * 0.7, -uSeed * 0.4, uSeed * 0.5);
        float moisture = fbm3(climate * 3.8 + vec3(5.2, -3.1, 8.4)) * 0.5 + 0.5;
        float craterRim = smoothstep(0.002, 0.055, vFeatures);
        bool temperate = uBiome == 0 || uBiome == 6 || uBiome == 7;
        float footprint = length(fwidth(d));
        float coastNoise = fbm3(d * 34.0 + uSeed);
        #ifdef NEAR_TERRAIN
          // At metre spacing all regional bands are resolved by the grid.
          float hMacro = vRegional.x;
          float relief = vRegional.y;
        #else
          float relief;
          float hMacro = regionalTerrain(d, uTerrainSeed, uRidgeSharpness,
            uHasOcean > 0.5 ? uOceanLevel : -0.25, vFeatures, relief);
        #endif
        float rawElev = mix(vRawElev, hMacro, smoothstep(0.03, 0.16, distToCam));
        float elevGeo = rawElev;
        float ridgeVal = clamp(0.58 + relief * 6.0, 0.0, 1.0);
        vec3 sphereUp = normalize(uBodyMat * d);
        vec3 baseNormal = safeNormalize(vWorldNormal, sphereUp);
        vec3 slopes = surfaceGradient(d, hMacro) * (uMaxElev / uPlanetRadius);
        vec3 regionalN = normalize(sphereUp - uBodyMat * slopes * 1.35);
        // Subpixel ridges otherwise flash as fully sunlit facets along the terminator.
        float resolved = 1.0 - smoothstep(0.012, 0.20, footprint * uPlanetRadius);
        vec3 surfNormal = normalize(mix(baseNormal, regionalN, smoothstep(0.12, 1.5, distToCam) * mix(0.22, 1.0, resolved)));
        vec3 localSurfN = safeNormalize(uInvBodyMat * surfNormal, d);

        // True terrain slope (0 = level meadow, 1 = vertical cliff)
        float slope = clamp(1.0 - dot(surfNormal, sphereUp), 0.0, 1.0);
        float cliffMask = smoothstep(0.050, 0.20, slope);
        float talusMask = smoothstep(0.020, 0.10, slope) * (1.0 - cliffMask);

        float absLat = abs(d.y);
        float iceCap = seaIce(d.y, elevGeo);

        // Coastline & true bathymetry synced to unclamped CPU terrain height
        float oceanCut = uOceanLevel;
        float pixelM = 1000.0 * max(length(dFdx(vWorldPos)), length(dFdy(vWorldPos)));
        float depthSpanM = fwidth(rawElev) * uMaxElev * 1000.0;
        #ifdef TERRAIN_PATCH
          // Keep centimetre ripples precise even on planets thousands of km across.
          vec3 oceanPos = uInvBodyMat * (vWorldPos - uPatchWorldOrigin);
        #else
          vec3 oceanPos = d * (uPlanetRadius + oceanCut * uMaxElev);
        #endif
        float shoreM = abs(oceanCut - rawElev) * uMaxElev * 1000.0;
        if (uHasOcean > 0.5 && uBiome != 3 && shoreM < 1.0 && pixelM < 0.65) {
          vec3 surge = cloudNoise(oceanPos * 560.0 + vec3(0.12, 0.0, -0.18) * uTime, pixelM * 0.56).xyz;
          float runup = 0.14 * sin(uTime * 1.65 + surge.x * 4.0) + surge.y * 0.26;
          runup *= (1.0 - smoothstep(0.32, 1.0, shoreM)) * (1.0 - smoothstep(0.12, 0.65, pixelM));
          oceanCut += runup * (1.0 - iceCap) / max(1.0, 1000.0 * uMaxElev);
        }
        bool isOcean = (uHasOcean > 0.5) && (rawElev < oceanCut);
        float liquid = 0.0;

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
            float depthM = depth * uMaxElev * 1000.0;
            float crest = 0.0;
            vec3 wash = vec3(0.0);
            vec3 gradient = vec3(0.0);
            if (iceCap < 1.0) gradient = oceanSlope(oceanPos, pixelM, crest, wash);
            vec3 current = cloudNoise(d * 52.0 + uSeed, footprint * 52.0).xyz;
            current += cloudNoise(OCT_ROT * d * 470.0 + current, footprint * 550.0).xyz * 0.55;
            float chop = (1.0 + current.y * 0.55) * mix(0.42, 1.0, smoothstep(0.0, 4.0, depthM));
            gradient -= d * dot(d, gradient);
            N = normalize(sphereUp - uBodyMat * gradient * chop);

            // Regional shelf colour stays visible from space. Only the first few metres
            // transmit the bed, with red absorbed first and a longer path at oblique angles.
            float shelf = exp(-depth * (uBiome == 6 ? 33.0 : 67.0) * (1.0 + current.x * 0.78));
            float pathM = depthM * (1.4 - 0.4 * clamp(dot(N, V), 0.0, 1.0));
            vec3 transmittance = exp(-pathM * vec3(0.42, 0.16, 0.12) * (uBiome == 6 ? 0.62 : 1.0));
            vec3 seabedCol = uBiome == 6
              ? vec3(0.42, 0.38, 0.26)
              : uBiome == 1
              ? vec3(0.38, 0.24, 0.14)
              : uBiome == 2
              ? vec3(0.24, 0.34, 0.42)
              : vec3(0.26, 0.24, 0.18);
            vec3 deepWater = uOceanColor * vec3(0.15, 0.16, 0.23) + vec3(0.001, 0.004, 0.008);
            vec3 shallowScatter = uBiome == 6
              ? vec3(0.03, 0.38, 0.46)
              : uBiome == 7
              ? vec3(0.02, 0.30, 0.27)
              : uBiome == 1
              ? vec3(0.03, 0.28, 0.28)
              : uBiome == 2
              ? vec3(0.04, 0.24, 0.36)
              : vec3(0.02, 0.23, 0.32);

            vec3 reef = shallowScatter * vec3(0.35, 1.18, 0.86);
            albedo = mix(deepWater, reef, shelf * 0.92) * (1.0 + coastNoise * 0.48 + current.z * 0.46);
            float caustic = 1.0 - smoothstep(0.0, 0.16, abs(wash.x - wash.y + 0.35 * crest));
            caustic *= (1.0 - smoothstep(0.04, 0.36, pixelM)) * smoothstep(0.0, 0.5, dot(sphereUp, sunDir));
            albedo = mix(albedo, seabedCol * (0.68 + caustic * 0.35), transmittance);
            albedo *= 1.0 + 0.22 * crest + 0.10 * wash.y;

            // Breaking fronts travel towards decreasing depth. Suppress unresolved
            // bands instead of drawing a white contour around the globe.
            float foam = smoothstep(0.68, 0.98, crest) * smoothstep(-0.1, 0.5, wash.z) * 0.46;
            if (depthM < 5.0 && pixelM < 4.0 && iceCap < 1.0) {
              float front = sin(depthM * 3.6 + uTime * 1.65 + wash.y * 2.4);
              float breaker = smoothstep(0.48, 1.1, front + wash.z * 0.66 + crest * 0.38);
              breaker *= 1.0 - smoothstep(0.16, 0.85, depthSpanM);
              float edge = 1.0 - smoothstep(0.0, 0.52, depthM + wash.x * 0.29);
              float bubbles = smoothstep(-0.32, 0.32, wash.x + 0.14);
              foam += (edge + breaker * 0.74) * bubbles * (1.0 - smoothstep(0.4, 5.0, depthM));
              foam *= 1.0 - smoothstep(0.45, 4.0, pixelM);
            }
            foam = min(0.92, foam) * (1.0 - iceCap);
            albedo = mix(albedo, vec3(0.74, 0.86, 0.89), foam);
            liquid = (1.0 - foam) * (1.0 - iceCap);
            // Unresolved slopes broaden the sun glitter into a smooth orbital highlight.
            float unresolved = smoothstep(-2.0, 1.0, log2(max(0.001, pixelM) * 8.0));
            roughness = mix(0.155, 0.31 + current.y * 0.09, unresolved);
            roughness = mix(roughness, 0.60, foam);
            creviceAO = 1.0;

            // Polar sea ice sheets on terrestrial/cryo worlds
            if (iceCap > 0.0) {
              float iceMask = clamp(iceCap * (uBiome == 2 ? 0.95 : 0.88), 0.0, 1.0);
              albedo = mix(albedo, vec3(0.80, 0.87, 0.93), iceMask);
              roughness = mix(roughness, 0.32, iceMask);
              N = normalize(mix(N, surfNormal, iceCap));
            }
          }
        } else {
          float elevT = uHasOcean > 0.5
            ? clamp((elevGeo - oceanCut) / max(0.24, 0.88 - oceanCut), 0.0, 1.0)
            : clamp((elevGeo + 0.42) / 1.18, 0.0, 1.0);

          // The fine patch already resolves physical displacement. Add only sub-grid grain.
          vec3 microReliefN = localSurfN;
          float microClump = 1.0;
          if (normalFade > 0.01) {
            float clump = vnoise(kmPos * 7.5) + vnoise(kmPos * 22.0) * 0.46;
            microClump = 1.0 + 0.24 * clump * normalFade;
            vec3 grad = surfaceGradient(d, clump) / (uPlanetRadius * 12.0);
            microReliefN = safeNormalize(localSurfN - clamp(grad, -1.0, 1.0) * (0.1 * normalFade), localSurfN);
          }

          // Wet darkened coastal fringe right above the waterline (only on water worlds!)
          float wetShoreMask = (uHasOcean > 0.5 && uBiome != 3)
            ? smoothstep(0.022, 0.0, elevT) * (1.0 - cliffMask * 0.55)
            : 0.0;

          if (temperate) {
            float beachWidth = 0.012;
            float beach = (uHasOcean > 0.5) ? (1.0 - smoothstep(0.0, beachWidth, elevT)) * (1.0 - cliffMask) : 0.0;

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

            float kmFootprint = footprint * uPlanetRadius;
            float cover = fbm3(kmPos * 0.85 + uSeed) * (1.0 - smoothstep(0.14, 1.3, kmFootprint));
            float meadowVar = smoothstep(-0.27, 0.23, cover);
            pHi += cover * 0.54;
            pLo += cover * 1.8;
            vec3 macroLush = mix(meadowGreen, deepForest, smoothstep(0.30, 0.76, moisture));
            macroLush = mix(macroLush, sunlitGrass, meadowVar * 0.56);

            if (uBiome == 0) {
              float aridMask = smoothstep(0.56, 0.74, (1.0 - moisture) + (1.0 - absLat) * 0.12 + coastNoise * 0.24);
              macroLush = mix(macroLush, vec3(0.235, 0.15, 0.085), aridMask * 0.85);
            }

            // World-locked earthy clearings & hillside outcrops (consistent from orbit to landing!)
            float dirtClearing = smoothstep(0.56, 0.82, fbm3(kmPos * 1.45 + vec3(4.1, -1.7, 2.9)) * 0.5 + 0.5) * (1.0 - cliffMask);
            float rockyOutcrop = smoothstep(0.58, 0.80, fbm3(kmPos * 2.6 + vec3(-2.7, 5.1, 1.4)) * 0.5 + 0.5) * smoothstep(0.012, 0.068, slope);
            float soilMask = clamp(dirtClearing * 0.75 + talusMask * 0.68, 0.0, 0.85);
            float rockElev = smoothstep(0.42, 0.74, elevT);
            float totalRockMask = clamp(rockElev * 0.82 + cliffMask * 0.96 + rockyOutcrop * 0.85, 0.0, 1.0);
            totalRockMask *= 0.68;
            soilMask *= 0.56;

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
                #ifdef NEAR_TERRAIN
                  float grain = 1.0 - smoothstep(0.008, 0.085, distToCam);
                  vec3 fine = sampleTriplanarColor(uGrassAlbedo, pLo * 7.0, triBlend);
                  gComb = mix(gComb, fine, 0.68 * grain);
                #endif
                vec3 gRatio = pow(clamp(gComb / uGrassMean, vec3(0.32), vec3(2.05)), vec3(1.36));
                grassDetail = mix(vec3(1.0), gRatio, detailFade);
                if (normalFade > 0.01) {
                  triGrassN = sampleTriplanarNormal(uGrassNormal, pLo, microReliefN, triBlend, 0.42 * normalFade);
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
                  triSoilN = sampleTriplanarNormal(uSoilNormal, pLo * 0.92, microReliefN, triBlend, 0.44 * normalFade);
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
                  triRockN = sampleTriplanarNormal(uRockNormal, pLo * 0.85, microReliefN, triBlend, 0.48 * normalFade);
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
                  triSandN = sampleTriplanarNormal(uSandNormal, pLo * 0.88, microReliefN, triBlend, 0.42 * normalFade);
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
            creviceAO *= clamp(0.92 + relief * 5.4 + cover * 0.46, 0.50, 1.16);

            vec3 detailN = mix(triGrassN, triSoilN, soilMask);
            detailN = mix(detailN, triRockN, totalRockMask);
            detailN = mix(detailN, triSandN, beach * 0.90);
            N = normalize(mix(surfNormal, uBodyMat * detailN, normalFade * mix(0.92, 1.0, totalRockMask)));
            float grainScale = smoothstep(0.25, 1.8, distToCam) * (1.0 - smoothstep(0.04, 0.65, kmFootprint));
            if (grainScale > 0.0) {
              vec3 grain = sampleTriplanarColor(uGrassAlbedo, kmPos * 1.23 + cover * 0.4, triBlend);
              albedo *= mix(vec3(1.0), clamp(grain / uGrassMean, 0.6, 1.4), 0.38 * grainScale);
            }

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
            vec3 cLow = isGiant ? uCoreColor * 0.84 : mix(uLowColor, uMidColor, smoothstep(0.0, 0.44, elevT));
            vec3 cHigh = isGiant ? uCoreColor * 1.10 : mix(uHighColor, uPeakColor, smoothstep(0.46, 0.92, elevT));
            vec3 macroCol = isGiant
              ? mix(cLow, cHigh, fbm3(kmPos * 1.6 + uSeed) * 0.5 + 0.5)
              : mix(cLow, cHigh, smoothstep(0.28, 0.74, elevT));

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
            // Large-scale mineral mottling and iron-stained patches (world-locked, visible from orbit to landing)
            float mottle = fbm3(kmPos * 2.9 + vec3(2.0, -1.0, 4.0)) * 0.5 + 0.5;
            float stain = smoothstep(0.58, 0.82, fbm3(kmPos * 1.1 + vec3(-3.0, 2.0, 0.5)) * 0.5 + 0.5);
            vec3 mottleCol = mix(vec3(1.0), mix(vec3(0.86, 0.90, 0.96), vec3(1.10, 1.02, 0.94), mottle), 0.55);
            albedo = macroCol * detailRatio * microClump * mottleCol * mix(1.0, strata, cliffMask * 0.86);
            albedo = mix(albedo, albedo * vec3(1.18, 0.92, 0.78), stain * (1.0 - cliffMask) * 0.45);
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
        float saturation = temperate ? (isOcean ? 0.93 : 0.88) : 1.12;
        albedo = max(vec3(0.0), mix(vec3(dot(albedo, vec3(0.2126, 0.7152, 0.0722))), albedo, saturation));

        // Real-time cloud shadows projected onto planet terrain & oceans
        #ifdef NEAR_TERRAIN
          float cloudShadow = vCloudShadow;
        #else
          float cloudShadow = 1.0;
          if (uCloudCoverage > 0.04 && terminator > 0.01) {
            float height = (isOcean ? oceanCut : rawElev) * uMaxElev;
            float layer = max(0.0, uWeatherHeight - height) / (uPlanetRadius + height);
            cloudShadow = cloudTransmission(d, uInvBodyMat * sunDir, layer, uTime, uSeed, uCloudCoverage, footprint);
          }
        #endif
        #if defined(NEAR_TERRAIN) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          vec3 sc = (directionalShadowMatrix[0] * vec4(vWorldPos, 1.0)).xyz;
          float edge = max(abs(sc.x - 0.5), abs(sc.y - 0.5));
          if (edge < 0.5 && sc.z > 0.0 && sc.z < 1.0) {
            float lit = texture(directionalShadowMap[0], sc - vec3(0.0, 0.0, 0.00016));
            cloudShadow *= mix(0.14 + 0.86 * lit, 1.0, smoothstep(0.40, 0.50, edge));
          }
        #endif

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
        if (isOcean && uBiome != 3) {
          float vdh = sqrt(clamp(0.5 + 0.5 * dot(V, sunDir), 0.0, 1.0));
          float sunFresnel = 0.021 + 0.979 * pow(1.0 - vdh, 5.0);
          specStrength = mix(0.024, sunFresnel, liquid) * max(0.0, ndl);
        }
        float spec = ggxSpecular(N, V, sunDir, roughness) * specStrength * terminator * cloudShadow;
        if (!isOcean) spec *= max(0.0, ndl);

        // Physical Hemisphere Sky + Ground Bounce Ambient (driven by actual atmosphere thickness & gradient!)
        float hemiUp = clamp(dot(N, sphereUp) * 0.5 + 0.5, 0.0, 1.0);
        float daySkyFactor = smoothstep(-0.12, 0.28, ndlSphere);
        vec3 skyAmbCol = mix(uAtmoHorizonCol, uAtmoZenithCol * 1.4 + uRayleighColor * 0.35, 0.5);
        vec3 skyZenithAmb = skyAmbCol * (0.28 * daySkyFactor) * clamp(uOpticalDepth * 0.85, 0.06, 1.45);
        vec3 groundBounceAmb = albedo * 0.20 * daySkyFactor * clamp(uOpticalDepth * 0.8, 0.05, 1.25);
        vec3 hemiAmbient = mix(groundBounceAmb, skyZenithAmb, hemiUp);
        vec3 starlightAmb = vec3(0.005, 0.007, 0.012);

        vec3 color = albedo * creviceAO * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb);
        if (liquid > 0.0) {
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = 0.021 + 0.979 * pow(1.0 - ndv, 5.0);
          vec3 sky = reflectedSky(sphereUp, reflect(-V, N), daySkyFactor, pixelM);
          color = mix(color, sky, fresnel * liquid);
        }
        color += sunIrradiance * spec * 0.68 + emissive;
        if (isOcean && uBiome != 3) color *= 0.52;
        else if (temperate) color *= 0.51;

        // Subtle shoreline wet-sand AA feathering so coastlines never stair-step across coarse global triangles
        if (uHasOcean > 0.5 && uBiome != 3 && !isOcean) {
          float shoreFeather = 1.0 - smoothstep(0.0, temperate ? 0.002 : 0.008, abs(rawElev - oceanCut));
          if (shoreFeather > 0.01) {
            // Wet-sand shoreline lit with the same terms as the surrounding surface, so it fades with the land at night
            vec3 wetSandAlb = uBiome == 6 ? vec3(0.44, 0.38, 0.26) : vec3(0.28, 0.25, 0.18);
            vec3 wetSandLit = wetSandAlb * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb);
            color = mix(color, wetSandLit, shoreFeather * (temperate ? 0.18 : 0.36));
          }
        }

        if (uOpticalDepth > 0.0) {
          color = throughAir(color, vWorldPos - uPlanetCenter, -V, distToCam, 8);
        }
        if (isGiant) {
          // Below the cloud deck the solid core shows; above it the banded cloud tops remain
          float solidMix = 1.0 - smoothstep(max(uCloudAltKm, 1.0) * 0.55, max(uCloudAltKm, 1.0) * 1.05, uCamAltitudeKm);
          color = mix(gasColor, color, solidMix);
        }
        color = acesFilmic(color * 1.05);
        color = pow(max(vec3(1e-5), color), vec3(1.0 / 2.2));
        float dither8 = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(clamp(color + dither8, 0.0, 1.0), 1.0);
      }
    `,toneMapped:!1})}function ls(o){return new z.ShaderMaterial({uniforms:{uPlanetCenter:{value:new z.Vector3},uSunDir:{value:new z.Vector3(1,0,0)},...ao(o)},vertexShader:`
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
      varying vec3 vWorldPos;

      ${At}
      ${oo}

      void main() {
        #include <logdepthbuf_fragment>

        vec3 rd = normalize(vWorldPos - cameraPosition);
        vec3 origin = cameraPosition - uPlanetCenter;
        vec2 hit = sphereInterval(origin, rd, uPlanetRadius + uAtmoHeight);
        float near = max(hit.x, 0.0);
        if (hit.y <= near) discard;
        // Opaque terrain already masks this back face through the depth buffer.
        vec3 transmission;
        vec3 sky = scatterAir(origin + rd * near, rd, hit.y - near, 12, transmission);
        vec3 mapped = pow(acesFilmic(sky * 1.05), vec3(1.0 / 2.2));
        // Scattered radiance already includes extinction; only attenuate the background.
        gl_FragColor = vec4(mapped, 1.0 - transmission.g);
      }
    `,transparent:!0,depthWrite:!1,side:z.BackSide,blending:z.CustomBlending,blendEquation:z.AddEquation,blendSrc:z.OneFactor,blendDst:z.OneMinusSrcAlphaFactor,toneMapped:!1})}function cs(o,e){let t=sa(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uPlanetCenter:{value:new z.Vector3},...ao(o),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new z.Vector3(...o.atmosphere.cloudTint)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new z.Matrix3}},vertexShader:`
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

      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uTime;
      uniform float uCoverage;
      uniform vec3 uCloudTint;
      uniform float uSeed;
      uniform float uCloudBaseAlt;
      uniform float uCloudTopAlt;
      uniform mat3 uInvBodyMat;

      varying vec3 vWorldPos;

      ${At}

      ${oo}

      // Dual-lobe Henyey-Greenstein phase function (bright forward silver lining + soft backscatter)
      float cloudPhase(float cosTheta) {
        float g1 = 0.72;
        float g2 = -0.22;
        float p1 = (1.0 - g1 * g1) / pow(max(0.05, 1.0 + g1 * g1 - 2.0 * g1 * cosTheta), 1.5);
        float p2 = (1.0 - g2 * g2) / pow(max(0.05, 1.0 + g2 * g2 - 2.0 * g2 * cosTheta), 1.5);
        return mix(p2, p1, 0.72) * 0.26;
      }

      // Only coverage is spherical. Evaluate the billows in rotating 3D space,
      // so two rays through the same point always encounter the same cloud.
      float cloudDensity(vec3 p, float h, vec3 weather, float footprint) {
        if (h <= 0.0 || h >= 1.0 || (weather.x < 0.04 && (weather.z < 0.01 || h < 0.4))) return 0.0;
        vec3 cell = OCT_ROT * p * (1.25 / (uCloudTopAlt - uCloudBaseAlt)) + uSeed;
        vec4 low = cloudNoise(cell, 1.25 * footprint);
        float convection = weather.y;
        float top = 0.42 + 0.21 * weather.x + 0.37 * convection;
        float base = smoothstep(0.0, 0.24, h + low.g * 0.11);
        float crown = 1.0 - smoothstep(0.23, top, h + low.b * (0.07 + 0.18 * convection));
        float variation = mix(0.32, 1.0, convection) * (1.0 - 0.33 * smoothstep(0.04, 0.4, footprint));
        float shape = weather.x * 0.74 + (low.a * 0.38 + low.r * 0.32) * variation - 0.87 * (1.0 - base * crown);
        if (shape > -0.18 && footprint < 0.34) {
          vec3 q = OCT_ROT * cell * 3.3 + low.xyz * 0.85;
          vec4 detail = cloudNoise(q, footprint * 4.2);
          shape += (detail.a * 0.35 + detail.b * 0.24) * variation * (1.0 - smoothstep(0.06, 0.34, footprint));
          if (footprint < 0.12) {
            vec4 fine = cloudNoise(OCT_ROT * q * 3.6 + detail.xyz, footprint * 15.0);
            shape += (fine.a * 0.24 + fine.r * 0.14) * variation * (1.0 - smoothstep(0.03, 0.12, footprint));
          }
        }
        float water = smoothstep(0.10, 0.60, shape) * (0.60 + 0.40 * convection) * smoothstep(0.04, 0.26, weather.x);
        float iceHeight = (h - 0.74 + low.g * 0.14) * 6.5;
        float ice = weather.z * exp(-iceHeight * iceHeight) * max(0.0, 0.21 + low.r * 0.58);
        return (water + ice) * smoothstep(0.0, 0.12, min(h, 1.0 - h));
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 sunDir = normalize(uSunDir);
        vec3 camRel = cameraPosition - uPlanetCenter;
        float camRadialAlt = max(0.0, length(camRel) - uPlanetRadius);

        vec3 rd = normalize(vWorldPos - cameraPosition);
        float pixelAngle = max(length(dFdx(rd)), length(dFdy(rd)));
        float cloudBaseR = uPlanetRadius + uCloudBaseAlt;
        float thickness = uCloudTopAlt - uCloudBaseAlt;
        vec2 hitBase = sphereInterval(camRel, rd, cloudBaseR);
        vec2 hitTop = sphereInterval(camRel, rd, uPlanetRadius + uCloudTopAlt);
        float tStart = max(0.0, hitTop.x);
        float tEnd = hitTop.y;
        float range = thickness * 7.0;
        // Keep the sampling interval continuous as a grazing ray crosses the base.
        if (camRadialAlt < uCloudBaseAlt) {
          tStart = max(0.0, hitBase.y) * smoothstep(0.0, thickness * 0.20, uCloudBaseAlt - camRadialAlt);
        } else if (hitBase.x >= tStart && hitBase.y > tStart + range) {
          float cut = smoothstep(range, range * 2.0, hitBase.y - tStart);
          tEnd = min(tEnd, mix(tStart + range, hitBase.x, cut));
        }
        if (tEnd <= tStart) discard;

        // Only the path within the clouds is bounded. Empty space before the
        // first intersection must not change the opacity of a weather system.
        float marchLen = min(tEnd - tStart, range);
        float resolution = pixelAngle * (tStart + marchLen * 0.5) / thickness;
        float samples = 5.0 + 15.0 / (1.0 + resolution * 32.0);
        float steps = clamp(samples * sqrt(marchLen / thickness), 1.0, 36.0);
        vec3 localStart = windRotation(uInvBodyMat * (camRel + rd * tStart), uTime);
        vec3 localRay = windRotation(uInvBodyMat * rd, uTime);
        vec3 localSun = windRotation(uInvBodyMat * sunDir, uTime);
        float phase = cloudPhase(dot(rd, sunDir));
        phase = phase / (1.0 + 0.7 * phase);
        vec3 lightEnergy = vec3(0.0);
        float avgDist = 0.0;
        float alpha = 0.0;
        float previous = 0.0;
        float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        float oblique = smoothstep(1.7, 6.0, marchLen / thickness);
        for (int i = 0; i < 36; i++) {
          if (float(i) >= steps) break;
          float f = min(1.0, float(i + 1) / steps);
          float next = marchLen * f * (1.0 - 0.56 * oblique * (1.0 - f));
          float stepLen = next - previous;
          float shift = fract(jitter + float(i) * 0.618034) - 0.5;
          float t = previous + (0.5 + 0.26 * oblique * shift) * stepLen;
          previous = next;
          vec3 pos = localStart + localRay * t;
          float radius = length(pos);
          if (radius <= cloudBaseR) continue;
          vec3 up = pos / radius;
          float pixelKm = pixelAngle * (tStart + t);
          float filterKm = max(pixelKm, stepLen * 0.38 * oblique);
          vec3 weather = cloudWeather(up, uSeed, uCoverage, 1.5 * filterKm / radius);
          float h = (radius - cloudBaseR) / thickness;
          float footprint = max(filterKm, stepLen * 0.22) / thickness;
          float dens = cloudDensity(pos, h, weather, footprint);
          if (dens <= 0.001) continue;

          float sun = dot(up, localSun);
          float dip = sqrt(1.0 - uPlanetRadius * uPlanetRadius / (radius * radius));
          float lit = smoothstep(0.0, 0.15, sun + dip);
          vec3 offset = localSun * thickness;
          float shadow = cloudDensity(pos + offset * 0.08, h + sun * 0.08, weather, max(0.06, footprint))
            + 1.6 * cloudDensity(pos + offset * 0.32, h + sun * 0.32, weather, max(0.18, footprint));
          float day = smoothstep(-0.12, 0.32, sun);
          vec3 sunlight = mix(vec3(1.0, 0.32, 0.10), vec3(1.0, 0.97, 0.90), smoothstep(-0.05, 0.26, sun));
          float diffuse = 0.11 + 0.89 * exp(-1.22 * shadow);
          vec3 direct = sunlight * lit * diffuse * (0.07 + 0.45 * day + 0.32 * phase);
          vec3 ambient = mix(uAtmoZenithCol, uAtmoHorizonCol, 0.24) *
            (0.014 + day * (0.20 + h * 0.32));
          float fade = 1.0 - smoothstep(range * 0.68, range, t);
          float weight = (1.0 - alpha) * (1.0 - exp(-dens * stepLen * fade * 0.74));
          lightEnergy += weight * uCloudTint * (direct + ambient);
          avgDist += t * weight;
          alpha += weight;
          if (alpha > 0.985) break;
        }
        if (alpha < 0.005) discard;
        float distKm = tStart + avgDist / alpha;
        vec3 color = throughAir(lightEnergy / alpha, camRel + rd * distKm, rd, distKm, 6);
        vec3 mapped = pow(acesFilmic(color * 1.05), vec3(1.0 / 2.2));
        gl_FragColor = vec4(mapped, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,toneMapped:!1})}function ds(o){return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uPlanetCenter:{value:new z.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new z.Color(o.rings.colorInner)},uColorOuter:{value:new z.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity}},vertexShader:`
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

      ${At}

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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,toneMapped:!1})}function ya(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new z.Color(o.colorHex)},uCoronaColor:{value:new z.Color(o.coronaColorHex)}},vertexShader:`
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

      ${At}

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
    `,toneMapped:!1})}function ba(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new z.Color(o.colorHex)},uCoronaColor:{value:new z.Color(o.coronaColorHex)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function hs(o,e){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uThrottle:{value:0},uPressure:{value:0},uCoreColor:{value:new z.Color(o)},uOuterColor:{value:new z.Color(e)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function us(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function ps(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${At}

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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function ms(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${At}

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
    `,transparent:!0,depthWrite:!1,side:z.BackSide,blending:z.AdditiveBlending,toneMapped:!1})}function fs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function vs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function gs(){return new z.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function ys(){return new z.ShaderMaterial({uniforms:{uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function bs(o){let e=o.radius*1.48,t=o.radius*5.8;return new z.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new z.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new z.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${At}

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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function Ms(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new z.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new z.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${At}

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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function so(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function xs(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.FrontSide,blending:z.AdditiveBlending,toneMapped:!1})}function io(o,e=.78){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}var Qe=globalThis.THREE,ia=new Qe.Object3D;function bi(){let e=new Float32Array([-.5,0,0,.5,0,0,.5,0,1,-.5,0,0,.5,0,1,-.5,0,1,0,-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1]),t=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),a=new Qe.BufferGeometry;return a.setAttribute("position",new Qe.BufferAttribute(e,3)),a.setAttribute("uv",new Qe.BufferAttribute(t,2)),a}function Mi(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,r=-.0135+s*.0255;o.push(new Qe.Vector2(i,r))}let t=new Qe.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Ma=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;spearCount=280;spearData;jumpBurst=0;constructor(){this.group=new Qe.Group,this.group.visible=!1;let e=new Qe.CylinderGeometry(.036,.125,.46,40,1,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=ms(),this.outerTunnelMesh=new Qe.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Qe.CylinderGeometry(.017,.056,.38,36,1,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=ps(),this.innerTunnelMesh=new Qe.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=Mi();this.bowShockMat=fs(),this.bowShockMesh=new Qe.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new Qe.PlaneGeometry(.145,.145);this.apertureMat=vs(),this.apertureMesh=new Qe.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new Qe.PlaneGeometry(.088,.088);this.shockwaveMat=gs(),this.shockwaveMesh=new Qe.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let r=bi();this.spearMat=ys(),this.spearsMesh=new Qe.InstancedMesh(r,this.spearMat,this.spearCount),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.spearData=new Float32Array(this.spearCount*6);let n=[new Qe.Color("#7ceaff"),new Qe.Color("#00c8ff"),new Qe.Color("#4a7cff"),new Qe.Color("#9c4dff"),new Qe.Color("#ffcc6e"),new Qe.Color("#e6f8ff")];for(let l=0;l<this.spearCount;l++){let c=Math.random()*Math.PI*2,h=l<this.spearCount*.42,u=h?.0125+Math.pow(Math.random(),.85)*.022:.029+Math.pow(Math.random(),.75)*.072,d=-.3+Math.random()*.39,p=h?1.05+Math.random()*.85:.72+Math.random()*.78,v=h?34e-5+Math.random()*36e-5:46e-5+Math.random()*52e-5,m=.75+Math.random()*1.1;this.spearData[l*6]=Math.cos(c)*u,this.spearData[l*6+1]=Math.sin(c)*u,this.spearData[l*6+2]=d,this.spearData[l*6+3]=p,this.spearData[l*6+4]=v,this.spearData[l*6+5]=m;let g=Math.random(),x=g<.32?n[1]:g<.56?n[0]:g<.74?n[2]:g<.88?n[3]:g<.95?n[4]:n[5];this.spearsMesh.setColorAt(l,x)}this.spearsMesh.instanceColor&&(this.spearsMesh.instanceColor.needsUpdate=!0),this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let r=Math.max(t,this.jumpBurst*.85);if(!i||r<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let n=va(t,this.jumpBurst);this.outerTunnelMat.uniforms.uTime.value=s,this.outerTunnelMat.uniforms.uIntensity.value=n.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=s,this.innerTunnelMat.uniforms.uIntensity.value=n.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.outerTunnelMesh.rotation.z=s*.14,this.innerTunnelMesh.rotation.z=-s*.28,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=n.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=n.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),n.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=n.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=n.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+n.shockwaveProgress*.105;let d=.45+n.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(d)}else this.shockwaveMesh.visible=!1;let h=.004+n.spearLengthScale*.078,u=.08+Math.pow(t,1.35)*1+this.jumpBurst*.7;this.spearMat.uniforms.uOpacity.value=Math.min(.6,Math.pow(t,.85)*.62+this.jumpBurst*.4),this.spearMat.uniforms.uBurst.value=this.jumpBurst,ia.rotation.set(0,0,0);for(let d=0;d<this.spearCount;d++){let p=d*6,v=this.spearData[p],m=this.spearData[p+1],g=this.spearData[p+2]+u*this.spearData[p+3]*a;g>.1&&(g-=.4),this.spearData[p+2]=g;let x=this.spearData[p+4]*(.85+r*.45),C=h*this.spearData[p+5]*this.spearData[p+3];ia.position.set(v,m,g),ia.scale.set(x,x,C),ia.updateMatrix(),this.spearsMesh.setMatrixAt(d,ia.matrix)}this.spearsMesh.instanceMatrix.needsUpdate=!0}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var ht=globalThis.THREE,ro=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,xi=`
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
`,wi=`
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
`,Si=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,xa=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new ht.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new ht.Mesh(new ht.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new ht.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new ht.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:ro,fragmentShader:xi}),this.blurMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new ht.Vector2}},vertexShader:ro,fragmentShader:wi}),this.compMat=new ht.ShaderMaterial({...i,blending:ht.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:ro,fragmentShader:Si})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:ht.LinearFilter,magFilter:ht.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),r=Math.max(1,this.width>>2),n=Math.max(1,this.height>>2);this.sceneTex=new ht.FramebufferTexture(this.width,this.height),this.halfA=new ht.WebGLRenderTarget(s,i,a),this.halfB=new ht.WebGLRenderTarget(s,i,a),this.quarterA=new ht.WebGLRenderTarget(r,n,a),this.quarterB=new ht.WebGLRenderTarget(r,n,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var se=globalThis.THREE,wa=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new se.Group,this.group.rotation.z=.16;let t=new se.SphereGeometry(e.radius,64,48),a=new se.MeshBasicMaterial({color:0,toneMapped:!1}),s=new se.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new se.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=bs(e),this.diskMesh=new se.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let r=new se.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new se.Mesh(r,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let n=e.radius*8.4,l=new se.PlaneGeometry(n,n);this.lensMat=Ms(e),this.lensBillboard=new se.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=so("#66c8ff");let c=e.radius*10.5,h=new se.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new se.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new se.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Sa=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new se.Group,this.coreMat=ya(e);let t=new se.Mesh(new se.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=ba(e),this.coronaMesh=new se.Mesh(new se.PlaneGeometry(e.radius*10.5,e.radius*10.5),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new se.Group;let a=new se.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=so("#4ae4ff");let s=e.radius*18,i=new se.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let r=i.attributes.uv;for(let n=0;n<r.count;n++)r.setY(n,1-r.getY(n));this.northBeam=new se.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new se.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.quaternion.copy(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Ca=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new se.Vector3(0,1,0);antiSun=new se.Vector3;constructor(e,t){this.group=new se.Group,this.tailPivot=new se.Group,this.group.add(this.tailPivot),this.comaMat=xs(t.ionColorHex);let a=new se.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new se.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new se.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let r=i.attributes.uv;for(let d=0;d<r.count;d++)r.setY(d,1-r.getY(d));this.ionMat=io(t.ionColorHex,.92),this.ionMesh=new se.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let n=new se.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);n.translate(0,s*.34,0);let l=n.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new se.Mesh(n,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=s*.82,h=new se.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=io(t.dustColorHex,.76),this.dustMesh=new se.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Ta=class{group;instanced;angularRate;constructor(e,t=!1){this.group=new se.Group;let a=qe(e.seed),s=new se.IcosahedronGeometry(1,1),i=s.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),v=i.getY(d),m=i.getZ(d),g=.72+.44*Math.abs(Math.sin(p*4.3+v*3.1)*Math.cos(m*5.2));i.setXYZ(d,p*g,v*g*.78,m*g)}s.computeVertexNormals();let r=new se.MeshStandardMaterial({color:16777215,roughness:e.composition==="icy"?.46:e.composition==="metallic"?.52:.88,metalness:e.composition==="metallic"?.58:e.composition==="icy"?.08:.12,envMapIntensity:.45}),n=t?Math.min(200,e.count):e.count;this.instanced=new se.InstancedMesh(s,r,n),this.instanced.frustumCulled=!1;let l=new se.Object3D,c=new se.Color,h=e.outerRadiusKm-e.innerRadiusKm;for(let d=0;d<n;d++){let p=a()*Math.PI*2,v=e.innerRadiusKm+a()*h,m=(a()-.5)*e.thicknessKm;l.position.set(Math.cos(p)*v,m,Math.sin(p)*v),l.rotation.set(a()*Math.PI*2,a()*Math.PI*2,a()*Math.PI*2);let g=260+Math.pow(a(),2.6)*850;l.scale.set(g*(.75+a()*.55),g*(.55+a()*.45),g*(.75+a()*.55)),l.updateMatrix(),this.instanced.setMatrixAt(d,l.matrix);let x=.55+a()*.45;e.composition==="icy"?c.setRGB(.68*x,.82*x,.96*x):e.composition==="metallic"?c.setRGB(.64*x,.62*x,.58*x):c.setRGB(.56*x,.48*x,.42*x),this.instanced.setColorAt(d,c)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let u=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,u)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Pa=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),r=new se.Color,n=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],v=u.galacticPosLy[2]-e.galacticPosLy[2],m=Math.sqrt(d*d+p*p+v*v)||1;s[h*3]=d/m*n,s[h*3+1]=p/m*n,s[h*3+2]=v/m*n,r.set(u.isBlackHole?u.coronaColorHex:u.colorHex),i[h*3]=r.r,i[h*3+1]=r.g,i[h*3+2]=r.b}let l=new se.BufferGeometry;if(l.setAttribute("position",new se.BufferAttribute(s,3)),l.setAttribute("color",new se.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new se.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new se.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:se.AdditiveBlending});this.points=new se.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var V=globalThis.THREE;function fe(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ci(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new V.Vector3(i,0,0),uAxis:new V.Vector3(0,0,-i),vAxis:new V.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new V.Vector3(0,i,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new V.Vector3(0,0,s),uAxis:new V.Vector3(s,0,0),vAxis:new V.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function*ws(o,e){let t=!e&&o.category==="planet",a=t?o.landable?288:128:96,s=t?o.landable?192:88:64,i=new V.SphereGeometry(o.radius,a,s);yield;let r=i.attributes.position,n=new Float32Array(r.count),l=new Float32Array(r.count);for(let u=0;u<r.count;u++){let d=r.getX(u),p=r.getY(u),v=r.getZ(u),m=Math.sqrt(d*d+p*p+v*v)||1,g=d/m,x=p/m,C=v/m,T=_t([g,x,C],o.terrain,5),f=o.radius+T.elevationKm;r.setXYZ(u,g*f,x*f,C*f),n[u]=T.rawNormalized,l[u]=T.features,(u&255)===255&&(yield)}i.setAttribute("aRawElev",new V.BufferAttribute(n,1)),i.setAttribute("aFeatures",new V.BufferAttribute(l,1)),yield,i.computeVertexNormals();let c=i.attributes.normal,h=a+1;for(let u=0;u<=s;u++){let d=u*h,p=d+a,v=c.getX(d)+c.getX(p),m=c.getY(d)+c.getY(p),g=c.getZ(d)+c.getZ(p),x=Math.sqrt(v*v+m*m+g*g)||1;c.setXYZ(d,v/x,m/x,g/x),c.setXYZ(p,v/x,m/x,g/x)}return c.needsUpdate=!0,i}function Ss(o,e=1/0){do{let t=o.next();if(t.done)return t.value}while(performance.now()<e);return null}var Cs=.042,Ts=.054,Ps=.0048;function no(o,e){let t=o.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function Et(o,e,t,a,s,i,r,n){let l=a.getX(s),c=a.getY(s),h=a.getZ(s),u=a.getX(i)-l,d=a.getY(i)-c,p=a.getZ(i)-h,v=a.getX(r)-l,m=a.getY(r)-c,g=a.getZ(r)-h,x=e*g-t*m,C=t*v-o*g,T=o*m-e*v,f=u*x+d*C+p*T;if(Math.abs(f)<1e-12)return!1;let S=1/f,w=-l,M=-c,k=-h,b=(w*x+M*C+k*T)*S,y=M*p-k*d,N=k*u-w*p,R=w*d-M*u,B=(o*y+e*N+t*R)*S,I=1-b-B,L=(v*y+m*N+g*R)*S;if(L<=0)return!1;let F=Math.min(I,b,B);return F>n.minB&&(n.minB=F,n.t=L,n.i0=s,n.i1=i,n.i2=r,n.w0=I,n.w1=b,n.w2=B),F>=-1e-4}function Is(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,i=o.attributes.aFeatures,{i0:r,i1:n,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=o.attributes.aParent;p&&(t.parentOffset=p.getW(r)*c+p.getW(n)*h+p.getW(l)*u),t.rawElev=a.getX(r)*c+a.getX(n)*h+a.getX(l)*u,t.features=i.getX(r)*c+i.getX(n)*h+i.getX(l)*u;let v=s.getX(r)*c+s.getX(n)*h+s.getX(l)*u,m=s.getY(r)*c+s.getY(n)*h+s.getY(l)*u,g=s.getZ(r)*c+s.getZ(n)*h+s.getZ(l)*u,x=Math.sqrt(v*v+m*m+g*g)||1;t.nx=v/x,t.ny=m/x,t.nz=g/x}function Ti(o,e,t,a,s){let{widthSegments:i,heightSegments:r}=o.parameters,n=o.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*i)%i+i)%i,u=Math.max(0,Math.min(r-1,Math.floor(l/Math.PI*r))),d=i+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},v=!1;if(u<=1||u>=r-2){let m=Math.max(0,u-1),g=Math.min(r-1,u+1);for(let x=m;x<=g&&!v;x++)for(let C=0;C<i;C++){let T=x*d+C,f=T+1,S=T+d,w=S+1;if(Et(e,t,a,n,f,T,w,p)||Et(e,t,a,n,T,S,w,p)){v=!0;break}}}else{let m=[0,-1,1];for(let g=0;g<3&&!v;g++){let x=u+m[g];if(!(x<0||x>=r))for(let C=0;C<3;C++){let T=(h+m[C]+i)%i,f=x*d+T,S=f+1,w=f+d,M=w+1;if(Et(e,t,a,n,S,f,M,p)||Et(e,t,a,n,f,w,M,p)){v=!0;break}}}}return isFinite(p.minB)?(Is(o,p,s),!0):!1}function ks(o,e,t,a,s,i){let r=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(r<=.05)return!1;let n=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/r,l=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/r,c=((n-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),v=o.attributes.position,m=u+1,g={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},x=!1,C=[0,-1,1];for(let T=0;T<3&&!x;T++){let f=p+C[T];if(!(f<0||f>=u))for(let S=0;S<3;S++){let w=d+C[S];if(w<0||w>=u)continue;let M=f*m+w,k=M+1,b=M+m,y=b+1;if((w+f&1)===0?Et(t,a,s,v,M,k,b,g)||Et(t,a,s,v,k,y,b,g):Et(t,a,s,v,M,k,y,g)||Et(t,a,s,v,M,y,b,g)){x=!0;break}}}return isFinite(g.minB)?(Is(o,g,i),!0):!1}function Aa(o){let e=o.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),r=new Float32Array(t*3),n=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let v=0;v<h.count;v++){let m=(n+v)*3,g=(n+v)*2;a[m]=h.getX(v),a[m+1]=h.getY(v),a[m+2]=h.getZ(v),s[m]=u.getX(v),s[m+1]=u.getY(v),s[m+2]=u.getZ(v),d?(i[g]=d.getX(v),i[g+1]=d.getY(v)):(i[g]=.5,i[g+1]=.5),p?(r[m]=p.getX(v),r[m+1]=p.getY(v),r[m+2]=p.getZ(v)):(r[m]=1,r[m+1]=1,r[m+2]=1)}n+=h.count,c.dispose()}let l=new V.BufferGeometry;return l.setAttribute("position",new V.BufferAttribute(a,3)),l.setAttribute("normal",new V.BufferAttribute(s,3)),l.setAttribute("uv",new V.BufferAttribute(i,2)),l.setAttribute("color",new V.BufferAttribute(r,3)),l}function As(o,e,t,a,s){let i=new V.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let r=i.attributes.position,n=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){let h=r.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(r.getX(l))*.14;r.setZ(l,u+d);let p=a+(s-a)*h;n[l*3]=p,n[l*3+1]=p,n[l*3+2]=p}return i.setAttribute("color",new V.BufferAttribute(n,3)),i}function Rs(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new V.Vector3;for(let r=0;r<a.count;r++)i.set(a.getX(r),a.getY(r)-e,a.getZ(r)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(r,i.x,i.y,i.z);s.needsUpdate=!0}function Pi(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let s=new V.ConeGeometry(.3,1.05,6);s.translate(0,.52,0);let i=new V.ConeGeometry(.2,.68,5);i.rotateZ(.26),i.translate(.16,.32,.08);let r=new V.ConeGeometry(.16,.5,5);return r.rotateZ(-.22),r.rotateX(.18),r.translate(-.14,.24,-.06),Aa([s,i,r])}let e=[];if(o==="emerald_jungle"){let s=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],i=0;for(let n of s){for(let l=0;l<n.count;l++){let c=i+l/n.count*Math.PI*2,h=As(n.w,n.len,n.droop,n.aoB,n.aoT);h.rotateX(n.tilt),h.rotateY(c),h.translate(0,n.y,0),e.push(h)}i+=.52}let r=Aa(e);return Rs(r,.66,.45),r}let t=qe(378);for(let s=0;s<36;s++){let i=s/36,r=(1-i*.82)*(.52+t()*.18),n=As(r*.88,r,.018,.68+i*.28,1.1);n.rotateY((t()-.5)*1.2),n.rotateX(1.8-i*.78+t()*.2),n.rotateY(s*2.39996),n.translate(0,.29+i*.63,0),e.push(n)}let a=Aa(e);return Rs(a,.24,.85),a}function ki(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new V.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,r=new Float32Array(s.count*3);for(let n=0;n<s.count;n++){let l=s.getY(n),c=Math.max(0,Math.min(1,l));s.setZ(n,c*c*.16),i.setXYZ(n,0,1,0);let h=.46+.58*c;r[n*3]=h,r[n*3+1]=h,r[n*3+2]=h*.94}a.setAttribute("color",new V.BufferAttribute(r,3)),a.rotateY(t),o.push(a)}return Aa(o)}function lo(o){let e=new V.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new V.InstancedBufferAttribute(t,2)),e}function co(o,e,t,a,s,i){let r={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=n=>{Object.assign(n.uniforms,r),n.vertexShader=`
      attribute vec2 aBillboardScale;
      uniform vec3 uPropOrigin;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInStartKm;
      uniform float uFadeInEndKm;
      uniform float uFadeOutStartKm;
      uniform float uFadeOutEndKm;
      varying float vPropFade;
      `+n.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec3 bbOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          bbOrigin = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        #endif
        vec3 bbRadial = uPropOrigin + bbOrigin;
        vec3 bbUpDir = length(bbRadial) > 1e-4 ? normalize(bbRadial) : vec3(0.0, 1.0, 0.0);
        vec3 bbWorldPos = (modelMatrix * vec4(bbOrigin, 1.0)).xyz;
        vec3 bbToCam = normalize((cameraPosition - bbWorldPos) * mat3(modelMatrix));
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
          transformed = (bbRight * (position.x * aBillboardScale.x) + bbUp * (position.y * aBillboardScale.y)) * fadeOut;
          vPropFade = uPropFade * fadeIn;
        }
        `),n.fragmentShader=`
      varying float vPropFade;
      `+n.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < 1.0 - lodDither) discard;
        }
        `)},r}function ka(o,e,t,a){let s={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=`
      uniform vec3 uPropOrigin;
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
          vec3 instOrigin = uPropOrigin + instanceMatrix[3].xyz;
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
        `)},s}function Bs(o,e,t,a,s,i){let r={...a,uTime:{value:0},uSunDir:{value:new V.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},n={value:e},l={value:new V.Color(t)};return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.uniforms.uSwayAmp=n,c.uniforms.uTransCol=l,c.vertexShader=`
      uniform vec3 uPropOrigin;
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
          vec3 instOrigin = uPropOrigin + instanceMatrix[3].xyz;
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
          `)},r}function Ai(o){let e=new V.IcosahedronGeometry(1,1),t=e.attributes.position,a=qe(o+88),s=[];for(let r=0;r<7;r++){let n=a()*Math.PI*2,l=(a()-.5)*Math.PI;s.push({nx:Math.cos(n)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(n)*Math.cos(l),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let r=0;r<t.count;r++){let n=t.getX(r),l=t.getY(r),c=t.getZ(r);for(let d of s){let p=n*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let v=(p-d.cut)*.62;n-=d.nx*v,l-=d.ny*v,c-=d.nz*v}}let h=1+.08*Math.sin(l*9+n*3);l*=.68,t.setXYZ(r,n*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));i[r*3]=u,i[r*3+1]=u,i[r*3+2]=u}return e.setAttribute("color",new V.BufferAttribute(i,3)),e.computeVertexNormals(),e}var Ra=class{planet;group;surfaceGroup;propGroup=new V.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new V.Vector3,uAxis:new V.Vector3,vAxis:new V.Vector3};lastMesoSpec={normal:new V.Vector3(0,1,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new V.Vector3(0,1,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new V.Vector3;_camLocalTmp=new V.Vector3;_bodyQuat=new V.Quaternion;_invBodyQuat=new V.Quaternion;_bodyMat4=new V.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new V.Group,this.surfaceGroup=new V.Group,this.group.add(this.surfaceGroup),this.surfaceMat=ns(e,t);let s=Ss(ws(e,this.lowRes));this.globalMesh=new V.Mesh(s,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let i=v=>{let m=this.surfaceMat.clone();return m.defines.TERRAIN_PATCH=1,m.polygonOffset=!0,m.polygonOffsetFactor=m.polygonOffsetUnits=v,m.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new V.Vector3(0,1,0)},uDiscardUAxis:{value:new V.Vector3(1,0,0)},uDiscardVAxis:{value:new V.Vector3(0,0,1)},uDiscardCenterUV:{value:new V.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},m};this.mesoMat=i(-1),this.microMat=i(-3),this.nearMaterial=()=>{let v=i(-5);return v.defines.NEAR_TERRAIN=1,v.lights=!0,Object.assign(v.uniforms,V.UniformsUtils.clone(V.UniformsLib.lights)),v},this.mesoPatch=new V.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new V.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let r={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},n=Ai(e.terrain.seed),l=new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new V.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=ka(l,r,.18,.25);let c=new V.Color(1,1,1);this.rockInstanced=new V.InstancedMesh(n,l,this.rockCount),this.rockInstanced.setColorAt(0,c),this.rockInstanced.visible=!1,this.rockInstanced.frustumCulled=!1,this.rockInstanced.castShadow=!1,this.rockInstanced.receiveShadow=!0,this.propGroup.add(this.rockInstanced);let h=lo(this.rockFarCount),u=new V.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:V.DoubleSide});this.rockFarFadeUniforms=co(u,r,.18,.25,.57,.74),this.rockFarInstanced=new V.InstancedMesh(h,u,this.rockFarCount),this.rockFarInstanced.setColorAt(0,c),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let d=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",p=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(d||p)){if(d){let C=new V.CylinderGeometry(.009,.036,.91,6);C.translate(0,.435,0);let T=new V.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new V.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(ka(T,r,.3,.42)),this.treeTrunkInstanced=new V.InstancedMesh(C,T,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let f=new V.CircleGeometry(.42,10);f.rotateX(-Math.PI*.5);let S=new V.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=ka(S,r,.3,.42),this.treeShadowInstanced=new V.InstancedMesh(f,S,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let v=Pi(e.biome),m=d?new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:V.DoubleSide}):new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(d){let C=Bs(m,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",r,.3,.42);this.foliageUniforms.push(C),this.treeFadeUniforms.push(C)}else this.treeFadeUniforms.push(ka(m,r,.3,.42));this.treeCanopyInstanced=new V.InstancedMesh(v,m,this.treeCount),this.treeCanopyInstanced.setColorAt(0,c),this.treeCanopyInstanced.visible=!1,this.treeCanopyInstanced.frustumCulled=!1,this.treeCanopyInstanced.castShadow=!0,this.treeCanopyInstanced.receiveShadow=!0,this.propGroup.add(this.treeCanopyInstanced);let g=lo(this.treeFarCount),x=new V.MeshStandardMaterial({color:16777215,map:d?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:d?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:d?.16:.35,side:V.DoubleSide});if(this.treeFarFadeUniforms=co(x,r,.3,.42,.92,1.25),this.treeFarInstanced=new V.InstancedMesh(g,x,this.treeFarCount),this.treeFarInstanced.setColorAt(0,c),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),d){let C=ki(),T=new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:V.DoubleSide}),f=Bs(T,.085,"#b8df68",r,.032,.05);this.foliageUniforms.push(f),this.grassFadeUniforms=f,this.grassInstanced=new V.InstancedMesh(C,T,this.grassCount),this.grassInstanced.setColorAt(0,c),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let S=lo(this.grassFarCount),w=new V.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:V.DoubleSide});this.grassFarFadeUniforms=co(w,r,.032,.05,.078,.098),this.grassFarInstanced=new V.InstancedMesh(S,w,this.grassFarCount),this.grassFarInstanced.setColorAt(0,c),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=sa(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let v=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=v;let m=new V.SphereGeometry(v,112,72);this.cloudMat=cs(e,t),this.cloudMesh=new V.Mesh(m,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let v=e.radius+e.atmosphere.height,m=new V.SphereGeometry(v,112,72);this.atmosphereMat=ls(e),this.atmosphereMesh=new V.Mesh(m,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let v=e.radius*e.rings.innerRadius,m=e.radius*e.rings.outerRadius,g=new V.RingGeometry(v,m,144,4);this.ringMat=ds(e),this.ringMesh=new V.Mesh(g,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.group.add(this.ringMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Ca(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=ws(this.planet,!1);let e=Ss(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new V.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new V.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),r=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?r.push(h,u,d,u,p,d):r.push(h,u,p,h,p,d)}let n=new V.BufferGeometry;return n.setAttribute("position",new V.BufferAttribute(s,3)),n.setAttribute("normal",new V.BufferAttribute(new Float32Array(a*3),3)),n.setAttribute("aRawElev",new V.BufferAttribute(i,1)),n.setAttribute("aFeatures",new V.BufferAttribute(new Float32Array(a),1)),n.setAttribute("aParent",new V.BufferAttribute(new Float32Array(a*4),4)),n.setAttribute("aParentElev",new V.BufferAttribute(new Float32Array(a*2),2)),n.setIndex(r),n}rebuildWorldLockedPatch(e,t,a,s,i,r,n,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,v=this.planet.radius,m=new V.Vector3,x=new V.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,C=c.normal.equals(a.normal)?c.samples:null,T=Math.round((s-c.centerU)*t/r),f=Math.round((i-c.centerV)*t*x/r),S=new Array(d.count);c.samples=S,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=s,c.centerV=i,c.spanUv=r,c.gridSize=t,c.flipV=x;let w=d.count;this._morphConformT.length<w&&(this._morphConformT=new Float32Array(w));let M=this._morphConformT,k=this._parentSampleTmp,{aParent:b,aParentElev:y,aFeatures:N,aRegional:R}=u.attributes,B=0;for(let L=0;L<=t;L++){let F=L/t-.5,_=F*x,G=i+_*r;for(let W=0;W<=t;W++){let q=W/t-.5,ee=s+q*r;m.copy(a.normal).addScaledVector(a.uAxis,ee).addScaledVector(a.vAxis,G).normalize();let D=W+T,me=L+f,K=C&&D>=0&&D<=t&&me>=0&&me<=t?C[me*(t+1)+D]:_t([m.x,m.y,m.z],this.planet.terrain,l?7:5);S[B]=K,R&&R.setXY(B,K.regionalHeight,K.relief);let Te=v+K.elevationKm,te=K.rawNormalized;if(!(l?ks(n.geometry,l,m.x,m.y,m.z,k):Ti(n.geometry,m.x,m.y,m.z,k)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let Me=1-as(q,F);M[B]=Me,Te+=(k.r-Te)*Me,te+=(k.rawElev-te)*Me,b.setXYZW(B,k.nx,k.ny,k.nz,k.r-Te),y.setXY(B,k.rawElev,k.features),N.setX(B,K.features+(k.features-K.features)*Me),d.setXYZ(B,m.x*Te,m.y*Te,m.z*Te),p.setX(B,te),B++}}d.needsUpdate=!0,p.needsUpdate=!0,b.needsUpdate=y.needsUpdate=N.needsUpdate=!0,R&&(R.needsUpdate=!0),u.computeVertexNormals();let I=u.attributes.normal;for(let L=0;L<B;L++){let F=M[L];if(F>0){let _=I.getX(L)*(1-F)+b.getX(L)*F,G=I.getY(L)*(1-F)+b.getY(L)*F,W=I.getZ(L)*(1-F)+b.getZ(L)*F,q=Math.sqrt(_*_+G*G+W*W)||1;I.setXYZ(L,_/q,G/q,W/q)}}if(I.needsUpdate=!0,h>0){let L=0;for(let F=0;F<=t;F++){let _=F===0||F===t;for(let G=0;G<=t;G++){if(_||G===0||G===t){let W=d.getX(L),q=d.getY(L),ee=d.getZ(L),D=Math.sqrt(W*W+q*q+ee*ee)||1,me=(D-h)/D;d.setXYZ(L,W*me,q*me,ee*me)}L++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let s=e.dot(a.normal);if(s<=.05)return null;let i=e.dot(a.uAxis)/s,r=e.dot(a.vAxis)/s;if(Math.max(Math.abs(i-a.centerU),Math.abs(r-a.centerV))>=.49*a.spanUv)return null;let n=this.propSurface(e,i,r);return t&&t.set(n.nx,n.ny,n.nz),n.r}propSurface(e,t,a){let s=this.lastNearSpec,i=this.nearPatch?.visible&&Math.max(Math.abs(t-s.centerU),Math.abs(a-s.centerV))<.48*s.spanUv,r=this._parentSampleTmp;if(!ks(i?this.nearPatch.geometry:this.microPatch.geometry,i?s:this.lastMicroSpec,e.x,e.y,e.z,r))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=i?this.nearPatch:this.microPatch;return r.r+=r.parentOffset*(1-l.material.uniforms.uPatchWeight.value),r}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,r=this.planet.biome,n=new V.Object3D,l=new V.Object3D,c=new V.Vector3,h=new V.Vector3(0,1,0),u=new V.Color,d=Cs,p=d/s,v=Math.round(t*s/d),m=Math.round(a*s/d),g=0;for(let x=-10;x<=10&&g<this.rockCount;x++)for(let C=-10;C<=10&&g<this.rockCount;C++){if(C*C+x*x>100)continue;let T=v+C,f=m+x;if(fe(T,f,e.face,i+101)>.7)continue;let w=(fe(T,f,e.face,i+103)-.5)*.85,M=(fe(T,f,e.face,i+107)-.5)*.85,k=(T+w)*p,b=(f+M)*p;c.copy(e.normal).addScaledVector(e.uAxis,k).addScaledVector(e.vAxis,b).normalize();let y=this.propSurface(c,k,b);if(this.planet.terrain.hasOcean&&y.rawElev<this.planet.terrain.oceanLevel)continue;let N=fe(T,f,e.face,i+109),R=32e-5+Math.pow(N,3)*.0035,B=y.r-R*.14;n.position.copy(c).multiplyScalar(B).sub(this.propGroup.position),n.quaternion.setFromUnitVectors(h,c),n.rotateY(fe(T,f,e.face,i+113)*Math.PI*2);let I=R*(.9+fe(T,f,e.face,i+127)*.7),L=R*(.48+fe(T,f,e.face,i+131)*.52),F=R*(.9+fe(T,f,e.face,i+137)*.7);n.scale.set(I,L,F),n.updateMatrix(),this.rockInstanced.setMatrixAt(g,n.matrix);let _=.58+fe(T,f,e.face,i+139)*.34;u.setRGB(.72*_,.69*_,.63*_),this.rockInstanced.setColorAt(g,u),g++}if(this.rockInstanced.count=g,this.rockInstanced.instanceMatrix.needsUpdate=!0,this.rockInstanced.instanceColor&&(this.rockInstanced.instanceColor.needsUpdate=!0),this.rockInstanced.visible=g>0,this.treeCanopyInstanced){let x=Ts,C=x/s,T=Math.round(t*s/x),f=Math.round(a*s/x),S=0;for(let w=-12;w<=12&&S<this.treeCount;w++)for(let M=-12;M<=12&&S<this.treeCount;M++){if(M*M+w*w>144)continue;let k=T+M,b=f+w,y=fe(k,b,e.face,i+211),N=Math.sin(k*.34+i)*Math.cos(b*.32-i*.5)+.45*Math.sin((k+b)*.22);if(y>(r==="emerald_jungle"?.75:r==="terrestrial"?.46:.36)+N*.68)continue;let B=(fe(k,b,e.face,i+223)-.5)*.9,I=(fe(k,b,e.face,i+227)-.5)*.9,L=(k+B)*C,F=(b+I)*C;c.copy(e.normal).addScaledVector(e.uAxis,L).addScaledVector(e.vAxis,F).normalize();let _=this.propSurface(c,L,F);if(this.planet.terrain.hasOcean&&_.rawElev<this.planet.terrain.oceanLevel+.004||r==="terrestrial"&&(_.rawElev>.62||Math.abs(c.y)>.8))continue;let W=.007+fe(k,b,e.face,i+229)*.016,q=W*(.32+fe(k,b,e.face,i+233)*.21),ee=_.r-45e-5;n.position.copy(c).multiplyScalar(ee).sub(this.propGroup.position),n.quaternion.setFromUnitVectors(h,c),n.rotateY(fe(k,b,e.face,i+239)*Math.PI*2),n.rotateX((fe(k,b,e.face,i+251)-.5)*.07),n.rotateZ((fe(k,b,e.face,i+257)-.5)*.07),n.scale.set(q,W,q),n.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(S,n.matrix),this.treeCanopyInstanced.setMatrixAt(S,n.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(_.r+25e-5).sub(this.propGroup.position),c.set(_.nx,_.ny,_.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(q*1.1,q*1.1,q*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(S,l.matrix));let D=fe(k,b,e.face,i+241);r==="terrestrial"?u.setRGB(.52+D*.22,.6+D*.18,.44+D*.16):r==="ocean_archipelago"?u.setRGB(.62+D*.2,.72+D*.16,.5+D*.16):r==="emerald_jungle"?u.setRGB(.46+D*.22,.74+D*.16,.62+D*.18):r==="cryogenic"?u.setRGB(.66+D*.22,.86+D*.14,.98):r==="volcanic"?u.setRGB(.24+D*.12,.22+D*.1,.22+D*.1):u.setRGB(.74+D*.18,.46+D*.14,.28+D*.1),this.treeCanopyInstanced.setColorAt(S,u),S++}this.treeCanopyInstanced.count=S,this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=S),this.treeShadowInstanced&&(this.treeShadowInstanced.count=S),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=S>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=S>0),this.treeCanopyInstanced.instanceMatrix.needsUpdate=!0,this.treeCanopyInstanced.instanceColor&&(this.treeCanopyInstanced.instanceColor.needsUpdate=!0),this.treeCanopyInstanced.visible=S>0}if(this.grassInstanced){let x=Ps,C=x/s,T=Math.round(t*s/x),f=Math.round(a*s/x),S=0;for(let w=-19;w<=19&&S<this.grassCount;w++)for(let M=-19;M<=19&&S<this.grassCount;M++){if(M*M+w*w>361)continue;let k=T+M,b=f+w;if(fe(k,b,e.face,i+307)>.84)continue;let N=(fe(k,b,e.face,i+311)-.5)*.92,R=(fe(k,b,e.face,i+313)-.5)*.92,B=(k+N)*C,I=(b+R)*C;c.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,I).normalize();let L=this.propSurface(c,B,I);if(L.rawElev<this.planet.terrain.oceanLevel+.01||L.rawElev>.58)continue;let F=fe(k,b,e.face,i+317),_=65e-5+F*.00145,G=3e-4+F*55e-5,W=L.r-8e-5;n.position.copy(c).multiplyScalar(W).sub(this.propGroup.position),c.set(L.nx,L.ny,L.nz),n.quaternion.setFromUnitVectors(h,c),n.rotateY(fe(k,b,e.face,i+331)*Math.PI*2),n.scale.set(_,G,_),n.updateMatrix(),this.grassInstanced.setMatrixAt(S,n.matrix);let q=fe(k,b,e.face,i+337);r==="emerald_jungle"?u.setRGB(.54+q*.24,.84+q*.18,.62+q*.2):u.setRGB(.64+q*.26,.74+q*.2,.46+q*.16),this.grassInstanced.setColorAt(S,u),S++}this.grassInstanced.count=S,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=S>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,r=this.planet.biome,n=new V.Object3D;n.quaternion.identity(),n.scale.set(1,1,1);let l=new V.Vector3,c=new V.Color,h=Cs,u=h/s,d=Math.round(t*s/h),p=Math.round(a*s/h),v=this.rockFarInstanced.geometry.attributes.aBillboardScale,m=0;for(let g=-24;g<=24&&m<this.rockFarCount;g++)for(let x=-24;x<=24&&m<this.rockFarCount;x++){if(x*x+g*g>576)continue;let C=d+x,T=p+g;if(fe(C,T,e.face,i+101)>.7)continue;let S=(fe(C,T,e.face,i+103)-.5)*.85,w=(fe(C,T,e.face,i+107)-.5)*.85,M=(C+S)*u,k=(T+w)*u;l.copy(e.normal).addScaledVector(e.uAxis,M).addScaledVector(e.vAxis,k).normalize();let b=this.propSurface(l,M,k);if(this.planet.terrain.hasOcean&&b.rawElev<this.planet.terrain.oceanLevel)continue;let y=fe(C,T,e.face,i+109),N=32e-5+Math.pow(y,3)*.0035,R=b.r-N*.14;n.position.copy(l).multiplyScalar(R).sub(this.propGroup.position),n.updateMatrix(),this.rockFarInstanced.setMatrixAt(m,n.matrix);let B=N*(1.25+fe(C,T,e.face,i+127)*.75),I=N*(.5+fe(C,T,e.face,i+131)*.48);v.setXY(m,B,I);let L=.52+fe(C,T,e.face,i+139)*.3;c.setRGB(.72*L,.69*L,.63*L),this.rockFarInstanced.setColorAt(m,c),m++}if(this.rockFarInstanced.count=m,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,v.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=m>0,this.treeFarInstanced){let g=Ts,x=g/s,C=Math.round(t*s/g),T=Math.round(a*s/g),f=this.treeFarInstanced.geometry.attributes.aBillboardScale,S=0;for(let w=-32;w<=32&&S<this.treeFarCount;w++)for(let M=-32;M<=32&&S<this.treeFarCount;M++){if(M*M+w*w>1024)continue;let k=C+M,b=T+w,y=fe(k,b,e.face,i+211),N=Math.sin(k*.34+i)*Math.cos(b*.32-i*.5)+.45*Math.sin((k+b)*.22);if(y>(r==="emerald_jungle"?.75:r==="terrestrial"?.46:.36)+N*.68)continue;let B=(fe(k,b,e.face,i+223)-.5)*.9,I=(fe(k,b,e.face,i+227)-.5)*.9,L=(k+B)*x,F=(b+I)*x;l.copy(e.normal).addScaledVector(e.uAxis,L).addScaledVector(e.vAxis,F).normalize();let _=this.propSurface(l,L,F);if(this.planet.terrain.hasOcean&&_.rawElev<this.planet.terrain.oceanLevel+.004||r==="terrestrial"&&(_.rawElev>.62||Math.abs(l.y)>.8))continue;let W=.007+fe(k,b,e.face,i+229)*.016,q=W*(.32+fe(k,b,e.face,i+233)*.21),ee=_.r-45e-5;n.position.copy(l).multiplyScalar(ee).sub(this.propGroup.position),n.updateMatrix(),this.treeFarInstanced.setMatrixAt(S,n.matrix),f.setXY(S,q*(this.treeTrunkInstanced?1.35:1),W);let D=fe(k,b,e.face,i+241);r==="terrestrial"?c.setRGB(.44+D*.18,.52+D*.15,.38+D*.12):r==="ocean_archipelago"?c.setRGB(.54+D*.18,.64+D*.16,.44+D*.14):r==="emerald_jungle"?c.setRGB(.46+D*.2,.7+D*.16,.56+D*.16):r==="cryogenic"?c.setRGB(.66+D*.22,.86+D*.14,.98):r==="volcanic"?c.setRGB(.24+D*.12,.22+D*.1,.22+D*.1):c.setRGB(.74+D*.18,.46+D*.14,.28+D*.1),this.treeFarInstanced.setColorAt(S,c),S++}this.treeFarInstanced.count=S,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,f.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=S>0}if(this.grassFarInstanced){let g=Ps,x=g/s,C=Math.round(t*s/g),T=Math.round(a*s/g),f=this.grassFarInstanced.geometry.attributes.aBillboardScale,S=0;for(let w=-24;w<=24&&S<this.grassFarCount;w++)for(let M=-24;M<=24&&S<this.grassFarCount;M++){if(M*M+w*w>576)continue;let k=C+M,b=T+w;if(fe(k,b,e.face,i+307)>.84)continue;let N=(fe(k,b,e.face,i+311)-.5)*.92,R=(fe(k,b,e.face,i+313)-.5)*.92,B=(k+N)*x,I=(b+R)*x;l.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,I).normalize();let L=this.propSurface(l,B,I);if(L.rawElev<this.planet.terrain.oceanLevel+.01||L.rawElev>.58)continue;let F=fe(k,b,e.face,i+317),_=65e-5+F*.00145,G=3e-4+F*55e-5,W=L.r-8e-5;n.position.copy(l).multiplyScalar(W).sub(this.propGroup.position),n.updateMatrix(),this.grassFarInstanced.setMatrixAt(S,n.matrix),f.setXY(S,_,G);let q=fe(k,b,e.face,i+337);r==="emerald_jungle"?c.setRGB(.54+q*.24,.84+q*.18,.62+q*.2):c.setRGB(.64+q*.26,.74+q*.2,.46+q*.16),this.grassFarInstanced.setColorAt(S,c),S++}this.grassFarInstanced.count=S,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,f.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=S>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+3),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,r,n,l=null){this.group.position.copy(e);let c=zt(this.planet,n);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=n,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let p of this.foliageUniforms)p.uTime.value=n,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=n,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),v=is(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,r,this.volCloudBand);v.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(v.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=v.frontSide?V.FrontSide:V.BackSide}this.ringMat&&(this.ringMat.uniforms.uSunDir.value.copy(t),this.ringMat.uniforms.uPlanetCenter.value.copy(e)),this.cometTailVisual&&this.cometTailVisual.update(t,n);let u=this.planet.radius,d=ts(i,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,r&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:v}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),v.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let m=Ci(h),g=Math.min(115,u*.62),C=g*4/this.mesoGridSize/u,T=Math.round(m.u/C)*C,f=Math.round(m.v/C)*C,S=`${m.face}:${Math.round(m.u/C)}:${Math.round(m.v/C)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let w=!1;if(S!==this.lastMesoKey&&(this.lastMesoKey=S,this.lastMicroKey="",w=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,m,T,f,g/u,this.globalMesh,null,this.lastMesoSpec,.08)),no(this.globalMesh,this.lastMesoSpec),d.microActive){let y=Math.min(8.4,u*.12),R=y*4/this.microGridSize/u,B=Math.round(m.u/R)*R,I=Math.round(m.v/R)*R,L=`${m.face}:${Math.round(m.u/R)}:${Math.round(m.v/R)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,w||L!==this.lastMicroKey){this.lastMicroKey=L,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,m,B,I,y/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let F=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(F,(F.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(no(this.mesoPatch,this.lastMicroSpec),i<1.4){let F=this.nearGridSize,_=Math.min(.48,y*.4)/u,G=_*8/F,W=Math.round(m.u/G),q=Math.round(m.v/G),ee=`${m.face}:${W}:${q}`;this.ensureNearPatch(),ee!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,F,m,W*G,q*G,_,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=ee),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-vt(.18,1.4,i),no(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let M=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,k=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,b=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(M){let y=(d.grassFade>0?.028:.12)/u,N=Math.round(m.u/y)*y,R=Math.round(m.v/y)*y,B=`${b}:${N}:${R}`;B!==this.lastPropKey&&(this.lastPropKey=B,this.rebuildSurfaceProps(m,N,R)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let I of this.treeFadeUniforms)I.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade),this.rockInstanced.visible=d.rockFade>.005,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=d.treeFade>.005),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);if(k){let y=(d.farGrassFade>0?.028:.24)/u,N=Math.round(m.u/y)*y,R=Math.round(m.v/y)*y,B=`${b}:${N}:${R}`;B!==this.lastFarPropKey&&(this.lastFarPropKey=B,this.rebuildFarSurfaceProps(m,N,R)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else this.mesoPatch.visible=!1,this.microPatch.visible=!1,this.rockInstanced.visible=!1,this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var ut=globalThis.THREE;function Ve(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function _e(o,e,t,a=1,s=!1){let i=new ut.CanvasTexture(o);return i.wrapS=s?ut.ClampToEdgeWrapping:ut.RepeatWrapping,i.wrapT=s?ut.ClampToEdgeWrapping:ut.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?ut.SRGBColorSpace:ut.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=ut.LinearMipmapLinearFilter,i.magFilter=ut.LinearFilter,i.needsUpdate=!0,i}function Ht(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[r,n]=Ve(t),l=n.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,v=(d%a+a)%a;return i[(v*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),v=h(d,u-1),m=h(d+1,u-1),g=h(d-1,u),x=h(d+1,u),C=h(d-1,u+1),T=h(d,u+1),f=h(d+1,u+1),S=(m+2*x+f-(p+2*g+C))*e,w=(C+2*T+f-(p+2*v+m))*e,M=1,k=1/Math.sqrt(S*S+w*w+M*M),b=(u*t+d)*4;c[b]=Math.round((-S*k*.5+.5)*255),c[b+1]=Math.round((w*k*.5+.5)*255),c[b+2]=Math.round((M*k*.5+.5)*255),c[b+3]=255}return n.putImageData(l,0,0),r}function Fs(){let[e,t]=Ve(256),[a,s]=Ve(256),i=t.createImageData(256,256),r=s.createImageData(256,256),n=qe(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,v=Math.cos(32*d)*Math.cos(32*p),m=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),g=h%64<3||c%128<3,x=h%64===5&&c%6<4,C=235+8*v+7*m+n()*10-(g?45:0);i.data.set([C,C,C+2,255],u),r.data[u]=125+10*v+36*m+(x?40:g?-46:0),r.data[u+3]=255}return t.putImageData(i,0,0),s.putImageData(r,0,0),{map:_e(e,!0,4),normalMap:_e(Ht(a,1.8),!1,4)}}function Ba(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,r=o.width*o.height,n=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=n[t[l]],s+=n[t[l+1]],i+=n[t[l+2]];return[Math.max(.01,a/r),Math.max(.01,s/r),Math.max(.01,i/r)]}function it(o,e){let t=qe(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,r)=>{let n=(i%o+o)%o,l=(r%o+o)%o;return a[l*o+n]};return(i,r)=>{let n=i*o,l=r*o,c=Math.floor(n),h=Math.floor(l),u=n-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),v=d*d*d*(d*(d*6-15)+10),m=s(c,h),g=s(c+1,h),x=s(c,h+1),C=s(c+1,h+1);return m+(g-m)*p+(x-m)*v+(m-g-x+C)*p*v}}function ho(o,e){let t=qe(e),a=new Float32Array(o*o),s=new Float32Array(o*o),i=new Float32Array(o*o);for(let n=0;n<o*o;n++)a[n]=t(),s[n]=t(),i[n]=t();let r={f1:0,f2:0,id:0};return(n,l)=>{let c=n*o,h=l*o,u=Math.floor(c),d=Math.floor(h),p=1e9,v=1e9,m=0;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let C=u+x,T=d+g,f=(C%o+o)%o,w=(T%o+o)%o*o+f,M=C+a[w]-c,k=T+s[w]-h,b=Math.sqrt(M*M+k*k);b<p?(v=p,p=b,m=i[w]):b<v&&(v=b)}return r.f1=p,r.f2=v,r.id=m,r}}function jt(o,e,t){let a=0,s=.5,i=0;for(let r of t)a+=r(o,e)*s,i+=s,s*=.5;return a/i}function Ls(o){let e=new ut.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=Ve(t);s.width=t,s.height=a;let r=i.createLinearGradient(0,0,0,a);r.addColorStop(0,"#070b14"),r.addColorStop(.35,"#263445"),r.addColorStop(.46,"#7591ad"),r.addColorStop(.49,"#c0d1df"),r.addColorStop(.52,"#495969"),r.addColorStop(.72,"#222832"),r.addColorStop(1,"#090b10"),i.fillStyle=r,i.fillRect(0,0,t,a);let n=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);n.addColorStop(0,"rgba(255, 246, 232, 0.95)"),n.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),n.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=n,i.fillRect(0,0,t,a);let l=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=l,i.fillRect(0,0,t,a);let c=new ut.CanvasTexture(s);c.mapping=ut.EquirectangularReflectionMapping,c.colorSpace=ut.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function Ri(){let e=qe(6173),t=new Uint8Array(64**3*4),a=8,s=new Float32Array(a**3*3);for(let u=0;u<s.length;++u)s[u]=e();let i=a-1,r=(u,d,p)=>(((p&i)*a+(d&i))*a+(u&i))*3,n=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let v=1;for(let m=0;m<3;m++){let g=(a<<m)/64,x=p*g,C=d*g,T=u*g,f=Math.floor(x),S=Math.floor(C),w=Math.floor(T),M=n(x-f),k=n(C-S),b=n(T-w),y=m===0?-1:0;for(let N=y;N<=1;N++)for(let R=y;R<=1;R++)for(let B=y;B<=1;B++){let I=r(f+B,S+R,w+N);if(m===0){let F=f+B+s[I]-x,_=S+R+s[I+1]-C,G=w+N+s[I+2]-T;if(v=Math.min(v,F*F+_*_+G*G),B<0||R<0||N<0)continue}let L=(B?M:1-M)*(R?k:1-k)*(N?b:1-b)/(1<<m);for(let F=0;F<3;F++)l[F]+=(s[I+F]-.5)*L}}for(let m=0;m<3;m++)t[c++]=Math.max(0,Math.min(255,128+l[m]*252));t[c++]=255*(1-Math.sqrt(v))}let h=new ut.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=ut.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=ut.LinearMipmapLinearFilter,h.magFilter=ut.LinearFilter,h.needsUpdate=!0,h}function Ds(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=qe(1337),[a,s]=Ve(512),[i,r]=Ve(512),[n,l]=Ve(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),r.fillStyle="#888888",r.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let $=0;$<4;$++)for(let U=0;U<4;U++){let Z=204+Math.floor(t()*34),ae=Math.floor(t()*8);s.fillStyle=`rgb(${Z-ae*.4},${Z},${Z+ae*.5})`,s.fillRect($*128+2,U*128+2,124,124);let le=128+Math.floor(t()*20);r.fillStyle=`rgb(${le},${le},${le})`,r.fillRect($*128+3,U*128+3,122,122);let xe=72+Math.floor(t()*68);l.fillStyle=`rgb(${xe},${xe},${xe})`,l.fillRect($*128+2,U*128+2,124,124);let be=s.createLinearGradient($*128,U*128,$*128,U*128+42);be.addColorStop(0,"rgba(42, 48, 56, 0.22)"),be.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=be,s.fillRect($*128+2,U*128+2,124,42),($+U)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect($*128+22,U*128+26,44,34),r.strokeStyle="#323232",r.lineWidth=2.5,r.strokeRect($*128+22,U*128+26,44,34));for(let we of[10,64,118])for(let ge of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc($*128+we,U*128+ge,2,0,Math.PI*2),s.fill(),r.fillStyle="#363636",r.beginPath(),r.arc($*128+we,U*128+ge,2.4,0,Math.PI*2),r.fill()}for(let $=0;$<2200;$++){let U=Math.floor(t()*512),Z=Math.floor(t()*512),ae=18+t()*90,le=114+Math.floor(t()*28);r.fillStyle=`rgba(${le},${le},${le},0.35)`,r.fillRect(Z,U,ae,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(Z,U,ae,1);let xe=70+Math.floor(t()*55);l.fillStyle=`rgba(${xe},${xe},${xe},0.32)`,l.fillRect(Z,U,ae,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,r.strokeStyle="#202020",r.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let $ of c)for(let U of[s,r,l])U.beginPath(),U.moveTo($,0),U.lineTo($,512),U.stroke(),U.beginPath(),U.moveTo(0,$),U.lineTo(512,$),U.stroke();let h=Ht(i,2.4),[u,d]=Ve(512),[p,v]=Ve(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),v.fillStyle="#202020",v.fillRect(0,0,512,512);let m=22,g=m*1.5,x=m*Math.sqrt(3);for(let $=-1;$<512/x+2;$++)for(let U=-1;U<512/g+2;U++){let Z=U*g,ae=$*x+(U%2===0?0:x*.5),le=24+Math.floor(t()*20),xe=Math.floor(t()*7);d.fillStyle=`rgb(${le+xe},${le+2},${le+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let be=155+Math.floor(t()*45);v.fillStyle=`rgb(${be},${be},${be})`,v.strokeStyle="#141414",v.lineWidth=2.8;let we=ge=>{ge.beginPath();for(let Fe=0;Fe<6;Fe++){let Ae=Fe*Math.PI/3,ye=Z+Math.cos(Ae)*(m-1.2),Se=ae+Math.sin(Ae)*(m-1.2);Fe===0?ge.moveTo(ye,Se):ge.lineTo(ye,Se)}ge.closePath(),ge.fill(),ge.stroke()};we(d),we(v)}let[C,T]=Ve(256);T.fillStyle="#808080",T.fillRect(0,0,256,256);for(let $=0;$<480;$++){let U=t()*256,Z=t()*256,ae=8+t()*24,le=45+Math.floor(t()*175);T.fillStyle=`rgba(${le},${le},${le},0.48)`,T.beginPath(),T.moveTo(U,Z),T.lineTo(U+(t()-.5)*ae,Z+(t()-.5)*ae),T.lineTo(U+(t()-.5)*ae,Z+(t()-.5)*ae),T.closePath(),T.fill()}let[f,S]=Ve(512);S.fillStyle="#071226",S.fillRect(0,0,512,512);let w=24,M=8,k=512/w,b=512/M;for(let $=0;$<M;$++)for(let U=0;U<w;U++){let Z=16+Math.floor(t()*16);S.fillStyle=`rgb(${17+Z},${31+Z},${60+Z*1.25})`,S.fillRect(U*k+1,$*b+2,k-2,b-4),S.fillStyle="rgba(195, 211, 230, 0.65)",S.fillRect(U*k,$*b,1.35,b),S.fillRect(U*k,$*b,k,3)}S.fillStyle="#c8c5b8";for(let $=128;$<512;$+=128)S.fillRect($-2,0,4,512);S.fillRect(0,252,512,8),S.strokeStyle="#bebfbd",S.lineWidth=5,S.strokeRect(2.5,2.5,507,507),S.fillRect(0,0,512,12),S.fillRect(0,500,512,12);let y=512,[N,R]=Ve(y),[B,I]=Ve(y);{let $=it(8,2101),U=it(16,2102),Z=it(32,2103),ae=it(64,2104),le=it(160,2105),xe=R.createImageData(y,y),be=I.createImageData(y,y),we=xe.data,ge=be.data;for(let Ae=0;Ae<y;Ae++){let ye=Ae/y;for(let Se=0;Se<y;Se++){let De=Se/y,He=jt(De,ye,[$,U,Z]),Ue=ae(De,ye)*.6+le(De,ye)*.4,at=Math.max(0,Math.min(1,(He-.3)*2.4)),Ce=Math.max(0,Math.min(1,(.48-He)*2.8)),Ze=34+at*96-Ce*24+(Ue-.5)*44,mt=62+He*84-Ce*32+(Ue-.5)*48,Je=22+at*32-Ce*12+(Ue-.5)*24,ze=(Ae*y+Se)*4;we[ze]=Math.max(0,Math.min(255,Math.round(Ze))),we[ze+1]=Math.max(0,Math.min(255,Math.round(mt))),we[ze+2]=Math.max(0,Math.min(255,Math.round(Je))),we[ze+3]=255;let et=Math.max(0,Math.min(1,at*.58+Ue*.42)),ft=Math.round(et*255);ge[ze]=ft,ge[ze+1]=ft,ge[ze+2]=ft,ge[ze+3]=255}}R.putImageData(xe,0,0),I.putImageData(be,0,0);let Fe=qe(3031);for(let Ae=0;Ae<16e3;Ae++){let ye=Fe()*y,Se=Fe()*y,De=5+Fe()*14,He=(Fe()-.5)*1.65-Math.PI*.5,Ue=ye+Math.cos(He)*De,at=Se+Math.sin(He)*De,Ce=Fe(),Ze=Ce<.34?`rgba(${28+Math.floor(Ce*36)}, ${52+Math.floor(Ce*48)}, ${20+Math.floor(Ce*20)}, 0.78)`:Ce<.76?`rgba(${72+Math.floor(Ce*52)}, ${122+Math.floor(Ce*48)}, ${38+Math.floor(Ce*24)}, 0.72)`:`rgba(${148+Math.floor(Ce*42)}, ${156+Math.floor(Ce*36)}, ${64+Math.floor(Ce*24)}, 0.65)`,mt=Ce>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",Je=ye<20?[0,y]:ye>y-20?[0,-y]:[0],ze=Se<20?[0,y]:Se>y-20?[0,-y]:[0];R.lineWidth=1.2+Fe()*1.1,I.lineWidth=1.4,R.strokeStyle=Ze,I.strokeStyle=mt;for(let et of Je)for(let ft of ze)R.beginPath(),R.moveTo(ye+et,Se+ft),R.lineTo(Ue+et,at+ft),R.stroke(),I.beginPath(),I.moveTo(ye+et,Se+ft),I.lineTo(Ue+et,at+ft),I.stroke()}}let L=Ht(B,4.8),[F,_]=Ve(y),[G,W]=Ve(y),[q,ee]=Ve(y);{let $=it(6,4101),U=it(12,4102),Z=it(24,4103),ae=it(48,4104),le=it(96,4105),xe=it(192,4106),be=ho(9,4107),we=ho(31,4108),ge=_.createImageData(y,y),Fe=W.createImageData(y,y),Ae=ee.createImageData(y,y),ye=ge.data,Se=Fe.data,De=Ae.data;for(let He=0;He<y;He++){let Ue=He/y;for(let at=0;at<y;at++){let Ce=at/y,Ze=jt(Ce,Ue,[$,U])*.14,mt=jt(Ce+Ze,Ue*1+Ze*.5,[$,U,Z,ae]),Je=Z(Ce+Ze,Ue+Ze)*2-1,ze=ae(Ce,Ue)*2-1,et=Math.max(0,1-Math.sqrt(Je*Je+.025)),ft=Math.max(0,1-Math.sqrt(ze*ze+.025)),ea=Math.pow(et*.65+ft*.35,2.2),Ho=le(Ce,Ue)*.6+xe(Ce,Ue)*.4,Ga=be(Ce,Ue),_a=Math.max(0,Math.min(1,(Ga.f2-Ga.f1)/.09)),za=_a*_a*(3-2*_a),ii=we(Ce,Ue),Na=Math.max(0,Math.min(1,ii.f1/.16)),Ha=Math.max(0,Math.min(1,mt*.42+ea*.26+Ho*.15+za*.12-(1-za)*.1-(1-Na)*.05+.02)),ri=ea<.22?.55+ea*2:1,ni=(Ga.id-.5)*30,Oa=(88+Ha*100+(Ho-.5)*38+ni)*ri*(.6+.4*za)*(.74+.26*Na),xt=(He*y+at)*4;ye[xt]=Math.max(0,Math.min(255,Math.round(Oa*1.02))),ye[xt+1]=Math.max(0,Math.min(255,Math.round(Oa*.99))),ye[xt+2]=Math.max(0,Math.min(255,Math.round(Oa*.94))),ye[xt+3]=255;let $a=Math.round(Ha*255);Se[xt]=$a,Se[xt+1]=$a,Se[xt+2]=$a,Se[xt+3]=255;let Ua=Math.max(120,Math.min(250,Math.round((.66+(1-Ha)*.28+(1-Na)*.06)*255)));De[xt]=Ua,De[xt+1]=Ua,De[xt+2]=Ua,De[xt+3]=255}}_.putImageData(ge,0,0),W.putImageData(Fe,0,0),ee.putImageData(Ae,0,0)}let D=Ht(G,5.2),[me,K]=Ve(y),[Te,te]=Ve(y);{let $=it(8,5101),U=it(20,5102),Z=it(48,5103),ae=it(96,5104),le=it(192,5105),xe=ho(22,5106),be=K.createImageData(y,y),we=te.createImageData(y,y),ge=be.data,Fe=we.data;for(let ye=0;ye<y;ye++){let Se=ye/y;for(let De=0;De<y;De++){let He=De/y,Ue=jt(He,Se,[$,U,Z]),at=ae(He,Se)*.65+le(He,Se)*.35,Ce=xe(He,Se),Ze=Math.max(0,Math.min(1,(Ce.f2-Ce.f1)/.12)),mt=Ze*Ze*(3-2*Ze),Je=Math.max(0,Math.min(1,Ue*.56+at*.24+mt*.2)),ze=106+Je*88+(at-.5)*34+(Ce.id-.5)*22-(1-mt)*16,et=(ye*y+De)*4;ge[et]=Math.max(0,Math.min(255,Math.round(ze*1.08))),ge[et+1]=Math.max(0,Math.min(255,Math.round(ze*.96))),ge[et+2]=Math.max(0,Math.min(255,Math.round(ze*.8))),ge[et+3]=255;let ft=Math.round(Math.max(0,Math.min(1,Je))*255);Fe[et]=ft,Fe[et+1]=ft,Fe[et+2]=ft,Fe[et+3]=255}}K.putImageData(be,0,0),te.putImageData(we,0,0);let Ae=qe(5501);for(let ye=0;ye<2400;ye++){let Se=Ae()*y,De=Ae()*y,He=1+Ae()*2.9,Ue=86+Math.floor(Ae()*124),at=He*(.58+Ae()*.5),Ce=Ae()*Math.PI,Ze=168+Math.floor(Ae()*82);K.fillStyle=`rgba(${Ue},${Math.round(Ue*.94)},${Math.round(Ue*.86)},0.66)`,te.fillStyle=`rgba(${Ze},${Ze},${Ze},0.75)`;let mt=Se<10?[0,y]:Se>y-10?[0,-y]:[0],Je=De<10?[0,y]:De>y-10?[0,-y]:[0];for(let ze of mt)for(let et of Je)K.beginPath(),K.ellipse(Se+ze,De+et,He,at,Ce,0,Math.PI*2),K.fill(),te.beginPath(),te.arc(Se+ze,De+et,He,0,Math.PI*2),te.fill()}}let ve=Ht(Te,4.4),[Me,Ke]=Ve(y),[Xe,Oe]=Ve(y);{let $=it(6,6101),U=it(16,6102),Z=it(40,6103),ae=it(112,6104),le=Ke.createImageData(y,y),xe=Oe.createImageData(y,y),be=le.data,we=xe.data;for(let ge=0;ge<y;ge++){let Fe=ge/y;for(let Ae=0;Ae<y;Ae++){let ye=Ae/y,Se=jt(ye,Fe,[$,U])*.11,De=(ye*18+Fe*3+Se*9.5)*Math.PI*2,He=Math.pow(.5+.5*Math.sin(De+.35*Math.sin(De)),1.25),Ue=.5+.5*Math.sin((ye*9-Fe*6+Se*5)*Math.PI*2),at=jt(ye,Fe,[$,U,Z]),Ce=ae(ye,Fe),Ze=Math.max(0,Math.min(1,He*.52+Ue*.14+at*.24+Ce*.1)),mt=148+Ze*68+(Ce-.5)*26,Je=(ge*y+Ae)*4;be[Je]=Math.max(0,Math.min(255,Math.round(mt*1.08))),be[Je+1]=Math.max(0,Math.min(255,Math.round(mt*.98))),be[Je+2]=Math.max(0,Math.min(255,Math.round(mt*.8))),be[Je+3]=255;let ze=Math.round(Ze*255);we[Je]=ze,we[Je+1]=ze,we[Je+2]=ze,we[Je+3]=255}}Ke.putImageData(le,0,0),Oe.putImageData(xe,0,0)}let st=Ht(Xe,4.2),Mt={grass:Ba(N),rock:Ba(F),soil:Ba(me),sand:Ba(Me)},[P,O]=Ve(512);O.clearRect(0,0,512,512);{let $=qe(7001),U=(Z,ae,le,xe,be)=>{let we=Z+Math.cos(le)*xe,ge=ae+Math.sin(le)*xe;O.strokeStyle=be===0?"#423524":"#3a3320",O.lineWidth=be===0?7:3.5,O.lineCap="round",O.beginPath(),O.moveTo(Z,ae),O.lineTo(we,ge),O.stroke();let Fe=Math.max(14,Math.floor(xe*.26));for(let Ae=1;Ae<=Fe;Ae++){let ye=Ae/Fe,Se=Z+(we-Z)*ye,De=ae+(ge-ae)*ye,He=Math.sin(Math.min(1,ye*.92+.08)*Math.PI*.78)*(be===0?1.15:.92);for(let Ue of[-1,1])for(let at=0;at<3;at++){let Ce=le+Ue*(.42+$()*.78)+($()-.5)*.28,Ze=(8+$()*18)*(.55+He*.65),mt=Se+Math.cos(Ce)*Ze,Je=De+Math.sin(Ce)*Ze,ze=.42+ye*.34+$()*.24,et=Math.min(255,Math.round(40*ze+18)),ft=Math.min(255,Math.round(74*ze+28)),ea=Math.min(255,Math.round(38*ze+16));O.strokeStyle=`rgb(${et},${ft},${ea})`,O.lineWidth=1.4+$()*1.6,O.beginPath(),O.moveTo(Se,De),O.lineTo(mt,Je),O.stroke()}}if(be===0)for(let Ae=0;Ae<9;Ae++){let ye=.08+Ae/8*.8,Se=Z+(we-Z)*ye,De=ae+(ge-ae)*ye,He=xe*(.54-ye*.46);U(Se,De,le-1.1-$()*.42,He,1),U(Se,De,le+1.1+$()*.42,He,1)}};U(256,492,-Math.PI*.5,448,0),U(256,476,-Math.PI*.5-.42,290,1),U(256,476,-Math.PI*.5+.42,290,1)}let[re,X]=Ve(512);X.clearRect(0,0,512,512);{let $=qe(7209);X.strokeStyle="#3d2d1d",X.lineWidth=6,X.lineCap="round";for(let U=0;U<5;U++){let Z=-Math.PI*.5+(U-2)*.36;X.beginPath(),X.moveTo(256,485),X.lineTo(256+Math.cos(Z)*320,485+Math.sin(Z)*320),X.stroke()}for(let U=0;U<280;U++){let Z=Math.pow($(),.65)*205,ae=$()*Math.PI*2,le=256+Math.cos(ae)*Z,xe=250+Math.sin(ae)*Z*.92,be=14+$()*18,we=26+$()*34,ge=ae+($()-.5)*.8,Fe=.45+(1-Z/240)*.25+$()*.42;X.save(),X.translate(le,xe),X.rotate(ge),X.fillStyle=`rgb(${Math.min(255,Math.round(46*Fe+18))},${Math.min(255,Math.round(145*Fe+34))},${Math.min(255,Math.round(78*Fe+20))})`,X.beginPath(),X.moveTo(0,-we*.5),X.quadraticCurveTo(be*.65,0,0,we*.5),X.quadraticCurveTo(-be*.65,0,0,-we*.5),X.fill(),X.restore()}}let[de,he]=Ve(512);he.clearRect(0,0,512,512);{let $=qe(8123);for(let U=0;U<95;U++){let Z=56+$()*400,ae=508,le=150+$()*310,xe=($()-.5)*220,be=6+$()*11,we=he.createLinearGradient(Z,ae,Z+xe,ae-le),ge=$();we.addColorStop(0,"rgb(34, 48, 22)"),we.addColorStop(.45,`rgb(${68+Math.floor(ge*28)}, ${108+Math.floor(ge*28)}, ${34+Math.floor(ge*16)})`),we.addColorStop(1,`rgb(${128+Math.floor(ge*46)}, ${154+Math.floor(ge*36)}, ${56+Math.floor(ge*24)})`),he.fillStyle=we,he.beginPath(),he.moveTo(Z-be*.5,ae),he.quadraticCurveTo(Z+xe*.35-be*.35,ae-le*.55,Z+xe,ae-le),he.quadraticCurveTo(Z+xe*.35+be*.35,ae-le*.55,Z+be*.5,ae),he.closePath(),he.fill()}}let[je,$e]=Ve(256),[pt,Q]=Ve(256);{let $=qe(9101);$e.fillStyle="#3d2d20",$e.fillRect(0,0,256,256),Q.fillStyle="#707070",Q.fillRect(0,0,256,256);for(let U=0;U<420;U++){let Z=$()*256,ae=$()*256,le=2+$()*6,xe=24+$()*88,be=$()<.48;$e.fillStyle=be?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",$e.fillRect(Z,ae,le,xe),Q.fillStyle=be?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",Q.fillRect(Z,ae,le,xe)}}let j=Ht(pt,3.8),[J,H]=Ve(128),Y=H.createRadialGradient(64,64,4,64,64,62);Y.addColorStop(0,"rgba(10, 18, 13, 0.46)"),Y.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),Y.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),Y.addColorStop(1,"rgba(10, 18, 13, 0.0)"),H.fillStyle=Y,H.fillRect(0,0,128,128);let[ue,pe]=Ve(256);pe.clearRect(0,0,256,256);{let $=qe(6411);pe.fillStyle="#261a10",pe.fillRect(123,28,10,228);for(let U=0;U<34;U++){let Z=U/34,ae=(112-86*Z)*(.62+$()*.48);for(let le of[-1,1])pe.save(),pe.translate(128,194-170*Z),pe.rotate(le*(1.93-.92*Z+($()-.5)*.48)),pe.drawImage(P,-ae*.29,-ae,ae*.58,ae),pe.restore()}}let[Re,Be]=Ve(256);Be.clearRect(0,0,256,256);{let $=qe(7417);Be.fillStyle="#412e1d",Be.fillRect(119,138,18,114);for(let U=0;U<95;U++){let Z=$()*Math.PI*2,ae=Math.pow($(),.55)*86,le=128+Math.cos(Z)*ae,xe=96+Math.sin(Z)*ae*.68,be=18+$()*20,we=.48+(1-xe/180)*.4+$()*.22;Be.fillStyle=`rgb(${Math.min(255,Math.round(44*we+16))},${Math.min(255,Math.round(138*we+30))},${Math.min(255,Math.round(74*we+18))})`,Be.beginPath(),Be.arc(le,xe,be,0,Math.PI*2),Be.fill()}}let[gt,Ge]=Ve(256);Ge.clearRect(0,0,256,256);{let $=[{bx:84,tipX:62,tipY:82,w:42,c1:"#b8c0c8",c2:"#7c8590"},{bx:174,tipX:194,tipY:98,w:38,c1:"#aeb6bf",c2:"#737c86"},{bx:128,tipX:126,tipY:16,w:62,c1:"#e6edf4",c2:"#959fa9"}];for(let U of $)Ge.fillStyle=U.c1,Ge.beginPath(),Ge.moveTo(U.tipX,U.tipY),Ge.lineTo(U.bx-U.w,254),Ge.lineTo(U.bx,254),Ge.closePath(),Ge.fill(),Ge.fillStyle=U.c2,Ge.beginPath(),Ge.moveTo(U.tipX,U.tipY),Ge.lineTo(U.bx,254),Ge.lineTo(U.bx+U.w,254),Ge.closePath(),Ge.fill()}let[yt,ne]=Ve(128);ne.clearRect(0,0,128,128);{let $=ne.createLinearGradient(0,32,0,124);$.addColorStop(0,"#6c665d"),$.addColorStop(.55,"#4c4841"),$.addColorStop(1,"#2c2925"),ne.fillStyle=$,ne.beginPath(),ne.moveTo(8,124),ne.lineTo(6,94),ne.lineTo(24,58),ne.lineTo(50,38),ne.lineTo(80,42),ne.lineTo(108,66),ne.lineTo(122,98),ne.lineTo(116,124),ne.closePath(),ne.fill(),ne.fillStyle="rgba(24, 22, 19, 0.36)",ne.beginPath(),ne.moveTo(60,40),ne.lineTo(80,42),ne.lineTo(108,66),ne.lineTo(122,98),ne.lineTo(116,124),ne.lineTo(66,124),ne.closePath(),ne.fill()}let Ct=_e(a,!0,e,2),ct=_e(h,!1,e,2),ca=_e(n,!1,e,2),Zt=_e(u,!0,e,2),da=_e(p,!1,e,2),Jt=_e(C,!1,e,3),Ut=_e(f,!0,e,1),ha=_e(N,!0,e,1),qt=_e(L,!1,e,1),Wt=_e(F,!0,e,1),So=_e(D,!1,e,1),Co=_e(me,!0,e,1),To=_e(ve,!1,e,1),Po=_e(Me,!0,e,1),ko=_e(st,!1,e,1),Ao=_e(P,!0,e,1,!0),Ro=_e(re,!0,e,1,!0),Bo=_e(ue,!0,e,1,!0),Io=_e(Re,!0,e,1,!0),Fo=_e(gt,!0,e,1,!0),Lo=_e(yt,!0,e,1,!0),Do=_e(de,!0,e,1,!0),Vo=_e(je,!0,e,1),Eo=_e(j,!1,e,1),Go=_e(J,!0,e,1,!0),_o=_e(G,!1,e,4),zo=_e(q,!1,e,4),No=Ri();return{cloudNoise:No,hullPanelMap:Ct,hullPanelNormal:ct,hullPanelRoughness:ca,heatshieldMap:Zt,heatshieldBump:da,goldFoilBump:Jt,solarCellMap:Ut,grassAlbedo:ha,grassNormal:qt,rockAlbedo:Wt,rockNormal:So,soilAlbedo:Co,soilNormal:To,sandAlbedo:Po,sandNormal:ko,detailMeans:Mt,pineBoughMap:Ao,jungleLeafMap:Ro,pineBillboardMap:Bo,jungleBillboardMap:Io,spireBillboardMap:Fo,rockBillboardMap:Lo,grassBladeMap:Do,barkMap:Vo,barkNormal:Eo,softShadowDisc:Go,terrainDetailBump:_o,terrainDetailRoughness:zo,dispose:()=>{No.dispose(),Ct.dispose(),ct.dispose(),ca.dispose(),Zt.dispose(),da.dispose(),Jt.dispose(),Ut.dispose(),ha.dispose(),qt.dispose(),Wt.dispose(),So.dispose(),Co.dispose(),To.dispose(),Po.dispose(),ko.dispose(),Ao.dispose(),Ro.dispose(),Bo.dispose(),Io.dispose(),Fo.dispose(),Lo.dispose(),Do.dispose(),Vo.dispose(),Eo.dispose(),Go.dispose(),_o.dispose(),zo.dispose()}}}var tt=globalThis.THREE,Qt=.49,Bi=new tt.Vector3(0,Math.cos(Qt),Math.sin(Qt)),uo=36e5,Ii=42e5,Ot=2,Vs=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function Fi(o,e){for(let t=0;t<500;t++){let a=2*o()-1,s=o()*Math.PI*2,i=Math.sqrt(1-a*a),r=new tt.Vector3(i*Math.cos(s),a,i*Math.sin(s));if(Math.abs(r.dot(Bi))>=e)return r}return new tt.Vector3(.6,.6,.5).normalize()}function Li(o){let e=qe(o+4201),t=13e3,a=2400,i=t+a+120,r=new Float32Array(i*3),n=new Float32Array(i*3),l=new Float32Array(i),c=new Float32Array(i);for(let p=0;p<i;p++){let v=p>=t+a,m=!v&&p>=t,g=e()<(v?.5:.62),x=e()*Math.PI*2,C=g?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),T=Math.sin(C),f=T*Math.cos(x),S=Math.cos(C),w=T*Math.sin(x),M=S*Math.cos(Qt)-w*Math.sin(Qt),k=S*Math.sin(Qt)+w*Math.cos(Qt);S=M,w=k,r[p*3]=f*uo,r[p*3+1]=S*uo,r[p*3+2]=w*uo;let b=Vs[Math.floor(e()*Vs.length)],y;v?y=.9+e()*.35:m?y=.35+Math.pow(e(),1.6)*.55:y=Math.pow(e(),2.6)*.7+.1,n[p*3]=b[0]*y,n[p*3+1]=b[1]*y,n[p*3+2]=b[2]*y,v?(l[p]=2.2+e()*1.2,c[p]=1):m?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new tt.BufferGeometry;h.setAttribute("position",new tt.BufferAttribute(r,3)),h.setAttribute("color",new tt.BufferAttribute(n,3)),h.setAttribute("aSize",new tt.BufferAttribute(l,1)),h.setAttribute("aBright",new tt.BufferAttribute(c,1));let u=new tt.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aSize;
      attribute float aBright;
      varying vec3 vColor;
      varying float vBright;
      varying float vSize;
      void main() {
        vColor = color;
        vBright = aBright;
        vSize = aSize * (1.0 + aBright * 11.0);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = vSize;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uStarVisibility;
      varying vec3 vColor;
      varying float vBright;
      varying float vSize;
      void main() {
        #include <logdepthbuf_fragment>
        if (uStarVisibility < 0.01) discard;
        // Pixel offset from the sprite centre
        vec2 px = (gl_PointCoord - 0.5) * vSize;
        float r = length(px);
        // Gaussian core for every star
        float core = exp(-r * r * 1.1);
        float intensity = core;
        // Bright stars get a soft halo and diffraction spikes
        if (vBright > 0.5) {
          float halo = exp(-r * 0.32) * 0.30;
          float spikeH = exp(-abs(px.y) * 2.4) * exp(-abs(px.x) * 0.20);
          float spikeV = exp(-abs(px.x) * 2.4) * exp(-abs(px.y) * 0.20);
          float spikes = (spikeH + spikeV) * 0.45;
          intensity = core * 1.2 + halo + spikes;
        }
        float alpha = clamp(intensity, 0.0, 1.0) * uStarVisibility * 0.72;
        gl_FragColor = vec4(vColor * (1.0 + intensity * 0.35), alpha);
      }
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:tt.AdditiveBlending}),d=new tt.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function ra(o,e){let t=new Float32Array(o.length*e);return o.forEach((a,s)=>{t[s*e]=a.x,t[s*e+1]=a.y,t[s*e+2]=a.z,e===4&&(t[s*e+3]=a.w)}),t}function Di(o){let e=qe(o+9173),t=[],a=[],s=[],i=[],r=[],n=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Ot;l++){let c=Fi(e,.45),h=Math.abs(c.y)<.9?new tt.Vector3(0,1,0):new tt.Vector3(1,0,0),u=new tt.Vector3().crossVectors(h,c).normalize(),d=new tt.Vector3().crossVectors(c,u).normalize(),p=n[l%n.length],v=m=>m[0]+(m[1]-m[0])*e();t.push(c),a.push(u),s.push(d),i.push(new tt.Vector4(v(p.radius),v(p.ratio),e()*Math.PI,v(p.bright))),r.push(new tt.Vector3(...p.color))}return{dirs:t,us:a,vs:s,params:i,colors:r}}function Ia(o){let e=new tt.Group,t=Li(o),a=Di(o);e.add(t.points);let s=new tt.SphereGeometry(Ii,48,32),i=new tt.ShaderMaterial({side:tt.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:ra(a.dirs,3)},uGalU:{value:ra(a.us,3)},uGalV:{value:ra(a.vs,3)},uGalP:{value:ra(a.params,4)},uGalCol:{value:ra(a.colors,3)}},vertexShader:`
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
      uniform vec3 uGalDir[${Ot}];
      uniform vec3 uGalU[${Ot}];
      uniform vec3 uGalV[${Ot}];
      uniform vec4 uGalP[${Ot}];
      uniform vec3 uGalCol[${Ot}];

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

      // Rotated octaves avoid axis-aligned grid patterns
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64) * p * 2.03 + 3.7;
          a *= 0.5;
        }
        // Replace the two faintest octaves with their mean to retain the dust thresholds.
        return v + 0.046875;
      }

      // Procedural spiral / elliptical galaxy seen at a great distance (gnomonic projection)
      vec3 galaxyGlow(vec3 d, vec3 c, vec3 U, vec3 V, vec4 P, vec3 col, float id) {
        float cd = dot(d, c);
        if (cd < 0.25) return vec3(0.0);
        vec2 q = vec2(dot(d, U), dot(d, V)) / cd;
        float ca = cos(P.z);
        float sa = sin(P.z);
        q = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
        q.y /= P.y;
        float r = length(q) / P.x;
        if (r > 2.0) return vec3(0.0);
        float th = atan(q.y, q.x);

        // Logarithmic spiral arms with clumpy star-forming knots
        float arms = 0.5 + 0.5 * cos(2.0 * th - 2.8 * log(r + 0.04) + id * 3.0);
        arms = pow(arms, 2.4);
        float knots = fbm(vec3(q / P.x * 4.5, id * 7.0)) ;
        float disk = exp(-r * 2.8);
        float bulge = exp(-r * r * 9.0);
        float spiral = disk * (0.18 + 0.82 * arms) * (0.55 + 0.9 * knots);
        float lum = spiral * 0.85 + bulge * 1.1;
        // Soft fade so the galaxy never shows a hard outer edge
        lum *= exp(-r * r * 0.9);
        return col * lum * P.w;
      }

      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        float tilt = -0.49;
        vec3 gd = vec3(d.x, d.y * cos(tilt) - d.z * sin(tilt), d.y * sin(tilt) + d.z * cos(tilt));

        // Milky Way band with ragged edges
        float edgeWarp = fbm(gd * 1.7 + uSeed * 1.3) - 0.5;
        float h = gd.y + edgeWarp * 0.26;
        float band = exp(-abs(h) * 4.8);
        float bandWide = exp(-abs(h) * 1.7);

        // Domain-warped nebula field shared by all emission/dust layers
        vec3 q = gd * 2.1 + uSeed;
        vec3 w = vec3(fbm(q + 0.0), fbm(q + vec3(5.2, 1.3, 2.8)), fbm(q + vec3(9.1, 4.7, 1.1)));
        vec3 qq = q + 1.7 * w;
        float cloud = fbm(qq * 1.25 + 3.0);
        float dustN = fbm(qq * 2.7 - 7.0);

        // Dark dust lanes absorb the unresolved starlight behind them
        float lanes = smoothstep(0.47, 0.67, dustN);
        float starCloud = band * (0.22 + 0.78 * cloud);
        float absorb = 1.0 - lanes * 0.82 * band;
        vec3 milky = vec3(0.105, 0.098, 0.118) * starCloud * absorb;

        // Unresolved star grain inside the band
        float grain = noise(gd * 190.0) * noise(gd * 97.0 + 4.0);
        milky += vec3(0.085, 0.08, 0.095) * grain * band * band * absorb;

        // Emission nebulae: hydrogen-alpha red, oxygen-III teal, faint blue reflection
        float halpha = smoothstep(0.56, 0.80, fbm(qq * 1.7 + 11.0));
        float oiii = smoothstep(0.60, 0.86, fbm(qq * 2.4 - 5.0));
        float refl = smoothstep(0.52, 0.80, fbm(qq * 0.95 + 20.0));
        float off = 0.22 + 0.78 * bandWide;
        vec3 nebula = vec3(0.25, 0.06, 0.085) * halpha * off
          + vec3(0.03, 0.17, 0.165) * oiii * off
          + vec3(0.05, 0.085, 0.19) * refl * (0.30 + 0.70 * (1.0 - bandWide));

        // Deep space base with a faint cosmic gradient
        vec3 space = vec3(0.0015, 0.0025, 0.0050) + vec3(0.002, 0.0015, 0.0035) * (0.5 + 0.5 * gd.x);

        vec3 galaxies = vec3(0.0);
        for (int i = 0; i < ${Ot}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `}),r=new tt.Mesh(s,i);return r.frustumCulled=!1,r.renderOrder=-110,e.add(r),{group:e,setDaytimeSkyVisibility:n=>{let l=Math.max(0,Math.min(1,n));t.mat.uniforms.uStarVisibility.value=l,i.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),s.dispose(),i.dispose()}}}var Es=2.2,mo=1.52,Yt=.43,fo=.12,Fa=.121;function po(o,e){return Le(o,oe(e,-bt(o,e)))}function Gs(o,e){return{localDir:o,forward:ie(po(e,o)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function vo(o,e,t){let a=ot(o.forward,o.localDir);o.forward=ie(Le(oe(o.forward,Math.cos(e)),oe(a,Math.sin(e)))),o.facingYaw-=e,o.pitch=Math.max(-.65,Math.min(1.24,o.pitch+t))}function _s(o,e){o.height===0&&o.verticalSpeed===0&&(o.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),o.landing=0)}function zs(o,e,t,a,s,i){if(e===0)return;o.time+=e;let r=ot(o.forward,o.localDir),n=Le(oe(o.forward,t),oe(r,a)),l=oe(n,Es/Math.max(1,Math.hypot(t,a))),c=o.height>0||o.verticalSpeed>0,h=Math.exp(-(c?2.6:15)*e);if(o.velocity=Le(oe(o.velocity,h),oe(l,1-h)),o.speed=Pe(o.velocity),o.speed>.01){let d=Math.atan2(bt(o.velocity,r),bt(o.velocity,o.forward))-o.facingYaw;o.facingYaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-16*e)),o.localDir=ie(Le(o.localDir,oe(o.velocity,e/(s*1e3)))),o.forward=ie(po(o.forward,o.localDir)),o.velocity=po(o.velocity,o.localDir),c||(o.phase=(o.phase+o.speed*e/mo)%1)}o.landing*=Math.exp(-10*e),c&&(o.height+=(o.verticalSpeed-i*e*.5)*e,o.verticalSpeed-=i*e,o.height<=0&&(o.height=0,o.verticalSpeed=0,o.landing=1))}function Ns(o,e=0,t=0){let a=Math.min(1,o.height/.28),s=Math.min(1,o.speed/Es)*(1-a),i=o.phase*2*Math.PI,r=Math.sin(i)*s,n=Math.cos(i)*s,l=Math.abs(Fa*t-mo*.25*n*e);return{hips:.96-(.052+.04*Math.cos(2*i))*s-.085*o.landing-l,walk:s,air:a,sway:r,swing:n,slopeForward:e,slopeRight:t}}function Hs(o,e,{hips:t,walk:a,air:s,slopeForward:i,slopeRight:r}){let n=(o+(e===1?.5:0))%1,l=Math.max(0,2*n-1),c=Math.sin(Math.PI*l),u=(.25-n+l*l*(3-2*l))*mo*a-e*.18*s,d=u*i+e*Fa*r,p=t-fo-d-.16*c*c*a-(.17-e*.07)*s,v=Math.acos(Math.min(1,Math.hypot(p,u)/(2*Yt))),m=Math.atan2(u,p)+v,g=-2*v,x=Math.atan(i)-m-g-.34*c*c*a-.3*s;return{hip:m,knee:g,ankle:x}}var Ee=globalThis.THREE;function Vi(o,e,t,a){let s=new Ee.BoxGeometry(1,1,1,5,5,5),{position:i,normal:r}=s.attributes,n=new Ee.Vector3(o/2-a,e/2-a,t/2-a),l=new Ee.Vector3;for(let c=0;c<i.count;c++){l.fromBufferAttribute(i,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),r.setXYZ(c,l.x,l.y,l.z),i.setXYZ(c,n.x*h+a*l.x,n.y*u+a*l.y,n.z*d+a*l.z)}return s}function Ei(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new Ee.CanvasTexture(o);return t.colorSpace=Ee.SRGBColorSpace,t}function Os(o){let e=new Ee.Group;e.scale.setScalar(.001),e.name="astronaut";let t=Fs(),a=Ei(),s=(R,B,I,L)=>new Ee.MeshStandardMaterial({color:R,roughness:B,metalness:I,...L}),i=s(16776434,.84,0,{...t,normalScale:new Ee.Vector2(.68,.68)}),r=s(16119802,.32,.22),n=s(16736798,.42,.16),l=s(2634564,.76,.06,t),c=s(7767704,.34,.68),h=s(1383465,.64,.04),u=new Ee.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=s(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function p(R,B,I,L,F){return B.position.set(I,L,F),R.add(B),B}let v=(R,B,I,L)=>p(R,new Ee.Group,B,I,L);function m(R,B,I,L,F,_){let G=new Ee.Mesh(I,B);return G.castShadow=!0,G.receiveShadow=!0,p(R,G,L,F,_)}let g=(R,B,I,L,F,_,G,W,q)=>m(R,B,Vi(_,G,W,q),I,L,F);function x(R,B,I,L,F,_,G,W){let q=m(R,B,new Ee.SphereGeometry(1,24,16),I,L,F);return q.scale.set(_,G,W),q}let C=(R,B,I,L,F)=>m(R,B,new Ee.CylinderGeometry(L,L,F,24),0,I,0);function T(R,B,I){let L=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([F,_])=>new Ee.Vector2(F*I,-_*B));m(R,i,new Ee.LatheGeometry(L,20),0,0,0)}let f=p(e,new Ee.Mesh(new Ee.PlaneGeometry(1.18,.9),new Ee.MeshBasicMaterial({map:o.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);f.rotation.x=-Math.PI/2;let S=v(e,0,0,0);g(S,l,0,.015,0,.43,.25,.32,.11);let w=v(S,0,.055,0);g(w,i,0,.25,0,.466,.55,.36,.134),g(w,h,0,.033,0,.47,.09,.37,.04),g(w,c,0,.033,-.181,.14,.074,.04,.016),g(w,r,0,.387,-.014,.51,.264,.37,.102),g(w,l,0,.32,-.202,.287,.19,.081,.032),g(w,n,0,.357,-.244,.237,.065,.02,.009),g(w,d,.05,.29,-.244,.117,.021,.014,.006),C(w,l,.523,.184,.067),C(w,c,.561,.193,.033);let M=v(w,0,.716,-.015);x(M,r,0,0,0,.203,.206,.21);for(let[R,B,I,L]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])m(M,R,new Ee.SphereGeometry(B,36,22,1.5*Math.PI-I,2*I,Math.PI/2-L,2*L),0,0,0);g(M,c,0,-.024,.198,.14,.065,.028,.012),g(M,d,0,-.024,.214,.091,.016,.008,.003);let k=v(w,0,.284,.237);g(k,l,0,0,-.03,.42,.55,.17,.057),g(k,r,0,.013,.054,.36,.51,.181,.048),g(k,c,0,.056,.145,.302,.325,.021,.01),m(k,s(16777215,.49,.13,{map:a}),new Ee.PlaneGeometry(.28,.3),0,.056,.157),g(k,h,0,-.163,.144,.29,.07,.028,.012),g(k,d,.055,-.163,.16,.124,.018,.008,.003);let b=[];for(let R of[-1,1]){let B=v(M,R*.192,-.012,0);B.rotation.z=-R*Math.PI/2,C(B,h,0,.082,.045),C(B,r,.027,.066,.032),C(B,n,.045,.039,.009);let I=v(k,R*.198,0,.014);m(I,c,new Ee.CapsuleGeometry(.053,.302,6,16),0,0,0),C(I,n,.088,.055,.065),C(I,h,-.103,.056,.037);let L=new Ee.CatmullRomCurve3([new Ee.Vector3(R*.193,.14,.25),new Ee.Vector3(R*.245,.015,.21),new Ee.Vector3(R*.244,.003,-.054),new Ee.Vector3(R*.133,.18,-.173)]);m(w,c,new Ee.TubeGeometry(L,18,.022,8),0,0,0),x(w,n,R*.133,.18,-.173,.041,.041,.036);let F=v(S,R*Fa,0,0);T(F,Yt,.12),g(F,r,R*.101,-.21,.008,.058,.167,.153,.024),C(F,n,-.3,.11,.044);let _=v(F,0,-Yt,0);x(_,l,0,0,0,.104,.124,.106),g(_,c,0,0,-.086,.172,.161,.084,.04),T(_,Yt,.108),C(_,c,-.294,.101,.049);let G=v(_,0,-Yt,0);C(G,l,.035,.098,.16),g(G,h,0,-fo+.032,-.046,.213,.064,.343,.025),g(G,r,0,-.014,-.042,.205,.132,.31,.061),g(G,c,0,-.034,-.165,.204,.077,.104,.035);let W=v(w,R*.288,.424,0);T(W,.312,.095),x(W,r,0,0,0,.109,.112,.12),C(W,n,-.097,.099,.055);let q=v(W,0,-.312,0);x(q,l,0,0,0,.081,.091,.084),T(q,.25,.089),C(q,c,-.21,.082,.054),C(q,n,-.25,.076,.033);let ee=v(q,0,-.272,0);x(ee,h,0,-.069,0,.065,.102,.077),x(ee,r,R*.027,-.04,0,.052,.073,.071),x(ee,l,-R*.042,-.058,-.057,.031,.056,.033),b.push({side:R,hip:F,knee:_,ankle:G,shoulder:W,elbow:q,wrist:ee})}function y(R,B){let L=(1-Math.min(1,R.height/.28))/Math.max(.94,B.y),F=Ns(R,Ee.MathUtils.clamp(B.z*L,-.35,.35),Ee.MathUtils.clamp(-B.x*L,-.35,.35)),{hips:_,walk:G,air:W,sway:q,swing:ee}=F,D=Math.sin(R.time*2.3)*(1-G);f.material.opacity=1/(1+2*R.height),f.quaternion.setFromUnitVectors(new Ee.Vector3(0,0,1),B),S.position.set(.027*q,_+R.height,0),w.position.y=.055+.006*D,w.rotation.set(-.045-.104*G-.15*R.landing,.14*ee,.047*q),M.rotation.set(-w.rotation.x*.74+.023*D,-.1*ee,-.035*q);for(let{side:me,hip:K,knee:Te,ankle:te,shoulder:ve,elbow:Me,wrist:Ke}of b){let Xe=Hs(R.phase,me,F);K.rotation.x=Xe.hip,Te.rotation.x=Xe.knee,te.rotation.x=Xe.ankle,te.rotation.z=Math.atan(F.slopeRight),ve.rotation.set(-.14+me*(.47*ee+.38*W),0,me*(.1+.4*W+.065*G+.015*D)),Me.rotation.x=.33+.28*G+.17*me*ee+.32*W,Ke.rotation.x=-.14+.09*me*q}}function N(){let R=new Set;e.traverse(B=>{B.isMesh&&(B.geometry.dispose(),R.add(B.material))});for(let B of R)B.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:y,dispose:N}}var A=globalThis.THREE;function go(o){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}function Gi(){let o=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new A.LatheGeometry(o.map(([s,i])=>new A.Vector2(s,i)),32),t=new A.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=o.map(([,,s])=>new A.Color(s));for(let s=0;s<t.count;s++){let i=a[s%o.length];t.setXYZ(s,i.r,i.g,i.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function yo(o,e){let t=new A.Group,a=.001;t.scale.setScalar(a);let s=ma[o.finish],i=Nt(o),r=o.utility==="solar_wings",n=o.wings==="swept"?1.18:.28,l=[],c=9607065,h=2698805,u=13289147;function d(Q,j,J,H,Y,ue,pe,Re=0){let Be=new A.Matrix4().makeRotationZ(Re);Be.scale(new A.Vector3(Y,ue,pe)).setPosition(j,J,H),l.push({matrix:Be,color:Q})}let p=new A.Color(s.primaryHex);p.r>.75&&p.g>.75&&p.b>.75&&p.multiplyScalar(.84);let v=new A.MeshPhysicalMaterial({color:p,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new A.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),m=new A.MeshStandardMaterial({color:new A.Color(s.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new A.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),g=new A.MeshStandardMaterial({color:new A.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),x=new A.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),C=new A.MeshStandardMaterial({color:c,metalness:.72,roughness:.31,envMapIntensity:1.3}),T=C.clone();T.color.setHex(16777215),T.vertexColors=!0,T.metalness=.58,T.envMapIntensity=1.85;let f=new A.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),S=new A.MeshPhysicalMaterial({color:726306,metalness:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new A.Color(596524),emissiveIntensity:.28,envMapIntensity:1.45}),w=new A.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),M=new A.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new A.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65});if(o.hull==="vanguard"){let Q=new A.Shape;Q.moveTo(-2.1,-1),Q.lineTo(2.1,-1),Q.lineTo(1.5,1.05),Q.lineTo(-1.5,1.05),Q.closePath();let j=new A.ExtrudeGeometry(Q,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});j.translate(0,0,-5.25),go(j);let J=new A.Mesh(j,v);J.castShadow=!0,J.receiveShadow=!0,t.add(J);let H=[new A.Vector2(.01,5.2),new A.Vector2(.42,4.6),new A.Vector2(1.08,3),new A.Vector2(1.58,1.2),new A.Vector2(1.85,0)],Y=new A.LatheGeometry(H.reverse(),24);Y.rotateX(-Math.PI/2),Y.scale(1.12,.72,1);let ue=new A.Mesh(Y,v);ue.position.set(0,.02,-5.65),ue.castShadow=!0,t.add(ue);let pe=new A.BoxGeometry(4.2,.28,12.2),Re=new A.Mesh(pe,x);Re.position.set(0,-1.25,-.4),t.add(Re);let Be=new A.Mesh(new A.BoxGeometry(1.15,.48,7.6),m);Be.position.set(0,1.52,.8),t.add(Be);let gt=new A.Mesh(new A.TorusGeometry(.68,.095,8,32),C);gt.rotation.x=Math.PI/2,gt.position.set(0,1.82,.4),t.add(gt);let Ge=new A.Mesh(new A.CylinderGeometry(.59,.78,.32,24),m);Ge.position.set(0,1.68,.4),t.add(Ge),d(h,0,0,5.81,3.32,2.14,.12),d(c,0,1.79,3.64,1.08,.095,1.96);let yt=new A.TorusGeometry(.23,.052,6,16);for(let ne of[-1,1]){d(c,ne*1.81,0,5.86,.14,2.68,.16,ne*.29),d(u,ne*1.52,1.15,5.86,.38,.12,.18),d(h,ne*1.05,1.47,.64,.76,.12,8.1),d(c,ne*1.47,1.52,.65,.08,.15,8.25);for(let ct=0;ct<4;ct++)d(ct===2?h:c,ne*1.03,1.55,ct*1.96-2.26,.72,.08,1.86),d(u,ne*.64,1.64,ct*1.96-2.26,.07,.11,1.82);for(let ct=0;ct<7;ct++)d(c,ne*1.03,1.61,1+.22*ct,.65,.08,.08);for(let ct of[2.72,4.54])d(h,ne*.45,1.85,ct,.1,.06,.15),d(u,ne*.45,1.89,ct,.055,.035,.065);d(c,ne*.85,1.07,5.93,1.54,.065,.18),d(10318664,ne*1.54,.33,5.92,.045,1.28,.09),d(c,ne*1.46,.33,5.92,.045,1.28,.09);let Ct=new A.Mesh(yt,C);Ct.position.set(ne*1.06,.64,5.99),t.add(Ct),d(1053207,ne*1.06,.64,5.93,.42,.42,.105),d(u,ne*.36,1.88,.4,.065,.085,.76),d(c,0,1.88,.4+ne*.35,.72,.085,.07)}}else if(o.hull==="meridian"){let Q=new A.CylinderGeometry(1.85,2.05,8.8,24);Q.rotateX(Math.PI/2);let j=new A.Mesh(Q,v);j.position.set(0,0,-1.6),j.castShadow=!0,t.add(j);let J=new A.CylinderGeometry(.65,1.85,3.6,24);J.rotateX(-Math.PI/2);let H=new A.Mesh(J,v);H.position.set(0,0,-7.8),t.add(H);let Y=new A.Mesh(new A.CylinderGeometry(1.65,1.65,4,16),f);Y.rotation.x=Math.PI/2,Y.position.set(0,0,4.6),t.add(Y);for(let pe of[-1,1]){let Re=new A.Mesh(new A.CapsuleGeometry(.78,5.2,8,16),m);Re.rotation.x=Math.PI/2,Re.position.set(pe*2.55,-.2,1.2),t.add(Re)}let ue=new A.Mesh(new A.BoxGeometry(3.5,.25,10.6),x);ue.position.set(0,-1.92,-1),t.add(ue)}else{let Q=new A.CylinderGeometry(2.8,3.25,9.6,8);Q.rotateX(Math.PI/2);let j=new A.Mesh(Q,v);j.castShadow=!0,t.add(j);let J=new A.Mesh(new A.CylinderGeometry(1.65,2.8,3.2,8),m);J.rotation.x=-Math.PI/2,J.position.set(0,.1,-6.3),t.add(J);for(let Y of[-1,1]){let ue=new A.Mesh(new A.BoxGeometry(1.5,2.2,7.6),v);ue.position.set(Y*3.35,-.35,.6),t.add(ue);let pe=new A.Mesh(new A.BoxGeometry(1.56,.34,4.2),g);pe.position.set(Y*3.35,.45,.2),t.add(pe)}let H=new A.Mesh(new A.CylinderGeometry(3.45,3.45,.35,8),x);H.position.set(0,-2.65,.2),t.add(H)}let k=new A.Group,b=o.hull==="vanguard"?-4.3:o.hull==="meridian"?-6.1:-5.4,y=o.hull==="atlas"?1.55:1.02;k.position.set(0,y,b);let N=new A.SphereGeometry(1.18,18,12,0,Math.PI*2,0,Math.PI*.55);N.scale(1.05,.62,1.95);let R=new A.Mesh(N,S);k.add(R);let B=new A.Mesh(new A.TorusGeometry(1.18,.08,8,20,Math.PI),m);B.scale.set(1.05,.65,1),B.position.set(0,.02,.3),k.add(B);let I=new A.Mesh(new A.BoxGeometry(.42,.08,3.2),g);I.position.set(0,-.18,-2.1),k.add(I),t.add(k);let L=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05,F=L+(o.hull==="meridian"?1.28:.55);if(o.wings==="delta"){let Q=r?.78:5.4,j=new A.Shape;j.moveTo(0,-4.4),j.lineTo(Q,1.8),j.lineTo(Q,3.8),j.lineTo(0,4.1),j.closePath();let J=new A.ExtrudeGeometry(j,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});J.rotateX(Math.PI/2),go(J);for(let H of[-1,1]){let Y=H*(L-.35),ue=new A.Mesh(J,v);ue.scale.x=H,ue.position.set(Y,-.32,.35),ue.castShadow=!0,t.add(ue);let pe=r?H*(L-.48):Y+H*(Q-.08),Re=new A.Mesh(new A.BoxGeometry(.2,2.15,2.35),m);if(Re.position.set(pe+H*.2,r?1.32:.62,3.15),Re.rotation.z=H*(r?-.42:-.22),t.add(Re),r){d(u,pe+H*.64,2.31,3.15,.21,.07,2.36,Re.rotation.z),d(c,Re.position.x,1.32,4.35,.22,2.15,.08,Re.rotation.z);continue}let Be=new A.Mesh(new A.BoxGeometry(.24,.36,2.2),g);Be.position.set(pe+H*.36,1.38,3.15),Be.rotation.z=H*-.22,t.add(Be)}}else if(o.wings==="swept"){let j=new A.Shape;j.moveTo(0,-2),j.lineTo(6.4,1.6),j.lineTo(6.4-.2,2.9),j.lineTo(0,1.2),j.closePath();let J=new A.ExtrudeGeometry(j,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});J.rotateX(Math.PI/2),go(J);for(let H of[-1,1]){let Y=new A.Mesh(J,v);Y.scale.x=H,Y.position.set(H*(L-.25),-.15,.6),t.add(Y);let ue=new A.Mesh(new A.BoxGeometry(2.1,.14,.9),g);ue.position.set(H*(L+.5),.1,-4.1),ue.rotation.y=H*-.35,t.add(ue)}for(let H of[-1,1]){let Y=new A.Mesh(new A.BoxGeometry(.18,2.8,2.4),m);Y.position.set(H*1.45,1.65,3.8),Y.rotation.z=H*-.45,t.add(Y)}}else for(let Q of[-1,1]){let j=new A.Mesh(new A.BoxGeometry(1.1,.42,7.2),m);j.position.set(Q*(L+.35),-.5,1),t.add(j);let J=new A.Mesh(new A.CylinderGeometry(.32,.42,4.4,12),g);J.rotation.x=Math.PI/2,J.position.set(Q*(L+.95),-.5,1.4),t.add(J)}let _=[],G=[],W=Gi(),q=o.hull==="meridian"?6.4:o.hull==="atlas"?4.7:5.65,ee=o.engine==="methalox"?[[0,.52,q],[-1.25,-.45,q],[1.25,-.45,q]]:o.engine==="nerva"?[[0,0,q]]:[[-1.35,0,q],[1.35,0,q]],D=new A.CylinderGeometry(.42,1.15,16,18,1,!0);D.translate(0,-8,0);for(let[Q,j,J]of ee){let H=new A.Group;H.position.set(Q,j,J);let Y=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,ue=new A.Mesh(W,T);ue.scale.setScalar(Y),ue.castShadow=!0,ue.receiveShadow=!0,H.add(ue);let pe=new A.Mesh(new A.TorusGeometry(.54*Y,.046,6,24),C);pe.position.z=.94*Y,H.add(pe);let Re=new A.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new A.Color(i.plumeColorCore),emissiveIntensity:0});G.push(Re);let Be=new A.Mesh(new A.CircleGeometry(.46*Y,16),Re);Be.position.z=.55*Y,H.add(Be);let gt=hs(i.plumeColorCore,i.plumeColorOuter);_.push(gt);let Ge=new A.Mesh(D,gt);Ge.rotation.x=Math.PI/2,Ge.position.z=1.9*Y,Ge.scale.set(Y,Y,Y),Ge.renderOrder=800,H.add(Ge),t.add(H)}let me=new A.PointLight(new A.Color(i.plumeColorOuter),0,.036,0);if(me.position.set(0,-.4,q+6.5),t.add(me),r){let Q=new A.BoxGeometry(5.35,.068,2.35);for(let j of[-1,1]){d(h,j*(F-.2),n,1.52,.16,.18,3.72);for(let J of[-.12,3.16]){d(c,j*(F-.8),n,J,1.8,.14,.14),d(h,j*(F-.42),n,J,.25,.3,.37);let H=new A.Mesh(Q,w);H.position.set(j*(F+2.675),n,J),H.rotation.z=J>0?-j*.064:0,J>0&&(H.position.y-=.17),t.add(H)}}}else if(o.utility==="deep_dish"){let Q=new A.Mesh(new A.CylinderGeometry(.14,.2,1.8,10),C);Q.position.set(0,2.15,2.1),t.add(Q);let j=[new A.Vector2(.01,0),new A.Vector2(.5,.1),new A.Vector2(1.15,.35),new A.Vector2(1.65,.78)],J=new A.LatheGeometry(j,24),H=new A.Mesh(J,f);H.position.set(0,2.85,2.1),H.rotation.x=-.55,t.add(H)}else if(o.utility==="radiators")for(let Q of[-1,1]){let j=new A.Mesh(new A.BoxGeometry(3.4,.12,4.6),M);j.position.set(Q*(L+1.4),1.35,2.6),j.rotation.z=Q*.42,t.add(j)}else if(o.utility==="aux_tanks")for(let Q of[-1,1]){let j=new A.Mesh(new A.CapsuleGeometry(.72,4.6,8,16),f);j.rotation.x=Math.PI/2,j.position.set(Q*(L+.55),.65,1.8),t.add(j)}if(l.length){let Q=new A.InstancedMesh(new A.BoxGeometry,new A.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),l.length);l.forEach(({matrix:j,color:J},H)=>{Q.setMatrixAt(H,j),Q.setColorAt(H,new A.Color(J))}),t.add(Q)}let K=[],Te=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],te=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[Q,j,J]of Te){let H=new A.Group;H.position.set(Q,j,J);let Y=new A.Mesh(new A.CylinderGeometry(.14,.11,te,10),C);Y.position.y=-te*.5,H.add(Y);let ue=new A.Mesh(new A.CylinderGeometry(.19,.19,te*.45,10),m);if(ue.position.y=-te*.25,H.add(ue),o.gear==="hydraulic_skids"){let Re=new A.Mesh(new A.BoxGeometry(.45,.18,2.2),m);Re.position.y=-te,H.add(Re)}else{let Re=o.gear==="crater_legs"?.72:.48,Be=new A.Mesh(new A.CylinderGeometry(Re*.65,Re,.22,12),m);Be.position.y=-te,H.add(Be)}t.add(H);let pe=new A.Vector3(Math.sign(Q),0,Math.sign(J)*.3).normalize();K.push({group:H,side:pe,baseAngle:Math.sign(Q)*.34})}let ve=new A.SphereGeometry(.14,8,8),Me=new A.Mesh(ve,new A.MeshBasicMaterial({color:16726832,toneMapped:!1}));r?Me.position.set(-F-.14,n,-1.26):Me.position.set(-(L+1.2),.2,-1.2),t.add(Me);let Ke=new A.Mesh(ve,new A.MeshBasicMaterial({color:3458905,toneMapped:!1}));Ke.position.copy(Me.position),Ke.position.x*=-1,t.add(Ke);let Xe=[],Oe=new A.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:A.AdditiveBlending,depthWrite:!1,toneMapped:!1}),st=new A.ConeGeometry(.24,1.8,8,1,!0);st.translate(0,.9,0);let Mt=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[L+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(L+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let Q of Mt){let j=new A.Mesh(st,Oe);j.position.set(...Q.pos),j.rotation.set(...Q.rot),j.visible=!1,t.add(j),Xe.push({mesh:j,axis:Q.axis})}let P=us(),O=new A.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);O.rotateX(-Math.PI/2),O.scale(1.38,.62,1.78);let re=new A.Mesh(O,P);re.position.set(0,-.15,-1.2),re.renderOrder=801,t.add(re);let X=document.createElement("canvas");X.width=128,X.height=128;let de=X.getContext("2d"),he=de.createRadialGradient(64,64,8,64,64,62);he.addColorStop(0,"rgba(0,0,0,0.68)"),he.addColorStop(.55,"rgba(0,0,0,0.32)"),he.addColorStop(1,"rgba(0,0,0,0)"),de.fillStyle=he,de.fillRect(0,0,128,128);let je=new A.CanvasTexture(X),$e=new A.Mesh(new A.CircleGeometry(7.5,24),new A.MeshBasicMaterial({map:je,transparent:!0,depthWrite:!1,opacity:0}));$e.rotation.x=-Math.PI/2,$e.position.y=-4.2,t.add($e),t.traverse(Q=>{let j=Q;j.isMesh&&!j.material.transparent&&(j.castShadow=!0,j.receiveShadow=!0)});let pt=(1.2+te)*a;return{root:t,plumeMaterials:_,throatMaterials:G,entryPlasmaMaterial:P,gearPivots:K,rcsCones:Xe,engineLight:me,contactShadow:$e,shipScaleKm:a,gearFootOffsetKm:pt,dispose:()=>{je.dispose(),t.traverse(Q=>{Q.isInstancedMesh&&Q.dispose(),Q.geometry&&Q.geometry.dispose();let j=Q.material;Array.isArray(j)?j.forEach(J=>J.dispose()):j&&j.dispose()})}}}var La=class{ctx=null;masterGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),r=i.getChannelData(0),n=0,l=0,c=0;for(let w=0;w<s;w++){let M=Math.random()*2-1;n=.997*n+M*.029,l=.985*l+M*.032,c=.95*c+M*.048,r[w]=(n+l+c+M*.06)*1.4}let h=t.createBufferSource();h.buffer=i,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let v=t.createGain();v.gain.value=.16,h.connect(u),p.connect(v),v.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let m=t.createBufferSource();m.buffer=i,m.loop=!0;let g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=320,g.Q.value=1.2;let x=t.createGain();x.gain.value=0,m.connect(g),g.connect(x),x.connect(a),m.start();let C=t.createOscillator();C.type="sine",C.frequency.value=112;let T=t.createOscillator();T.type="triangle",T.frequency.value=168.5;let f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=260,f.Q.value=1.8;let S=t.createGain();S.gain.value=0,C.connect(f),T.connect(f),f.connect(S),S.connect(a),C.start(),T.start(),this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=x,this.aeroFilter=g,this.hyperGain=S,this.hyperOscA=C,this.hyperOscB=T,this.hyperFilter=f,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let r=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,r,.08),this.aeroGain.gain.setTargetAtTime(0,r,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,r,.08);return}let n=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*n):0,c=95+e*(160+n*920);this.engineGain.gain.setTargetAtTime(l,r,.07),this.engineFilter.frequency.setTargetAtTime(c,r,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,r,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,r,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),r,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter){let d=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.24:0,r,.09),this.hyperOscA.frequency.setTargetAtTime(84+d*124,r,.12),this.hyperOscB.frequency.setTargetAtTime(126+d*188,r,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,r,.12)}}playHyperJump(e){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sawtooth";let i=this.ctx.createBiquadFilter();i.type="lowpass",i.Q.value=3.2,e?(a.frequency.setValueAtTime(70,t),a.frequency.exponentialRampToValueAtTime(340,t+.42),i.frequency.setValueAtTime(180,t),i.frequency.exponentialRampToValueAtTime(2400,t+.42),s.gain.setValueAtTime(.01,t),s.gain.linearRampToValueAtTime(.28,t+.16),s.gain.exponentialRampToValueAtTime(.001,t+.52)):(a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(52,t+.36),i.frequency.setValueAtTime(1800,t),i.frequency.exponentialRampToValueAtTime(140,t+.36),s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.4)),a.connect(i),i.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.55)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var E=globalThis.THREE,$s=.03,Xt="star-prime",_i=24;function zi(o){return{id:Xt,name:o.name,category:"star",biome:"star",landable:!0,radius:o.radius,mu:o.mu,soiRadius:o.safeOrbitRadius*1.75,surfaceGravity:o.mu/(o.radius*o.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var ke=new E.Vector3,Da=new E.Vector3,Gt=new E.Vector3,Bt=new E.Vector3,Ye=new E.Vector3,Ne=new E.Vector3,Rt=new E.Vector3,It=new E.Vector3,Ft=new E.Vector3,bo=new E.Vector3,$t=new E.Vector3,Ni=new E.Vector3(1,0,0),Hi=new E.Vector3(0,1,0),Oi=new E.Vector3(0,0,1),Mo=new E.Vector3,Us=new E.Vector3,xo=new E.Quaternion,na=new E.Quaternion,la=new E.Quaternion,qs=new E.Quaternion,Ws=new E.Quaternion,Va=new E.Quaternion,Ks=new E.Quaternion,wo=new E.Matrix4;function js(o,e,t,a=1){let s=zt(o,e),i=zt(o,t);return qs.set(s[0],s[1],s[2],s[3]),Ws.set(i[0],i[1],i[2],i[3]),Va.copy(Ws).multiply(qs.invert()),a<1&&(Ks.identity(),Va.copy(Ks).slerp(Va,Math.max(0,Math.min(1,a)))),Va}function $i(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var Ea=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new E.Quaternion;targetQuat=new E.Quaternion;hyperLockedQuat=new E.Quaternion;currentTurnRate=0;angularVel=new E.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new E.Vector3(.025,.012,.035);currentCamUp=new E.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=$i(),this.shipConfig={...a},this.shipSpecs=Nt(this.shipConfig),this.audio=new La,this.renderer=new E.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.outputColorSpace=E.SRGBColorSpace,this.renderer.toneMapping=E.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=E.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new xa(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new E.Scene,this.scene.environment=Ls(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new E.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new E.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let r=.065;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new E.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new E.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new E.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=Ds(this.renderer),this.backdrop=Ia(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new E.Group,this.scene.add(this.starGroup);let n=new E.BufferGeometry,l=new E.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new E.Line(n,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let g=0;g<this.dustCount;g++)this.dustPositions[g*3]=(Math.random()-.5)*.14,this.dustPositions[g*3+1]=(Math.random()-.5)*.14,this.dustPositions[g*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new E.CanvasTexture(c),p=new E.BufferGeometry;p.setAttribute("position",new E.BufferAttribute(this.dustPositions,3));let v=new E.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:E.AdditiveBlending});this.dustPoints=new E.Points(p,v),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Ma,this.scene.add(this.hyperdriveVisual.group),this.builtShip=yo(this.shipConfig,this.textures),this.scene.add(this.builtShip.root),this.currentStarNode=pa(),this.system=Kt(t===this.currentStarNode.seed?this.currentStarNode:t);let m=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,m),this.spawnAtPlanet(m,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let s of this.planetVisuals.values())this.scene.remove(s.group),s.dispose();this.planetVisuals.clear();for(let s of this.asteroidBeltVisuals)this.scene.remove(s.group),s.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let s=this.starGroup.children[0];this.starGroup.remove(s),s.geometry&&s.geometry.dispose();let i=s.material;i&&!Array.isArray(i)&&i.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new wa(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new Sa(e.star),this.starGroup.add(this.pulsarVisual.group);else{let s=new E.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=ya(e.star);let i=new E.Mesh(s,this.starSurfaceMat);this.starGroup.add(i);let r=e.star.radius*9.5,n=new E.PlaneGeometry(r,r);this.starCoronaMat=ba(e.star),this.starCoronaMesh=new E.Mesh(n,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let s of e.planets){let i=new Ra(s,this.textures,s.id!==t);this.planetVisuals.set(s.id,i),this.scene.add(i.group)}for(let s of e.asteroidBelts){let i=new Ta(s,this.isSoftwareGl);this.asteroidBeltVisuals.push(i),this.scene.add(i.group)}let a=Lt(e.sector);this.neighborStarsVisual=new Pa(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(l=>l.treeTrunkInstanced),a=e.find(l=>l.treeCanopyInstanced&&!l.treeTrunkInstanced),s=t??a??e.find(l=>l.planet.landable),i=s?.ensureNearPatch();if(this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!s)return;let r=[...s.propGroup.children];t&&a&&r.push(a.treeCanopyInstanced,a.treeFarInstanced);let n=this.renderer.getViewport(new E.Vector4);try{for(let l of r)l.visible=!0,l.count=1;s.mesoPatch.visible=i.visible=!0,i.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(n),i.frustumCulled=!0,s.mesoPatch.visible=i.visible=!1;for(let l of r)l.visible=!1,l.count=l.instanceMatrix.count}}regenerateSystem(e){if(this.system=Kt(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=Ia(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=Kt(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=Ia(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0),this.flushTelemetryNow()}spawnAtCentralStar(){let e=es(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new E.Vector3(...e.forward).normalize(),a=new E.Vector3(...e.up).normalize(),s=new E.Vector3().crossVectors(t,a).normalize(),i=new E.Vector3().crossVectors(s,t).normalize(),r=new E.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(r),this.targetQuat.copy(this.shipQuat),Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.029).addScaledVector(Ye,.0095),this.currentCamUp.copy(Ye),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let s=this.system.planets.find(p=>p.id===e)||this.system.planets[0],i=dt(s,this.system.planets,this.simTimeS),r,n,l,c=null;if(s.category==="comet"){let p=ie(oe(i.position,-1)),v=oe(p,-1),m=ie(ot([0,1,0],p)),g=ie([m[0]*.88+p[0]*.34,.26,m[2]*.88+p[2]*.34]),x=s.radius*5.4;r=Le(i.position,oe(g,x));let C=Le(i.position,oe(v,s.radius*1.4)),T=ie(We(C,r));n=new E.Vector3(...T).normalize(),l=new E.Vector3(0,1,0)}else if(a&&s.category==="planet"){let p=Jo(s,this.system.planets,this.simTimeS);r=p.position,n=new E.Vector3(...p.forward).normalize(),l=new E.Vector3(...p.up).normalize(),c=p.velocity}else{let p=s.category==="asteroid"?Math.max(t,1.55):s.category==="dwarf_planet"?Math.max(t,.62):t,v=Zo(s,this.system.planets,this.simTimeS,p);r=v.position,n=s.category==="asteroid"?new E.Vector3(...ie(We(i.position,v.position))).normalize():new E.Vector3(...v.forward).normalize(),l=new E.Vector3(...v.up).normalize()}this.shipPos=[...r],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...i.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=s.id;let h=new E.Vector3().crossVectors(n,l).normalize(),u=new E.Vector3().crossVectors(h,n).normalize(),d=new E.Matrix4().makeBasis(h,u,n.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.029).addScaledVector(Ye,.0115),this.currentCamUp.copy(Ye),this.lastTrajectoryMs=0,this.flushTelemetryNow()}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Nt(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.root),this.builtShip.dispose(),this.builtShip=yo(this.shipConfig,this.textures),this.scene.add(this.builtShip.root)}setGameState(e){this.gameState=e,e!=="playing"&&(this.keys.clear(),this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Rt).multiplyScalar(a).addScaledVector(Ye,s).addScaledVector(Ne,-i),this.currentCamUp.copy(Ye)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){let t=Vt(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;let t=Vt(this.shipPos,this.system,this.simTimeS),a=We(this.shipPos,t.bodyPos),s=Pe(a),i=St(t.body,this.simTimeS,ie(a)),{surfaceRadiusKm:r}=kt(t.body,i),n=s-r;if(!Xo(this.isLanded,n)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Pe(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Vt(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(x=>x.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=dt(a,this.system.planets,this.simTimeS),i=ie(oe(s.position,-1)),r=ie(ot([0,1,0],i)),n=ie([i[0]*.78+r[0]*.52,.24,i[2]*.78+r[2]*.52]),l=-999;for(let x=0;x<42;x++){let C=(x-18)*.085,T=.06+x%7*.065,f=ie([i[0]*Math.cos(C)+r[0]*Math.sin(C),T,i[2]*Math.cos(C)+r[2]*Math.sin(C)]),S=St(a,this.simTimeS,f),w=_t(S,a.terrain,6),{slopeDeg:M}=kt(a,S),k=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,b=0;w.normalized>k?b+=20:b-=50,w.normalized>k&&w.normalized<.44&&(b+=16),M<14&&(b+=10),b+=bt(f,i)*12,b>l&&(l=b,n=f)}let c=St(a,this.simTimeS,n),{surfaceRadiusKm:h}=kt(a,c),u=.24;this.shipPos=Le(s.position,oe(n,h+u));let d=ie(ot([0,1,0],n));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let p=new E.Vector3(...n).normalize(),v=new E.Vector3(...d).normalize(),m=new E.Vector3().crossVectors(v,p).normalize(),g=new E.Vector3().crossVectors(m,v).normalize();this.shipQuat.setFromRotationMatrix(new E.Matrix4().makeBasis(m,g,v.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.028).addScaledVector(Ye,.0068),this.currentCamUp.copy(Ye),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.toggleEva();else if(this.eva)a==="Space"&&_s(this.eva,this.eva.frame.body.surfaceGravity);else if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingEva?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingEva&&document.pointerLockElement===this.renderer.domElement&&vo(this.eva,e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingEva&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.controllingEva)document.pointerLockElement!==this.renderer.domElement&&vo(this.eva,t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;na.setFromAxisAngle(Hi,-t*s),la.setFromAxisAngle(Ni,-a*s),this.targetQuat.multiply(na).multiply(la).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.controllingEva?this.eva.distance=E.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016,Math.min(.11,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new E.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),r=t.clone().normalize();Math.abs(i.dot(r))>.96&&r.set(1,0,0);let n=new E.Vector3().crossVectors(i,r).normalize(),l=new E.Vector3().crossVectors(n,i).normalize();wo.makeBasis(n,l,i.clone().negate()),la.setFromRotationMatrix(wo),this.targetQuat.copy(la),this.shipQuat.slerp(la,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,r=Vt(this.shipPos,this.system,i);this.simTimeS+=s;let n=Vt(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&n.distanceKm<=n.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||n.distanceKm>n.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:dt(n.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:r.body.id===n.body.id?r.bodyPos:dt(n.body,this.system.planets,i).position,u=We(c.position,h),d=We(this.shipPos,h),p=Pe(d),v=ie(d),m=St(n.body,i,v),{normal:g,surfaceRadiusKm:x}=kt(n.body,m),C=Pt(n.body,i,g),T=p-x,f=fa(n.body,p-n.body.radius),S=this.mousePitchInput,w=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let M=0,k=0,b=0;a&&(this.eva||(this.keys.has("KeyQ")&&(M+=1),this.keys.has("KeyE")&&(M-=1),M=Math.max(-1,Math.min(1,M+this.rollInput))),k=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),b=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),(k!==0||b!==0||M!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),M!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let y=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(k!==0||b!==0)&&y>0){let P=this.findBody(this.landedBodyId)||n.body,O=Pt(P,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Le(this.shipPos,oe(O,.003))}if(!this.isLanded)if(this.autopilotMode==="descent"){let P=new E.Vector3(...v).lerp(ke.set(...C),1-E.MathUtils.smoothstep(T,.012,.35)).normalize(),O=new E.Vector3().crossVectors(new E.Vector3(0,1,0),P);O.lengthSq()<.01&&O.set(1,0,0),this.alignShipToward(O.normalize(),P,t,4.5)}else if(this.sasMode==="surface_level"){let P=new E.Vector3(...C).normalize();Ne.set(0,0,-1).applyQuaternion(this.targetQuat);let O=Ne.clone().addScaledVector(P,-Ne.dot(P));O.lengthSq()<.01&&O.set(1,0,0),this.alignShipToward(O.normalize(),P,t,4.2)}else{M!==0&&(na.setFromAxisAngle(Oi,M*1.75*t),this.targetQuat.multiply(na).normalize());let P=this.shipQuat.angleTo(this.targetQuat);if(P>1e-5){let O=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),re=Math.min(O,P*6.5);this.currentTurnRate=E.MathUtils.damp(this.currentTurnRate,re,11,t);let X=Math.min(P,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,X)}else this.currentTurnRate=E.MathUtils.damp(this.currentTurnRate,0,12,t)}}let N=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let P of this.builtShip.rcsCones)P.mesh.visible=!this.isLanded&&(P.axis==="pitch+"&&S>.1||P.axis==="pitch-"&&S<-.1||P.axis==="yaw+"&&w>.1||P.axis==="yaw-"&&w<-.1||P.axis==="roll+"&&M>.1||P.axis==="roll-"&&M<-.1||N>.08&&(P.axis==="yaw+"||P.axis==="yaw-"));let R=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let P=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),P<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let O=Number.POSITIVE_INFINITY,re=!1,X=1;Ne.set(0,0,-1).applyQuaternion(this.shipQuat);let de=[Ne.x,Ne.y,Ne.z],je=to(this.hyperSpeedFactor,1e6)*s;for(let pt of this.system.planets){let Q=dt(pt,this.system.planets,this.simTimeS),j=We(Q.position,this.shipPos),J=Pe(j),H=Math.max(0,J-pt.radius);H<O&&(O=H);let Y=pt.radius+(pt.terrain?.maxElevation??0)+4,ue=bt(j,de);if(ue>0&&J<Y)re=!0;else if(je>.001&&ue>0&&ue<je+Y){let pe=Math.max(0,J*J-ue*ue);if(pe<Y*Y){let Be=Math.max(0,ue-Math.sqrt(Y*Y-pe))/je;Be<X&&(X=Be,re=Be<=.02)}}}let $e=to(this.hyperSpeedFactor,O);this.relVel=[de[0]*$e,de[1]*$e,de[2]*$e],this.shipVel=Le(c.velocity,this.relVel),this.shipPos=Le(this.shipPos,oe(this.relVel,s*X)),this.gForce=E.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=E.MathUtils.damp(this.hullTempC,22,2,t),(re||X<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let P=Math.max(this.hyperStopSpeedKmS/.2,15)*s,O=Pe(this.relVel);O<=P?this.relVel=[0,0,0]:this.relVel=oe(this.relVel,(O-P)/O),this.shipPos=Le(this.shipPos,Le(u,oe(this.relVel,s))),this.shipVel=Le(c.velocity,this.relVel),this.gForce=E.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=E.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Pe(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let P=this.findBody(this.landedBodyId)||n.body,O=this.stateOfBody(P,this.simTimeS),{surfaceRadiusKm:re}=kt(P,this.landedLocalDir),X=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,de=Pt(P,this.simTimeS,this.landedLocalDir);this.shipPos=Le(O.position,oe(de,re+X));let he=js(P,i,this.simTimeS,1);this.shipQuat.premultiply(he).normalize(),this.targetQuat.premultiply(he).normalize(),this.currentCamPos.applyQuaternion(he),this.currentCamUp.applyQuaternion(he).normalize(),this.relVel=[0,0,0],this.shipVel=[...O.velocity],this.gForce=0,this.hullTempC=E.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let P=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(n.body.atmosphere.enabled){let H=Math.max(1,n.body.atmosphere.height);P=Math.max(0,Math.min(1,1-(T-H*.45)/(H*.55)))}else{let H=Math.max(12,n.body.radius*.12);P=Math.max(0,Math.min(1,1-(T-H*.35)/(H*.65)))}let O=[0,0,0],re=Math.max(y,Pe(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){R=!0,l||(P=1);let H=l?p-this.system.star.radius:T;H<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let Y=H>8?H*.08:H>1.2?.14:H>.25?.032:H>.04?.01:.004;O=oe(v,-Y),re=Math.max(Y*2.5,.08)}else a&&this.autopilotMode==="brake"?(O=[0,0,0],re=Math.max(y,Pe(this.relVel)*2.5,.25)/.32,Pe(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(k!==0||b!==0)&&y>0&&(R=!0,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),ke.copy(Ne).multiplyScalar(k).addScaledVector(Rt,b),ke.lengthSq()>1e-6&&ke.normalize(),O=[ke.x*y,ke.y*y,ke.z*y],re=Math.max(y,.04)/1.5);let X=Pe(this.relVel),de=this.timeWarp>10?8:this.timeWarp>1?4:1,he=s/de,je=oe(u,1/de);for(let H=0;H<de;H++){let Y=i+he*H,ue=i+he*(H+1),pe=Le(h,oe(u,H/de)),Re=Le(h,oe(u,(H+1)/de));if(P>1e-4){let yt=js(n.body,Y,ue,P);ke.set(this.shipPos[0]-pe[0],this.shipPos[1]-pe[1],this.shipPos[2]-pe[2]).applyQuaternion(yt),this.shipPos=[pe[0]+ke.x,pe[1]+ke.y,pe[2]+ke.z],ke.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(yt),this.relVel=[ke.x,ke.y,ke.z],ke.set(O[0],O[1],O[2]).applyQuaternion(yt),O=[ke.x,ke.y,ke.z],this.shipQuat.premultiply(yt).normalize(),this.targetQuat.premultiply(yt).normalize(),this.currentCamPos.applyQuaternion(yt),this.currentCamUp.applyQuaternion(yt).normalize()}let Be=We(O,this.relVel),gt=Pe(Be),Ge=re*he;if(gt<=Ge?this.relVel=O:this.relVel=Le(this.relVel,oe(Be,Ge/gt)),this.shipPos=Le(this.shipPos,Le(je,oe(this.relVel,he))),this.shipVel=Le(c.velocity,this.relVel),!l&&n.body.landable){let yt=We(this.shipPos,Re),ne=Pe(yt),Ct=ie(yt),ct=St(n.body,ue,Ct),{normal:ca,surfaceRadiusKm:Zt}=kt(n.body,ct),da=Pt(n.body,ue,ca),Jt=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018;if(ne<=Zt+Jt){let Ut=bt(this.relVel,Ct),ha=R&&bt(O,Ct)>.01;if(this.shipPos=Le(Re,oe(Ct,Zt+Jt)),!ha&&(this.autopilotMode==="descent"||Ut<=0)){this.isLanded=!0,this.landedBodyId=n.body.id,this.landedLocalDir=ct,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let qt=new E.Vector3(...da).normalize();Ne.set(0,0,-1).applyQuaternion(this.shipQuat);let Wt=Ne.clone().addScaledVector(qt,-Ne.dot(qt));Wt.lengthSq()<.01&&Wt.set(1,0,0),this.alignShipToward(Wt.normalize(),qt,1,20),this.audio.playTouchdown();break}else Ut<0&&(this.relVel=We(this.relVel,oe(Ct,Ut)),this.shipVel=Le(c.velocity,this.relVel))}}}let $e=Pe(this.relVel),pt=Math.abs($e-X)/Math.max(1e-4,s)*1e3/9.81;this.gForce=E.MathUtils.damp(this.gForce,pt,6,t);let Q=$e*1e3,J=22+f*Math.pow(Math.max(0,Q-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=E.MathUtils.damp(this.hullTempC,Math.min(950,J),2.8,t)}if(this.eva&&this.updateEva(a?t:0,k,b),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let P=this.system.star.radius,O=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,re=Pe(this.shipPos);if(re>0&&re<=P+O){let X=ie(this.shipPos),de=bt(this.relVel,X);this.shipPos=oe(X,P+O),(de<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=Xt,this.landedLocalDir=St(this.starBody,this.simTimeS,X),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===Xt&&(this.hullTempC=E.MathUtils.damp(this.hullTempC,950,2.8,t));let B=this.isLanded&&this.landedBodyId?(()=>{let P=this.findBody(this.landedBodyId)||n.body,O=this.stateOfBody(P,this.simTimeS);return{body:P,bodyPos:O.position,bodyVel:O.velocity,distanceKm:Pe(We(this.shipPos,O.position))}})():Vt(this.shipPos,this.system,this.simTimeS),I=We(this.shipPos,B.bodyPos),F=this.orbitingStarMode||B.distanceKm>B.body.soiRadius?[...this.relVel]:We(this.shipVel,B.bodyVel),_=Pe(I),G=this.isLanded&&this.landedBodyId?Pt(B.body,this.simTimeS,this.landedLocalDir):ie(I),W=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:St(B.body,this.simTimeS,G),{slopeDeg:q,surfaceRadiusKm:ee}=kt(B.body,W),D=Math.max(0,_-ee),me=fa(B.body,_-B.body.radius),K=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=E.MathUtils.damp(this.gearDeployAnim,K,5.5,t);for(let P of this.builtShip.gearPivots){let O=1-this.gearDeployAnim;P.group.rotation.z=P.baseAngle*this.gearDeployAnim+Math.sign(P.baseAngle)*O*1.45,P.group.scale.y=.05+.95*this.gearDeployAnim,P.group.visible=this.gearDeployAnim>.04}let Te=y>1e-4?Math.min(1,Pe(this.relVel)/y):0,te=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,Te*.72+(R?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=E.MathUtils.damp(this.moveVisualFactor,te,8,t);let ve=this.moveVisualFactor;for(let P of this.builtShip.plumeMaterials)P.uniforms.uTime.value=this.elapsedRealS,P.uniforms.uThrottle.value=ve,P.uniforms.uPressure.value=this.hyperSpeedFactor>.1?0:me;for(let P of this.builtShip.throatMaterials)P.emissiveIntensity=ve>.01?.35+ve*1.45:0;let Me=this.hyperdriveVisual.getJumpBurst(),Ke=Math.max(this.hyperSpeedFactor,Me*.85);this.builtShip.engineLight.intensity=ve*(.42+Ke*1.45)+Me*.85,Ke>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900);let Xe=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Xe,this.elapsedRealS,this.overlayView==="none");let Oe=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Oe;let st=Math.max(0,D*1e3);if(st<110&&B.body.landable){let P=Math.max(0,1-st/110)*.68;this.builtShip.contactShadow.material.opacity=P,this.builtShip.contactShadow.position.y=-Math.max(3.6,st+1.2),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.updateCamera(t,G,D),this.updateWorldVisuals(B,I,F,D,me,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:ve,me,Pe(F)*1e3,a,this.hyperSpeedFactor);let Mt=performance.now();Mt-this.lastTelemetryMs>100&&(this.lastTelemetryMs=Mt,this.emitTelemetry(B,I,F,_,D,me,q)),this.emitNavMarkers(B,F)}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=zi(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===Xt||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,s=new E.Vector3(...Pt(e,t,this.landedLocalDir)).normalize(),i=new E.Vector3(1,0,0).applyQuaternion(this.shipQuat),r=i.sub(s.clone().multiplyScalar(i.dot(s))).normalize(),n=new E.Vector3(...We(this.shipPos,a)).addScaledVector(r,.0085).normalize(),l=new E.Vector3().crossVectors(s,r).normalize();this.eva=Gs(St(e,t,n.toArray()),St(e,t,l.toArray())),this.evaModel||(this.evaModel=Os(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>$s||(this.clearEva(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let s=this.planetVisuals.get(e.id).surfaceRadiusAt(ke.fromArray(t),a);if(s!==null)return s;if(!a)return oa(e,t,7);let i=kt(e,t);return a.fromArray(i.normal),i.surfaceRadiusKm}updateEva(e,t,a){let s=this.eva,i=this.simTimeS,r=this.findBody(this.landedBodyId);zs(s,e,t,a,s.frame?.radiusKm??r.radius,r.surfaceGravity);let n=Gt,l=this.evaGroundRadius(r,s.localDir,n),c=new E.Vector3(...Pt(r,i,s.localDir)).normalize(),h=new E.Vector3(...Pt(r,i,s.forward)).normalize(),u=new E.Vector3().crossVectors(h,c).normalize(),d=new E.Vector3(...We(this.stateOfBody(r,i).position,this.shipPos)),p=this.evaModel;p.group.position.copy(d).addScaledVector(c,l);let v=ke.copy(p.group.position).addScaledVector(c,s.height*.001).length();s.frame={body:r,center:d,radiusKm:l,up:c,fwd:h,right:u,distanceKm:v},p.group.quaternion.setFromRotationMatrix(wo.makeBasis(u,c,ke.copy(h).negate())),p.group.rotateY(-s.facingYaw),n.fromArray(Pt(r,i,n.toArray())),n.applyQuaternion(na.copy(p.group.quaternion).invert()),p.animate(s,n)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:s}=this.eva,i=Ft.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),r=this.camera.position.copy(i).addScaledVector(e.fwd,-Math.cos(s)*a*.001).addScaledVector(e.up,Math.sin(s)*a*.001),n=Da.copy(r).sub(e.center),l=n.length(),c=St(e.body,this.simTimeS,n.normalize().toArray()),h=this.evaGroundRadius(e.body,c)+32e-5;l<h&&r.addScaledVector(n,h-l),this.camera.up.copy(e.up),this.camera.lookAt(i),this.currentCamPos.copy(r),this.currentCamUp.copy(e.up)}findBody(e){return e===Xt?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===Xt?{position:[0,0,0],velocity:[0,0,0]}:dt(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(Ye).addScaledVector(Rt,-.85).addScaledVector(Ne,-.48),this.hangarFillLight.intensity=.74*E.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055,r=.0155+Math.cos(this.titleOrbitAngle*.7)*.002;It.copy(Ne).multiplyScalar(-.024).addScaledVector(Ye,r).addScaledVector(Rt,.014+i),this.camera.position.copy(It),this.camera.up.copy(Ye),Ft.copy(Rt).multiplyScalar(-.0045).addScaledVector(Ye,-.0045).addScaledVector(Ne,.006),this.camera.lookAt(Ft),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026,this.orbitDist),r=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,n=Math.sin(this.orbitPitch)*i+.003,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;It.copy(Rt).multiplyScalar(r).addScaledVector(Ye,n).addScaledVector(Ne,-l),this.currentCamPos.lerp(It,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ye,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),ke.crossVectors(It,this.currentCamUp).normalize(),Ft.copy(ke).multiplyScalar(-.0052),this.camera.lookAt(Ft),this.hangarFillLight.intensity=1.25;return}if(this.cameraMode==="cockpit")this.camera.position.copy(Ye).multiplyScalar(.0017).addScaledVector(Ne,.0046),this.camera.up.copy(Ye),Ft.copy(this.camera.position).addScaledVector(Ne,1),this.camera.lookAt(Ft);else if(this.cameraMode==="orbit"){let i=Math.max(.022,this.orbitDist),r=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,n=Math.sin(this.orbitPitch)*i,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;It.copy(Rt).multiplyScalar(r).addScaledVector(Ye,n).addScaledVector(Ne,-l),this.currentCamPos.lerp(It,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ye,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;xo.copy(this.shipQuat).slerp(this.targetQuat,i),Mo.set(0,0,-1).applyQuaternion(xo),Us.set(0,1,0).applyQuaternion(xo),ke.copy(Us),(this.isLanded||a<4)&&(Da.set(...t).normalize(),ke.lerp(Da,this.isLanded?.85:.45).normalize());let r=this.hyperdriveVisual.getJumpBurst(),n=va(this.hyperSpeedFactor,r),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+r*.005,h=.0115-l*.0046-this.hyperSpeedFactor*.0024;It.copy(Mo).multiplyScalar(-c).addScaledVector(ke,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(It,u),this.currentCamUp.lerp(ke,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=s+this.hyperSpeedFactor*9e-5+r*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=-.003+l*.0042+this.hyperSpeedFactor*.0024;Ft.copy(Mo).multiplyScalar(.018).addScaledVector(ke,p),this.camera.lookAt(Ft);let v=n.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-v)>.05&&(this.camera.fov=E.MathUtils.damp(this.camera.fov,v,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,r){let n=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(n,l,c),bo.set(n,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(ke.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(ke.set(0,0,0),this.camera.quaternion,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.quaternion.copy(this.camera.quaternion)),ke.set(n,l,c);for(let G of this.asteroidBeltVisuals)G.update(ke,this.simTimeS);let h=Da.set(t[0],t[1],t[2]).normalize(),u=h.dot(bo),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-s/(d*1.05))):0,v=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(bo).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let m=2.65+this.system.star.luminosity*.35,g=Math.max(0,Math.min(1,(u+.06)/.22)),x=m*(1-p*(1-g*.92));if(this.sunLight.intensity=this.overlayView==="hangar"?2.4:x,this.sunLight.color.set(this.system.star.colorHex),p>.02){let G=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=E.MathUtils.lerp(this.sunLight.color.r,1,G*.65),this.sunLight.color.g=E.MathUtils.lerp(this.sunLight.color.g,.58,G*.65),this.sunLight.color.b=E.MathUtils.lerp(this.sunLight.color.b,.26,G*.72)}let C=ga(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let G=C.midSkyColor,W=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+G[0]*.95),Math.min(1,.2+G[1]*.95),Math.min(1,.24+G[2]*.95)),this.hemiLight.groundColor.setRGB(W[0]*.42+.04,W[1]*.42+.04,W[2]*.42+.03);let q=Math.max(.45,Math.min(1.25,.48+C.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*v*q)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*v*Math.min(.36,.14+C.opticalDepth*.14),ke.copy(h).negate();let T=Math.max(0,1-s/(e.body.radius*1.4)),f=Math.max(0,u);this.bounceLight.position.copy(ke),this.bounceLight.intensity=this.overlayView==="hangar"?.35:T*f*E.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,C.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[2]*.95):.5);let S=os(u,Pe(t)-e.body.radius,e.body.radius,d,C.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(S),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=S*.94);let w=this.camera.position,M=n-w.x,k=l-w.y,b=c-w.z,y=[{kind:"star",pv:null,distSq:M*M+k*k+b*b,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],N=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),R=N?.lowRes?N:null;for(let G of this.system.planets){let W=this.planetVisuals.get(G.id);if(!W)continue;let q=dt(G,this.system.planets,this.simTimeS);Gt.set(q.position[0]-this.shipPos[0],q.position[1]-this.shipPos[1],q.position[2]-this.shipPos[2]);let ee=!this.orbitingStarMode&&G.id===e.body.id;!R&&W.lowRes&&Gt.length()<G.radius*_i&&(R=W),W===R&&W.advanceDetailUpgrade();let D=ee?s:Gt.length()-G.radius,me=Bt.fromArray(q.position).negate().normalize();W.update(Gt,me,this.system.star.colorHex,h,D,ee,this.simTimeS,w);let K=Gt.x-w.x,Te=Gt.y-w.y,te=Gt.z-w.z,ve=K*K+Te*Te+te*te,Me=G.atmosphere.enabled?G.radius+G.atmosphere.height:0,Ke=G.atmosphere.enabled&&ve<Me*Me;y.push({kind:"planet",pv:W,distSq:ve,insideAtmo:Ke,baseOrder:10,localSkyOrder:500})}ss(y);for(let G of y)G.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(G.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(G.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=G.baseOrder+1):G.pv&&G.pv.setRenderOrder(G.baseOrder,G.insideAtmo,G.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let B=Pe(a),I=Math.min(.18,B*.08)*Math.min(12,Math.max(1,this.timeWarp)),L=B>.002?ie(a):[0,0,-1],F=.07;for(let G=0;G<this.dustCount;G++){let W=this.dustPositions[G*3]-L[0]*I*r,q=this.dustPositions[G*3+1]-L[1]*I*r,ee=this.dustPositions[G*3+2]-L[2]*I*r;W>F&&(W-=F*2),W<-F&&(W+=F*2),q>F&&(q-=F*2),q<-F&&(q+=F*2),ee>F&&(ee-=F*2),ee<-F&&(ee+=F*2),this.dustPositions[G*3]=W,this.dustPositions[G*3+1]=q,this.dustPositions[G*3+2]=ee}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let _=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||_<.02?0:_*Math.min(.32,Math.max(0,B-.06)*.09)}projectDirection(e){return $t.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:$t.z>=-1&&$t.z<=1&&Math.abs($t.x)<=.96&&Math.abs($t.y)<=.94,x:($t.x+1)*.5,y:(1-$t.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Pe(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Bt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Bt),Bt.negate(),i=this.projectDirection(Bt)),this.targetBodyId==="star-prime")Bt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let n=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=dt(n,this.system.planets,this.simTimeS);Bt.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let r=Bt.lengthSq()>1?this.projectDirection(Bt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:r})}flushTelemetryNow(){if(this.disposed)return;let e=Vt(this.shipPos,this.system,this.simTimeS),t=We(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:We(this.shipVel,e.bodyVel),i=Pe(t),r=this.isLanded&&this.landedBodyId?this.landedLocalDir:St(e.body,this.simTimeS,ie(t)),{slopeDeg:n,surfaceRadiusKm:l}=kt(e.body,r),c=i-l,h=fa(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,c,h,n)}emitTelemetry(e,t,a,s,i,r,n){let l=Pe(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,v=c?l:s,m=Qo(h,u,d,p),g=ie(h),x=bt(u,g),C=Pe(We(u,oe(g,x))),T=e.body.id,f=e.body.name,S=s;if(this.targetBodyId==="star-prime")T="star-prime",f=this.system.star.name,S=l;else{let k=this.system.planets.find(y=>y.id===this.targetBodyId)||e.body,b=dt(k,this.system.planets,this.simTimeS);T=k.id,f=k.name,S=Pe(We(b.position,this.shipPos))}let w=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":Yo(this.isLanded,i,e.body,m,s,this.hyperSpeedActive||this.hyperStopping),M=c?"star":e.body.category;this.callbacks.onTelemetry({eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=$s,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,v-p),terrainAltitudeM:c?Math.max(0,(v-p)*1e3):Math.max(0,i*1e3),speedMs:Pe(u)*1e3,verticalSpeedMs:x*1e3,horizontalSpeedMs:C*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:r,flightPhase:w,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:M,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:T,targetBodyName:f,targetDistanceKm:S,orbital:m,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:n})}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t),this.renderer.render(this.scene,this.camera),this.bloom?.render(),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.clearEva(),this.evaModel?.dispose(),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Ui={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function ce(o,e=16,t=""){let a=Ui[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Ie(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function qi(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function Wi(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function Qs(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var Ki={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},ji=[["surface_level","Level"]],Qi=[1,10,100,1e3];function Ys(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
        ${ce("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${ce("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${ce("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${ce("pause",16)}
      </button>
    </div>

    <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
      <span class="mobile-roll-label">ROLL</span>
      <button type="button" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
      <button type="button" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
    </div>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <div class="surface-controls hidden" data-role="surface-controls"></div>
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${ce("chevronUp",14)}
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
          ${ce("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${ji.map(([P,O])=>`
            <button type="button" tabindex="-1" data-sas="${P}" class="sas-btn" title="Align ship level with horizon">${O}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${ce("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${ce("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>

          <button type="button" tabindex="-1" data-action="gear" class="dock-action-btn btn-gear" data-role="gear-btn">
            Gear Up
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${ce("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${Qi.map(P=>`
              <button type="button" tabindex="-1" data-warp="${P}" class="warp-btn tabular-nums">${P}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),r=a.querySelector('[data-reticle="top"]'),n=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),v=a.querySelector('[data-role="dom-meta"]'),m=a.querySelector('[data-role="phase-label"]'),g=a.querySelector('[data-role="vel-wrap"]'),x=a.querySelector('[data-role="vel-val"]'),C=a.querySelector('[data-role="vel-unit"]'),T=a.querySelector('[data-role="alt-val"]'),f=a.querySelector('[data-role="alt-unit"]'),S=a.querySelector('[data-role="apoapsis"]'),w=a.querySelector('[data-role="periapsis"]'),M=a.querySelector('[data-role="vspeed"]'),k=a.querySelector('[data-role="atm-bar"]'),b=a.querySelector('[data-role="hull-temp"]'),y=a.querySelector('[data-role="mute-btn"]'),N=a.querySelector('[data-role="surface-controls"]'),R=a.querySelector('[data-role="dock-toggle"]'),B=a.querySelector('[data-role="flight-dock"]'),I=a.querySelector("#hud-throttle"),L=a.querySelector('[data-role="thr-pct"]'),F=a.querySelector('[data-role="thr-toggle"]'),_=a.querySelector('[data-role="hyper-btn"]'),G=a.querySelector('[data-role="hyper-label"]'),W=a.querySelector('[data-role="circ-btn"]'),q=a.querySelector('[data-role="brake-btn"]'),ee=a.querySelector('[data-role="land-btn"]'),D=a.querySelector('[data-role="land-label"]'),me=a.querySelector('[data-role="antigrav-btn"]'),K=a.querySelector('[data-role="gear-btn"]'),Te=a.querySelector('[data-role="cam-label"]'),te=[...a.querySelectorAll("[data-sas]")],ve=[...a.querySelectorAll("[data-warp]")],Me=null;I.addEventListener("input",()=>{o.onThrottleChange(Number(I.value)/100)}),a.addEventListener("pointerdown",P=>{let O=P.target.closest("button[data-roll]");!O||Me!==null||(P.preventDefault(),Me=P.pointerId,O.setPointerCapture(P.pointerId),o.onRollChange(Number(O.dataset.roll)))});let Ke=P=>{P.pointerId===Me&&(Me=null,o.onRollChange(0))};a.addEventListener("pointerup",Ke),a.addEventListener("pointercancel",Ke),a.addEventListener("click",P=>{let O=P.target.closest("button[data-sas]");if(O){O.blur();let he=O.dataset.sas,je=t?.sasMode;o.onSASChange(je===he?"off":he);return}let re=P.target.closest("button[data-warp]");if(re){re.blur(),o.onTimeWarpChange(Number(re.dataset.warp));return}let X=P.target.closest("button[data-action]");if(!X)return;X.blur();let de=X.dataset.action;if(de==="map")o.onOpenMap();else if(de==="hangar")o.onOpenHangar();else if(de==="mute")o.onToggleMute();else if(de==="pause")o.onPause();else if(de==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),B.classList.toggle("hidden",e),R.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),R.innerHTML=e?`${ce("chevronUp",14)}<span>Show Controls</span>`:`${ce("chevronDown",14)}<span>Hide Controls</span>`;else if(de==="thr-toggle"){let he=t?.throttle??0;o.onThrottleChange(he>.05?0:1)}else if(de==="hyper")o.onToggleHyperSpeed();else if(de==="circularize")o.onAutopilot("circularize");else if(de==="brake")o.onBrake();else if(de==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?o.onLowApproach():o.onAutopilot("descent");else if(de==="antigrav")o.onToggleAntiGravity();else if(de==="gear")o.onToggleGear();else if(de==="camera"){let he=["chase","cockpit","orbit"],je=t?.cameraMode||"chase",$e=he[(he.indexOf(je)+1)%he.length];o.onCameraChange($e)}});function Xe(P,O,re){let X=(de,he)=>{he.visible?(de.style.opacity="1",de.style.transform=`translate3d(${(he.x*O).toFixed(1)}px, ${(he.y*re).toFixed(1)}px, 0)`):de.style.opacity="0"};X(c,P.prograde),X(h,P.retrograde),X(u,P.target)}function Oe(P){y.setAttribute("aria-label",P?"Unmute Audio":"Mute Audio"),y.innerHTML=P?ce("volumeX",16,"color:#94a3b8;"):ce("volume2",16)}function st(P){t=P,a.dataset.flightPhase=P.flightPhase,a.classList.toggle("on-foot",!!P.eva);let O=P.flightPhase==="landed"&&P.dominantBodyCategory!=="star";if(N.classList.toggle("hidden",!O&&!P.eva),P.eva){let H=P.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",Y=P.eva.canBoard?"F Board":"Return to ship";N.textContent=`WASD Move \xB7 Space Jump \xB7 ${H} \xB7 Wheel Zoom \xB7 ${Y} (${Math.round(P.eva.distanceM)} m)`}else O&&(N.textContent="F Exit ship");let re=Math.max(0,Math.min(1,P.hyperSpeedFactor));s.style.opacity=re>.02?String(re*.72):"0",i.setAttribute("stroke",P.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",P.hyperSpeedActive?"0.85":"0.6"),r.setAttribute("stroke",P.hyperSpeedActive?"#67e8f9":"#e2e8f0"),n.setAttribute("fill",P.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",P.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=P.targetBodyName,p.textContent=P.dominantBodyName;let X=P.dominantBodyCategory==="star"?P.starClass==="BH"?"BLACK HOLE":P.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${P.starClass} STAR`:P.dominantBodyCategory.replace("_"," ").toUpperCase();v.textContent=`${P.systemName} \xB7 ${X}`,m.textContent=P.eva?"ON FOOT":Ki[P.flightPhase]||P.flightPhase.toUpperCase(),m.className="telemetry-phase "+(P.flightPhase==="hyperdrive"?"phase-hyperdrive":P.flightPhase==="landed"?"phase-landed":P.flightPhase==="descent"||P.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let de=P.eva?{value:P.eva.speed.toFixed(1),unit:"m/s"}:Wi(P.speedMs);x.textContent=de.value,C.textContent=de.unit,g.classList.toggle("is-hyper",P.hyperSpeedActive);let he=P.eva?{value:P.eva.height.toFixed(1),unit:"m AGL"}:qi(P.altitudeKm,P.terrainAltitudeM);T.textContent=he.value,f.textContent=he.unit,S.textContent=Qs(P.orbital.apoapsisKm),w.textContent=Qs(P.orbital.periapsisKm);let je=Math.round(P.verticalSpeedMs);M.textContent=`${je>=0?`+${je}`:je} m/s`,M.style.color=je<-25&&P.terrainAltitudeM<1e3?"#fbbf24":"",k.textContent=`ATM ${P.atmPressureAtm.toFixed(2)} bar`;let $e=Math.round(P.hullTempC),pt=$e>340;b.className=pt?"telemetry-heat-warn":"",b.innerHTML=pt?`${ce("flame",12)}HULL ${$e}\xB0C`:`HULL ${$e}\xB0C`;let Q=Math.round(P.throttle*100);L.textContent=`${Q}%`,document.activeElement!==I&&(I.value=String(Q)),F.textContent=P.throttle>.05?"Cut":"Full",te.forEach(H=>{H.classList.toggle("is-active",P.sasMode===H.dataset.sas)});let j=P.hyperSpeedActive||P.flightPhase!=="landed"&&P.terrainAltitudeM>=8e3;_.disabled=!j,_.title=j?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",_.classList.toggle("is-active",P.hyperSpeedActive),_.classList.toggle("is-ready",!P.hyperSpeedActive&&j),G.textContent=P.hyperSpeedActive?"Hyper Active":"Hyper Speed",W&&W.classList.toggle("is-active",P.autopilotMode==="circularize"),q.classList.toggle("is-active",P.autopilotMode==="brake"),q.disabled=P.flightPhase==="landed"||P.speedMs<.5;let J=P.dominantBodyLandable&&P.flightPhase!=="landed";ee.classList.toggle("hidden",!J),ee.classList.toggle("is-active",P.autopilotMode==="descent"),D.textContent=P.autopilotMode==="descent"?"Landing Active":P.altitudeKm>28?"Descend & Land":"Auto-Land",me&&(me.setAttribute("aria-checked",String(P.antiGravityEnabled)),me.classList.toggle("is-active",P.antiGravityEnabled)),K.classList.toggle("is-active",P.gearDeployed),K.textContent=`Gear ${P.gearDeployed?"Down":"Up"}`,Te.textContent=P.cameraMode==="chase"?"Chase":P.cameraMode==="cockpit"?"Cockpit":"Orbit Cam",ve.forEach(H=>{H.classList.toggle("is-active",Number(H.dataset.warp)===P.timeWarp)})}function Mt(P){a.classList.toggle("hidden",!P)}return{element:a,updateTelemetry:st,updateNavMarkers:Xe,updateMute:Oe,setVisible:Mt}}function Xs(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
          ${ce("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${ce("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${ce("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${ce("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${ce("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?o.onResume():h==="hangar"?o.onOpenHangar():h==="map"?o.onOpenMap():h==="new-system"?o.onNewSystem():h==="title"&&o.onReturnTitle()});function r(l,c){t.textContent=c,a.textContent=l.dominantBodyName,s.textContent=`${Math.round(l.speedMs)} m/s`,i.textContent="\u221E"}function n(l){e.classList.toggle("hidden",!l)}return{element:e,update:r,setVisible:n}}var Yi=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Xi=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],Zi=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],Ji=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],er=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],tr=Object.entries(ma);function Zs(o){let e={...Dt},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
            ${ce("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${ce("x",16)}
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
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),r=t.querySelector('[data-spec="twr"]'),n=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),v=t.querySelector('[data-group="utility"]');c.innerHTML=tr.map(([T,f])=>`
    <button type="button" data-key="finish" data-val="${T}" aria-label="Select ${Ie(f.label)} Finish" title="${Ie(f.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${f.primaryHex};" data-swatch-check="${T}"></span>
      <span class="swatch-label">${Ie(f.label.split(" ")[0])}</span>
    </button>
  `).join("");let m=(T,f,S)=>{T.innerHTML=S.map(w=>`
      <button type="button" data-key="${f}" data-val="${w.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Ie(w.label)}</span>
        <span class="hangar-list-note">${Ie(w.note)}</span>
      </button>
    `).join("")},g=(T,f,S,w=!1)=>{T.innerHTML=S.map(M=>`
      <button type="button" data-key="${f}" data-val="${M.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Ie(M.label)}</div>
        <div class="hangar-tile-note ${w?"font-mono":""}">${Ie(M.note)}</div>
      </button>
    `).join("")};m(h,"hull",Yi),m(u,"engine",Xi),g(d,"wings",Zi),g(p,"gear",Ji),g(v,"utility",er,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",T=>{let f=T.target.closest("button[data-action]");if(f){f.blur(),f.dataset.action==="reset"?o.onChange({...Dt}):f.dataset.action==="close"&&o.onClose();return}let S=T.target.closest("button[data-key][data-val]");if(S){let w=S.dataset.key,M=S.dataset.val;o.onChange({...e,[w]:M})}});function x(T){e={...T};let f=Nt(T);a.textContent=T.name,document.activeElement!==s&&s.value!==T.name&&(s.value=T.name),i.textContent="\u221E",r.textContent=f.surfaceTWR.toFixed(2),n.textContent=`${f.dryMassTons} t`,l.textContent=`${f.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(S=>{let w=T[S.dataset.key]===S.dataset.val;S.classList.toggle("is-active",w)}),t.querySelectorAll("[data-swatch-check]").forEach(S=>{let w=T.finish===S.dataset.swatchCheck;S.innerHTML=w?ce("check",14):""})}function C(T){t.classList.toggle("hidden",!T)}return x(e),{element:t,update:x,setVisible:C}}var ar={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},or={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},Js={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function ei(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},r="all",n=Lt(i),l=(n.find(f=>f.isBlackHole)||n[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function v(){return r==="exotic"?n.filter(f=>f.isBlackHole||f.isPulsar||f.spectralClass==="WD"||f.spectralClass==="RG"||f.spectralClass==="O"):r==="habitable"?n.filter(f=>f.hasHabitableWorld):n}function m(f,S,w){i={x:i.x+f,y:i.y+S,z:i.z+w},n=Lt(i),l=(n.find(k=>k.isBlackHole)||n[0]).id,g()}function g(){if(!c||!u)return;let f=c,S=h,w=n.find(F=>F.id===l)||n[0],M=v(),k=t==="star-prime",b=k?null:f.planets.find(F=>F.id===t)||f.planets[0],y=f.planets.filter(F=>F.parentId===null),N=Math.max(...y.map(F=>F.orbitRadius*(1+F.orbitEccentricity*.45)),735e3),R=a==="all"?f.planets:a==="planet"?f.planets.filter(F=>F.category==="planet"||F.category==="moon"):f.planets.filter(F=>F.category===a),B=e==="system"?`${Ie(f.star.classificationLabel)} \xB7 ${f.star.solarMasses} M\u2609 \xB7 ${f.planets.length} Bodies \xB7 ${f.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${n.length} Star Systems in Sector \xB7 Current: ${Ie(f.name)}`,I=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Ie(s)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${ce("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${ce("disc",14)}
            Jump to Black Hole
          </button>
        `,L="";if(e==="system"){let F=f.asteroidBelts.map(K=>{let Te=34+K.innerRadiusKm/N*204,te=34+K.outerRadiusKm/N*204,ve=(Te+te)*.5,Me=Math.max(4,te-Te);return`<circle cx="270" cy="270" r="${ve}" fill="none" stroke="${K.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${K.composition==="icy"?.14:.16}" stroke-width="${Me}" stroke-dasharray="2 5" />`}).join(""),_="";f.star.isBlackHole?_=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:f.star.isPulsar?_=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:_=`
          <circle cx="270" cy="270" r="20" fill="${f.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${f.star.colorHex}" />
        `;let G=y.map((K,Te)=>{let te=34+K.orbitRadius/N*204,ve=K.orbitEccentricity,Me=te*Math.sqrt(Math.max(.15,1-ve*ve)),Ke=te*ve,Xe=K.category==="comet"?Te*53%360:0,Oe=Xe*Math.PI/180,st=K.orbitPhase0+(K.category==="comet"?0:Te*.62),Mt=Math.cos(st)*te-Ke,P=Math.sin(st)*Me,O=270+Mt*Math.cos(Oe)-P*Math.sin(Oe),re=270+Mt*Math.sin(Oe)+P*Math.cos(Oe),X=t===K.id,de=S===K.id,he=f.planets.filter(pe=>pe.parentId===K.id),je=O-270,$e=re-270,pt=Math.sqrt(je*je+$e*$e)||1,Q=O+je/pt*22,j=re+$e/pt*22,J=K.biome==="gas_giant"||K.biome==="ringed_ice_giant"?8:K.category==="planet"?5.6:K.category==="dwarf_planet"?4.4:3.8,H=270-Ke*Math.cos(Oe),Y=270-Ke*Math.sin(Oe),ue=he.map((pe,Re)=>{let Be=O+Math.cos(pe.orbitPhase0+Re)*16,gt=re+Math.sin(pe.orbitPhase0+Re)*16,Ge=t===pe.id;return`
                <g data-select-body="${pe.id}" style="cursor:pointer;">
                  <circle cx="${O}" cy="${re}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${Ge?`<circle cx="${Be}" cy="${gt}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${Be}" cy="${gt}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${H}" cy="${Y}" rx="${te}" ry="${Me}" ${Xe?`transform="rotate(${Xe} ${H} ${Y})"`:""} fill="none" stroke="${X?"#f59e0b":K.category==="comet"?"#22d3ee":K.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${X?.95:K.category==="comet"?.42:.65}" stroke-width="${X?1.5:.9}" ${X?"":`stroke-dasharray="${K.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${K.id}" style="cursor:pointer;">
                ${K.category==="comet"?`<line x1="${O}" y1="${re}" x2="${Q}" y2="${j}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${K.rings.enabled?`<ellipse cx="${O}" cy="${re}" rx="12.5" ry="4.2" transform="rotate(-22 ${O} ${re})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${X?`<circle cx="${O}" cy="${re}" r="${J+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${de?`<circle cx="${O}" cy="${re}" r="${J+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${O}" cy="${re}" r="${J}" fill="${Js[K.biome]}" />
                <text x="${O+J+5}" y="${re+3.5}" fill="${X?"#f8fafc":K.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Ie(K.name)}</text>
              </g>
              ${ue}
            </g>
          `}).join(""),W=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([K,Te])=>`
            <button type="button" data-body-filter="${K}" class="filter-pill-btn ${a===K?"is-active":""}">${Te}</button>
          `).join(""),q=R.map(K=>{let Te=t===K.id,ve=S===K.id?'<span style="color:#38bdf8;">HERE</span>':K.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':K.category==="dwarf_planet"?"DWARF":K.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${K.id}" class="body-item-btn ${Te?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${Js[K.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${K.parentId?`\u21B3 ${Ie(K.name)}`:Ie(K.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ve}</span>
            </button>
          `}).join(""),ee="";k?ee=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Ie(f.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${f.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Ie(f.star.classificationLabel)}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">${f.star.isBlackHole?"EVENT HORIZON":"PHOTOSPHERE RADIUS"}</div>
                <div class="dossier-stat-val">${Math.round(f.star.radius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">STELLAR MASS</div>
                <div class="dossier-stat-val">${f.star.solarMasses} M\u2609</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SAFE ORBIT DISTANCE</div>
                <div class="dossier-stat-val">${Math.round(f.star.safeOrbitRadius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">PHENOMENA</div>
                <div class="dossier-stat-val">${f.star.isBlackHole?"Lensing & Jets":f.star.isPulsar?"Lighthouse Beams":`${f.star.temperatureK.toLocaleString()} K`}</div>
              </div>
            </div>
          </div>
        `:b&&(ee=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Ie(b.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${or[b.category]} \xB7 ${b.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${ar[b.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(b.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${b.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${b.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${b.cometTail?.enabled?`${Math.round(b.cometTail.tailLengthKm)} km Ion/Dust`:b.atmosphere.enabled?`${b.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${b.orbitEccentricity.toFixed(2)} \xB7 ${(b.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let D=k?"star-prime":b.id,me=k?f.star.name:b.name;L=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${F}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${k?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${S==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${_}
              </g>
              ${G}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fbbf24;"></span>
                ${f.star.isBlackHole?"Black Hole":f.star.isPulsar?"Pulsar":"Host Star"}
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
              <div class="map-filter-bar">${W}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${k?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${f.star.coronaColorHex};background-color:${f.star.isBlackHole?"#000000":f.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(f.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${f.star.isBlackHole?"BLACK HOLE":f.star.isPulsar?"PULSAR":`CLASS ${f.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${q}</div>

              ${ee}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Ie(D)}" class="btn-primary-full">
                ${ce("orbit",16)}
                Transfer to ${Ie(me)} Orbit
              </button>

              ${!k&&b?.landable?`<button type="button" data-action="approach" data-target="${Ie(b.id)}" class="btn-map-secondary">
                      ${ce("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Ie(D)}" class="btn-map-ghost">
                ${ce("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let F=n.find(D=>D.id===f.id||D.seed===f.seed),_="";if(F&&w&&F.id!==w.id){let me=270+(F.galacticPosLy[0]-i.x*wt)*3.55,K=230+(F.galacticPosLy[2]-i.z*wt)*3.55,Te=270+(w.galacticPosLy[0]-i.x*wt)*3.55,te=230+(w.galacticPosLy[2]-i.z*wt)*3.55;_=`<line x1="${me}" y1="${K}" x2="${Te}" y2="${te}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let G=n.map(D=>{let K=D.galacticPosLy[0]-i.x*wt,Te=D.galacticPosLy[2]-i.z*wt,te=270+K*3.55,ve=230+Te*3.55,Me=w.id===D.id,Ke=f.id===D.id||f.seed===D.seed,Xe=!M.some(st=>st.id===D.id),Oe="";if(D.isBlackHole)Oe=`
              <ellipse cx="${te}" cy="${ve}" rx="12" ry="4.2" transform="rotate(-20 ${te} ${ve})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${te}" cy="${ve}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(D.isPulsar)Oe=`
              <line x1="${te-8}" y1="${ve-10}" x2="${te+8}" y2="${ve+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${te}" cy="${ve}" r="4.8" fill="#d8f4ff" />
            `;else{let st=D.spectralClass==="RG"||D.spectralClass==="O"?6.2:4.6;Oe=`
              <circle cx="${te}" cy="${ve}" r="9" fill="${D.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${te}" cy="${ve}" r="${st}" fill="${D.colorHex}" />
            `}return`
            <g data-select-star="${D.id}" style="cursor:pointer;" opacity="${Xe?.22:1}">
              ${Ke?`<circle cx="${te}" cy="${ve}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Me?`<circle cx="${te}" cy="${ve}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${Oe}
              ${Me||Ke||D.isBlackHole||D.isPulsar?`<text x="${te+12}" y="${ve+3.5}" fill="${Me?"#f8fafc":D.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Ie(D.name)}</text>`:""}
            </g>
          `}).join(""),W=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([D,me])=>`
            <button type="button" data-galaxy-filter="${D}" class="filter-pill-btn ${r===D?"is-active":""}" style="font-size:10px;padding:2px 8px;">${me}</button>
          `).join(""),q=M.map(D=>{let me=w.id===D.id,K=f.id===D.id||f.seed===D.seed,Te=Ya(f.galacticPosLy,D.galacticPosLy);return`
            <button type="button" data-select-star="${D.id}" class="star-list-btn ${me?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${D.coronaColorHex};background-color:${D.isBlackHole?"#000000":D.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(D.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(D.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${K?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${Te.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),ee=Ya(f.galacticPosLy,w.galacticPosLy);L=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(D=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${D}</span>
                    <button type="button" data-sector-axis="${D}" data-sector-delta="-1" aria-label="Decrease Sector ${D.toUpperCase()}" class="sector-step-btn">
                      ${ce("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[D]}</span>
                    <button type="button" data-sector-axis="${D}" data-sector-delta="1" aria-label="Increase Sector ${D.toUpperCase()}" class="sector-step-btn">
                      ${ce("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${ce("compass",12,"color:#38bdf8;")}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${_}
              ${G}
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
                <div style="display:flex;align-items:center;gap:4px;">${W}</div>
              </div>

              <div class="star-list">${q}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Ie(w.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${w.isBlackHole?"BLACK HOLE":w.isPulsar?"PULSAR":`CLASS ${w.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Ie(w.classificationLabel)} \xB7 Sector (${w.sector.x}, ${w.sector.y}, ${w.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${ee.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${w.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${w.planetCount} Planets \xB7 ${w.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${w.cometCount} Comets \xB7 ${w.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${ce("zap",16)}
                Engage Interstellar Hyperjump to ${Ie(w.name)}
              </button>

              ${w.isBlackHole||w.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${ce("globe",14,"color:#38bdf8;")}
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
              ${ce("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${ce("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${Ie(f.name)} System`:`Galactic Sector (${i.x}, ${i.y}, ${i.z})`}
            </h2>
            <div class="map-subheading">${B}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${I}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${ce("x",16)}
          </button>
        </div>
      </div>

      ${L}
    `}p.addEventListener("submit",f=>{let S=f.target.closest('[data-role="seed-form"]');if(!S)return;f.preventDefault();let w=S.querySelector("#system-seed-input"),M=parseInt(w?.value||"",10),k=Number.isFinite(M)&&M>0?M:Math.floor(1e3+Math.random()*89999);s=String(k),o.onGenerateSeed(k)}),p.addEventListener("input",f=>{f.target&&f.target.id==="system-seed-input"&&(s=f.target.value)}),p.addEventListener("click",f=>{let S=f.target.closest("button[data-tab]");if(S){e=S.dataset.tab,g();return}let w=f.target.closest("[data-select-body]");if(w){t=w.dataset.selectBody,o.onSelectTarget(t),g();return}let M=f.target.closest("button[data-body-filter]");if(M){if(a=M.dataset.bodyFilter,a!=="all"&&c){let B=a==="planet"?c.planets.filter(I=>I.category==="planet"||I.category==="moon"):c.planets.filter(I=>I.category===a);B.length>0&&!B.some(I=>I.id===t)&&(t=B[0].id,o.onSelectTarget(t))}g();return}let k=f.target.closest("[data-select-star]");if(k){l=k.dataset.selectStar,g();return}let b=f.target.closest("button[data-galaxy-filter]");if(b){r=b.dataset.galaxyFilter,g();return}let y=f.target.closest("button[data-sector-axis]");if(y){let B=y.dataset.sectorAxis,I=Number(y.dataset.sectorDelta);m(B==="x"?I:0,B==="y"?I:0,B==="z"?I:0);return}let N=f.target.closest("button[data-action]");if(!N)return;let R=N.dataset.action;if(R==="close")o.onClose();else if(R==="random-seed"){let B=Math.floor(1e3+Math.random()*89999);s=String(B),o.onGenerateSeed(B)}else if(R==="jump-bh"){let B=n.find(I=>I.isBlackHole)||Lt({x:0,y:0,z:0}).find(I=>I.isBlackHole);o.onJumpToStarSystem(B,!0),o.onClose()}else if(R==="home-sector")i={x:0,y:0,z:0},n=Lt(i),l=(n[1]||n[0]).id,g();else if(R==="transfer")o.onTransferToOrbit(N.dataset.target),o.onClose();else if(R==="approach")o.onApproachSurface(N.dataset.target),o.onClose();else if(R==="target-only")o.onSelectTarget(N.dataset.target),o.onClose();else if(R==="hyperjump-central"){let B=n.find(I=>I.id===l)||n[0];o.onJumpToStarSystem(B,B.isBlackHole||B.isPulsar),o.onClose()}else if(R==="hyperjump-exo"){let B=n.find(I=>I.id===l)||n[0];o.onJumpToStarSystem(B,!1),o.onClose()}});function x(f){c=f,s=String(f.seed),t!=="star-prime"&&!f.planets.some(S=>S.id===t)&&(t=f.planets[0]?.id||"star-prime"),u&&g()}function C(f){h=f}function T(f,S,w,M){u=f,d.classList.toggle("hidden",!f),f&&(S&&(c=S,s=String(S.seed)),w&&(h=w),t=M||h||"planet-1",g())}return{element:d,setSystem:x,setDominantBody:C,setVisible:T}}function ti(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
          ${ce("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${ce("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${ce("refreshCw",16,"color:#94a3b8;")}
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
        ${ce("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",i=>{let r=i.target.closest("button[data-action]");if(!r)return;r.blur();let n=r.dataset.action;n==="start"?o.onStart():n==="hangar"?o.onOpenHangar():n==="new-system"&&o.onNewSystem()});function a(i){let r=i.planets.filter(n=>n.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Ie(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Ie(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${r} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var si="aphelion_ship_config_v1",ai=4219,sr={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function ir(){try{let o=window.localStorage.getItem(si);if(!o)return{...Dt};let e=JSON.parse(o);return{...Dt,...e}}catch{return{...Dt}}}function oi(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=Kt(ai),r=ir(),n={...sr},l=null;function c(){g.setVisible(t==="title"&&a==="none"),x.setVisible(t==="playing"&&a==="none"),C.setVisible(a==="hangar"),T.setVisible(a==="map",i,n.dominantBodyId,n.targetBodyId),f.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&f.update(n,i.name)}function h(M){t=M,document.body.dataset.state=M,l?.setGameState(M),c()}function u(M){a=M,l?.setOverlayView(M),c()}function d(M){r=M,C.update(M),l?.updateShipConfig(M);try{window.localStorage.setItem(si,JSON.stringify(M))}catch{}}function p(){let M=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(M)}function v(M){l?.regenerateSystem(M)}function m(){s=!s,l?.audio.setMuted(s),x.updateMute(s)}let g=ti({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:p}),x=Ys({onThrottleChange:M=>l?.setThrottle(M),onRollChange:M=>l?.setRollInput(M),onSASChange:M=>l?.setSASMode(M),onToggleGear:()=>l?.toggleGear(),onCameraChange:M=>l?.setCameraMode(M),onTimeWarpChange:M=>l?.setTimeWarp(M),onAutopilot:M=>l?.engageAutopilot(M),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(n.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:m,onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),C=Zs({onChange:d,onClose:()=>u("none")}),T=ei({onSelectTarget:M=>l?.setTargetBody(M),onTransferToOrbit:M=>l?.spawnAtPlanet(M,.34),onApproachSurface:M=>l?.initiateLowApproach(M),onJumpToStarSystem:(M,k)=>l?.jumpToStarSystem(M,k),onGenerateSeed:v,onClose:()=>u("none")}),f=Xs({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{p(),h("playing")},onReturnTitle:()=>h("title")});o.appendChild(g.element),o.appendChild(x.element),o.appendChild(C.element),o.appendChild(T.element),o.appendChild(f.element),g.update(i),C.update(r),T.setSystem(i),x.updateTelemetry(n),x.updateMute(s);let w=new URLSearchParams(window.location.search).get("autostart")==="1";l=new Ea(e,ai,r,{onTelemetry:M=>{n=M,x.updateTelemetry(M),T.setDominantBody(M.dominantBodyId),t==="paused"&&a==="none"&&f.update(M,i.name)},onNavMarkers:M=>{let k=e.clientWidth||window.innerWidth,b=e.clientHeight||window.innerHeight;x.updateNavMarkers(M,k,b)},onSystemChanged:M=>{i=M,g.update(M),T.setSystem(M)}}),w?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",M=>{let k=M.target?.tagName;if(!(k==="INPUT"||k==="TEXTAREA")){if(t==="title"&&a==="none"){(M.code==="Enter"||M.code==="Space")&&(M.preventDefault(),h("playing"));return}if(M.code==="Escape"){M.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}M.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):M.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):M.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):M.code==="KeyM"&&t==="playing"&&m()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",oi):oi();})();
