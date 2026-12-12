(()=>{function Ee(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function nt(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ka(o){return o*o*o*(o*(o*6-15)+10)}function rt(o,e,t){return o+(e-o)*t}function ma(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),n=Math.floor(t),r=o-s,l=e-i,c=t-n,d=Ka(r),u=Ka(l),h=Ka(c),p=nt(s,i,n,a),b=nt(s+1,i,n,a),f=nt(s,i+1,n,a),v=nt(s+1,i+1,n,a),C=nt(s,i,n+1,a),S=nt(s+1,i,n+1,a),T=nt(s,i+1,n+1,a),m=nt(s+1,i+1,n+1,a),x=rt(p,b,d),M=rt(f,v,d),y=rt(C,S,d),k=rt(T,m,d),w=rt(x,M,u),g=rt(y,k,u);return rt(w,g,h)*2-1}function ta(o,e,t,a,s,i=2.08,n=.5){let r=0,l=.5,c=1,d=0;for(let u=0;u<s;u++)r+=l*ma(o*c,e*c,t*c,a+u*31),d+=l,c*=i,l*=n;return r/d}function ja(o,e,t,a,s){let i=0,n=.5,r=1,l=1,c=0;for(let d=0;d<s;d++){let u=ma(o*r,e*r,t*r,a+d*53),h=Math.max(0,1-Math.sqrt(u*u+.012));h*=h*l,l=Math.min(1,Math.max(0,h*1.8)),i+=h*n,c+=n,r*=2.12,n*=.48}return i/c*2-1}function ui(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=o*r,d=e*r,u=t*r,h=Math.floor(c),p=Math.floor(d),b=Math.floor(u);if(nt(h,p,b,a+911+n*137)<s*.65){let v=h+.36+.28*nt(h+3,p,b,a+17),C=p+.36+.28*nt(h,p+5,b,a+29),S=b+.36+.28*nt(h,p,b+7,a+43),T=c-v,m=d-C,x=u-S,M=Math.sqrt(T*T+m*m+x*x),y=.15+.09*nt(h,p,b,a+71);if(M<y*1.45){let k=M/y;if(k<1){let w=(k*k-1)*.9;i+=w*l}else{let w=(k-1)/.45,g=Math.sin((1-w)*Math.PI*.5);i+=g*g*.22*l}}}}return i}function pi(o,e,t,a,s){let i=ta(o*1.3,e*1.3,t*1.3,a+611,2),n=ta(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=ja(o*2.6+i*.9,e*2.6+n*.9,t*2.6-i*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*s)}function mi(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,n=o*i,r=e*i,l=t*i,c=Math.floor(n),d=Math.floor(r),u=Math.floor(l),h=0;for(let p=-1;p<=1;p++)for(let b=-1;b<=1;b++)for(let f=-1;f<=1;f++){let v=c+f,C=d+b,S=u+p;if(nt(v,C,S,a+1301)>=s)continue;let T=v+.25+.5*nt(v+3,C,S,a+1307),m=C+.25+.5*nt(v,C+5,S,a+1311),x=S+.25+.5*nt(v,C,S+7,a+1313),M=Math.sqrt(T*T+m*m+x*x),y=Math.max(-1,Math.min(1,(o*T+e*m+t*x)/M)),k=Math.acos(y),w=.035+.02*nt(v,C,S,a+1319),g=k/w;if(g>=1)continue;let D=.35+.25*nt(v,C,S,a+1327),A=Math.pow(1-g,2.2)*D;g<.22&&(A-=D*.3*(1-g/.22)),h+=A}return h}var Ya=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function fi(o,e,t,a){let s=ta(o*37,e*37,t*37,a+433,3)*.018,i=e*.8-t*.6+s,n=o*.8+e*.36+t*.48-s*.7,r=o*.6-e*.48-t*.64+s*.4,l=0;for(let c=0;c<Ya.length;c++){let d=Ya[c],u=d[0],h=ma(i*u,n*u,r*u,a+577+c*31);l+=(.32-Math.sqrt(h*h+.001))*d[1]}return l}function _t(o,e,t=6,a,s){let[i,n,r]=o,l=e.seed,c=ta(i*1.9,n*1.9,r*1.9,l+11,4),d=ja(i*4.8,n*4.8,r*4.8,l+101,5),u=ja(i*26,n*26,r*26,l+307,2)*.11,h=a??1,p=s??(t>5?1:0),b=ui(i,n,r,l,e.craterDensity),f=Math.max(0,Math.min(1,(c+.18)*1.3)),v=e.ridgeSharpness??.5,C=Math.max(0,Math.min(1,(c+.05)*2.2)),S=pi(i,n,r,l,v)*C*(.34+.3*v),T=mi(i,n,r,l,e.volcanoDensity??.15*v),m=c*.58+d*(.34+.28*v)*f+b+u*(.45+.55*f)+S+T,x=Math.min(1,Math.max(0,(m-(e.hasOcean?e.oceanLevel:-.25))*5)),M=h>0?fi(i,n,r,l)*h:0,y=M*(.6+.4*x),k=m+y,w=p>0?ta(i*21500,n*21500,r*21500,l+709,3)*13e-5*p:0,g=k+w,D=g,A=!1;e.hasOcean&&g<e.oceanLevel&&(A=!0,g=e.oceanLevel);let B=Math.abs(n),R=Math.max(0,Math.min(1,(B-.72+c*.08)*5)),L,F,O;if(A){let E=Math.max(0,e.oceanLevel-(c*.58+d*.34*f)),q=Math.exp(-E*8);L=e.oceanColor[0]+q*.06,F=e.oceanColor[1]+q*.19,O=e.oceanColor[2]+q*.18}else{let E=e.hasOcean?(g-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(g+.62)/1.4,q=Math.max(0,Math.min(1,E));if(q<.32){let _=q/.32;L=rt(e.lowColor[0],e.midColor[0],_),F=rt(e.lowColor[1],e.midColor[1],_),O=rt(e.lowColor[2],e.midColor[2],_)}else if(q<.7){let _=(q-.32)/.38;L=rt(e.midColor[0],e.highColor[0],_),F=rt(e.midColor[1],e.highColor[1],_),O=rt(e.midColor[2],e.highColor[2],_)}else{let _=(q-.7)/.3;L=rt(e.highColor[0],e.peakColor[0],_),F=rt(e.highColor[1],e.peakColor[1],_),O=rt(e.highColor[2],e.peakColor[2],_)}let Z=.78+.36*Math.max(0,Math.min(1,.5+y*3.8))+.14*ma(i*110,n*165,r*110,l+521);L*=Z,F*=Z,O*=Z}return R>.01&&e.hasOcean&&(L=rt(L,.86,R*.85),F=rt(F,.91,R*.85),O=rt(O,.96,R*.85)),{features:b+T,relief:M,regionalHeight:k,elevationKm:g*e.maxElevation,normalized:g,rawNormalized:D,color:[Math.max(0,Math.min(1,L)),Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,O))],isOcean:A}}var $o=`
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
    ${Ya.map(([o,e],t)=>`{
      float n = terrainNoise(p * ${o}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var wt=120,Qa=4219,Uo=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],qo=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],Wo=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],Xa={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function Ko(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function Za(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function Lt(o){let e=Ko(o.x,o.y,o.z,901),t=Ee(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let n=0;n<i;n++){let r,l,c;if(a&&n===0)l=Qa,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=Ko(o.x,o.y,o.z,n*31+101);let y=t();y<.08?r="BH":y<.14?r="NS":y<.21?r="WD":y<.28?r="RG":y<.36?r="O":y<.45?r="B":y<.55?r="A":y<.67?r="F":y<.8?r="G":y<.91?r="K":r="M";let k=Math.floor(100+t()*899);r==="BH"?c=`${qo[Math.floor(t()*qo.length)]}-${k%99}`:r==="NS"?c=`${Wo[Math.floor(t()*Wo.length)]}-${k%99}`:c=`${Uo[Math.floor(t()*Uo.length)]}-${k}`}let d=n/i*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(wt*.44),h=Math.cos(d)*u,p=Math.sin(d)*u,b=a&&n===0?0:(t()-.5)*(wt*.28),f=[o.x*wt+h,o.y*wt+b,o.z*wt+p],v=Xa[r],C=v.massRange[0]+t()*(v.massRange[1]-v.massRange[0]),S=r==="BH"?5:r==="NS"?4:6+n%3,T=2+n%2,m=2,x=r==="WD"?1:2,M=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${n}`,seed:l,name:c,sector:{...o},galacticPosLy:f,spectralClass:r,classificationLabel:v.label,colorHex:v.colorHex,coronaColorHex:v.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:S,dwarfCount:T,cometCount:m,asteroidBeltCount:x,hasHabitableWorld:M,solarMasses:Number(C.toFixed(2))})}return s}function fa(){return Lt({x:0,y:0,z:0})[0]}var jo=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],Ja=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],eo=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],to=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],ao=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function aa(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function vi(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function oa(o){return o*2.399963229728653%(Math.PI*2)}function Yo(o,e){let t=Math.cos(e),a=Math.sin(e);return[o[0]*t+o[2]*a,o[1],-o[0]*a+o[2]*t]}function Kt(o){let e=null,t;typeof o=="number"?(t=o,t===Qa&&(e=fa())):(e=o,t=o.seed);let a=Ee(t),s,i,n,r,l;if(e)s=e.spectralClass,i=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let w=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=w[Math.floor(a()*w.length)];let g=jo[Math.floor(a()*jo.length)],D=Math.floor(100+a()*899);i=`${g}-${D}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=Xa[s],d=s==="BH",u=s==="NS",h=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,b=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),f=d?h*9.8:u?h*9.5:h*3.6,v={name:d?`${i} Singularity`:u?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:c.label,isBlackHole:d,isPulsar:u,radius:h,safeOrbitRadius:f,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:d?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:d?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:d||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:b,luminosity:c.luminosity},C=vi(s),S=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],T=[.22,.55,.69,.41,.64,.85,.34,1.12],m=[];for(let w=0;w<C.length;w++){let g=C[w],D=Ja[w%Ja.length],A=D[Math.floor(a()*D.length)],B=`planet-${w}`,R=975+a()*325,L=8.6+a()*2.4;g==="volcanic"?(R=775+a()*188,L=7.4+a()*1.8):g==="terrestrial"?(R=1350+a()*275,L=9.81):g==="ocean_archipelago"?(R=1200+a()*238,L=9.2):g==="emerald_jungle"?(R=1450+a()*275,L=10.6):g==="arid_canyon"?(R=1025+a()*225,L=6.4+a()*1.4):g==="gas_giant"?(R=3200+a()*600,L=22.5):g==="ringed_ice_giant"?(R=2650+a()*475,L=16.4):g==="cryogenic"?(R=1050+a()*262,L=7.8+a()*1.5):g==="barren_crater"&&(R=850+a()*200,L=4.6+a()*1.1);let F=L/1e3*R*R,O=S[w]*(.96+a()*.08),E=w===1?.012:.018+a()*.045,q=(a()-.5)*.5,Y=oa(m.length),Z=w===1?.55:T[w]+(a()-.5)*.08,_=Math.sqrt(v.mu/O),ae=2*Math.PI*O/_,N=Math.max(R*9.5,O*.068),ye=aa(g,a,R,t+(w+1)*7919),be={enabled:g==="gas_giant"||g==="ringed_ice_giant"||g==="emerald_jungle"&&a()>.3||g==="cryogenic"&&a()>.4,innerRadius:g==="ringed_ice_giant"?1.35:1.44,outerRadius:g==="gas_giant"?2.65:g==="ringed_ice_giant"?2.45:2.05,tiltRad:g==="gas_giant"?.36:g==="ringed_ice_giant"?.48:.24,colorInner:g==="gas_giant"?"#e2caa3":g==="ringed_ice_giant"?"#92dcff":g==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:g==="gas_giant"?"#8c7254":g==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:g==="gas_giant"?.82:g==="ringed_ice_giant"?.76:.48};if(m.push({id:B,name:A,category:"planet",biome:g,landable:ye.landable,radius:R,mu:F,surfaceGravity:L,soiRadius:N,orbitRadius:O,orbitEccentricity:E,orbitInclination:q,orbitNodeAngle:Y,orbitPhase0:Z,orbitalSpeed:_,orbitalPeriod:ae,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:ye.atmosphere,rings:be,terrain:ye.terrain}),w===1||g==="gas_giant"||g==="ringed_ice_giant"){let Me=m.length,Ne=Ja[5],Ye=Ne[Me%Ne.length],Pe=w===1?"barren_crater":g==="gas_giant"?"volcanic":"cryogenic",Qe=w===1?385+a()*80:525+a()*120,gt=Pe==="barren_crater"?2.2:4.1,P=gt/1e3*Qe*Qe,U=w===1?R*4.2:R*3.9,de=Math.sqrt(F/U),te=2*Math.PI*U/de,ue=aa(Pe,a,Qe,t+Me*13001);m.push({id:`moon-${B}`,name:Ye,category:"moon",biome:Pe,landable:!0,radius:Qe,mu:P,surfaceGravity:gt,soiRadius:Qe*4.8,orbitRadius:U,orbitEccentricity:.015,orbitInclination:(Me%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:oa(Me),orbitPhase0:w===1?2.05:1.15,orbitalSpeed:de,orbitalPeriod:te,rotationPeriod:te,axialTilt:.05,parentId:B,atmosphere:ue.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:ue.terrain})}}let x=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&x.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let M=2;for(let w=0;w<M;w++){let g=ao[(Math.floor(a()*ao.length)+w*3)%ao.length],D=70+a()*55,A=.85+a()*.7,B=A/1e3*D*D,R=226500+w*14400+(a()-.5)*5400,L=Math.sqrt(v.mu/R),F=2*Math.PI*R/L,O=aa("metallic_asteroid",a,D,t+(w+1)*31337);m.push({id:`asteroid-${w}`,name:g,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:D,mu:B,surfaceGravity:A,soiRadius:Math.max(D*14,1800),orbitRadius:R,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:oa(m.length),orbitPhase0:.45+w*2.4+a()*.4,orbitalSpeed:L,orbitalPeriod:F,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:O.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:O.terrain})}let y=e?.dwarfCount??2;for(let w=0;w<y;w++){let g=eo[(Math.floor(a()*eo.length)+w*2)%eo.length],D=240+a()*120,A=1.4+a()*.9,B=A/1e3*D*D,R=624e3+w*72e3+a()*24e3,L=Math.sqrt(v.mu/R),F=2*Math.PI*R/L,O=aa("dwarf_ice",a,D,t+(w+1)*44221);m.push({id:`dwarf-${w}`,name:g,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:D,mu:B,surfaceGravity:A,soiRadius:Math.max(D*11,3750),orbitRadius:R,orbitEccentricity:.13+a()*.12,orbitInclination:(w%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:oa(m.length),orbitPhase0:.8+w*2.1+a()*.4,orbitalSpeed:L,orbitalPeriod:F,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:O.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:O.terrain})}let k=e?.cometCount??2;for(let w=0;w<k;w++){let g=to[(Math.floor(a()*to.length)+w*3)%to.length],D=80+a()*35,A=.72+a()*.35,B=A/1e3*D*D,R=312e3+w*126e3+a()*36e3,L=.52+a()*.14,F=Math.sqrt(v.mu/R),O=2*Math.PI*R/F,E=aa("comet_nucleus",a,D,t+(w+1)*65537);m.push({id:`comet-${w}`,name:g,category:"comet",biome:"comet_nucleus",landable:!0,radius:D,mu:B,surfaceGravity:A,soiRadius:Math.max(D*16,2200),orbitRadius:R,orbitEccentricity:L,orbitInclination:(w%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:oa(m.length),orbitPhase0:w===0?.38:2.35+a()*.6,orbitalSpeed:F,orbitalPeriod:O,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:E.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:E.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:w===0?"#4be0ff":"#74c6ff",dustColorHex:w===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:i,sector:n,galacticPosLy:r,star:v,planets:m,asteroidBelts:x}}function dt(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),n=o.orbitEccentricity,r=i+n*Math.sin(i);for(let M=0;M<8;M++){let y=r-n*Math.sin(r)-i,k=1-n*Math.cos(r);r-=y/Math.max(1e-6,k)}let l=Math.cos(r),c=Math.sin(r),d=o.orbitRadius,u=d*Math.sqrt(Math.max(1e-6,1-n*n)),h=d*(l-n),p=u*c,b=Math.cos(o.orbitInclination),f=Math.sin(o.orbitInclination),v=o.orbitNodeAngle??0,C=a/Math.max(1e-6,1-n*l),S=-d*c*C,T=u*l*C,m=Yo([h,p*f,p*b],v),x=Yo([S,T*f,T*b],v);if(o.parentId){let M=e.find(y=>y.id===o.parentId);if(M){let y=dt(M,e,t);for(let k=0;k<3;k++)m[k]+=y.position[k],x[k]+=y.velocity[k]}}return{position:m,velocity:x}}function Nt(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),n=Math.cos(s*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-i*r,n*r,i*l,n*l]}function Qo(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-s*r),d=2*(s*n-t*l),u=2*(t*r-a*n);return[n+i*c+(a*u-s*d),r+i*d+(s*c-t*u),l+i*u+(t*d-a*c)]}function Tt(o,e,t){return Qo(Nt(o,e),t)}function St(o,e,t){let a=Nt(o,e);return Qo([-a[0],-a[1],-a[2],a[3]],t)}var Dt={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},gi={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},yi={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},bi={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},Mi={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},xi={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},va={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function zt(o){let e=gi[o.hull],t=yi[o.engine],a=bi[o.wings],s=Mi[o.gear],i=xi[o.utility],n=e.dryMass+t.mass+a.mass+s.mass+i.mass,r=e.fuelCap+i.fuelBonus,l=n+r,c=t.isp+i.ispBonus,d=9.80665,u=c*d*Math.log(l/n),h=t.thrustKN/(l*d);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(h.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Te(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function We(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function Re(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function re(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function Mt(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function st(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function ce(o){let e=Te(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function Vt(o,e,t){let a=null,s=null,i=null;for(let n of e.planets){let r=dt(n,e.planets,t),l=Te(We(o,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!i||l<i.distanceKm)&&(i=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!s||l<s.distanceKm)&&(s=c))}return a||s||i}function Xo(o,e,t,a){let s=Math.max(1e-6,Te(o)),i=Te(e),r=.5*(i*i)-t/s,l=st(o,e),c=Te(l),d=st(e,l),u=[d[0]/t-o[0]/s,d[1]/t-o[1]/s,d[2]/t-o[2]/s],h=Te(u),p=r>=0||h>=.999,b=Math.abs(r)>1e-9?-t/(2*r):1e9,f=c*c/t,v=f/(1+h),C=p?1/0:f/Math.max(1e-5,1-h),S=v-a,T=p?1/0:C-a,m=!p&&b>0?2*Math.PI*Math.sqrt(b*b*b/t):1/0,x=Math.sqrt(2*t/s)*1e3,M=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:b,eccentricity:h,apoapsisKm:T,periapsisKm:S,orbitalPeriodS:m,speedMs:i*1e3,escapeSpeedMs:x,circularSpeedMs:M,isEscaping:p}}function ga(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function sa(o,e,t=6){let a=_t(e,o.terrain,t);return o.radius+a.elevationKm}function kt(o,e){let t=ce(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=ce(st(a,t)),i=st(t,s),n=Math.min(18e-5,.008/o.radius),r=sa(o,t,7),l=ce(Re(t,re(s,n))),c=ce(Re(t,re(i,n))),d=sa(o,l,7),u=sa(o,c,7),h=re(t,r),p=re(l,d),b=re(c,u),f=We(p,h),v=We(b,h),C=ce(st(f,v));Mt(C,t)<0&&(C=re(C,-1));let S=Math.max(-1,Math.min(1,Mt(C,t))),T=Math.acos(S)*180/Math.PI;return{normal:C,slopeDeg:T,surfaceRadiusKm:r}}function Zo(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Jo(o,e){return!o&&e>=4}function es(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function ya(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,n=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,n*.75)}}function ts(o,e,t,a=.36){let s=dt(o,e,t),i=o.radius*(1+a),n=ce(re(s.position,-1)),l=ce(st([0,1,0],n)),c=ce([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),d=ce(st([0,1,0],c)),u=Math.sqrt(o.mu/i),h=Re(s.position,re(c,i)),p=Re(s.velocity,re(d,u));return{position:h,velocity:p,forward:d,up:c}}function as(o,e,t){let a=dt(o,e,t),s=ce(re(a.position,-1)),i=ce(st([0,1,0],s)),n=ce([s[0]*.15+i[0]*.99,s[1]*.15+i[1]*.99,s[2]*.15+i[2]*.99]),r=o.radius*4,l=Re(a.position,re(n,r)),c=null,d=1/0;for(let S of e){if(S.id===o.id||S.category!=="planet")continue;let T=Te(We(dt(S,e,t).position,a.position));T<d&&(d=T,c=S)}let u=ce(We(a.position,l)),h=u;if(c){let S=dt(c,e,t).position,T=ce(We(S,l));h=ce(Re(re(u,.72),re(T,.28)))}let p=ce(st([0,1,0],n)),b=Math.sqrt(o.mu/r),f=Re(a.velocity,re(p,b)),v=[0,1,0],C=ce(We(v,re(h,Mt(v,h))));return{position:l,velocity:f,forward:h,up:C,secondaryId:c?c.id:null}}function os(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=ce([a*.85,s,a*.52]),n=ce(st([0,1,0],i)),r=Math.sqrt(o.mu/e),l=ce(re(i,-1)),c=ce(st(l,st([0,1,0],l))),d=ce([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=ce(st(d,st([0,1,0],d)));return{position:re(i,e),velocity:re(n,r),forward:d,up:u}}function ft(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function ss(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),n=Math.min(i,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=a<s,c=a<n,d=1-ft(i,s,a),u=1-ft(r,n,a),h=1-ft(2.6,7.5,a),p=1-ft(2.2,6.5,a),b=1-ft(1,3.2,a),f=1-ft(.06,.18,a),v=1-ft(5.5,14,a),C=1-ft(4,10.5,a),S=1-ft(.08,.22,a);return{mesoActive:l,microActive:c,mesoWeight:d,microWeight:u,rockFade:p,treeFade:h,shadowFade:b,grassFade:f,farTreeFade:v,farRockFade:C,farGrassFade:S}}function is(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-ft(.29,.48,t)}function Pt(o){return Math.max(0,Math.min(1,o))}function lt(o,e,t){return o+(e-o)*t}function ba(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",d=1-ft(.18,.92,l),u=ft(1.15,2.85,l),[h,p,b]=s,[f,v,C]=i,S=lt(.56,.14,d)*lt(1,1.24,u),T=[Pt(lt(h*.42,h*.54+f*.18,u)*S),Pt(lt(p*.58,p*.76+v*.14,u)*S),Pt(lt(b*.92,b*.82+C*.16,u)*S)],m=lt(.86,.42,d)*lt(1,1.18,u),x=[Pt(lt(h*.62,h*.55+f*.34,u)*m),Pt(lt(p*.82,p*.78+v*.24,u)*m),Pt(lt(b*.98,b*.72+C*.22,u)*m)],M=lt(.16,.54,u)+d*.18,y=lt(.95,.68,d)*lt(1,1.15,u),k=[Pt(lt(h*.86+.12,f*1.05,M)*y),Pt(lt(p*.92+.14,v*.98,M)*y),Pt(lt(b*.98+.16,C*.86,M)*y)],w=lt(lt(4.6,7.6,d),2.1,u),g=Pt(lt(.98,.44,d)+u*.02),D=Pt(d*.62),A=Math.max(.28,Math.min(2.6,.45+l*.72)),B=Math.max(.14,Math.min(2.4,.24+l*.68)),R=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:T,midSkyColor:x,horizonColor:k,horizonPower:w,zenithSkyOpacity:g,dayStarVisibilityMax:D,limbDensity:A,aerialHazeScale:B,sunsetStrength:R}}function rs(o,e,t,a,s){if(a<=0||e>=a)return 1;let i=Math.max(0,e),n=Math.sqrt(1-(t/(t+i))**2),r=ft(-.21,-.025,o+n*.68);return 1-(1-ft(.15,1,i/a))*r*(1-s)}var wi=500;function ns(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(wi,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function ia(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),n=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,n-Math.max(3.4,(n-s)*.34)),topAlt:n}}function ls(o,e,t,a,s){let i=s?s.baseAlt:5.2,n=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var z=globalThis.THREE,At=`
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
`;function oo(o){let e=o.atmosphere,t=ba(e.enabled,e.surfacePressureAtm,e.height,o.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:o.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new z.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new z.Vector3(...t.horizonColor)},uRayleighColor:{value:new z.Vector3(...e.rayleighColor)},uMieColor:{value:new z.Vector3(...e.mieColor)}}}var so=`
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
`,cs=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function ds(o,e){let t=ia(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel),a=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:o.biome==="metallic_asteroid"?12:11;return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uSunColor:{value:new z.Color(16774370)},uPlanetCenter:{value:new z.Vector3},uPatchOrigin:{value:new z.Vector3},uPatchWorldOrigin:{value:new z.Vector3},...oo(o),uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uTerrainSeed:{value:o.terrain.seed>>>0},uRidgeSharpness:{value:o.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new z.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new z.Vector3(...o.terrain.lowColor)},uMidColor:{value:new z.Vector3(...o.terrain.midColor)},uHighColor:{value:new z.Vector3(...o.terrain.highColor)},uPeakColor:{value:new z.Vector3(...o.terrain.peakColor)},uRoughnessBase:{value:o.terrain.roughnessBase},uCoreColor:{value:new z.Vector3(...o.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:o.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new z.Vector3(0,1,0)},uDiscardUAxis:{value:new z.Vector3(1,0,0)},uDiscardVAxis:{value:new z.Vector3(0,0,1)},uDiscardCenterUV:{value:new z.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new z.Vector3(...e.detailMeans.grass)},uRockMean:{value:new z.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new z.Vector3(...e.detailMeans.soil)},uSandMean:{value:new z.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new z.Matrix3},uInvBodyMat:{value:new z.Matrix3}},vertexShader:`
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
        ${cs}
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
      ${so}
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
      ${$o}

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

      ${cs}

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
        float metal = 0.0;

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
            // Metallic asteroids get a stronger normal map so craters and grain read as relief.
            float nBoost = uBiome == 12 ? 1.3 : mix(1.0, 0.58, isIcy);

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

            if (uBiome == 12) {
              // Iron-nickel body: bright metal flecks in dark silicate regolith, plus metal
              // exposed on scoured crater rims. Flecks are world-locked and fade out once they
              // are smaller than a pixel, so they do not shimmer at range.
              float kmPx = footprint * uPlanetRadius;
              float fleckFade = 1.0 - smoothstep(0.012, 0.09, kmPx);
              float fleckN = fbm3(kmPos * 41.0 + uSeed * 2.3) * 0.5 + 0.5;
              float fleck = smoothstep(0.60, 0.74, fleckN) * fleckFade;
              metal = clamp(fleck + craterRim * 0.2 * (1.0 - cliffMask * 0.5), 0.0, 1.0);
              albedo = mix(albedo, vec3(0.50, 0.46, 0.40) * (0.75 + 0.5 * fleckN), metal * 0.8);
              roughness = mix(roughness, 0.28, metal);
            }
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
          : uBiome == 12
          ? 0.58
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
        if (metal > 0.0) {
          // Metal flecks reflect instead of scattering: swap part of the diffuse term for a
          // specular lobe tinted by the iron-nickel F0, rather than the white highlight above.
          vec3 metalF0 = vec3(0.70, 0.66, 0.58);
          float metalSpec = ggxSpecular(N, V, sunDir, max(roughness, 0.2)) * max(0.0, ndl) * terminator * cloudShadow;
          color = mix(color, sunIrradiance * metalF0 * metalSpec * 0.68 + color * 0.35, metal);
        }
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
    `,toneMapped:!1})}function hs(o){return new z.ShaderMaterial({uniforms:{uPlanetCenter:{value:new z.Vector3},uSunDir:{value:new z.Vector3(1,0,0)},...oo(o)},vertexShader:`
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
      ${so}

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
    `,transparent:!0,depthWrite:!1,side:z.BackSide,blending:z.CustomBlending,blendEquation:z.AddEquation,blendSrc:z.OneFactor,blendDst:z.OneMinusSrcAlphaFactor,toneMapped:!1})}function us(o,e){let t=ia(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uPlanetCenter:{value:new z.Vector3},...oo(o),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new z.Vector3(...o.atmosphere.cloudTint)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new z.Matrix3}},vertexShader:`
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

      ${so}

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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,toneMapped:!1})}function ps(o){return new z.ShaderMaterial({uniforms:{uSunDir:{value:new z.Vector3(1,0,0)},uPlanetCenter:{value:new z.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new z.Color(o.rings.colorInner)},uColorOuter:{value:new z.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,toneMapped:!1})}function Ma(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new z.Color(o.colorHex)},uCoronaColor:{value:new z.Color(o.coronaColorHex)}},vertexShader:`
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
    `,toneMapped:!1})}function xa(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new z.Color(o.colorHex)},uCoronaColor:{value:new z.Color(o.coronaColorHex)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function ms(o,e){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uThrottle:{value:0},uPressure:{value:0},uCoreColor:{value:new z.Color(o)},uOuterColor:{value:new z.Color(e)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function fs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function vs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function gs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.BackSide,blending:z.AdditiveBlending,toneMapped:!1})}function ys(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function bs(){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function Ms(){return new z.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function xs(){return new z.ShaderMaterial({uniforms:{uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function ws(o){let e=o.radius*1.48,t=o.radius*5.8;return new z.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new z.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new z.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function Ss(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new z.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new z.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:z.AdditiveBlending,toneMapped:!1})}function io(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}function Cs(o){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.FrontSide,blending:z.AdditiveBlending,toneMapped:!1})}function ro(o,e=.78){return new z.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new z.Color(o)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:z.DoubleSide,blending:z.AdditiveBlending,toneMapped:!1})}var Xe=globalThis.THREE,ra=new Xe.Object3D;function Si(){let e=new Float32Array([-.5,0,0,.5,0,0,.5,0,1,-.5,0,0,.5,0,1,-.5,0,1,0,-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1]),t=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),a=new Xe.BufferGeometry;return a.setAttribute("position",new Xe.BufferAttribute(e,3)),a.setAttribute("uv",new Xe.BufferAttribute(t,2)),a}function Ci(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,n=-.0135+s*.0255;o.push(new Xe.Vector2(i,n))}let t=new Xe.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var wa=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;spearCount=280;spearData;jumpBurst=0;constructor(){this.group=new Xe.Group,this.group.visible=!1;let e=new Xe.CylinderGeometry(.036,.125,.46,40,1,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=gs(),this.outerTunnelMesh=new Xe.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Xe.CylinderGeometry(.017,.056,.38,36,1,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=vs(),this.innerTunnelMesh=new Xe.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=Ci();this.bowShockMat=ys(),this.bowShockMesh=new Xe.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new Xe.PlaneGeometry(.145,.145);this.apertureMat=bs(),this.apertureMesh=new Xe.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new Xe.PlaneGeometry(.088,.088);this.shockwaveMat=Ms(),this.shockwaveMesh=new Xe.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=Si();this.spearMat=xs(),this.spearsMesh=new Xe.InstancedMesh(n,this.spearMat,this.spearCount),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.spearData=new Float32Array(this.spearCount*6);let r=[new Xe.Color("#7ceaff"),new Xe.Color("#00c8ff"),new Xe.Color("#4a7cff"),new Xe.Color("#9c4dff"),new Xe.Color("#ffcc6e"),new Xe.Color("#e6f8ff")];for(let l=0;l<this.spearCount;l++){let c=Math.random()*Math.PI*2,d=l<this.spearCount*.42,u=d?.0125+Math.pow(Math.random(),.85)*.022:.029+Math.pow(Math.random(),.75)*.072,h=-.3+Math.random()*.39,p=d?1.05+Math.random()*.85:.72+Math.random()*.78,b=d?34e-5+Math.random()*36e-5:46e-5+Math.random()*52e-5,f=.75+Math.random()*1.1;this.spearData[l*6]=Math.cos(c)*u,this.spearData[l*6+1]=Math.sin(c)*u,this.spearData[l*6+2]=h,this.spearData[l*6+3]=p,this.spearData[l*6+4]=b,this.spearData[l*6+5]=f;let v=Math.random(),C=v<.32?r[1]:v<.56?r[0]:v<.74?r[2]:v<.88?r[3]:v<.95?r[4]:r[5];this.spearsMesh.setColorAt(l,C)}this.spearsMesh.instanceColor&&(this.spearsMesh.instanceColor.needsUpdate=!0),this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!i||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=ya(t,this.jumpBurst);this.outerTunnelMat.uniforms.uTime.value=s,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=s,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.outerTunnelMesh.rotation.z=s*.14,this.innerTunnelMesh.rotation.z=-s*.28,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let h=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;let d=.004+r.spearLengthScale*.078,u=.08+Math.pow(t,1.35)*1+this.jumpBurst*.7;this.spearMat.uniforms.uOpacity.value=Math.min(.6,Math.pow(t,.85)*.62+this.jumpBurst*.4),this.spearMat.uniforms.uBurst.value=this.jumpBurst,ra.rotation.set(0,0,0);for(let h=0;h<this.spearCount;h++){let p=h*6,b=this.spearData[p],f=this.spearData[p+1],v=this.spearData[p+2]+u*this.spearData[p+3]*a;v>.1&&(v-=.4),this.spearData[p+2]=v;let C=this.spearData[p+4]*(.85+n*.45),S=d*this.spearData[p+5]*this.spearData[p+3];ra.position.set(b,f,v),ra.scale.set(C,C,S),ra.updateMatrix(),this.spearsMesh.setMatrixAt(h,ra.matrix)}this.spearsMesh.instanceMatrix.needsUpdate=!0}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var ht=globalThis.THREE,no=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ti=`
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
`,Pi=`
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
`,ki=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,Sa=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new ht.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new ht.Mesh(new ht.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new ht.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new ht.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:no,fragmentShader:Ti}),this.blurMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new ht.Vector2}},vertexShader:no,fragmentShader:Pi}),this.compMat=new ht.ShaderMaterial({...i,blending:ht.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:no,fragmentShader:ki})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:ht.LinearFilter,magFilter:ht.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new ht.FramebufferTexture(this.width,this.height),this.halfA=new ht.WebGLRenderTarget(s,i,a),this.halfB=new ht.WebGLRenderTarget(s,i,a),this.quarterA=new ht.WebGLRenderTarget(n,r,a),this.quarterB=new ht.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var ne=globalThis.THREE,Ca=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new ne.Group,this.group.rotation.z=.16;let t=new ne.SphereGeometry(e.radius,64,48),a=new ne.MeshBasicMaterial({color:0,toneMapped:!1}),s=new ne.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new ne.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=ws(e),this.diskMesh=new ne.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new ne.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new ne.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new ne.PlaneGeometry(r,r);this.lensMat=Ss(e),this.lensBillboard=new ne.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=io("#66c8ff");let c=e.radius*10.5,d=new ne.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);d.translate(0,e.radius*1.05+c*.5,0);let u=d.attributes.uv;for(let h=0;h<u.count;h++)u.setY(h,1-u.getY(h));this.jetNorth=new ne.Mesh(d,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new ne.Mesh(d.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Ta=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new ne.Group,this.coreMat=Ma(e);let t=new ne.Mesh(new ne.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=xa(e),this.coronaMesh=new ne.Mesh(new ne.PlaneGeometry(e.radius*10.5,e.radius*10.5),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new ne.Group;let a=new ne.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=io("#4ae4ff");let s=e.radius*18,i=new ne.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new ne.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new ne.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.quaternion.copy(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Pa=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new ne.Vector3(0,1,0);antiSun=new ne.Vector3;constructor(e,t){this.group=new ne.Group,this.tailPivot=new ne.Group,this.group.add(this.tailPivot),this.comaMat=Cs(t.ionColorHex);let a=new ne.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new ne.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new ne.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let n=i.attributes.uv;for(let h=0;h<n.count;h++)n.setY(h,1-n.getY(h));this.ionMat=ro(t.ionColorHex,.92),this.ionMesh=new ne.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new ne.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);r.translate(0,s*.34,0);let l=r.attributes.uv;for(let h=0;h<l.count;h++)l.setY(h,1-l.getY(h));this.ionCoreMesh=new ne.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=s*.82,d=new ne.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);d.translate(0,c*.5,0);let u=d.attributes.uv;for(let h=0;h<u.count;h++)u.setY(h,1-u.getY(h));this.dustMat=ro(t.dustColorHex,.76),this.dustMesh=new ne.Mesh(d,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};function Ai(o){o.computeVertexNormals();let e=o.attributes.position,t=o.attributes.normal,a=i=>`${e.getX(i).toFixed(5)},${e.getY(i).toFixed(5)},${e.getZ(i).toFixed(5)}`,s=new Map;for(let i=0;i<e.count;i++){let n=a(i),r=s.get(n);r||(r=[0,0,0],s.set(n,r)),r[0]+=t.getX(i),r[1]+=t.getY(i),r[2]+=t.getZ(i)}for(let i=0;i<e.count;i++){let n=s.get(a(i)),r=Math.hypot(n[0],n[1],n[2])||1;t.setXYZ(i,n[0]/r,n[1]/r,n[2]/r)}t.needsUpdate=!0}var ka=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new ne.Group;let s=Ee(e.seed),i=new ne.IcosahedronGeometry(1,2),n=i.attributes.position;for(let f=0;f<n.count;f++){let v=n.getX(f),C=n.getY(f),S=n.getZ(f),T=.72+.44*Math.abs(Math.sin(v*4.3+C*3.1)*Math.cos(S*5.2));n.setXYZ(f,v*T,C*T*.78,S*T)}let r=i.attributes.uv;for(let f=0;f<r.count;f++)r.setXY(f,r.getX(f)*2.5,r.getY(f)*2.5);Ai(i);let l=e.composition==="metallic",c=new ne.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new ne.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),d=t?Math.min(200,e.count):e.count;this.instanced=new ne.InstancedMesh(i,c,d),this.instanced.frustumCulled=!1;let u=new ne.Object3D,h=new ne.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let f=0;f<d;f++){let v=s()*Math.PI*2,C=e.innerRadiusKm+s()*p,S=(s()-.5)*e.thicknessKm;u.position.set(Math.cos(v)*C,S,Math.sin(v)*C),u.rotation.set(s()*Math.PI*2,s()*Math.PI*2,s()*Math.PI*2);let T=260+Math.pow(s(),2.6)*850;u.scale.set(T*(.75+s()*.55),T*(.55+s()*.45),T*(.75+s()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(f,u.matrix);let m=.55+s()*.45;e.composition==="icy"?h.setRGB(.68*m,.82*m,.96*m):e.composition==="metallic"?h.setRGB(.64*m,.62*m,.58*m):h.setRGB(.56*m,.48*m,.42*m),this.instanced.setColorAt(f,h)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let b=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,b)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Aa=class{points;spriteTex;constructor(e,t){let a=t.filter(d=>d.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),n=new ne.Color,r=15e5;for(let d=0;d<a.length;d++){let u=a[d],h=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],b=u.galacticPosLy[2]-e.galacticPosLy[2],f=Math.sqrt(h*h+p*p+b*b)||1;s[d*3]=h/f*r,s[d*3+1]=p/f*r,s[d*3+2]=b/f*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),i[d*3]=n.r,i[d*3+1]=n.g,i[d*3+2]=n.b}let l=new ne.BufferGeometry;if(l.setAttribute("position",new ne.BufferAttribute(s,3)),l.setAttribute("color",new ne.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let d=document.createElement("canvas");d.width=64,d.height=64;let u=d.getContext("2d");if(u){let h=u.createRadialGradient(32,32,0,32,32,30);h.addColorStop(0,"rgba(255,255,255,1.0)"),h.addColorStop(.18,"rgba(255,255,255,0.92)"),h.addColorStop(.42,"rgba(255,255,255,0.32)"),h.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=h,u.fillRect(0,0,64,64),this.spriteTex=new ne.CanvasTexture(d),this.spriteTex.needsUpdate=!0}}let c=new ne.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:ne.AdditiveBlending});this.points=new ne.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var V=globalThis.THREE;function oe(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Ri(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new V.Vector3(i,0,0),uAxis:new V.Vector3(0,0,-i),vAxis:new V.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new V.Vector3(0,i,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new V.Vector3(0,0,s),uAxis:new V.Vector3(s,0,0),vAxis:new V.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function*Ts(o,e){let t=o.category==="asteroid",a=!e&&o.category==="planet",s=a?o.landable?288:128:t&&!e?320:96,i=a?o.landable?192:88:t&&!e?160:64,n=new V.SphereGeometry(o.radius,s,i);yield;let r=n.attributes.position,l=new Float32Array(r.count),c=new Float32Array(r.count);for(let h=0;h<r.count;h++){let p=r.getX(h),b=r.getY(h),f=r.getZ(h),v=Math.sqrt(p*p+b*b+f*f)||1,C=p/v,S=b/v,T=f/v,m=_t([C,S,T],o.terrain,5),x=o.radius+m.elevationKm;r.setXYZ(h,C*x,S*x,T*x),l[h]=m.rawNormalized,c[h]=m.features,(h&255)===255&&(yield)}n.setAttribute("aRawElev",new V.BufferAttribute(l,1)),n.setAttribute("aFeatures",new V.BufferAttribute(c,1)),yield,n.computeVertexNormals();let d=n.attributes.normal,u=s+1;for(let h=0;h<=i;h++){let p=h*u,b=p+s,f=d.getX(p)+d.getX(b),v=d.getY(p)+d.getY(b),C=d.getZ(p)+d.getZ(b),S=Math.sqrt(f*f+v*v+C*C)||1;d.setXYZ(p,f/S,v/S,C/S),d.setXYZ(b,f/S,v/S,C/S)}return d.needsUpdate=!0,n}function Ps(o,e=1/0){do{let t=o.next();if(t.done)return t.value}while(performance.now()<e);return null}var ks=.042,As=.054,Rs=.0048;function lo(o,e){let t=o.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function Et(o,e,t,a,s,i,n,r){let l=a.getX(s),c=a.getY(s),d=a.getZ(s),u=a.getX(i)-l,h=a.getY(i)-c,p=a.getZ(i)-d,b=a.getX(n)-l,f=a.getY(n)-c,v=a.getZ(n)-d,C=e*v-t*f,S=t*b-o*v,T=o*f-e*b,m=u*C+h*S+p*T;if(Math.abs(m)<1e-12)return!1;let x=1/m,M=-l,y=-c,k=-d,w=(M*C+y*S+k*T)*x,g=y*p-k*h,D=k*u-M*p,A=M*h-y*u,B=(o*g+e*D+t*A)*x,R=1-w-B,L=(b*g+f*D+v*A)*x;if(L<=0)return!1;let F=Math.min(R,w,B);return F>r.minB&&(r.minB=F,r.t=L,r.i0=s,r.i1=i,r.i2=n,r.w0=R,r.w1=w,r.w2=B),F>=-1e-4}function Vs(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,i=o.attributes.aFeatures,{i0:n,i1:r,i2:l,w0:c,w1:d,w2:u,t:h}=e;t.r=h;let p=o.attributes.aParent;p&&(t.parentOffset=p.getW(n)*c+p.getW(r)*d+p.getW(l)*u),t.rawElev=a.getX(n)*c+a.getX(r)*d+a.getX(l)*u,t.features=i.getX(n)*c+i.getX(r)*d+i.getX(l)*u;let b=s.getX(n)*c+s.getX(r)*d+s.getX(l)*u,f=s.getY(n)*c+s.getY(r)*d+s.getY(l)*u,v=s.getZ(n)*c+s.getZ(r)*d+s.getZ(l)*u,C=Math.sqrt(b*b+f*f+v*v)||1;t.nx=b/C,t.ny=f/C,t.nz=v/C}function Bi(o,e,t,a,s){let{widthSegments:i,heightSegments:n}=o.parameters,r=o.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let d=(Math.floor(c/(Math.PI*2)*i)%i+i)%i,u=Math.max(0,Math.min(n-1,Math.floor(l/Math.PI*n))),h=i+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},b=!1;if(u<=1||u>=n-2){let f=Math.max(0,u-1),v=Math.min(n-1,u+1);for(let C=f;C<=v&&!b;C++)for(let S=0;S<i;S++){let T=C*h+S,m=T+1,x=T+h,M=x+1;if(Et(e,t,a,r,m,T,M,p)||Et(e,t,a,r,T,x,M,p)){b=!0;break}}}else{let f=[0,-1,1];for(let v=0;v<3&&!b;v++){let C=u+f[v];if(!(C<0||C>=n))for(let S=0;S<3;S++){let T=(d+f[S]+i)%i,m=C*h+T,x=m+1,M=m+h,y=M+1;if(Et(e,t,a,r,x,m,y,p)||Et(e,t,a,r,m,M,y,p)){b=!0;break}}}}return isFinite(p.minB)?(Vs(o,p,s),!0):!1}function Bs(o,e,t,a,s,i){let n=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,d=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,h=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(d))),b=o.attributes.position,f=u+1,v={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},C=!1,S=[0,-1,1];for(let T=0;T<3&&!C;T++){let m=p+S[T];if(!(m<0||m>=u))for(let x=0;x<3;x++){let M=h+S[x];if(M<0||M>=u)continue;let y=m*f+M,k=y+1,w=y+f,g=w+1;if((M+m&1)===0?Et(t,a,s,b,y,k,w,v)||Et(t,a,s,b,k,g,w,v):Et(t,a,s,b,y,k,g,v)||Et(t,a,s,b,y,g,w,v)){C=!0;break}}}return isFinite(v.minB)?(Vs(o,v,i),!0):!1}function na(o){let e=o.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let d=c.attributes.position,u=c.attributes.normal,h=c.attributes.uv,p=c.attributes.color;for(let b=0;b<d.count;b++){let f=(r+b)*3,v=(r+b)*2;a[f]=d.getX(b),a[f+1]=d.getY(b),a[f+2]=d.getZ(b),s[f]=u.getX(b),s[f+1]=u.getY(b),s[f+2]=u.getZ(b),h?(i[v]=h.getX(b),i[v+1]=h.getY(b)):(i[v]=.5,i[v+1]=.5),p?(n[f]=p.getX(b),n[f+1]=p.getY(b),n[f+2]=p.getZ(b)):(n[f]=1,n[f+1]=1,n[f+2]=1)}r+=d.count,c.dispose()}let l=new V.BufferGeometry;return l.setAttribute("position",new V.BufferAttribute(a,3)),l.setAttribute("normal",new V.BufferAttribute(s,3)),l.setAttribute("uv",new V.BufferAttribute(i,2)),l.setAttribute("color",new V.BufferAttribute(n,3)),l}function Is(o,e,t,a,s){let i=new V.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let d=n.getY(l)/Math.max(.001,e),u=-t*d*d,h=Math.abs(n.getX(l))*.14;n.setZ(l,u+h);let p=a+(s-a)*d;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return i.setAttribute("color",new V.BufferAttribute(r,3)),i}function Fs(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new V.Vector3;for(let n=0;n<a.count;n++)i.set(a.getX(n),a.getY(n)-e,a.getZ(n)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0}function Ii(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let s=new V.ConeGeometry(.3,1.05,6);s.translate(0,.52,0);let i=new V.ConeGeometry(.2,.68,5);i.rotateZ(.26),i.translate(.16,.32,.08);let n=new V.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),na([s,i,n])}let e=[];if(o==="emerald_jungle"){let s=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],i=0;for(let r of s){for(let l=0;l<r.count;l++){let c=i+l/r.count*Math.PI*2,d=Is(r.w,r.len,r.droop,r.aoB,r.aoT);d.rotateX(r.tilt),d.rotateY(c),d.translate(0,r.y,0),e.push(d)}i+=.52}let n=na(e);return Fs(n,.66,.45),n}let t=Ee(378);for(let s=0;s<36;s++){let i=s/36,n=(1-i*.82)*(.52+t()*.18),r=Is(n*.88,n,.018,.68+i*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-i*.78+t()*.2),r.rotateY(s*2.39996),r.translate(0,.29+i*.63,0),e.push(r)}let a=na(e);return Fs(a,.24,.85),a}var Fi=4;function Li(o,e){let t=Ee(o+4e3+e*97),a=[],s=1+Math.floor(t()*3),i=0;for(let c=0;c<s;c++){let d=.5+t()*.95,u=.11+t()*.2,h=4+Math.floor(t()*4),p=new V.ConeGeometry(u,d,h,1+Math.floor(t()*2));p.translate(0,d*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),i=Math.max(i,d),a.push(p)}let n=na(a),r=n.attributes.position,l=n.attributes.color;for(let c=0;c<r.count;c++){let d=Math.max(.45,Math.min(1,.55+.45*r.getY(c)/Math.max(.001,i)));l.setXYZ(c,d,d,d)}return l.needsUpdate=!0,n}function Ls(o){return o==="emerald_jungle"?.75:o==="terrestrial"?.46:o==="ocean_archipelago"?.36:.14}function Ra(o,e,t,a,s){o.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+s*.26))}function Di(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new V.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,n=new Float32Array(s.count*3);for(let r=0;r<s.count;r++){let l=s.getY(r),c=Math.max(0,Math.min(1,l));s.setZ(r,c*c*.16),i.setXYZ(r,0,1,0);let d=.46+.58*c;n[r*3]=d,n[r*3+1]=d,n[r*3+2]=d*.94}a.setAttribute("color",new V.BufferAttribute(n,3)),a.rotateY(t),o.push(a)}return na(o)}function co(o){let e=new V.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new V.InstancedBufferAttribute(t,2)),e}function ho(o,e,t,a,s,i){let n={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`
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
      `+r.vertexShader.replace("#include <beginnormal_vertex>",`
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
        `),r.fragmentShader=`
      varying float vPropFade;
      `+r.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < 1.0 - lodDither) discard;
        }
        `)},n}function Ba(o,e,t,a){let s={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=`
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
        `)},s}function Ds(o,e,t,a,s,i){let n={...a,uTime:{value:0},uSunDir:{value:new V.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},r={value:e},l={value:new V.Color(t)};return o.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},n}function Vi(o){let e=new V.IcosahedronGeometry(1,1),t=e.attributes.position,a=Ee(o+88),s=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;s.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let h of s){let p=r*h.nx+l*h.ny+c*h.nz;if(p>h.cut){let b=(p-h.cut)*.62;r-=h.nx*b,l-=h.ny*b,c-=h.nz*b}}let d=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*d,l,c*d);let u=Math.max(.45,Math.min(1,.72+l*.42));i[n*3]=u,i[n*3+1]=u,i[n*3+2]=u}return e.setAttribute("color",new V.BufferAttribute(i,3)),e.computeVertexNormals(),e}var Ei=4;function Gi(o,e){let t=new V.IcosahedronGeometry(1,2),a=t.attributes.position,s=Ee(o+700+e*53),i=s()*Math.PI*2,n=s()*Math.PI*2,r=s()*Math.PI*2,l=1.4+s()*1.2,c=1.8+s()*1.4,d=2.6+s()*1.6,u=.5+s()*.25,h=.85+s()*.3,p=new Float32Array(a.count*3);for(let b=0;b<a.count;b++){let f=a.getX(b),v=a.getY(b),C=a.getZ(b),S=Math.sqrt(f*f+v*v+C*C)||1,T=f/S,m=v/S,x=C/S,M=.55*Math.sin(l*T+i)*Math.cos(c*x+n)+.35*Math.sin(d*m+r+T*2.1),y=1+.14*Math.max(-1,Math.min(1,M));a.setXYZ(b,T*y*h,m*y*u,x*y);let k=Math.max(.5,Math.min(1,.7+m*.3));p[b*3]=k,p[b*3+1]=k,p[b*3+2]=k}return t.setAttribute("color",new V.BufferAttribute(p,3)),t.computeVertexNormals(),t}var Ia=class{planet;group;surfaceGroup;propGroup=new V.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new V.Vector3,uAxis:new V.Vector3,vAxis:new V.Vector3};lastMesoSpec={normal:new V.Vector3(0,1,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new V.Vector3(0,1,0),uAxis:new V.Vector3(1,0,0),vAxis:new V.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new V.Vector3;_camLocalTmp=new V.Vector3;_bodyQuat=new V.Quaternion;_invBodyQuat=new V.Quaternion;_bodyMat4=new V.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new V.Group,this.surfaceGroup=new V.Group,this.group.add(this.surfaceGroup),this.surfaceMat=ds(e,t);let s=Ps(Ts(e,this.lowRes));this.globalMesh=new V.Mesh(s,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let i=f=>{let v=this.surfaceMat.clone();return v.defines.TERRAIN_PATCH=1,v.polygonOffset=!0,v.polygonOffsetFactor=v.polygonOffsetUnits=f,v.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new V.Vector3(0,1,0)},uDiscardUAxis:{value:new V.Vector3(1,0,0)},uDiscardVAxis:{value:new V.Vector3(0,0,1)},uDiscardCenterUV:{value:new V.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},v};this.mesoMat=i(-1),this.microMat=i(-3),this.nearMaterial=()=>{let f=i(-5);return f.defines.NEAR_TERRAIN=1,f.lights=!0,Object.assign(f.uniforms,V.UniformsUtils.clone(V.UniformsLib.lights)),f},this.mesoPatch=new V.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new V.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let n={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:Ei},(f,v)=>Gi(e.terrain.seed,v)):[Vi(e.terrain.seed)],c=new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new V.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=Ba(c,n,.18,.25);let d=new V.Color(1,1,1);this.rockMeshes=l.map(f=>{let v=new V.InstancedMesh(f,c,this.rockCount);return v.setColorAt(0,d),v.visible=!1,v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!0,this.propGroup.add(v),v}),this.rockInstanced=this.rockMeshes[0];let u=co(this.rockFarCount),h=new V.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:V.DoubleSide});this.rockFarFadeUniforms=ho(h,n,.18,.25,.57,.74),this.rockFarInstanced=new V.InstancedMesh(u,h,this.rockFarCount),this.rockFarInstanced.setColorAt(0,d),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",b=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||b)){if(p){let T=new V.CylinderGeometry(.009,.036,.91,6);T.translate(0,.435,0);let m=new V.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new V.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(Ba(m,n,.3,.42)),this.treeTrunkInstanced=new V.InstancedMesh(T,m,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let x=new V.CircleGeometry(.42,10);x.rotateX(-Math.PI*.5);let M=new V.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=Ba(M,n,.3,.42),this.treeShadowInstanced=new V.InstancedMesh(x,M,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let f=p?[Ii(e.biome)]:Array.from({length:Fi},(T,m)=>Li(e.terrain.seed,m)),v=p?new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:V.DoubleSide}):new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let T=Ds(v,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",n,.3,.42);this.foliageUniforms.push(T),this.treeFadeUniforms.push(T)}else this.treeFadeUniforms.push(Ba(v,n,.3,.42));this.canopyMeshes=f.map(T=>{let m=new V.InstancedMesh(T,v,this.treeCount);return m.setColorAt(0,d),m.visible=!1,m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,this.propGroup.add(m),m}),this.treeCanopyInstanced=this.canopyMeshes[0];let C=co(this.treeFarCount),S=new V.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:V.DoubleSide});if(this.treeFarFadeUniforms=ho(S,n,.3,.42,.92,1.25),this.treeFarInstanced=new V.InstancedMesh(C,S,this.treeFarCount),this.treeFarInstanced.setColorAt(0,d),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let T=Di(),m=new V.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:V.DoubleSide}),x=Ds(m,.085,"#b8df68",n,.032,.05);this.foliageUniforms.push(x),this.grassFadeUniforms=x,this.grassInstanced=new V.InstancedMesh(T,m,this.grassCount),this.grassInstanced.setColorAt(0,d),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let M=co(this.grassFarCount),y=new V.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:V.DoubleSide});this.grassFarFadeUniforms=ho(y,n,.032,.05,.078,.098),this.grassFarInstanced=new V.InstancedMesh(M,y,this.grassFarCount),this.grassFarInstanced.setColorAt(0,d),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=ia(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let f=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=f;let v=new V.SphereGeometry(f,112,72);this.cloudMat=us(e,t),this.cloudMesh=new V.Mesh(v,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let f=e.radius+e.atmosphere.height,v=new V.SphereGeometry(f,112,72);this.atmosphereMat=hs(e),this.atmosphereMesh=new V.Mesh(v,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let f=e.radius*e.rings.innerRadius,v=e.radius*e.rings.outerRadius,C=new V.RingGeometry(f,v,144,4);this.ringMat=ps(e),this.ringMesh=new V.Mesh(C,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.group.add(this.ringMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Pa(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=Ts(this.planet,!1);let e=Ps(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new V.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new V.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let d=l*t+c,u=d+1,h=d+t,p=h+1;(c+l&1)===0?n.push(d,u,h,u,p,h):n.push(d,u,p,d,p,h)}let r=new V.BufferGeometry;return r.setAttribute("position",new V.BufferAttribute(s,3)),r.setAttribute("normal",new V.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("aRawElev",new V.BufferAttribute(i,1)),r.setAttribute("aFeatures",new V.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new V.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new V.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,s,i,n,r,l,c,d){let u=e.geometry,h=u.attributes.position,p=u.attributes.aRawElev,b=this.planet.radius,f=new V.Vector3,C=new V.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,S=c.normal.equals(a.normal)?c.samples:null,T=Math.round((s-c.centerU)*t/n),m=Math.round((i-c.centerV)*t*C/n),x=new Array(h.count);c.samples=x,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=s,c.centerV=i,c.spanUv=n,c.gridSize=t,c.flipV=C;let M=h.count;this._morphConformT.length<M&&(this._morphConformT=new Float32Array(M));let y=this._morphConformT,k=this._parentSampleTmp,{aParent:w,aParentElev:g,aFeatures:D,aRegional:A}=u.attributes,B=0;for(let L=0;L<=t;L++){let F=L/t-.5,O=F*C,E=i+O*n;for(let q=0;q<=t;q++){let Y=q/t-.5,Z=s+Y*n;f.copy(a.normal).addScaledVector(a.uAxis,Z).addScaledVector(a.vAxis,E).normalize();let _=q+T,ae=L+m,N=S&&_>=0&&_<=t&&ae>=0&&ae<=t?S[ae*(t+1)+_]:_t([f.x,f.y,f.z],this.planet.terrain,l?7:5);x[B]=N,A&&A.setXY(B,N.regionalHeight,N.relief);let ye=b+N.elevationKm,ee=N.rawNormalized;if(!(l?Bs(r.geometry,l,f.x,f.y,f.z,k):Bi(r.geometry,f.x,f.y,f.z,k)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let Me=1-is(Y,F);y[B]=Me,ye+=(k.r-ye)*Me,ee+=(k.rawElev-ee)*Me,w.setXYZW(B,k.nx,k.ny,k.nz,k.r-ye),g.setXY(B,k.rawElev,k.features),D.setX(B,N.features+(k.features-N.features)*Me),h.setXYZ(B,f.x*ye,f.y*ye,f.z*ye),p.setX(B,ee),B++}}h.needsUpdate=!0,p.needsUpdate=!0,w.needsUpdate=g.needsUpdate=D.needsUpdate=!0,A&&(A.needsUpdate=!0),u.computeVertexNormals();let R=u.attributes.normal;for(let L=0;L<B;L++){let F=y[L];if(F>0){let O=R.getX(L)*(1-F)+w.getX(L)*F,E=R.getY(L)*(1-F)+w.getY(L)*F,q=R.getZ(L)*(1-F)+w.getZ(L)*F,Y=Math.sqrt(O*O+E*E+q*q)||1;R.setXYZ(L,O/Y,E/Y,q/Y)}}if(R.needsUpdate=!0,d>0){let L=0;for(let F=0;F<=t;F++){let O=F===0||F===t;for(let E=0;E<=t;E++){if(O||E===0||E===t){let q=h.getX(L),Y=h.getY(L),Z=h.getZ(L),_=Math.sqrt(q*q+Y*Y+Z*Z)||1,ae=(_-d)/_;h.setXYZ(L,q*ae,Y*ae,Z*ae)}L++}}h.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let s=e.dot(a.normal);if(s<=.05)return null;let i=e.dot(a.uAxis)/s,n=e.dot(a.vAxis)/s;if(Math.max(Math.abs(i-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,i,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let s=this.lastNearSpec,i=this.nearPatch?.visible&&Math.max(Math.abs(t-s.centerU),Math.abs(a-s.centerV))<.48*s.spanUv,n=this._parentSampleTmp;if(!Bs(i?this.nearPatch.geometry:this.microPatch.geometry,i?s:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=i?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-l.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let x of this.rockMeshes)x.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let x of this.canopyMeshes)x.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new V.Object3D,l=new V.Object3D,c=new V.Vector3,d=new V.Vector3(0,1,0),u=new V.Color,h=ks,p=h/s,b=Math.round(t*s/h),f=Math.round(a*s/h),v=this.rockMeshes.length,C=v>1,S=C?.42:.7,T=this.rockMeshes.map(()=>0),m=0;for(let x=-10;x<=10&&m<this.rockCount;x++)for(let M=-10;M<=10&&m<this.rockCount;M++){if(M*M+x*x>100)continue;let y=b+M,k=f+x;if(oe(y,k,e.face,i+101)>S)continue;let g=(oe(y,k,e.face,i+103)-.5)*.85,D=(oe(y,k,e.face,i+107)-.5)*.85,A=(y+g)*p,B=(k+D)*p;c.copy(e.normal).addScaledVector(e.uAxis,A).addScaledVector(e.vAxis,B).normalize();let R=this.propSurface(c,A,B);if(this.planet.terrain.hasOcean&&R.rawElev<this.planet.terrain.oceanLevel)continue;let L=oe(y,k,e.face,i+109),F=32e-5+Math.pow(L,3)*.0035,O=R.r-F*.14;r.position.copy(c).multiplyScalar(O).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(d,c),r.rotateY(oe(y,k,e.face,i+113)*Math.PI*2);let E=F*(.9+oe(y,k,e.face,i+127)*.7),q=F*(.48+oe(y,k,e.face,i+131)*.52),Y=F*(.9+oe(y,k,e.face,i+137)*.7);r.scale.set(E,q,Y),r.updateMatrix();let Z=C?Math.min(v-1,Math.floor(oe(y,k,e.face,i+149)*v)):0,_=this.rockMeshes[Z],ae=T[Z]++;_.setMatrixAt(ae,r.matrix);let N=.58+oe(y,k,e.face,i+139)*.34;C?Ra(u,this.planet.terrain.midColor,oe(y,k,e.face,i+139),oe(y,k,e.face,i+143),oe(y,k,e.face,i+145)):u.setRGB(.72*N,.69*N,.63*N),_.setColorAt(ae,u),m++}if(this.rockMeshes.forEach((x,M)=>{x.count=T[M],x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),x.visible=T[M]>0}),this.canopyMeshes.length){let x=As,M=x/s,y=Math.round(t*s/x),k=Math.round(a*s/x),w=this.canopyMeshes.map(()=>0),g=this.canopyMeshes.length,D=0;for(let A=-12;A<=12&&D<this.treeCount;A++)for(let B=-12;B<=12&&D<this.treeCount;B++){if(B*B+A*A>144)continue;let R=y+B,L=k+A,F=oe(R,L,e.face,i+211),O=Math.sin(R*.34+i)*Math.cos(L*.32-i*.5)+.45*Math.sin((R+L)*.22),E=Ls(n);if(F>E+O*.68)continue;let q=(oe(R,L,e.face,i+223)-.5)*.9,Y=(oe(R,L,e.face,i+227)-.5)*.9,Z=(R+q)*M,_=(L+Y)*M;c.copy(e.normal).addScaledVector(e.uAxis,Z).addScaledVector(e.vAxis,_).normalize();let ae=this.propSurface(c,Z,_);if(this.planet.terrain.hasOcean&&ae.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(ae.rawElev>.62||Math.abs(c.y)>.8))continue;let ye=(.007+oe(R,L,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),ee=ye*(this.canopyMeshes.length>1?.9+oe(R,L,e.face,i+233)*.5:.32+oe(R,L,e.face,i+233)*.21),be=ae.r-45e-5;r.position.copy(c).multiplyScalar(be).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(d,c),r.rotateY(oe(R,L,e.face,i+239)*Math.PI*2),r.rotateX((oe(R,L,e.face,i+251)-.5)*.07),r.rotateZ((oe(R,L,e.face,i+257)-.5)*.07),r.scale.set(ee,ye,ee),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(D,r.matrix);let Me=g>1?Math.min(g-1,Math.floor(oe(R,L,e.face,i+263)*g)):0,Ne=this.canopyMeshes[Me],Ye=w[Me]++;Ne.setMatrixAt(Ye,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(ae.r+25e-5).sub(this.propGroup.position),c.set(ae.nx,ae.ny,ae.nz),l.quaternion.setFromUnitVectors(d,c),l.scale.set(ee*1.1,ee*1.1,ee*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(D,l.matrix));let Pe=oe(R,L,e.face,i+241);n==="terrestrial"?u.setRGB(.52+Pe*.22,.6+Pe*.18,.44+Pe*.16):n==="ocean_archipelago"?u.setRGB(.62+Pe*.2,.72+Pe*.16,.5+Pe*.16):n==="emerald_jungle"?u.setRGB(.46+Pe*.22,.74+Pe*.16,.62+Pe*.18):Ra(u,this.planet.terrain.midColor,Pe,oe(R,L,e.face,i+243),oe(R,L,e.face,i+245)),Ne.setColorAt(Ye,u),D++}this.canopyMeshes.forEach((A,B)=>{A.count=w[B],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.visible=w[B]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=D),this.treeShadowInstanced&&(this.treeShadowInstanced.count=D),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=D>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=D>0)}if(this.grassInstanced){let x=Rs,M=x/s,y=Math.round(t*s/x),k=Math.round(a*s/x),w=0;for(let g=-19;g<=19&&w<this.grassCount;g++)for(let D=-19;D<=19&&w<this.grassCount;D++){if(D*D+g*g>361)continue;let A=y+D,B=k+g;if(oe(A,B,e.face,i+307)>.84)continue;let L=(oe(A,B,e.face,i+311)-.5)*.92,F=(oe(A,B,e.face,i+313)-.5)*.92,O=(A+L)*M,E=(B+F)*M;c.copy(e.normal).addScaledVector(e.uAxis,O).addScaledVector(e.vAxis,E).normalize();let q=this.propSurface(c,O,E);if(q.rawElev<this.planet.terrain.oceanLevel+.01||q.rawElev>.58)continue;let Y=oe(A,B,e.face,i+317),Z=65e-5+Y*.00145,_=3e-4+Y*55e-5,ae=q.r-8e-5;r.position.copy(c).multiplyScalar(ae).sub(this.propGroup.position),c.set(q.nx,q.ny,q.nz),r.quaternion.setFromUnitVectors(d,c),r.rotateY(oe(A,B,e.face,i+331)*Math.PI*2),r.scale.set(Z,_,Z),r.updateMatrix(),this.grassInstanced.setMatrixAt(w,r.matrix);let N=oe(A,B,e.face,i+337);n==="emerald_jungle"?u.setRGB(.54+N*.24,.84+N*.18,.62+N*.2):u.setRGB(.64+N*.26,.74+N*.2,.46+N*.16),this.grassInstanced.setColorAt(w,u),w++}this.grassInstanced.count=w,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=w>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new V.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new V.Vector3,c=new V.Color,d=ks,u=d/s,h=Math.round(t*s/d),p=Math.round(a*s/d),b=this.rockFarInstanced.geometry.attributes.aBillboardScale,f=this.rockMeshes.length>1,v=f?.42:.7,C=0;for(let S=-24;S<=24&&C<this.rockFarCount;S++)for(let T=-24;T<=24&&C<this.rockFarCount;T++){if(T*T+S*S>576)continue;let m=h+T,x=p+S;if(oe(m,x,e.face,i+101)>v)continue;let y=(oe(m,x,e.face,i+103)-.5)*.85,k=(oe(m,x,e.face,i+107)-.5)*.85,w=(m+y)*u,g=(x+k)*u;l.copy(e.normal).addScaledVector(e.uAxis,w).addScaledVector(e.vAxis,g).normalize();let D=this.propSurface(l,w,g);if(this.planet.terrain.hasOcean&&D.rawElev<this.planet.terrain.oceanLevel)continue;let A=oe(m,x,e.face,i+109),B=32e-5+Math.pow(A,3)*.0035,R=D.r-B*.14;r.position.copy(l).multiplyScalar(R).sub(this.propGroup.position),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(C,r.matrix);let L=B*(1.25+oe(m,x,e.face,i+127)*.75),F=B*(.5+oe(m,x,e.face,i+131)*.48);if(b.setXY(C,L,F),f)Ra(c,this.planet.terrain.midColor,oe(m,x,e.face,i+139),oe(m,x,e.face,i+143),oe(m,x,e.face,i+145));else{let O=.52+oe(m,x,e.face,i+139)*.3;c.setRGB(.72*O,.69*O,.63*O)}this.rockFarInstanced.setColorAt(C,c),C++}if(this.rockFarInstanced.count=C,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,b.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=C>0,this.treeFarInstanced){let S=As,T=S/s,m=Math.round(t*s/S),x=Math.round(a*s/S),M=this.treeFarInstanced.geometry.attributes.aBillboardScale,y=0;for(let k=-32;k<=32&&y<this.treeFarCount;k++)for(let w=-32;w<=32&&y<this.treeFarCount;w++){if(w*w+k*k>1024)continue;let g=m+w,D=x+k,A=oe(g,D,e.face,i+211),B=Math.sin(g*.34+i)*Math.cos(D*.32-i*.5)+.45*Math.sin((g+D)*.22),R=Ls(n);if(A>R+B*.68)continue;let L=(oe(g,D,e.face,i+223)-.5)*.9,F=(oe(g,D,e.face,i+227)-.5)*.9,O=(g+L)*T,E=(D+F)*T;l.copy(e.normal).addScaledVector(e.uAxis,O).addScaledVector(e.vAxis,E).normalize();let q=this.propSurface(l,O,E);if(this.planet.terrain.hasOcean&&q.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(q.rawElev>.62||Math.abs(l.y)>.8))continue;let Z=(.007+oe(g,D,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),_=Z*(this.canopyMeshes.length>1?.9+oe(g,D,e.face,i+233)*.5:.32+oe(g,D,e.face,i+233)*.21),ae=q.r-45e-5;r.position.copy(l).multiplyScalar(ae).sub(this.propGroup.position),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(y,r.matrix),M.setXY(y,_*(this.treeTrunkInstanced?1.35:1),Z);let N=oe(g,D,e.face,i+241);n==="terrestrial"?c.setRGB(.44+N*.18,.52+N*.15,.38+N*.12):n==="ocean_archipelago"?c.setRGB(.54+N*.18,.64+N*.16,.44+N*.14):n==="emerald_jungle"?c.setRGB(.46+N*.2,.7+N*.16,.56+N*.16):Ra(c,this.planet.terrain.midColor,N,oe(g,D,e.face,i+243),oe(g,D,e.face,i+245)),this.treeFarInstanced.setColorAt(y,c),y++}this.treeFarInstanced.count=y,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,M.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=y>0}if(this.grassFarInstanced){let S=Rs,T=S/s,m=Math.round(t*s/S),x=Math.round(a*s/S),M=this.grassFarInstanced.geometry.attributes.aBillboardScale,y=0;for(let k=-24;k<=24&&y<this.grassFarCount;k++)for(let w=-24;w<=24&&y<this.grassFarCount;w++){if(w*w+k*k>576)continue;let g=m+w,D=x+k;if(oe(g,D,e.face,i+307)>.84)continue;let B=(oe(g,D,e.face,i+311)-.5)*.92,R=(oe(g,D,e.face,i+313)-.5)*.92,L=(g+B)*T,F=(D+R)*T;l.copy(e.normal).addScaledVector(e.uAxis,L).addScaledVector(e.vAxis,F).normalize();let O=this.propSurface(l,L,F);if(O.rawElev<this.planet.terrain.oceanLevel+.01||O.rawElev>.58)continue;let E=oe(g,D,e.face,i+317),q=65e-5+E*.00145,Y=3e-4+E*55e-5,Z=O.r-8e-5;r.position.copy(l).multiplyScalar(Z).sub(this.propGroup.position),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(y,r.matrix),M.setXY(y,q,Y);let _=oe(g,D,e.face,i+337);n==="emerald_jungle"?c.setRGB(.54+_*.24,.84+_*.18,.62+_*.2):c.setRGB(.64+_*.26,.74+_*.2,.46+_*.16),this.grassFarInstanced.setColorAt(y,c),y++}this.grassFarInstanced.count=y,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,M.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=y>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+3),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,n,r,l=null){this.group.position.copy(e);let c=Nt(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let d=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),b=ls(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);b.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(b.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=b.frontSide?V.FrontSide:V.BackSide}this.ringMat&&(this.ringMat.uniforms.uSunDir.value.copy(t),this.ringMat.uniforms.uPlanetCenter.value.copy(e)),this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,h=ss(i,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&h.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:b}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),b.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let f=Ri(d),v=Math.min(115,u*.62),S=v*4/this.mesoGridSize/u,T=Math.round(f.u/S)*S,m=Math.round(f.v/S)*S,x=`${f.face}:${Math.round(f.u/S)}:${Math.round(f.v/S)}`;this.mesoMat.uniforms.uPatchWeight.value=h.mesoWeight,this.mesoPatch.visible=!0;let M=!1;if(x!==this.lastMesoKey&&(this.lastMesoKey=x,this.lastMicroKey="",M=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,f,T,m,v/u,this.globalMesh,null,this.lastMesoSpec,.08)),lo(this.globalMesh,this.lastMesoSpec),h.microActive){let g=Math.min(8.4,u*.12),A=g*4/this.microGridSize/u,B=Math.round(f.u/A)*A,R=Math.round(f.v/A)*A,L=`${f.face}:${Math.round(f.u/A)}:${Math.round(f.v/A)}`;if(this.microMat.uniforms.uPatchWeight.value=h.microWeight,this.microPatch.visible=!0,M||L!==this.lastMicroKey){this.lastMicroKey=L,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,f,B,R,g/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let F=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(F,(F.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(lo(this.mesoPatch,this.lastMicroSpec),i<1.4){let F=this.nearGridSize,O=Math.min(.48,g*.4)/u,E=O*8/F,q=Math.round(f.u/E),Y=Math.round(f.v/E),Z=`${f.face}:${q}:${Y}`;this.ensureNearPatch(),Z!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,F,f,q*E,Y*E,O,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=Z),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-ft(.18,1.4,i),lo(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let y=h.treeFade>.005||h.rockFade>.005||h.grassFade>.005,k=h.farTreeFade>.005||h.farRockFade>.005||h.farGrassFade>.005,w=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(h.microWeight*12)}`;if(y){let g=(h.grassFade>0?.028:.12)/u,D=Math.round(f.u/g)*g,A=Math.round(f.v/g)*g,B=`${w}:${D}:${A}`;B!==this.lastPropKey&&(this.lastPropKey=B,this.rebuildSurfaceProps(f,D,A)),this.rockFadeUniforms.uPropFade.value=h.rockFade;for(let R of this.treeFadeUniforms)R.uPropFade.value=h.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=h.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=h.grassFade);for(let R of this.rockMeshes)R.visible=h.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=h.treeFade>.005);for(let R of this.canopyMeshes)R.visible=h.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=h.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=h.grassFade>.005)}else{for(let g of this.rockMeshes)g.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let g of this.canopyMeshes)g.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(k){let g=(h.farGrassFade>0?.028:.24)/u,D=Math.round(f.u/g)*g,A=Math.round(f.v/g)*g,B=`${w}:${D}:${A}`;B!==this.lastFarPropKey&&(this.lastFarPropKey=B,this.rebuildFarSurfaceProps(f,D,A)),this.rockFarFadeUniforms.uPropFade.value=h.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=h.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=h.farGrassFade),this.rockFarInstanced.visible=h.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=h.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=h.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var ut=globalThis.THREE;function Ge(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function Oe(o,e,t,a=1,s=!1){let i=new ut.CanvasTexture(o);return i.wrapS=s?ut.ClampToEdgeWrapping:ut.RepeatWrapping,i.wrapT=s?ut.ClampToEdgeWrapping:ut.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?ut.SRGBColorSpace:ut.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=ut.LinearMipmapLinearFilter,i.magFilter=ut.LinearFilter,i.needsUpdate=!0,i}function Ht(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Ge(t),l=r.createImageData(t,a),c=l.data,d=(u,h)=>{let p=(u%t+t)%t,b=(h%a+a)%a;return i[(b*t+p)*4]/255};for(let u=0;u<a;u++)for(let h=0;h<t;h++){let p=d(h-1,u-1),b=d(h,u-1),f=d(h+1,u-1),v=d(h-1,u),C=d(h+1,u),S=d(h-1,u+1),T=d(h,u+1),m=d(h+1,u+1),x=(f+2*C+m-(p+2*v+S))*e,M=(S+2*T+m-(p+2*b+f))*e,y=1,k=1/Math.sqrt(x*x+M*M+y*y),w=(u*t+h)*4;c[w]=Math.round((-x*k*.5+.5)*255),c[w+1]=Math.round((M*k*.5+.5)*255),c[w+2]=Math.round((y*k*.5+.5)*255),c[w+3]=255}return r.putImageData(l,0,0),n}function Es(){let[e,t]=Ge(256),[a,s]=Ge(256),i=t.createImageData(256,256),n=s.createImageData(256,256),r=Ee(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let d=0;d<256;d++){let u=(c*256+d)*4,h=l*d/256,p=l*c/256,b=Math.cos(32*h)*Math.cos(32*p),f=Math.sin(6*p+2*Math.sin(3*h))+.5*Math.cos(11*p-4*h),v=d%64<3||c%128<3,C=d%64===5&&c%6<4,S=235+8*b+7*f+r()*10-(v?45:0);i.data.set([S,S,S+2,255],u),n.data[u]=125+10*b+36*f+(C?40:v?-46:0),n.data[u+3]=255}return t.putImageData(i,0,0),s.putImageData(n,0,0),{map:Oe(e,!0,4),normalMap:Oe(Ht(a,1.8),!1,4)}}function Fa(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,n=o.width*o.height,r=Array.from({length:256},(l,c)=>{let d=c/255;return d<=.04045?d/12.92:Math.pow((d+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=r[t[l]],s+=r[t[l+1]],i+=r[t[l+2]];return[Math.max(.01,a/n),Math.max(.01,s/n),Math.max(.01,i/n)]}function it(o,e){let t=Ee(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,n)=>{let r=(i%o+o)%o,l=(n%o+o)%o;return a[l*o+r]};return(i,n)=>{let r=i*o,l=n*o,c=Math.floor(r),d=Math.floor(l),u=r-c,h=l-d,p=u*u*u*(u*(u*6-15)+10),b=h*h*h*(h*(h*6-15)+10),f=s(c,d),v=s(c+1,d),C=s(c,d+1),S=s(c+1,d+1);return f+(v-f)*p+(C-f)*b+(f-v-C+S)*p*b}}function uo(o,e){let t=Ee(e),a=new Float32Array(o*o),s=new Float32Array(o*o),i=new Float32Array(o*o);for(let r=0;r<o*o;r++)a[r]=t(),s[r]=t(),i[r]=t();let n={f1:0,f2:0,id:0};return(r,l)=>{let c=r*o,d=l*o,u=Math.floor(c),h=Math.floor(d),p=1e9,b=1e9,f=0;for(let v=-1;v<=1;v++)for(let C=-1;C<=1;C++){let S=u+C,T=h+v,m=(S%o+o)%o,M=(T%o+o)%o*o+m,y=S+a[M]-c,k=T+s[M]-d,w=Math.sqrt(y*y+k*k);w<p?(b=p,p=w,f=i[M]):w<b&&(b=w)}return n.f1=p,n.f2=b,n.id=f,n}}function jt(o,e,t){let a=0,s=.5,i=0;for(let n of t)a+=n(o,e)*s,i+=s,s*=.5;return a/i}function Gs(o){let e=new ut.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=Ge(t);s.width=t,s.height=a;let n=i.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),i.fillStyle=n,i.fillRect(0,0,t,a);let r=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,t,a);let l=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=l,i.fillRect(0,0,t,a);let c=new ut.CanvasTexture(s);c.mapping=ut.EquirectangularReflectionMapping,c.colorSpace=ut.SRGBColorSpace,c.needsUpdate=!0;let d=e.fromEquirectangular(c);return c.dispose(),e.dispose(),d.texture}function _i(){let e=Ee(6173),t=new Uint8Array(64**3*4),a=8,s=new Float32Array(a**3*3);for(let u=0;u<s.length;++u)s[u]=e();let i=a-1,n=(u,h,p)=>(((p&i)*a+(h&i))*a+(u&i))*3,r=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let h=0;h<64;h++)for(let p=0;p<64;p++){l.fill(0);let b=1;for(let f=0;f<3;f++){let v=(a<<f)/64,C=p*v,S=h*v,T=u*v,m=Math.floor(C),x=Math.floor(S),M=Math.floor(T),y=r(C-m),k=r(S-x),w=r(T-M),g=f===0?-1:0;for(let D=g;D<=1;D++)for(let A=g;A<=1;A++)for(let B=g;B<=1;B++){let R=n(m+B,x+A,M+D);if(f===0){let F=m+B+s[R]-C,O=x+A+s[R+1]-S,E=M+D+s[R+2]-T;if(b=Math.min(b,F*F+O*O+E*E),B<0||A<0||D<0)continue}let L=(B?y:1-y)*(A?k:1-k)*(D?w:1-w)/(1<<f);for(let F=0;F<3;F++)l[F]+=(s[R+F]-.5)*L}}for(let f=0;f<3;f++)t[c++]=Math.max(0,Math.min(255,128+l[f]*252));t[c++]=255*(1-Math.sqrt(b))}let d=new ut.Data3DTexture(t,64,64,64);return d.wrapS=d.wrapT=d.wrapR=ut.RepeatWrapping,d.generateMipmaps=!0,d.minFilter=ut.LinearMipmapLinearFilter,d.magFilter=ut.LinearFilter,d.needsUpdate=!0,d}function _s(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=Ee(1337),[a,s]=Ge(512),[i,n]=Ge(512),[r,l]=Ge(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let H=0;H<4;H++)for(let W=0;W<4;W++){let X=204+Math.floor(t()*34),j=Math.floor(t()*8);s.fillStyle=`rgb(${X-j*.4},${X},${X+j*.5})`,s.fillRect(H*128+2,W*128+2,124,124);let ie=128+Math.floor(t()*20);n.fillStyle=`rgb(${ie},${ie},${ie})`,n.fillRect(H*128+3,W*128+3,122,122);let fe=72+Math.floor(t()*68);l.fillStyle=`rgb(${fe},${fe},${fe})`,l.fillRect(H*128+2,W*128+2,124,124);let ve=s.createLinearGradient(H*128,W*128,H*128,W*128+42);ve.addColorStop(0,"rgba(42, 48, 56, 0.22)"),ve.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=ve,s.fillRect(H*128+2,W*128+2,124,42),(H+W)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect(H*128+22,W*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect(H*128+22,W*128+26,44,34));for(let ge of[10,64,118])for(let le of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc(H*128+ge,W*128+le,2,0,Math.PI*2),s.fill(),n.fillStyle="#363636",n.beginPath(),n.arc(H*128+ge,W*128+le,2.4,0,Math.PI*2),n.fill()}for(let H=0;H<2200;H++){let W=Math.floor(t()*512),X=Math.floor(t()*512),j=18+t()*90,ie=114+Math.floor(t()*28);n.fillStyle=`rgba(${ie},${ie},${ie},0.35)`,n.fillRect(X,W,j,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(X,W,j,1);let fe=70+Math.floor(t()*55);l.fillStyle=`rgba(${fe},${fe},${fe},0.32)`,l.fillRect(X,W,j,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let H of c)for(let W of[s,n,l])W.beginPath(),W.moveTo(H,0),W.lineTo(H,512),W.stroke(),W.beginPath(),W.moveTo(0,H),W.lineTo(512,H),W.stroke();let d=Ht(i,2.4),[u,h]=Ge(512),[p,b]=Ge(512);h.fillStyle="#12151a",h.fillRect(0,0,512,512),b.fillStyle="#202020",b.fillRect(0,0,512,512);let f=22,v=f*1.5,C=f*Math.sqrt(3);for(let H=-1;H<512/C+2;H++)for(let W=-1;W<512/v+2;W++){let X=W*v,j=H*C+(W%2===0?0:C*.5),ie=24+Math.floor(t()*20),fe=Math.floor(t()*7);h.fillStyle=`rgb(${ie+fe},${ie+2},${ie+5})`,h.strokeStyle="#080a0d",h.lineWidth=2.4;let ve=155+Math.floor(t()*45);b.fillStyle=`rgb(${ve},${ve},${ve})`,b.strokeStyle="#141414",b.lineWidth=2.8;let ge=le=>{le.beginPath();for(let Fe=0;Fe<6;Fe++){let Ae=Fe*Math.PI/3,xe=X+Math.cos(Ae)*(f-1.2),Se=j+Math.sin(Ae)*(f-1.2);Fe===0?le.moveTo(xe,Se):le.lineTo(xe,Se)}le.closePath(),le.fill(),le.stroke()};ge(h),ge(b)}let[S,T]=Ge(256);T.fillStyle="#808080",T.fillRect(0,0,256,256);for(let H=0;H<480;H++){let W=t()*256,X=t()*256,j=8+t()*24,ie=45+Math.floor(t()*175);T.fillStyle=`rgba(${ie},${ie},${ie},0.48)`,T.beginPath(),T.moveTo(W,X),T.lineTo(W+(t()-.5)*j,X+(t()-.5)*j),T.lineTo(W+(t()-.5)*j,X+(t()-.5)*j),T.closePath(),T.fill()}let[m,x]=Ge(512);x.fillStyle="#071226",x.fillRect(0,0,512,512);let M=24,y=8,k=512/M,w=512/y;for(let H=0;H<y;H++)for(let W=0;W<M;W++){let X=16+Math.floor(t()*16);x.fillStyle=`rgb(${17+X},${31+X},${60+X*1.25})`,x.fillRect(W*k+1,H*w+2,k-2,w-4),x.fillStyle="rgba(195, 211, 230, 0.65)",x.fillRect(W*k,H*w,1.35,w),x.fillRect(W*k,H*w,k,3)}x.fillStyle="#c8c5b8";for(let H=128;H<512;H+=128)x.fillRect(H-2,0,4,512);x.fillRect(0,252,512,8),x.strokeStyle="#bebfbd",x.lineWidth=5,x.strokeRect(2.5,2.5,507,507),x.fillRect(0,0,512,12),x.fillRect(0,500,512,12);let g=512,[D,A]=Ge(g),[B,R]=Ge(g);{let H=it(8,2101),W=it(16,2102),X=it(32,2103),j=it(64,2104),ie=it(160,2105),fe=A.createImageData(g,g),ve=R.createImageData(g,g),ge=fe.data,le=ve.data;for(let Ae=0;Ae<g;Ae++){let xe=Ae/g;for(let Se=0;Se<g;Se++){let Ve=Se/g,qe=jt(Ve,xe,[H,W,X]),Ke=j(Ve,xe)*.6+ie(Ve,xe)*.4,ot=Math.max(0,Math.min(1,(qe-.3)*2.4)),Ce=Math.max(0,Math.min(1,(.48-qe)*2.8)),Je=34+ot*96-Ce*24+(Ke-.5)*44,pt=62+qe*84-Ce*32+(Ke-.5)*48,et=22+ot*32-Ce*12+(Ke-.5)*24,$e=(Ae*g+Se)*4;ge[$e]=Math.max(0,Math.min(255,Math.round(Je))),ge[$e+1]=Math.max(0,Math.min(255,Math.round(pt))),ge[$e+2]=Math.max(0,Math.min(255,Math.round(et))),ge[$e+3]=255;let tt=Math.max(0,Math.min(1,ot*.58+Ke*.42)),mt=Math.round(tt*255);le[$e]=mt,le[$e+1]=mt,le[$e+2]=mt,le[$e+3]=255}}A.putImageData(fe,0,0),R.putImageData(ve,0,0);let Fe=Ee(3031);for(let Ae=0;Ae<16e3;Ae++){let xe=Fe()*g,Se=Fe()*g,Ve=5+Fe()*14,qe=(Fe()-.5)*1.65-Math.PI*.5,Ke=xe+Math.cos(qe)*Ve,ot=Se+Math.sin(qe)*Ve,Ce=Fe(),Je=Ce<.34?`rgba(${28+Math.floor(Ce*36)}, ${52+Math.floor(Ce*48)}, ${20+Math.floor(Ce*20)}, 0.78)`:Ce<.76?`rgba(${72+Math.floor(Ce*52)}, ${122+Math.floor(Ce*48)}, ${38+Math.floor(Ce*24)}, 0.72)`:`rgba(${148+Math.floor(Ce*42)}, ${156+Math.floor(Ce*36)}, ${64+Math.floor(Ce*24)}, 0.65)`,pt=Ce>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",et=xe<20?[0,g]:xe>g-20?[0,-g]:[0],$e=Se<20?[0,g]:Se>g-20?[0,-g]:[0];A.lineWidth=1.2+Fe()*1.1,R.lineWidth=1.4,A.strokeStyle=Je,R.strokeStyle=pt;for(let tt of et)for(let mt of $e)A.beginPath(),A.moveTo(xe+tt,Se+mt),A.lineTo(Ke+tt,ot+mt),A.stroke(),R.beginPath(),R.moveTo(xe+tt,Se+mt),R.lineTo(Ke+tt,ot+mt),R.stroke()}}let L=Ht(B,4.8),[F,O]=Ge(g),[E,q]=Ge(g),[Y,Z]=Ge(g);{let H=it(6,4101),W=it(12,4102),X=it(24,4103),j=it(48,4104),ie=it(96,4105),fe=it(192,4106),ve=uo(9,4107),ge=uo(31,4108),le=O.createImageData(g,g),Fe=q.createImageData(g,g),Ae=Z.createImageData(g,g),xe=le.data,Se=Fe.data,Ve=Ae.data;for(let qe=0;qe<g;qe++){let Ke=qe/g;for(let ot=0;ot<g;ot++){let Ce=ot/g,Je=jt(Ce,Ke,[H,W])*.14,pt=jt(Ce+Je,Ke*1+Je*.5,[H,W,X,j]),et=X(Ce+Je,Ke+Je)*2-1,$e=j(Ce,Ke)*2-1,tt=Math.max(0,1-Math.sqrt(et*et+.025)),mt=Math.max(0,1-Math.sqrt($e*$e+.025)),ea=Math.pow(tt*.65+mt*.35,2.2),Oo=ie(Ce,Ke)*.6+fe(Ce,Ke)*.4,Na=ve(Ce,Ke),za=Math.max(0,Math.min(1,(Na.f2-Na.f1)/.09)),Ha=za*za*(3-2*za),ci=ge(Ce,Ke),Oa=Math.max(0,Math.min(1,ci.f1/.16)),$a=Math.max(0,Math.min(1,pt*.42+ea*.26+Oo*.15+Ha*.12-(1-Ha)*.1-(1-Oa)*.05+.02)),di=ea<.22?.55+ea*2:1,hi=(Na.id-.5)*30,Ua=(88+$a*100+(Oo-.5)*38+hi)*di*(.6+.4*Ha)*(.74+.26*Oa),xt=(qe*g+ot)*4;xe[xt]=Math.max(0,Math.min(255,Math.round(Ua*1.02))),xe[xt+1]=Math.max(0,Math.min(255,Math.round(Ua*.99))),xe[xt+2]=Math.max(0,Math.min(255,Math.round(Ua*.94))),xe[xt+3]=255;let qa=Math.round($a*255);Se[xt]=qa,Se[xt+1]=qa,Se[xt+2]=qa,Se[xt+3]=255;let Wa=Math.max(120,Math.min(250,Math.round((.66+(1-$a)*.28+(1-Oa)*.06)*255)));Ve[xt]=Wa,Ve[xt+1]=Wa,Ve[xt+2]=Wa,Ve[xt+3]=255}}O.putImageData(le,0,0),q.putImageData(Fe,0,0),Z.putImageData(Ae,0,0)}let _=Ht(E,5.2),[ae,N]=Ge(g),[ye,ee]=Ge(g);{let H=it(8,5101),W=it(20,5102),X=it(48,5103),j=it(96,5104),ie=it(192,5105),fe=uo(22,5106),ve=N.createImageData(g,g),ge=ee.createImageData(g,g),le=ve.data,Fe=ge.data;for(let xe=0;xe<g;xe++){let Se=xe/g;for(let Ve=0;Ve<g;Ve++){let qe=Ve/g,Ke=jt(qe,Se,[H,W,X]),ot=j(qe,Se)*.65+ie(qe,Se)*.35,Ce=fe(qe,Se),Je=Math.max(0,Math.min(1,(Ce.f2-Ce.f1)/.12)),pt=Je*Je*(3-2*Je),et=Math.max(0,Math.min(1,Ke*.56+ot*.24+pt*.2)),$e=106+et*88+(ot-.5)*34+(Ce.id-.5)*22-(1-pt)*16,tt=(xe*g+Ve)*4;le[tt]=Math.max(0,Math.min(255,Math.round($e*1.08))),le[tt+1]=Math.max(0,Math.min(255,Math.round($e*.96))),le[tt+2]=Math.max(0,Math.min(255,Math.round($e*.8))),le[tt+3]=255;let mt=Math.round(Math.max(0,Math.min(1,et))*255);Fe[tt]=mt,Fe[tt+1]=mt,Fe[tt+2]=mt,Fe[tt+3]=255}}N.putImageData(ve,0,0),ee.putImageData(ge,0,0);let Ae=Ee(5501);for(let xe=0;xe<2400;xe++){let Se=Ae()*g,Ve=Ae()*g,qe=1+Ae()*2.9,Ke=86+Math.floor(Ae()*124),ot=qe*(.58+Ae()*.5),Ce=Ae()*Math.PI,Je=168+Math.floor(Ae()*82);N.fillStyle=`rgba(${Ke},${Math.round(Ke*.94)},${Math.round(Ke*.86)},0.66)`,ee.fillStyle=`rgba(${Je},${Je},${Je},0.75)`;let pt=Se<10?[0,g]:Se>g-10?[0,-g]:[0],et=Ve<10?[0,g]:Ve>g-10?[0,-g]:[0];for(let $e of pt)for(let tt of et)N.beginPath(),N.ellipse(Se+$e,Ve+tt,qe,ot,Ce,0,Math.PI*2),N.fill(),ee.beginPath(),ee.arc(Se+$e,Ve+tt,qe,0,Math.PI*2),ee.fill()}}let be=Ht(ye,4.4),[Me,Ne]=Ge(g),[Ye,Pe]=Ge(g);{let H=it(6,6101),W=it(16,6102),X=it(40,6103),j=it(112,6104),ie=Ne.createImageData(g,g),fe=Pe.createImageData(g,g),ve=ie.data,ge=fe.data;for(let le=0;le<g;le++){let Fe=le/g;for(let Ae=0;Ae<g;Ae++){let xe=Ae/g,Se=jt(xe,Fe,[H,W])*.11,Ve=(xe*18+Fe*3+Se*9.5)*Math.PI*2,qe=Math.pow(.5+.5*Math.sin(Ve+.35*Math.sin(Ve)),1.25),Ke=.5+.5*Math.sin((xe*9-Fe*6+Se*5)*Math.PI*2),ot=jt(xe,Fe,[H,W,X]),Ce=j(xe,Fe),Je=Math.max(0,Math.min(1,qe*.52+Ke*.14+ot*.24+Ce*.1)),pt=148+Je*68+(Ce-.5)*26,et=(le*g+Ae)*4;ve[et]=Math.max(0,Math.min(255,Math.round(pt*1.08))),ve[et+1]=Math.max(0,Math.min(255,Math.round(pt*.98))),ve[et+2]=Math.max(0,Math.min(255,Math.round(pt*.8))),ve[et+3]=255;let $e=Math.round(Je*255);ge[et]=$e,ge[et+1]=$e,ge[et+2]=$e,ge[et+3]=255}}Ne.putImageData(ie,0,0),Pe.putImageData(fe,0,0)}let Qe=Ht(Ye,4.2),gt={grass:Fa(D),rock:Fa(F),soil:Fa(ae),sand:Fa(Me)},[P,U]=Ge(512);U.clearRect(0,0,512,512);{let H=Ee(7001),W=(X,j,ie,fe,ve)=>{let ge=X+Math.cos(ie)*fe,le=j+Math.sin(ie)*fe;U.strokeStyle=ve===0?"#423524":"#3a3320",U.lineWidth=ve===0?7:3.5,U.lineCap="round",U.beginPath(),U.moveTo(X,j),U.lineTo(ge,le),U.stroke();let Fe=Math.max(14,Math.floor(fe*.26));for(let Ae=1;Ae<=Fe;Ae++){let xe=Ae/Fe,Se=X+(ge-X)*xe,Ve=j+(le-j)*xe,qe=Math.sin(Math.min(1,xe*.92+.08)*Math.PI*.78)*(ve===0?1.15:.92);for(let Ke of[-1,1])for(let ot=0;ot<3;ot++){let Ce=ie+Ke*(.42+H()*.78)+(H()-.5)*.28,Je=(8+H()*18)*(.55+qe*.65),pt=Se+Math.cos(Ce)*Je,et=Ve+Math.sin(Ce)*Je,$e=.42+xe*.34+H()*.24,tt=Math.min(255,Math.round(40*$e+18)),mt=Math.min(255,Math.round(74*$e+28)),ea=Math.min(255,Math.round(38*$e+16));U.strokeStyle=`rgb(${tt},${mt},${ea})`,U.lineWidth=1.4+H()*1.6,U.beginPath(),U.moveTo(Se,Ve),U.lineTo(pt,et),U.stroke()}}if(ve===0)for(let Ae=0;Ae<9;Ae++){let xe=.08+Ae/8*.8,Se=X+(ge-X)*xe,Ve=j+(le-j)*xe,qe=fe*(.54-xe*.46);W(Se,Ve,ie-1.1-H()*.42,qe,1),W(Se,Ve,ie+1.1+H()*.42,qe,1)}};W(256,492,-Math.PI*.5,448,0),W(256,476,-Math.PI*.5-.42,290,1),W(256,476,-Math.PI*.5+.42,290,1)}let[de,te]=Ge(512);te.clearRect(0,0,512,512);{let H=Ee(7209);te.strokeStyle="#3d2d1d",te.lineWidth=6,te.lineCap="round";for(let W=0;W<5;W++){let X=-Math.PI*.5+(W-2)*.36;te.beginPath(),te.moveTo(256,485),te.lineTo(256+Math.cos(X)*320,485+Math.sin(X)*320),te.stroke()}for(let W=0;W<280;W++){let X=Math.pow(H(),.65)*205,j=H()*Math.PI*2,ie=256+Math.cos(j)*X,fe=250+Math.sin(j)*X*.92,ve=14+H()*18,ge=26+H()*34,le=j+(H()-.5)*.8,Fe=.45+(1-X/240)*.25+H()*.42;te.save(),te.translate(ie,fe),te.rotate(le),te.fillStyle=`rgb(${Math.min(255,Math.round(46*Fe+18))},${Math.min(255,Math.round(145*Fe+34))},${Math.min(255,Math.round(78*Fe+20))})`,te.beginPath(),te.moveTo(0,-ge*.5),te.quadraticCurveTo(ve*.65,0,0,ge*.5),te.quadraticCurveTo(-ve*.65,0,0,-ge*.5),te.fill(),te.restore()}}let[ue,he]=Ge(512);he.clearRect(0,0,512,512);{let H=Ee(8123);for(let W=0;W<95;W++){let X=56+H()*400,j=508,ie=150+H()*310,fe=(H()-.5)*220,ve=6+H()*11,ge=he.createLinearGradient(X,j,X+fe,j-ie),le=H();ge.addColorStop(0,"rgb(34, 48, 22)"),ge.addColorStop(.45,`rgb(${68+Math.floor(le*28)}, ${108+Math.floor(le*28)}, ${34+Math.floor(le*16)})`),ge.addColorStop(1,`rgb(${128+Math.floor(le*46)}, ${154+Math.floor(le*36)}, ${56+Math.floor(le*24)})`),he.fillStyle=ge,he.beginPath(),he.moveTo(X-ve*.5,j),he.quadraticCurveTo(X+fe*.35-ve*.35,j-ie*.55,X+fe,j-ie),he.quadraticCurveTo(X+fe*.35+ve*.35,j-ie*.55,X+ve*.5,j),he.closePath(),he.fill()}}let[je,ze]=Ge(256),[vt,Q]=Ge(256);{let H=Ee(9101);ze.fillStyle="#3d2d20",ze.fillRect(0,0,256,256),Q.fillStyle="#707070",Q.fillRect(0,0,256,256);for(let W=0;W<420;W++){let X=H()*256,j=H()*256,ie=2+H()*6,fe=24+H()*88,ve=H()<.48;ze.fillStyle=ve?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",ze.fillRect(X,j,ie,fe),Q.fillStyle=ve?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",Q.fillRect(X,j,ie,fe)}}let K=Ht(vt,3.8),[J,$]=Ge(128),se=$.createRadialGradient(64,64,4,64,64,62);se.addColorStop(0,"rgba(10, 18, 13, 0.46)"),se.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),se.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),se.addColorStop(1,"rgba(10, 18, 13, 0.0)"),$.fillStyle=se,$.fillRect(0,0,128,128);let[we,pe]=Ge(256);pe.clearRect(0,0,256,256);{let H=Ee(6411);pe.fillStyle="#261a10",pe.fillRect(123,28,10,228);for(let W=0;W<34;W++){let X=W/34,j=(112-86*X)*(.62+H()*.48);for(let ie of[-1,1])pe.save(),pe.translate(128,194-170*X),pe.rotate(ie*(1.93-.92*X+(H()-.5)*.48)),pe.drawImage(P,-j*.29,-j,j*.58,j),pe.restore()}}let[Ie,He]=Ge(256);He.clearRect(0,0,256,256);{let H=Ee(7417);He.fillStyle="#412e1d",He.fillRect(119,138,18,114);for(let W=0;W<95;W++){let X=H()*Math.PI*2,j=Math.pow(H(),.55)*86,ie=128+Math.cos(X)*j,fe=96+Math.sin(X)*j*.68,ve=18+H()*20,ge=.48+(1-fe/180)*.4+H()*.22;He.fillStyle=`rgb(${Math.min(255,Math.round(44*ge+16))},${Math.min(255,Math.round(138*ge+30))},${Math.min(255,Math.round(74*ge+18))})`,He.beginPath(),He.arc(ie,fe,ve,0,Math.PI*2),He.fill()}}let[yt,Le]=Ge(256);Le.clearRect(0,0,256,256);{let H=Ee(4421),W=4+Math.floor(H()*3),X=[];for(let j=0;j<W;j++){let ie=20+H()*216,fe=22+H()*36,ve=ie+(H()-.5)*60,ge=14+H()*110,le=.7+H()*.3;X.push({bx:ie,w:fe,tipX:ve,tipY:ge,mid:ve+(H()-.5)*10,c1:`rgb(${Math.round(190*le)},${Math.round(184*le)},${Math.round(176*le)})`,c2:`rgb(${Math.round(130*le)},${Math.round(124*le)},${Math.round(118*le)})`})}X.sort((j,ie)=>j.tipY-ie.tipY);for(let j of X)Le.fillStyle=j.c1,Le.beginPath(),Le.moveTo(j.tipX,j.tipY),Le.lineTo(j.mid,j.tipY+(254-j.tipY)*.45),Le.lineTo(j.bx-j.w,254),Le.lineTo(j.bx,254),Le.closePath(),Le.fill(),Le.fillStyle=j.c2,Le.beginPath(),Le.moveTo(j.tipX,j.tipY),Le.lineTo(j.bx,254),Le.lineTo(j.bx+j.w,254),Le.closePath(),Le.fill()}let[bt,De]=Ge(128);De.clearRect(0,0,128,128);{let H=Ee(5279),W=2+Math.floor(H()*3);for(let X=0;X<W;X++){let j=34+H()*60,ie=116-H()*6,fe=16+H()*20,ve=10+H()*12,ge=.72+H()*.28;De.fillStyle=`rgb(${Math.round(176*ge)},${Math.round(172*ge)},${Math.round(166*ge)})`,De.beginPath(),De.ellipse(j,ie,fe,ve,0,Math.PI,2*Math.PI),De.lineTo(j+fe,ie+4),De.lineTo(j-fe,ie+4),De.closePath(),De.fill()}De.fillStyle="rgba(40, 38, 35, 0.35)",De.fillRect(10,118,108,8)}let Ct=Oe(a,!0,e,2),ct=Oe(d,!1,e,2),ha=Oe(r,!1,e,2),Zt=Oe(u,!0,e,2),ua=Oe(p,!1,e,2),Jt=Oe(S,!1,e,3),Ut=Oe(m,!0,e,1),pa=Oe(D,!0,e,1),qt=Oe(L,!1,e,1),Wt=Oe(F,!0,e,1),Co=Oe(_,!1,e,1),To=Oe(ae,!0,e,1),Po=Oe(be,!1,e,1),ko=Oe(Me,!0,e,1),Ao=Oe(Qe,!1,e,1),Ro=Oe(P,!0,e,1,!0),Bo=Oe(de,!0,e,1,!0),Io=Oe(we,!0,e,1,!0),Fo=Oe(Ie,!0,e,1,!0),Lo=Oe(yt,!0,e,1,!0),Do=Oe(bt,!0,e,1,!0),Vo=Oe(ue,!0,e,1,!0),Eo=Oe(je,!0,e,1),Go=Oe(K,!1,e,1),_o=Oe(J,!0,e,1,!0),No=Oe(E,!1,e,4),zo=Oe(Y,!1,e,4),Ho=_i();return{cloudNoise:Ho,hullPanelMap:Ct,hullPanelNormal:ct,hullPanelRoughness:ha,heatshieldMap:Zt,heatshieldBump:ua,goldFoilBump:Jt,solarCellMap:Ut,grassAlbedo:pa,grassNormal:qt,rockAlbedo:Wt,rockNormal:Co,soilAlbedo:To,soilNormal:Po,sandAlbedo:ko,sandNormal:Ao,detailMeans:gt,pineBoughMap:Ro,jungleLeafMap:Bo,pineBillboardMap:Io,jungleBillboardMap:Fo,spireBillboardMap:Lo,rockBillboardMap:Do,grassBladeMap:Vo,barkMap:Eo,barkNormal:Go,softShadowDisc:_o,terrainDetailBump:No,terrainDetailRoughness:zo,dispose:()=>{Ho.dispose(),Ct.dispose(),ct.dispose(),ha.dispose(),Zt.dispose(),ua.dispose(),Jt.dispose(),Ut.dispose(),pa.dispose(),qt.dispose(),Wt.dispose(),Co.dispose(),To.dispose(),Po.dispose(),ko.dispose(),Ao.dispose(),Ro.dispose(),Bo.dispose(),Io.dispose(),Fo.dispose(),Lo.dispose(),Do.dispose(),Vo.dispose(),Eo.dispose(),Go.dispose(),_o.dispose(),No.dispose(),zo.dispose()}}}var at=globalThis.THREE,Yt=.49,Ni=new at.Vector3(0,Math.cos(Yt),Math.sin(Yt)),po=36e5,zi=42e5,Ot=2,Ns=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function Hi(o,e){for(let t=0;t<500;t++){let a=2*o()-1,s=o()*Math.PI*2,i=Math.sqrt(1-a*a),n=new at.Vector3(i*Math.cos(s),a,i*Math.sin(s));if(Math.abs(n.dot(Ni))>=e)return n}return new at.Vector3(.6,.6,.5).normalize()}function Oi(o){let e=Ee(o+4201),t=13e3,a=2400,i=t+a+120,n=new Float32Array(i*3),r=new Float32Array(i*3),l=new Float32Array(i),c=new Float32Array(i);for(let p=0;p<i;p++){let b=p>=t+a,f=!b&&p>=t,v=e()<(b?.5:.62),C=e()*Math.PI*2,S=v?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),T=Math.sin(S),m=T*Math.cos(C),x=Math.cos(S),M=T*Math.sin(C),y=x*Math.cos(Yt)-M*Math.sin(Yt),k=x*Math.sin(Yt)+M*Math.cos(Yt);x=y,M=k,n[p*3]=m*po,n[p*3+1]=x*po,n[p*3+2]=M*po;let w=Ns[Math.floor(e()*Ns.length)],g;b?g=.9+e()*.35:f?g=.35+Math.pow(e(),1.6)*.55:g=Math.pow(e(),2.6)*.7+.1,r[p*3]=w[0]*g,r[p*3+1]=w[1]*g,r[p*3+2]=w[2]*g,b?(l[p]=2.2+e()*1.2,c[p]=1):f?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let d=new at.BufferGeometry;d.setAttribute("position",new at.BufferAttribute(n,3)),d.setAttribute("color",new at.BufferAttribute(r,3)),d.setAttribute("aSize",new at.BufferAttribute(l,1)),d.setAttribute("aBright",new at.BufferAttribute(c,1));let u=new at.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:at.AdditiveBlending}),h=new at.Points(d,u);return h.frustumCulled=!1,h.renderOrder=-100,{points:h,geo:d,mat:u}}function la(o,e){let t=new Float32Array(o.length*e);return o.forEach((a,s)=>{t[s*e]=a.x,t[s*e+1]=a.y,t[s*e+2]=a.z,e===4&&(t[s*e+3]=a.w)}),t}function $i(o){let e=Ee(o+9173),t=[],a=[],s=[],i=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Ot;l++){let c=Hi(e,.45),d=Math.abs(c.y)<.9?new at.Vector3(0,1,0):new at.Vector3(1,0,0),u=new at.Vector3().crossVectors(d,c).normalize(),h=new at.Vector3().crossVectors(c,u).normalize(),p=r[l%r.length],b=f=>f[0]+(f[1]-f[0])*e();t.push(c),a.push(u),s.push(h),i.push(new at.Vector4(b(p.radius),b(p.ratio),e()*Math.PI,b(p.bright))),n.push(new at.Vector3(...p.color))}return{dirs:t,us:a,vs:s,params:i,colors:n}}function La(o){let e=new at.Group,t=Oi(o),a=$i(o);e.add(t.points);let s=new at.SphereGeometry(zi,48,32),i=new at.ShaderMaterial({side:at.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:la(a.dirs,3)},uGalU:{value:la(a.us,3)},uGalV:{value:la(a.vs,3)},uGalP:{value:la(a.params,4)},uGalCol:{value:la(a.colors,3)}},vertexShader:`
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
    `}),n=new at.Mesh(s,i);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let l=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=l,i.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),s.dispose(),i.dispose()}}}var zs=2.2,fo=1.52,Qt=.43,vo=.12,Da=.121;function mo(o,e){return Re(o,re(e,-Mt(o,e)))}function Hs(o,e){return{localDir:o,forward:ce(mo(e,o)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function go(o,e,t){let a=st(o.forward,o.localDir);o.forward=ce(Re(re(o.forward,Math.cos(e)),re(a,Math.sin(e)))),o.facingYaw-=e,o.pitch=Math.max(-.65,Math.min(1.24,o.pitch+t))}function Os(o,e){o.height===0&&o.verticalSpeed===0&&(o.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),o.landing=0)}function $s(o,e,t,a,s,i){if(e===0)return;o.time+=e;let n=st(o.forward,o.localDir),r=Re(re(o.forward,t),re(n,a)),l=re(r,zs/Math.max(1,Math.hypot(t,a))),c=o.height>0||o.verticalSpeed>0,d=Math.exp(-(c?2.6:15)*e);if(o.velocity=Re(re(o.velocity,d),re(l,1-d)),o.speed=Te(o.velocity),o.speed>.01){let h=Math.atan2(Mt(o.velocity,n),Mt(o.velocity,o.forward))-o.facingYaw;o.facingYaw+=Math.atan2(Math.sin(h),Math.cos(h))*(1-Math.exp(-16*e)),o.localDir=ce(Re(o.localDir,re(o.velocity,e/(s*1e3)))),o.forward=ce(mo(o.forward,o.localDir)),o.velocity=mo(o.velocity,o.localDir),c||(o.phase=(o.phase+o.speed*e/fo)%1)}o.landing*=Math.exp(-10*e),c&&(o.height+=(o.verticalSpeed-i*e*.5)*e,o.verticalSpeed-=i*e,o.height<=0&&(o.height=0,o.verticalSpeed=0,o.landing=1))}function Us(o,e=0,t=0){let a=Math.min(1,o.height/.28),s=Math.min(1,o.speed/zs)*(1-a),i=o.phase*2*Math.PI,n=Math.sin(i)*s,r=Math.cos(i)*s,l=Math.abs(Da*t-fo*.25*r*e);return{hips:.96-(.052+.04*Math.cos(2*i))*s-.085*o.landing-l,walk:s,air:a,sway:n,swing:r,slopeForward:e,slopeRight:t}}function qs(o,e,{hips:t,walk:a,air:s,slopeForward:i,slopeRight:n}){let r=(o+(e===1?.5:0))%1,l=Math.max(0,2*r-1),c=Math.sin(Math.PI*l),u=(.25-r+l*l*(3-2*l))*fo*a-e*.18*s,h=u*i+e*Da*n,p=t-vo-h-.16*c*c*a-(.17-e*.07)*s,b=Math.acos(Math.min(1,Math.hypot(p,u)/(2*Qt))),f=Math.atan2(u,p)+b,v=-2*b,C=Math.atan(i)-f-v-.34*c*c*a-.3*s;return{hip:f,knee:v,ankle:C}}var _e=globalThis.THREE;function Ui(o,e,t,a){let s=new _e.BoxGeometry(1,1,1,5,5,5),{position:i,normal:n}=s.attributes,r=new _e.Vector3(o/2-a,e/2-a,t/2-a),l=new _e.Vector3;for(let c=0;c<i.count;c++){l.fromBufferAttribute(i,c);let d=Math.sign(l.x),u=Math.sign(l.y),h=Math.sign(l.z);l.set(l.x-d*.1,l.y-u*.1,l.z-h*.1).normalize(),n.setXYZ(c,l.x,l.y,l.z),i.setXYZ(c,r.x*d+a*l.x,r.y*u+a*l.y,r.z*h+a*l.z)}return s}function qi(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new _e.CanvasTexture(o);return t.colorSpace=_e.SRGBColorSpace,t}function Ws(o){let e=new _e.Group;e.scale.setScalar(.001),e.name="astronaut";let t=Es(),a=qi(),s=(A,B,R,L)=>new _e.MeshStandardMaterial({color:A,roughness:B,metalness:R,...L}),i=s(16776434,.84,0,{...t,normalScale:new _e.Vector2(.68,.68)}),n=s(16119802,.32,.22),r=s(16736798,.42,.16),l=s(2634564,.76,.06,t),c=s(7767704,.34,.68),d=s(1383465,.64,.04),u=new _e.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),h=s(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function p(A,B,R,L,F){return B.position.set(R,L,F),A.add(B),B}let b=(A,B,R,L)=>p(A,new _e.Group,B,R,L);function f(A,B,R,L,F,O){let E=new _e.Mesh(R,B);return E.castShadow=!0,E.receiveShadow=!0,p(A,E,L,F,O)}let v=(A,B,R,L,F,O,E,q,Y)=>f(A,B,Ui(O,E,q,Y),R,L,F);function C(A,B,R,L,F,O,E,q){let Y=f(A,B,new _e.SphereGeometry(1,24,16),R,L,F);return Y.scale.set(O,E,q),Y}let S=(A,B,R,L,F)=>f(A,B,new _e.CylinderGeometry(L,L,F,24),0,R,0);function T(A,B,R){let L=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([F,O])=>new _e.Vector2(F*R,-O*B));f(A,i,new _e.LatheGeometry(L,20),0,0,0)}let m=p(e,new _e.Mesh(new _e.PlaneGeometry(1.18,.9),new _e.MeshBasicMaterial({map:o.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);m.rotation.x=-Math.PI/2;let x=b(e,0,0,0);v(x,l,0,.015,0,.43,.25,.32,.11);let M=b(x,0,.055,0);v(M,i,0,.25,0,.466,.55,.36,.134),v(M,d,0,.033,0,.47,.09,.37,.04),v(M,c,0,.033,-.181,.14,.074,.04,.016),v(M,n,0,.387,-.014,.51,.264,.37,.102),v(M,l,0,.32,-.202,.287,.19,.081,.032),v(M,r,0,.357,-.244,.237,.065,.02,.009),v(M,h,.05,.29,-.244,.117,.021,.014,.006),S(M,l,.523,.184,.067),S(M,c,.561,.193,.033);let y=b(M,0,.716,-.015);C(y,n,0,0,0,.203,.206,.21);for(let[A,B,R,L]of[[d,.217,1.25,.84],[u,.224,1.15,.73]])f(y,A,new _e.SphereGeometry(B,36,22,1.5*Math.PI-R,2*R,Math.PI/2-L,2*L),0,0,0);v(y,c,0,-.024,.198,.14,.065,.028,.012),v(y,h,0,-.024,.214,.091,.016,.008,.003);let k=b(M,0,.284,.237);v(k,l,0,0,-.03,.42,.55,.17,.057),v(k,n,0,.013,.054,.36,.51,.181,.048),v(k,c,0,.056,.145,.302,.325,.021,.01),f(k,s(16777215,.49,.13,{map:a}),new _e.PlaneGeometry(.28,.3),0,.056,.157),v(k,d,0,-.163,.144,.29,.07,.028,.012),v(k,h,.055,-.163,.16,.124,.018,.008,.003);let w=[];for(let A of[-1,1]){let B=b(y,A*.192,-.012,0);B.rotation.z=-A*Math.PI/2,S(B,d,0,.082,.045),S(B,n,.027,.066,.032),S(B,r,.045,.039,.009);let R=b(k,A*.198,0,.014);f(R,c,new _e.CapsuleGeometry(.053,.302,6,16),0,0,0),S(R,r,.088,.055,.065),S(R,d,-.103,.056,.037);let L=new _e.CatmullRomCurve3([new _e.Vector3(A*.193,.14,.25),new _e.Vector3(A*.245,.015,.21),new _e.Vector3(A*.244,.003,-.054),new _e.Vector3(A*.133,.18,-.173)]);f(M,c,new _e.TubeGeometry(L,18,.022,8),0,0,0),C(M,r,A*.133,.18,-.173,.041,.041,.036);let F=b(x,A*Da,0,0);T(F,Qt,.12),v(F,n,A*.101,-.21,.008,.058,.167,.153,.024),S(F,r,-.3,.11,.044);let O=b(F,0,-Qt,0);C(O,l,0,0,0,.104,.124,.106),v(O,c,0,0,-.086,.172,.161,.084,.04),T(O,Qt,.108),S(O,c,-.294,.101,.049);let E=b(O,0,-Qt,0);S(E,l,.035,.098,.16),v(E,d,0,-vo+.032,-.046,.213,.064,.343,.025),v(E,n,0,-.014,-.042,.205,.132,.31,.061),v(E,c,0,-.034,-.165,.204,.077,.104,.035);let q=b(M,A*.288,.424,0);T(q,.312,.095),C(q,n,0,0,0,.109,.112,.12),S(q,r,-.097,.099,.055);let Y=b(q,0,-.312,0);C(Y,l,0,0,0,.081,.091,.084),T(Y,.25,.089),S(Y,c,-.21,.082,.054),S(Y,r,-.25,.076,.033);let Z=b(Y,0,-.272,0);C(Z,d,0,-.069,0,.065,.102,.077),C(Z,n,A*.027,-.04,0,.052,.073,.071),C(Z,l,-A*.042,-.058,-.057,.031,.056,.033),w.push({side:A,hip:F,knee:O,ankle:E,shoulder:q,elbow:Y,wrist:Z})}function g(A,B){let L=(1-Math.min(1,A.height/.28))/Math.max(.94,B.y),F=Us(A,_e.MathUtils.clamp(B.z*L,-.35,.35),_e.MathUtils.clamp(-B.x*L,-.35,.35)),{hips:O,walk:E,air:q,sway:Y,swing:Z}=F,_=Math.sin(A.time*2.3)*(1-E);m.material.opacity=1/(1+2*A.height),m.quaternion.setFromUnitVectors(new _e.Vector3(0,0,1),B),x.position.set(.027*Y,O+A.height,0),M.position.y=.055+.006*_,M.rotation.set(-.045-.104*E-.15*A.landing,.14*Z,.047*Y),y.rotation.set(-M.rotation.x*.74+.023*_,-.1*Z,-.035*Y);for(let{side:ae,hip:N,knee:ye,ankle:ee,shoulder:be,elbow:Me,wrist:Ne}of w){let Ye=qs(A.phase,ae,F);N.rotation.x=Ye.hip,ye.rotation.x=Ye.knee,ee.rotation.x=Ye.ankle,ee.rotation.z=Math.atan(F.slopeRight),be.rotation.set(-.14+ae*(.47*Z+.38*q),0,ae*(.1+.4*q+.065*E+.015*_)),Me.rotation.x=.33+.28*E+.17*ae*Z+.32*q,Ne.rotation.x=-.14+.09*ae*Y}}function D(){let A=new Set;e.traverse(B=>{B.isMesh&&(B.geometry.dispose(),A.add(B.material))});for(let B of A)B.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:g,dispose:D}}var I=globalThis.THREE;function yo(o){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}function Wi(){let o=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new I.LatheGeometry(o.map(([s,i])=>new I.Vector2(s,i)),32),t=new I.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=o.map(([,,s])=>new I.Color(s));for(let s=0;s<t.count;s++){let i=a[s%o.length];t.setXYZ(s,i.r,i.g,i.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function bo(o,e){let t=new I.Group,a=.001;t.scale.setScalar(a);let s=va[o.finish],i=zt(o),n=o.utility==="solar_wings",r=o.wings==="swept"?1.18:.28,l=[],c=9607065,d=2698805,u=13289147;function h(Q,K,J,$,se,we,pe,Ie=0){let He=new I.Matrix4().makeRotationZ(Ie);He.scale(new I.Vector3(se,we,pe)).setPosition(K,J,$),l.push({matrix:He,color:Q})}let p=new I.Color(s.primaryHex);p.r>.75&&p.g>.75&&p.b>.75&&p.multiplyScalar(.84);let b=new I.MeshPhysicalMaterial({color:p,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new I.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),f=new I.MeshStandardMaterial({color:new I.Color(s.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new I.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),v=new I.MeshStandardMaterial({color:new I.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),C=new I.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),S=new I.MeshStandardMaterial({color:c,metalness:.72,roughness:.31,envMapIntensity:1.3}),T=S.clone();T.color.setHex(16777215),T.vertexColors=!0,T.metalness=.58,T.envMapIntensity=1.85;let m=new I.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),x=new I.MeshPhysicalMaterial({color:726306,metalness:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new I.Color(596524),emissiveIntensity:.28,envMapIntensity:1.45}),M=new I.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),y=new I.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new I.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65});if(o.hull==="vanguard"){let Q=new I.Shape;Q.moveTo(-2.1,-1),Q.lineTo(2.1,-1),Q.lineTo(1.5,1.05),Q.lineTo(-1.5,1.05),Q.closePath();let K=new I.ExtrudeGeometry(Q,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});K.translate(0,0,-5.25),yo(K);let J=new I.Mesh(K,b);J.castShadow=!0,J.receiveShadow=!0,t.add(J);let $=[new I.Vector2(.01,5.2),new I.Vector2(.42,4.6),new I.Vector2(1.08,3),new I.Vector2(1.58,1.2),new I.Vector2(1.85,0)],se=new I.LatheGeometry($.reverse(),24);se.rotateX(-Math.PI/2),se.scale(1.12,.72,1);let we=new I.Mesh(se,b);we.position.set(0,.02,-5.65),we.castShadow=!0,t.add(we);let pe=new I.BoxGeometry(4.2,.28,12.2),Ie=new I.Mesh(pe,C);Ie.position.set(0,-1.25,-.4),t.add(Ie);let He=new I.Mesh(new I.BoxGeometry(1.15,.48,7.6),f);He.position.set(0,1.52,.8),t.add(He);let yt=new I.Mesh(new I.TorusGeometry(.68,.095,8,32),S);yt.rotation.x=Math.PI/2,yt.position.set(0,1.82,.4),t.add(yt);let Le=new I.Mesh(new I.CylinderGeometry(.59,.78,.32,24),f);Le.position.set(0,1.68,.4),t.add(Le),h(d,0,0,5.81,3.32,2.14,.12),h(c,0,1.79,3.64,1.08,.095,1.96);let bt=new I.TorusGeometry(.23,.052,6,16);for(let De of[-1,1]){h(c,De*1.81,0,5.86,.14,2.68,.16,De*.29),h(u,De*1.52,1.15,5.86,.38,.12,.18),h(d,De*1.05,1.47,.64,.76,.12,8.1),h(c,De*1.47,1.52,.65,.08,.15,8.25);for(let ct=0;ct<4;ct++)h(ct===2?d:c,De*1.03,1.55,ct*1.96-2.26,.72,.08,1.86),h(u,De*.64,1.64,ct*1.96-2.26,.07,.11,1.82);for(let ct=0;ct<7;ct++)h(c,De*1.03,1.61,1+.22*ct,.65,.08,.08);for(let ct of[2.72,4.54])h(d,De*.45,1.85,ct,.1,.06,.15),h(u,De*.45,1.89,ct,.055,.035,.065);h(c,De*.85,1.07,5.93,1.54,.065,.18),h(10318664,De*1.54,.33,5.92,.045,1.28,.09),h(c,De*1.46,.33,5.92,.045,1.28,.09);let Ct=new I.Mesh(bt,S);Ct.position.set(De*1.06,.64,5.99),t.add(Ct),h(1053207,De*1.06,.64,5.93,.42,.42,.105),h(u,De*.36,1.88,.4,.065,.085,.76),h(c,0,1.88,.4+De*.35,.72,.085,.07)}}else if(o.hull==="meridian"){let Q=new I.CylinderGeometry(1.85,2.05,8.8,24);Q.rotateX(Math.PI/2);let K=new I.Mesh(Q,b);K.position.set(0,0,-1.6),K.castShadow=!0,t.add(K);let J=new I.CylinderGeometry(.65,1.85,3.6,24);J.rotateX(-Math.PI/2);let $=new I.Mesh(J,b);$.position.set(0,0,-7.8),t.add($);let se=new I.Mesh(new I.CylinderGeometry(1.65,1.65,4,16),m);se.rotation.x=Math.PI/2,se.position.set(0,0,4.6),t.add(se);for(let pe of[-1,1]){let Ie=new I.Mesh(new I.CapsuleGeometry(.78,5.2,8,16),f);Ie.rotation.x=Math.PI/2,Ie.position.set(pe*2.55,-.2,1.2),t.add(Ie)}let we=new I.Mesh(new I.BoxGeometry(3.5,.25,10.6),C);we.position.set(0,-1.92,-1),t.add(we)}else{let Q=new I.CylinderGeometry(2.8,3.25,9.6,8);Q.rotateX(Math.PI/2);let K=new I.Mesh(Q,b);K.castShadow=!0,t.add(K);let J=new I.Mesh(new I.CylinderGeometry(1.65,2.8,3.2,8),f);J.rotation.x=-Math.PI/2,J.position.set(0,.1,-6.3),t.add(J);for(let se of[-1,1]){let we=new I.Mesh(new I.BoxGeometry(1.5,2.2,7.6),b);we.position.set(se*3.35,-.35,.6),t.add(we);let pe=new I.Mesh(new I.BoxGeometry(1.56,.34,4.2),v);pe.position.set(se*3.35,.45,.2),t.add(pe)}let $=new I.Mesh(new I.CylinderGeometry(3.45,3.45,.35,8),C);$.position.set(0,-2.65,.2),t.add($)}let k=new I.Group,w=o.hull==="vanguard"?-4.3:o.hull==="meridian"?-6.1:-5.4,g=o.hull==="atlas"?1.55:1.02;k.position.set(0,g,w);let D=new I.SphereGeometry(1.18,18,12,0,Math.PI*2,0,Math.PI*.55);D.scale(1.05,.62,1.95);let A=new I.Mesh(D,x);k.add(A);let B=new I.Mesh(new I.TorusGeometry(1.18,.08,8,20,Math.PI),f);B.scale.set(1.05,.65,1),B.position.set(0,.02,.3),k.add(B);let R=new I.Mesh(new I.BoxGeometry(.42,.08,3.2),v);R.position.set(0,-.18,-2.1),k.add(R),t.add(k);let L=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05,F=L+(o.hull==="meridian"?1.28:.55);if(o.wings==="delta"){let Q=n?.78:5.4,K=new I.Shape;K.moveTo(0,-4.4),K.lineTo(Q,1.8),K.lineTo(Q,3.8),K.lineTo(0,4.1),K.closePath();let J=new I.ExtrudeGeometry(K,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});J.rotateX(Math.PI/2),yo(J);for(let $ of[-1,1]){let se=$*(L-.35),we=new I.Mesh(J,b);we.scale.x=$,we.position.set(se,-.32,.35),we.castShadow=!0,t.add(we);let pe=n?$*(L-.48):se+$*(Q-.08),Ie=new I.Mesh(new I.BoxGeometry(.2,2.15,2.35),f);if(Ie.position.set(pe+$*.2,n?1.32:.62,3.15),Ie.rotation.z=$*(n?-.42:-.22),t.add(Ie),n){h(u,pe+$*.64,2.31,3.15,.21,.07,2.36,Ie.rotation.z),h(c,Ie.position.x,1.32,4.35,.22,2.15,.08,Ie.rotation.z);continue}let He=new I.Mesh(new I.BoxGeometry(.24,.36,2.2),v);He.position.set(pe+$*.36,1.38,3.15),He.rotation.z=$*-.22,t.add(He)}}else if(o.wings==="swept"){let K=new I.Shape;K.moveTo(0,-2),K.lineTo(6.4,1.6),K.lineTo(6.4-.2,2.9),K.lineTo(0,1.2),K.closePath();let J=new I.ExtrudeGeometry(K,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});J.rotateX(Math.PI/2),yo(J);for(let $ of[-1,1]){let se=new I.Mesh(J,b);se.scale.x=$,se.position.set($*(L-.25),-.15,.6),t.add(se);let we=new I.Mesh(new I.BoxGeometry(2.1,.14,.9),v);we.position.set($*(L+.5),.1,-4.1),we.rotation.y=$*-.35,t.add(we)}for(let $ of[-1,1]){let se=new I.Mesh(new I.BoxGeometry(.18,2.8,2.4),f);se.position.set($*1.45,1.65,3.8),se.rotation.z=$*-.45,t.add(se)}}else for(let Q of[-1,1]){let K=new I.Mesh(new I.BoxGeometry(1.1,.42,7.2),f);K.position.set(Q*(L+.35),-.5,1),t.add(K);let J=new I.Mesh(new I.CylinderGeometry(.32,.42,4.4,12),v);J.rotation.x=Math.PI/2,J.position.set(Q*(L+.95),-.5,1.4),t.add(J)}let O=[],E=[],q=Wi(),Y=o.hull==="meridian"?6.4:o.hull==="atlas"?4.7:5.65,Z=o.engine==="methalox"?[[0,.52,Y],[-1.25,-.45,Y],[1.25,-.45,Y]]:o.engine==="nerva"?[[0,0,Y]]:[[-1.35,0,Y],[1.35,0,Y]],_=new I.CylinderGeometry(.42,1.15,16,18,1,!0);_.translate(0,-8,0);for(let[Q,K,J]of Z){let $=new I.Group;$.position.set(Q,K,J);let se=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,we=new I.Mesh(q,T);we.scale.setScalar(se),we.castShadow=!0,we.receiveShadow=!0,$.add(we);let pe=new I.Mesh(new I.TorusGeometry(.54*se,.046,6,24),S);pe.position.z=.94*se,$.add(pe);let Ie=new I.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new I.Color(i.plumeColorCore),emissiveIntensity:0});E.push(Ie);let He=new I.Mesh(new I.CircleGeometry(.46*se,16),Ie);He.position.z=.55*se,$.add(He);let yt=ms(i.plumeColorCore,i.plumeColorOuter);O.push(yt);let Le=new I.Mesh(_,yt);Le.rotation.x=Math.PI/2,Le.position.z=1.9*se,Le.scale.set(se,se,se),Le.renderOrder=800,$.add(Le),t.add($)}let ae=new I.PointLight(new I.Color(i.plumeColorOuter),0,.036,0);if(ae.position.set(0,-.4,Y+6.5),t.add(ae),n){let Q=new I.BoxGeometry(5.35,.068,2.35);for(let K of[-1,1]){h(d,K*(F-.2),r,1.52,.16,.18,3.72);for(let J of[-.12,3.16]){h(c,K*(F-.8),r,J,1.8,.14,.14),h(d,K*(F-.42),r,J,.25,.3,.37);let $=new I.Mesh(Q,M);$.position.set(K*(F+2.675),r,J),$.rotation.z=J>0?-K*.064:0,J>0&&($.position.y-=.17),t.add($)}}}else if(o.utility==="deep_dish"){let Q=new I.Mesh(new I.CylinderGeometry(.14,.2,1.8,10),S);Q.position.set(0,2.15,2.1),t.add(Q);let K=[new I.Vector2(.01,0),new I.Vector2(.5,.1),new I.Vector2(1.15,.35),new I.Vector2(1.65,.78)],J=new I.LatheGeometry(K,24),$=new I.Mesh(J,m);$.position.set(0,2.85,2.1),$.rotation.x=-.55,t.add($)}else if(o.utility==="radiators")for(let Q of[-1,1]){let K=new I.Mesh(new I.BoxGeometry(3.4,.12,4.6),y);K.position.set(Q*(L+1.4),1.35,2.6),K.rotation.z=Q*.42,t.add(K)}else if(o.utility==="aux_tanks")for(let Q of[-1,1]){let K=new I.Mesh(new I.CapsuleGeometry(.72,4.6,8,16),m);K.rotation.x=Math.PI/2,K.position.set(Q*(L+.55),.65,1.8),t.add(K)}if(l.length){let Q=new I.InstancedMesh(new I.BoxGeometry,new I.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),l.length);l.forEach(({matrix:K,color:J},$)=>{Q.setMatrixAt($,K),Q.setColorAt($,new I.Color(J))}),t.add(Q)}let N=[],ye=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],ee=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[Q,K,J]of ye){let $=new I.Group;$.position.set(Q,K,J);let se=new I.Mesh(new I.CylinderGeometry(.14,.11,ee,10),S);se.position.y=-ee*.5,$.add(se);let we=new I.Mesh(new I.CylinderGeometry(.19,.19,ee*.45,10),f);if(we.position.y=-ee*.25,$.add(we),o.gear==="hydraulic_skids"){let Ie=new I.Mesh(new I.BoxGeometry(.45,.18,2.2),f);Ie.position.y=-ee,$.add(Ie)}else{let Ie=o.gear==="crater_legs"?.72:.48,He=new I.Mesh(new I.CylinderGeometry(Ie*.65,Ie,.22,12),f);He.position.y=-ee,$.add(He)}t.add($);let pe=new I.Vector3(Math.sign(Q),0,Math.sign(J)*.3).normalize();N.push({group:$,side:pe,baseAngle:Math.sign(Q)*.34})}let be=new I.SphereGeometry(.14,8,8),Me=new I.Mesh(be,new I.MeshBasicMaterial({color:16726832,toneMapped:!1}));n?Me.position.set(-F-.14,r,-1.26):Me.position.set(-(L+1.2),.2,-1.2),t.add(Me);let Ne=new I.Mesh(be,new I.MeshBasicMaterial({color:3458905,toneMapped:!1}));Ne.position.copy(Me.position),Ne.position.x*=-1,t.add(Ne);let Ye=[],Pe=new I.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:I.AdditiveBlending,depthWrite:!1,toneMapped:!1}),Qe=new I.ConeGeometry(.24,1.8,8,1,!0);Qe.translate(0,.9,0);let gt=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[L+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(L+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let Q of gt){let K=new I.Mesh(Qe,Pe);K.position.set(...Q.pos),K.rotation.set(...Q.rot),K.visible=!1,t.add(K),Ye.push({mesh:K,axis:Q.axis})}let P=fs(),U=new I.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);U.rotateX(-Math.PI/2),U.scale(1.38,.62,1.78);let de=new I.Mesh(U,P);de.position.set(0,-.15,-1.2),de.renderOrder=801,t.add(de);let te=document.createElement("canvas");te.width=128,te.height=128;let ue=te.getContext("2d"),he=ue.createRadialGradient(64,64,8,64,64,62);he.addColorStop(0,"rgba(0,0,0,0.68)"),he.addColorStop(.55,"rgba(0,0,0,0.32)"),he.addColorStop(1,"rgba(0,0,0,0)"),ue.fillStyle=he,ue.fillRect(0,0,128,128);let je=new I.CanvasTexture(te),ze=new I.Mesh(new I.CircleGeometry(7.5,24),new I.MeshBasicMaterial({map:je,transparent:!0,depthWrite:!1,opacity:0}));ze.rotation.x=-Math.PI/2,ze.position.y=-4.2,t.add(ze),t.traverse(Q=>{let K=Q;K.isMesh&&!K.material.transparent&&(K.castShadow=!0,K.receiveShadow=!0)});let vt=(1.2+ee)*a;return{root:t,plumeMaterials:O,throatMaterials:E,entryPlasmaMaterial:P,gearPivots:N,rcsCones:Ye,engineLight:ae,contactShadow:ze,shipScaleKm:a,gearFootOffsetKm:vt,dispose:()=>{je.dispose(),t.traverse(Q=>{Q.isInstancedMesh&&Q.dispose(),Q.geometry&&Q.geometry.dispose();let K=Q.material;Array.isArray(K)?K.forEach(J=>J.dispose()):K&&K.dispose()})}}}var Va=class{ctx=null;masterGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),n=i.getChannelData(0),r=0,l=0,c=0;for(let M=0;M<s;M++){let y=Math.random()*2-1;r=.997*r+y*.029,l=.985*l+y*.032,c=.95*c+y*.048,n[M]=(r+l+c+y*.06)*1.4}let d=t.createBufferSource();d.buffer=i,d.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let h=t.createGain();h.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let b=t.createGain();b.gain.value=.16,d.connect(u),p.connect(b),b.connect(u),u.connect(h),h.connect(a),d.start(),p.start();let f=t.createBufferSource();f.buffer=i,f.loop=!0;let v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=320,v.Q.value=1.2;let C=t.createGain();C.gain.value=0,f.connect(v),v.connect(C),C.connect(a),f.start();let S=t.createOscillator();S.type="sine",S.frequency.value=112;let T=t.createOscillator();T.type="triangle",T.frequency.value=168.5;let m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=260,m.Q.value=1.8;let x=t.createGain();x.gain.value=0,S.connect(m),T.connect(m),m.connect(x),x.connect(a),S.start(),T.start(),this.engineGain=h,this.engineFilter=u,this.engineOsc=p,this.aeroGain=C,this.aeroFilter=v,this.hyperGain=x,this.hyperOscA=S,this.hyperOscB=T,this.hyperFilter=m,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let d=t*Math.min(1,a/800),u=Math.min(.32,d*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter){let h=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(h>.02?.08+h*.24:0,n,.09),this.hyperOscA.frequency.setTargetAtTime(84+h*124,n,.12),this.hyperOscB.frequency.setTargetAtTime(126+h*188,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+h*980,n,.12)}}playHyperJump(e){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sawtooth";let i=this.ctx.createBiquadFilter();i.type="lowpass",i.Q.value=3.2,e?(a.frequency.setValueAtTime(70,t),a.frequency.exponentialRampToValueAtTime(340,t+.42),i.frequency.setValueAtTime(180,t),i.frequency.exponentialRampToValueAtTime(2400,t+.42),s.gain.setValueAtTime(.01,t),s.gain.linearRampToValueAtTime(.28,t+.16),s.gain.exponentialRampToValueAtTime(.001,t+.52)):(a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(52,t+.36),i.frequency.setValueAtTime(1800,t),i.frequency.exponentialRampToValueAtTime(140,t+.36),s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.4)),a.connect(i),i.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.55)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var G=globalThis.THREE,Ks=.03,Xt="star-prime",Ki=24;function ji(o){return{id:Xt,name:o.name,category:"star",biome:"star",landable:!0,radius:o.radius,mu:o.mu,soiRadius:o.safeOrbitRadius*1.75,surfaceGravity:o.mu/(o.radius*o.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var ke=new G.Vector3,Ea=new G.Vector3,Gt=new G.Vector3,Bt=new G.Vector3,Ze=new G.Vector3,Ue=new G.Vector3,Rt=new G.Vector3,It=new G.Vector3,Ft=new G.Vector3,Mo=new G.Vector3,$t=new G.Vector3,Yi=new G.Vector3(1,0,0),Qi=new G.Vector3(0,1,0),Xi=new G.Vector3(0,0,1),xo=new G.Vector3,js=new G.Vector3,wo=new G.Quaternion,ca=new G.Quaternion,da=new G.Quaternion,Ys=new G.Quaternion,Qs=new G.Quaternion,Ga=new G.Quaternion,Xs=new G.Quaternion,So=new G.Matrix4;function Zs(o,e,t,a=1){let s=Nt(o,e),i=Nt(o,t);return Ys.set(s[0],s[1],s[2],s[3]),Qs.set(i[0],i[1],i[2],i[3]),Ga.copy(Qs).multiply(Ys.invert()),a<1&&(Xs.identity(),Ga.copy(Xs).slerp(Ga,Math.max(0,Math.min(1,a)))),Ga}function Zi(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var _a=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new G.Quaternion;targetQuat=new G.Quaternion;hyperLockedQuat=new G.Quaternion;currentTurnRate=0;angularVel=new G.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new G.Vector3(.025,.012,.035);currentCamUp=new G.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=Zi(),this.shipConfig={...a},this.shipSpecs=zt(this.shipConfig),this.audio=new Va,this.renderer=new G.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.outputColorSpace=G.SRGBColorSpace,this.renderer.toneMapping=G.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=G.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new Sa(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new G.Scene,this.scene.environment=Gs(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new G.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new G.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new G.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new G.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new G.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=_s(this.renderer),this.backdrop=La(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new G.Group,this.scene.add(this.starGroup);let r=new G.BufferGeometry,l=new G.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new G.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let v=0;v<this.dustCount;v++)this.dustPositions[v*3]=(Math.random()-.5)*.14,this.dustPositions[v*3+1]=(Math.random()-.5)*.14,this.dustPositions[v*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let d=c.getContext("2d"),u=d.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),d.fillStyle=u,d.fillRect(0,0,32,32);let h=new G.CanvasTexture(c),p=new G.BufferGeometry;p.setAttribute("position",new G.BufferAttribute(this.dustPositions,3));let b=new G.PointsMaterial({color:13689589,map:h,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:G.AdditiveBlending});this.dustPoints=new G.Points(p,b),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new wa,this.scene.add(this.hyperdriveVisual.group),this.builtShip=bo(this.shipConfig,this.textures),this.scene.add(this.builtShip.root),this.currentStarNode=fa(),this.system=Kt(t===this.currentStarNode.seed?this.currentStarNode:t);let f=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,f),this.spawnAtPlanet(f,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let s of this.planetVisuals.values())this.scene.remove(s.group),s.dispose();this.planetVisuals.clear();for(let s of this.asteroidBeltVisuals)this.scene.remove(s.group),s.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let s=this.starGroup.children[0];this.starGroup.remove(s),s.geometry&&s.geometry.dispose();let i=s.material;i&&!Array.isArray(i)&&i.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new Ca(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new Ta(e.star),this.starGroup.add(this.pulsarVisual.group);else{let s=new G.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=Ma(e.star);let i=new G.Mesh(s,this.starSurfaceMat);this.starGroup.add(i);let n=e.star.radius*9.5,r=new G.PlaneGeometry(n,n);this.starCoronaMat=xa(e.star),this.starCoronaMesh=new G.Mesh(r,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let s of e.planets){let i=new Ia(s,this.textures,s.id!==t);this.planetVisuals.set(s.id,i),this.scene.add(i.group)}for(let s of e.asteroidBelts){let i=new ka(s,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(i),this.scene.add(i.group)}let a=Lt(e.sector);this.neighborStarsVisual=new Aa(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(l=>l.treeTrunkInstanced),a=e.find(l=>l.treeCanopyInstanced&&!l.treeTrunkInstanced),s=t??a??e.find(l=>l.planet.landable),i=s?.ensureNearPatch();if(this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!s)return;let n=[...s.propGroup.children];t&&a&&n.push(a.treeCanopyInstanced,a.treeFarInstanced);let r=this.renderer.getViewport(new G.Vector4);try{for(let l of n)l.visible=!0,l.count=1;s.mesoPatch.visible=i.visible=!0,i.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(r),i.frustumCulled=!0,s.mesoPatch.visible=i.visible=!1;for(let l of n)l.visible=!1,l.count=l.instanceMatrix.count}}regenerateSystem(e){if(this.system=Kt(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=La(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=Kt(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=La(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0),this.flushTelemetryNow()}spawnAtCentralStar(){let e=os(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new G.Vector3(...e.forward).normalize(),a=new G.Vector3(...e.up).normalize(),s=new G.Vector3().crossVectors(t,a).normalize(),i=new G.Vector3().crossVectors(s,t).normalize(),n=new G.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ze.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.029).addScaledVector(Ze,.0095),this.currentCamUp.copy(Ze),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let s=this.system.planets.find(p=>p.id===e)||this.system.planets[0],i=dt(s,this.system.planets,this.simTimeS),n,r,l,c=null;if(s.category==="comet"){let p=ce(re(i.position,-1)),b=re(p,-1),f=ce(st([0,1,0],p)),v=ce([f[0]*.88+p[0]*.34,.26,f[2]*.88+p[2]*.34]),C=s.radius*5.4;n=Re(i.position,re(v,C));let S=Re(i.position,re(b,s.radius*1.4)),T=ce(We(S,n));r=new G.Vector3(...T).normalize(),l=new G.Vector3(0,1,0)}else if(a&&s.category==="planet"){let p=as(s,this.system.planets,this.simTimeS);n=p.position,r=new G.Vector3(...p.forward).normalize(),l=new G.Vector3(...p.up).normalize(),c=p.velocity}else{let p=s.category==="asteroid"?Math.max(t,1.55):s.category==="dwarf_planet"?Math.max(t,.62):t,b=ts(s,this.system.planets,this.simTimeS,p);n=b.position,r=s.category==="asteroid"?new G.Vector3(...ce(We(i.position,b.position))).normalize():new G.Vector3(...b.forward).normalize(),l=new G.Vector3(...b.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...i.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=s.id;let d=new G.Vector3().crossVectors(r,l).normalize(),u=new G.Vector3().crossVectors(d,r).normalize(),h=new G.Matrix4().makeBasis(d,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(h),this.targetQuat.copy(this.shipQuat),Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ze.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.029).addScaledVector(Ze,.0115),this.currentCamUp.copy(Ze),this.lastTrajectoryMs=0,this.flushTelemetryNow()}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=zt(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.root),this.builtShip.dispose(),this.builtShip=bo(this.shipConfig,this.textures),this.scene.add(this.builtShip.root)}setGameState(e){this.gameState=e,e!=="playing"&&(this.keys.clear(),this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ze.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Rt).multiplyScalar(a).addScaledVector(Ze,s).addScaledVector(Ue,-i),this.currentCamUp.copy(Ze)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=Vt(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=Vt(this.shipPos,this.system,this.simTimeS),a=We(this.shipPos,t.bodyPos),s=Te(a),i=St(t.body,this.simTimeS,ce(a)),{surfaceRadiusKm:n}=kt(t.body,i),r=s-n;if(!Jo(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Te(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=Tt(e,this.simTimeS,this.landedLocalDir),s=(e.terrain?.maxElevation??0)+6;this.shipPos=Re(t.position,re(a,e.radius+s)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Vt(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(C=>C.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=dt(a,this.system.planets,this.simTimeS),i=ce(re(s.position,-1)),n=ce(st([0,1,0],i)),r=ce([i[0]*.78+n[0]*.52,.24,i[2]*.78+n[2]*.52]),l=-999;for(let C=0;C<42;C++){let S=(C-18)*.085,T=.06+C%7*.065,m=ce([i[0]*Math.cos(S)+n[0]*Math.sin(S),T,i[2]*Math.cos(S)+n[2]*Math.sin(S)]),x=St(a,this.simTimeS,m),M=_t(x,a.terrain,6),{slopeDeg:y}=kt(a,x),k=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,w=0;M.normalized>k?w+=20:w-=50,M.normalized>k&&M.normalized<.44&&(w+=16),y<14&&(w+=10),w+=Mt(m,i)*12,w>l&&(l=w,r=m)}let c=St(a,this.simTimeS,r),{surfaceRadiusKm:d}=kt(a,c),u=.24;this.shipPos=Re(s.position,re(r,d+u));let h=ce(st([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let p=new G.Vector3(...r).normalize(),b=new G.Vector3(...h).normalize(),f=new G.Vector3().crossVectors(b,p).normalize(),v=new G.Vector3().crossVectors(f,b).normalize();this.shipQuat.setFromRotationMatrix(new G.Matrix4().makeBasis(f,v,b.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ze.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.028).addScaledVector(Ze,.0068),this.currentCamUp.copy(Ze),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.toggleEva();else if(this.eva)a==="Space"&&Os(this.eva,this.eva.frame.body.surfaceGravity);else if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingEva?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingEva&&document.pointerLockElement===this.renderer.domElement&&go(this.eva,e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingEva&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.controllingEva)document.pointerLockElement!==this.renderer.domElement&&go(this.eva,t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;ca.setFromAxisAngle(Qi,-t*s),da.setFromAxisAngle(Yi,-a*s),this.targetQuat.multiply(ca).multiply(da).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.controllingEva?this.eva.distance=G.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016,Math.min(.11,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new G.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),n=t.clone().normalize();Math.abs(i.dot(n))>.96&&n.set(1,0,0);let r=new G.Vector3().crossVectors(i,n).normalize(),l=new G.Vector3().crossVectors(r,i).normalize();So.makeBasis(r,l,i.clone().negate()),da.setFromRotationMatrix(So),this.targetQuat.copy(da),this.shipQuat.slerp(da,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,n=Vt(this.shipPos,this.system,i);this.simTimeS+=s;let r=Vt(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:dt(r.body,this.system.planets,this.simTimeS),d=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:dt(r.body,this.system.planets,i).position,u=We(c.position,d),h=We(this.shipPos,d),p=Te(h),b=ce(h),f=St(r.body,i,b),{normal:v,surfaceRadiusKm:C}=kt(r.body,f),S=Tt(r.body,i,v),T=p-C,m=ga(r.body,p-r.body.radius),x=this.mousePitchInput,M=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let y=0,k=0,w=0;a&&(this.eva||(this.keys.has("KeyQ")&&(y+=1),this.keys.has("KeyE")&&(y-=1),y=Math.max(-1,Math.min(1,y+this.rollInput))),k=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),w=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),(k!==0||w!==0||y!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),y!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let g=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(k!==0||w!==0)&&g>0){let P=this.findBody(this.landedBodyId)||r.body,U=Tt(P,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Re(this.shipPos,re(U,.003))}if(!this.isLanded)if(this.autopilotMode==="descent"){let P=new G.Vector3(...b).lerp(ke.set(...S),1-G.MathUtils.smoothstep(T,.012,.35)).normalize(),U=new G.Vector3().crossVectors(new G.Vector3(0,1,0),P);U.lengthSq()<.01&&U.set(1,0,0),this.alignShipToward(U.normalize(),P,t,4.5)}else if(this.sasMode==="surface_level"){let P=new G.Vector3(...S).normalize();Ue.set(0,0,-1).applyQuaternion(this.targetQuat);let U=Ue.clone().addScaledVector(P,-Ue.dot(P));U.lengthSq()<.01&&U.set(1,0,0),this.alignShipToward(U.normalize(),P,t,4.2)}else{y!==0&&(ca.setFromAxisAngle(Xi,y*1.75*t),this.targetQuat.multiply(ca).normalize());let P=this.shipQuat.angleTo(this.targetQuat);if(P>1e-5){let U=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),de=Math.min(U,P*6.5);this.currentTurnRate=G.MathUtils.damp(this.currentTurnRate,de,11,t);let te=Math.min(P,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,te)}else this.currentTurnRate=G.MathUtils.damp(this.currentTurnRate,0,12,t)}}let D=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let P of this.builtShip.rcsCones)P.mesh.visible=!this.isLanded&&(P.axis==="pitch+"&&x>.1||P.axis==="pitch-"&&x<-.1||P.axis==="yaw+"&&M>.1||P.axis==="yaw-"&&M<-.1||P.axis==="roll+"&&y>.1||P.axis==="roll-"&&y<-.1||D>.08&&(P.axis==="yaw+"||P.axis==="yaw-"));let A=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let P=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),P<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let U=Number.POSITIVE_INFINITY;for(let ze of this.system.planets){let vt=dt(ze,this.system.planets,this.simTimeS),Q=Te(We(vt.position,this.shipPos));U=Math.min(U,Math.max(0,Q-ze.radius))}Ue.set(0,0,-1).applyQuaternion(this.shipQuat);let de=[Ue.x,Ue.y,Ue.z],te=es(this.hyperSpeedFactor,U),ue=te*s,he=!1,je=1;for(let ze of this.system.planets){let vt=dt(ze,this.system.planets,this.simTimeS),Q=We(vt.position,this.shipPos),K=Te(Q),J=ze.radius+(ze.terrain?.maxElevation??0)+4,$=Mt(Q,de);if($>0&&K<J)he=!0;else if(ue>.001&&$>0&&$<ue+J){let se=Math.max(0,K*K-$*$);if(se<J*J){let pe=Math.max(0,$-Math.sqrt(J*J-se))/ue;pe<je&&(je=pe,he=pe<=.02)}}}this.relVel=[de[0]*te,de[1]*te,de[2]*te],this.shipVel=Re(c.velocity,this.relVel),this.shipPos=Re(this.shipPos,re(this.relVel,s*je)),this.gForce=G.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=G.MathUtils.damp(this.hullTempC,22,2,t),(he||je<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let P=Math.max(this.hyperStopSpeedKmS/.2,15)*s,U=Te(this.relVel);U<=P?this.relVel=[0,0,0]:this.relVel=re(this.relVel,(U-P)/U),this.shipPos=Re(this.shipPos,Re(u,re(this.relVel,s))),this.shipVel=Re(c.velocity,this.relVel),this.gForce=G.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=G.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Te(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let P=this.findBody(this.landedBodyId)||r.body,U=this.stateOfBody(P,this.simTimeS),{surfaceRadiusKm:de}=kt(P,this.landedLocalDir),te=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,ue=Tt(P,this.simTimeS,this.landedLocalDir);this.shipPos=Re(U.position,re(ue,de+te));let he=Zs(P,i,this.simTimeS,1);this.shipQuat.premultiply(he).normalize(),this.targetQuat.premultiply(he).normalize(),this.currentCamPos.applyQuaternion(he),this.currentCamUp.applyQuaternion(he).normalize(),this.relVel=[0,0,0],this.shipVel=[...U.velocity],this.gForce=0,this.hullTempC=G.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let P=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let $=Math.max(1,r.body.atmosphere.height);P=Math.max(0,Math.min(1,1-(T-$*.45)/($*.55)))}else{let $=Math.max(12,r.body.radius*.12);P=Math.max(0,Math.min(1,1-(T-$*.35)/($*.65)))}let U=[0,0,0],de=Math.max(g,Te(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){A=!0,l||(P=1);let $=l?p-this.system.star.radius:T;$<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let se=$>8?$*.08:$>1.2?.14:$>.25?.032:$>.04?.01:.004;U=re(b,-se),de=Math.max(se*2.5,.08)}else a&&this.autopilotMode==="brake"?(U=[0,0,0],de=Math.max(g,Te(this.relVel)*2.5,.25)/.32,Te(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(k!==0||w!==0)&&g>0&&(A=!0,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),ke.copy(Ue).multiplyScalar(k).addScaledVector(Rt,w),ke.lengthSq()>1e-6&&ke.normalize(),U=[ke.x*g,ke.y*g,ke.z*g],de=Math.max(g,.04)/1.5);let te=Te(this.relVel),ue=this.timeWarp>10?8:this.timeWarp>1?4:1,he=s/ue,je=re(u,1/ue);for(let $=0;$<ue;$++){let se=i+he*$,we=i+he*($+1),pe=Re(d,re(u,$/ue)),Ie=Re(d,re(u,($+1)/ue));if(P>1e-4){let bt=Zs(r.body,se,we,P);ke.set(this.shipPos[0]-pe[0],this.shipPos[1]-pe[1],this.shipPos[2]-pe[2]).applyQuaternion(bt),this.shipPos=[pe[0]+ke.x,pe[1]+ke.y,pe[2]+ke.z],ke.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(bt),this.relVel=[ke.x,ke.y,ke.z],ke.set(U[0],U[1],U[2]).applyQuaternion(bt),U=[ke.x,ke.y,ke.z],this.shipQuat.premultiply(bt).normalize(),this.targetQuat.premultiply(bt).normalize(),this.currentCamPos.applyQuaternion(bt),this.currentCamUp.applyQuaternion(bt).normalize()}let He=We(U,this.relVel),yt=Te(He),Le=de*he;if(yt<=Le?this.relVel=U:this.relVel=Re(this.relVel,re(He,Le/yt)),this.shipPos=Re(this.shipPos,Re(je,re(this.relVel,he))),this.shipVel=Re(c.velocity,this.relVel),!l&&r.body.landable){let bt=We(this.shipPos,Ie),De=Te(bt),Ct=ce(bt),ct=St(r.body,we,Ct),{normal:ha,surfaceRadiusKm:Zt}=kt(r.body,ct),ua=Tt(r.body,we,ha),Jt=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018;if(De<=Zt+Jt){let Ut=Mt(this.relVel,Ct),pa=A&&Mt(U,Ct)>.01;if(this.shipPos=Re(Ie,re(Ct,Zt+Jt)),!pa&&(this.autopilotMode==="descent"||Ut<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=ct,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let qt=new G.Vector3(...ua).normalize();Ue.set(0,0,-1).applyQuaternion(this.shipQuat);let Wt=Ue.clone().addScaledVector(qt,-Ue.dot(qt));Wt.lengthSq()<.01&&Wt.set(1,0,0),this.alignShipToward(Wt.normalize(),qt,1,20),this.audio.playTouchdown();break}else Ut<0&&(this.relVel=We(this.relVel,re(Ct,Ut)),this.shipVel=Re(c.velocity,this.relVel))}}}let ze=Te(this.relVel),vt=Math.abs(ze-te)/Math.max(1e-4,s)*1e3/9.81;this.gForce=G.MathUtils.damp(this.gForce,vt,6,t);let Q=ze*1e3,J=22+m*Math.pow(Math.max(0,Q-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=G.MathUtils.damp(this.hullTempC,Math.min(950,J),2.8,t)}if(this.eva&&this.updateEva(a?t:0,k,w),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let P=this.system.star.radius,U=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,de=Te(this.shipPos);if(de>0&&de<=P+U){let te=ce(this.shipPos),ue=Mt(this.relVel,te);this.shipPos=re(te,P+U),(ue<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=Xt,this.landedLocalDir=St(this.starBody,this.simTimeS,te),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===Xt&&(this.hullTempC=G.MathUtils.damp(this.hullTempC,950,2.8,t));let B=this.isLanded&&this.landedBodyId?(()=>{let P=this.findBody(this.landedBodyId)||r.body,U=this.stateOfBody(P,this.simTimeS);return{body:P,bodyPos:U.position,bodyVel:U.velocity,distanceKm:Te(We(this.shipPos,U.position))}})():Vt(this.shipPos,this.system,this.simTimeS),R=We(this.shipPos,B.bodyPos),F=this.orbitingStarMode||B.distanceKm>B.body.soiRadius?[...this.relVel]:We(this.shipVel,B.bodyVel),O=Te(R),E=this.isLanded&&this.landedBodyId?Tt(B.body,this.simTimeS,this.landedLocalDir):ce(R),q=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:St(B.body,this.simTimeS,E),{slopeDeg:Y,surfaceRadiusKm:Z}=kt(B.body,q),_=Math.max(0,O-Z),ae=ga(B.body,O-B.body.radius),N=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=G.MathUtils.damp(this.gearDeployAnim,N,5.5,t);for(let P of this.builtShip.gearPivots){let U=1-this.gearDeployAnim;P.group.rotation.z=P.baseAngle*this.gearDeployAnim+Math.sign(P.baseAngle)*U*1.45,P.group.scale.y=.05+.95*this.gearDeployAnim,P.group.visible=this.gearDeployAnim>.04}let ye=g>1e-4?Math.min(1,Te(this.relVel)/g):0,ee=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,ye*.72+(A?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=G.MathUtils.damp(this.moveVisualFactor,ee,8,t);let be=this.moveVisualFactor;for(let P of this.builtShip.plumeMaterials)P.uniforms.uTime.value=this.elapsedRealS,P.uniforms.uThrottle.value=be,P.uniforms.uPressure.value=this.hyperSpeedFactor>.1?0:ae;for(let P of this.builtShip.throatMaterials)P.emissiveIntensity=be>.01?.35+be*1.45:0;let Me=this.hyperdriveVisual.getJumpBurst(),Ne=Math.max(this.hyperSpeedFactor,Me*.85);this.builtShip.engineLight.intensity=be*(.42+Ne*1.45)+Me*.85,Ne>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900);let Ye=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Ye,this.elapsedRealS,this.overlayView==="none");let Pe=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Pe;let Qe=Math.max(0,_*1e3);if(Qe<110&&B.body.landable){let P=Math.max(0,1-Qe/110)*.68;this.builtShip.contactShadow.material.opacity=P,this.builtShip.contactShadow.position.y=-Math.max(3.6,Qe+1.2),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.updateCamera(t,E,_),this.updateWorldVisuals(B,R,F,_,ae,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:be,ae,Te(F)*1e3,a,this.hyperSpeedFactor);let gt=performance.now();gt-this.lastTelemetryMs>100&&(this.lastTelemetryMs=gt,this.emitTelemetry(B,R,F,O,_,ae,Y)),this.emitNavMarkers(B,F)}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=ji(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===Xt||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,s=new G.Vector3(...Tt(e,t,this.landedLocalDir)).normalize(),i=new G.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=i.sub(s.clone().multiplyScalar(i.dot(s))).normalize(),r=new G.Vector3(...We(this.shipPos,a)).addScaledVector(n,.0085).normalize(),l=new G.Vector3().crossVectors(s,n).normalize();this.eva=Hs(St(e,t,r.toArray()),St(e,t,l.toArray())),this.evaModel||(this.evaModel=Ws(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>Ks||(this.clearEva(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let s=this.planetVisuals.get(e.id).surfaceRadiusAt(ke.fromArray(t),a);if(s!==null)return s;if(!a)return sa(e,t,7);let i=kt(e,t);return a.fromArray(i.normal),i.surfaceRadiusKm}updateEva(e,t,a){let s=this.eva,i=this.simTimeS,n=this.findBody(this.landedBodyId);$s(s,e,t,a,s.frame?.radiusKm??n.radius,n.surfaceGravity);let r=Gt,l=this.evaGroundRadius(n,s.localDir,r),c=new G.Vector3(...Tt(n,i,s.localDir)).normalize(),d=new G.Vector3(...Tt(n,i,s.forward)).normalize(),u=new G.Vector3().crossVectors(d,c).normalize(),h=new G.Vector3(...We(this.stateOfBody(n,i).position,this.shipPos)),p=this.evaModel;p.group.position.copy(h).addScaledVector(c,l);let b=ke.copy(p.group.position).addScaledVector(c,s.height*.001).length();s.frame={body:n,center:h,radiusKm:l,up:c,fwd:d,right:u,distanceKm:b},p.group.quaternion.setFromRotationMatrix(So.makeBasis(u,c,ke.copy(d).negate())),p.group.rotateY(-s.facingYaw),r.fromArray(Tt(n,i,r.toArray())),r.applyQuaternion(ca.copy(p.group.quaternion).invert()),p.animate(s,r)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:s}=this.eva,i=Ft.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),n=this.camera.position.copy(i).addScaledVector(e.fwd,-Math.cos(s)*a*.001).addScaledVector(e.up,Math.sin(s)*a*.001),r=Ea.copy(n).sub(e.center),l=r.length(),c=St(e.body,this.simTimeS,r.normalize().toArray()),d=this.evaGroundRadius(e.body,c)+32e-5;l<d&&n.addScaledVector(r,d-l),this.camera.up.copy(e.up),this.camera.lookAt(i),this.currentCamPos.copy(n),this.currentCamUp.copy(e.up)}findBody(e){return e===Xt?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===Xt?{position:[0,0,0],velocity:[0,0,0]}:dt(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ze.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(Ze).addScaledVector(Rt,-.85).addScaledVector(Ue,-.48),this.hangarFillLight.intensity=.74*G.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055,n=.0155+Math.cos(this.titleOrbitAngle*.7)*.002;It.copy(Ue).multiplyScalar(-.024).addScaledVector(Ze,n).addScaledVector(Rt,.014+i),this.camera.position.copy(It),this.camera.up.copy(Ze),Ft.copy(Rt).multiplyScalar(-.0045).addScaledVector(Ze,-.0045).addScaledVector(Ue,.006),this.camera.lookAt(Ft),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i+.003,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;It.copy(Rt).multiplyScalar(n).addScaledVector(Ze,r).addScaledVector(Ue,-l),this.currentCamPos.lerp(It,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ze,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),ke.crossVectors(It,this.currentCamUp).normalize(),Ft.copy(ke).multiplyScalar(-.0052),this.camera.lookAt(Ft),this.hangarFillLight.intensity=1.25;return}if(this.cameraMode==="cockpit")this.camera.position.copy(Ze).multiplyScalar(.0017).addScaledVector(Ue,.0046),this.camera.up.copy(Ze),Ft.copy(this.camera.position).addScaledVector(Ue,1),this.camera.lookAt(Ft);else if(this.cameraMode==="orbit"){let i=Math.max(.022,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;It.copy(Rt).multiplyScalar(n).addScaledVector(Ze,r).addScaledVector(Ue,-l),this.currentCamPos.lerp(It,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ze,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;wo.copy(this.shipQuat).slerp(this.targetQuat,i),xo.set(0,0,-1).applyQuaternion(wo),js.set(0,1,0).applyQuaternion(wo),ke.copy(js),(this.isLanded||a<4)&&(Ea.set(...t).normalize(),ke.lerp(Ea,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=ya(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005,d=.0115-l*.0046-this.hyperSpeedFactor*.0024;It.copy(xo).multiplyScalar(-c).addScaledVector(ke,d);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(It,u),this.currentCamUp.lerp(ke,u).normalize(),this.camera.position.copy(this.currentCamPos);let h=s+this.hyperSpeedFactor*9e-5+n*2e-4;h>0&&(this.camera.position.x+=(Math.random()-.5)*h,this.camera.position.y+=(Math.random()-.5)*h),this.camera.up.copy(this.currentCamUp);let p=-.003+l*.0042+this.hyperSpeedFactor*.0024;Ft.copy(xo).multiplyScalar(.018).addScaledVector(ke,p),this.camera.lookAt(Ft);let b=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-b)>.05&&(this.camera.fov=G.MathUtils.damp(this.camera.fov,b,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),Mo.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(ke.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(ke.set(0,0,0),this.camera.quaternion,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.quaternion.copy(this.camera.quaternion)),ke.set(r,l,c);for(let E of this.asteroidBeltVisuals)E.update(ke,this.simTimeS);let d=Ea.set(t[0],t[1],t[2]).normalize(),u=d.dot(Mo),h=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=h>0?Math.max(0,Math.min(1,1-s/(h*1.05))):0,b=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(Mo).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let f=2.65+this.system.star.luminosity*.35,v=Math.max(0,Math.min(1,(u+.06)/.22)),C=f*(1-p*(1-v*.92));if(this.sunLight.intensity=this.overlayView==="hangar"?2.4:C,this.sunLight.color.set(this.system.star.colorHex),p>.02){let E=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=G.MathUtils.lerp(this.sunLight.color.r,1,E*.65),this.sunLight.color.g=G.MathUtils.lerp(this.sunLight.color.g,.58,E*.65),this.sunLight.color.b=G.MathUtils.lerp(this.sunLight.color.b,.26,E*.72)}let S=ba(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(d).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let E=S.midSkyColor,q=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+E[0]*.95),Math.min(1,.2+E[1]*.95),Math.min(1,.24+E[2]*.95)),this.hemiLight.groundColor.setRGB(q[0]*.42+.04,q[1]*.42+.04,q[2]*.42+.03);let Y=Math.max(.45,Math.min(1.25,.48+S.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*b*Y)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*b*Math.min(.36,.14+S.opticalDepth*.14),ke.copy(d).negate();let T=Math.max(0,1-s/(e.body.radius*1.4)),m=Math.max(0,u);this.bounceLight.position.copy(ke),this.bounceLight.intensity=this.overlayView==="hangar"?.35:T*m*G.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,S.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,S.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,S.horizonColor[2]*.95):.5);let x=rs(u,Te(t)-e.body.radius,e.body.radius,h,S.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(x),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=x*.94);let M=this.camera.position,y=r-M.x,k=l-M.y,w=c-M.z,g=[{kind:"star",pv:null,distSq:y*y+k*k+w*w,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],D=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),A=D?.lowRes?D:null;for(let E of this.system.planets){let q=this.planetVisuals.get(E.id);if(!q)continue;let Y=dt(E,this.system.planets,this.simTimeS);Gt.set(Y.position[0]-this.shipPos[0],Y.position[1]-this.shipPos[1],Y.position[2]-this.shipPos[2]);let Z=!this.orbitingStarMode&&E.id===e.body.id;!A&&q.lowRes&&Gt.length()<E.radius*Ki&&(A=q),q===A&&q.advanceDetailUpgrade();let _=Z?s:Gt.length()-E.radius,ae=Bt.fromArray(Y.position).negate().normalize();q.update(Gt,ae,this.system.star.colorHex,d,_,Z,this.simTimeS,M);let N=Gt.x-M.x,ye=Gt.y-M.y,ee=Gt.z-M.z,be=N*N+ye*ye+ee*ee,Me=E.atmosphere.enabled?E.radius+E.atmosphere.height:0,Ne=E.atmosphere.enabled&&be<Me*Me;g.push({kind:"planet",pv:q,distSq:be,insideAtmo:Ne,baseOrder:10,localSkyOrder:500})}ns(g);for(let E of g)E.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(E.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(E.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=E.baseOrder+1):E.pv&&E.pv.setRenderOrder(E.baseOrder,E.insideAtmo,E.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let B=Te(a),R=Math.min(.18,B*.08)*Math.min(12,Math.max(1,this.timeWarp)),L=B>.002?ce(a):[0,0,-1],F=.07;for(let E=0;E<this.dustCount;E++){let q=this.dustPositions[E*3]-L[0]*R*n,Y=this.dustPositions[E*3+1]-L[1]*R*n,Z=this.dustPositions[E*3+2]-L[2]*R*n;q>F&&(q-=F*2),q<-F&&(q+=F*2),Y>F&&(Y-=F*2),Y<-F&&(Y+=F*2),Z>F&&(Z-=F*2),Z<-F&&(Z+=F*2),this.dustPositions[E*3]=q,this.dustPositions[E*3+1]=Y,this.dustPositions[E*3+2]=Z}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let O=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||O<.02?0:O*Math.min(.32,Math.max(0,B-.06)*.09)}projectDirection(e){return $t.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:$t.z>=-1&&$t.z<=1&&Math.abs($t.x)<=.96&&Math.abs($t.y)<=.94,x:($t.x+1)*.5,y:(1-$t.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Te(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Bt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Bt),Bt.negate(),i=this.projectDirection(Bt)),this.targetBodyId==="star-prime")Bt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=dt(r,this.system.planets,this.simTimeS);Bt.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=Bt.lengthSq()>1?this.projectDirection(Bt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Vt(this.shipPos,this.system,this.simTimeS),t=We(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:We(this.shipVel,e.bodyVel),i=Te(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:St(e.body,this.simTimeS,ce(t)),{slopeDeg:r,surfaceRadiusKm:l}=kt(e.body,n),c=i-l,d=ga(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,c,d,r)}emitTelemetry(e,t,a,s,i,n,r){let l=Te(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,d=c?this.shipPos:t,u=c?this.shipVel:a,h=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,b=c?l:s,f=Xo(d,u,h,p),v=ce(d),C=Mt(u,v),S=Te(We(u,re(v,C))),T=e.body.id,m=e.body.name,x=s;if(this.targetBodyId==="star-prime")T="star-prime",m=this.system.star.name,x=l;else{let k=this.system.planets.find(g=>g.id===this.targetBodyId)||e.body,w=dt(k,this.system.planets,this.simTimeS);T=k.id,m=k.name,x=Te(We(w.position,this.shipPos))}let M=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":Zo(this.isLanded,i,e.body,f,s,this.hyperSpeedActive||this.hyperStopping),y=c?"star":e.body.category;this.callbacks.onTelemetry({eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=Ks,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,b-p),terrainAltitudeM:c?Math.max(0,(b-p)*1e3):Math.max(0,i*1e3),speedMs:Te(u)*1e3,verticalSpeedMs:C*1e3,horizontalSpeedMs:S*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:M,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:y,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:T,targetBodyName:m,targetDistanceKm:x,orbital:f,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r})}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t),this.renderer.render(this.scene,this.camera),this.bloom?.render(),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.clearEva(),this.evaModel?.dispose(),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Ji={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function me(o,e=16,t=""){let a=Ji[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Be(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function er(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function tr(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function Js(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var ar={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},or=[["surface_level","Level"]],sr=[1,10,100,1e3];function ei(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
        ${me("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${me("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${me("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${me("pause",16)}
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
        ${me("chevronUp",14)}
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
          ${me("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${or.map(([P,U])=>`
            <button type="button" tabindex="-1" data-sas="${P}" class="sas-btn" title="Align ship level with horizon">${U}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${me("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${me("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>

          <button type="button" tabindex="-1" data-action="gear" class="dock-action-btn btn-gear" data-role="gear-btn">
            Gear Up
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${me("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${sr.map(P=>`
              <button type="button" tabindex="-1" data-warp="${P}" class="warp-btn tabular-nums">${P}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),d=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),h=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),b=a.querySelector('[data-role="dom-meta"]'),f=a.querySelector('[data-role="phase-label"]'),v=a.querySelector('[data-role="vel-wrap"]'),C=a.querySelector('[data-role="vel-val"]'),S=a.querySelector('[data-role="vel-unit"]'),T=a.querySelector('[data-role="alt-val"]'),m=a.querySelector('[data-role="alt-unit"]'),x=a.querySelector('[data-role="apoapsis"]'),M=a.querySelector('[data-role="periapsis"]'),y=a.querySelector('[data-role="vspeed"]'),k=a.querySelector('[data-role="atm-bar"]'),w=a.querySelector('[data-role="hull-temp"]'),g=a.querySelector('[data-role="mute-btn"]'),D=a.querySelector('[data-role="surface-controls"]'),A=a.querySelector('[data-role="dock-toggle"]'),B=a.querySelector('[data-role="flight-dock"]'),R=a.querySelector("#hud-throttle"),L=a.querySelector('[data-role="thr-pct"]'),F=a.querySelector('[data-role="thr-toggle"]'),O=a.querySelector('[data-role="hyper-btn"]'),E=a.querySelector('[data-role="hyper-label"]'),q=a.querySelector('[data-role="circ-btn"]'),Y=a.querySelector('[data-role="brake-btn"]'),Z=a.querySelector('[data-role="land-btn"]'),_=a.querySelector('[data-role="land-label"]'),ae=a.querySelector('[data-role="antigrav-btn"]'),N=a.querySelector('[data-role="gear-btn"]'),ye=a.querySelector('[data-role="cam-label"]'),ee=[...a.querySelectorAll("[data-sas]")],be=[...a.querySelectorAll("[data-warp]")],Me=null;R.addEventListener("input",()=>{o.onThrottleChange(Number(R.value)/100)}),a.addEventListener("pointerdown",P=>{let U=P.target.closest("button[data-roll]");!U||Me!==null||(P.preventDefault(),Me=P.pointerId,U.setPointerCapture(P.pointerId),o.onRollChange(Number(U.dataset.roll)))});let Ne=P=>{P.pointerId===Me&&(Me=null,o.onRollChange(0))};a.addEventListener("pointerup",Ne),a.addEventListener("pointercancel",Ne),a.addEventListener("click",P=>{let U=P.target.closest("button[data-sas]");if(U){U.blur();let he=U.dataset.sas,je=t?.sasMode;o.onSASChange(je===he?"off":he);return}let de=P.target.closest("button[data-warp]");if(de){de.blur(),o.onTimeWarpChange(Number(de.dataset.warp));return}let te=P.target.closest("button[data-action]");if(!te)return;te.blur();let ue=te.dataset.action;if(ue==="map")o.onOpenMap();else if(ue==="hangar")o.onOpenHangar();else if(ue==="mute")o.onToggleMute();else if(ue==="pause")o.onPause();else if(ue==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),B.classList.toggle("hidden",e),A.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),A.innerHTML=e?`${me("chevronUp",14)}<span>Show Controls</span>`:`${me("chevronDown",14)}<span>Hide Controls</span>`;else if(ue==="thr-toggle"){let he=t?.throttle??0;o.onThrottleChange(he>.05?0:1)}else if(ue==="hyper")o.onToggleHyperSpeed();else if(ue==="circularize")o.onAutopilot("circularize");else if(ue==="brake")o.onBrake();else if(ue==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?o.onLowApproach():o.onAutopilot("descent");else if(ue==="antigrav")o.onToggleAntiGravity();else if(ue==="gear")o.onToggleGear();else if(ue==="camera"){let he=["chase","cockpit","orbit"],je=t?.cameraMode||"chase",ze=he[(he.indexOf(je)+1)%he.length];o.onCameraChange(ze)}});function Ye(P,U,de){let te=(ue,he)=>{he.visible?(ue.style.opacity="1",ue.style.transform=`translate3d(${(he.x*U).toFixed(1)}px, ${(he.y*de).toFixed(1)}px, 0)`):ue.style.opacity="0"};te(c,P.prograde),te(d,P.retrograde),te(u,P.target)}function Pe(P){g.setAttribute("aria-label",P?"Unmute Audio":"Mute Audio"),g.innerHTML=P?me("volumeX",16,"color:#94a3b8;"):me("volume2",16)}function Qe(P){t=P,a.dataset.flightPhase=P.flightPhase,a.classList.toggle("on-foot",!!P.eva);let U=P.flightPhase==="landed"&&P.dominantBodyCategory!=="star";if(D.classList.toggle("hidden",!U&&!P.eva),P.eva){let $=P.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",se=P.eva.canBoard?"F Board":"Return to ship";D.textContent=`WASD Move \xB7 Space Jump \xB7 ${$} \xB7 Wheel Zoom \xB7 ${se} (${Math.round(P.eva.distanceM)} m)`}else U&&(D.textContent="F Exit ship");let de=Math.max(0,Math.min(1,P.hyperSpeedFactor));s.style.opacity=de>.02?String(de*.72):"0",i.setAttribute("stroke",P.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",P.hyperSpeedActive?"0.85":"0.6"),n.setAttribute("stroke",P.hyperSpeedActive?"#67e8f9":"#e2e8f0"),r.setAttribute("fill",P.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",P.hyperSpeedActive?"#38bdf8":"#f59e0b"),h.textContent=P.targetBodyName,p.textContent=P.dominantBodyName;let te=P.dominantBodyCategory==="star"?P.starClass==="BH"?"BLACK HOLE":P.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${P.starClass} STAR`:P.dominantBodyCategory.replace("_"," ").toUpperCase();b.textContent=`${P.systemName} \xB7 ${te}`,f.textContent=P.eva?"ON FOOT":ar[P.flightPhase]||P.flightPhase.toUpperCase(),f.className="telemetry-phase "+(P.flightPhase==="hyperdrive"?"phase-hyperdrive":P.flightPhase==="landed"?"phase-landed":P.flightPhase==="descent"||P.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let ue=P.eva?{value:P.eva.speed.toFixed(1),unit:"m/s"}:tr(P.speedMs);C.textContent=ue.value,S.textContent=ue.unit,v.classList.toggle("is-hyper",P.hyperSpeedActive);let he=P.eva?{value:P.eva.height.toFixed(1),unit:"m AGL"}:er(P.altitudeKm,P.terrainAltitudeM);T.textContent=he.value,m.textContent=he.unit,x.textContent=Js(P.orbital.apoapsisKm),M.textContent=Js(P.orbital.periapsisKm);let je=Math.round(P.verticalSpeedMs);y.textContent=`${je>=0?`+${je}`:je} m/s`,y.style.color=je<-25&&P.terrainAltitudeM<1e3?"#fbbf24":"",k.textContent=`ATM ${P.atmPressureAtm.toFixed(2)} bar`;let ze=Math.round(P.hullTempC),vt=ze>340;w.className=vt?"telemetry-heat-warn":"",w.innerHTML=vt?`${me("flame",12)}HULL ${ze}\xB0C`:`HULL ${ze}\xB0C`;let Q=Math.round(P.throttle*100);L.textContent=`${Q}%`,document.activeElement!==R&&(R.value=String(Q)),F.textContent=P.throttle>.05?"Cut":"Full",ee.forEach($=>{$.classList.toggle("is-active",P.sasMode===$.dataset.sas)});let K=P.hyperSpeedActive||P.flightPhase!=="landed"&&P.terrainAltitudeM>=8e3;O.disabled=!K,O.title=K?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",O.classList.toggle("is-active",P.hyperSpeedActive),O.classList.toggle("is-ready",!P.hyperSpeedActive&&K),E.textContent=P.hyperSpeedActive?"Hyper Active":"Hyper Speed",q&&q.classList.toggle("is-active",P.autopilotMode==="circularize"),Y.classList.toggle("is-active",P.autopilotMode==="brake"),Y.disabled=P.flightPhase==="landed"||P.speedMs<.5;let J=P.dominantBodyLandable&&P.flightPhase!=="landed";Z.classList.toggle("hidden",!J),Z.classList.toggle("is-active",P.autopilotMode==="descent"),_.textContent=P.autopilotMode==="descent"?"Landing Active":P.altitudeKm>28?"Descend & Land":"Auto-Land",ae&&(ae.setAttribute("aria-checked",String(P.antiGravityEnabled)),ae.classList.toggle("is-active",P.antiGravityEnabled)),N.classList.toggle("is-active",P.gearDeployed),N.textContent=`Gear ${P.gearDeployed?"Down":"Up"}`,ye.textContent=P.cameraMode==="chase"?"Chase":P.cameraMode==="cockpit"?"Cockpit":"Orbit Cam",be.forEach($=>{$.classList.toggle("is-active",Number($.dataset.warp)===P.timeWarp)})}function gt(P){a.classList.toggle("hidden",!P)}return{element:a,updateTelemetry:Qe,updateNavMarkers:Ye,updateMute:Pe,setVisible:gt}}function ti(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
          ${me("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${me("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${me("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${me("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${me("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let d=c.dataset.action;d==="resume"?o.onResume():d==="hangar"?o.onOpenHangar():d==="map"?o.onOpenMap():d==="new-system"?o.onNewSystem():d==="title"&&o.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,s.textContent=`${Math.round(l.speedMs)} m/s`,i.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var ir=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],rr=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],nr=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],lr=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],cr=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],dr=Object.entries(va);function ai(o){let e={...Dt},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
            ${me("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${me("x",16)}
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
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),d=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),h=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),b=t.querySelector('[data-group="utility"]');c.innerHTML=dr.map(([T,m])=>`
    <button type="button" data-key="finish" data-val="${T}" aria-label="Select ${Be(m.label)} Finish" title="${Be(m.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${m.primaryHex};" data-swatch-check="${T}"></span>
      <span class="swatch-label">${Be(m.label.split(" ")[0])}</span>
    </button>
  `).join("");let f=(T,m,x)=>{T.innerHTML=x.map(M=>`
      <button type="button" data-key="${m}" data-val="${M.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Be(M.label)}</span>
        <span class="hangar-list-note">${Be(M.note)}</span>
      </button>
    `).join("")},v=(T,m,x,M=!1)=>{T.innerHTML=x.map(y=>`
      <button type="button" data-key="${m}" data-val="${y.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Be(y.label)}</div>
        <div class="hangar-tile-note ${M?"font-mono":""}">${Be(y.note)}</div>
      </button>
    `).join("")};f(d,"hull",ir),f(u,"engine",rr),v(h,"wings",nr),v(p,"gear",lr),v(b,"utility",cr,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",T=>{let m=T.target.closest("button[data-action]");if(m){m.blur(),m.dataset.action==="reset"?o.onChange({...Dt}):m.dataset.action==="close"&&o.onClose();return}let x=T.target.closest("button[data-key][data-val]");if(x){let M=x.dataset.key,y=x.dataset.val;o.onChange({...e,[M]:y})}});function C(T){e={...T};let m=zt(T);a.textContent=T.name,document.activeElement!==s&&s.value!==T.name&&(s.value=T.name),i.textContent="\u221E",n.textContent=m.surfaceTWR.toFixed(2),r.textContent=`${m.dryMassTons} t`,l.textContent=`${m.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(x=>{let M=T[x.dataset.key]===x.dataset.val;x.classList.toggle("is-active",M)}),t.querySelectorAll("[data-swatch-check]").forEach(x=>{let M=T.finish===x.dataset.swatchCheck;x.innerHTML=M?me("check",14):""})}function S(T){t.classList.toggle("hidden",!T)}return C(e),{element:t,update:C,setVisible:S}}var hr={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},ur={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},oi={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function si(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},n="all",r=Lt(i),l=(r.find(m=>m.isBlackHole)||r[0]).id,c=null,d="planet-1",u=!1,h=document.createElement("div");h.className="map-overlay hidden",h.setAttribute("role","dialog"),h.setAttribute("aria-modal","true"),h.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",h.appendChild(p);function b(){return n==="exotic"?r.filter(m=>m.isBlackHole||m.isPulsar||m.spectralClass==="WD"||m.spectralClass==="RG"||m.spectralClass==="O"):n==="habitable"?r.filter(m=>m.hasHabitableWorld):r}function f(m,x,M){i={x:i.x+m,y:i.y+x,z:i.z+M},r=Lt(i),l=(r.find(k=>k.isBlackHole)||r[0]).id,v()}function v(){if(!c||!u)return;let m=c,x=d,M=r.find(F=>F.id===l)||r[0],y=b(),k=t==="star-prime",w=k?null:m.planets.find(F=>F.id===t)||m.planets[0],g=m.planets.filter(F=>F.parentId===null),D=Math.max(...g.map(F=>F.orbitRadius*(1+F.orbitEccentricity*.45)),735e3),A=a==="all"?m.planets:a==="planet"?m.planets.filter(F=>F.category==="planet"||F.category==="moon"):m.planets.filter(F=>F.category===a),B=e==="system"?`${Be(m.star.classificationLabel)} \xB7 ${m.star.solarMasses} M\u2609 \xB7 ${m.planets.length} Bodies \xB7 ${m.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Be(m.name)}`,R=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Be(s)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${me("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${me("disc",14)}
            Jump to Black Hole
          </button>
        `,L="";if(e==="system"){let F=m.asteroidBelts.map(N=>{let ye=34+N.innerRadiusKm/D*204,ee=34+N.outerRadiusKm/D*204,be=(ye+ee)*.5,Me=Math.max(4,ee-ye);return`<circle cx="270" cy="270" r="${be}" fill="none" stroke="${N.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${N.composition==="icy"?.14:.16}" stroke-width="${Me}" stroke-dasharray="2 5" />`}).join(""),O="";m.star.isBlackHole?O=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:m.star.isPulsar?O=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:O=`
          <circle cx="270" cy="270" r="20" fill="${m.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${m.star.colorHex}" />
        `;let E=g.map((N,ye)=>{let ee=34+N.orbitRadius/D*204,be=N.orbitEccentricity,Me=ee*Math.sqrt(Math.max(.15,1-be*be)),Ne=ee*be,Ye=N.category==="comet"?ye*53%360:0,Pe=Ye*Math.PI/180,Qe=N.orbitPhase0+(N.category==="comet"?0:ye*.62),gt=Math.cos(Qe)*ee-Ne,P=Math.sin(Qe)*Me,U=270+gt*Math.cos(Pe)-P*Math.sin(Pe),de=270+gt*Math.sin(Pe)+P*Math.cos(Pe),te=t===N.id,ue=x===N.id,he=m.planets.filter(pe=>pe.parentId===N.id),je=U-270,ze=de-270,vt=Math.sqrt(je*je+ze*ze)||1,Q=U+je/vt*22,K=de+ze/vt*22,J=N.biome==="gas_giant"||N.biome==="ringed_ice_giant"?8:N.category==="planet"?5.6:N.category==="dwarf_planet"?4.4:3.8,$=270-Ne*Math.cos(Pe),se=270-Ne*Math.sin(Pe),we=he.map((pe,Ie)=>{let He=U+Math.cos(pe.orbitPhase0+Ie)*16,yt=de+Math.sin(pe.orbitPhase0+Ie)*16,Le=t===pe.id;return`
                <g data-select-body="${pe.id}" style="cursor:pointer;">
                  <circle cx="${U}" cy="${de}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${Le?`<circle cx="${He}" cy="${yt}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${He}" cy="${yt}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${$}" cy="${se}" rx="${ee}" ry="${Me}" ${Ye?`transform="rotate(${Ye} ${$} ${se})"`:""} fill="none" stroke="${te?"#f59e0b":N.category==="comet"?"#22d3ee":N.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${te?.95:N.category==="comet"?.42:.65}" stroke-width="${te?1.5:.9}" ${te?"":`stroke-dasharray="${N.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${N.id}" style="cursor:pointer;">
                ${N.category==="comet"?`<line x1="${U}" y1="${de}" x2="${Q}" y2="${K}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${N.rings.enabled?`<ellipse cx="${U}" cy="${de}" rx="12.5" ry="4.2" transform="rotate(-22 ${U} ${de})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${te?`<circle cx="${U}" cy="${de}" r="${J+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${ue?`<circle cx="${U}" cy="${de}" r="${J+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${U}" cy="${de}" r="${J}" fill="${oi[N.biome]}" />
                <text x="${U+J+5}" y="${de+3.5}" fill="${te?"#f8fafc":N.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Be(N.name)}</text>
              </g>
              ${we}
            </g>
          `}).join(""),q=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([N,ye])=>`
            <button type="button" data-body-filter="${N}" class="filter-pill-btn ${a===N?"is-active":""}">${ye}</button>
          `).join(""),Y=A.map(N=>{let ye=t===N.id,be=x===N.id?'<span style="color:#38bdf8;">HERE</span>':N.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':N.category==="dwarf_planet"?"DWARF":N.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${N.id}" class="body-item-btn ${ye?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${oi[N.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${N.parentId?`\u21B3 ${Be(N.name)}`:Be(N.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${be}</span>
            </button>
          `}).join(""),Z="";k?Z=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Be(m.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${m.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Be(m.star.classificationLabel)}</div>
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
        `:w&&(Z=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Be(w.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${ur[w.category]} \xB7 ${w.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${hr[w.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(w.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${w.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${w.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${w.cometTail?.enabled?`${Math.round(w.cometTail.tailLengthKm)} km Ion/Dust`:w.atmosphere.enabled?`${w.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${w.orbitEccentricity.toFixed(2)} \xB7 ${(w.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let _=k?"star-prime":w.id,ae=k?m.star.name:w.name;L=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${F}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${k?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${x==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${O}
              </g>
              ${E}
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
              <div class="map-filter-bar">${q}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${k?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${m.star.coronaColorHex};background-color:${m.star.isBlackHole?"#000000":m.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Be(m.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${m.star.isBlackHole?"BLACK HOLE":m.star.isPulsar?"PULSAR":`CLASS ${m.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${Y}</div>

              ${Z}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Be(_)}" class="btn-primary-full">
                ${me("orbit",16)}
                Transfer to ${Be(ae)} Orbit
              </button>

              ${!k&&w?.landable?`<button type="button" data-action="approach" data-target="${Be(w.id)}" class="btn-map-secondary">
                      ${me("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Be(_)}" class="btn-map-ghost">
                ${me("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let F=r.find(_=>_.id===m.id||_.seed===m.seed),O="";if(F&&M&&F.id!==M.id){let ae=270+(F.galacticPosLy[0]-i.x*wt)*3.55,N=230+(F.galacticPosLy[2]-i.z*wt)*3.55,ye=270+(M.galacticPosLy[0]-i.x*wt)*3.55,ee=230+(M.galacticPosLy[2]-i.z*wt)*3.55;O=`<line x1="${ae}" y1="${N}" x2="${ye}" y2="${ee}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let E=r.map(_=>{let N=_.galacticPosLy[0]-i.x*wt,ye=_.galacticPosLy[2]-i.z*wt,ee=270+N*3.55,be=230+ye*3.55,Me=M.id===_.id,Ne=m.id===_.id||m.seed===_.seed,Ye=!y.some(Qe=>Qe.id===_.id),Pe="";if(_.isBlackHole)Pe=`
              <ellipse cx="${ee}" cy="${be}" rx="12" ry="4.2" transform="rotate(-20 ${ee} ${be})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${ee}" cy="${be}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(_.isPulsar)Pe=`
              <line x1="${ee-8}" y1="${be-10}" x2="${ee+8}" y2="${be+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${ee}" cy="${be}" r="4.8" fill="#d8f4ff" />
            `;else{let Qe=_.spectralClass==="RG"||_.spectralClass==="O"?6.2:4.6;Pe=`
              <circle cx="${ee}" cy="${be}" r="9" fill="${_.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${ee}" cy="${be}" r="${Qe}" fill="${_.colorHex}" />
            `}return`
            <g data-select-star="${_.id}" style="cursor:pointer;" opacity="${Ye?.22:1}">
              ${Ne?`<circle cx="${ee}" cy="${be}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Me?`<circle cx="${ee}" cy="${be}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${Pe}
              ${Me||Ne||_.isBlackHole||_.isPulsar?`<text x="${ee+12}" y="${be+3.5}" fill="${Me?"#f8fafc":_.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Be(_.name)}</text>`:""}
            </g>
          `}).join(""),q=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([_,ae])=>`
            <button type="button" data-galaxy-filter="${_}" class="filter-pill-btn ${n===_?"is-active":""}" style="font-size:10px;padding:2px 8px;">${ae}</button>
          `).join(""),Y=y.map(_=>{let ae=M.id===_.id,N=m.id===_.id||m.seed===_.seed,ye=Za(m.galacticPosLy,_.galacticPosLy);return`
            <button type="button" data-select-star="${_.id}" class="star-list-btn ${ae?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${_.coronaColorHex};background-color:${_.isBlackHole?"#000000":_.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Be(_.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Be(_.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${N?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${ye.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),Z=Za(m.galacticPosLy,M.galacticPosLy);L=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(_=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${_}</span>
                    <button type="button" data-sector-axis="${_}" data-sector-delta="-1" aria-label="Decrease Sector ${_.toUpperCase()}" class="sector-step-btn">
                      ${me("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[_]}</span>
                    <button type="button" data-sector-axis="${_}" data-sector-delta="1" aria-label="Increase Sector ${_.toUpperCase()}" class="sector-step-btn">
                      ${me("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${me("compass",12,"color:#38bdf8;")}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${O}
              ${E}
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
                <div style="display:flex;align-items:center;gap:4px;">${q}</div>
              </div>

              <div class="star-list">${Y}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Be(M.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${M.isBlackHole?"BLACK HOLE":M.isPulsar?"PULSAR":`CLASS ${M.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Be(M.classificationLabel)} \xB7 Sector (${M.sector.x}, ${M.sector.y}, ${M.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${Z.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${M.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${M.planetCount} Planets \xB7 ${M.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${M.cometCount} Comets \xB7 ${M.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${me("zap",16)}
                Engage Interstellar Hyperjump to ${Be(M.name)}
              </button>

              ${M.isBlackHole||M.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${me("globe",14,"color:#38bdf8;")}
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
              ${me("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${me("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${Be(m.name)} System`:`Galactic Sector (${i.x}, ${i.y}, ${i.z})`}
            </h2>
            <div class="map-subheading">${B}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${R}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${me("x",16)}
          </button>
        </div>
      </div>

      ${L}
    `}p.addEventListener("submit",m=>{let x=m.target.closest('[data-role="seed-form"]');if(!x)return;m.preventDefault();let M=x.querySelector("#system-seed-input"),y=parseInt(M?.value||"",10),k=Number.isFinite(y)&&y>0?y:Math.floor(1e3+Math.random()*89999);s=String(k),o.onGenerateSeed(k)}),p.addEventListener("input",m=>{m.target&&m.target.id==="system-seed-input"&&(s=m.target.value)}),p.addEventListener("click",m=>{let x=m.target.closest("button[data-tab]");if(x){e=x.dataset.tab,v();return}let M=m.target.closest("[data-select-body]");if(M){t=M.dataset.selectBody,o.onSelectTarget(t),v();return}let y=m.target.closest("button[data-body-filter]");if(y){if(a=y.dataset.bodyFilter,a!=="all"&&c){let B=a==="planet"?c.planets.filter(R=>R.category==="planet"||R.category==="moon"):c.planets.filter(R=>R.category===a);B.length>0&&!B.some(R=>R.id===t)&&(t=B[0].id,o.onSelectTarget(t))}v();return}let k=m.target.closest("[data-select-star]");if(k){l=k.dataset.selectStar,v();return}let w=m.target.closest("button[data-galaxy-filter]");if(w){n=w.dataset.galaxyFilter,v();return}let g=m.target.closest("button[data-sector-axis]");if(g){let B=g.dataset.sectorAxis,R=Number(g.dataset.sectorDelta);f(B==="x"?R:0,B==="y"?R:0,B==="z"?R:0);return}let D=m.target.closest("button[data-action]");if(!D)return;let A=D.dataset.action;if(A==="close")o.onClose();else if(A==="random-seed"){let B=Math.floor(1e3+Math.random()*89999);s=String(B),o.onGenerateSeed(B)}else if(A==="jump-bh"){let B=r.find(R=>R.isBlackHole)||Lt({x:0,y:0,z:0}).find(R=>R.isBlackHole);o.onJumpToStarSystem(B,!0),o.onClose()}else if(A==="home-sector")i={x:0,y:0,z:0},r=Lt(i),l=(r[1]||r[0]).id,v();else if(A==="transfer")o.onTransferToOrbit(D.dataset.target),o.onClose();else if(A==="approach")o.onApproachSurface(D.dataset.target),o.onClose();else if(A==="target-only")o.onSelectTarget(D.dataset.target),o.onClose();else if(A==="hyperjump-central"){let B=r.find(R=>R.id===l)||r[0];o.onJumpToStarSystem(B,B.isBlackHole||B.isPulsar),o.onClose()}else if(A==="hyperjump-exo"){let B=r.find(R=>R.id===l)||r[0];o.onJumpToStarSystem(B,!1),o.onClose()}});function C(m){c=m,s=String(m.seed),t!=="star-prime"&&!m.planets.some(x=>x.id===t)&&(t=m.planets[0]?.id||"star-prime"),u&&v()}function S(m){d=m}function T(m,x,M,y){u=m,h.classList.toggle("hidden",!m),m&&(x&&(c=x,s=String(x.seed)),M&&(d=M),t=y||d||"planet-1",v())}return{element:h,setSystem:C,setDominantBody:S,setVisible:T}}function ii(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
          ${me("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${me("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${me("refreshCw",16,"color:#94a3b8;")}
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
        ${me("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",i=>{let n=i.target.closest("button[data-action]");if(!n)return;n.blur();let r=n.dataset.action;r==="start"?o.onStart():r==="hangar"?o.onOpenHangar():r==="new-system"&&o.onNewSystem()});function a(i){let n=i.planets.filter(r=>r.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Be(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Be(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var li="aphelion_ship_config_v1",ri=4219,pr={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function mr(){try{let o=window.localStorage.getItem(li);if(!o)return{...Dt};let e=JSON.parse(o);return{...Dt,...e}}catch{return{...Dt}}}function ni(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=Kt(ri),n=mr(),r={...pr},l=null;function c(){v.setVisible(t==="title"&&a==="none"),C.setVisible(t==="playing"&&a==="none"),S.setVisible(a==="hangar"),T.setVisible(a==="map",i,r.dominantBodyId,r.targetBodyId),m.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&m.update(r,i.name)}function d(y){t=y,document.body.dataset.state=y,l?.setGameState(y),c()}function u(y){a=y,l?.setOverlayView(y),c()}function h(y){n=y,S.update(y),l?.updateShipConfig(y);try{window.localStorage.setItem(li,JSON.stringify(y))}catch{}}function p(){let y=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(y)}function b(y){l?.regenerateSystem(y)}function f(){s=!s,l?.audio.setMuted(s),C.updateMute(s)}let v=ii({onStart:()=>d("playing"),onOpenHangar:()=>{d("playing"),u("hangar")},onNewSystem:p}),C=ei({onThrottleChange:y=>l?.setThrottle(y),onRollChange:y=>l?.setRollInput(y),onSASChange:y=>l?.setSASMode(y),onToggleGear:()=>l?.toggleGear(),onCameraChange:y=>l?.setCameraMode(y),onTimeWarpChange:y=>l?.setTimeWarp(y),onAutopilot:y=>l?.engageAutopilot(y),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:f,onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>d("paused")}),S=ai({onChange:h,onClose:()=>u("none")}),T=si({onSelectTarget:y=>l?.setTargetBody(y),onTransferToOrbit:y=>l?.spawnAtPlanet(y,.34),onApproachSurface:y=>l?.initiateLowApproach(y),onJumpToStarSystem:(y,k)=>l?.jumpToStarSystem(y,k),onGenerateSeed:b,onClose:()=>u("none")}),m=ti({onResume:()=>d("playing"),onOpenHangar:()=>{d("playing"),u("hangar")},onOpenMap:()=>{d("playing"),u("map")},onNewSystem:()=>{p(),d("playing")},onReturnTitle:()=>d("title")});o.appendChild(v.element),o.appendChild(C.element),o.appendChild(S.element),o.appendChild(T.element),o.appendChild(m.element),v.update(i),S.update(n),T.setSystem(i),C.updateTelemetry(r),C.updateMute(s);let M=new URLSearchParams(window.location.search).get("autostart")==="1";l=new _a(e,ri,n,{onTelemetry:y=>{r=y,C.updateTelemetry(y),T.setDominantBody(y.dominantBodyId),t==="paused"&&a==="none"&&m.update(y,i.name)},onNavMarkers:y=>{let k=e.clientWidth||window.innerWidth,w=e.clientHeight||window.innerHeight;C.updateNavMarkers(y,k,w)},onSystemChanged:y=>{i=y,v.update(y),T.setSystem(y)}}),M?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",y=>{let k=y.target?.tagName;if(!(k==="INPUT"||k==="TEXTAREA")){if(t==="title"&&a==="none"){(y.code==="Enter"||y.code==="Space")&&(y.preventDefault(),d("playing"));return}if(y.code==="Escape"){y.preventDefault(),a!=="none"?u("none"):t==="playing"?d("paused"):t==="paused"&&d("playing");return}y.code==="KeyP"&&a==="none"?t==="playing"?d("paused"):t==="paused"&&d("playing"):y.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):y.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):y.code==="KeyM"&&t==="playing"&&f()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ni):ni();})();
