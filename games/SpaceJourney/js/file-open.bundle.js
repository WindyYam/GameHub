(()=>{function ze(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ct(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function ro(o){return o*o*o*(o*(o*6-15)+10)}function lt(o,e,t){return o+(e-o)*t}function wa(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),n=Math.floor(t),r=o-s,l=e-i,c=t-n,h=ro(r),u=ro(l),d=ro(c),p=ct(s,i,n,a),v=ct(s+1,i,n,a),m=ct(s,i+1,n,a),y=ct(s+1,i+1,n,a),C=ct(s,i,n+1,a),T=ct(s+1,i,n+1,a),S=ct(s,i+1,n+1,a),f=ct(s+1,i+1,n+1,a),x=lt(p,v,h),M=lt(m,y,h),b=lt(C,T,h),k=lt(S,f,h),w=lt(x,M,u),g=lt(b,k,u);return lt(w,g,d)*2-1}function ca(o,e,t,a,s,i=2.08,n=.5){let r=0,l=.5,c=1,h=0;for(let u=0;u<s;u++)r+=l*wa(o*c,e*c,t*c,a+u*31),h+=l,c*=i,l*=n;return r/h}function no(o,e,t,a,s){let i=0,n=.5,r=1,l=1,c=0;for(let h=0;h<s;h++){let u=wa(o*r,e*r,t*r,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),i+=d*n,c+=n,r*=2.12,n*=.48}return i/c*2-1}function Di(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=o*r,h=e*r,u=t*r,d=Math.floor(c),p=Math.floor(h),v=Math.floor(u);if(ct(d,p,v,a+911+n*137)<s*.65){let y=d+.36+.28*ct(d+3,p,v,a+17),C=p+.36+.28*ct(d,p+5,v,a+29),T=v+.36+.28*ct(d,p,v+7,a+43),S=c-y,f=h-C,x=u-T,M=Math.sqrt(S*S+f*f+x*x),b=.15+.09*ct(d,p,v,a+71);if(M<b*1.45){let k=M/b;if(k<1){let w=(k*k-1)*.9;i+=w*l}else{let w=(k-1)/.45,g=Math.sin((1-w)*Math.PI*.5);i+=g*g*.22*l}}}}return i}function Vi(o,e,t,a,s){let i=ca(o*1.3,e*1.3,t*1.3,a+611,2),n=ca(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=no(o*2.6+i*.9,e*2.6+n*.9,t*2.6-i*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*s)}function Ei(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,n=o*i,r=e*i,l=t*i,c=Math.floor(n),h=Math.floor(r),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){let y=c+m,C=h+v,T=u+p;if(ct(y,C,T,a+1301)>=s)continue;let S=y+.25+.5*ct(y+3,C,T,a+1307),f=C+.25+.5*ct(y,C+5,T,a+1311),x=T+.25+.5*ct(y,C,T+7,a+1313),M=Math.sqrt(S*S+f*f+x*x),b=Math.max(-1,Math.min(1,(o*S+e*f+t*x)/M)),k=Math.acos(b),w=.035+.02*ct(y,C,T,a+1319),g=k/w;if(g>=1)continue;let L=.35+.25*ct(y,C,T,a+1327),A=Math.pow(1-g,2.2)*L;g<.22&&(A-=L*.3*(1-g/.22)),d+=A}return d}var lo=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function _i(o,e,t,a){let s=ca(o*37,e*37,t*37,a+433,3)*.018,i=e*.8-t*.6+s,n=o*.8+e*.36+t*.48-s*.7,r=o*.6-e*.48-t*.64+s*.4,l=0;for(let c=0;c<lo.length;c++){let h=lo[c],u=h[0],d=wa(i*u,n*u,r*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function Wt(o,e,t=6,a,s){let[i,n,r]=o,l=e.seed,c=ca(i*1.9,n*1.9,r*1.9,l+11,4),h=no(i*4.8,n*4.8,r*4.8,l+101,5),u=no(i*26,n*26,r*26,l+307,2)*.11,d=a??1,p=s??(t>5?1:0),v=Di(i,n,r,l,e.craterDensity),m=Math.max(0,Math.min(1,(c+.18)*1.3)),y=e.ridgeSharpness??.5,C=Math.max(0,Math.min(1,(c+.05)*2.2)),T=Vi(i,n,r,l,y)*C*(.34+.3*y),S=Ei(i,n,r,l,e.volcanoDensity??.15*y),f=c*.58+h*(.34+.28*y)*m+v+u*(.45+.55*m)+T+S,x=Math.min(1,Math.max(0,(f-(e.hasOcean?e.oceanLevel:-.25))*5)),M=d>0?_i(i,n,r,l)*d:0,b=M*(.6+.4*x),k=f+b,w=p>0?ca(i*21500,n*21500,r*21500,l+709,3)*13e-5*p:0,g=k+w,L=g,A=!1;e.hasOcean&&g<e.oceanLevel&&(A=!0,g=e.oceanLevel);let R=Math.abs(n),P=Math.max(0,Math.min(1,(R-.72+c*.08)*5)),F,B,G;if(A){let V=Math.max(0,e.oceanLevel-(c*.58+h*.34*m)),U=Math.exp(-V*8);F=e.oceanColor[0]+U*.06,B=e.oceanColor[1]+U*.19,G=e.oceanColor[2]+U*.18}else{let V=e.hasOcean?(g-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(g+.62)/1.4,U=Math.max(0,Math.min(1,V));if(U<.32){let z=U/.32;F=lt(e.lowColor[0],e.midColor[0],z),B=lt(e.lowColor[1],e.midColor[1],z),G=lt(e.lowColor[2],e.midColor[2],z)}else if(U<.7){let z=(U-.32)/.38;F=lt(e.midColor[0],e.highColor[0],z),B=lt(e.midColor[1],e.highColor[1],z),G=lt(e.midColor[2],e.highColor[2],z)}else{let z=(U-.7)/.3;F=lt(e.highColor[0],e.peakColor[0],z),B=lt(e.highColor[1],e.peakColor[1],z),G=lt(e.highColor[2],e.peakColor[2],z)}let ee=.78+.36*Math.max(0,Math.min(1,.5+b*3.8))+.14*wa(i*110,n*165,r*110,l+521);F*=ee,B*=ee,G*=ee}return P>.01&&e.hasOcean&&(F=lt(F,.86,P*.85),B=lt(B,.91,P*.85),G=lt(G,.96,P*.85)),{features:v+S,relief:M,regionalHeight:k,elevationKm:g*e.maxElevation,normalized:g,rawNormalized:L,color:[Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,B)),Math.max(0,Math.min(1,G))],isOcean:A}}var ss=`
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
    ${lo.map(([o,e],t)=>`{
      float n = terrainNoise(p * ${o}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var Ct=120,co=4219,is=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],rs=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],ns=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],ho={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function ls(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function uo(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function zt(o){let e=ls(o.x,o.y,o.z,901),t=ze(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let n=0;n<i;n++){let r,l,c;if(a&&n===0)l=co,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=ls(o.x,o.y,o.z,n*31+101);let b=t();b<.08?r="BH":b<.14?r="NS":b<.21?r="WD":b<.28?r="RG":b<.36?r="O":b<.45?r="B":b<.55?r="A":b<.67?r="F":b<.8?r="G":b<.91?r="K":r="M";let k=Math.floor(100+t()*899);r==="BH"?c=`${rs[Math.floor(t()*rs.length)]}-${k%99}`:r==="NS"?c=`${ns[Math.floor(t()*ns.length)]}-${k%99}`:c=`${is[Math.floor(t()*is.length)]}-${k}`}let h=n/i*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(Ct*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,v=a&&n===0?0:(t()-.5)*(Ct*.28),m=[o.x*Ct+d,o.y*Ct+v,o.z*Ct+p],y=ho[r],C=y.massRange[0]+t()*(y.massRange[1]-y.massRange[0]),T=r==="BH"?5:r==="NS"?4:6+n%3,S=2+n%2,f=2,x=r==="WD"?1:2,M=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${n}`,seed:l,name:c,sector:{...o},galacticPosLy:m,spectralClass:r,classificationLabel:y.label,colorHex:y.colorHex,coronaColorHex:y.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:T,dwarfCount:S,cometCount:f,asteroidBeltCount:x,hasHabitableWorld:M,solarMasses:Number(C.toFixed(2))})}return s}function Sa(){return zt({x:0,y:0,z:0})[0]}var cs=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],po=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],mo=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],fo=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],vo=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function ha(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function zi(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function da(o){return o*2.399963229728653%(Math.PI*2)}function hs(o,e){let t=Math.cos(e),a=Math.sin(e);return[o[0]*t+o[2]*a,o[1],-o[0]*a+o[2]*t]}function ea(o){let e=null,t;typeof o=="number"?(t=o,t===co&&(e=Sa())):(e=o,t=o.seed);let a=ze(t),s,i,n,r,l;if(e)s=e.spectralClass,i=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let w=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=w[Math.floor(a()*w.length)];let g=cs[Math.floor(a()*cs.length)],L=Math.floor(100+a()*899);i=`${g}-${L}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=ho[s],h=s==="BH",u=s==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,v=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),m=h?d*9.8:u?d*9.5:d*3.6,y={name:h?`${i} Singularity`:u?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:m,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:v,luminosity:c.luminosity},C=zi(s),T=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],S=[.22,.55,.69,.41,.64,.85,.34,1.12],f=[];for(let w=0;w<C.length;w++){let g=C[w],L=po[w%po.length],A=L[Math.floor(a()*L.length)],R=`planet-${w}`,P=975+a()*325,F=8.6+a()*2.4;g==="volcanic"?(P=775+a()*188,F=7.4+a()*1.8):g==="terrestrial"?(P=1350+a()*275,F=9.81):g==="ocean_archipelago"?(P=1200+a()*238,F=9.2):g==="emerald_jungle"?(P=1450+a()*275,F=10.6):g==="arid_canyon"?(P=1025+a()*225,F=6.4+a()*1.4):g==="gas_giant"?(P=3200+a()*600,F=22.5):g==="ringed_ice_giant"?(P=2650+a()*475,F=16.4):g==="cryogenic"?(P=1050+a()*262,F=7.8+a()*1.5):g==="barren_crater"&&(P=850+a()*200,F=4.6+a()*1.1);let B=F/1e3*P*P,G=T[w]*(.96+a()*.08),V=w===1?.012:.018+a()*.045,U=(a()-.5)*.5,W=da(f.length),ee=w===1?.55:S[w]+(a()-.5)*.08,z=Math.sqrt(y.mu/G),ae=2*Math.PI*G/z,H=Math.max(P*9.5,G*.068),ue=ha(g,a,P,t+(w+1)*7919),ye={enabled:g==="gas_giant"||g==="ringed_ice_giant"||g==="emerald_jungle"&&a()>.3||g==="cryogenic"&&a()>.4,innerRadius:g==="ringed_ice_giant"?1.35:1.44,outerRadius:g==="gas_giant"?2.65:g==="ringed_ice_giant"?2.45:2.05,tiltRad:g==="gas_giant"?.36:g==="ringed_ice_giant"?.48:.24,colorInner:g==="gas_giant"?"#e2caa3":g==="ringed_ice_giant"?"#92dcff":g==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:g==="gas_giant"?"#8c7254":g==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:g==="gas_giant"?.82:g==="ringed_ice_giant"?.76:.48};if(f.push({id:R,name:A,category:"planet",biome:g,landable:ue.landable,radius:P,mu:B,surfaceGravity:F,soiRadius:H,orbitRadius:G,orbitEccentricity:V,orbitInclination:U,orbitNodeAngle:W,orbitPhase0:ee,orbitalSpeed:z,orbitalPeriod:ae,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:ue.atmosphere,rings:ye,terrain:ue.terrain}),w===1||g==="gas_giant"||g==="ringed_ice_giant"){let pe=f.length,Oe=po[5],je=Oe[pe%Oe.length],we=w===1?"barren_crater":g==="gas_giant"?"volcanic":"cryogenic",Xe=w===1?385+a()*80:525+a()*120,wt=we==="barren_crater"?2.2:4.1,_=wt/1e3*Xe*Xe,re=w===1?P*4.2:P*3.9,Ve=Math.sqrt(B/re),O=2*Math.PI*re/Ve,K=ha(we,a,Xe,t+pe*13001);f.push({id:`moon-${R}`,name:je,category:"moon",biome:we,landable:!0,radius:Xe,mu:_,surfaceGravity:wt,soiRadius:Xe*4.8,orbitRadius:re,orbitEccentricity:.015,orbitInclination:(pe%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:da(pe),orbitPhase0:w===1?2.05:1.15,orbitalSpeed:Ve,orbitalPeriod:O,rotationPeriod:O,axialTilt:.05,parentId:R,atmosphere:K.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:K.terrain})}}let x=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&x.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let M=2;for(let w=0;w<M;w++){let g=vo[(Math.floor(a()*vo.length)+w*3)%vo.length],L=70+a()*55,A=.85+a()*.7,R=A/1e3*L*L,P=226500+w*14400+(a()-.5)*5400,F=Math.sqrt(y.mu/P),B=2*Math.PI*P/F,G=ha("metallic_asteroid",a,L,t+(w+1)*31337);f.push({id:`asteroid-${w}`,name:g,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:L,mu:R,surfaceGravity:A,soiRadius:Math.max(L*14,1800),orbitRadius:P,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:da(f.length),orbitPhase0:.45+w*2.4+a()*.4,orbitalSpeed:F,orbitalPeriod:B,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:G.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:G.terrain})}let b=e?.dwarfCount??2;for(let w=0;w<b;w++){let g=mo[(Math.floor(a()*mo.length)+w*2)%mo.length],L=240+a()*120,A=1.4+a()*.9,R=A/1e3*L*L,P=624e3+w*72e3+a()*24e3,F=Math.sqrt(y.mu/P),B=2*Math.PI*P/F,G=ha("dwarf_ice",a,L,t+(w+1)*44221);f.push({id:`dwarf-${w}`,name:g,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:L,mu:R,surfaceGravity:A,soiRadius:Math.max(L*11,3750),orbitRadius:P,orbitEccentricity:.13+a()*.12,orbitInclination:(w%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:da(f.length),orbitPhase0:.8+w*2.1+a()*.4,orbitalSpeed:F,orbitalPeriod:B,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:G.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:G.terrain})}let k=e?.cometCount??2;for(let w=0;w<k;w++){let g=fo[(Math.floor(a()*fo.length)+w*3)%fo.length],L=80+a()*35,A=.72+a()*.35,R=A/1e3*L*L,P=312e3+w*126e3+a()*36e3,F=.52+a()*.14,B=Math.sqrt(y.mu/P),G=2*Math.PI*P/B,V=ha("comet_nucleus",a,L,t+(w+1)*65537);f.push({id:`comet-${w}`,name:g,category:"comet",biome:"comet_nucleus",landable:!0,radius:L,mu:R,surfaceGravity:A,soiRadius:Math.max(L*16,2200),orbitRadius:P,orbitEccentricity:F,orbitInclination:(w%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:da(f.length),orbitPhase0:w===0?.38:2.35+a()*.6,orbitalSpeed:B,orbitalPeriod:G,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:V.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:V.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:w===0?"#4be0ff":"#74c6ff",dustColorHex:w===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:i,sector:n,galacticPosLy:r,star:y,planets:f,asteroidBelts:x}}function ut(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),n=o.orbitEccentricity,r=i+n*Math.sin(i);for(let M=0;M<8;M++){let b=r-n*Math.sin(r)-i,k=1-n*Math.cos(r);r-=b/Math.max(1e-6,k)}let l=Math.cos(r),c=Math.sin(r),h=o.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-n*n)),d=h*(l-n),p=u*c,v=Math.cos(o.orbitInclination),m=Math.sin(o.orbitInclination),y=o.orbitNodeAngle??0,C=a/Math.max(1e-6,1-n*l),T=-h*c*C,S=u*l*C,f=hs([d,p*m,p*v],y),x=hs([T,S*m,S*v],y);if(o.parentId){let M=e.find(b=>b.id===o.parentId);if(M){let b=ut(M,e,t);for(let k=0;k<3;k++)f[k]+=b.position[k],x[k]+=b.velocity[k]}}return{position:f,velocity:x}}function Kt(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),n=Math.cos(s*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-i*r,n*r,i*l,n*l]}function ds(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-s*r),h=2*(s*n-t*l),u=2*(t*r-a*n);return[n+i*c+(a*u-s*h),r+i*h+(s*c-t*u),l+i*u+(t*h-a*c)]}function At(o,e,t){return ds(Kt(o,e),t)}function Tt(o,e,t){let a=Kt(o,e);return ds([-a[0],-a[1],-a[2],a[3]],t)}var Gt={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},Gi={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},Ni={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},Hi={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},Oi={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},$i={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},Ca={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function jt(o){let e=Gi[o.hull],t=Ni[o.engine],a=Hi[o.wings],s=Oi[o.gear],i=$i[o.utility],n=e.dryMass+t.mass+a.mass+s.mass+i.mass,r=e.fuelCap+i.fuelBonus,l=n+r,c=t.isp+i.ispBonus,h=9.80665,u=c*h*Math.log(l/n),d=t.thrustKN/(l*h);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Se(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function We(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function Fe(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function ne(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function xt(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function it(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function de(o){let e=Se(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function Nt(o,e,t){let a=null,s=null,i=null;for(let n of e.planets){let r=ut(n,e.planets,t),l=Se(We(o,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!i||l<i.distanceKm)&&(i=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!s||l<s.distanceKm)&&(s=c))}return a||s||i}function us(o,e,t,a){let s=Math.max(1e-6,Se(o)),i=Se(e),r=.5*(i*i)-t/s,l=it(o,e),c=Se(l),h=it(e,l),u=[h[0]/t-o[0]/s,h[1]/t-o[1]/s,h[2]/t-o[2]/s],d=Se(u),p=r>=0||d>=.999,v=Math.abs(r)>1e-9?-t/(2*r):1e9,m=c*c/t,y=m/(1+d),C=p?1/0:m/Math.max(1e-5,1-d),T=y-a,S=p?1/0:C-a,f=!p&&v>0?2*Math.PI*Math.sqrt(v*v*v/t):1/0,x=Math.sqrt(2*t/s)*1e3,M=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:v,eccentricity:d,apoapsisKm:S,periapsisKm:T,orbitalPeriodS:f,speedMs:i*1e3,escapeSpeedMs:x,circularSpeedMs:M,isEscaping:p}}function Ta(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function ua(o,e,t=6){let a=Wt(e,o.terrain,t);return o.radius+a.elevationKm}function It(o,e){let t=de(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=de(it(a,t)),i=it(t,s),n=Math.min(18e-5,.008/o.radius),r=ua(o,t,7),l=de(Fe(t,ne(s,n))),c=de(Fe(t,ne(i,n))),h=ua(o,l,7),u=ua(o,c,7),d=ne(t,r),p=ne(l,h),v=ne(c,u),m=We(p,d),y=We(v,d),C=de(it(m,y));xt(C,t)<0&&(C=ne(C,-1));let T=Math.max(-1,Math.min(1,xt(C,t))),S=Math.acos(T)*180/Math.PI;return{normal:C,slopeDeg:S,surfaceRadiusKm:r}}function ps(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function ms(o,e){return!o&&e>=4}function fs(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function ka(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,n=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,n*.75)}}function vs(o,e,t,a=.36){let s=ut(o,e,t),i=o.radius*(1+a),n=de(ne(s.position,-1)),l=de(it([0,1,0],n)),c=de([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),h=de(it([0,1,0],c)),u=Math.sqrt(o.mu/i),d=Fe(s.position,ne(c,i)),p=Fe(s.velocity,ne(h,u));return{position:d,velocity:p,forward:h,up:c}}function gs(o,e,t){let a=ut(o,e,t),s=de(ne(a.position,-1)),i=de(it([0,1,0],s)),n=de([s[0]*.15+i[0]*.99,s[1]*.15+i[1]*.99,s[2]*.15+i[2]*.99]),r=o.radius*4,l=Fe(a.position,ne(n,r)),c=null,h=1/0;for(let T of e){if(T.id===o.id||T.category!=="planet")continue;let S=Se(We(ut(T,e,t).position,a.position));S<h&&(h=S,c=T)}let u=de(We(a.position,l)),d=u;if(c){let T=ut(c,e,t).position,S=de(We(T,l));d=de(Fe(ne(u,.72),ne(S,.28)))}let p=de(it([0,1,0],n)),v=Math.sqrt(o.mu/r),m=Fe(a.velocity,ne(p,v)),y=[0,1,0],C=de(We(y,ne(d,xt(y,d))));return{position:l,velocity:m,forward:d,up:C,secondaryId:c?c.id:null}}function ys(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=de([a*.85,s,a*.52]),n=de(it([0,1,0],i)),r=Math.sqrt(o.mu/e),l=de(ne(i,-1)),c=de(it(l,it([0,1,0],l))),h=de([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=de(it(h,it([0,1,0],h)));return{position:ne(i,e),velocity:ne(n,r),forward:h,up:u}}function mt(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function bs(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),n=Math.min(i,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=Math.min(700,s*3.4),c=a<l,h=1-mt(s,l,a),u=a<s,d=a<n,p=1-mt(i,s,a),v=1-mt(r,n,a),m=1-mt(2.6,7.5,a),y=1-mt(2.2,6.5,a),C=1-mt(1,3.2,a),T=1-mt(.06,.18,a),S=1-mt(5.5,14,a),f=1-mt(4,10.5,a),x=1-mt(.08,.22,a);return{macroActive:c,macroWeight:h,mesoActive:u,microActive:d,mesoWeight:p,microWeight:v,rockFade:y,treeFade:m,shadowFade:C,grassFade:T,farTreeFade:S,farRockFade:f,farGrassFade:x}}function Ms(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-mt(.29,.48,t)}function Pt(o){return Math.max(0,Math.min(1,o))}function ht(o,e,t){return o+(e-o)*t}function Aa(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-mt(.18,.92,l),u=mt(1.15,2.85,l),[d,p,v]=s,[m,y,C]=i,T=ht(.56,.14,h)*ht(1,1.24,u),S=[Pt(ht(d*.42,d*.54+m*.18,u)*T),Pt(ht(p*.58,p*.76+y*.14,u)*T),Pt(ht(v*.92,v*.82+C*.16,u)*T)],f=ht(.86,.42,h)*ht(1,1.18,u),x=[Pt(ht(d*.62,d*.55+m*.34,u)*f),Pt(ht(p*.82,p*.78+y*.24,u)*f),Pt(ht(v*.98,v*.72+C*.22,u)*f)],M=ht(.16,.54,u)+h*.18,b=ht(.95,.68,h)*ht(1,1.15,u),k=[Pt(ht(d*.86+.12,m*1.05,M)*b),Pt(ht(p*.92+.14,y*.98,M)*b),Pt(ht(v*.98+.16,C*.86,M)*b)],w=ht(ht(4.6,7.6,h),2.1,u),g=Pt(ht(.98,.44,h)+u*.02),L=Pt(h*.62),A=Math.max(.28,Math.min(2.6,.45+l*.72)),R=Math.max(.14,Math.min(2.4,.24+l*.68)),P=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:S,midSkyColor:x,horizonColor:k,horizonPower:w,zenithSkyOpacity:g,dayStarVisibilityMax:L,limbDensity:A,aerialHazeScale:R,sunsetStrength:P}}function xs(o,e,t,a,s){if(a<=0||e>=a)return 1;let i=Math.max(0,e),n=Math.sqrt(1-(t/(t+i))**2),r=mt(-.21,-.025,o+n*.68);return 1-(1-mt(.15,1,i/a))*r*(1-s)}var Ui=500;function ws(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(Ui,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function pa(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),n=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,n-Math.max(3.4,(n-s)*.34)),topAlt:n}}function Ss(o,e,t,a,s){let i=s?s.baseAlt:5.2,n=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var N=globalThis.THREE,kt=`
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

  // Phase-shifting noise at the cost of ONE texture sample: the 4 channels are independent
  // noise fields, so rotating channel pairs by a time angle crossfades between decorrelated
  // patterns (variance preserved). Features grow, split and dissolve in place.
  vec4 cloudNoiseT(vec3 cells, float footprint, float time, float rate) {
    vec4 n = cloudNoise(cells, footprint);
    float ph = time * rate;
    float c = cos(ph);
    float s = sin(ph);
    return vec4(n.x * c + n.y * s, n.y * c - n.x * s, n.z * c + n.w * s, n.w * c - n.z * s);
  }

  vec3 windRotation(vec3 dir, float timeS) {
    float drift = timeS * 0.00022;
    float cd = cos(drift);
    float sd = sin(drift);
    return vec3(dir.x * cd - dir.z * sd, dir.y, dir.x * sd + dir.z * cd);
  }

  // Coverage, convection and high ice share the same wind field at every altitude.
  vec3 cloudWeather(vec3 p, float seed, float coverage, float footprint, float time) {
    // Fronts, banks and cells drift at different speeds so the weather evolves instead of sliding rigidly.
    vec3 q = OCT_ROT * p * 2.8 + seed + vec3(0.0020, 0.0006, -0.0014) * time;
    vec3 flow = cloudNoiseT(q, footprint * 3.0, time, 0.006).xyz;
    vec3 wind = p + cross(p, flow) * 0.18;
    vec3 frontDir = wind + cross(p, cloudNoise(wind * 7.0 + seed + vec3(0.0030, 0.0, 0.0018) * time, footprint * 10.0).xyz) * 0.055;
    vec4 front = cloudNoiseT(OCT_ROT * frontDir * vec3(3.6, 10.0, 4.8) + seed + vec3(0.0, 0.0050, 0.0020) * time, footprint * 13.0, time, 0.012);
    vec4 banks = cloudNoiseT(frontDir * 23.0 + seed + front.xyz * 0.8 + vec3(0.008, -0.004, 0.006) * time, footprint * 38.0, time, 0.035);
    vec4 cells = cloudNoiseT(OCT_ROT * p * 85.0 + banks.xyz * 1.3 + seed + vec3(-0.02, 0.012, 0.016) * time, footprint * 112.0, time, 0.09);
    float convection = smoothstep(-0.19, 0.24, flow.g + banks.r * 0.48);
    float humidity = front.r * 0.76 + banks.g * 0.44 + cells.b * (0.18 + 0.16 * convection);
    float threshold = mix(0.30, -0.19, coverage);
    float cover = smoothstep(threshold - 0.14, threshold + 0.23, humidity);
    // Shear stretches fine ice into strands along the edges of fronts.
    float ice = smoothstep(-0.09, 0.27, front.b * 0.58 + banks.b * 0.50 - threshold);
    if (ice > 0.0) {
      vec3 shear = OCT_ROT * (frontDir + 0.025 * cross(p, banks.xyz) + 0.006 * cells.xyz);
      float streak = cloudNoiseT(shear * vec3(47.0, 163.0, 63.0), footprint * 202.0, time, 0.06).g;
      ice *= smoothstep(-0.19, 0.33, streak * 0.79 + cells.g * 0.46 + banks.r * 0.32);
    }
    return vec3(cover, convection, ice);
  }

  float cloudTransmission(vec3 d, vec3 localSun, float layer, float time, float seed, float coverage, float footprint) {
    float sunHeight = max(0.0, dot(localSun, d));
    float offset = sqrt(sunHeight * sunHeight + layer * (2.0 + layer)) - sunHeight;
    vec3 shadowDir = normalize(d + localSun * offset);
    vec3 weather = cloudWeather(windRotation(shadowDir, time), seed * 0.25, coverage, footprint, time);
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
`;function go(o){let e=o.atmosphere,t=Aa(e.enabled,e.surfacePressureAtm,e.height,o.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:o.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new N.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new N.Vector3(...t.horizonColor)},uRayleighColor:{value:new N.Vector3(...e.rayleighColor)},uMieColor:{value:new N.Vector3(...e.mieColor)}}}var yo=`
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
`,Cs=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function ks(o,e){let t=pa(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel),a=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:o.biome==="metallic_asteroid"?12:11;return new N.ShaderMaterial({uniforms:{uSunDir:{value:new N.Vector3(1,0,0)},uSunColor:{value:new N.Color(16774370)},uPlanetCenter:{value:new N.Vector3},uPatchOrigin:{value:new N.Vector3},uPatchWorldOrigin:{value:new N.Vector3},...go(o),uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uTerrainSeed:{value:o.terrain.seed>>>0},uRidgeSharpness:{value:o.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new N.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new N.Vector3(...o.terrain.lowColor)},uMidColor:{value:new N.Vector3(...o.terrain.midColor)},uHighColor:{value:new N.Vector3(...o.terrain.highColor)},uPeakColor:{value:new N.Vector3(...o.terrain.peakColor)},uRoughnessBase:{value:o.terrain.roughnessBase},uCoreColor:{value:new N.Vector3(...o.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:o.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new N.Vector3(0,1,0)},uDiscardUAxis:{value:new N.Vector3(1,0,0)},uDiscardVAxis:{value:new N.Vector3(0,0,1)},uDiscardCenterUV:{value:new N.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new N.Vector3(...e.detailMeans.grass)},uRockMean:{value:new N.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new N.Vector3(...e.detailMeans.soil)},uSandMean:{value:new N.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new N.Matrix3},uInvBodyMat:{value:new N.Matrix3}},vertexShader:`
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
        ${Cs}
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${kt}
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
      ${yo}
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

      ${kt}
      ${ss}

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

      ${Cs}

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
          vec3 weather = cloudWeather(windRotation(cloudDir, uTime), uSeed * 0.25, uCloudCoverage, 0.002, uTime);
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
    `,toneMapped:!1})}function As(o){return new N.ShaderMaterial({uniforms:{uPlanetCenter:{value:new N.Vector3},uSunDir:{value:new N.Vector3(1,0,0)},...go(o)},vertexShader:`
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

      ${kt}
      ${yo}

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
    `,transparent:!0,depthWrite:!1,side:N.BackSide,blending:N.CustomBlending,blendEquation:N.AddEquation,blendSrc:N.OneFactor,blendDst:N.OneMinusSrcAlphaFactor,toneMapped:!1})}function Ps(o,e){let t=pa(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new N.ShaderMaterial({uniforms:{uSunDir:{value:new N.Vector3(1,0,0)},uPlanetCenter:{value:new N.Vector3},...go(o),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new N.Vector3(...o.atmosphere.cloudTint)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new N.Matrix3}},vertexShader:`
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

      ${kt}

      ${yo}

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
        // Local wind (~60 m/s) advects the billows and boils them so close-up clouds visibly flow.
        vec3 cell = OCT_ROT * (p + vec3(0.045, 0.004, 0.028) * uTime) * (1.25 / (uCloudTopAlt - uCloudBaseAlt)) + uSeed + vec3(0.0, 0.004, 0.0) * uTime;
        vec4 low = cloudNoiseT(cell, 1.25 * footprint, uTime, 0.12);
        float convection = weather.y;
        float top = 0.42 + 0.21 * weather.x + 0.37 * convection;
        float base = smoothstep(0.0, 0.24, h + low.g * 0.11);
        float crown = 1.0 - smoothstep(0.23, top, h + low.b * (0.07 + 0.18 * convection));
        float variation = mix(0.32, 1.0, convection) * (1.0 - 0.33 * smoothstep(0.04, 0.4, footprint));
        float shape = weather.x * 0.74 + (low.a * 0.38 + low.r * 0.32) * variation - 0.87 * (1.0 - base * crown);
        if (shape > -0.18 && footprint < 0.34) {
          vec3 q = OCT_ROT * cell * 3.3 + low.xyz * 0.85;
          vec4 detail = cloudNoiseT(q, footprint * 4.2, uTime, 0.25);
          shape += (detail.a * 0.35 + detail.b * 0.24) * variation * (1.0 - smoothstep(0.06, 0.34, footprint));
          if (footprint < 0.12) {
            vec4 fine = cloudNoiseT(OCT_ROT * q * 3.6 + detail.xyz, footprint * 15.0, uTime, 0.45);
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
          vec3 weather = cloudWeather(up, uSeed, uCoverage, 1.5 * filterKm / radius, uTime);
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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,toneMapped:!1})}function bo(o){return new N.ShaderMaterial({uniforms:{uSunDir:{value:new N.Vector3(1,0,0)},uPlanetCenter:{value:new N.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new N.Color(o.rings.colorInner)},uColorOuter:{value:new N.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity},uPass:{value:0}},vertexShader:`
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
      uniform float uPass;

      varying vec3 vWorldPos;
      varying float vRadialDist;

      ${kt}

      void main() {
        #include <logdepthbuf_fragment>

        // Split the ring around the planet's view plane so the far half is drawn
        // before atmosphere/clouds and the near half after them.
        float frontSign = dot(vWorldPos - uPlanetCenter, cameraPosition - uPlanetCenter);
        if ((uPass > 0.5) != (frontSign > 0.0)) discard;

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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,toneMapped:!1})}function Pa(o){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new N.Color(o.colorHex)},uCoronaColor:{value:new N.Color(o.coronaColorHex)}},vertexShader:`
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

      ${kt}

      // Animated 3D cellular distance: bright convection cells separated by dark intergranular lanes
      float granules(vec3 p, float t) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        float d = 1.5;
        for (int z = -1; z <= 1; z++) {
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec3 g = vec3(float(x), float(y), float(z));
              vec3 o = hash33(i + g);
              o = 0.5 + 0.5 * sin(t + 6.2831 * o);
              d = min(d, length(g + o - f));
            }
          }
        }
        return d;
      }

      void main() {
        #include <logdepthbuf_fragment>
        vec3 dir = normalize(vLocalDir);
        float mu = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);

        // Slow rotation so the surface boils and drifts rather than sitting still
        float spin = uTime * 0.012;
        float cs = cos(spin);
        float sn = sin(spin);
        vec3 q = vec3(dir.x * cs - dir.z * sn, dir.y, dir.x * sn + dir.z * cs);

        float cellsFine = granules(q * 34.0, uTime * 0.55);
        float cellsMid = granules(q * 11.0 + 3.7, uTime * 0.22);
        float lanes = smoothstep(0.30, 0.95, cellsFine);
        float meso = smoothstep(0.35, 1.0, cellsMid);
        float turb = fbm3(q * 6.0 + vec3(0.0, uTime * 0.03, 0.0));
        float surf = 1.0 - 0.30 * lanes - 0.16 * meso + 0.10 * turb;

        // Sunspots: dark umbra + lighter penumbra, confined to the active latitude bands
        float band = 1.0 - smoothstep(0.30, 0.62, abs(dir.y));
        float spotNoise = fbm3(q * 2.7 + 9.1);
        float penumbra = smoothstep(0.17, 0.27, spotNoise) * band;
        float umbra = smoothstep(0.27, 0.36, spotNoise) * band;
        surf *= 1.0 - 0.38 * penumbra - 0.42 * umbra;

        // Faculae: bright plage patches that stand out toward the limb
        float plage = smoothstep(0.10, 0.30, fbm3(q * 4.3 - 5.0)) * (1.0 - mu) * band;
        surf += 0.50 * plage;

        // Limb darkening is stronger in blue, so the rim drifts orange-red like the real photosphere
        vec3 darkening = vec3(0.50, 0.72, 0.95);
        vec3 limbLaw = clamp(vec3(1.0) - darkening * (1.0 - mu), 0.04, 1.0);

        vec3 hot = mix(uCoreColor, vec3(1.0, 0.97, 0.90), 0.45);
        vec3 cool = mix(uCoronaColor, uCoreColor, 0.4) * vec3(1.0, 0.80, 0.55);
        vec3 tint = mix(cool, hot, pow(mu, 0.55));
        vec3 hdr = tint * limbLaw * surf * 4.6;

        // Photographic exposure curve keeps the cell structure readable instead of clipping to flat white
        vec3 col = vec3(1.0) - exp(-hdr);
        gl_FragColor = vec4(col, 1.0);
      }
    `,toneMapped:!1})}function Ra(o,e=4.75){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uHalfSize:{value:e},uCoreColor:{value:new N.Color(o.colorHex)},uCoronaColor:{value:new N.Color(o.coronaColorHex)}},vertexShader:`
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
      uniform float uHalfSize;
      uniform vec3 uCoreColor;
      uniform vec3 uCoronaColor;
      varying vec2 vUv;

      ${kt}

      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        // Distance from the star centre in stellar radii (1.0 = photosphere edge)
        float s = max(r * uHalfSize, 1.0);
        float e = s - 1.0;
        vec2 dirXY = p / max(r, 1e-4);

        // Angular noise sampled on a circle so it wraps without a seam
        float n1 = vnoise(vec3(dirXY * 2.4, uTime * 0.035));
        float n2 = vnoise(vec3(dirXY * 6.5 + 3.0, uTime * 0.06));
        float n3 = vnoise(vec3(dirXY * 15.0 - 7.0, uTime * 0.09));

        // Thin pink chromosphere hugging the limb, ragged with spicules
        float spic = 0.65 + 0.55 * n3 + 0.35 * n2;
        float chromo = exp(-e * 26.0 / max(spic, 0.25)) * 1.25;
        vec3 chromoCol = vec3(1.0, 0.38, 0.30);

        // Bright inner corona that follows roughly an inverse-cube falloff from the limb
        float inner = pow(1.0 / s, 3.1) * 1.35;

        // Streamers: long radial plumes whose length and brightness vary around the disc
        float streamerMask = pow(clamp(0.5 + 1.15 * n1 + 0.45 * n2, 0.0, 1.0), 2.2);
        float streamers = streamerMask * pow(1.0 / s, 1.35) * 0.55;

        // Faint, very wide scattered haze
        float haze = pow(1.0 / s, 1.9) * 0.10;

        vec3 col = chromoCol * chromo + uCoreColor * inner + uCoronaColor * (streamers + haze);
        // Fade to nothing at the quad border so the billboard edge is never visible
        col *= 1.0 - smoothstep(0.55, 1.0, r);
        gl_FragColor = vec4(col, 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:N.AdditiveBlending,toneMapped:!1})}function Rs(o,e,t){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:t*2.4},uThrottle:{value:0},uPressure:{value:0},uHyper:{value:0},uAmount:{value:0},uLength:{value:1},uEngineCore:{value:new N.Color(o)},uEngineOuter:{value:new N.Color(e)},uCoreColor:{value:new N.Color(o)},uOuterColor:{value:new N.Color(e)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vEntry;
      varying vec3 vRay;
      uniform float uLength;
      void main() {
        vEntry = position * vec3(4.8, 4.8, uLength);
        vec4 mv = modelViewMatrix * vec4(vEntry, 1.0);
        // Uniform scale: the transpose rotates the sight line back into nozzle space.
        vRay = mv.xyz * mat3(modelViewMatrix);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${kt}
      varying vec3 vEntry;
      varying vec3 vRay;
      uniform float uLength;
      uniform float uTime;
      uniform float uPhase;
      uniform float uThrottle;
      uniform float uPressure;
      uniform float uHyper;
      uniform float uAmount;
      uniform vec3 uEngineCore;
      uniform vec3 uEngineOuter;
      uniform vec3 uCoreColor;
      uniform vec3 uOuterColor;

      void main() {
        #include <logdepthbuf_fragment>
        float power = 0.42 * uThrottle + 0.64 * uAmount;
        if (power < 0.005) discard;
        vec3 ray = normalize(vRay);
        vec3 bounds = vec3(2.4, 2.4, 0.5 * uLength);
        vec3 centered = vEntry - vec3(0.0, 0.0, bounds.z);
        vec3 exits = (bounds - sign(ray) * centered) / max(abs(ray), vec3(1e-6));
        float ds = min(min(exits.x, exits.y), exits.z) / 16.0;
        float pressure = clamp(uPressure, 0.0, 1.0);
        float flow = uTime * 9.0 + uPhase;
        vec3 energy = vec3(0.0);
        for (int i = 0; i < 16; i++) {
          vec3 p = vEntry + ray * ((float(i) + 0.5) * ds);
          float t = p.z / uLength;
          float breakup = smoothstep(0.05, 0.88, t);
          float eddy = vnoise(vec3(p.xy * 2.2, p.z * 0.52 - flow));
          // Atmospheric confinement produces standing shock cells; vacuum lets the jet expand.
          float cell = cos(p.z * (1.9 + 0.8 * pressure) + t * t * 4.0);
          float shock = (0.23 + 0.77 * pressure) * (1.0 - t);
          float radius = 0.68 + (0.28 - 0.26 * pressure - 0.18 * uHyper) * smoothstep(0.0, 0.3, t);
          radius *= (1.0 - 0.25 * cell * shock) * (1.0 - 0.48 * breakup);
          radius *= 1.0 + eddy * breakup * 0.65;
          float r2 = dot(p.xy, p.xy) / (radius * radius);
          float fade = 1.0 - smoothstep(0.04, 1.0, t - eddy * t * (1.0 - t));
          float core = exp(-r2 * 8.0) * (1.0 + shock * cell) * (1.0 - t);
          core *= 1.0 + 0.7 * uAmount * pow(max(cell, 0.0), 4.0);
          float jet = exp(-r2 * 2.1) * max(0.0, 0.8 + eddy * (0.32 + breakup));
          float veil = exp(-r2 * 0.56) * (1.0 - smoothstep(1.7, 2.4, length(p.xy)));
          energy += vec3(core, jet, veil) * fade;
        }
        vec3 hot = mix(uEngineCore, uCoreColor, uAmount * 0.72);
        vec3 jet = mix(uEngineOuter, uOuterColor * vec3(1.0, 0.92, 0.36), uAmount);
        vec3 edge = mix(uEngineOuter, uOuterColor * vec3(1.0, 0.38, 0.1), 0.58 * uAmount);
        edge = mix(edge, vec3(0.07, 0.23, 1.0), uHyper);
        jet = mix(jet, vec3(0.03, 0.55, 1.0), uHyper);
        vec3 light = hot * energy.x * 2.4 + jet * energy.y * 1.02 + edge * energy.z * 0.16;
        // Compress the longer sight lines in chase view without washing out the coloured sheath.
        gl_FragColor = vec4(1.0 - exp(-light * ds * power), 1.0);
      }
    `,transparent:!0,depthWrite:!1,blending:N.AdditiveBlending,toneMapped:!1})}function Ts(o){let e=Math.max(1e3,Math.min(4e4,o))/100,t=n=>Math.max(0,Math.min(255,n)),a,s,i;return e<=66?(a=255,s=99.4708025861*Math.log(e)-161.1195681661,i=e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307):(a=329.698727446*Math.pow(e-60,-.1332047592),s=288.1221695283*Math.pow(e-60,-.0755148492),i=255),[t(a)/255,t(s)/255,t(i)/255]}var qi=26e3;function Wi(o){let e=Math.max(0,Math.min(1,Math.log10(1+Math.max(0,o))/Math.log10(1+qi)));return 1800+18e3*Math.pow(e,.9)}function Bs(o,e){let t=Wi(e),a=Math.max(1200,t*.55);return o.uniforms.uCoreColor.value.setRGB(...Ts(t),N.SRGBColorSpace),o.uniforms.uOuterColor.value.setRGB(...Ts(a),N.SRGBColorSpace),t}function Is(){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function Fs(){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${kt}

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.65, 0.0, 1.35);
        if (power < 0.01) discard;

        // Cylindrical coords: vUv.y = 0 (far forward nose) -> 1 (aft behind camera)
        float z = vUv.y;
        float angle = vUv.x * PI2 + 0.12 * z + 0.035 * uTime;
        vec2 ring = vec2(cos(angle), sin(angle));
        float flow = z - 0.54 * uTime;
        float swell = vnoise(vec3(ring * 3.0, flow * 2.6));
        float current = vnoise(vec3(ring * 11.0, flow * 5.0));
        float lane = angle + 0.035 * swell + 0.012 * current;
        float ribbons = pow(0.5 + 0.5 * cos(13.0 * lane + sin(5.0 * lane)), 4.0);
        float threads = pow(0.5 + 0.5 * cos(71.0 * lane + 2.0 * sin(9.0 * lane)), 9.0);
        float crest = pow(0.5 + 0.5 * cos(12.0 * flow + 1.4 * swell), 5.0);
        float grazing = 1.0 - abs(dot(normalize(vNormal), normalize(vViewDir)));
        float envelope = smoothstep(0.04, 0.56, z) * (1.0 - smoothstep(0.78, 1.0, z));
        float shimmer = clamp(0.48 + current + 0.32 * swell, 0.0, 1.0);
        vec3 veil = mix(vec3(0.32, 0.10, 0.9), vec3(0.02, 0.67, 1.0), 0.5 + 0.5 * sin(4.0 * angle + swell));
        vec3 col = veil * (0.06 + 0.42 * ribbons + 0.22 * threads) * shimmer;
        col += vec3(0.18, 0.72, 1.0) * (0.04 + ribbons * threads * 0.58) * crest;
        gl_FragColor = vec4(col, power * envelope * (0.52 + 0.48 * grazing));
      }
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function Ls(){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${kt}

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.45, 0.0, 1.25);
        if (power < 0.01) discard;

        float angle = vUv.x * PI2 - vUv.y * 0.32 - uTime * 0.024;
        float zFlow = vUv.y * 4.4 - uTime * 1.38;

        vec3 p1 = vec3(cos(angle) * 1.45, sin(angle) * 1.45, zFlow);
        float warp = fbm3(p1);
        vec3 p2 = vec3(cos(angle + warp * 0.35) * 2.1, sin(angle + warp * 0.35) * 2.1, zFlow * 1.35);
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

        float edgeFade = smoothstep(0.0, 0.38, vUv.y) * (1.0 - smoothstep(0.66, 1.0, vUv.y));
        float alpha = clamp((0.09 + fineCaustics * 0.48) * edgeFade * min(1.0, power) * 0.72, 0.0, 0.68);
        if (alpha < 0.004) discard;

        col = acesFilmic(col * (1.15 + uBurst * 0.45));
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:N.BackSide,blending:N.AdditiveBlending,toneMapped:!1})}function Ds(){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function Vs(){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:N.AdditiveBlending,toneMapped:!1})}function Es(){return new N.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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

        float d = r - ringCenter;
        float crest = exp(-d * d * 2700.0);
        float fringe = exp(-abs(d + 0.018) * 25.0);
        vec3 col = vec3(0.52, 0.94, 1.0) * crest + vec3(0.33, 0.21, 0.92) * fringe * 0.72;
        gl_FragColor = vec4(col, ripple * uOpacity * 0.84);
      }
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function _s(){return new N.ShaderMaterial({uniforms:{uTravel:{value:0},uLength:{value:0},uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float uTravel;
      uniform float uLength;
      attribute vec4 aPath;
      attribute vec3 aStyle;
      attribute vec3 aTint;
      varying vec3 vStreak;
      varying vec3 vColor;
      varying float vGain;
      void main() {
        float cycle = aPath.z + uTravel * aPath.w;
        float phase = fract(cycle);
        float angle = aPath.x + floor(cycle) * 2.399963;
        vec2 offset = vec2(cos(angle), sin(angle)) * aPath.y;
        float tail = 0.5 - position.y;
        float z = mix(-0.36, 0.18, phase) - tail * uLength * aStyle.y;
        vec4 mvPosition = modelViewMatrix * vec4(offset, z, 1.0);
        // Face each streak toward the camera without a second intersecting blade.
        vec3 side = cross(modelViewMatrix[2].xyz, mvPosition.xyz);
        side /= max(1e-6, length(side));
        float width = (aStyle.x + 0.004 * abs(mvPosition.z)) * (1.0 - 0.5 * tail);
        mvPosition.xyz += side * position.x * width;
        vStreak = vec3(position.x * 2.0 * width, tail, width);
        vColor = aTint;
        vGain = aStyle.z * smoothstep(0.0, 0.24, phase) * (1.0 - smoothstep(0.78, 1.0, phase));
        gl_Position = projectionMatrix * mvPosition;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uOpacity;
      uniform float uBurst;
      varying vec3 vStreak;
      varying vec3 vColor;
      varying float vGain;
      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.01) discard;

        float t = vStreak.y;
        float x = vStreak.x / vStreak.z;
        float r2 = x * x;
        float tip = exp(-t * 11.0);
        // Filter subpixel cores to avoid sparkling as distant streaks accelerate.
        float filterWidth = fwidth(x);
        float spread = 1.0 + 1.8 * filterWidth * filterWidth;
        float beam = exp(-r2 * 14.0 / spread) * inversesqrt(spread);
        float glow = exp(-r2 * 3.2) * (1.0 - r2);
        float fade = smoothstep(0.0, 0.035, t) * (1.0 - smoothstep(0.06, 1.0, t));
        vec3 hot = mix(vColor, vec3(0.9, 0.97, 1.0), 0.23 + 0.72 * tip);
        vec3 col = hot * beam * (1.1 + tip) + vColor * glow * (0.38 + 0.45 * tip);
        gl_FragColor = vec4(col * (1.0 + 0.45 * uBurst), fade * vGain * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function zs(o){let e=o.radius*1.48,t=o.radius*5.8;return new N.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new N.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new N.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${kt}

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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function Gs(o){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new N.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new N.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${kt}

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
    `,transparent:!0,depthWrite:!1,blending:N.AdditiveBlending,toneMapped:!1})}function Mo(o){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new N.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}function Ns(o){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new N.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:N.FrontSide,blending:N.AdditiveBlending,toneMapped:!1})}function xo(o,e=.78){return new N.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new N.Color(o)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:N.DoubleSide,blending:N.AdditiveBlending,toneMapped:!1})}var dt=globalThis.THREE;function Ki(o){let e=new dt.InstancedBufferGeometry,t=new dt.PlaneGeometry;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.instanceCount=o;let a=new dt.InstancedBufferAttribute(new Float32Array(o*4),4),s=new dt.InstancedBufferAttribute(new Float32Array(o*3),3),i=new dt.InstancedBufferAttribute(new Float32Array(o*3),3),n=["#65eeff","#52bdff","#7a92ff","#ac80ff","#ffc481","#defaff"].map(r=>new dt.Color(r));for(let r=0;r<o;r++){let l=Math.random()**3,c=.014+.105*Math.random()**1.35,h=.65+.65*Math.random()+.38*l;a.setXYZW(r,r*2.399963,c,Math.random(),h),s.setXYZ(r,42e-5+81e-5*l,(.42+.85*Math.random())*h,.38+.62*l);let u=Math.random(),d=n[u<.28?0:u<.52?1:u<.7?2:u<.82?3:u<.87?4:5];i.setXYZ(r,d.r,d.g,d.b)}return e.setAttribute("aPath",a),e.setAttribute("aStyle",s),e.setAttribute("aTint",i),e}function ji(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,n=-.0135+s*.0255;o.push(new dt.Vector2(i,n))}let t=new dt.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Ba=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;travel=0;jumpBurst=0;constructor(){this.group=new dt.Group,this.group.visible=!1;let e=new dt.CylinderGeometry(.036,.125,.46,64,12,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=Ls(),this.outerTunnelMesh=new dt.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new dt.CylinderGeometry(.017,.056,.38,64,12,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=Fs(),this.innerTunnelMesh=new dt.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=ji();this.bowShockMat=Ds(),this.bowShockMesh=new dt.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new dt.PlaneGeometry(.145,.145);this.apertureMat=Vs(),this.apertureMesh=new dt.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new dt.PlaneGeometry(.088,.088);this.shockwaveMat=Es(),this.shockwaveMesh=new dt.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=Ki(420);this.spearMat=_s(),this.spearsMesh=new dt.Mesh(n,this.spearMat),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!i||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=ka(t,this.jumpBurst);this.travel+=a*(.18+1.24*t**1.4+.85*this.jumpBurst),this.outerTunnelMat.uniforms.uTime.value=this.travel,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=this.travel,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let h=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;this.spearMat.uniforms.uTravel.value=this.travel,this.spearMat.uniforms.uLength.value=.004+r.spearLengthScale*.128,this.spearMat.uniforms.uOpacity.value=Math.min(1,t**.85*.9+this.jumpBurst*.62),this.spearMat.uniforms.uBurst.value=this.jumpBurst}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var pt=globalThis.THREE,Rt=640,Yi=1/120,wo=4.5,Fa=[.004,.008,.012,.018,.026,.04,.065,.1,.2],Hs=Rt+1+Fa.length,Qi=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec4 aData;
  attribute float aDrive;
  varying vec4 vData;
  varying float vDrive;
  void main() {
    vData = aData;
    vDrive = aDrive;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Xi=`
  #include <common>
  #include <logdepthbuf_pars_fragment>
  uniform float uTime;
  uniform float uPhase;
  varying vec4 vData;
  varying float vDrive;
  void main() {
    #include <logdepthbuf_fragment>
    // Interpolating the signed distance and width separately keeps a tapered strip symmetric.
    float x = vData.x / vData.y;
    float km = vData.z;
    float life = clamp(vData.w, 0.0, 1.0);
    float age = 1.0 - life;
    float join = smoothstep(0.003, 0.014, km);
    float farWake = smoothstep(0.025, 0.22, km);
    float flow = log2(1.0 + 90.0 * km) * 5.0 - uTime * 13.0 + uPhase;
    float drift = sin(flow) * 0.65 + sin(1.72 * flow + 2.0) * 0.35;
    float r = abs(x);
    float core = exp(-x * x * mix(140.0, 230.0, age));
    float sheath = exp(-x * x * 23.0);
    float halo = exp(-x * x * 3.4) * (1.0 - smoothstep(0.65, 1.0, r));
    float strand = r - (0.24 + 0.055 * drift + 0.025 * sin(flow * 0.7 + x * 9.0));
    float filaments = exp(-strand * strand * 480.0) * (0.6 + 0.4 * sin(flow + x * 7.0));
    vec3 axis = mix(vec3(0.12, 0.36, 1.0), vec3(0.78, 0.96, 1.0), life);
    vec3 ions = mix(vec3(0.33, 0.10, 0.85), vec3(0.02, 0.58, 1.0), life);
    vec3 light = axis * core * (0.86 + 0.09 * drift) * life;
    light += ions * (0.36 * sheath + 0.37 * filaments);
    light += vec3(0.11, 0.16, 1.0) * halo * 0.19;
    // Distant nozzle traces visually merge, so ease off the additive gain.
    float gain = join * life * life * smoothstep(0.05, 0.88, vDrive) * (1.0 - 0.58 * farWake);
    gl_FragColor = vec4(light * gain, 1.0);
  }
`,Ht=new pt.Vector3,So=new pt.Vector3,ma=new pt.Vector3,Os=new pt.Vector3,Zi=new pt.Vector3,Co=new pt.Vector3,$s=new pt.Vector3,Ia=new pt.Vector3,La=class{group=new pt.Group;geometry=new pt.BufferGeometry;samplesKm=new Float64Array(Rt*3);sampleTimeS=new Float64Array(Rt);sampleDrive=new Float32Array(Rt);start=0;count=0;lastEmitS=-1/0;wasEmitting=!1;constructor(e){for(let[s,i]of[["position",3],["aData",4],["aDrive",1]]){let n=new pt.BufferAttribute(new Float32Array(Hs*2*i),i);this.geometry.setAttribute(s,n.setUsage(pt.DynamicDrawUsage))}let t=[];for(let s=0;s<(Hs-1)*2;s+=2)t.push(s,s+1,s+2,s+1,s+3,s+2);this.geometry.setIndex(t),this.material=new pt.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:e*2.4}},vertexShader:Qi,fragmentShader:Xi,transparent:!0,depthWrite:!1,side:pt.DoubleSide,forceSinglePass:!0,blending:pt.AdditiveBlending,toneMapped:!1});let a=new pt.Mesh(this.geometry,this.material);a.frustumCulled=!1,a.renderOrder=805,this.group.add(a),this.clear()}clear(){this.start=0,this.count=0,this.lastEmitS=-1/0,this.wasEmitting=!1,this.geometry.setDrawRange(0,0),this.group.visible=!1}shift(e,t,a){if(!(e===0&&t===0&&a===0))for(let s=0;s<this.count;s++){let i=(this.start+s)%Rt*3;this.samplesKm[i]+=e,this.samplesKm[i+1]+=t,this.samplesKm[i+2]+=a}}emit(e,t,a){let s=(this.start+this.count)%Rt;this.count<Rt?this.count++:this.start=(this.start+1)%Rt,this.samplesKm.set(e,s*3),this.sampleTimeS[s]=t,this.sampleDrive[s]=a,this.lastEmitS=t}putPair(e,t,a,s,i,n){let r=Math.max(.0022,t.distanceTo(n)*.026)*(1+.7*(1-s)),{position:l,aData:c,aDrive:h}=this.geometry.attributes;for(let u=0;u<2;u++){let d=e*2+u,p=u===0?r:-r;Ia.copy(t).addScaledVector(Os,p),l.setXYZ(d,Ia.x,Ia.y,Ia.z),c.setXYZW(d,p,r,a,s),h.setX(d,i)}}update({nowS:e,shipPosKm:t,emitPosKm:a,emitting:s,drive:i,cameraPos:n,visible:r,frameShiftKm:l}){for(s&&!this.wasEmitting&&this.clear(),this.wasEmitting=s,l&&this.shift(...l),s&&e-this.lastEmitS>=Yi&&this.emit(a,e,i);this.count&&e-this.sampleTimeS[this.start]>wo;)this.start=(this.start+1)%Rt,this.count--;if(this.group.visible=!1,!r||!this.count)return;let c=(this.start+this.count-1)%Rt;if(s?Ht.fromArray(a):Ht.fromArray(this.samplesKm,c*3),ma.fromArray(this.samplesKm,this.start*3).sub(Ht),ma.lengthSq()<1e-20)return;ma.normalize(),Co.fromArray(t),Ht.sub(Co),Os.crossVectors(ma,Zi.subVectors(n,Ht)).normalize();let h=s?1:1-(e-this.lastEmitS)/wo,u=s?i:this.sampleDrive[c];this.putPair(0,Ht,0,h,u,n);let d=1,p=0,v=0;for(let m=this.count-1;m>=0;m--){let y=(this.start+m)%Rt;So.fromArray(this.samplesKm,y*3).sub(Co);let C=So.distanceTo(Ht);if(C<=v)continue;let T=1-(e-this.sampleTimeS[y])/wo;for(;p<Fa.length&&Fa[p]<C;){let S=Fa[p++];S<=v||($s.copy(Ht).addScaledVector(ma,S),this.putPair(d++,$s,S,pt.MathUtils.lerp(h,T,S/C),pt.MathUtils.lerp(u,this.sampleDrive[y],S/C),n))}this.putPair(d++,So,C,T,this.sampleDrive[y],n),v=C}this.material.uniforms.uTime.value=e,this.geometry.setDrawRange(0,(d-1)*6);for(let m of Object.values(this.geometry.attributes))m.needsUpdate=!0;this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var ft=globalThis.THREE,To=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ji=`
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
`,er=`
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
`,tr=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,Da=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new ft.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new ft.Mesh(new ft.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new ft.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new ft.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new ft.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:To,fragmentShader:Ji}),this.blurMat=new ft.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new ft.Vector2}},vertexShader:To,fragmentShader:er}),this.compMat=new ft.ShaderMaterial({...i,blending:ft.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:To,fragmentShader:tr})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:ft.LinearFilter,magFilter:ft.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new ft.FramebufferTexture(this.width,this.height),this.halfA=new ft.WebGLRenderTarget(s,i,a),this.halfB=new ft.WebGLRenderTarget(s,i,a),this.quarterA=new ft.WebGLRenderTarget(n,r,a),this.quarterB=new ft.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var Dt=globalThis.THREE,ar=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,or=`
  precision highp float;
  uniform vec2 uSun;        // sun position in aspect-corrected screen space (y in -1..1)
  uniform float uAspect;
  uniform float uIntensity;
  uniform float uTime;
  uniform float uRot;
  uniform float uSize;      // apparent sun radius in half-screen-heights
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  vec3 spectrum(float t) {
    return 0.5 + 0.5 * cos(6.2831853 * (t + vec3(0.0, 0.33, 0.67)));
  }
  float hexSdf(vec2 p, float r) {
    p = abs(p);
    return max(dot(p, vec2(0.8660254, 0.5)), p.y) - r;
  }
  // Soft hexagonal aperture image, brighter toward its rim like a real internal reflection
  float ghost(vec2 p, vec2 pos, float radius, float rot) {
    vec2 q = p - pos;
    float c = cos(rot);
    float s = sin(rot);
    q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    float d = hexSdf(q, radius);
    float body = 1.0 - smoothstep(-0.004, 0.012, d);
    float rim = smoothstep(-radius * 0.55, 0.0, d);
    return body * (0.22 + 0.78 * rim);
  }

  void main() {
    vec2 p = (vUv * 2.0 - 1.0) * vec2(uAspect, 1.0);
    vec2 d = p - uSun;
    float r = length(d);
    float ang = atan(d.y, d.x) - uRot;
    float sunDist = length(uSun);

    // Scale lengths with the sun's apparent size so a distant star flares less than a close one
    float L = 0.10 + uSize * 1.3;

    // --- veiling glare: tight hot core, broad scatter, very wide faint haze
    // Glare is an in-lens effect, so it is added over the disc too and washes out its surface
    vec3 glare = uColor * (0.34 / (1.0 + pow(r / L, 2.0))
                         + 0.040 / (1.0 + pow(r / (L * 3.0), 2.0))
                         + 0.010 * exp(-r * 0.9));
    // Dust and smudges on the lens make the scatter uneven
    float dust = 0.85 + 0.25 * vnoise2(p * 5.0 + 3.1) * (0.6 + 0.4 * vnoise2(p * 17.0));
    glare *= mix(1.0, dust, smoothstep(L * 1.2, L * 5.0, r));

    // --- diffraction spikes from a six-blade aperture, with fine radial scatter streaks
    float rays = pow(abs(cos(ang * 3.0)), 260.0);
    float raysSoft = pow(abs(cos(ang * 3.0)), 24.0) * 0.10;
    float spikeLen = 0.55 + uSize * 2.4;
    float spikeFall = exp(-r / spikeLen) / (1.0 + r * 5.0);
    vec3 spikeCol = mix(uColor, spectrum(r * 1.4 + 0.1), 0.38);
    vec3 spikes = spikeCol * (rays * 1.05 + raysSoft) * spikeFall * 0.95;

    float eyelash = pow(vnoise2(vec2(ang * 34.0, 1.7)), 3.0) * pow(vnoise2(vec2(ang * 9.0 + 5.0, uTime * 0.05)), 1.5);
    vec3 lashes = uColor * eyelash * exp(-r * 1.9) * 0.55 / (1.0 + r * 3.0);

    // --- wide anamorphic streak, slightly cool as from coated lens elements
    float streak = exp(-abs(d.y) * 70.0) * exp(-abs(d.x) * 1.15);
    vec3 anamorphic = mix(uColor, vec3(0.45, 0.65, 1.0), 0.65) * streak * 0.20;

    // --- dispersed ring halo (centred on the frame, strongest on the sun side)
    float rc = length(p);
    float ringR = 0.62 + uSize * 0.3;
    float ringW = 0.05;
    float ring = exp(-pow((rc - ringR) / ringW, 2.0));
    float towardSun = pow(clamp(dot(normalize(p + 1e-5), normalize(uSun + 1e-5)), 0.0, 1.0), 2.5);
    vec3 halo = spectrum((rc - ringR) * 5.0 + 0.55) * ring * towardSun * 0.13 * smoothstep(0.1, 0.5, sunDist);

    // --- internal reflection ghosts mirrored through the optical centre
    float edgeBoost = 0.35 + 0.65 * smoothstep(0.0, 0.55, sunDist);
    vec3 ghosts = vec3(0.0);
    ghosts += vec3(0.45, 0.65, 1.00) * ghost(p, uSun * -0.28, 0.095, 0.1) * 0.15;
    ghosts += vec3(0.55, 1.00, 0.65) * ghost(p, uSun * -0.62, 0.055, 0.4) * 0.17;
    ghosts += vec3(1.00, 0.70, 0.35) * ghost(p, uSun * 0.38, 0.150, 0.0) * 0.07;
    ghosts += vec3(1.00, 0.45, 0.85) * ghost(p, uSun * -1.12, 0.085, 0.9) * 0.13;
    ghosts += vec3(0.40, 0.90, 1.00) * ghost(p, uSun * 1.70, 0.210, 0.3) * 0.05;
    ghosts += vec3(1.00, 0.85, 0.50) * ghost(p, uSun * -1.65, 0.045, 0.7) * 0.15;
    // Cheap chromatic fringing on the biggest ghost
    ghosts += vec3(1.0, 0.2, 0.1) * ghost(p, uSun * 0.38, 0.157, 0.0) * 0.015;
    ghosts *= edgeBoost;

    vec3 col = glare + spikes + lashes + anamorphic + halo + ghosts;
    col *= uIntensity;
    // Soft shoulder so stacked contributions never hard-clip the already-bright frame
    col = 1.0 - exp(-col * 1.25);
    gl_FragColor = vec4(col, 1.0);
  }
`,Va=class{constructor(e){this.renderer=e,this.camera=new Dt.OrthographicCamera(-1,1,1,-1,0,1),this.material=new Dt.ShaderMaterial({uniforms:{uSun:{value:new Dt.Vector2},uAspect:{value:1},uIntensity:{value:0},uTime:{value:0},uRot:{value:.2},uSize:{value:.1},uColor:{value:new Dt.Color(1,.95,.85)}},vertexShader:ar,fragmentShader:or,depthTest:!1,depthWrite:!1,transparent:!0,blending:Dt.AdditiveBlending,toneMapped:!1}),this.quad=new Dt.Mesh(new Dt.PlaneGeometry(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new Dt.Scene,this.scene.add(this.quad),this.intensity=0,this._size=new Dt.Vector2}update({ndcX:e,ndcY:t,intensity:a,size:s,color:i,time:n}){let r=this.material.uniforms;this.renderer.getDrawingBufferSize(this._size);let l=this._size.x/Math.max(1,this._size.y);r.uAspect.value=l,r.uSun.value.set(e*l,t),r.uRot.value=.2+e*.12,r.uSize.value=Math.min(.6,Math.max(0,s)),r.uColor.value.copy(i),r.uTime.value=n,this.intensity=a,r.uIntensity.value=a}render(){if(this.intensity<.003)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(t),e.autoClear=a}dispose(){this.material.dispose(),this.quad.geometry.dispose()}};var le=globalThis.THREE,Ea=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new le.Group,this.group.rotation.z=.16;let t=new le.SphereGeometry(e.radius,64,48),a=new le.MeshBasicMaterial({color:0,toneMapped:!1}),s=new le.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new le.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=zs(e),this.diskMesh=new le.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new le.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new le.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new le.PlaneGeometry(r,r);this.lensMat=Gs(e),this.lensBillboard=new le.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Mo("#66c8ff");let c=e.radius*10.5,h=new le.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new le.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new le.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},_a=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new le.Group,this.coreMat=Pa(e);let t=new le.Mesh(new le.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=Ra(e,9),this.coronaMesh=new le.Mesh(new le.PlaneGeometry(e.radius*18,e.radius*18),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new le.Group;let a=new le.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Mo("#4ae4ff");let s=e.radius*18,i=new le.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new le.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new le.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.lookAt(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},za=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new le.Vector3(0,1,0);antiSun=new le.Vector3;constructor(e,t){this.group=new le.Group,this.tailPivot=new le.Group,this.group.add(this.tailPivot),this.comaMat=Ns(t.ionColorHex);let a=new le.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new le.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new le.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let n=i.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=xo(t.ionColorHex,.92),this.ionMesh=new le.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new le.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);r.translate(0,s*.34,0);let l=r.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new le.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=s*.82,h=new le.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=xo(t.dustColorHex,.76),this.dustMesh=new le.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};function sr(o){o.computeVertexNormals();let e=o.attributes.position,t=o.attributes.normal,a=i=>`${e.getX(i).toFixed(5)},${e.getY(i).toFixed(5)},${e.getZ(i).toFixed(5)}`,s=new Map;for(let i=0;i<e.count;i++){let n=a(i),r=s.get(n);r||(r=[0,0,0],s.set(n,r)),r[0]+=t.getX(i),r[1]+=t.getY(i),r[2]+=t.getZ(i)}for(let i=0;i<e.count;i++){let n=s.get(a(i)),r=Math.hypot(n[0],n[1],n[2])||1;t.setXYZ(i,n[0]/r,n[1]/r,n[2]/r)}t.needsUpdate=!0}var Ga=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new le.Group;let s=ze(e.seed),i=new le.IcosahedronGeometry(1,2),n=i.attributes.position;for(let m=0;m<n.count;m++){let y=n.getX(m),C=n.getY(m),T=n.getZ(m),S=.72+.44*Math.abs(Math.sin(y*4.3+C*3.1)*Math.cos(T*5.2));n.setXYZ(m,y*S,C*S*.78,T*S)}let r=i.attributes.uv;for(let m=0;m<r.count;m++)r.setXY(m,r.getX(m)*2.5,r.getY(m)*2.5);sr(i);let l=e.composition==="metallic",c=new le.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new le.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),h=t?Math.min(200,e.count):e.count;this.instanced=new le.InstancedMesh(i,c,h),this.instanced.frustumCulled=!1;let u=new le.Object3D,d=new le.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let m=0;m<h;m++){let y=s()*Math.PI*2,C=e.innerRadiusKm+s()*p,T=(s()-.5)*e.thicknessKm;u.position.set(Math.cos(y)*C,T,Math.sin(y)*C),u.rotation.set(s()*Math.PI*2,s()*Math.PI*2,s()*Math.PI*2);let S=260+Math.pow(s(),2.6)*850;u.scale.set(S*(.75+s()*.55),S*(.55+s()*.45),S*(.75+s()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(m,u.matrix);let f=.55+s()*.45;e.composition==="icy"?d.setRGB(.68*f,.82*f,.96*f):e.composition==="metallic"?d.setRGB(.64*f,.62*f,.58*f):d.setRGB(.56*f,.48*f,.42*f),this.instanced.setColorAt(m,d)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let v=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,v)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Na=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),n=new le.Color,r=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],v=u.galacticPosLy[2]-e.galacticPosLy[2],m=Math.sqrt(d*d+p*p+v*v)||1;s[h*3]=d/m*r,s[h*3+1]=p/m*r,s[h*3+2]=v/m*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),i[h*3]=n.r,i[h*3+1]=n.g,i[h*3+2]=n.b}let l=new le.BufferGeometry;if(l.setAttribute("position",new le.BufferAttribute(s,3)),l.setAttribute("color",new le.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new le.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new le.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:le.AdditiveBlending});this.points=new le.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var E=globalThis.THREE;function oe(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function ir(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new E.Vector3(i,0,0),uAxis:new E.Vector3(0,0,-i),vAxis:new E.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new E.Vector3(0,i,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new E.Vector3(0,0,s),uAxis:new E.Vector3(s,0,0),vAxis:new E.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function*Us(o,e){let t=o.category==="asteroid",a=!e&&o.category==="planet",s=a?o.landable?288:128:t&&!e?320:96,i=a?o.landable?192:88:t&&!e?160:64,n=new E.SphereGeometry(o.radius,s,i);yield;let r=n.attributes.position,l=new Float32Array(r.count),c=new Float32Array(r.count);for(let d=0;d<r.count;d++){let p=r.getX(d),v=r.getY(d),m=r.getZ(d),y=Math.sqrt(p*p+v*v+m*m)||1,C=p/y,T=v/y,S=m/y,f=Wt([C,T,S],o.terrain,5),x=o.radius+f.elevationKm;r.setXYZ(d,C*x,T*x,S*x),l[d]=f.rawNormalized,c[d]=f.features,(d&255)===255&&(yield)}n.setAttribute("aRawElev",new E.BufferAttribute(l,1)),n.setAttribute("aFeatures",new E.BufferAttribute(c,1)),yield,n.computeVertexNormals();let h=n.attributes.normal,u=s+1;for(let d=0;d<=i;d++){let p=d*u,v=p+s,m=h.getX(p)+h.getX(v),y=h.getY(p)+h.getY(v),C=h.getZ(p)+h.getZ(v),T=Math.sqrt(m*m+y*y+C*C)||1;h.setXYZ(p,m/T,y/T,C/T),h.setXYZ(v,m/T,y/T,C/T)}return h.needsUpdate=!0,n}function qs(o,e=1/0){do{let t=o.next();if(t.done)return t.value}while(performance.now()<e);return null}var Ws=.042,Ks=.054,js=.0048;function ko(o,e){let t=o.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function Ot(o,e,t,a,s,i,n,r){let l=a.getX(s),c=a.getY(s),h=a.getZ(s),u=a.getX(i)-l,d=a.getY(i)-c,p=a.getZ(i)-h,v=a.getX(n)-l,m=a.getY(n)-c,y=a.getZ(n)-h,C=e*y-t*m,T=t*v-o*y,S=o*m-e*v,f=u*C+d*T+p*S;if(Math.abs(f)<1e-12)return!1;let x=1/f,M=-l,b=-c,k=-h,w=(M*C+b*T+k*S)*x,g=b*p-k*d,L=k*u-M*p,A=M*d-b*u,R=(o*g+e*L+t*A)*x,P=1-w-R,F=(v*g+m*L+y*A)*x;if(F<=0)return!1;let B=Math.min(P,w,R);return B>r.minB&&(r.minB=B,r.t=F,r.i0=s,r.i1=i,r.i2=n,r.w0=P,r.w1=w,r.w2=R),B>=-1e-4}function ei(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,i=o.attributes.aFeatures,{i0:n,i1:r,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=o.attributes.aParent;p&&(t.parentOffset=p.getW(n)*c+p.getW(r)*h+p.getW(l)*u),t.rawElev=a.getX(n)*c+a.getX(r)*h+a.getX(l)*u,t.features=i.getX(n)*c+i.getX(r)*h+i.getX(l)*u;let v=s.getX(n)*c+s.getX(r)*h+s.getX(l)*u,m=s.getY(n)*c+s.getY(r)*h+s.getY(l)*u,y=s.getZ(n)*c+s.getZ(r)*h+s.getZ(l)*u,C=Math.sqrt(v*v+m*m+y*y)||1;t.nx=v/C,t.ny=m/C,t.nz=y/C}function rr(o,e,t,a,s){let{widthSegments:i,heightSegments:n}=o.parameters,r=o.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*i)%i+i)%i,u=Math.max(0,Math.min(n-1,Math.floor(l/Math.PI*n))),d=i+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},v=!1;if(u<=1||u>=n-2){let m=Math.max(0,u-1),y=Math.min(n-1,u+1);for(let C=m;C<=y&&!v;C++)for(let T=0;T<i;T++){let S=C*d+T,f=S+1,x=S+d,M=x+1;if(Ot(e,t,a,r,f,S,M,p)||Ot(e,t,a,r,S,x,M,p)){v=!0;break}}}else{let m=[0,-1,1];for(let y=0;y<3&&!v;y++){let C=u+m[y];if(!(C<0||C>=n))for(let T=0;T<3;T++){let S=(h+m[T]+i)%i,f=C*d+S,x=f+1,M=f+d,b=M+1;if(Ot(e,t,a,r,x,f,b,p)||Ot(e,t,a,r,f,M,b,p)){v=!0;break}}}}return isFinite(p.minB)?(ei(o,p,s),!0):!1}function Ys(o,e,t,a,s,i){let n=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),v=o.attributes.position,m=u+1,y={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},C=!1,T=[0,-1,1];for(let S=0;S<3&&!C;S++){let f=p+T[S];if(!(f<0||f>=u))for(let x=0;x<3;x++){let M=d+T[x];if(M<0||M>=u)continue;let b=f*m+M,k=b+1,w=b+m,g=w+1;if((M+f&1)===0?Ot(t,a,s,v,b,k,w,y)||Ot(t,a,s,v,k,g,w,y):Ot(t,a,s,v,b,k,g,y)||Ot(t,a,s,v,b,g,w,y)){C=!0;break}}}return isFinite(y.minB)?(ei(o,y,i),!0):!1}function fa(o){let e=o.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let v=0;v<h.count;v++){let m=(r+v)*3,y=(r+v)*2;a[m]=h.getX(v),a[m+1]=h.getY(v),a[m+2]=h.getZ(v),s[m]=u.getX(v),s[m+1]=u.getY(v),s[m+2]=u.getZ(v),d?(i[y]=d.getX(v),i[y+1]=d.getY(v)):(i[y]=.5,i[y+1]=.5),p?(n[m]=p.getX(v),n[m+1]=p.getY(v),n[m+2]=p.getZ(v)):(n[m]=1,n[m+1]=1,n[m+2]=1)}r+=h.count,c.dispose()}let l=new E.BufferGeometry;return l.setAttribute("position",new E.BufferAttribute(a,3)),l.setAttribute("normal",new E.BufferAttribute(s,3)),l.setAttribute("uv",new E.BufferAttribute(i,2)),l.setAttribute("color",new E.BufferAttribute(n,3)),l}function Qs(o,e,t,a,s){let i=new E.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let h=n.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(n.getX(l))*.14;n.setZ(l,u+d);let p=a+(s-a)*h;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return i.setAttribute("color",new E.BufferAttribute(r,3)),i}function Xs(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new E.Vector3;for(let n=0;n<a.count;n++)i.set(a.getX(n),a.getY(n)-e,a.getZ(n)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0}function nr(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let s=new E.ConeGeometry(.3,1.05,6);s.translate(0,.52,0);let i=new E.ConeGeometry(.2,.68,5);i.rotateZ(.26),i.translate(.16,.32,.08);let n=new E.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),fa([s,i,n])}let e=[];if(o==="emerald_jungle"){let s=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],i=0;for(let r of s){for(let l=0;l<r.count;l++){let c=i+l/r.count*Math.PI*2,h=Qs(r.w,r.len,r.droop,r.aoB,r.aoT);h.rotateX(r.tilt),h.rotateY(c),h.translate(0,r.y,0),e.push(h)}i+=.52}let n=fa(e);return Xs(n,.66,.45),n}let t=ze(378);for(let s=0;s<36;s++){let i=s/36,n=(1-i*.82)*(.52+t()*.18),r=Qs(n*.88,n,.018,.68+i*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-i*.78+t()*.2),r.rotateY(s*2.39996),r.translate(0,.29+i*.63,0),e.push(r)}let a=fa(e);return Xs(a,.24,.85),a}var lr=4;function cr(o,e){let t=ze(o+4e3+e*97),a=[],s=1+Math.floor(t()*3),i=0;for(let c=0;c<s;c++){let h=.5+t()*.95,u=.11+t()*.2,d=4+Math.floor(t()*4),p=new E.ConeGeometry(u,h,d,1+Math.floor(t()*2));p.translate(0,h*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),i=Math.max(i,h),a.push(p)}let n=fa(a),r=n.attributes.position,l=n.attributes.color;for(let c=0;c<r.count;c++){let h=Math.max(.45,Math.min(1,.55+.45*r.getY(c)/Math.max(.001,i)));l.setXYZ(c,h,h,h)}return l.needsUpdate=!0,n}function Zs(o){return o==="emerald_jungle"?.75:o==="terrestrial"?.46:o==="ocean_archipelago"?.36:.14}function Ha(o,e,t,a,s){o.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+s*.26))}function hr(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new E.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,n=new Float32Array(s.count*3);for(let r=0;r<s.count;r++){let l=s.getY(r),c=Math.max(0,Math.min(1,l));s.setZ(r,c*c*.16),i.setXYZ(r,0,1,0);let h=.46+.58*c;n[r*3]=h,n[r*3+1]=h,n[r*3+2]=h*.94}a.setAttribute("color",new E.BufferAttribute(n,3)),a.rotateY(t),o.push(a)}return fa(o)}function Ao(o){let e=new E.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new E.InstancedBufferAttribute(t,2)),e}function Po(o,e,t,a,s,i){let n={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`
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
        `)},n}function Oa(o,e,t,a){let s={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=`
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
        `)},s}function Js(o,e,t,a,s,i){let n={...a,uTime:{value:0},uSunDir:{value:new E.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},r={value:e},l={value:new E.Color(t)};return o.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},n}function dr(o){let e=new E.IcosahedronGeometry(1,1),t=e.attributes.position,a=ze(o+88),s=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;s.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let d of s){let p=r*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let v=(p-d.cut)*.62;r-=d.nx*v,l-=d.ny*v,c-=d.nz*v}}let h=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));i[n*3]=u,i[n*3+1]=u,i[n*3+2]=u}return e.setAttribute("color",new E.BufferAttribute(i,3)),e.computeVertexNormals(),e}var ur=4;function pr(o,e){let t=new E.IcosahedronGeometry(1,2),a=t.attributes.position,s=ze(o+700+e*53),i=s()*Math.PI*2,n=s()*Math.PI*2,r=s()*Math.PI*2,l=1.4+s()*1.2,c=1.8+s()*1.4,h=2.6+s()*1.6,u=.5+s()*.25,d=.85+s()*.3,p=new Float32Array(a.count*3);for(let v=0;v<a.count;v++){let m=a.getX(v),y=a.getY(v),C=a.getZ(v),T=Math.sqrt(m*m+y*y+C*C)||1,S=m/T,f=y/T,x=C/T,M=.55*Math.sin(l*S+i)*Math.cos(c*x+n)+.35*Math.sin(h*f+r+S*2.1),b=1+.14*Math.max(-1,Math.min(1,M));a.setXYZ(v,S*b*d,f*b*u,x*b);let k=Math.max(.5,Math.min(1,.7+f*.3));p[v*3]=k,p[v*3+1]=k,p[v*3+2]=k}return t.setAttribute("color",new E.BufferAttribute(p,3)),t.computeVertexNormals(),t}var $a=class{planet;group;surfaceGroup;propGroup=new E.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;ringBackMesh=null;ringBackMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new E.Vector3,uAxis:new E.Vector3,vAxis:new E.Vector3};lastMesoSpec={normal:new E.Vector3(0,1,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new E.Vector3(0,1,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new E.Vector3;_camLocalTmp=new E.Vector3;_bodyQuat=new E.Quaternion;_invBodyQuat=new E.Quaternion;_bodyMat4=new E.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new E.Group,this.surfaceGroup=new E.Group,this.group.add(this.surfaceGroup),this.surfaceMat=ks(e,t);let s=qs(Us(e,this.lowRes));this.globalMesh=new E.Mesh(s,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let i=m=>{let y=this.surfaceMat.clone();return y.defines.TERRAIN_PATCH=1,y.polygonOffset=!0,y.polygonOffsetFactor=y.polygonOffsetUnits=m,y.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new E.Vector3(0,1,0)},uDiscardUAxis:{value:new E.Vector3(1,0,0)},uDiscardVAxis:{value:new E.Vector3(0,0,1)},uDiscardCenterUV:{value:new E.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},y};this.mesoMat=i(-1),this.microMat=i(-3),this.nearMaterial=()=>{let m=i(-5);return m.defines.NEAR_TERRAIN=1,m.lights=!0,Object.assign(m.uniforms,E.UniformsUtils.clone(E.UniformsLib.lights)),m},this.mesoPatch=new E.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new E.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let n={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:ur},(m,y)=>pr(e.terrain.seed,y)):[dr(e.terrain.seed)],c=new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new E.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=Oa(c,n,.18,.25);let h=new E.Color(1,1,1);this.rockMeshes=l.map(m=>{let y=new E.InstancedMesh(m,c,this.rockCount);return y.setColorAt(0,h),y.visible=!1,y.frustumCulled=!1,y.castShadow=!1,y.receiveShadow=!0,this.propGroup.add(y),y}),this.rockInstanced=this.rockMeshes[0];let u=Ao(this.rockFarCount),d=new E.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:E.DoubleSide});this.rockFarFadeUniforms=Po(d,n,.18,.25,.57,.74),this.rockFarInstanced=new E.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",v=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||v)){if(p){let S=new E.CylinderGeometry(.009,.036,.91,6);S.translate(0,.435,0);let f=new E.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new E.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(Oa(f,n,.3,.42)),this.treeTrunkInstanced=new E.InstancedMesh(S,f,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let x=new E.CircleGeometry(.42,10);x.rotateX(-Math.PI*.5);let M=new E.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=Oa(M,n,.3,.42),this.treeShadowInstanced=new E.InstancedMesh(x,M,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let m=p?[nr(e.biome)]:Array.from({length:lr},(S,f)=>cr(e.terrain.seed,f)),y=p?new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:E.DoubleSide}):new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let S=Js(y,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",n,.3,.42);this.foliageUniforms.push(S),this.treeFadeUniforms.push(S)}else this.treeFadeUniforms.push(Oa(y,n,.3,.42));this.canopyMeshes=m.map(S=>{let f=new E.InstancedMesh(S,y,this.treeCount);return f.setColorAt(0,h),f.visible=!1,f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,this.propGroup.add(f),f}),this.treeCanopyInstanced=this.canopyMeshes[0];let C=Ao(this.treeFarCount),T=new E.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:E.DoubleSide});if(this.treeFarFadeUniforms=Po(T,n,.3,.42,.92,1.25),this.treeFarInstanced=new E.InstancedMesh(C,T,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let S=hr(),f=new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:E.DoubleSide}),x=Js(f,.085,"#b8df68",n,.032,.05);this.foliageUniforms.push(x),this.grassFadeUniforms=x,this.grassInstanced=new E.InstancedMesh(S,f,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let M=Ao(this.grassFarCount),b=new E.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:E.DoubleSide});this.grassFarFadeUniforms=Po(b,n,.032,.05,.078,.098),this.grassFarInstanced=new E.InstancedMesh(M,b,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=pa(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let m=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=m;let y=new E.SphereGeometry(m,112,72);this.cloudMat=Ps(e,t),this.cloudMesh=new E.Mesh(y,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let m=e.radius+e.atmosphere.height,y=new E.SphereGeometry(m,112,72);this.atmosphereMat=As(e),this.atmosphereMesh=new E.Mesh(y,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let m=e.radius*e.rings.innerRadius,y=e.radius*e.rings.outerRadius,C=new E.RingGeometry(m,y,144,4);this.ringMat=bo(e),this.ringMesh=new E.Mesh(C,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh),this.ringMat.uniforms.uPass.value=1,this.ringBackMat=bo(e),this.ringBackMat.uniforms.uPass.value=0,this.ringBackMesh=new E.Mesh(C,this.ringBackMat),this.ringBackMesh.rotation.copy(this.ringMesh.rotation),this.ringBackMesh.renderOrder=1,this.ringBackMesh.frustumCulled=!1,this.group.add(this.ringBackMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new za(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=Us(this.planet,!1);let e=qs(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new E.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new E.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?n.push(h,u,d,u,p,d):n.push(h,u,p,h,p,d)}let r=new E.BufferGeometry;return r.setAttribute("position",new E.BufferAttribute(s,3)),r.setAttribute("normal",new E.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("aRawElev",new E.BufferAttribute(i,1)),r.setAttribute("aFeatures",new E.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new E.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new E.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,s,i,n,r,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,v=this.planet.radius,m=new E.Vector3,C=new E.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,T=c.normal.equals(a.normal)?c.samples:null,S=Math.round((s-c.centerU)*t/n),f=Math.round((i-c.centerV)*t*C/n),x=new Array(d.count);c.samples=x,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=s,c.centerV=i,c.spanUv=n,c.gridSize=t,c.flipV=C;let M=d.count;this._morphConformT.length<M&&(this._morphConformT=new Float32Array(M));let b=this._morphConformT,k=this._parentSampleTmp,{aParent:w,aParentElev:g,aFeatures:L,aRegional:A}=u.attributes,R=0;for(let F=0;F<=t;F++){let B=F/t-.5,G=B*C,V=i+G*n;for(let U=0;U<=t;U++){let W=U/t-.5,ee=s+W*n;m.copy(a.normal).addScaledVector(a.uAxis,ee).addScaledVector(a.vAxis,V).normalize();let z=U+S,ae=F+f,H=T&&z>=0&&z<=t&&ae>=0&&ae<=t?T[ae*(t+1)+z]:Wt([m.x,m.y,m.z],this.planet.terrain,l?7:5);x[R]=H,A&&A.setXY(R,H.regionalHeight,H.relief);let ue=v+H.elevationKm,se=H.rawNormalized;if(!(l?Ys(r.geometry,l,m.x,m.y,m.z,k):rr(r.geometry,m.x,m.y,m.z,k)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let pe=1-Ms(W,B);b[R]=pe,ue+=(k.r-ue)*pe,se+=(k.rawElev-se)*pe,w.setXYZW(R,k.nx,k.ny,k.nz,k.r-ue),g.setXY(R,k.rawElev,k.features),L.setX(R,H.features+(k.features-H.features)*pe),d.setXYZ(R,m.x*ue,m.y*ue,m.z*ue),p.setX(R,se),R++}}d.needsUpdate=!0,p.needsUpdate=!0,w.needsUpdate=g.needsUpdate=L.needsUpdate=!0,A&&(A.needsUpdate=!0),u.computeVertexNormals();let P=u.attributes.normal;for(let F=0;F<R;F++){let B=b[F];if(B>0){let G=P.getX(F)*(1-B)+w.getX(F)*B,V=P.getY(F)*(1-B)+w.getY(F)*B,U=P.getZ(F)*(1-B)+w.getZ(F)*B,W=Math.sqrt(G*G+V*V+U*U)||1;P.setXYZ(F,G/W,V/W,U/W)}}if(P.needsUpdate=!0,h>0){let F=0;for(let B=0;B<=t;B++){let G=B===0||B===t;for(let V=0;V<=t;V++){if(G||V===0||V===t){let U=d.getX(F),W=d.getY(F),ee=d.getZ(F),z=Math.sqrt(U*U+W*W+ee*ee)||1,ae=(z-h)/z;d.setXYZ(F,U*ae,W*ae,ee*ae)}F++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let s=e.dot(a.normal);if(s<=.05)return null;let i=e.dot(a.uAxis)/s,n=e.dot(a.vAxis)/s;if(Math.max(Math.abs(i-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,i,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let s=this.lastNearSpec,i=this.nearPatch?.visible&&Math.max(Math.abs(t-s.centerU),Math.abs(a-s.centerV))<.48*s.spanUv,n=this._parentSampleTmp;if(!Ys(i?this.nearPatch.geometry:this.microPatch.geometry,i?s:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=i?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-l.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let x of this.rockMeshes)x.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let x of this.canopyMeshes)x.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new E.Object3D,l=new E.Object3D,c=new E.Vector3,h=new E.Vector3(0,1,0),u=new E.Color,d=Ws,p=d/s,v=Math.round(t*s/d),m=Math.round(a*s/d),y=this.rockMeshes.length,C=y>1,T=C?.42:.7,S=this.rockMeshes.map(()=>0),f=0;for(let x=-10;x<=10&&f<this.rockCount;x++)for(let M=-10;M<=10&&f<this.rockCount;M++){if(M*M+x*x>100)continue;let b=v+M,k=m+x;if(oe(b,k,e.face,i+101)>T)continue;let g=(oe(b,k,e.face,i+103)-.5)*.85,L=(oe(b,k,e.face,i+107)-.5)*.85,A=(b+g)*p,R=(k+L)*p;c.copy(e.normal).addScaledVector(e.uAxis,A).addScaledVector(e.vAxis,R).normalize();let P=this.propSurface(c,A,R);if(this.planet.terrain.hasOcean&&P.rawElev<this.planet.terrain.oceanLevel)continue;let F=oe(b,k,e.face,i+109),B=32e-5+Math.pow(F,3)*.0035,G=P.r-B*.14;r.position.copy(c).multiplyScalar(G).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(oe(b,k,e.face,i+113)*Math.PI*2);let V=B*(.9+oe(b,k,e.face,i+127)*.7),U=B*(.48+oe(b,k,e.face,i+131)*.52),W=B*(.9+oe(b,k,e.face,i+137)*.7);r.scale.set(V,U,W),r.updateMatrix();let ee=C?Math.min(y-1,Math.floor(oe(b,k,e.face,i+149)*y)):0,z=this.rockMeshes[ee],ae=S[ee]++;z.setMatrixAt(ae,r.matrix);let H=.58+oe(b,k,e.face,i+139)*.34;C?Ha(u,this.planet.terrain.midColor,oe(b,k,e.face,i+139),oe(b,k,e.face,i+143),oe(b,k,e.face,i+145)):u.setRGB(.72*H,.69*H,.63*H),z.setColorAt(ae,u),f++}if(this.rockMeshes.forEach((x,M)=>{x.count=S[M],x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),x.visible=S[M]>0}),this.canopyMeshes.length){let x=Ks,M=x/s,b=Math.round(t*s/x),k=Math.round(a*s/x),w=this.canopyMeshes.map(()=>0),g=this.canopyMeshes.length,L=0;for(let A=-12;A<=12&&L<this.treeCount;A++)for(let R=-12;R<=12&&L<this.treeCount;R++){if(R*R+A*A>144)continue;let P=b+R,F=k+A,B=oe(P,F,e.face,i+211),G=Math.sin(P*.34+i)*Math.cos(F*.32-i*.5)+.45*Math.sin((P+F)*.22),V=Zs(n);if(B>V+G*.68)continue;let U=(oe(P,F,e.face,i+223)-.5)*.9,W=(oe(P,F,e.face,i+227)-.5)*.9,ee=(P+U)*M,z=(F+W)*M;c.copy(e.normal).addScaledVector(e.uAxis,ee).addScaledVector(e.vAxis,z).normalize();let ae=this.propSurface(c,ee,z);if(this.planet.terrain.hasOcean&&ae.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(ae.rawElev>.62||Math.abs(c.y)>.8))continue;let ue=(.007+oe(P,F,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),se=ue*(this.canopyMeshes.length>1?.9+oe(P,F,e.face,i+233)*.5:.32+oe(P,F,e.face,i+233)*.21),ye=ae.r-45e-5;r.position.copy(c).multiplyScalar(ye).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(oe(P,F,e.face,i+239)*Math.PI*2),r.rotateX((oe(P,F,e.face,i+251)-.5)*.07),r.rotateZ((oe(P,F,e.face,i+257)-.5)*.07),r.scale.set(se,ue,se),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(L,r.matrix);let pe=g>1?Math.min(g-1,Math.floor(oe(P,F,e.face,i+263)*g)):0,Oe=this.canopyMeshes[pe],je=w[pe]++;Oe.setMatrixAt(je,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(ae.r+25e-5).sub(this.propGroup.position),c.set(ae.nx,ae.ny,ae.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(se*1.1,se*1.1,se*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(L,l.matrix));let we=oe(P,F,e.face,i+241);n==="terrestrial"?u.setRGB(.52+we*.22,.6+we*.18,.44+we*.16):n==="ocean_archipelago"?u.setRGB(.62+we*.2,.72+we*.16,.5+we*.16):n==="emerald_jungle"?u.setRGB(.46+we*.22,.74+we*.16,.62+we*.18):Ha(u,this.planet.terrain.midColor,we,oe(P,F,e.face,i+243),oe(P,F,e.face,i+245)),Oe.setColorAt(je,u),L++}this.canopyMeshes.forEach((A,R)=>{A.count=w[R],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.visible=w[R]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=L),this.treeShadowInstanced&&(this.treeShadowInstanced.count=L),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=L>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=L>0)}if(this.grassInstanced){let x=js,M=x/s,b=Math.round(t*s/x),k=Math.round(a*s/x),w=0;for(let g=-19;g<=19&&w<this.grassCount;g++)for(let L=-19;L<=19&&w<this.grassCount;L++){if(L*L+g*g>361)continue;let A=b+L,R=k+g;if(oe(A,R,e.face,i+307)>.84)continue;let F=(oe(A,R,e.face,i+311)-.5)*.92,B=(oe(A,R,e.face,i+313)-.5)*.92,G=(A+F)*M,V=(R+B)*M;c.copy(e.normal).addScaledVector(e.uAxis,G).addScaledVector(e.vAxis,V).normalize();let U=this.propSurface(c,G,V);if(U.rawElev<this.planet.terrain.oceanLevel+.01||U.rawElev>.58)continue;let W=oe(A,R,e.face,i+317),ee=65e-5+W*.00145,z=3e-4+W*55e-5,ae=U.r-8e-5;r.position.copy(c).multiplyScalar(ae).sub(this.propGroup.position),c.set(U.nx,U.ny,U.nz),r.quaternion.setFromUnitVectors(h,c),r.rotateY(oe(A,R,e.face,i+331)*Math.PI*2),r.scale.set(ee,z,ee),r.updateMatrix(),this.grassInstanced.setMatrixAt(w,r.matrix);let H=oe(A,R,e.face,i+337);n==="emerald_jungle"?u.setRGB(.54+H*.24,.84+H*.18,.62+H*.2):u.setRGB(.64+H*.26,.74+H*.2,.46+H*.16),this.grassInstanced.setColorAt(w,u),w++}this.grassInstanced.count=w,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=w>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new E.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new E.Vector3,c=new E.Color,h=Ws,u=h/s,d=Math.round(t*s/h),p=Math.round(a*s/h),v=this.rockFarInstanced.geometry.attributes.aBillboardScale,m=this.rockMeshes.length>1,y=m?.42:.7,C=0;for(let T=-24;T<=24&&C<this.rockFarCount;T++)for(let S=-24;S<=24&&C<this.rockFarCount;S++){if(S*S+T*T>576)continue;let f=d+S,x=p+T;if(oe(f,x,e.face,i+101)>y)continue;let b=(oe(f,x,e.face,i+103)-.5)*.85,k=(oe(f,x,e.face,i+107)-.5)*.85,w=(f+b)*u,g=(x+k)*u;l.copy(e.normal).addScaledVector(e.uAxis,w).addScaledVector(e.vAxis,g).normalize();let L=this.propSurface(l,w,g);if(this.planet.terrain.hasOcean&&L.rawElev<this.planet.terrain.oceanLevel)continue;let A=oe(f,x,e.face,i+109),R=32e-5+Math.pow(A,3)*.0035,P=L.r-R*.14;r.position.copy(l).multiplyScalar(P).sub(this.propGroup.position),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(C,r.matrix);let F=R*(1.25+oe(f,x,e.face,i+127)*.75),B=R*(.5+oe(f,x,e.face,i+131)*.48);if(v.setXY(C,F,B),m)Ha(c,this.planet.terrain.midColor,oe(f,x,e.face,i+139),oe(f,x,e.face,i+143),oe(f,x,e.face,i+145));else{let G=.52+oe(f,x,e.face,i+139)*.3;c.setRGB(.72*G,.69*G,.63*G)}this.rockFarInstanced.setColorAt(C,c),C++}if(this.rockFarInstanced.count=C,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,v.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=C>0,this.treeFarInstanced){let T=Ks,S=T/s,f=Math.round(t*s/T),x=Math.round(a*s/T),M=this.treeFarInstanced.geometry.attributes.aBillboardScale,b=0;for(let k=-32;k<=32&&b<this.treeFarCount;k++)for(let w=-32;w<=32&&b<this.treeFarCount;w++){if(w*w+k*k>1024)continue;let g=f+w,L=x+k,A=oe(g,L,e.face,i+211),R=Math.sin(g*.34+i)*Math.cos(L*.32-i*.5)+.45*Math.sin((g+L)*.22),P=Zs(n);if(A>P+R*.68)continue;let F=(oe(g,L,e.face,i+223)-.5)*.9,B=(oe(g,L,e.face,i+227)-.5)*.9,G=(g+F)*S,V=(L+B)*S;l.copy(e.normal).addScaledVector(e.uAxis,G).addScaledVector(e.vAxis,V).normalize();let U=this.propSurface(l,G,V);if(this.planet.terrain.hasOcean&&U.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(U.rawElev>.62||Math.abs(l.y)>.8))continue;let ee=(.007+oe(g,L,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),z=ee*(this.canopyMeshes.length>1?.9+oe(g,L,e.face,i+233)*.5:.32+oe(g,L,e.face,i+233)*.21),ae=U.r-45e-5;r.position.copy(l).multiplyScalar(ae).sub(this.propGroup.position),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(b,r.matrix),M.setXY(b,z*(this.treeTrunkInstanced?1.35:1),ee);let H=oe(g,L,e.face,i+241);n==="terrestrial"?c.setRGB(.44+H*.18,.52+H*.15,.38+H*.12):n==="ocean_archipelago"?c.setRGB(.54+H*.18,.64+H*.16,.44+H*.14):n==="emerald_jungle"?c.setRGB(.46+H*.2,.7+H*.16,.56+H*.16):Ha(c,this.planet.terrain.midColor,H,oe(g,L,e.face,i+243),oe(g,L,e.face,i+245)),this.treeFarInstanced.setColorAt(b,c),b++}this.treeFarInstanced.count=b,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,M.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=b>0}if(this.grassFarInstanced){let T=js,S=T/s,f=Math.round(t*s/T),x=Math.round(a*s/T),M=this.grassFarInstanced.geometry.attributes.aBillboardScale,b=0;for(let k=-24;k<=24&&b<this.grassFarCount;k++)for(let w=-24;w<=24&&b<this.grassFarCount;w++){if(w*w+k*k>576)continue;let g=f+w,L=x+k;if(oe(g,L,e.face,i+307)>.84)continue;let R=(oe(g,L,e.face,i+311)-.5)*.92,P=(oe(g,L,e.face,i+313)-.5)*.92,F=(g+R)*S,B=(L+P)*S;l.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,B).normalize();let G=this.propSurface(l,F,B);if(G.rawElev<this.planet.terrain.oceanLevel+.01||G.rawElev>.58)continue;let V=oe(g,L,e.face,i+317),U=65e-5+V*.00145,W=3e-4+V*55e-5,ee=G.r-8e-5;r.position.copy(l).multiplyScalar(ee).sub(this.propGroup.position),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(b,r.matrix),M.setXY(b,U,W);let z=oe(g,L,e.face,i+337);n==="emerald_jungle"?c.setRGB(.54+z*.24,.84+z*.18,.62+z*.2):c.setRGB(.64+z*.26,.74+z*.2,.46+z*.16),this.grassFarInstanced.setColorAt(b,c),b++}this.grassFarInstanced.count=b,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,M.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=b>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+5,this.ringBackMesh.renderOrder=e+.5),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,n,r,l=null){this.group.position.copy(e);let c=Kt(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),v=Ss(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);v.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(v.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=v.frontSide?E.FrontSide:E.BackSide}for(let p of[this.ringMat,this.ringBackMat])p&&(p.uniforms.uSunDir.value.copy(t),p.uniforms.uPlanetCenter.value.copy(e));this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,d=bs(i,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:v}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),v.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let m=ir(h),y=Math.min(115,u*.62),T=y*4/this.mesoGridSize/u,S=Math.round(m.u/T)*T,f=Math.round(m.v/T)*T,x=`${m.face}:${Math.round(m.u/T)}:${Math.round(m.v/T)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let M=!1;if(x!==this.lastMesoKey&&(this.lastMesoKey=x,this.lastMicroKey="",M=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,m,S,f,y/u,this.globalMesh,null,this.lastMesoSpec,.08)),ko(this.globalMesh,this.lastMesoSpec),d.microActive){let g=Math.min(8.4,u*.12),A=g*4/this.microGridSize/u,R=Math.round(m.u/A)*A,P=Math.round(m.v/A)*A,F=`${m.face}:${Math.round(m.u/A)}:${Math.round(m.v/A)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,M||F!==this.lastMicroKey){this.lastMicroKey=F,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,m,R,P,g/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let B=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(B,(B.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(ko(this.mesoPatch,this.lastMicroSpec),i<1.4){let B=this.nearGridSize,G=Math.min(.48,g*.4)/u,V=G*8/B,U=Math.round(m.u/V),W=Math.round(m.v/V),ee=`${m.face}:${U}:${W}`;this.ensureNearPatch(),ee!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,B,m,U*V,W*V,G,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=ee),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-mt(.18,1.4,i),ko(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let b=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,k=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,w=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(b){let g=(d.grassFade>0?.028:.12)/u,L=Math.round(m.u/g)*g,A=Math.round(m.v/g)*g,R=`${w}:${L}:${A}`;R!==this.lastPropKey&&(this.lastPropKey=R,this.rebuildSurfaceProps(m,L,A)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let P of this.treeFadeUniforms)P.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade);for(let P of this.rockMeshes)P.visible=d.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005);for(let P of this.canopyMeshes)P.visible=d.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else{for(let g of this.rockMeshes)g.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let g of this.canopyMeshes)g.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(k){let g=(d.farGrassFade>0?.028:.24)/u,L=Math.round(m.u/g)*g,A=Math.round(m.v/g)*g,R=`${w}:${L}:${A}`;R!==this.lastFarPropKey&&(this.lastFarPropKey=R,this.rebuildFarSurfaceProps(m,L,A)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var vt=globalThis.THREE;function Ge(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function He(o,e,t,a=1,s=!1){let i=new vt.CanvasTexture(o);return i.wrapS=s?vt.ClampToEdgeWrapping:vt.RepeatWrapping,i.wrapT=s?vt.ClampToEdgeWrapping:vt.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?vt.SRGBColorSpace:vt.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=vt.LinearMipmapLinearFilter,i.magFilter=vt.LinearFilter,i.needsUpdate=!0,i}function Yt(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Ge(t),l=r.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,v=(d%a+a)%a;return i[(v*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),v=h(d,u-1),m=h(d+1,u-1),y=h(d-1,u),C=h(d+1,u),T=h(d-1,u+1),S=h(d,u+1),f=h(d+1,u+1),x=(m+2*C+f-(p+2*y+T))*e,M=(T+2*S+f-(p+2*v+m))*e,b=1,k=1/Math.sqrt(x*x+M*M+b*b),w=(u*t+d)*4;c[w]=Math.round((-x*k*.5+.5)*255),c[w+1]=Math.round((M*k*.5+.5)*255),c[w+2]=Math.round((b*k*.5+.5)*255),c[w+3]=255}return r.putImageData(l,0,0),n}function ti(){let[e,t]=Ge(256),[a,s]=Ge(256),i=t.createImageData(256,256),n=s.createImageData(256,256),r=ze(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,v=Math.cos(32*d)*Math.cos(32*p),m=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),y=h%64<3||c%128<3,C=h%64===5&&c%6<4,T=235+8*v+7*m+r()*10-(y?45:0);i.data.set([T,T,T+2,255],u),n.data[u]=125+10*v+36*m+(C?40:y?-46:0),n.data[u+3]=255}return t.putImageData(i,0,0),s.putImageData(n,0,0),{map:He(e,!0,4),normalMap:He(Yt(a,1.8),!1,4)}}function Ua(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,n=o.width*o.height,r=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=r[t[l]],s+=r[t[l+1]],i+=r[t[l+2]];return[Math.max(.01,a/n),Math.max(.01,s/n),Math.max(.01,i/n)]}function rt(o,e){let t=ze(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,n)=>{let r=(i%o+o)%o,l=(n%o+o)%o;return a[l*o+r]};return(i,n)=>{let r=i*o,l=n*o,c=Math.floor(r),h=Math.floor(l),u=r-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),v=d*d*d*(d*(d*6-15)+10),m=s(c,h),y=s(c+1,h),C=s(c,h+1),T=s(c+1,h+1);return m+(y-m)*p+(C-m)*v+(m-y-C+T)*p*v}}function Ro(o,e){let t=ze(e),a=new Float32Array(o*o),s=new Float32Array(o*o),i=new Float32Array(o*o);for(let r=0;r<o*o;r++)a[r]=t(),s[r]=t(),i[r]=t();let n={f1:0,f2:0,id:0};return(r,l)=>{let c=r*o,h=l*o,u=Math.floor(c),d=Math.floor(h),p=1e9,v=1e9,m=0;for(let y=-1;y<=1;y++)for(let C=-1;C<=1;C++){let T=u+C,S=d+y,f=(T%o+o)%o,M=(S%o+o)%o*o+f,b=T+a[M]-c,k=S+s[M]-h,w=Math.sqrt(b*b+k*k);w<p?(v=p,p=w,m=i[M]):w<v&&(v=w)}return n.f1=p,n.f2=v,n.id=m,n}}function ta(o,e,t){let a=0,s=.5,i=0;for(let n of t)a+=n(o,e)*s,i+=s,s*=.5;return a/i}function ai(o){let e=new vt.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=Ge(t);s.width=t,s.height=a;let n=i.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),i.fillStyle=n,i.fillRect(0,0,t,a);let r=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,t,a);let l=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=l,i.fillRect(0,0,t,a);let c=new vt.CanvasTexture(s);c.mapping=vt.EquirectangularReflectionMapping,c.colorSpace=vt.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function mr(){let e=ze(6173),t=new Uint8Array(64**3*4),a=8,s=new Float32Array(a**3*3);for(let u=0;u<s.length;++u)s[u]=e();let i=a-1,n=(u,d,p)=>(((p&i)*a+(d&i))*a+(u&i))*3,r=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let v=1;for(let m=0;m<3;m++){let y=(a<<m)/64,C=p*y,T=d*y,S=u*y,f=Math.floor(C),x=Math.floor(T),M=Math.floor(S),b=r(C-f),k=r(T-x),w=r(S-M),g=m===0?-1:0;for(let L=g;L<=1;L++)for(let A=g;A<=1;A++)for(let R=g;R<=1;R++){let P=n(f+R,x+A,M+L);if(m===0){let B=f+R+s[P]-C,G=x+A+s[P+1]-T,V=M+L+s[P+2]-S;if(v=Math.min(v,B*B+G*G+V*V),R<0||A<0||L<0)continue}let F=(R?b:1-b)*(A?k:1-k)*(L?w:1-w)/(1<<m);for(let B=0;B<3;B++)l[B]+=(s[P+B]-.5)*F}}for(let m=0;m<3;m++)t[c++]=Math.max(0,Math.min(255,128+l[m]*252));t[c++]=255*(1-Math.sqrt(v))}let h=new vt.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=vt.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=vt.LinearMipmapLinearFilter,h.magFilter=vt.LinearFilter,h.needsUpdate=!0,h}function oi(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=ze(1337),[a,s]=Ge(512),[i,n]=Ge(512),[r,l]=Ge(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let $=0;$<4;$++)for(let j=0;j<4;j++){let J=204+Math.floor(t()*34),Y=Math.floor(t()*8);s.fillStyle=`rgb(${J-Y*.4},${J},${J+Y*.5})`,s.fillRect($*128+2,j*128+2,124,124);let ie=128+Math.floor(t()*20);n.fillStyle=`rgb(${ie},${ie},${ie})`,n.fillRect($*128+3,j*128+3,122,122);let fe=72+Math.floor(t()*68);l.fillStyle=`rgb(${fe},${fe},${fe})`,l.fillRect($*128+2,j*128+2,124,124);let ve=s.createLinearGradient($*128,j*128,$*128,j*128+42);ve.addColorStop(0,"rgba(42, 48, 56, 0.22)"),ve.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=ve,s.fillRect($*128+2,j*128+2,124,42),($+j)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect($*128+22,j*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect($*128+22,j*128+26,44,34));for(let ge of[10,64,118])for(let he of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc($*128+ge,j*128+he,2,0,Math.PI*2),s.fill(),n.fillStyle="#363636",n.beginPath(),n.arc($*128+ge,j*128+he,2.4,0,Math.PI*2),n.fill()}for(let $=0;$<2200;$++){let j=Math.floor(t()*512),J=Math.floor(t()*512),Y=18+t()*90,ie=114+Math.floor(t()*28);n.fillStyle=`rgba(${ie},${ie},${ie},0.35)`,n.fillRect(J,j,Y,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(J,j,Y,1);let fe=70+Math.floor(t()*55);l.fillStyle=`rgba(${fe},${fe},${fe},0.32)`,l.fillRect(J,j,Y,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let $ of c)for(let j of[s,n,l])j.beginPath(),j.moveTo($,0),j.lineTo($,512),j.stroke(),j.beginPath(),j.moveTo(0,$),j.lineTo(512,$),j.stroke();let h=Yt(i,2.4),[u,d]=Ge(512),[p,v]=Ge(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),v.fillStyle="#202020",v.fillRect(0,0,512,512);let m=22,y=m*1.5,C=m*Math.sqrt(3);for(let $=-1;$<512/C+2;$++)for(let j=-1;j<512/y+2;j++){let J=j*y,Y=$*C+(j%2===0?0:C*.5),ie=24+Math.floor(t()*20),fe=Math.floor(t()*7);d.fillStyle=`rgb(${ie+fe},${ie+2},${ie+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let ve=155+Math.floor(t()*45);v.fillStyle=`rgb(${ve},${ve},${ve})`,v.strokeStyle="#141414",v.lineWidth=2.8;let ge=he=>{he.beginPath();for(let De=0;De<6;De++){let Pe=De*Math.PI/3,Me=J+Math.cos(Pe)*(m-1.2),Te=Y+Math.sin(Pe)*(m-1.2);De===0?he.moveTo(Me,Te):he.lineTo(Me,Te)}he.closePath(),he.fill(),he.stroke()};ge(d),ge(v)}let[T,S]=Ge(256);S.fillStyle="#808080",S.fillRect(0,0,256,256);for(let $=0;$<480;$++){let j=t()*256,J=t()*256,Y=8+t()*24,ie=45+Math.floor(t()*175);S.fillStyle=`rgba(${ie},${ie},${ie},0.48)`,S.beginPath(),S.moveTo(j,J),S.lineTo(j+(t()-.5)*Y,J+(t()-.5)*Y),S.lineTo(j+(t()-.5)*Y,J+(t()-.5)*Y),S.closePath(),S.fill()}let[f,x]=Ge(512);x.fillStyle="#071226",x.fillRect(0,0,512,512);let M=24,b=8,k=512/M,w=512/b;for(let $=0;$<b;$++)for(let j=0;j<M;j++){let J=16+Math.floor(t()*16);x.fillStyle=`rgb(${17+J},${31+J},${60+J*1.25})`,x.fillRect(j*k+1,$*w+2,k-2,w-4),x.fillStyle="rgba(195, 211, 230, 0.65)",x.fillRect(j*k,$*w,1.35,w),x.fillRect(j*k,$*w,k,3)}x.fillStyle="#c8c5b8";for(let $=128;$<512;$+=128)x.fillRect($-2,0,4,512);x.fillRect(0,252,512,8),x.strokeStyle="#bebfbd",x.lineWidth=5,x.strokeRect(2.5,2.5,507,507),x.fillRect(0,0,512,12),x.fillRect(0,500,512,12);let g=512,[L,A]=Ge(g),[R,P]=Ge(g);{let $=rt(8,2101),j=rt(16,2102),J=rt(32,2103),Y=rt(64,2104),ie=rt(160,2105),fe=A.createImageData(g,g),ve=P.createImageData(g,g),ge=fe.data,he=ve.data;for(let Pe=0;Pe<g;Pe++){let Me=Pe/g;for(let Te=0;Te<g;Te++){let _e=Te/g,qe=ta(_e,Me,[$,j,J]),Ke=Y(_e,Me)*.6+ie(_e,Me)*.4,st=Math.max(0,Math.min(1,(qe-.3)*2.4)),ke=Math.max(0,Math.min(1,(.48-qe)*2.8)),Ze=34+st*96-ke*24+(Ke-.5)*44,yt=62+qe*84-ke*32+(Ke-.5)*48,Je=22+st*32-ke*12+(Ke-.5)*24,$e=(Pe*g+Te)*4;ge[$e]=Math.max(0,Math.min(255,Math.round(Ze))),ge[$e+1]=Math.max(0,Math.min(255,Math.round(yt))),ge[$e+2]=Math.max(0,Math.min(255,Math.round(Je))),ge[$e+3]=255;let et=Math.max(0,Math.min(1,st*.58+Ke*.42)),bt=Math.round(et*255);he[$e]=bt,he[$e+1]=bt,he[$e+2]=bt,he[$e+3]=255}}A.putImageData(fe,0,0),P.putImageData(ve,0,0);let De=ze(3031);for(let Pe=0;Pe<16e3;Pe++){let Me=De()*g,Te=De()*g,_e=5+De()*14,qe=(De()-.5)*1.65-Math.PI*.5,Ke=Me+Math.cos(qe)*_e,st=Te+Math.sin(qe)*_e,ke=De(),Ze=ke<.34?`rgba(${28+Math.floor(ke*36)}, ${52+Math.floor(ke*48)}, ${20+Math.floor(ke*20)}, 0.78)`:ke<.76?`rgba(${72+Math.floor(ke*52)}, ${122+Math.floor(ke*48)}, ${38+Math.floor(ke*24)}, 0.72)`:`rgba(${148+Math.floor(ke*42)}, ${156+Math.floor(ke*36)}, ${64+Math.floor(ke*24)}, 0.65)`,yt=ke>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",Je=Me<20?[0,g]:Me>g-20?[0,-g]:[0],$e=Te<20?[0,g]:Te>g-20?[0,-g]:[0];A.lineWidth=1.2+De()*1.1,P.lineWidth=1.4,A.strokeStyle=Ze,P.strokeStyle=yt;for(let et of Je)for(let bt of $e)A.beginPath(),A.moveTo(Me+et,Te+bt),A.lineTo(Ke+et,st+bt),A.stroke(),P.beginPath(),P.moveTo(Me+et,Te+bt),P.lineTo(Ke+et,st+bt),P.stroke()}}let F=Yt(R,4.8),[B,G]=Ge(g),[V,U]=Ge(g),[W,ee]=Ge(g);{let $=rt(6,4101),j=rt(12,4102),J=rt(24,4103),Y=rt(48,4104),ie=rt(96,4105),fe=rt(192,4106),ve=Ro(9,4107),ge=Ro(31,4108),he=G.createImageData(g,g),De=U.createImageData(g,g),Pe=ee.createImageData(g,g),Me=he.data,Te=De.data,_e=Pe.data;for(let qe=0;qe<g;qe++){let Ke=qe/g;for(let st=0;st<g;st++){let ke=st/g,Ze=ta(ke,Ke,[$,j])*.14,yt=ta(ke+Ze,Ke*1+Ze*.5,[$,j,J,Y]),Je=J(ke+Ze,Ke+Ze)*2-1,$e=Y(ke,Ke)*2-1,et=Math.max(0,1-Math.sqrt(Je*Je+.025)),bt=Math.max(0,1-Math.sqrt($e*$e+.025)),la=Math.pow(et*.65+bt*.35,2.2),os=ie(ke,Ke)*.6+fe(ke,Ke)*.4,Za=ve(ke,Ke),Ja=Math.max(0,Math.min(1,(Za.f2-Za.f1)/.09)),eo=Ja*Ja*(3-2*Ja),Ii=ge(ke,Ke),to=Math.max(0,Math.min(1,Ii.f1/.16)),ao=Math.max(0,Math.min(1,yt*.42+la*.26+os*.15+eo*.12-(1-eo)*.1-(1-to)*.05+.02)),Fi=la<.22?.55+la*2:1,Li=(Za.id-.5)*30,oo=(88+ao*100+(os-.5)*38+Li)*Fi*(.6+.4*eo)*(.74+.26*to),St=(qe*g+st)*4;Me[St]=Math.max(0,Math.min(255,Math.round(oo*1.02))),Me[St+1]=Math.max(0,Math.min(255,Math.round(oo*.99))),Me[St+2]=Math.max(0,Math.min(255,Math.round(oo*.94))),Me[St+3]=255;let so=Math.round(ao*255);Te[St]=so,Te[St+1]=so,Te[St+2]=so,Te[St+3]=255;let io=Math.max(120,Math.min(250,Math.round((.66+(1-ao)*.28+(1-to)*.06)*255)));_e[St]=io,_e[St+1]=io,_e[St+2]=io,_e[St+3]=255}}G.putImageData(he,0,0),U.putImageData(De,0,0),ee.putImageData(Pe,0,0)}let z=Yt(V,5.2),[ae,H]=Ge(g),[ue,se]=Ge(g);{let $=rt(8,5101),j=rt(20,5102),J=rt(48,5103),Y=rt(96,5104),ie=rt(192,5105),fe=Ro(22,5106),ve=H.createImageData(g,g),ge=se.createImageData(g,g),he=ve.data,De=ge.data;for(let Me=0;Me<g;Me++){let Te=Me/g;for(let _e=0;_e<g;_e++){let qe=_e/g,Ke=ta(qe,Te,[$,j,J]),st=Y(qe,Te)*.65+ie(qe,Te)*.35,ke=fe(qe,Te),Ze=Math.max(0,Math.min(1,(ke.f2-ke.f1)/.12)),yt=Ze*Ze*(3-2*Ze),Je=Math.max(0,Math.min(1,Ke*.56+st*.24+yt*.2)),$e=106+Je*88+(st-.5)*34+(ke.id-.5)*22-(1-yt)*16,et=(Me*g+_e)*4;he[et]=Math.max(0,Math.min(255,Math.round($e*1.08))),he[et+1]=Math.max(0,Math.min(255,Math.round($e*.96))),he[et+2]=Math.max(0,Math.min(255,Math.round($e*.8))),he[et+3]=255;let bt=Math.round(Math.max(0,Math.min(1,Je))*255);De[et]=bt,De[et+1]=bt,De[et+2]=bt,De[et+3]=255}}H.putImageData(ve,0,0),se.putImageData(ge,0,0);let Pe=ze(5501);for(let Me=0;Me<2400;Me++){let Te=Pe()*g,_e=Pe()*g,qe=1+Pe()*2.9,Ke=86+Math.floor(Pe()*124),st=qe*(.58+Pe()*.5),ke=Pe()*Math.PI,Ze=168+Math.floor(Pe()*82);H.fillStyle=`rgba(${Ke},${Math.round(Ke*.94)},${Math.round(Ke*.86)},0.66)`,se.fillStyle=`rgba(${Ze},${Ze},${Ze},0.75)`;let yt=Te<10?[0,g]:Te>g-10?[0,-g]:[0],Je=_e<10?[0,g]:_e>g-10?[0,-g]:[0];for(let $e of yt)for(let et of Je)H.beginPath(),H.ellipse(Te+$e,_e+et,qe,st,ke,0,Math.PI*2),H.fill(),se.beginPath(),se.arc(Te+$e,_e+et,qe,0,Math.PI*2),se.fill()}}let ye=Yt(ue,4.4),[pe,Oe]=Ge(g),[je,we]=Ge(g);{let $=rt(6,6101),j=rt(16,6102),J=rt(40,6103),Y=rt(112,6104),ie=Oe.createImageData(g,g),fe=we.createImageData(g,g),ve=ie.data,ge=fe.data;for(let he=0;he<g;he++){let De=he/g;for(let Pe=0;Pe<g;Pe++){let Me=Pe/g,Te=ta(Me,De,[$,j])*.11,_e=(Me*18+De*3+Te*9.5)*Math.PI*2,qe=Math.pow(.5+.5*Math.sin(_e+.35*Math.sin(_e)),1.25),Ke=.5+.5*Math.sin((Me*9-De*6+Te*5)*Math.PI*2),st=ta(Me,De,[$,j,J]),ke=Y(Me,De),Ze=Math.max(0,Math.min(1,qe*.52+Ke*.14+st*.24+ke*.1)),yt=148+Ze*68+(ke-.5)*26,Je=(he*g+Pe)*4;ve[Je]=Math.max(0,Math.min(255,Math.round(yt*1.08))),ve[Je+1]=Math.max(0,Math.min(255,Math.round(yt*.98))),ve[Je+2]=Math.max(0,Math.min(255,Math.round(yt*.8))),ve[Je+3]=255;let $e=Math.round(Ze*255);ge[Je]=$e,ge[Je+1]=$e,ge[Je+2]=$e,ge[Je+3]=255}}Oe.putImageData(ie,0,0),we.putImageData(fe,0,0)}let Xe=Yt(je,4.2),wt={grass:Ua(L),rock:Ua(B),soil:Ua(ae),sand:Ua(pe)},[_,re]=Ge(512);re.clearRect(0,0,512,512);{let $=ze(7001),j=(J,Y,ie,fe,ve)=>{let ge=J+Math.cos(ie)*fe,he=Y+Math.sin(ie)*fe;re.strokeStyle=ve===0?"#423524":"#3a3320",re.lineWidth=ve===0?7:3.5,re.lineCap="round",re.beginPath(),re.moveTo(J,Y),re.lineTo(ge,he),re.stroke();let De=Math.max(14,Math.floor(fe*.26));for(let Pe=1;Pe<=De;Pe++){let Me=Pe/De,Te=J+(ge-J)*Me,_e=Y+(he-Y)*Me,qe=Math.sin(Math.min(1,Me*.92+.08)*Math.PI*.78)*(ve===0?1.15:.92);for(let Ke of[-1,1])for(let st=0;st<3;st++){let ke=ie+Ke*(.42+$()*.78)+($()-.5)*.28,Ze=(8+$()*18)*(.55+qe*.65),yt=Te+Math.cos(ke)*Ze,Je=_e+Math.sin(ke)*Ze,$e=.42+Me*.34+$()*.24,et=Math.min(255,Math.round(40*$e+18)),bt=Math.min(255,Math.round(74*$e+28)),la=Math.min(255,Math.round(38*$e+16));re.strokeStyle=`rgb(${et},${bt},${la})`,re.lineWidth=1.4+$()*1.6,re.beginPath(),re.moveTo(Te,_e),re.lineTo(yt,Je),re.stroke()}}if(ve===0)for(let Pe=0;Pe<9;Pe++){let Me=.08+Pe/8*.8,Te=J+(ge-J)*Me,_e=Y+(he-Y)*Me,qe=fe*(.54-Me*.46);j(Te,_e,ie-1.1-$()*.42,qe,1),j(Te,_e,ie+1.1+$()*.42,qe,1)}};j(256,492,-Math.PI*.5,448,0),j(256,476,-Math.PI*.5-.42,290,1),j(256,476,-Math.PI*.5+.42,290,1)}let[Ve,O]=Ge(512);O.clearRect(0,0,512,512);{let $=ze(7209);O.strokeStyle="#3d2d1d",O.lineWidth=6,O.lineCap="round";for(let j=0;j<5;j++){let J=-Math.PI*.5+(j-2)*.36;O.beginPath(),O.moveTo(256,485),O.lineTo(256+Math.cos(J)*320,485+Math.sin(J)*320),O.stroke()}for(let j=0;j<280;j++){let J=Math.pow($(),.65)*205,Y=$()*Math.PI*2,ie=256+Math.cos(Y)*J,fe=250+Math.sin(Y)*J*.92,ve=14+$()*18,ge=26+$()*34,he=Y+($()-.5)*.8,De=.45+(1-J/240)*.25+$()*.42;O.save(),O.translate(ie,fe),O.rotate(he),O.fillStyle=`rgb(${Math.min(255,Math.round(46*De+18))},${Math.min(255,Math.round(145*De+34))},${Math.min(255,Math.round(78*De+20))})`,O.beginPath(),O.moveTo(0,-ge*.5),O.quadraticCurveTo(ve*.65,0,0,ge*.5),O.quadraticCurveTo(-ve*.65,0,0,-ge*.5),O.fill(),O.restore()}}let[K,ce]=Ge(512);ce.clearRect(0,0,512,512);{let $=ze(8123);for(let j=0;j<95;j++){let J=56+$()*400,Y=508,ie=150+$()*310,fe=($()-.5)*220,ve=6+$()*11,ge=ce.createLinearGradient(J,Y,J+fe,Y-ie),he=$();ge.addColorStop(0,"rgb(34, 48, 22)"),ge.addColorStop(.45,`rgb(${68+Math.floor(he*28)}, ${108+Math.floor(he*28)}, ${34+Math.floor(he*16)})`),ge.addColorStop(1,`rgb(${128+Math.floor(he*46)}, ${154+Math.floor(he*36)}, ${56+Math.floor(he*24)})`),ce.fillStyle=ge,ce.beginPath(),ce.moveTo(J-ve*.5,Y),ce.quadraticCurveTo(J+fe*.35-ve*.35,Y-ie*.55,J+fe,Y-ie),ce.quadraticCurveTo(J+fe*.35+ve*.35,Y-ie*.55,J+ve*.5,Y),ce.closePath(),ce.fill()}}let[Re,Be]=Ge(256),[Ye,at]=Ge(256);{let $=ze(9101);Be.fillStyle="#3d2d20",Be.fillRect(0,0,256,256),at.fillStyle="#707070",at.fillRect(0,0,256,256);for(let j=0;j<420;j++){let J=$()*256,Y=$()*256,ie=2+$()*6,fe=24+$()*88,ve=$()<.48;Be.fillStyle=ve?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",Be.fillRect(J,Y,ie,fe),at.fillStyle=ve?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",at.fillRect(J,Y,ie,fe)}}let nt=Yt(Ye,3.8),[X,q]=Ge(128),te=q.createRadialGradient(64,64,4,64,64,62);te.addColorStop(0,"rgba(10, 18, 13, 0.46)"),te.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),te.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),te.addColorStop(1,"rgba(10, 18, 13, 0.0)"),q.fillStyle=te,q.fillRect(0,0,128,128);let[Z,Q]=Ge(256);Q.clearRect(0,0,256,256);{let $=ze(6411);Q.fillStyle="#261a10",Q.fillRect(123,28,10,228);for(let j=0;j<34;j++){let J=j/34,Y=(112-86*J)*(.62+$()*.48);for(let ie of[-1,1])Q.save(),Q.translate(128,194-170*J),Q.rotate(ie*(1.93-.92*J+($()-.5)*.48)),Q.drawImage(_,-Y*.29,-Y,Y*.58,Y),Q.restore()}}let[xe,Ie]=Ge(256);Ie.clearRect(0,0,256,256);{let $=ze(7417);Ie.fillStyle="#412e1d",Ie.fillRect(119,138,18,114);for(let j=0;j<95;j++){let J=$()*Math.PI*2,Y=Math.pow($(),.55)*86,ie=128+Math.cos(J)*Y,fe=96+Math.sin(J)*Y*.68,ve=18+$()*20,ge=.48+(1-fe/180)*.4+$()*.22;Ie.fillStyle=`rgb(${Math.min(255,Math.round(44*ge+16))},${Math.min(255,Math.round(138*ge+30))},${Math.min(255,Math.round(74*ge+18))})`,Ie.beginPath(),Ie.arc(ie,fe,ve,0,Math.PI*2),Ie.fill()}}let[be,Ce]=Ge(256);Ce.clearRect(0,0,256,256);{let $=ze(4421),j=4+Math.floor($()*3),J=[];for(let Y=0;Y<j;Y++){let ie=20+$()*216,fe=22+$()*36,ve=ie+($()-.5)*60,ge=14+$()*110,he=.7+$()*.3;J.push({bx:ie,w:fe,tipX:ve,tipY:ge,mid:ve+($()-.5)*10,c1:`rgb(${Math.round(190*he)},${Math.round(184*he)},${Math.round(176*he)})`,c2:`rgb(${Math.round(130*he)},${Math.round(124*he)},${Math.round(118*he)})`})}J.sort((Y,ie)=>Y.tipY-ie.tipY);for(let Y of J)Ce.fillStyle=Y.c1,Ce.beginPath(),Ce.moveTo(Y.tipX,Y.tipY),Ce.lineTo(Y.mid,Y.tipY+(254-Y.tipY)*.45),Ce.lineTo(Y.bx-Y.w,254),Ce.lineTo(Y.bx,254),Ce.closePath(),Ce.fill(),Ce.fillStyle=Y.c2,Ce.beginPath(),Ce.moveTo(Y.tipX,Y.tipY),Ce.lineTo(Y.bx,254),Ce.lineTo(Y.bx+Y.w,254),Ce.closePath(),Ce.fill()}let[Mt,gt]=Ge(128);gt.clearRect(0,0,128,128);{let $=ze(5279),j=2+Math.floor($()*3);for(let J=0;J<j;J++){let Y=34+$()*60,ie=116-$()*6,fe=16+$()*20,ve=10+$()*12,ge=.72+$()*.28;gt.fillStyle=`rgb(${Math.round(176*ge)},${Math.round(172*ge)},${Math.round(166*ge)})`,gt.beginPath(),gt.ellipse(Y,ie,fe,ve,0,Math.PI,2*Math.PI),gt.lineTo(Y+fe,ie+4),gt.lineTo(Y-fe,ie+4),gt.closePath(),gt.fill()}gt.fillStyle="rgba(40, 38, 35, 0.35)",gt.fillRect(10,118,108,8)}let Ut=He(a,!0,e,2),Ee=He(h,!1,e,2),qt=He(r,!1,e,2),ot=He(u,!0,e,2),ia=He(p,!1,e,2),ba=He(T,!1,e,3),ra=He(f,!0,e,1),Ma=He(L,!0,e,1),na=He(F,!1,e,1),Xt=He(B,!0,e,1),xa=He(z,!1,e,1),Zt=He(ae,!0,e,1),Jt=He(ye,!1,e,1),Oo=He(pe,!0,e,1),$o=He(Xe,!1,e,1),Uo=He(_,!0,e,1,!0),qo=He(Ve,!0,e,1,!0),Wo=He(Z,!0,e,1,!0),Ko=He(xe,!0,e,1,!0),jo=He(be,!0,e,1,!0),Yo=He(Mt,!0,e,1,!0),Qo=He(K,!0,e,1,!0),Xo=He(Re,!0,e,1),Zo=He(nt,!1,e,1),Jo=He(X,!0,e,1,!0),es=He(V,!1,e,4),ts=He(W,!1,e,4),as=mr();return{cloudNoise:as,hullPanelMap:Ut,hullPanelNormal:Ee,hullPanelRoughness:qt,heatshieldMap:ot,heatshieldBump:ia,goldFoilBump:ba,solarCellMap:ra,grassAlbedo:Ma,grassNormal:na,rockAlbedo:Xt,rockNormal:xa,soilAlbedo:Zt,soilNormal:Jt,sandAlbedo:Oo,sandNormal:$o,detailMeans:wt,pineBoughMap:Uo,jungleLeafMap:qo,pineBillboardMap:Wo,jungleBillboardMap:Ko,spireBillboardMap:jo,rockBillboardMap:Yo,grassBladeMap:Qo,barkMap:Xo,barkNormal:Zo,softShadowDisc:Jo,terrainDetailBump:es,terrainDetailRoughness:ts,dispose:()=>{as.dispose(),Ut.dispose(),Ee.dispose(),qt.dispose(),ot.dispose(),ia.dispose(),ba.dispose(),ra.dispose(),Ma.dispose(),na.dispose(),Xt.dispose(),xa.dispose(),Zt.dispose(),Jt.dispose(),Oo.dispose(),$o.dispose(),Uo.dispose(),qo.dispose(),Wo.dispose(),Ko.dispose(),jo.dispose(),Yo.dispose(),Qo.dispose(),Xo.dispose(),Zo.dispose(),Jo.dispose(),es.dispose(),ts.dispose()}}}var tt=globalThis.THREE,aa=.49,fr=new tt.Vector3(0,Math.cos(aa),Math.sin(aa)),Bo=36e5,vr=42e5,Qt=2,si=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function gr(o,e){for(let t=0;t<500;t++){let a=2*o()-1,s=o()*Math.PI*2,i=Math.sqrt(1-a*a),n=new tt.Vector3(i*Math.cos(s),a,i*Math.sin(s));if(Math.abs(n.dot(fr))>=e)return n}return new tt.Vector3(.6,.6,.5).normalize()}function yr(o){let e=ze(o+4201),t=13e3,a=2400,i=t+a+120,n=new Float32Array(i*3),r=new Float32Array(i*3),l=new Float32Array(i),c=new Float32Array(i);for(let p=0;p<i;p++){let v=p>=t+a,m=!v&&p>=t,y=e()<(v?.5:.62),C=e()*Math.PI*2,T=y?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),S=Math.sin(T),f=S*Math.cos(C),x=Math.cos(T),M=S*Math.sin(C),b=x*Math.cos(aa)-M*Math.sin(aa),k=x*Math.sin(aa)+M*Math.cos(aa);x=b,M=k,n[p*3]=f*Bo,n[p*3+1]=x*Bo,n[p*3+2]=M*Bo;let w=si[Math.floor(e()*si.length)],g;v?g=.9+e()*.35:m?g=.35+Math.pow(e(),1.6)*.55:g=Math.pow(e(),2.6)*.7+.1,r[p*3]=w[0]*g,r[p*3+1]=w[1]*g,r[p*3+2]=w[2]*g,v?(l[p]=2.2+e()*1.2,c[p]=1):m?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new tt.BufferGeometry;h.setAttribute("position",new tt.BufferAttribute(n,3)),h.setAttribute("color",new tt.BufferAttribute(r,3)),h.setAttribute("aSize",new tt.BufferAttribute(l,1)),h.setAttribute("aBright",new tt.BufferAttribute(c,1));let u=new tt.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:tt.AdditiveBlending}),d=new tt.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function va(o,e){let t=new Float32Array(o.length*e);return o.forEach((a,s)=>{t[s*e]=a.x,t[s*e+1]=a.y,t[s*e+2]=a.z,e===4&&(t[s*e+3]=a.w)}),t}function br(o){let e=ze(o+9173),t=[],a=[],s=[],i=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Qt;l++){let c=gr(e,.45),h=Math.abs(c.y)<.9?new tt.Vector3(0,1,0):new tt.Vector3(1,0,0),u=new tt.Vector3().crossVectors(h,c).normalize(),d=new tt.Vector3().crossVectors(c,u).normalize(),p=r[l%r.length],v=m=>m[0]+(m[1]-m[0])*e();t.push(c),a.push(u),s.push(d),i.push(new tt.Vector4(v(p.radius),v(p.ratio),e()*Math.PI,v(p.bright))),n.push(new tt.Vector3(...p.color))}return{dirs:t,us:a,vs:s,params:i,colors:n}}function qa(o){let e=new tt.Group,t=yr(o),a=br(o);e.add(t.points);let s=new tt.SphereGeometry(vr,48,32),i=new tt.ShaderMaterial({side:tt.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:va(a.dirs,3)},uGalU:{value:va(a.us,3)},uGalV:{value:va(a.vs,3)},uGalP:{value:va(a.params,4)},uGalCol:{value:va(a.colors,3)}},vertexShader:`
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
      uniform vec3 uGalDir[${Qt}];
      uniform vec3 uGalU[${Qt}];
      uniform vec3 uGalV[${Qt}];
      uniform vec4 uGalP[${Qt}];
      uniform vec3 uGalCol[${Qt}];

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
        for (int i = 0; i < ${Qt}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `}),n=new tt.Mesh(s,i);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let l=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=l,i.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),s.dispose(),i.dispose()}}}var ii=2.2,Fo=1.52,oa=.43,Lo=.12,Wa=.121;function Io(o,e){return Fe(o,ne(e,-xt(o,e)))}function ri(o,e){return{localDir:o,forward:de(Io(e,o)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function Do(o,e,t){let a=it(o.forward,o.localDir);o.forward=de(Fe(ne(o.forward,Math.cos(e)),ne(a,Math.sin(e)))),o.facingYaw-=e,o.pitch=Math.max(-.65,Math.min(1.24,o.pitch+t))}function ni(o,e){o.height===0&&o.verticalSpeed===0&&(o.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),o.landing=0)}function li(o,e,t,a,s,i){if(e===0)return;o.time+=e;let n=it(o.forward,o.localDir),r=Fe(ne(o.forward,t),ne(n,a)),l=ne(r,ii/Math.max(1,Math.hypot(t,a))),c=o.height>0||o.verticalSpeed>0,h=Math.exp(-(c?2.6:15)*e);if(o.velocity=Fe(ne(o.velocity,h),ne(l,1-h)),o.speed=Se(o.velocity),o.speed>.01){let d=Math.atan2(xt(o.velocity,n),xt(o.velocity,o.forward))-o.facingYaw;o.facingYaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-16*e)),o.localDir=de(Fe(o.localDir,ne(o.velocity,e/(s*1e3)))),o.forward=de(Io(o.forward,o.localDir)),o.velocity=Io(o.velocity,o.localDir),c||(o.phase=(o.phase+o.speed*e/Fo)%1)}o.landing*=Math.exp(-10*e),c&&(o.height+=(o.verticalSpeed-i*e*.5)*e,o.verticalSpeed-=i*e,o.height<=0&&(o.height=0,o.verticalSpeed=0,o.landing=1))}function ci(o,e=0,t=0){let a=Math.min(1,o.height/.28),s=Math.min(1,o.speed/ii)*(1-a),i=o.phase*2*Math.PI,n=Math.sin(i)*s,r=Math.cos(i)*s,l=Math.abs(Wa*t-Fo*.25*r*e);return{hips:.96-(.052+.04*Math.cos(2*i))*s-.085*o.landing-l,walk:s,air:a,sway:n,swing:r,slopeForward:e,slopeRight:t}}function hi(o,e,{hips:t,walk:a,air:s,slopeForward:i,slopeRight:n}){let r=(o+(e===1?.5:0))%1,l=Math.max(0,2*r-1),c=Math.sin(Math.PI*l),u=(.25-r+l*l*(3-2*l))*Fo*a-e*.18*s,d=u*i+e*Wa*n,p=t-Lo-d-.16*c*c*a-(.17-e*.07)*s,v=Math.acos(Math.min(1,Math.hypot(p,u)/(2*oa))),m=Math.atan2(u,p)+v,y=-2*v,C=Math.atan(i)-m-y-.34*c*c*a-.3*s;return{hip:m,knee:y,ankle:C}}var Ne=globalThis.THREE;function Mr(o,e,t,a){let s=new Ne.BoxGeometry(1,1,1,5,5,5),{position:i,normal:n}=s.attributes,r=new Ne.Vector3(o/2-a,e/2-a,t/2-a),l=new Ne.Vector3;for(let c=0;c<i.count;c++){l.fromBufferAttribute(i,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),n.setXYZ(c,l.x,l.y,l.z),i.setXYZ(c,r.x*h+a*l.x,r.y*u+a*l.y,r.z*d+a*l.z)}return s}function xr(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new Ne.CanvasTexture(o);return t.colorSpace=Ne.SRGBColorSpace,t}function di(o){let e=new Ne.Group;e.scale.setScalar(.001),e.name="astronaut";let t=ti(),a=xr(),s=(A,R,P,F)=>new Ne.MeshStandardMaterial({color:A,roughness:R,metalness:P,...F}),i=s(16776434,.84,0,{...t,normalScale:new Ne.Vector2(.68,.68)}),n=s(16119802,.32,.22),r=s(16736798,.42,.16),l=s(2634564,.76,.06,t),c=s(7767704,.34,.68),h=s(1383465,.64,.04),u=new Ne.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=s(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function p(A,R,P,F,B){return R.position.set(P,F,B),A.add(R),R}let v=(A,R,P,F)=>p(A,new Ne.Group,R,P,F);function m(A,R,P,F,B,G){let V=new Ne.Mesh(P,R);return V.castShadow=!0,V.receiveShadow=!0,p(A,V,F,B,G)}let y=(A,R,P,F,B,G,V,U,W)=>m(A,R,Mr(G,V,U,W),P,F,B);function C(A,R,P,F,B,G,V,U){let W=m(A,R,new Ne.SphereGeometry(1,24,16),P,F,B);return W.scale.set(G,V,U),W}let T=(A,R,P,F,B)=>m(A,R,new Ne.CylinderGeometry(F,F,B,24),0,P,0);function S(A,R,P){let F=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([B,G])=>new Ne.Vector2(B*P,-G*R));m(A,i,new Ne.LatheGeometry(F,20),0,0,0)}let f=p(e,new Ne.Mesh(new Ne.PlaneGeometry(1.18,.9),new Ne.MeshBasicMaterial({map:o.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);f.rotation.x=-Math.PI/2;let x=v(e,0,0,0);y(x,l,0,.015,0,.43,.25,.32,.11);let M=v(x,0,.055,0);y(M,i,0,.25,0,.466,.55,.36,.134),y(M,h,0,.033,0,.47,.09,.37,.04),y(M,c,0,.033,-.181,.14,.074,.04,.016),y(M,n,0,.387,-.014,.51,.264,.37,.102),y(M,l,0,.32,-.202,.287,.19,.081,.032),y(M,r,0,.357,-.244,.237,.065,.02,.009),y(M,d,.05,.29,-.244,.117,.021,.014,.006),T(M,l,.523,.184,.067),T(M,c,.561,.193,.033);let b=v(M,0,.716,-.015);C(b,n,0,0,0,.203,.206,.21);for(let[A,R,P,F]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])m(b,A,new Ne.SphereGeometry(R,36,22,1.5*Math.PI-P,2*P,Math.PI/2-F,2*F),0,0,0);y(b,c,0,-.024,.198,.14,.065,.028,.012),y(b,d,0,-.024,.214,.091,.016,.008,.003);let k=v(M,0,.284,.237);y(k,l,0,0,-.03,.42,.55,.17,.057),y(k,n,0,.013,.054,.36,.51,.181,.048),y(k,c,0,.056,.145,.302,.325,.021,.01),m(k,s(16777215,.49,.13,{map:a}),new Ne.PlaneGeometry(.28,.3),0,.056,.157),y(k,h,0,-.163,.144,.29,.07,.028,.012),y(k,d,.055,-.163,.16,.124,.018,.008,.003);let w=[];for(let A of[-1,1]){let R=v(b,A*.192,-.012,0);R.rotation.z=-A*Math.PI/2,T(R,h,0,.082,.045),T(R,n,.027,.066,.032),T(R,r,.045,.039,.009);let P=v(k,A*.198,0,.014);m(P,c,new Ne.CapsuleGeometry(.053,.302,6,16),0,0,0),T(P,r,.088,.055,.065),T(P,h,-.103,.056,.037);let F=new Ne.CatmullRomCurve3([new Ne.Vector3(A*.193,.14,.25),new Ne.Vector3(A*.245,.015,.21),new Ne.Vector3(A*.244,.003,-.054),new Ne.Vector3(A*.133,.18,-.173)]);m(M,c,new Ne.TubeGeometry(F,18,.022,8),0,0,0),C(M,r,A*.133,.18,-.173,.041,.041,.036);let B=v(x,A*Wa,0,0);S(B,oa,.12),y(B,n,A*.101,-.21,.008,.058,.167,.153,.024),T(B,r,-.3,.11,.044);let G=v(B,0,-oa,0);C(G,l,0,0,0,.104,.124,.106),y(G,c,0,0,-.086,.172,.161,.084,.04),S(G,oa,.108),T(G,c,-.294,.101,.049);let V=v(G,0,-oa,0);T(V,l,.035,.098,.16),y(V,h,0,-Lo+.032,-.046,.213,.064,.343,.025),y(V,n,0,-.014,-.042,.205,.132,.31,.061),y(V,c,0,-.034,-.165,.204,.077,.104,.035);let U=v(M,A*.288,.424,0);S(U,.312,.095),C(U,n,0,0,0,.109,.112,.12),T(U,r,-.097,.099,.055);let W=v(U,0,-.312,0);C(W,l,0,0,0,.081,.091,.084),S(W,.25,.089),T(W,c,-.21,.082,.054),T(W,r,-.25,.076,.033);let ee=v(W,0,-.272,0);C(ee,h,0,-.069,0,.065,.102,.077),C(ee,n,A*.027,-.04,0,.052,.073,.071),C(ee,l,-A*.042,-.058,-.057,.031,.056,.033),w.push({side:A,hip:B,knee:G,ankle:V,shoulder:U,elbow:W,wrist:ee})}function g(A,R){let F=(1-Math.min(1,A.height/.28))/Math.max(.94,R.y),B=ci(A,Ne.MathUtils.clamp(R.z*F,-.35,.35),Ne.MathUtils.clamp(-R.x*F,-.35,.35)),{hips:G,walk:V,air:U,sway:W,swing:ee}=B,z=Math.sin(A.time*2.3)*(1-V);f.material.opacity=1/(1+2*A.height),f.quaternion.setFromUnitVectors(new Ne.Vector3(0,0,1),R),x.position.set(.027*W,G+A.height,0),M.position.y=.055+.006*z,M.rotation.set(-.045-.104*V-.15*A.landing,.14*ee,.047*W),b.rotation.set(-M.rotation.x*.74+.023*z,-.1*ee,-.035*W);for(let{side:ae,hip:H,knee:ue,ankle:se,shoulder:ye,elbow:pe,wrist:Oe}of w){let je=hi(A.phase,ae,B);H.rotation.x=je.hip,ue.rotation.x=je.knee,se.rotation.x=je.ankle,se.rotation.z=Math.atan(B.slopeRight),ye.rotation.set(-.14+ae*(.47*ee+.38*U),0,ae*(.1+.4*U+.065*V+.015*z)),pe.rotation.x=.33+.28*V+.17*ae*ee+.32*U,Oe.rotation.x=-.14+.09*ae*W}}function L(){let A=new Set;e.traverse(R=>{R.isMesh&&(R.geometry.dispose(),A.add(R.material))});for(let R of A)R.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:g,dispose:L}}var I=globalThis.THREE;function Vo(o){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}function wr(){let o=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new I.LatheGeometry(o.map(([s,i])=>new I.Vector2(s,i)),32),t=new I.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=o.map(([,,s])=>new I.Color(s));for(let s=0;s<t.count;s++){let i=a[s%o.length];t.setXYZ(s,i.r,i.g,i.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function ui(o,e){let t=new I.Group,a=.001;t.scale.setScalar(a);let s=Ca[o.finish],i=jt(o),n=o.utility==="solar_wings",r=o.wings==="swept"?1.18:.28,l=[],c=9607065,h=2698805,u=13289147;function d(X,q,te,Z,Q,xe,Ie,be=0){let Ce=new I.Matrix4().makeRotationZ(be);Ce.scale(new I.Vector3(Q,xe,Ie)).setPosition(q,te,Z),l.push({matrix:Ce,color:X})}let p=new I.Color(s.primaryHex);p.r>.75&&p.g>.75&&p.b>.75&&p.multiplyScalar(.84);let v=new I.MeshPhysicalMaterial({color:p,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new I.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),m=new I.MeshStandardMaterial({color:new I.Color(s.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new I.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),y=new I.MeshStandardMaterial({color:new I.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),C=new I.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),T=new I.MeshStandardMaterial({color:c,metalness:.72,roughness:.31,envMapIntensity:1.3}),S=T.clone();S.color.setHex(16777215),S.vertexColors=!0,S.metalness=.58,S.envMapIntensity=1.85;let f=new I.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),x=new I.MeshPhysicalMaterial({color:726306,metalness:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new I.Color(596524),emissiveIntensity:.28,envMapIntensity:1.45}),M=new I.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),b=new I.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new I.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65});if(o.hull==="vanguard"){let X=new I.Shape;X.moveTo(-2.1,-1),X.lineTo(2.1,-1),X.lineTo(1.5,1.05),X.lineTo(-1.5,1.05),X.closePath();let q=new I.ExtrudeGeometry(X,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});q.translate(0,0,-5.25),Vo(q);let te=new I.Mesh(q,v);te.castShadow=!0,te.receiveShadow=!0,t.add(te);let Z=[new I.Vector2(.01,5.2),new I.Vector2(.42,4.6),new I.Vector2(1.08,3),new I.Vector2(1.58,1.2),new I.Vector2(1.85,0)],Q=new I.LatheGeometry(Z.reverse(),24);Q.rotateX(-Math.PI/2),Q.scale(1.12,.72,1);let xe=new I.Mesh(Q,v);xe.position.set(0,.02,-5.65),xe.castShadow=!0,t.add(xe);let Ie=new I.BoxGeometry(4.2,.28,12.2),be=new I.Mesh(Ie,C);be.position.set(0,-1.25,-.4),t.add(be);let Ce=new I.Mesh(new I.BoxGeometry(1.15,.48,7.6),m);Ce.position.set(0,1.52,.8),t.add(Ce);let Mt=new I.Mesh(new I.TorusGeometry(.68,.095,8,32),T);Mt.rotation.x=Math.PI/2,Mt.position.set(0,1.82,.4),t.add(Mt);let gt=new I.Mesh(new I.CylinderGeometry(.59,.78,.32,24),m);gt.position.set(0,1.68,.4),t.add(gt),d(h,0,0,5.81,3.32,2.14,.12),d(c,0,1.79,3.64,1.08,.095,1.96);let Ut=new I.TorusGeometry(.23,.052,6,16);for(let Ee of[-1,1]){d(c,Ee*1.81,0,5.86,.14,2.68,.16,Ee*.29),d(u,Ee*1.52,1.15,5.86,.38,.12,.18),d(h,Ee*1.05,1.47,.64,.76,.12,8.1),d(c,Ee*1.47,1.52,.65,.08,.15,8.25);for(let ot=0;ot<4;ot++)d(ot===2?h:c,Ee*1.03,1.55,ot*1.96-2.26,.72,.08,1.86),d(u,Ee*.64,1.64,ot*1.96-2.26,.07,.11,1.82);for(let ot=0;ot<7;ot++)d(c,Ee*1.03,1.61,1+.22*ot,.65,.08,.08);for(let ot of[2.72,4.54])d(h,Ee*.45,1.85,ot,.1,.06,.15),d(u,Ee*.45,1.89,ot,.055,.035,.065);d(c,Ee*.85,1.07,5.93,1.54,.065,.18),d(10318664,Ee*1.54,.33,5.92,.045,1.28,.09),d(c,Ee*1.46,.33,5.92,.045,1.28,.09);let qt=new I.Mesh(Ut,T);qt.position.set(Ee*1.06,.64,5.99),t.add(qt),d(1053207,Ee*1.06,.64,5.93,.42,.42,.105),d(u,Ee*.36,1.88,.4,.065,.085,.76),d(c,0,1.88,.4+Ee*.35,.72,.085,.07)}}else if(o.hull==="meridian"){let X=new I.CylinderGeometry(1.85,2.05,8.8,24);X.rotateX(Math.PI/2);let q=new I.Mesh(X,v);q.position.set(0,0,-1.6),q.castShadow=!0,t.add(q);let te=new I.CylinderGeometry(.65,1.85,3.6,24);te.rotateX(-Math.PI/2);let Z=new I.Mesh(te,v);Z.position.set(0,0,-7.8),t.add(Z);let Q=new I.Mesh(new I.CylinderGeometry(1.65,1.65,4,16),f);Q.rotation.x=Math.PI/2,Q.position.set(0,0,4.6),t.add(Q);for(let Ie of[-1,1]){let be=new I.Mesh(new I.CapsuleGeometry(.78,5.2,8,16),m);be.rotation.x=Math.PI/2,be.position.set(Ie*2.55,-.2,1.2),t.add(be)}let xe=new I.Mesh(new I.BoxGeometry(3.5,.25,10.6),C);xe.position.set(0,-1.92,-1),t.add(xe)}else{let X=new I.CylinderGeometry(2.8,3.25,9.6,8);X.rotateX(Math.PI/2);let q=new I.Mesh(X,v);q.castShadow=!0,t.add(q);let te=new I.Mesh(new I.CylinderGeometry(1.65,2.8,3.2,8),m);te.rotation.x=-Math.PI/2,te.position.set(0,.1,-6.3),t.add(te);for(let Q of[-1,1]){let xe=new I.Mesh(new I.BoxGeometry(1.5,2.2,7.6),v);xe.position.set(Q*3.35,-.35,.6),t.add(xe);let Ie=new I.Mesh(new I.BoxGeometry(1.56,.34,4.2),y);Ie.position.set(Q*3.35,.45,.2),t.add(Ie)}let Z=new I.Mesh(new I.CylinderGeometry(3.45,3.45,.35,8),C);Z.position.set(0,-2.65,.2),t.add(Z)}let k=new I.Group,w=o.hull==="vanguard"?-4.3:o.hull==="meridian"?-6.1:-5.4,g=o.hull==="atlas"?1.55:1.02;k.position.set(0,g,w);let L=new I.SphereGeometry(1.18,18,12,0,Math.PI*2,0,Math.PI*.55);L.scale(1.05,.62,1.95);let A=new I.Mesh(L,x);k.add(A);let R=new I.Mesh(new I.TorusGeometry(1.18,.08,8,20,Math.PI),m);R.scale.set(1.05,.65,1),R.position.set(0,.02,.3),k.add(R);let P=new I.Mesh(new I.BoxGeometry(.42,.08,3.2),y);P.position.set(0,-.18,-2.1),k.add(P),t.add(k);let F=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05,B=F+(o.hull==="meridian"?1.28:.55);if(o.wings==="delta"){let X=n?.78:5.4,q=new I.Shape;q.moveTo(0,-4.4),q.lineTo(X,1.8),q.lineTo(X,3.8),q.lineTo(0,4.1),q.closePath();let te=new I.ExtrudeGeometry(q,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});te.rotateX(Math.PI/2),Vo(te);for(let Z of[-1,1]){let Q=Z*(F-.35),xe=new I.Mesh(te,v);xe.scale.x=Z,xe.position.set(Q,-.32,.35),xe.castShadow=!0,t.add(xe);let Ie=n?Z*(F-.48):Q+Z*(X-.08),be=new I.Mesh(new I.BoxGeometry(.2,2.15,2.35),m);if(be.position.set(Ie+Z*.2,n?1.32:.62,3.15),be.rotation.z=Z*(n?-.42:-.22),t.add(be),n){d(u,Ie+Z*.64,2.31,3.15,.21,.07,2.36,be.rotation.z),d(c,be.position.x,1.32,4.35,.22,2.15,.08,be.rotation.z);continue}let Ce=new I.Mesh(new I.BoxGeometry(.24,.36,2.2),y);Ce.position.set(Ie+Z*.36,1.38,3.15),Ce.rotation.z=Z*-.22,t.add(Ce)}}else if(o.wings==="swept"){let q=new I.Shape;q.moveTo(0,-2),q.lineTo(6.4,1.6),q.lineTo(6.4-.2,2.9),q.lineTo(0,1.2),q.closePath();let te=new I.ExtrudeGeometry(q,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});te.rotateX(Math.PI/2),Vo(te);for(let Z of[-1,1]){let Q=new I.Mesh(te,v);Q.scale.x=Z,Q.position.set(Z*(F-.25),-.15,.6),t.add(Q);let xe=new I.Mesh(new I.BoxGeometry(2.1,.14,.9),y);xe.position.set(Z*(F+.5),.1,-4.1),xe.rotation.y=Z*-.35,t.add(xe)}for(let Z of[-1,1]){let Q=new I.Mesh(new I.BoxGeometry(.18,2.8,2.4),m);Q.position.set(Z*1.45,1.65,3.8),Q.rotation.z=Z*-.45,t.add(Q)}}else for(let X of[-1,1]){let q=new I.Mesh(new I.BoxGeometry(1.1,.42,7.2),m);q.position.set(X*(F+.35),-.5,1),t.add(q);let te=new I.Mesh(new I.CylinderGeometry(.32,.42,4.4,12),y);te.rotation.x=Math.PI/2,te.position.set(X*(F+.95),-.5,1.4),t.add(te)}let G=[],V=[],U=wr(),W=o.hull==="meridian"?6.4:o.hull==="atlas"?4.7:5.65,ee=o.engine==="methalox"?[[0,.52,W],[-1.25,-.45,W],[1.25,-.45,W]]:o.engine==="nerva"?[[0,0,W]]:[[-1.35,0,W],[1.35,0,W]],z=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,ae=2.15*z,H=new I.BoxGeometry(1,1,1);H.translate(0,0,.5);for(let[X,q,te]of ee){let Z=new I.Group;Z.position.set(X,q,te);let Q=new I.Mesh(U,S);Q.scale.setScalar(z),Q.castShadow=!0,Q.receiveShadow=!0,Z.add(Q);let xe=new I.Mesh(new I.TorusGeometry(.54*z,.046,6,24),T);xe.position.z=.94*z,Z.add(xe);let Ie=new I.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new I.Color(i.plumeColorCore),emissiveIntensity:0});V.push(Ie);let be=new I.Mesh(new I.CircleGeometry(.46*z,16),Ie);be.position.z=.55*z,Z.add(be);let Ce=Rs(i.plumeColorCore,i.plumeColorOuter,G.length);G.push(Ce);let Mt=new I.Mesh(H,Ce);Mt.position.z=ae,Mt.scale.setScalar(z),Mt.frustumCulled=!1,Mt.renderOrder=800,Z.add(Mt),t.add(Z)}let ue=new I.PointLight(new I.Color(i.plumeColorOuter),0,.036,0);if(ue.position.set(0,-.4,W+6.5),t.add(ue),n){let X=new I.BoxGeometry(5.35,.068,2.35);for(let q of[-1,1]){d(h,q*(B-.2),r,1.52,.16,.18,3.72);for(let te of[-.12,3.16]){d(c,q*(B-.8),r,te,1.8,.14,.14),d(h,q*(B-.42),r,te,.25,.3,.37);let Z=new I.Mesh(X,M);Z.position.set(q*(B+2.675),r,te),Z.rotation.z=te>0?-q*.064:0,te>0&&(Z.position.y-=.17),t.add(Z)}}}else if(o.utility==="deep_dish"){let X=new I.Mesh(new I.CylinderGeometry(.14,.2,1.8,10),T);X.position.set(0,2.15,2.1),t.add(X);let q=[new I.Vector2(.01,0),new I.Vector2(.5,.1),new I.Vector2(1.15,.35),new I.Vector2(1.65,.78)],te=new I.LatheGeometry(q,24),Z=new I.Mesh(te,f);Z.position.set(0,2.85,2.1),Z.rotation.x=-.55,t.add(Z)}else if(o.utility==="radiators")for(let X of[-1,1]){let q=new I.Mesh(new I.BoxGeometry(3.4,.12,4.6),b);q.position.set(X*(F+1.4),1.35,2.6),q.rotation.z=X*.42,t.add(q)}else if(o.utility==="aux_tanks")for(let X of[-1,1]){let q=new I.Mesh(new I.CapsuleGeometry(.72,4.6,8,16),f);q.rotation.x=Math.PI/2,q.position.set(X*(F+.55),.65,1.8),t.add(q)}if(l.length){let X=new I.InstancedMesh(new I.BoxGeometry,new I.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),l.length);l.forEach(({matrix:q,color:te},Z)=>{X.setMatrixAt(Z,q),X.setColorAt(Z,new I.Color(te))}),t.add(X)}let se=[],ye=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],pe=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[X,q,te]of ye){let Z=new I.Group;Z.position.set(X,q,te);let Q=new I.Mesh(new I.CylinderGeometry(.14,.11,pe,10),T);Q.position.y=-pe*.5,Z.add(Q);let xe=new I.Mesh(new I.CylinderGeometry(.19,.19,pe*.45,10),m);if(xe.position.y=-pe*.25,Z.add(xe),o.gear==="hydraulic_skids"){let be=new I.Mesh(new I.BoxGeometry(.45,.18,2.2),m);be.position.y=-pe,Z.add(be)}else{let be=o.gear==="crater_legs"?.72:.48,Ce=new I.Mesh(new I.CylinderGeometry(be*.65,be,.22,12),m);Ce.position.y=-pe,Z.add(Ce)}t.add(Z);let Ie=new I.Vector3(Math.sign(X),0,Math.sign(te)*.3).normalize();se.push({group:Z,side:Ie,baseAngle:Math.sign(X)*.34})}let Oe=new I.SphereGeometry(.14,8,8),je=new I.Mesh(Oe,new I.MeshBasicMaterial({color:16726832,toneMapped:!1}));n?je.position.set(-B-.14,r,-1.26):je.position.set(-(F+1.2),.2,-1.2),t.add(je);let we=new I.Mesh(Oe,new I.MeshBasicMaterial({color:3458905,toneMapped:!1}));we.position.copy(je.position),we.position.x*=-1,t.add(we);let Xe=[],wt=new I.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:I.AdditiveBlending,depthWrite:!1,toneMapped:!1}),_=new I.ConeGeometry(.24,1.8,8,1,!0);_.translate(0,.9,0);let re=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[F+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(F+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let X of re){let q=new I.Mesh(_,wt);q.position.set(...X.pos),q.rotation.set(...X.rot),q.visible=!1,t.add(q),Xe.push({mesh:q,axis:X.axis})}let Ve=Is(),O=new I.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);O.rotateX(-Math.PI/2),O.scale(1.38,.62,1.78);let K=new I.Mesh(O,Ve);K.position.set(0,-.15,-1.2),K.renderOrder=801,t.add(K);let ce=document.createElement("canvas");ce.width=128,ce.height=128;let Re=ce.getContext("2d"),Be=Re.createRadialGradient(64,64,8,64,64,62);Be.addColorStop(0,"rgba(0,0,0,0.68)"),Be.addColorStop(.55,"rgba(0,0,0,0.32)"),Be.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=Be,Re.fillRect(0,0,128,128);let Ye=new I.CanvasTexture(ce),at=new I.Mesh(new I.CircleGeometry(7.5,24),new I.MeshBasicMaterial({map:Ye,transparent:!0,depthWrite:!1,opacity:0}));at.rotation.x=-Math.PI/2,at.position.y=-4.2,t.add(at),t.traverse(X=>{let q=X;q.isMesh&&!q.material.transparent&&(q.castShadow=!0,q.receiveShadow=!0)});let nt=(1.2+pe)*a;return{root:t,plumeMaterials:G,engineAftZ:W,nozzleOffsets:ee.map(([X,q,te])=>[X,q,te+ae]),throatMaterials:V,entryPlasmaMaterial:Ve,gearPivots:se,rcsCones:Xe,engineLight:ue,contactShadow:at,shipScaleKm:a,gearFootOffsetKm:nt,dispose:()=>{Ye.dispose(),t.traverse(X=>{X.isInstancedMesh&&X.dispose(),X.geometry&&X.geometry.dispose();let q=X.material;Array.isArray(q)?q.forEach(te=>te.dispose()):q&&q.dispose()})}}}function Sr(o,e){let t=Math.floor(o.sampleRate*e),a=o.createBuffer(2,t,o.sampleRate);for(let s=0;s<2;s++){let i=a.getChannelData(s),n=0;for(let r=0;r<t;r++){let l=r/t;n+=(Math.random()*2-1-n)*(.9-.7*l),i[r]=n*Math.pow(1-l,3)}}return a}var Ka=class{ctx=null;masterGain=null;noiseBuffer=null;hyperBus=null;hyperSub=null;hyperAirFilter=null;hyperAirGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),n=i.getChannelData(0),r=0,l=0,c=0;for(let U=0;U<s;U++){let W=Math.random()*2-1;r=.997*r+W*.029,l=.985*l+W*.032,c=.95*c+W*.048,n[U]=(r+l+c+W*.06)*1.4}let h=t.createBufferSource();h.buffer=i,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let v=t.createGain();v.gain.value=.16,h.connect(u),p.connect(v),v.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let m=t.createBufferSource();m.buffer=i,m.loop=!0;let y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=320,y.Q.value=1.2;let C=t.createGain();C.gain.value=0,m.connect(y),y.connect(C),C.connect(a),m.start(),this.noiseBuffer=i;let T=t.createGain();T.gain.value=.9;let S=t.createDynamicsCompressor();S.threshold.value=-20,S.knee.value=12,S.ratio.value=4,S.attack.value=.01,S.release.value=.4,T.connect(S),S.connect(a);let f=t.createConvolver();f.buffer=Sr(t,2.6);let x=t.createGain();x.gain.value=.3;let M=t.createGain();M.gain.value=.7,S.connect(x),x.connect(f),f.connect(M),M.connect(a),this.hyperBus=T;let b=t.createGain();b.gain.value=0,b.connect(T);let k=t.createBiquadFilter();k.type="lowpass",k.frequency.value=220,k.Q.value=1.1,k.connect(b);let w=t.createOscillator();w.type="sine",w.frequency.value=.31;let g=t.createGain();g.gain.value=60,w.connect(g),g.connect(k.frequency);let L=t.createOscillator();L.type="sawtooth",L.frequency.value=112,L.detune.value=-6;let A=t.createOscillator();A.type="sawtooth",A.frequency.value=168,A.detune.value=6;let R=t.createGain();R.gain.value=.45,L.connect(R),A.connect(R),R.connect(k);let P=t.createOscillator();P.type="sine",P.frequency.value=56;let F=t.createGain();F.gain.value=.5,P.connect(F),F.connect(b);let B=t.createBufferSource();B.buffer=i,B.loop=!0;let G=t.createBiquadFilter();G.type="bandpass",G.frequency.value=700,G.Q.value=.9;let V=t.createGain();V.gain.value=0,B.connect(G),G.connect(V),V.connect(b),L.start(),A.start(),P.start(),w.start(),B.start(),this.hyperAirFilter=G,this.hyperAirGain=V,this.hyperSub=P,this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=C,this.aeroFilter=y,this.hyperGain=b,this.hyperOscA=L,this.hyperOscB=A,this.hyperFilter=k,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter&&this.hyperAirFilter&&this.hyperAirGain){let d=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.22:0,n,.09);let p=84+d*124;this.hyperOscA.frequency.setTargetAtTime(p,n,.12),this.hyperOscB.frequency.setTargetAtTime(p*1.5,n,.12),this.hyperSub&&this.hyperSub.frequency.setTargetAtTime(p*.5,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12),this.hyperAirFilter.frequency.setTargetAtTime(700+d*2600,n,.15),this.hyperAirGain.gain.setTargetAtTime(d*.5,n,.15)}}playHyperJump(e,{jump:t=!1}={}){!this.initialized||!this.ctx||!this.hyperBus||this.muted||(e?this.scheduleHyperSpoolUp(t):this.scheduleHyperDropOut())}scheduleHyperSpoolUp(e){let t=this.ctx.currentTime+.01,a=e?2.2:1.5;if(this.scheduleToneSweep(t,{type:"sawtooth",from:58,to:300,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.16,attack:.25,detune:-8}),this.scheduleToneSweep(t,{type:"sawtooth",from:87,to:450,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.12,attack:.3,detune:8}),this.scheduleNoiseSweep(t,{type:"bandpass",from:300,to:4200,dur:a,q:1.1,peak:.2,attack:a*.8}),this.scheduleToneSweep(t,{type:"sine",from:96,to:36,dur:.9,lpFrom:400,lpTo:200,q:.7,peak:.42,attack:.03}),e){let s=t+a-.05;this.scheduleToneSweep(s,{type:"sine",from:52,to:26,dur:1.8,lpFrom:300,lpTo:120,q:.7,peak:.55,attack:.02}),this.scheduleNoiseSweep(s,{type:"lowpass",from:2200,to:300,dur:.9,q:.7,peak:.3,attack:.02})}}scheduleHyperDropOut(){let e=this.ctx.currentTime+.01;this.scheduleToneSweep(e,{type:"sawtooth",from:240,to:48,dur:.6,lpFrom:1800,lpTo:120,q:3,peak:.2,attack:.02,detune:-6}),this.scheduleToneSweep(e,{type:"sawtooth",from:360,to:72,dur:.6,lpFrom:1800,lpTo:120,q:3,peak:.14,attack:.02,detune:6}),this.scheduleNoiseSweep(e,{type:"bandpass",from:3600,to:260,dur:.6,q:1,peak:.16,attack:.04}),this.scheduleToneSweep(e+.14,{type:"sine",from:78,to:34,dur:.42,lpFrom:260,lpTo:120,q:.7,peak:.36,attack:.01})}scheduleToneSweep(e,{type:t,from:a,to:s,dur:i,lpFrom:n,lpTo:r,q:l,peak:c,attack:h,detune:u=0}){let d=this.ctx,p=d.createOscillator();p.type=t,p.frequency.setValueAtTime(a,e),p.frequency.exponentialRampToValueAtTime(s,e+i),p.detune.value=u;let v=d.createBiquadFilter();v.type="lowpass",v.Q.value=l,v.frequency.setValueAtTime(n,e),v.frequency.exponentialRampToValueAtTime(r,e+i);let m=d.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.exponentialRampToValueAtTime(c,e+h),m.gain.exponentialRampToValueAtTime(1e-4,e+i),p.connect(v),v.connect(m),m.connect(this.hyperBus),p.start(e),p.stop(e+i+.05)}scheduleNoiseSweep(e,{type:t,from:a,to:s,dur:i,q:n,peak:r,attack:l}){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;let u=c.createBiquadFilter();u.type=t,u.Q.value=n,u.frequency.setValueAtTime(a,e),u.frequency.exponentialRampToValueAtTime(s,e+i);let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(r,e+l),d.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(u),u.connect(d),d.connect(this.hyperBus),h.start(e,Math.random()),h.stop(e+i+.05)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var D=globalThis.THREE,pi=.03,sa="star-prime",Cr=24;function Tr(o){return{id:sa,name:o.name,category:"star",biome:"star",landable:!0,radius:o.radius,mu:o.mu,soiRadius:o.safeOrbitRadius*1.75,surfaceGravity:o.mu/(o.radius*o.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var kr=.8,Ar=10,Pr=.05,ja=new D.Vector3,Ae=new D.Vector3,Ya=new D.Vector3,Bt=new D.Vector3,Vt=new D.Vector3,Qe=new D.Vector3,Ue=new D.Vector3,Ft=new D.Vector3,Et=new D.Vector3,_t=new D.Vector3,Eo=new D.Vector3,Lt=new D.Vector3,$t=new D.Vector3,mi=new D.Vector3,Rr=new D.Color(1,1,1),No=new D.Raycaster;No.firstHitOnly=!0;var fi=new D.Vector2,Ho=[[0,0]];for(let o=0;o<8;o++)Ho.push([Math.cos(o/8*Math.PI*2),Math.sin(o/8*Math.PI*2)]);var Br=new D.Vector3(1,0,0),Ir=new D.Vector3(0,1,0),Fr=new D.Vector3(0,0,1),_o=new D.Vector3,vi=new D.Vector3,zo=new D.Quaternion,ga=new D.Quaternion,ya=new D.Quaternion,gi=new D.Quaternion,yi=new D.Quaternion,Qa=new D.Quaternion,bi=new D.Quaternion,Go=new D.Matrix4;function Mi(o,e,t,a=1){let s=Kt(o,e),i=Kt(o,t);return gi.set(s[0],s[1],s[2],s[3]),yi.set(i[0],i[1],i[2],i[3]),Qa.copy(yi).multiply(gi.invert()),a<1&&(bi.identity(),Qa.copy(bi).slerp(Qa,Math.max(0,Math.min(1,a)))),Qa}function Lr(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var Xa=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;hyperTrails=[];trailFrameShift=[0,0,0];afterburnAmount=0;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new D.Quaternion;targetQuat=new D.Quaternion;hyperLockedQuat=new D.Quaternion;currentTurnRate=0;angularVel=new D.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new D.Vector3(.025,.012,.035);currentCamUp=new D.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=Lr(),this.shipConfig={...a},this.shipSpecs=jt(this.shipConfig),this.audio=new Ka,this.renderer=new D.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.outputColorSpace=D.SRGBColorSpace,this.renderer.toneMapping=D.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=D.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new Da(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.lensFlare=this.isSoftwareGl?null:new Va(this.renderer),this.flareOccluders=[],this.flareShipMeshes=[],this.flareVisibility=0,this.flareColor=new D.Color(1,.95,.85),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new D.Scene,this.scene.environment=ai(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new D.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new D.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new D.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new D.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new D.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=oi(this.renderer),this.backdrop=qa(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new D.Group,this.scene.add(this.starGroup);let r=new D.BufferGeometry,l=new D.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new D.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let y=0;y<this.dustCount;y++)this.dustPositions[y*3]=(Math.random()-.5)*.14,this.dustPositions[y*3+1]=(Math.random()-.5)*.14,this.dustPositions[y*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new D.CanvasTexture(c),p=new D.BufferGeometry;p.setAttribute("position",new D.BufferAttribute(this.dustPositions,3));let v=new D.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:D.AdditiveBlending});this.dustPoints=new D.Points(p,v),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Ba,this.scene.add(this.hyperdriveVisual.group),this.buildShipVisuals(),this.currentStarNode=Sa(),this.system=ea(t===this.currentStarNode.seed?this.currentStarNode:t);let m=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,m),this.spawnAtPlanet(m,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let s of this.hyperTrails)s.clear();for(let s of this.planetVisuals.values())this.scene.remove(s.group),s.dispose();this.planetVisuals.clear();for(let s of this.asteroidBeltVisuals)this.scene.remove(s.group),s.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let s=this.starGroup.children[0];this.starGroup.remove(s),s.geometry&&s.geometry.dispose();let i=s.material;i&&!Array.isArray(i)&&i.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new Ea(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new _a(e.star),this.starGroup.add(this.pulsarVisual.group);else{let s=new D.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=Pa(e.star);let i=new D.Mesh(s,this.starSurfaceMat);this.starGroup.add(i);let n=18,r=e.star.radius*n,l=new D.PlaneGeometry(r,r);this.starCoronaMat=Ra(e.star,n/2),this.starCoronaMesh=new D.Mesh(l,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let s of e.planets){let i=new $a(s,this.textures,s.id!==t);this.planetVisuals.set(s.id,i),this.scene.add(i.group)}for(let s of e.asteroidBelts){let i=new Ga(s,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(i),this.scene.add(i.group)}let a=zt(e.sector);this.neighborStarsVisual=new Na(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(l=>l.treeTrunkInstanced),a=e.find(l=>l.treeCanopyInstanced&&!l.treeTrunkInstanced),s=t??a??e.find(l=>l.planet.landable),i=s?.ensureNearPatch();if(this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!s)return;let n=[...s.propGroup.children];t&&a&&n.push(a.treeCanopyInstanced,a.treeFarInstanced);let r=this.renderer.getViewport(new D.Vector4);try{for(let l of n)l.visible=!0,l.count=1;s.mesoPatch.visible=i.visible=!0,i.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(r),i.frustumCulled=!0,s.mesoPatch.visible=i.visible=!1;for(let l of n)l.visible=!1,l.count=l.instanceMatrix.count}}regenerateSystem(e){if(this.system=ea(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qa(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=ea(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qa(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0,{jump:!0}),this.flushTelemetryNow()}spawnAtCentralStar(){let e=ys(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new D.Vector3(...e.forward).normalize(),a=new D.Vector3(...e.up).normalize(),s=new D.Vector3().crossVectors(t,a).normalize(),i=new D.Vector3().crossVectors(s,t).normalize(),n=new D.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Qe.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.029).addScaledVector(Qe,.0095),this.currentCamUp.copy(Qe),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let s=this.system.planets.find(p=>p.id===e)||this.system.planets[0],i=ut(s,this.system.planets,this.simTimeS),n,r,l,c=null;if(s.category==="comet"){let p=de(ne(i.position,-1)),v=ne(p,-1),m=de(it([0,1,0],p)),y=de([m[0]*.88+p[0]*.34,.26,m[2]*.88+p[2]*.34]),C=s.radius*5.4;n=Fe(i.position,ne(y,C));let T=Fe(i.position,ne(v,s.radius*1.4)),S=de(We(T,n));r=new D.Vector3(...S).normalize(),l=new D.Vector3(0,1,0)}else if(a&&s.category==="planet"){let p=gs(s,this.system.planets,this.simTimeS);n=p.position,r=new D.Vector3(...p.forward).normalize(),l=new D.Vector3(...p.up).normalize(),c=p.velocity}else{let p=s.category==="asteroid"?Math.max(t,1.55):s.category==="dwarf_planet"?Math.max(t,.62):t,v=vs(s,this.system.planets,this.simTimeS,p);n=v.position,r=s.category==="asteroid"?new D.Vector3(...de(We(i.position,v.position))).normalize():new D.Vector3(...v.forward).normalize(),l=new D.Vector3(...v.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...i.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=s.id;let h=new D.Vector3().crossVectors(r,l).normalize(),u=new D.Vector3().crossVectors(h,r).normalize(),d=new D.Matrix4().makeBasis(h,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Qe.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.029).addScaledVector(Qe,.0115),this.currentCamUp.copy(Qe),this.lastTrajectoryMs=0,this.flushTelemetryNow()}buildShipVisuals(){this.builtShip=ui(this.shipConfig,this.textures),this.scene.add(this.builtShip.root),this.hyperTrails=this.builtShip.nozzleOffsets.map((e,t)=>new La(t));for(let e of this.hyperTrails)this.scene.add(e.group)}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=jt(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.root),this.builtShip.dispose();for(let a of this.hyperTrails)this.scene.remove(a.group),a.dispose();this.buildShipVisuals()}setGameState(e){this.gameState=e,e!=="playing"&&(this.keys.clear(),this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Qe.set(0,1,0).applyQuaternion(this.shipQuat),Ft.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Ft).multiplyScalar(a).addScaledVector(Qe,s).addScaledVector(Ue,-i),this.currentCamUp.copy(Qe)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=Nt(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=Nt(this.shipPos,this.system,this.simTimeS),a=We(this.shipPos,t.bodyPos),s=Se(a),i=Tt(t.body,this.simTimeS,de(a)),{surfaceRadiusKm:n}=It(t.body,i),r=s-n;if(!ms(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Se(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=At(e,this.simTimeS,this.landedLocalDir),s=(e.terrain?.maxElevation??0)+6;this.shipPos=Fe(t.position,ne(a,e.radius+s)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Nt(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(C=>C.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=ut(a,this.system.planets,this.simTimeS),i=de(ne(s.position,-1)),n=de(it([0,1,0],i)),r=de([i[0]*.78+n[0]*.52,.24,i[2]*.78+n[2]*.52]),l=-999;for(let C=0;C<42;C++){let T=(C-18)*.085,S=.06+C%7*.065,f=de([i[0]*Math.cos(T)+n[0]*Math.sin(T),S,i[2]*Math.cos(T)+n[2]*Math.sin(T)]),x=Tt(a,this.simTimeS,f),M=Wt(x,a.terrain,6),{slopeDeg:b}=It(a,x),k=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,w=0;M.normalized>k?w+=20:w-=50,M.normalized>k&&M.normalized<.44&&(w+=16),b<14&&(w+=10),w+=xt(f,i)*12,w>l&&(l=w,r=f)}let c=Tt(a,this.simTimeS,r),{surfaceRadiusKm:h}=It(a,c),u=.24;this.shipPos=Fe(s.position,ne(r,h+u));let d=de(it([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let p=new D.Vector3(...r).normalize(),v=new D.Vector3(...d).normalize(),m=new D.Vector3().crossVectors(v,p).normalize(),y=new D.Vector3().crossVectors(m,v).normalize();this.shipQuat.setFromRotationMatrix(new D.Matrix4().makeBasis(m,y,v.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Qe.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ue).multiplyScalar(-.028).addScaledVector(Qe,.0068),this.currentCamUp.copy(Qe),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.toggleEva();else if(this.eva)a==="Space"&&ni(this.eva,this.eva.frame.body.surfaceGravity);else if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingEva?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingEva&&document.pointerLockElement===this.renderer.domElement&&Do(this.eva,e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingEva&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.controllingEva)document.pointerLockElement!==this.renderer.domElement&&Do(this.eva,t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;ga.setFromAxisAngle(Ir,-t*s),ya.setFromAxisAngle(Br,-a*s),this.targetQuat.multiply(ga).multiply(ya).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.controllingEva?this.eva.distance=D.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016,Math.min(.11,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new D.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),n=t.clone().normalize();Math.abs(i.dot(n))>.96&&n.set(1,0,0);let r=new D.Vector3().crossVectors(i,n).normalize(),l=new D.Vector3().crossVectors(r,i).normalize();Go.makeBasis(r,l,i.clone().negate()),ya.setFromRotationMatrix(Go),this.targetQuat.copy(ya),this.shipQuat.slerp(ya,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,n=Nt(this.shipPos,this.system,i);this.simTimeS+=s;let r=Nt(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:ut(r.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:ut(r.body,this.system.planets,i).position,u=We(c.position,h);this.trailFrameShift=this.hyperSpeedActive?[0,0,0]:u;let d=We(this.shipPos,h),p=Se(d),v=de(d),m=Tt(r.body,i,v),{normal:y,surfaceRadiusKm:C}=It(r.body,m),T=At(r.body,i,y),S=p-C,f=Ta(r.body,p-r.body.radius),x=this.mousePitchInput,M=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let b=0,k=0,w=0;a&&(this.eva||(this.keys.has("KeyQ")&&(b+=1),this.keys.has("KeyE")&&(b-=1),b=Math.max(-1,Math.min(1,b+this.rollInput))),k=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),w=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),(k!==0||w!==0||b!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),b!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let g=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(k!==0||w!==0)&&g>0){let O=this.findBody(this.landedBodyId)||r.body,K=At(O,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Fe(this.shipPos,ne(K,.003))}if(!this.isLanded)if(this.autopilotMode==="descent"){let O=new D.Vector3(...v).lerp(Ae.set(...T),1-D.MathUtils.smoothstep(S,.012,.35)).normalize(),K=new D.Vector3().crossVectors(new D.Vector3(0,1,0),O);K.lengthSq()<.01&&K.set(1,0,0),this.alignShipToward(K.normalize(),O,t,4.5)}else if(this.sasMode==="surface_level"){let O=new D.Vector3(...T).normalize();Ue.set(0,0,-1).applyQuaternion(this.targetQuat);let K=Ue.clone().addScaledVector(O,-Ue.dot(O));K.lengthSq()<.01&&K.set(1,0,0),this.alignShipToward(K.normalize(),O,t,4.2)}else{b!==0&&(ga.setFromAxisAngle(Fr,b*1.75*t),this.targetQuat.multiply(ga).normalize());let O=this.shipQuat.angleTo(this.targetQuat);if(O>1e-5){let K=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),ce=Math.min(K,O*6.5);this.currentTurnRate=D.MathUtils.damp(this.currentTurnRate,ce,11,t);let Re=Math.min(O,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,Re)}else this.currentTurnRate=D.MathUtils.damp(this.currentTurnRate,0,12,t)}}let L=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let O of this.builtShip.rcsCones)O.mesh.visible=!this.isLanded&&(O.axis==="pitch+"&&x>.1||O.axis==="pitch-"&&x<-.1||O.axis==="yaw+"&&M>.1||O.axis==="yaw-"&&M<-.1||O.axis==="roll+"&&b>.1||O.axis==="roll-"&&b<-.1||L>.08&&(O.axis==="yaw+"||O.axis==="yaw-"));let A=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let O=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),O<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let K=Number.POSITIVE_INFINITY;for(let nt of this.system.planets){let X=ut(nt,this.system.planets,this.simTimeS),q=Se(We(X.position,this.shipPos));K=Math.min(K,Math.max(0,q-nt.radius))}Ue.set(0,0,-1).applyQuaternion(this.shipQuat);let ce=[Ue.x,Ue.y,Ue.z],Re=fs(this.hyperSpeedFactor,K),Be=Re*s,Ye=!1,at=1;for(let nt of this.system.planets){let X=ut(nt,this.system.planets,this.simTimeS),q=We(X.position,this.shipPos),te=Se(q),Z=nt.radius+(nt.terrain?.maxElevation??0)+4,Q=xt(q,ce);if(Q>0&&te<Z)Ye=!0;else if(Be>.001&&Q>0&&Q<Be+Z){let xe=Math.max(0,te*te-Q*Q);if(xe<Z*Z){let be=Math.max(0,Q-Math.sqrt(Z*Z-xe))/Be;be<at&&(at=be,Ye=be<=.02)}}}this.relVel=[ce[0]*Re,ce[1]*Re,ce[2]*Re],this.shipVel=Fe(c.velocity,this.relVel),this.shipPos=Fe(this.shipPos,ne(this.relVel,s*at)),this.gForce=D.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=D.MathUtils.damp(this.hullTempC,22,2,t),(Ye||at<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let O=Math.max(this.hyperStopSpeedKmS/.2,15)*s,K=Se(this.relVel);K<=O?this.relVel=[0,0,0]:this.relVel=ne(this.relVel,(K-O)/K),this.shipPos=Fe(this.shipPos,Fe(u,ne(this.relVel,s))),this.shipVel=Fe(c.velocity,this.relVel),this.gForce=D.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=D.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Se(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let O=this.findBody(this.landedBodyId)||r.body,K=this.stateOfBody(O,this.simTimeS),{surfaceRadiusKm:ce}=It(O,this.landedLocalDir),Re=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,Be=At(O,this.simTimeS,this.landedLocalDir);this.shipPos=Fe(K.position,ne(Be,ce+Re));let Ye=Mi(O,i,this.simTimeS,1);this.shipQuat.premultiply(Ye).normalize(),this.targetQuat.premultiply(Ye).normalize(),this.currentCamPos.applyQuaternion(Ye),this.currentCamUp.applyQuaternion(Ye).normalize(),this.relVel=[0,0,0],this.shipVel=[...K.velocity],this.gForce=0,this.hullTempC=D.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let O=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let Q=Math.max(1,r.body.atmosphere.height);O=Math.max(0,Math.min(1,1-(S-Q*.45)/(Q*.55)))}else{let Q=Math.max(12,r.body.radius*.12);O=Math.max(0,Math.min(1,1-(S-Q*.35)/(Q*.65)))}let K=[0,0,0],ce=Math.max(g,Se(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){A=!0,l||(O=1);let Q=l?p-this.system.star.radius:S;Q<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let xe=Q>8?Q*.08:Q>1.2?.14:Q>.25?.032:Q>.04?.01:.004;K=ne(v,-xe),ce=Math.max(xe*2.5,.08)}else a&&this.autopilotMode==="brake"?(K=[0,0,0],ce=Math.max(g,Se(this.relVel)*2.5,.25)/.32,Se(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(k!==0||w!==0)&&g>0&&(A=!0,Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Ft.set(1,0,0).applyQuaternion(this.shipQuat),Ae.copy(Ue).multiplyScalar(k).addScaledVector(Ft,w),Ae.lengthSq()>1e-6&&Ae.normalize(),K=[Ae.x*g,Ae.y*g,Ae.z*g],ce=Math.max(g,.04)/1.5);let Re=Se(this.relVel),Be=this.timeWarp>10?8:this.timeWarp>1?4:1,Ye=s/Be,at=ne(u,1/Be);for(let Q=0;Q<Be;Q++){let xe=i+Ye*Q,Ie=i+Ye*(Q+1),be=Fe(h,ne(u,Q/Be)),Ce=Fe(h,ne(u,(Q+1)/Be));if(O>1e-4){let Ee=Mi(r.body,xe,Ie,O);Ae.set(this.shipPos[0]-be[0],this.shipPos[1]-be[1],this.shipPos[2]-be[2]).applyQuaternion(Ee),this.shipPos=[be[0]+Ae.x,be[1]+Ae.y,be[2]+Ae.z],Ae.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(Ee),this.relVel=[Ae.x,Ae.y,Ae.z],Ae.set(K[0],K[1],K[2]).applyQuaternion(Ee),K=[Ae.x,Ae.y,Ae.z],this.shipQuat.premultiply(Ee).normalize(),this.targetQuat.premultiply(Ee).normalize(),this.currentCamPos.applyQuaternion(Ee),this.currentCamUp.applyQuaternion(Ee).normalize()}let Mt=We(K,this.relVel),gt=Se(Mt),Ut=ce*Ye;if(gt<=Ut?this.relVel=K:this.relVel=Fe(this.relVel,ne(Mt,Ut/gt)),this.shipPos=Fe(this.shipPos,Fe(at,ne(this.relVel,Ye))),this.shipVel=Fe(c.velocity,this.relVel),!l&&r.body.landable){let Ee=We(this.shipPos,Ce),qt=Se(Ee),ot=de(Ee),ia=Tt(r.body,Ie,ot),{normal:ba,surfaceRadiusKm:ra}=It(r.body,ia),Ma=At(r.body,Ie,ba),na=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018;if(qt<=ra+na){let Xt=xt(this.relVel,ot),xa=A&&xt(K,ot)>.01;if(this.shipPos=Fe(Ce,ne(ot,ra+na)),!xa&&(this.autopilotMode==="descent"||Xt<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=ia,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let Zt=new D.Vector3(...Ma).normalize();Ue.set(0,0,-1).applyQuaternion(this.shipQuat);let Jt=Ue.clone().addScaledVector(Zt,-Ue.dot(Zt));Jt.lengthSq()<.01&&Jt.set(1,0,0),this.alignShipToward(Jt.normalize(),Zt,1,20),this.audio.playTouchdown();break}else Xt<0&&(this.relVel=We(this.relVel,ne(ot,Xt)),this.shipVel=Fe(c.velocity,this.relVel))}}}let nt=Se(this.relVel),X=Math.abs(nt-Re)/Math.max(1e-4,s)*1e3/9.81;this.gForce=D.MathUtils.damp(this.gForce,X,6,t);let q=nt*1e3,Z=22+f*Math.pow(Math.max(0,q-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=D.MathUtils.damp(this.hullTempC,Math.min(950,Z),2.8,t)}if(this.eva&&this.updateEva(a?t:0,k,w),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let O=this.system.star.radius,K=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,ce=Se(this.shipPos);if(ce>0&&ce<=O+K){let Re=de(this.shipPos),Be=xt(this.relVel,Re);this.shipPos=ne(Re,O+K),(Be<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=sa,this.landedLocalDir=Tt(this.starBody,this.simTimeS,Re),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===sa&&(this.hullTempC=D.MathUtils.damp(this.hullTempC,950,2.8,t));let R=this.isLanded&&this.landedBodyId?(()=>{let O=this.findBody(this.landedBodyId)||r.body,K=this.stateOfBody(O,this.simTimeS);return{body:O,bodyPos:K.position,bodyVel:K.velocity,distanceKm:Se(We(this.shipPos,K.position))}})():Nt(this.shipPos,this.system,this.simTimeS),P=We(this.shipPos,R.bodyPos),B=this.orbitingStarMode||R.distanceKm>R.body.soiRadius?[...this.relVel]:We(this.shipVel,R.bodyVel),G=Se(P),V=this.isLanded&&this.landedBodyId?At(R.body,this.simTimeS,this.landedLocalDir):de(P),U=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Tt(R.body,this.simTimeS,V),{slopeDeg:W,surfaceRadiusKm:ee}=It(R.body,U),z=Math.max(0,G-ee),ae=Ta(R.body,G-R.body.radius),H=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=D.MathUtils.damp(this.gearDeployAnim,H,5.5,t);for(let O of this.builtShip.gearPivots){let K=1-this.gearDeployAnim;O.group.rotation.z=O.baseAngle*this.gearDeployAnim+Math.sign(O.baseAngle)*K*1.45,O.group.scale.y=.05+.95*this.gearDeployAnim,O.group.visible=this.gearDeployAnim>.04}let ue=g>1e-4?Math.min(1,Se(this.relVel)/g):0,se=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,ue*.72+(A?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=D.MathUtils.damp(this.moveVisualFactor,se,8,t);let ye=this.moveVisualFactor,pe=a&&k>0&&this.throttle>=kr&&!this.eva&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping,Oe=this.hyperSpeedActive?this.hyperSpeedFactor:pe?1:0;this.afterburnAmount=D.MathUtils.damp(this.afterburnAmount,Oe,Oe>this.afterburnAmount?14:6,t);let je=Se(this.relVel);for(let O of this.builtShip.plumeMaterials){let K=O.uniforms;K.uTime.value=this.elapsedRealS,K.uThrottle.value=ye,K.uPressure.value=ae*(1-this.hyperSpeedFactor),K.uHyper.value=this.hyperSpeedFactor,K.uAmount.value=this.afterburnAmount,K.uLength.value=2+4*ye+Ar*this.afterburnAmount+4*this.hyperSpeedFactor,Bs(O,je)}for(let O of this.builtShip.throatMaterials)O.emissiveIntensity=ye>.01?.35+ye*1.45:0;let we=this.hyperdriveVisual.getJumpBurst(),Xe=Math.max(this.hyperSpeedFactor,we*.85);this.builtShip.engineLight.intensity=ye*(.42+Xe*1.45)+we*.85+this.afterburnAmount*1.6,Xe>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900),this.afterburnAmount>.02&&this.builtShip.plumeMaterials.length&&this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value,this.afterburnAmount);let wt=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,wt,this.elapsedRealS,this.overlayView==="none");let _=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=_;let re=Math.max(0,z*1e3);if(re<110&&R.body.landable){let O=Math.max(0,1-re/110)*.68;this.builtShip.contactShadow.material.opacity=O,this.builtShip.contactShadow.position.y=-Math.max(3.6,re+1.2),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.updateCamera(t,V,z),this.updateHyperTrail(),this.updateWorldVisuals(R,P,B,z,ae,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:ye,ae,Se(B)*1e3,a,this.hyperSpeedFactor);let Ve=performance.now();Ve-this.lastTelemetryMs>100&&(this.lastTelemetryMs=Ve,this.emitTelemetry(R,P,B,G,z,ae,W)),this.emitNavMarkers(R,B)}updateHyperTrail(){let e=this.builtShip,t=(this.hyperSpeedActive||this.hyperStopping)&&this.hyperSpeedFactor>Pr,a=this.overlayView==="none"&&!this.eva;e.nozzleOffsets.forEach(([s,i,n],r)=>{ja.set(s,i,n).multiplyScalar(e.shipScaleKm).applyQuaternion(this.shipQuat),this.hyperTrails[r].update({nowS:this.elapsedRealS,shipPosKm:this.shipPos,emitPosKm:[this.shipPos[0]+ja.x,this.shipPos[1]+ja.y,this.shipPos[2]+ja.z],emitting:t,drive:this.hyperSpeedFactor,frameShiftKm:this.trailFrameShift,cameraPos:this.camera.position,visible:a})})}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Tr(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===sa||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,s=new D.Vector3(...At(e,t,this.landedLocalDir)).normalize(),i=new D.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=i.sub(s.clone().multiplyScalar(i.dot(s))).normalize(),r=new D.Vector3(...We(this.shipPos,a)).addScaledVector(n,.0085).normalize(),l=new D.Vector3().crossVectors(s,n).normalize();this.eva=ri(Tt(e,t,r.toArray()),Tt(e,t,l.toArray())),this.evaModel||(this.evaModel=di(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>pi||(this.clearEva(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let s=this.planetVisuals.get(e.id).surfaceRadiusAt(Ae.fromArray(t),a);if(s!==null)return s;if(!a)return ua(e,t,7);let i=It(e,t);return a.fromArray(i.normal),i.surfaceRadiusKm}updateEva(e,t,a){let s=this.eva,i=this.simTimeS,n=this.findBody(this.landedBodyId);li(s,e,t,a,s.frame?.radiusKm??n.radius,n.surfaceGravity);let r=Bt,l=this.evaGroundRadius(n,s.localDir,r),c=new D.Vector3(...At(n,i,s.localDir)).normalize(),h=new D.Vector3(...At(n,i,s.forward)).normalize(),u=new D.Vector3().crossVectors(h,c).normalize(),d=new D.Vector3(...We(this.stateOfBody(n,i).position,this.shipPos)),p=this.evaModel;p.group.position.copy(d).addScaledVector(c,l);let v=Ae.copy(p.group.position).addScaledVector(c,s.height*.001).length();s.frame={body:n,center:d,radiusKm:l,up:c,fwd:h,right:u,distanceKm:v},p.group.quaternion.setFromRotationMatrix(Go.makeBasis(u,c,Ae.copy(h).negate())),p.group.rotateY(-s.facingYaw),r.fromArray(At(n,i,r.toArray())),r.applyQuaternion(ga.copy(p.group.quaternion).invert()),p.animate(s,r)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:s}=this.eva,i=_t.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),n=this.camera.position.copy(i).addScaledVector(e.fwd,-Math.cos(s)*a*.001).addScaledVector(e.up,Math.sin(s)*a*.001),r=Ya.copy(n).sub(e.center),l=r.length(),c=Tt(e.body,this.simTimeS,r.normalize().toArray()),h=this.evaGroundRadius(e.body,c)+32e-5;l<h&&n.addScaledVector(r,h-l),this.camera.up.copy(e.up),this.camera.lookAt(i),this.currentCamPos.copy(n),this.currentCamUp.copy(e.up)}findBody(e){return e===sa?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===sa?{position:[0,0,0],velocity:[0,0,0]}:ut(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Ue.set(0,0,-1).applyQuaternion(this.shipQuat),Qe.set(0,1,0).applyQuaternion(this.shipQuat),Ft.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(Qe).addScaledVector(Ft,-.85).addScaledVector(Ue,-.48),this.hangarFillLight.intensity=.74*D.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055,n=.0155+Math.cos(this.titleOrbitAngle*.7)*.002;Et.copy(Ue).multiplyScalar(-.024).addScaledVector(Qe,n).addScaledVector(Ft,.014+i),this.camera.position.copy(Et),this.camera.up.copy(Qe),_t.copy(Ft).multiplyScalar(-.0045).addScaledVector(Qe,-.0045).addScaledVector(Ue,.006),this.camera.lookAt(_t),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i+.003,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Et.copy(Ft).multiplyScalar(n).addScaledVector(Qe,r).addScaledVector(Ue,-l),this.currentCamPos.lerp(Et,1-Math.exp(-9*e)),this.currentCamUp.lerp(Qe,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),Ae.crossVectors(Et,this.currentCamUp).normalize(),_t.copy(Ae).multiplyScalar(-.0052),this.camera.lookAt(_t),this.hangarFillLight.intensity=1.25;return}if(this.cameraMode==="cockpit")this.camera.position.copy(Qe).multiplyScalar(.0017).addScaledVector(Ue,.0046),this.camera.up.copy(Qe),_t.copy(this.camera.position).addScaledVector(Ue,1),this.camera.lookAt(_t);else if(this.cameraMode==="orbit"){let i=Math.max(.022,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Et.copy(Ft).multiplyScalar(n).addScaledVector(Qe,r).addScaledVector(Ue,-l),this.currentCamPos.lerp(Et,1-Math.exp(-9*e)),this.currentCamUp.lerp(Qe,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;zo.copy(this.shipQuat).slerp(this.targetQuat,i),_o.set(0,0,-1).applyQuaternion(zo),vi.set(0,1,0).applyQuaternion(zo),Ae.copy(vi),(this.isLanded||a<4)&&(Ya.set(...t).normalize(),Ae.lerp(Ya,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=ka(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005,h=.0115-l*.0046-this.hyperSpeedFactor*.0024;Et.copy(_o).multiplyScalar(-c).addScaledVector(Ae,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(Et,u),this.currentCamUp.lerp(Ae,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=s+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=-.003+l*.0042+this.hyperSpeedFactor*.0024;_t.copy(_o).multiplyScalar(.018).addScaledVector(Ae,p),this.camera.lookAt(_t);let v=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-v)>.05&&(this.camera.fov=D.MathUtils.damp(this.camera.fov,v,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),Eo.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(Ae.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(Ae.set(0,0,0),this.camera.position,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.lookAt(this.camera.position)),Ae.set(r,l,c);for(let V of this.asteroidBeltVisuals)V.update(Ae,this.simTimeS);let h=Ya.set(t[0],t[1],t[2]).normalize(),u=h.dot(Eo),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-s/(d*1.05))):0,v=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(Eo).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let m=2.65+this.system.star.luminosity*.35,y=Math.max(0,Math.min(1,(u+.06)/.22)),C=m*(1-p*(1-y*.92));if(this.sunLight.intensity=this.overlayView==="hangar"?2.4:C,this.sunLight.color.set(this.system.star.colorHex),p>.02){let V=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=D.MathUtils.lerp(this.sunLight.color.r,1,V*.65),this.sunLight.color.g=D.MathUtils.lerp(this.sunLight.color.g,.58,V*.65),this.sunLight.color.b=D.MathUtils.lerp(this.sunLight.color.b,.26,V*.72)}let T=Aa(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let V=T.midSkyColor,U=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+V[0]*.95),Math.min(1,.2+V[1]*.95),Math.min(1,.24+V[2]*.95)),this.hemiLight.groundColor.setRGB(U[0]*.42+.04,U[1]*.42+.04,U[2]*.42+.03);let W=Math.max(.45,Math.min(1.25,.48+T.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*v*W)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*v*Math.min(.36,.14+T.opticalDepth*.14),Ae.copy(h).negate();let S=Math.max(0,1-s/(e.body.radius*1.4)),f=Math.max(0,u);this.bounceLight.position.copy(Ae),this.bounceLight.intensity=this.overlayView==="hangar"?.35:S*f*D.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,T.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,T.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,T.horizonColor[2]*.95):.5);let x=xs(u,Se(t)-e.body.radius,e.body.radius,d,T.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(x),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=x*.94);let M=this.camera.position,b=r-M.x,k=l-M.y,w=c-M.z,g=[{kind:"star",pv:null,distSq:b*b+k*k+w*w,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],L=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),A=L?.lowRes?L:null;this.flareOccluders.length=0;for(let V of this.system.planets){let U=this.planetVisuals.get(V.id);if(!U)continue;let W=ut(V,this.system.planets,this.simTimeS);Bt.set(W.position[0]-this.shipPos[0],W.position[1]-this.shipPos[1],W.position[2]-this.shipPos[2]),this.flareOccluders.push({x:Bt.x,y:Bt.y,z:Bt.z,r:V.radius+(V.atmosphere.enabled?V.atmosphere.height*.12:0)});let ee=!this.orbitingStarMode&&V.id===e.body.id;!A&&U.lowRes&&Bt.length()<V.radius*Cr&&(A=U),U===A&&U.advanceDetailUpgrade();let z=ee?s:Bt.length()-V.radius,ae=Vt.fromArray(W.position).negate().normalize();U.update(Bt,ae,this.system.star.colorHex,h,z,ee,this.simTimeS,M);let H=Bt.x-M.x,ue=Bt.y-M.y,se=Bt.z-M.z,ye=H*H+ue*ue+se*se,pe=V.atmosphere.enabled?V.radius+V.atmosphere.height:0,Oe=V.atmosphere.enabled&&ye<pe*pe;g.push({kind:"planet",pv:U,distSq:ye,insideAtmo:Oe,baseOrder:10,localSkyOrder:500})}ws(g);for(let V of g)V.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(V.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(V.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=V.baseOrder+1):V.pv&&V.pv.setRenderOrder(V.baseOrder,V.insideAtmo,V.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let R=Se(a),P=Math.min(.18,R*.08)*Math.min(12,Math.max(1,this.timeWarp)),F=R>.002?de(a):[0,0,-1],B=.07;for(let V=0;V<this.dustCount;V++){let U=this.dustPositions[V*3]-F[0]*P*n,W=this.dustPositions[V*3+1]-F[1]*P*n,ee=this.dustPositions[V*3+2]-F[2]*P*n;U>B&&(U-=B*2),U<-B&&(U+=B*2),W>B&&(W-=B*2),W<-B&&(W+=B*2),ee>B&&(ee-=B*2),ee<-B&&(ee+=B*2),this.dustPositions[V*3]=U,this.dustPositions[V*3+1]=W,this.dustPositions[V*3+2]=ee}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let G=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||G<.02?0:G*Math.min(.32,Math.max(0,R-.06)*.09)}projectDirection(e){return Lt.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:Lt.z>=-1&&Lt.z<=1&&Math.abs(Lt.x)<=.96&&Math.abs(Lt.y)<=.94,x:(Lt.x+1)*.5,y:(1-Lt.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Se(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Vt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Vt),Vt.negate(),i=this.projectDirection(Vt)),this.targetBodyId==="star-prime")Vt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=ut(r,this.system.planets,this.simTimeS);Vt.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=Vt.lengthSq()>1?this.projectDirection(Vt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Nt(this.shipPos,this.system,this.simTimeS),t=We(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:We(this.shipVel,e.bodyVel),i=Se(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:Tt(e.body,this.simTimeS,de(t)),{slopeDeg:r,surfaceRadiusKm:l}=It(e.body,n),c=i-l,h=Ta(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,c,h,r)}emitTelemetry(e,t,a,s,i,n,r){let l=Se(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,v=c?l:s,m=us(h,u,d,p),y=de(h),C=xt(u,y),T=Se(We(u,ne(y,C))),S=e.body.id,f=e.body.name,x=s;if(this.targetBodyId==="star-prime")S="star-prime",f=this.system.star.name,x=l;else{let k=this.system.planets.find(g=>g.id===this.targetBodyId)||e.body,w=ut(k,this.system.planets,this.simTimeS);S=k.id,f=k.name,x=Se(We(w.position,this.shipPos))}let M=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":ps(this.isLanded,i,e.body,m,s,this.hyperSpeedActive||this.hyperStopping),b=c?"star":e.body.category;this.callbacks.onTelemetry({eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=pi,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,v-p),terrainAltitudeM:c?Math.max(0,(v-p)*1e3):Math.max(0,i*1e3),speedMs:Se(u)*1e3,verticalSpeedMs:C*1e3,horizontalSpeedMs:T*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:M,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:b,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:S,targetBodyName:f,targetDistanceKm:x,orbital:m,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r})}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}sampleShipClearance(e,t,a){let s=this.flareShipMeshes;s.length=0;let i=c=>{if(c.visible){c.isMesh&&!c.material?.transparent&&!c.material?.isShaderMaterial&&s.push(c);for(let h of c.children)i(h)}};if(this.builtShip?.root&&i(this.builtShip.root),this.evaModel?.group?.parent&&i(this.evaModel.group),s.length===0)return 1;let n=this.camera.aspect||1,r=Math.max(a,.02),l=0;for(let[c,h]of Ho)fi.set(e+c*r*.8/n,t+h*r*.8),No.setFromCamera(fi,this.camera),No.intersectObjects(s,!1).length===0&&l++;return l/Ho.length}updateLensFlare(e){let t=this.lensFlare,a=this.system?.star,s=a&&this.starSurfaceMat&&!a.isBlackHole&&!a.isPulsar&&this.overlayView!=="hangar",i=0,n=0,r=0,l=.1;if(s){let c=this.camera.position;$t.copy(this.starGroup.position).sub(c);let h=$t.length();if(h>a.radius*1.05&&($t.multiplyScalar(1/h),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(mi),$t.dot(mi)>.02)){Lt.copy(c).addScaledVector($t,1).project(this.camera),n=Lt.x,r=Lt.y;let u=Math.asin(Math.min(1,a.radius/h)),d=D.MathUtils.degToRad(this.camera.fov)*.5;l=Math.tan(u)/Math.tan(d);let p=1;for(let C of this.flareOccluders){let T=C.x-c.x,S=C.y-c.y,f=C.z-c.z,x=Math.hypot(T,S,f);if(x>=h)continue;if(x<=C.r){p=0;break}let M=Math.asin(C.r/x),b=(T*$t.x+S*$t.y+f*$t.z)/x,k=Math.acos(Math.min(1,Math.max(-1,b)));if(k>=M+u)continue;let w=D.MathUtils.smoothstep(k,M-u,M+u);M<u&&(w=Math.max(w,1-(M/u)**2)),p=Math.min(p,w)}p>0&&(p*=this.sampleShipClearance(n,r,l));let v=Math.max(Math.abs(n),Math.abs(r)),m=1-D.MathUtils.smoothstep(v,1,1.7),y=D.MathUtils.clamp(.55+.45*(a.luminosity??1),.5,1.3);i=p*m*y}}this.flareVisibility=i>0?D.MathUtils.damp(this.flareVisibility,i,i>this.flareVisibility?10:14,e):0,s&&this.flareColor.set(a.colorHex).lerp(Rr,.4),t.update({ndcX:n,ndcY:r,intensity:this.flareVisibility,size:l,color:this.flareColor,time:this.elapsedRealS})}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t),this.renderer.render(this.scene,this.camera),this.bloom?.render(),this.lensFlare&&(this.updateLensFlare(t),this.lensFlare.render()),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose(),this.lensFlare?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose();for(let t of this.hyperTrails)t.dispose();this.clearEva(),this.evaModel?.dispose(),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Dr={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function me(o,e=16,t=""){let a=Dr[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Le(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Vr(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function Er(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function xi(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var _r={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},zr=[["surface_level","Level"]],Gr=[1,10,100,1e3];function wi(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
          ${zr.map(([_,re])=>`
            <button type="button" tabindex="-1" data-sas="${_}" class="sas-btn" title="Align ship level with horizon">${re}</button>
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
            ${Gr.map(_=>`
              <button type="button" tabindex="-1" data-warp="${_}" class="warp-btn tabular-nums">${_}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),v=a.querySelector('[data-role="dom-meta"]'),m=a.querySelector('[data-role="phase-label"]'),y=a.querySelector('[data-role="vel-wrap"]'),C=a.querySelector('[data-role="vel-val"]'),T=a.querySelector('[data-role="vel-unit"]'),S=a.querySelector('[data-role="alt-val"]'),f=a.querySelector('[data-role="alt-unit"]'),x=a.querySelector('[data-role="apoapsis"]'),M=a.querySelector('[data-role="periapsis"]'),b=a.querySelector('[data-role="vspeed"]'),k=a.querySelector('[data-role="atm-bar"]'),w=a.querySelector('[data-role="hull-temp"]'),g=a.querySelector('[data-role="mute-btn"]'),L=a.querySelector('[data-role="surface-controls"]'),A=a.querySelector('[data-role="dock-toggle"]'),R=a.querySelector('[data-role="flight-dock"]'),P=a.querySelector("#hud-throttle"),F=a.querySelector('[data-role="thr-pct"]'),B=a.querySelector('[data-role="thr-toggle"]'),G=a.querySelector('[data-role="hyper-btn"]'),V=a.querySelector('[data-role="hyper-label"]'),U=a.querySelector('[data-role="circ-btn"]'),W=a.querySelector('[data-role="brake-btn"]'),ee=a.querySelector('[data-role="land-btn"]'),z=a.querySelector('[data-role="land-label"]'),ae=a.querySelector('[data-role="antigrav-btn"]'),H=a.querySelector('[data-role="gear-btn"]'),ue=a.querySelector('[data-role="cam-label"]'),se=[...a.querySelectorAll("[data-sas]")],ye=[...a.querySelectorAll("[data-warp]")],pe=null;P.addEventListener("input",()=>{o.onThrottleChange(Number(P.value)/100)}),a.addEventListener("pointerdown",_=>{let re=_.target.closest("button[data-roll]");!re||pe!==null||(_.preventDefault(),pe=_.pointerId,re.setPointerCapture(_.pointerId),o.onRollChange(Number(re.dataset.roll)))});let Oe=_=>{_.pointerId===pe&&(pe=null,o.onRollChange(0))};a.addEventListener("pointerup",Oe),a.addEventListener("pointercancel",Oe),a.addEventListener("click",_=>{let re=_.target.closest("button[data-sas]");if(re){re.blur();let ce=re.dataset.sas,Re=t?.sasMode;o.onSASChange(Re===ce?"off":ce);return}let Ve=_.target.closest("button[data-warp]");if(Ve){Ve.blur(),o.onTimeWarpChange(Number(Ve.dataset.warp));return}let O=_.target.closest("button[data-action]");if(!O)return;O.blur();let K=O.dataset.action;if(K==="map")o.onOpenMap();else if(K==="hangar")o.onOpenHangar();else if(K==="mute")o.onToggleMute();else if(K==="pause")o.onPause();else if(K==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),R.classList.toggle("hidden",e),A.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),A.innerHTML=e?`${me("chevronUp",14)}<span>Show Controls</span>`:`${me("chevronDown",14)}<span>Hide Controls</span>`;else if(K==="thr-toggle"){let ce=t?.throttle??0;o.onThrottleChange(ce>.05?0:1)}else if(K==="hyper")o.onToggleHyperSpeed();else if(K==="circularize")o.onAutopilot("circularize");else if(K==="brake")o.onBrake();else if(K==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?o.onLowApproach():o.onAutopilot("descent");else if(K==="antigrav")o.onToggleAntiGravity();else if(K==="gear")o.onToggleGear();else if(K==="camera"){let ce=["chase","cockpit","orbit"],Re=t?.cameraMode||"chase",Be=ce[(ce.indexOf(Re)+1)%ce.length];o.onCameraChange(Be)}});function je(_,re,Ve){let O=(K,ce)=>{ce.visible?(K.style.opacity="1",K.style.transform=`translate3d(${(ce.x*re).toFixed(1)}px, ${(ce.y*Ve).toFixed(1)}px, 0)`):K.style.opacity="0"};O(c,_.prograde),O(h,_.retrograde),O(u,_.target)}function we(_){g.setAttribute("aria-label",_?"Unmute Audio":"Mute Audio"),g.innerHTML=_?me("volumeX",16,"color:#94a3b8;"):me("volume2",16)}function Xe(_){t=_,a.dataset.flightPhase=_.flightPhase,a.classList.toggle("on-foot",!!_.eva);let re=_.flightPhase==="landed"&&_.dominantBodyCategory!=="star";if(L.classList.toggle("hidden",!re&&!_.eva),_.eva){let q=_.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",te=_.eva.canBoard?"F Board":"Return to ship";L.textContent=`WASD Move \xB7 Space Jump \xB7 ${q} \xB7 Wheel Zoom \xB7 ${te} (${Math.round(_.eva.distanceM)} m)`}else re&&(L.textContent="F Exit ship");let Ve=Math.max(0,Math.min(1,_.hyperSpeedFactor));s.style.opacity=Ve>.02?String(Ve*.72):"0",i.setAttribute("stroke",_.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",_.hyperSpeedActive?"0.85":"0.6"),n.setAttribute("stroke",_.hyperSpeedActive?"#67e8f9":"#e2e8f0"),r.setAttribute("fill",_.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",_.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=_.targetBodyName,p.textContent=_.dominantBodyName;let O=_.dominantBodyCategory==="star"?_.starClass==="BH"?"BLACK HOLE":_.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${_.starClass} STAR`:_.dominantBodyCategory.replace("_"," ").toUpperCase();v.textContent=`${_.systemName} \xB7 ${O}`,m.textContent=_.eva?"ON FOOT":_r[_.flightPhase]||_.flightPhase.toUpperCase(),m.className="telemetry-phase "+(_.flightPhase==="hyperdrive"?"phase-hyperdrive":_.flightPhase==="landed"?"phase-landed":_.flightPhase==="descent"||_.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let K=_.eva?{value:_.eva.speed.toFixed(1),unit:"m/s"}:Er(_.speedMs);C.textContent=K.value,T.textContent=K.unit,y.classList.toggle("is-hyper",_.hyperSpeedActive);let ce=_.eva?{value:_.eva.height.toFixed(1),unit:"m AGL"}:Vr(_.altitudeKm,_.terrainAltitudeM);S.textContent=ce.value,f.textContent=ce.unit,x.textContent=xi(_.orbital.apoapsisKm),M.textContent=xi(_.orbital.periapsisKm);let Re=Math.round(_.verticalSpeedMs);b.textContent=`${Re>=0?`+${Re}`:Re} m/s`,b.style.color=Re<-25&&_.terrainAltitudeM<1e3?"#fbbf24":"",k.textContent=`ATM ${_.atmPressureAtm.toFixed(2)} bar`;let Be=Math.round(_.hullTempC),Ye=Be>340;w.className=Ye?"telemetry-heat-warn":"",w.innerHTML=Ye?`${me("flame",12)}HULL ${Be}\xB0C`:`HULL ${Be}\xB0C`;let at=Math.round(_.throttle*100);F.textContent=`${at}%`,document.activeElement!==P&&(P.value=String(at)),B.textContent=_.throttle>.05?"Cut":"Full",se.forEach(q=>{q.classList.toggle("is-active",_.sasMode===q.dataset.sas)});let nt=_.hyperSpeedActive||_.flightPhase!=="landed"&&_.terrainAltitudeM>=8e3;G.disabled=!nt,G.title=nt?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",G.classList.toggle("is-active",_.hyperSpeedActive),G.classList.toggle("is-ready",!_.hyperSpeedActive&&nt),V.textContent=_.hyperSpeedActive?"Hyper Active":"Hyper Speed",U&&U.classList.toggle("is-active",_.autopilotMode==="circularize"),W.classList.toggle("is-active",_.autopilotMode==="brake"),W.disabled=_.flightPhase==="landed"||_.speedMs<.5;let X=_.dominantBodyLandable&&_.flightPhase!=="landed";ee.classList.toggle("hidden",!X),ee.classList.toggle("is-active",_.autopilotMode==="descent"),z.textContent=_.autopilotMode==="descent"?"Landing Active":_.altitudeKm>28?"Descend & Land":"Auto-Land",ae&&(ae.setAttribute("aria-checked",String(_.antiGravityEnabled)),ae.classList.toggle("is-active",_.antiGravityEnabled)),H.classList.toggle("is-active",_.gearDeployed),H.textContent=`Gear ${_.gearDeployed?"Down":"Up"}`,ue.textContent=_.cameraMode==="chase"?"Chase":_.cameraMode==="cockpit"?"Cockpit":"Orbit Cam",ye.forEach(q=>{q.classList.toggle("is-active",Number(q.dataset.warp)===_.timeWarp)})}function wt(_){a.classList.toggle("hidden",!_)}return{element:a,updateTelemetry:Xe,updateNavMarkers:je,updateMute:we,setVisible:wt}}function Si(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?o.onResume():h==="hangar"?o.onOpenHangar():h==="map"?o.onOpenMap():h==="new-system"?o.onNewSystem():h==="title"&&o.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,s.textContent=`${Math.round(l.speedMs)} m/s`,i.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var Nr=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Hr=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],Or=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],$r=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Ur=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],qr=Object.entries(Ca);function Ci(o){let e={...Gt},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),v=t.querySelector('[data-group="utility"]');c.innerHTML=qr.map(([S,f])=>`
    <button type="button" data-key="finish" data-val="${S}" aria-label="Select ${Le(f.label)} Finish" title="${Le(f.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${f.primaryHex};" data-swatch-check="${S}"></span>
      <span class="swatch-label">${Le(f.label.split(" ")[0])}</span>
    </button>
  `).join("");let m=(S,f,x)=>{S.innerHTML=x.map(M=>`
      <button type="button" data-key="${f}" data-val="${M.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Le(M.label)}</span>
        <span class="hangar-list-note">${Le(M.note)}</span>
      </button>
    `).join("")},y=(S,f,x,M=!1)=>{S.innerHTML=x.map(b=>`
      <button type="button" data-key="${f}" data-val="${b.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Le(b.label)}</div>
        <div class="hangar-tile-note ${M?"font-mono":""}">${Le(b.note)}</div>
      </button>
    `).join("")};m(h,"hull",Nr),m(u,"engine",Hr),y(d,"wings",Or),y(p,"gear",$r),y(v,"utility",Ur,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",S=>{let f=S.target.closest("button[data-action]");if(f){f.blur(),f.dataset.action==="reset"?o.onChange({...Gt}):f.dataset.action==="close"&&o.onClose();return}let x=S.target.closest("button[data-key][data-val]");if(x){let M=x.dataset.key,b=x.dataset.val;o.onChange({...e,[M]:b})}});function C(S){e={...S};let f=jt(S);a.textContent=S.name,document.activeElement!==s&&s.value!==S.name&&(s.value=S.name),i.textContent="\u221E",n.textContent=f.surfaceTWR.toFixed(2),r.textContent=`${f.dryMassTons} t`,l.textContent=`${f.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(x=>{let M=S[x.dataset.key]===x.dataset.val;x.classList.toggle("is-active",M)}),t.querySelectorAll("[data-swatch-check]").forEach(x=>{let M=S.finish===x.dataset.swatchCheck;x.innerHTML=M?me("check",14):""})}function T(S){t.classList.toggle("hidden",!S)}return C(e),{element:t,update:C,setVisible:T}}var Wr={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Kr={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},Ti={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function ki(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},n="all",r=zt(i),l=(r.find(f=>f.isBlackHole)||r[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function v(){return n==="exotic"?r.filter(f=>f.isBlackHole||f.isPulsar||f.spectralClass==="WD"||f.spectralClass==="RG"||f.spectralClass==="O"):n==="habitable"?r.filter(f=>f.hasHabitableWorld):r}function m(f,x,M){i={x:i.x+f,y:i.y+x,z:i.z+M},r=zt(i),l=(r.find(k=>k.isBlackHole)||r[0]).id,y()}function y(){if(!c||!u)return;let f=c,x=h,M=r.find(B=>B.id===l)||r[0],b=v(),k=t==="star-prime",w=k?null:f.planets.find(B=>B.id===t)||f.planets[0],g=f.planets.filter(B=>B.parentId===null),L=Math.max(...g.map(B=>B.orbitRadius*(1+B.orbitEccentricity*.45)),735e3),A=a==="all"?f.planets:a==="planet"?f.planets.filter(B=>B.category==="planet"||B.category==="moon"):f.planets.filter(B=>B.category===a),R=e==="system"?`${Le(f.star.classificationLabel)} \xB7 ${f.star.solarMasses} M\u2609 \xB7 ${f.planets.length} Bodies \xB7 ${f.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Le(f.name)}`,P=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Le(s)}" class="map-seed-input tabular-nums" />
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
        `,F="";if(e==="system"){let B=f.asteroidBelts.map(H=>{let ue=34+H.innerRadiusKm/L*204,se=34+H.outerRadiusKm/L*204,ye=(ue+se)*.5,pe=Math.max(4,se-ue);return`<circle cx="270" cy="270" r="${ye}" fill="none" stroke="${H.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${H.composition==="icy"?.14:.16}" stroke-width="${pe}" stroke-dasharray="2 5" />`}).join(""),G="";f.star.isBlackHole?G=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:f.star.isPulsar?G=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:G=`
          <circle cx="270" cy="270" r="20" fill="${f.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${f.star.colorHex}" />
        `;let V=g.map((H,ue)=>{let se=34+H.orbitRadius/L*204,ye=H.orbitEccentricity,pe=se*Math.sqrt(Math.max(.15,1-ye*ye)),Oe=se*ye,je=H.category==="comet"?ue*53%360:0,we=je*Math.PI/180,Xe=H.orbitPhase0+(H.category==="comet"?0:ue*.62),wt=Math.cos(Xe)*se-Oe,_=Math.sin(Xe)*pe,re=270+wt*Math.cos(we)-_*Math.sin(we),Ve=270+wt*Math.sin(we)+_*Math.cos(we),O=t===H.id,K=x===H.id,ce=f.planets.filter(Q=>Q.parentId===H.id),Re=re-270,Be=Ve-270,Ye=Math.sqrt(Re*Re+Be*Be)||1,at=re+Re/Ye*22,nt=Ve+Be/Ye*22,X=H.biome==="gas_giant"||H.biome==="ringed_ice_giant"?8:H.category==="planet"?5.6:H.category==="dwarf_planet"?4.4:3.8,q=270-Oe*Math.cos(we),te=270-Oe*Math.sin(we),Z=ce.map((Q,xe)=>{let Ie=re+Math.cos(Q.orbitPhase0+xe)*16,be=Ve+Math.sin(Q.orbitPhase0+xe)*16,Ce=t===Q.id;return`
                <g data-select-body="${Q.id}" style="cursor:pointer;">
                  <circle cx="${re}" cy="${Ve}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${Ce?`<circle cx="${Ie}" cy="${be}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${Ie}" cy="${be}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${q}" cy="${te}" rx="${se}" ry="${pe}" ${je?`transform="rotate(${je} ${q} ${te})"`:""} fill="none" stroke="${O?"#f59e0b":H.category==="comet"?"#22d3ee":H.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${O?.95:H.category==="comet"?.42:.65}" stroke-width="${O?1.5:.9}" ${O?"":`stroke-dasharray="${H.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${H.id}" style="cursor:pointer;">
                ${H.category==="comet"?`<line x1="${re}" y1="${Ve}" x2="${at}" y2="${nt}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${H.rings.enabled?`<ellipse cx="${re}" cy="${Ve}" rx="12.5" ry="4.2" transform="rotate(-22 ${re} ${Ve})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${O?`<circle cx="${re}" cy="${Ve}" r="${X+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${K?`<circle cx="${re}" cy="${Ve}" r="${X+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${re}" cy="${Ve}" r="${X}" fill="${Ti[H.biome]}" />
                <text x="${re+X+5}" y="${Ve+3.5}" fill="${O?"#f8fafc":H.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Le(H.name)}</text>
              </g>
              ${Z}
            </g>
          `}).join(""),U=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([H,ue])=>`
            <button type="button" data-body-filter="${H}" class="filter-pill-btn ${a===H?"is-active":""}">${ue}</button>
          `).join(""),W=A.map(H=>{let ue=t===H.id,ye=x===H.id?'<span style="color:#38bdf8;">HERE</span>':H.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':H.category==="dwarf_planet"?"DWARF":H.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${H.id}" class="body-item-btn ${ue?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${Ti[H.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${H.parentId?`\u21B3 ${Le(H.name)}`:Le(H.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ye}</span>
            </button>
          `}).join(""),ee="";k?ee=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Le(f.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${f.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Le(f.star.classificationLabel)}</div>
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
        `:w&&(ee=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Le(w.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Kr[w.category]} \xB7 ${w.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Wr[w.biome]}</div>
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
        `);let z=k?"star-prime":w.id,ae=k?f.star.name:w.name;F=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${B}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${k?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${x==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${G}
              </g>
              ${V}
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
              <div class="map-filter-bar">${U}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${k?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${f.star.coronaColorHex};background-color:${f.star.isBlackHole?"#000000":f.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(f.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${f.star.isBlackHole?"BLACK HOLE":f.star.isPulsar?"PULSAR":`CLASS ${f.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${W}</div>

              ${ee}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Le(z)}" class="btn-primary-full">
                ${me("orbit",16)}
                Transfer to ${Le(ae)} Orbit
              </button>

              ${!k&&w?.landable?`<button type="button" data-action="approach" data-target="${Le(w.id)}" class="btn-map-secondary">
                      ${me("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Le(z)}" class="btn-map-ghost">
                ${me("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let B=r.find(z=>z.id===f.id||z.seed===f.seed),G="";if(B&&M&&B.id!==M.id){let ae=270+(B.galacticPosLy[0]-i.x*Ct)*3.55,H=230+(B.galacticPosLy[2]-i.z*Ct)*3.55,ue=270+(M.galacticPosLy[0]-i.x*Ct)*3.55,se=230+(M.galacticPosLy[2]-i.z*Ct)*3.55;G=`<line x1="${ae}" y1="${H}" x2="${ue}" y2="${se}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let V=r.map(z=>{let H=z.galacticPosLy[0]-i.x*Ct,ue=z.galacticPosLy[2]-i.z*Ct,se=270+H*3.55,ye=230+ue*3.55,pe=M.id===z.id,Oe=f.id===z.id||f.seed===z.seed,je=!b.some(Xe=>Xe.id===z.id),we="";if(z.isBlackHole)we=`
              <ellipse cx="${se}" cy="${ye}" rx="12" ry="4.2" transform="rotate(-20 ${se} ${ye})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${se}" cy="${ye}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(z.isPulsar)we=`
              <line x1="${se-8}" y1="${ye-10}" x2="${se+8}" y2="${ye+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${se}" cy="${ye}" r="4.8" fill="#d8f4ff" />
            `;else{let Xe=z.spectralClass==="RG"||z.spectralClass==="O"?6.2:4.6;we=`
              <circle cx="${se}" cy="${ye}" r="9" fill="${z.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${se}" cy="${ye}" r="${Xe}" fill="${z.colorHex}" />
            `}return`
            <g data-select-star="${z.id}" style="cursor:pointer;" opacity="${je?.22:1}">
              ${Oe?`<circle cx="${se}" cy="${ye}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${pe?`<circle cx="${se}" cy="${ye}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${we}
              ${pe||Oe||z.isBlackHole||z.isPulsar?`<text x="${se+12}" y="${ye+3.5}" fill="${pe?"#f8fafc":z.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Le(z.name)}</text>`:""}
            </g>
          `}).join(""),U=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([z,ae])=>`
            <button type="button" data-galaxy-filter="${z}" class="filter-pill-btn ${n===z?"is-active":""}" style="font-size:10px;padding:2px 8px;">${ae}</button>
          `).join(""),W=b.map(z=>{let ae=M.id===z.id,H=f.id===z.id||f.seed===z.seed,ue=uo(f.galacticPosLy,z.galacticPosLy);return`
            <button type="button" data-select-star="${z.id}" class="star-list-btn ${ae?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${z.coronaColorHex};background-color:${z.isBlackHole?"#000000":z.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(z.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Le(z.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${H?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${ue.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),ee=uo(f.galacticPosLy,M.galacticPosLy);F=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(z=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${z}</span>
                    <button type="button" data-sector-axis="${z}" data-sector-delta="-1" aria-label="Decrease Sector ${z.toUpperCase()}" class="sector-step-btn">
                      ${me("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[z]}</span>
                    <button type="button" data-sector-axis="${z}" data-sector-delta="1" aria-label="Increase Sector ${z.toUpperCase()}" class="sector-step-btn">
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
              ${G}
              ${V}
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
                <div style="display:flex;align-items:center;gap:4px;">${U}</div>
              </div>

              <div class="star-list">${W}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Le(M.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${M.isBlackHole?"BLACK HOLE":M.isPulsar?"PULSAR":`CLASS ${M.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Le(M.classificationLabel)} \xB7 Sector (${M.sector.x}, ${M.sector.y}, ${M.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${ee.toFixed(1)} ly</div>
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
                Engage Interstellar Hyperjump to ${Le(M.name)}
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
              ${e==="system"?`${Le(f.name)} System`:`Galactic Sector (${i.x}, ${i.y}, ${i.z})`}
            </h2>
            <div class="map-subheading">${R}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${P}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${me("x",16)}
          </button>
        </div>
      </div>

      ${F}
    `}p.addEventListener("submit",f=>{let x=f.target.closest('[data-role="seed-form"]');if(!x)return;f.preventDefault();let M=x.querySelector("#system-seed-input"),b=parseInt(M?.value||"",10),k=Number.isFinite(b)&&b>0?b:Math.floor(1e3+Math.random()*89999);s=String(k),o.onGenerateSeed(k)}),p.addEventListener("input",f=>{f.target&&f.target.id==="system-seed-input"&&(s=f.target.value)}),p.addEventListener("click",f=>{let x=f.target.closest("button[data-tab]");if(x){e=x.dataset.tab,y();return}let M=f.target.closest("[data-select-body]");if(M){t=M.dataset.selectBody,o.onSelectTarget(t),y();return}let b=f.target.closest("button[data-body-filter]");if(b){if(a=b.dataset.bodyFilter,a!=="all"&&c){let R=a==="planet"?c.planets.filter(P=>P.category==="planet"||P.category==="moon"):c.planets.filter(P=>P.category===a);R.length>0&&!R.some(P=>P.id===t)&&(t=R[0].id,o.onSelectTarget(t))}y();return}let k=f.target.closest("[data-select-star]");if(k){l=k.dataset.selectStar,y();return}let w=f.target.closest("button[data-galaxy-filter]");if(w){n=w.dataset.galaxyFilter,y();return}let g=f.target.closest("button[data-sector-axis]");if(g){let R=g.dataset.sectorAxis,P=Number(g.dataset.sectorDelta);m(R==="x"?P:0,R==="y"?P:0,R==="z"?P:0);return}let L=f.target.closest("button[data-action]");if(!L)return;let A=L.dataset.action;if(A==="close")o.onClose();else if(A==="random-seed"){let R=Math.floor(1e3+Math.random()*89999);s=String(R),o.onGenerateSeed(R)}else if(A==="jump-bh"){let R=r.find(P=>P.isBlackHole)||zt({x:0,y:0,z:0}).find(P=>P.isBlackHole);o.onJumpToStarSystem(R,!0),o.onClose()}else if(A==="home-sector")i={x:0,y:0,z:0},r=zt(i),l=(r[1]||r[0]).id,y();else if(A==="transfer")o.onTransferToOrbit(L.dataset.target),o.onClose();else if(A==="approach")o.onApproachSurface(L.dataset.target),o.onClose();else if(A==="target-only")o.onSelectTarget(L.dataset.target),o.onClose();else if(A==="hyperjump-central"){let R=r.find(P=>P.id===l)||r[0];o.onJumpToStarSystem(R,R.isBlackHole||R.isPulsar),o.onClose()}else if(A==="hyperjump-exo"){let R=r.find(P=>P.id===l)||r[0];o.onJumpToStarSystem(R,!1),o.onClose()}});function C(f){c=f,s=String(f.seed),t!=="star-prime"&&!f.planets.some(x=>x.id===t)&&(t=f.planets[0]?.id||"star-prime"),u&&y()}function T(f){h=f}function S(f,x,M,b){u=f,d.classList.toggle("hidden",!f),f&&(x&&(c=x,s=String(x.seed)),M&&(h=M),t=b||h||"planet-1",y())}return{element:d,setSystem:C,setDominantBody:T,setVisible:S}}function Ai(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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

      <h1 class="title-heading">SpaceJourney</h1>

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
      <span class="title-meta-name">${Le(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Le(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var Bi="aphelion_ship_config_v1",Pi=Math.floor(1+Math.random()*2147483646),jr={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function Yr(){try{let o=window.localStorage.getItem(Bi);if(!o)return{...Gt};let e=JSON.parse(o);return{...Gt,...e}}catch{return{...Gt}}}function Ri(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=ea(Pi),n=Yr(),r={...jr},l=null;function c(){y.setVisible(t==="title"&&a==="none"),C.setVisible(t==="playing"&&a==="none"),T.setVisible(a==="hangar"),S.setVisible(a==="map",i,r.dominantBodyId,r.targetBodyId),f.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&f.update(r,i.name)}function h(b){t=b,document.body.dataset.state=b,l?.setGameState(b),c()}function u(b){a=b,l?.setOverlayView(b),c()}function d(b){n=b,T.update(b),l?.updateShipConfig(b);try{window.localStorage.setItem(Bi,JSON.stringify(b))}catch{}}function p(){let b=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(b)}function v(b){l?.regenerateSystem(b)}function m(){s=!s,l?.audio.setMuted(s),C.updateMute(s)}let y=Ai({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:p}),C=wi({onThrottleChange:b=>l?.setThrottle(b),onRollChange:b=>l?.setRollInput(b),onSASChange:b=>l?.setSASMode(b),onToggleGear:()=>l?.toggleGear(),onCameraChange:b=>l?.setCameraMode(b),onTimeWarpChange:b=>l?.setTimeWarp(b),onAutopilot:b=>l?.engageAutopilot(b),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:m,onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),T=Ci({onChange:d,onClose:()=>u("none")}),S=ki({onSelectTarget:b=>l?.setTargetBody(b),onTransferToOrbit:b=>l?.spawnAtPlanet(b,.34),onApproachSurface:b=>l?.initiateLowApproach(b),onJumpToStarSystem:(b,k)=>l?.jumpToStarSystem(b,k),onGenerateSeed:v,onClose:()=>u("none")}),f=Si({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{p(),h("playing")},onReturnTitle:()=>h("title")});o.appendChild(y.element),o.appendChild(C.element),o.appendChild(T.element),o.appendChild(S.element),o.appendChild(f.element),y.update(i),T.update(n),S.setSystem(i),C.updateTelemetry(r),C.updateMute(s);let M=new URLSearchParams(window.location.search).get("autostart")==="1";l=new Xa(e,Pi,n,{onTelemetry:b=>{r=b,C.updateTelemetry(b),S.setDominantBody(b.dominantBodyId),t==="paused"&&a==="none"&&f.update(b,i.name)},onNavMarkers:b=>{let k=e.clientWidth||window.innerWidth,w=e.clientHeight||window.innerHeight;C.updateNavMarkers(b,k,w)},onSystemChanged:b=>{i=b,y.update(b),S.setSystem(b)}}),M?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",b=>{let k=b.target?.tagName;if(!(k==="INPUT"||k==="TEXTAREA")){if(t==="title"&&a==="none"){(b.code==="Enter"||b.code==="Space")&&(b.preventDefault(),h("playing"));return}if(b.code==="Escape"){b.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}b.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):b.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):b.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):b.code==="KeyM"&&t==="playing"&&m()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ri):Ri();})();
