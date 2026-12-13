(()=>{function Ze(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function It(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function rs(i){return i*i*i*(i*(i*6-15)+10)}function Bt(i,e,t){return i+(e-i)*t}function fo(i,e,t,a){let o=Math.floor(i),s=Math.floor(e),r=Math.floor(t),n=i-o,l=e-s,c=t-r,h=rs(n),u=rs(l),d=rs(c),p=It(o,s,r,a),g=It(o+1,s,r,a),m=It(o,s+1,r,a),y=It(o+1,s+1,r,a),S=It(o,s,r+1,a),x=It(o+1,s,r+1,a),M=It(o,s+1,r+1,a),f=It(o+1,s+1,r+1,a),C=Bt(p,g,h),T=Bt(m,y,h),v=Bt(S,x,h),A=Bt(M,f,h),w=Bt(C,T,u),k=Bt(v,A,u);return Bt(w,k,d)*2-1}function to(i,e,t,a,o,s=2.08,r=.5){let n=0,l=.5,c=1,h=0;for(let u=0;u<o;u++)n+=l*fo(i*c,e*c,t*c,a+u*31),h+=l,c*=s,l*=r;return n/h}function ls(i,e,t,a,o){let s=0,r=.5,n=1,l=1,c=0;for(let h=0;h<o;h++){let u=fo(i*n,e*n,t*n,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),s+=d*r,c+=r,n*=2.12,r*=.48}return s/c*2-1}function Qn(i,e,t,a,o){if(o<=.01)return 0;let s=0;for(let r=0;r<2;r++){let n=r===0?5.5:18,l=r===0?.32:.12,c=i*n,h=e*n,u=t*n,d=Math.floor(c),p=Math.floor(h),g=Math.floor(u);if(It(d,p,g,a+911+r*137)<o*.65){let y=d+.36+.28*It(d+3,p,g,a+17),S=p+.36+.28*It(d,p+5,g,a+29),x=g+.36+.28*It(d,p,g+7,a+43),M=c-y,f=h-S,C=u-x,T=Math.sqrt(M*M+f*f+C*C),v=.15+.09*It(d,p,g,a+71);if(T<v*1.45){let A=T/v;if(A<1){let w=(A*A-1)*.9;s+=w*l}else{let w=(A-1)/.45,k=Math.sin((1-w)*Math.PI*.5);s+=k*k*.22*l}}}}return s}function Zn(i,e,t,a,o){let s=to(i*1.3,e*1.3,t*1.3,a+611,2),r=to(i*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),n=ls(i*2.6+s*.9,e*2.6+r*.9,t*2.6-s*.6,a+601,3),l=Math.max(0,(n-.05)/.95);return Math.pow(l,2+1.6*o)}function Jn(i,e,t,a,o){if(o<=.01)return 0;let s=6.5,r=i*s,n=e*s,l=t*s,c=Math.floor(r),h=Math.floor(n),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let y=c+m,S=h+g,x=u+p;if(It(y,S,x,a+1301)>=o)continue;let M=y+.25+.5*It(y+3,S,x,a+1307),f=S+.25+.5*It(y,S+5,x,a+1311),C=x+.25+.5*It(y,S,x+7,a+1313),T=Math.sqrt(M*M+f*f+C*C),v=Math.max(-1,Math.min(1,(i*M+e*f+t*C)/T)),A=Math.acos(v),w=.035+.02*It(y,S,x,a+1319),k=A/w;if(k>=1)continue;let L=.35+.25*It(y,S,x,a+1327),R=Math.pow(1-k,2.2)*L;k<.22&&(R-=L*.3*(1-k/.22)),d+=R}return d}var cs=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function er(i,e,t,a){let o=to(i*37,e*37,t*37,a+433,3)*.018,s=e*.8-t*.6+o,r=i*.8+e*.36+t*.48-o*.7,n=i*.6-e*.48-t*.64+o*.4,l=0;for(let c=0;c<cs.length;c++){let h=cs[c],u=h[0],d=fo(s*u,r*u,n*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function Fa(i,e,t=6,a,o){let[s,r,n]=i,l=e.seed,c=to(s*1.9,r*1.9,n*1.9,l+11,4),h=ls(s*4.8,r*4.8,n*4.8,l+101,5),u=ls(s*26,r*26,n*26,l+307,2)*.11,d=a??1,p=o??(t>5?1:0),g=Qn(s,r,n,l,e.craterDensity),m=Math.max(0,Math.min(1,(c+.18)*1.3)),y=e.ridgeSharpness??.5,S=Math.max(0,Math.min(1,(c+.05)*2.2)),x=Zn(s,r,n,l,y)*S*(.34+.3*y),M=Jn(s,r,n,l,e.volcanoDensity??.15*y),f=c*.58+h*(.34+.28*y)*m+g+u*(.45+.55*m)+x+M,C=Math.min(1,Math.max(0,(f-(e.hasOcean?e.oceanLevel:-.25))*5)),T=d>0?er(s,r,n,l)*d:0,v=T*(.6+.4*C),A=f+v,w=p>0?to(s*21500,r*21500,n*21500,l+709,3)*13e-5*p:0,k=A+w,L=k,R=!1;e.hasOcean&&k<e.oceanLevel&&(R=!0,k=e.oceanLevel);let I=Math.abs(r),G=Math.max(0,Math.min(1,(I-.72+c*.08)*5)),F,E,B;if(R){let z=Math.max(0,e.oceanLevel-(c*.58+h*.34*m)),K=Math.exp(-z*8);F=e.oceanColor[0]+K*.06,E=e.oceanColor[1]+K*.19,B=e.oceanColor[2]+K*.18}else{let z=e.hasOcean?(k-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(k+.62)/1.4,K=Math.max(0,Math.min(1,z));if(K<.32){let $=K/.32;F=Bt(e.lowColor[0],e.midColor[0],$),E=Bt(e.lowColor[1],e.midColor[1],$),B=Bt(e.lowColor[2],e.midColor[2],$)}else if(K<.7){let $=(K-.32)/.38;F=Bt(e.midColor[0],e.highColor[0],$),E=Bt(e.midColor[1],e.highColor[1],$),B=Bt(e.midColor[2],e.highColor[2],$)}else{let $=(K-.7)/.3;F=Bt(e.highColor[0],e.peakColor[0],$),E=Bt(e.highColor[1],e.peakColor[1],$),B=Bt(e.highColor[2],e.peakColor[2],$)}let Z=.78+.36*Math.max(0,Math.min(1,.5+v*3.8))+.14*fo(s*110,r*165,n*110,l+521);F*=Z,E*=Z,B*=Z}return G>.01&&e.hasOcean&&(F=Bt(F,.86,G*.85),E=Bt(E,.91,G*.85),B=Bt(B,.96,G*.85)),{features:g+M,relief:T,regionalHeight:A,elevationKm:k*e.maxElevation,normalized:k,rawNormalized:L,color:[Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,E)),Math.max(0,Math.min(1,B))],isOcean:R}}var Zs=`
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
    ${cs.map(([i,e],t)=>`{
      float n = terrainNoise(p * ${i}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var ra=120,hs=4219,Js=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],ei=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],ti=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],ds={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function ai(i,e,t,a=0){let o=Math.imul(i+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)%899999+1e4}function us(i,e){let t=i[0]-e[0],a=i[1]-e[1],o=i[2]-e[2];return Math.sqrt(t*t+a*a+o*o)}function Aa(i){let e=ai(i.x,i.y,i.z,901),t=Ze(e),a=i.x===0&&i.y===0&&i.z===0,o=[],s=24;for(let r=0;r<s;r++){let n,l,c;if(a&&r===0)l=hs,n="G",c="Eridani-122";else if(a&&r===1)l=88401,n="BH",c="Gargantua-X1";else if(a&&r===2)l=77319,n="NS",c="Vela Pulsar-7";else if(a&&r===3)l=55210,n="O",c="Rigel Hyperion";else if(a&&r===4)l=66104,n="WD",c="Sirius-B Remnant";else if(a&&r===5)l=33928,n="RG",c="Antares-904";else{l=ai(i.x,i.y,i.z,r*31+101);let v=t();v<.08?n="BH":v<.14?n="NS":v<.21?n="WD":v<.28?n="RG":v<.36?n="O":v<.45?n="B":v<.55?n="A":v<.67?n="F":v<.8?n="G":v<.91?n="K":n="M";let A=Math.floor(100+t()*899);n==="BH"?c=`${ei[Math.floor(t()*ei.length)]}-${A%99}`:n==="NS"?c=`${ti[Math.floor(t()*ti.length)]}-${A%99}`:c=`${Js[Math.floor(t()*Js.length)]}-${A}`}let h=r/s*Math.PI*2+(t()-.5)*.45,u=a&&r===0?0:12+Math.pow(t(),.72)*(ra*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,g=a&&r===0?0:(t()-.5)*(ra*.28),m=[i.x*ra+d,i.y*ra+g,i.z*ra+p],y=ds[n],S=y.massRange[0]+t()*(y.massRange[1]-y.massRange[0]),x=n==="BH"?5:n==="NS"?4:6+r%3,M=2+r%2,f=2,C=n==="WD"?1:2,T=n==="G"||n==="F"||n==="K"||n==="BH"&&r%2===1;o.push({id:`sys-${i.x}_${i.y}_${i.z}-${r}`,seed:l,name:c,sector:{...i},galacticPosLy:m,spectralClass:n,classificationLabel:y.label,colorHex:y.colorHex,coronaColorHex:y.coronaColorHex,isBlackHole:n==="BH",isPulsar:n==="NS",planetCount:x,dwarfCount:M,cometCount:f,asteroidBeltCount:C,hasHabitableWorld:T,solarMasses:Number(S.toFixed(2))})}return o}function vo(){return Aa({x:0,y:0,z:0})[0]}var oi=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],ps=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],ms=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],fs=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],vs=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function ao(i,e,t,a){switch(i){case"terrestrial":{let o=.96+e()*.05,s=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.015+o*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let o=1.82+e()*.72,s=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.02+o*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let o=2.55+e()*1.05,s=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.022+o*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let o=.18+e()*.2,s=.052+e()*.014,r=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:r?-.28:-1,hasOcean:r,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let o=.38+e()*.48,s=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let o=1.95+e()*1.15,s=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function tr(i){return i==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:i==="NS"||i==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:i==="O"||i==="B"||i==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function oo(i){return i*2.399963229728653%(Math.PI*2)}function si(i,e){let t=Math.cos(e),a=Math.sin(e);return[i[0]*t+i[2]*a,i[1],-i[0]*a+i[2]*t]}function qa(i){let e=null,t;typeof i=="number"?(t=i,t===hs&&(e=vo())):(e=i,t=i.seed);let a=Ze(t),o,s,r,n,l;if(e)o=e.spectralClass,s=e.name,r={...e.sector},n=[...e.galacticPosLy],l=e.id;else{let w=["G","F","K","M","A","B","O","RG","WD","NS","BH"];o=w[Math.floor(a()*w.length)];let k=oi[Math.floor(a()*oi.length)],L=Math.floor(100+a()*899);s=`${k}-${L}`,r={x:0,y:0,z:0},n=[0,0,0],l=`sys-seed-${t}`}let c=ds[o],h=o==="BH",u=o==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,g=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),m=h?d*9.8:u?d*9.5:d*3.6,y={name:h?`${s} Singularity`:u?`${s} Core`:`${s} Prime`,spectralClass:o,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:m,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:g,luminosity:c.luminosity},S=tr(o),x=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],M=[.22,.55,.69,.41,.64,.85,.34,1.12],f=[];for(let w=0;w<S.length;w++){let k=S[w],L=ps[w%ps.length],R=L[Math.floor(a()*L.length)],I=`planet-${w}`,G=975+a()*325,F=8.6+a()*2.4;k==="volcanic"?(G=775+a()*188,F=7.4+a()*1.8):k==="terrestrial"?(G=1350+a()*275,F=9.81):k==="ocean_archipelago"?(G=1200+a()*238,F=9.2):k==="emerald_jungle"?(G=1450+a()*275,F=10.6):k==="arid_canyon"?(G=1025+a()*225,F=6.4+a()*1.4):k==="gas_giant"?(G=3200+a()*600,F=22.5):k==="ringed_ice_giant"?(G=2650+a()*475,F=16.4):k==="cryogenic"?(G=1050+a()*262,F=7.8+a()*1.5):k==="barren_crater"&&(G=850+a()*200,F=4.6+a()*1.1);let E=F/1e3*G*G,B=x[w]*(.96+a()*.08),z=w===1?.012:.018+a()*.045,K=(a()-.5)*.5,J=oo(f.length),Z=w===1?.55:M[w]+(a()-.5)*.08,$=Math.sqrt(y.mu/B),de=2*Math.PI*B/$,V=Math.max(G*9.5,B*.068),ge=ao(k,a,G,t+(w+1)*7919),he={enabled:k==="gas_giant"||k==="ringed_ice_giant"||k==="emerald_jungle"&&a()>.3||k==="cryogenic"&&a()>.4,innerRadius:k==="ringed_ice_giant"?1.35:1.44,outerRadius:k==="gas_giant"?2.65:k==="ringed_ice_giant"?2.45:2.05,tiltRad:k==="gas_giant"?.36:k==="ringed_ice_giant"?.48:.24,colorInner:k==="gas_giant"?"#e2caa3":k==="ringed_ice_giant"?"#92dcff":k==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:k==="gas_giant"?"#8c7254":k==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:k==="gas_giant"?.82:k==="ringed_ice_giant"?.76:.48};if(f.push({id:I,name:R,category:"planet",biome:k,landable:ge.landable,radius:G,mu:E,surfaceGravity:F,soiRadius:V,orbitRadius:B,orbitEccentricity:z,orbitInclination:K,orbitNodeAngle:J,orbitPhase0:Z,orbitalSpeed:$,orbitalPeriod:de,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:ge.atmosphere,rings:he,terrain:ge.terrain}),w===1||k==="gas_giant"||k==="ringed_ice_giant"){let Re=f.length,nt=ps[5],ut=nt[Re%nt.length],xe=w===1?"barren_crater":k==="gas_giant"?"volcanic":"cryogenic",Oe=w===1?385+a()*80:525+a()*120,mt=xe==="barren_crater"?2.2:4.1,qt=mt/1e3*Oe*Oe,tt=w===1?G*4.2:G*3.9,rt=Math.sqrt(E/tt),Rt=2*Math.PI*tt/rt,aa=ao(xe,a,Oe,t+Re*13001);f.push({id:`moon-${I}`,name:ut,category:"moon",biome:xe,landable:!0,radius:Oe,mu:qt,surfaceGravity:mt,soiRadius:Oe*4.8,orbitRadius:tt,orbitEccentricity:.015,orbitInclination:(Re%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:oo(Re),orbitPhase0:w===1?2.05:1.15,orbitalSpeed:rt,orbitalPeriod:Rt,rotationPeriod:Rt,axialTilt:.05,parentId:I,atmosphere:aa.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:aa.terrain})}}let C=[{id:"belt-main",name:`${s} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];o!=="WD"&&C.push({id:"belt-kuiper",name:`${s} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let T=2;for(let w=0;w<T;w++){let k=vs[(Math.floor(a()*vs.length)+w*3)%vs.length],L=70+a()*55,R=.85+a()*.7,I=R/1e3*L*L,G=226500+w*14400+(a()-.5)*5400,F=Math.sqrt(y.mu/G),E=2*Math.PI*G/F,B=ao("metallic_asteroid",a,L,t+(w+1)*31337);f.push({id:`asteroid-${w}`,name:k,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:L,mu:I,surfaceGravity:R,soiRadius:Math.max(L*14,1800),orbitRadius:G,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:oo(f.length),orbitPhase0:.45+w*2.4+a()*.4,orbitalSpeed:F,orbitalPeriod:E,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:B.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:B.terrain})}let v=e?.dwarfCount??2;for(let w=0;w<v;w++){let k=ms[(Math.floor(a()*ms.length)+w*2)%ms.length],L=240+a()*120,R=1.4+a()*.9,I=R/1e3*L*L,G=624e3+w*72e3+a()*24e3,F=Math.sqrt(y.mu/G),E=2*Math.PI*G/F,B=ao("dwarf_ice",a,L,t+(w+1)*44221);f.push({id:`dwarf-${w}`,name:k,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:L,mu:I,surfaceGravity:R,soiRadius:Math.max(L*11,3750),orbitRadius:G,orbitEccentricity:.13+a()*.12,orbitInclination:(w%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:oo(f.length),orbitPhase0:.8+w*2.1+a()*.4,orbitalSpeed:F,orbitalPeriod:E,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:B.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:B.terrain})}let A=e?.cometCount??2;for(let w=0;w<A;w++){let k=fs[(Math.floor(a()*fs.length)+w*3)%fs.length],L=80+a()*35,R=.72+a()*.35,I=R/1e3*L*L,G=312e3+w*126e3+a()*36e3,F=.52+a()*.14,E=Math.sqrt(y.mu/G),B=2*Math.PI*G/E,z=ao("comet_nucleus",a,L,t+(w+1)*65537);f.push({id:`comet-${w}`,name:k,category:"comet",biome:"comet_nucleus",landable:!0,radius:L,mu:I,surfaceGravity:R,soiRadius:Math.max(L*16,2200),orbitRadius:G,orbitEccentricity:F,orbitInclination:(w%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:oo(f.length),orbitPhase0:w===0?.38:2.35+a()*.6,orbitalSpeed:E,orbitalPeriod:B,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:z.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:z.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:w===0?"#4be0ff":"#74c6ff",dustColorHex:w===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:s,sector:r,galacticPosLy:n,star:y,planets:f,asteroidBelts:C}}function Lt(i,e,t){let a=2*Math.PI/i.orbitalPeriod,o=i.orbitPhase0+a*t,s=Math.atan2(Math.sin(o),Math.cos(o)),r=i.orbitEccentricity,n=s+r*Math.sin(s);for(let T=0;T<8;T++){let v=n-r*Math.sin(n)-s,A=1-r*Math.cos(n);n-=v/Math.max(1e-6,A)}let l=Math.cos(n),c=Math.sin(n),h=i.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-r*r)),d=h*(l-r),p=u*c,g=Math.cos(i.orbitInclination),m=Math.sin(i.orbitInclination),y=i.orbitNodeAngle??0,S=a/Math.max(1e-6,1-r*l),x=-h*c*S,M=u*l*S,f=si([d,p*m,p*g],y),C=si([x,M*m,M*g],y);if(i.parentId){let T=e.find(v=>v.id===i.parentId);if(T){let v=Lt(T,e,t);for(let A=0;A<3;A++)f[A]+=v.position[A],C[A]+=v.velocity[A]}}return{position:f,velocity:C}}function za(i,e){let t=Math.max(1,i.rotationPeriod||1800),a=e/t*Math.PI*2,o=i.axialTilt||0,s=Math.sin(o*.5),r=Math.cos(o*.5),n=Math.sin(a*.5),l=Math.cos(a*.5);return[-s*n,r*n,s*l,r*l]}function ii(i,e){let t=i[0],a=i[1],o=i[2],s=i[3],r=e[0],n=e[1],l=e[2],c=2*(a*l-o*n),h=2*(o*r-t*l),u=2*(t*n-a*r);return[r+s*c+(a*u-o*h),n+s*h+(o*c-t*u),l+s*u+(t*h-a*c)]}function Xt(i,e,t){return ii(za(i,e),t)}function Qt(i,e,t){let a=za(i,e);return ii([-a[0],-a[1],-a[2],a[3]],t)}var ka={name:"SIROCCO-IX",hull:"interceptor",engine:"methalox",wings:"bent_foils",gear:"quad_struts",utility:"weapons_array",finish:"gunmetal_interceptor"},ni={interceptor:{dryMass:24,fuelCap:72,drag:.72,heat:90,rcs:1.42},vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},ri={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#dff8ff",outer:"#26b8ff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},li={bent_foils:{mass:4.5,dragMult:.84,heatBonus:10,rcsBonus:.28},delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},ci={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},hi={weapons_array:{mass:1.8,fuelBonus:0,heatBonus:4,ispBonus:40},solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},so={gunmetal_interceptor:{label:"Gunmetal Armor",primaryHex:"#747e8c",secondaryHex:"#313844",accentHex:"#ff6818",metalness:.62,roughness:.35,clearcoat:.28},ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Da(i){let e=ni[i.hull]??ni.interceptor,t=ri[i.engine]??ri.methalox,a=li[i.wings]??li.bent_foils,o=ci[i.gear]??ci.quad_struts,s=hi[i.utility]??hi.weapons_array,r=e.dryMass+t.mass+a.mass+o.mass+s.mass,n=e.fuelCap+s.fuelBonus,l=r+n,c=t.isp+s.ispBonus,h=9.80665,u=c*h*Math.log(l/r),d=t.thrustKN/(l*h);return{dryMassTons:Number(r.toFixed(1)),fuelCapacityTons:Number(n.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+s.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-o.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Fe(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2])}function st(i,e){return[i[0]-e[0],i[1]-e[1],i[2]-e[2]]}function Ue(i,e){return[i[0]+e[0],i[1]+e[1],i[2]+e[2]]}function ve(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function ta(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Tt(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function Me(i){let e=Fe(i);return e<1e-12?[0,1,0]:[i[0]/e,i[1]/e,i[2]/e]}function Ra(i,e,t){let a=null,o=null,s=null;for(let r of e.planets){let n=Lt(r,e.planets,t),l=Fe(st(i,n.position)),c={body:r,bodyPos:n.position,bodyVel:n.velocity,distanceKm:l};(!s||l<s.distanceKm)&&(s=c),l<=r.soiRadius&&(r.parentId?(!a||l<a.distanceKm)&&(a=c):(!o||l<o.distanceKm)&&(o=c))}return a||o||s}function di(i,e,t,a){let o=Math.max(1e-6,Fe(i)),s=Fe(e),n=.5*(s*s)-t/o,l=Tt(i,e),c=Fe(l),h=Tt(e,l),u=[h[0]/t-i[0]/o,h[1]/t-i[1]/o,h[2]/t-i[2]/o],d=Fe(u),p=n>=0||d>=.999,g=Math.abs(n)>1e-9?-t/(2*n):1e9,m=c*c/t,y=m/(1+d),S=p?1/0:m/Math.max(1e-5,1-d),x=y-a,M=p?1/0:S-a,f=!p&&g>0?2*Math.PI*Math.sqrt(g*g*g/t):1/0,C=Math.sqrt(2*t/o)*1e3,T=Math.sqrt(t/o)*1e3;return{semiMajorAxisKm:g,eccentricity:d,apoapsisKm:M,periapsisKm:x,orbitalPeriodS:f,speedMs:s*1e3,escapeSpeedMs:C,circularSpeedMs:T,isEscaping:p}}function go(i,e){if(!i.atmosphere.enabled||e>=i.atmosphere.height)return 0;let t=Math.max(0,e),a=i.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,i.atmosphere.scaleHeight)),o=Math.max(0,Math.min(1,(i.atmosphere.height-t)/(i.atmosphere.height*.18)));return a*o}function _a(i,e,t=6){let a=Fa(e,i.terrain,t);return i.radius+a.elevationKm}function oa(i,e){let t=Me(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],o=Me(Tt(a,t)),s=Tt(t,o),r=Math.min(18e-5,.008/i.radius),n=_a(i,t,7),l=Me(Ue(t,ve(o,r))),c=Me(Ue(t,ve(s,r))),h=_a(i,l,7),u=_a(i,c,7),d=ve(t,n),p=ve(l,h),g=ve(c,u),m=st(p,d),y=st(g,d),S=Me(Tt(m,y));ta(S,t)<0&&(S=ve(S,-1));let x=Math.max(-1,Math.min(1,ta(S,t))),M=Math.acos(x)*180/Math.PI;return{normal:S,slopeDeg:M,surfaceRadiusKm:n}}function ui(i,e,t,a,o,s=!1){return s?"hyperdrive":i?"landed":o>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function pi(i,e){return!i&&e>=4}function mi(i,e){let t=Math.max(0,Math.min(1,i));if(t<=.001)return 0;let o=Math.pow(t,2.4)*1e4,s=Math.max(.06,Math.min(1,e/14e3));return o*s}function yo(i,e){let t=Math.max(0,Math.min(1,i)),a=Math.max(0,Math.min(1.2,e)),o=Math.min(1,a),s=1-o,r=o>.02?Math.sin(o*Math.PI)*.92+o*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+o*5,spearLengthScale:Math.pow(t,1.45)*.6+o*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+o*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+o*.3),shockwaveProgress:s,shockwaveOpacity:Math.min(.95,r*.75)}}function fi(i,e,t,a=.36){let o=Lt(i,e,t),s=i.radius*(1+a),r=Me(ve(o.position,-1)),l=Me(Tt([0,1,0],r)),c=Me([r[0]*.62+l[0]*.72+0,.26,r[2]*.62+l[2]*.72]),h=Me(Tt([0,1,0],c)),u=Math.sqrt(i.mu/s),d=Ue(o.position,ve(c,s)),p=Ue(o.velocity,ve(h,u));return{position:d,velocity:p,forward:h,up:c}}function vi(i,e,t){let a=Lt(i,e,t),o=Me(ve(a.position,-1)),s=Me(Tt([0,1,0],o)),r=Me([o[0]*.15+s[0]*.99,o[1]*.15+s[1]*.99,o[2]*.15+s[2]*.99]),n=i.radius*4,l=Ue(a.position,ve(r,n)),c=null,h=1/0;for(let x of e){if(x.id===i.id||x.category!=="planet")continue;let M=Fe(st(Lt(x,e,t).position,a.position));M<h&&(h=M,c=x)}let u=Me(st(a.position,l)),d=u;if(c){let x=Lt(c,e,t).position,M=Me(st(x,l));d=Me(Ue(ve(u,.72),ve(M,.28)))}let p=Me(Tt([0,1,0],r)),g=Math.sqrt(i.mu/n),m=Ue(a.velocity,ve(p,g)),y=[0,1,0],S=Me(st(y,ve(d,ta(y,d))));return{position:l,velocity:m,forward:d,up:S,secondaryId:c?c.id:null}}function gi(i){let e=i.safeOrbitRadius,t=i.isBlackHole?.31:i.isPulsar?.28:.2,a=Math.cos(t),o=Math.sin(t),s=Me([a*.85,o,a*.52]),r=Me(Tt([0,1,0],s)),n=Math.sqrt(i.mu/e),l=Me(ve(s,-1)),c=Me(Tt(l,Tt([0,1,0],l))),h=Me([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=Me(Tt(h,Tt([0,1,0],h)));return{position:ve(s,e),velocity:ve(r,n),forward:h,up:u}}function Ht(i,e,t){if(i===e)return t<i?0:1;let a=Math.max(0,Math.min(1,(t-i)/(e-i)));return a*a*(3-2*a)}function yi(i,e){let t=Math.max(20,e),a=Math.max(0,i),o=Math.min(185,Math.max(36,t*.92)),s=Math.min(48,o*.34),r=Math.min(s,34,Math.max(10,t*.42)),n=Math.min(8.5,r*.28),l=Math.min(700,o*3.4),c=a<l,h=1-Ht(o,l,a),u=a<o,d=a<r,p=1-Ht(s,o,a),g=1-Ht(n,r,a),m=1-Ht(2.6,7.5,a),y=1-Ht(2.2,6.5,a),S=1-Ht(1,3.2,a),x=1-Ht(.06,.18,a),M=1-Ht(5.5,14,a),f=1-Ht(4,10.5,a),C=1-Ht(.08,.22,a);return{macroActive:c,macroWeight:h,mesoActive:u,microActive:d,mesoWeight:p,microWeight:g,rockFade:y,treeFade:m,shadowFade:S,grassFade:x,farTreeFade:M,farRockFade:f,farGrassFade:C}}function bi(i,e){let t=Math.max(Math.abs(i),Math.abs(e));return 1-Ht(.29,.48,t)}function ua(i){return Math.max(0,Math.min(1,i))}function Gt(i,e,t){return i+(e-i)*t}function bo(i,e,t,a,o,s){if(!i||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let r=t/Math.max(20,a),n=Math.pow(Math.max(.02,e),.72)*(.65+r*3.1),l=Math.max(.06,Math.min(3.8,n)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-Ht(.18,.92,l),u=Ht(1.15,2.85,l),[d,p,g]=o,[m,y,S]=s,x=Gt(.56,.14,h)*Gt(1,1.24,u),M=[ua(Gt(d*.42,d*.54+m*.18,u)*x),ua(Gt(p*.58,p*.76+y*.14,u)*x),ua(Gt(g*.92,g*.82+S*.16,u)*x)],f=Gt(.86,.42,h)*Gt(1,1.18,u),C=[ua(Gt(d*.62,d*.55+m*.34,u)*f),ua(Gt(p*.82,p*.78+y*.24,u)*f),ua(Gt(g*.98,g*.72+S*.22,u)*f)],T=Gt(.16,.54,u)+h*.18,v=Gt(.95,.68,h)*Gt(1,1.15,u),A=[ua(Gt(d*.86+.12,m*1.05,T)*v),ua(Gt(p*.92+.14,y*.98,T)*v),ua(Gt(g*.98+.16,S*.86,T)*v)],w=Gt(Gt(4.6,7.6,h),2.1,u),k=ua(Gt(.98,.44,h)+u*.02),L=ua(h*.62),R=Math.max(.28,Math.min(2.6,.45+l*.72)),I=Math.max(.14,Math.min(2.4,.24+l*.68)),G=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:M,midSkyColor:C,horizonColor:A,horizonPower:w,zenithSkyOpacity:k,dayStarVisibilityMax:L,limbDensity:R,aerialHazeScale:I,sunsetStrength:G}}function Mi(i,e,t,a,o){if(a<=0||e>=a)return 1;let s=Math.max(0,e),r=Math.sqrt(1-(t/(t+s))**2),n=Ht(-.21,-.025,i+r*.68);return 1-(1-Ht(.15,1,s/a))*n*(1-o)}var ar=500;function wi(i){i.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(ar,20+i.length*10);for(let t=0;t<i.length;t++)i[t].baseOrder=10+t*10,i[t].localSkyOrder=e;return i}function io(i,e,t,a){let o=t?Math.max(0,a*e):0,s=Math.max(o+3.2,e*.48,5.2),r=Math.max(s+3.4,i*.86);return{baseAlt:Math.max(s,r-Math.max(3.4,(r-o)*.34)),topAlt:r}}function xi(i,e,t,a,o){let s=o?o.baseAlt:5.2,r=o?o.topAlt:Math.max(8.6,t*.86);return!a||i>=r+.15?{mode:"planet",radiusKm:e+r,frontSide:!0}:i<s?{mode:"planet",radiusKm:e+r,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var W=globalThis.THREE,la=`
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
`;function gs(i){let e=i.atmosphere,t=bo(e.enabled,e.surfacePressureAtm,e.height,i.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:i.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new W.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new W.Vector3(...t.horizonColor)},uRayleighColor:{value:new W.Vector3(...e.rayleighColor)},uMieColor:{value:new W.Vector3(...e.mieColor)}}}var ys=`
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
`,Si=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function Ti(i,e){let t=io(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel),a=i.biome==="terrestrial"?0:i.biome==="arid_canyon"?1:i.biome==="cryogenic"?2:i.biome==="volcanic"?3:i.biome==="gas_giant"?4:i.biome==="barren_crater"?5:i.biome==="ocean_archipelago"?6:i.biome==="emerald_jungle"?7:i.biome==="ringed_ice_giant"?8:i.biome==="dwarf_ice"?9:i.biome==="comet_nucleus"?10:i.biome==="metallic_asteroid"?12:11;return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uSunColor:{value:new W.Color(16774370)},uPlanetCenter:{value:new W.Vector3},uPatchOrigin:{value:new W.Vector3},uPatchWorldOrigin:{value:new W.Vector3},...gs(i),uCloudCoverage:{value:i.atmosphere.enabled?i.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:i.terrain.seed%1e3*.137},uTerrainSeed:{value:i.terrain.seed>>>0},uRidgeSharpness:{value:i.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:i.terrain.hasOcean?1:0},uOceanLevel:{value:i.terrain.oceanLevel},uMaxElev:{value:i.terrain.maxElevation},uOceanColor:{value:new W.Vector3(...i.terrain.oceanColor)},uLowColor:{value:new W.Vector3(...i.terrain.lowColor)},uMidColor:{value:new W.Vector3(...i.terrain.midColor)},uHighColor:{value:new W.Vector3(...i.terrain.highColor)},uPeakColor:{value:new W.Vector3(...i.terrain.peakColor)},uRoughnessBase:{value:i.terrain.roughnessBase},uCoreColor:{value:new W.Vector3(...i.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:i.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new W.Vector3(0,1,0)},uDiscardUAxis:{value:new W.Vector3(1,0,0)},uDiscardVAxis:{value:new W.Vector3(0,0,1)},uDiscardCenterUV:{value:new W.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new W.Vector3(...e.detailMeans.grass)},uRockMean:{value:new W.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new W.Vector3(...e.detailMeans.soil)},uSandMean:{value:new W.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new W.Matrix3},uInvBodyMat:{value:new W.Matrix3}},vertexShader:`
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
        ${Si}
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${la}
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
      ${ys}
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

      ${la}
      ${Zs}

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

      ${Si}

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
    `,toneMapped:!1})}function Pi(i){return new W.ShaderMaterial({uniforms:{uPlanetCenter:{value:new W.Vector3},uSunDir:{value:new W.Vector3(1,0,0)},...gs(i)},vertexShader:`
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

      ${la}
      ${ys}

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
    `,transparent:!0,depthWrite:!1,side:W.BackSide,blending:W.CustomBlending,blendEquation:W.AddEquation,blendSrc:W.OneFactor,blendDst:W.OneMinusSrcAlphaFactor,toneMapped:!1})}function Ai(i,e){let t=io(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel);return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uPlanetCenter:{value:new W.Vector3},...gs(i),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:i.atmosphere.cloudCoverage},uCloudTint:{value:new W.Vector3(...i.atmosphere.cloudTint)},uSeed:{value:i.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new W.Matrix3}},vertexShader:`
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

      ${la}

      ${ys}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,toneMapped:!1})}function bs(i){return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uPlanetCenter:{value:new W.Vector3},uPlanetRadius:{value:i.radius},uInnerRadius:{value:i.radius*i.rings.innerRadius},uOuterRadius:{value:i.radius*i.rings.outerRadius},uColorInner:{value:new W.Color(i.rings.colorInner)},uColorOuter:{value:new W.Color(i.rings.colorOuter)},uOpacity:{value:i.rings.opacity},uPass:{value:0}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,toneMapped:!1})}function Mo(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new W.Color(i.colorHex)},uCoronaColor:{value:new W.Color(i.coronaColorHex)}},vertexShader:`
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

      ${la}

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
    `,toneMapped:!1})}function wo(i,e=4.75){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uHalfSize:{value:e},uCoreColor:{value:new W.Color(i.colorHex)},uCoronaColor:{value:new W.Color(i.coronaColorHex)}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function ki(i,e,t){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:t*2.4},uThrottle:{value:0},uPressure:{value:0},uHyper:{value:0},uAmount:{value:0},uLength:{value:1},uEngineCore:{value:new W.Color(i)},uEngineOuter:{value:new W.Color(e)},uCoreColor:{value:new W.Color(i)},uOuterColor:{value:new W.Color(e)}},vertexShader:`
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
      ${la}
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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Ci(i){let e=Math.max(1e3,Math.min(4e4,i))/100,t=r=>Math.max(0,Math.min(255,r)),a,o,s;return e<=66?(a=255,o=99.4708025861*Math.log(e)-161.1195681661,s=e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307):(a=329.698727446*Math.pow(e-60,-.1332047592),o=288.1221695283*Math.pow(e-60,-.0755148492),s=255),[t(a)/255,t(o)/255,t(s)/255]}var or=1e4;function sr(i){let e=Math.max(0,Math.min(1,Math.log10(1+Math.max(0,i))/Math.log10(1+or)));return 1800+18e3*Math.pow(e,.9)}function Ri(i,e){let t=sr(e),a=Math.max(1200,t*.55);return i.uniforms.uCoreColor.value.setRGB(...Ci(t),W.SRGBColorSpace),i.uniforms.uOuterColor.value.setRGB(...Ci(a),W.SRGBColorSpace),t}function Bi(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Ii(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Li(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,side:W.BackSide,blending:W.AdditiveBlending,toneMapped:!1})}function Gi(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Ei(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Fi(){return new W.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function zi(){return new W.ShaderMaterial({uniforms:{uTravel:{value:0},uLength:{value:0},uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function _i(i){let e=i.radius*1.48,t=i.radius*5.8;return new W.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new W.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new W.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Di(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new W.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new W.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${la}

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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Ms(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Vi(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.FrontSide,blending:W.AdditiveBlending,toneMapped:!1})}function ws(i,e=.78){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}var Et=globalThis.THREE;function ir(i){let e=new Et.InstancedBufferGeometry,t=new Et.PlaneGeometry;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.instanceCount=i;let a=new Et.InstancedBufferAttribute(new Float32Array(i*4),4),o=new Et.InstancedBufferAttribute(new Float32Array(i*3),3),s=new Et.InstancedBufferAttribute(new Float32Array(i*3),3),r=["#65eeff","#52bdff","#7a92ff","#ac80ff","#ffc481","#defaff"].map(n=>new Et.Color(n));for(let n=0;n<i;n++){let l=Math.random()**3,c=.014+.105*Math.random()**1.35,h=.65+.65*Math.random()+.38*l;a.setXYZW(n,n*2.399963,c,Math.random(),h),o.setXYZ(n,42e-5+81e-5*l,(.42+.85*Math.random())*h,.38+.62*l);let u=Math.random(),d=r[u<.28?0:u<.52?1:u<.7?2:u<.82?3:u<.87?4:5];s.setXYZ(n,d.r,d.g,d.b)}return e.setAttribute("aPath",a),e.setAttribute("aStyle",o),e.setAttribute("aTint",s),e}function nr(){let i=[];for(let a=0;a<=18;a++){let o=a/18,s=4e-4+Math.pow(o,.56)*.0112,r=-.0135+o*.0255;i.push(new Et.Vector2(s,r))}let t=new Et.LatheGeometry(i,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var xo=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;travel=0;jumpBurst=0;constructor(){this.group=new Et.Group,this.group.visible=!1;let e=new Et.CylinderGeometry(.036,.125,.46,64,12,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=Li(),this.outerTunnelMesh=new Et.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Et.CylinderGeometry(.017,.056,.38,64,12,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=Ii(),this.innerTunnelMesh=new Et.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=nr();this.bowShockMat=Gi(),this.bowShockMesh=new Et.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let o=new Et.PlaneGeometry(.145,.145);this.apertureMat=Ei(),this.apertureMesh=new Et.Mesh(o,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let s=new Et.PlaneGeometry(.088,.088);this.shockwaveMat=Fi(),this.shockwaveMesh=new Et.Mesh(s,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let r=ir(420);this.spearMat=zi(),this.spearsMesh=new Et.Mesh(r,this.spearMat),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,o,s){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let r=Math.max(t,this.jumpBurst*.85);if(!s||r<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let n=yo(t,this.jumpBurst);this.travel+=a*(.18+1.24*t**1.4+.85*this.jumpBurst),this.outerTunnelMat.uniforms.uTime.value=this.travel,this.outerTunnelMat.uniforms.uIntensity.value=n.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=this.travel,this.innerTunnelMat.uniforms.uIntensity.value=n.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.bowShockMat.uniforms.uTime.value=o,this.bowShockMat.uniforms.uIntensity.value=n.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(o*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=o,this.apertureMat.uniforms.uIntensity.value=n.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),n.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=n.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=n.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+n.shockwaveProgress*.105;let h=.45+n.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;this.spearMat.uniforms.uTravel.value=this.travel,this.spearMat.uniforms.uLength.value=.004+n.spearLengthScale*.128,this.spearMat.uniforms.uOpacity.value=Math.min(1,t**.85*.9+this.jumpBurst*.62),this.spearMat.uniforms.uBurst.value=this.jumpBurst}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};var Dt=globalThis.THREE,pa=640,rr=1/120,xs=4.5,Co=[.004,.008,.012,.018,.026,.04,.065,.1,.2],Ni=pa+1+Co.length,lr=`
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
`,cr=`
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
`,Ba=new Dt.Vector3,Ss=new Dt.Vector3,no=new Dt.Vector3,Oi=new Dt.Vector3,hr=new Dt.Vector3,Cs=new Dt.Vector3,Hi=new Dt.Vector3,So=new Dt.Vector3,To=class{group=new Dt.Group;geometry=new Dt.BufferGeometry;samplesKm=new Float64Array(pa*3);sampleTimeS=new Float64Array(pa);sampleDrive=new Float32Array(pa);start=0;count=0;lastEmitS=-1/0;wasEmitting=!1;constructor(e){for(let[o,s]of[["position",3],["aData",4],["aDrive",1]]){let r=new Dt.BufferAttribute(new Float32Array(Ni*2*s),s);this.geometry.setAttribute(o,r.setUsage(Dt.DynamicDrawUsage))}let t=[];for(let o=0;o<(Ni-1)*2;o+=2)t.push(o,o+1,o+2,o+1,o+3,o+2);this.geometry.setIndex(t),this.material=new Dt.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:e*2.4}},vertexShader:lr,fragmentShader:cr,transparent:!0,depthWrite:!1,side:Dt.DoubleSide,forceSinglePass:!0,blending:Dt.AdditiveBlending,toneMapped:!1});let a=new Dt.Mesh(this.geometry,this.material);a.frustumCulled=!1,a.renderOrder=805,this.group.add(a),this.clear()}clear(){this.start=0,this.count=0,this.lastEmitS=-1/0,this.wasEmitting=!1,this.geometry.setDrawRange(0,0),this.group.visible=!1}shift(e,t,a){if(!(e===0&&t===0&&a===0))for(let o=0;o<this.count;o++){let s=(this.start+o)%pa*3;this.samplesKm[s]+=e,this.samplesKm[s+1]+=t,this.samplesKm[s+2]+=a}}emit(e,t,a){let o=(this.start+this.count)%pa;this.count<pa?this.count++:this.start=(this.start+1)%pa,this.samplesKm.set(e,o*3),this.sampleTimeS[o]=t,this.sampleDrive[o]=a,this.lastEmitS=t}putPair(e,t,a,o,s,r){let n=Math.max(.0022,t.distanceTo(r)*.026)*(1+.7*(1-o)),{position:l,aData:c,aDrive:h}=this.geometry.attributes;for(let u=0;u<2;u++){let d=e*2+u,p=u===0?n:-n;So.copy(t).addScaledVector(Oi,p),l.setXYZ(d,So.x,So.y,So.z),c.setXYZW(d,p,n,a,o),h.setX(d,s)}}update({nowS:e,shipPosKm:t,emitPosKm:a,emitting:o,drive:s,cameraPos:r,visible:n,frameShiftKm:l}){for(o&&!this.wasEmitting&&this.clear(),this.wasEmitting=o,l&&this.shift(...l),o&&e-this.lastEmitS>=rr&&this.emit(a,e,s);this.count&&e-this.sampleTimeS[this.start]>xs;)this.start=(this.start+1)%pa,this.count--;if(this.group.visible=!1,!n||!this.count)return;let c=(this.start+this.count-1)%pa;if(o?Ba.fromArray(a):Ba.fromArray(this.samplesKm,c*3),no.fromArray(this.samplesKm,this.start*3).sub(Ba),no.lengthSq()<1e-20)return;no.normalize(),Cs.fromArray(t),Ba.sub(Cs),Oi.crossVectors(no,hr.subVectors(r,Ba)).normalize();let h=o?1:1-(e-this.lastEmitS)/xs,u=o?s:this.sampleDrive[c];this.putPair(0,Ba,0,h,u,r);let d=1,p=0,g=0;for(let m=this.count-1;m>=0;m--){let y=(this.start+m)%pa;Ss.fromArray(this.samplesKm,y*3).sub(Cs);let S=Ss.distanceTo(Ba);if(S<=g)continue;let x=1-(e-this.sampleTimeS[y])/xs;for(;p<Co.length&&Co[p]<S;){let M=Co[p++];M<=g||(Hi.copy(Ba).addScaledVector(no,M),this.putPair(d++,Hi,M,Dt.MathUtils.lerp(h,x,M/S),Dt.MathUtils.lerp(u,this.sampleDrive[y],M/S),r))}this.putPair(d++,Ss,S,x,this.sampleDrive[y],r),g=S}this.material.uniforms.uTime.value=e,this.geometry.setDrawRange(0,(d-1)*6);for(let m of Object.values(this.geometry.attributes))m.needsUpdate=!0;this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var Po=Number.POSITIVE_INFINITY;function Ts(i,e,t=Po){let a=Math.hypot(e[0],e[1],e[2]),o=a>1e-9?e[0]/a:0,s=a>1e-9?e[1]/a:0,r=a>1e-9?e[2]/a:-1;if(!Number.isFinite(t))return[o,s,r];let n=o*t-i[0],l=s*t-i[1],c=r*t-i[2],h=Math.hypot(n,l,c);return h<1e-9?[o,s,r]:[n/h,l/h,c/h]}function Ps(i,e,t){let a=Number.isFinite(i?.[0])?i[0]:0,o=Number.isFinite(i?.[1])?i[1]:0,s=Number.isFinite(i?.[2])?i[2]:0;return[a+e[0]*t,o+e[1]*t,s+e[2]*t]}function Ui(i,e,t,a){i[0]+=t[0]+e[0]*a,i[1]+=t[1]+e[1]*a,i[2]+=t[2]+e[2]*a}function $i(i,e,t,a){let o=i[0],s=i[1],r=i[2],n=i[3],l=2*(s*a-r*t),c=2*(r*e-o*a),h=2*(o*t-s*e);return[e+n*l+(s*h-r*c),t+n*c+(r*l-o*h),a+n*h+(o*c-s*l)]}function Ao(i,e,t,a){let o=i[0]-t[0],s=i[1]-t[1],r=i[2]-t[2],n=$i(a,o,s,r);if(i[0]=t[0]+n[0],i[1]=t[1]+n[1],i[2]=t[2]+n[2],e){let l=$i(a,e[0],e[1],e[2]);e[0]=l[0],e[1]=l[1],e[2]=l[2]}}function qi(i,e,t,a,o=8){let s=e[0]-i[0],r=e[1]-i[1],n=e[2]-i[2],l=u=>{let d=i[0]+s*u,p=i[1]+r*u,g=i[2]+n*u,m=d-t[0],y=p-t[1],S=g-t[2],x=Math.hypot(m,y,S);if(x<1e-9)return{clearance:-1,dist:0,dir:[0,1,0],pos:[d,p,g],surfaceRadiusKm:0};let M=[m/x,y/x,S/x],f=a(M);return{clearance:x-f,dist:x,dir:M,pos:[d,p,g],surfaceRadiusKm:f}},c=0,h=l(0);if(h.clearance<=0)return{hitPos:[t[0]+h.dir[0]*h.surfaceRadiusKm,t[1]+h.dir[1]*h.surfaceRadiusKm,t[2]+h.dir[2]*h.surfaceRadiusKm],dir:h.dir,surfaceRadiusKm:h.surfaceRadiusKm};for(let u=1;u<=o;u++){let d=u/o;if(h=l(d),h.clearance<=0){let p=c,g=d,m=h;for(let y=0;y<6;y++){let S=.5*(p+g),x=l(S);x.clearance<=0?(g=S,m=x):p=S}return{hitPos:[t[0]+m.dir[0]*m.surfaceRadiusKm,t[1]+m.dir[1]*m.surfaceRadiusKm,t[2]+m.dir[2]*m.surfaceRadiusKm],dir:m.dir,surfaceRadiusKm:m.surfaceRadiusKm}}c=d}return null}var re=globalThis.THREE;var fr=72,vr=28,gr=16,yr=16,ba=new re.Vector3,jt=new re.Vector3,Ia=new re.Vector3,ji=new re.Vector3(0,0,-1),br=new re.Vector3(0,1,0),ma=new re.Vector3,Yi=new re.Quaternion;function Mr(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),a=128*.5,o=128*.5,s=t.createRadialGradient(a,o,1,a,o,a);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,255,255,0.92)"),s.addColorStop(.45,"rgba(255,255,255,0.28)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,128,128);let r=(l,c,h)=>{t.save(),t.translate(a,o),t.scale(l/a,c/o);let u=t.createRadialGradient(0,0,1,0,0,a);u.addColorStop(0,`rgba(255,255,255,${h})`),u.addColorStop(.5,`rgba(255,255,255,${h*.3})`),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.fill(),t.restore()};r(a*.98,o*.14,.9),r(a*.14,o*.98,.72);let n=new re.CanvasTexture(e);return n.colorSpace=re.SRGBColorSpace,n.needsUpdate=!0,n}function wr(){return new re.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new re.Color(4.8,3.9,3.6)},uGlowColor:{value:new re.Color(3.9,.15,.1)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uGlowColor;
      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y runs along the bolt length (0 = tail, 1 = nose tip), vUv.x across width
        float crossDist = abs(vUv.x - 0.5) * 2.0;
        float axial = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float core = exp(-crossDist * crossDist * 22.0) * axial;
        float sheath = exp(-crossDist * crossDist * 4.2) * axial;
        float pulse = 0.92 + 0.08 * sin(uTime * 68.0 + vUv.y * 18.0);
        vec3 col = (uGlowColor * sheath * 1.15 + uCoreColor * core * 1.35) * pulse;
        float alpha = clamp((sheath * 0.92 + core) * axial, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:re.DoubleSide,blending:re.AdditiveBlending,toneMapped:!1})}function xr(){return new re.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new re.Color(3.9,4.8,5.4)},uMidColor:{value:new re.Color(.2,2.6,4.8)},uEdgeColor:{value:new re.Color(.55,.25,3.8)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vNormalV = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying vec3 vLocalPos;
      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uMidColor;
      uniform vec3 uEdgeColor;
      void main() {
        #include <logdepthbuf_fragment>
        float ndotv = clamp(abs(dot(normalize(vNormalV), normalize(vViewPos))), 0.0, 1.0);
        float swirl = sin(vLocalPos.x * 1600.0 + uTime * 28.0)
                    * cos(vLocalPos.y * 1600.0 - uTime * 22.0)
                    + 0.5 * sin(vLocalPos.z * 900.0 + uTime * 36.0);
        float turb = 0.8 + 0.24 * swirl;
        float hot = pow(ndotv, 1.8);
        float rim = pow(1.0 - ndotv, 1.4);
        vec3 col = mix(uEdgeColor, uMidColor, ndotv) * (0.9 + 0.45 * rim) + uCoreColor * hot * 1.25;
        col *= turb;
        gl_FragColor = vec4(col, clamp(0.45 + 0.55 * ndotv, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:re.AdditiveBlending,toneMapped:!1})}function Sr(){return new re.ShaderMaterial({uniforms:{uTime:{value:0},uHeadColor:{value:new re.Color(1.4,3.4,5)},uTailColor:{value:new re.Color(.35,.22,2.8)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uHeadColor;
      uniform vec3 uTailColor;
      void main() {
        #include <logdepthbuf_fragment>
        float across = abs(vUv.x - 0.5) * 2.0;
        float fade = pow(clamp(vUv.y, 0.0, 1.0), 1.65) * smoothstep(1.0, 0.88, vUv.y);
        float crackle = 0.65 + 0.35 * sin(vUv.y * 28.0 - uTime * 54.0 + across * 8.0);
        float radial = exp(-across * across * 6.5);
        vec3 col = mix(uTailColor, uHeadColor, vUv.y) * radial * fade * crackle * 1.35;
        float alpha = clamp(radial * fade * crackle, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:re.DoubleSide,blending:re.AdditiveBlending,toneMapped:!1})}var ko=class{constructor(e){this.scene=e,this.group=new re.Group,this.group.frustumCulled=!1,e.add(this.group),this.flareTex=Mr(),this.laserMat=wr(),this.plasmaCoreMat=xr(),this.plasmaTailMat=Sr(),this.muzzleLight=new re.PointLight(16721952,0,.095,0),e.add(this.muzzleLight),this.muzzleLightEnergy=0,this.muzzleLightColor=new re.Color(16721952),this.laserCooldown=0,this.plasmaCooldown=0,this.laserPairToggle=0,this.selectedWeapon="laser",this.laserRecoil=[],this.plasmaRecoil=[];let t=new re.PlaneGeometry(.0072,.042);t.rotateX(-Math.PI/2),t.translate(0,0,-.021);let a=t.clone().rotateZ(Math.PI/2),o=new re.CylinderGeometry(95e-5,95e-5,.038,6,1);o.rotateX(Math.PI/2),o.translate(0,0,-.019);let s=new re.MeshBasicMaterial({color:new re.Color(4.4,3.4,3.2),transparent:!0,opacity:.95,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.lasers=[];for(let d=0;d<fr;d++){let p=new re.Group,g=new re.Mesh(t,this.laserMat),m=new re.Mesh(a,this.laserMat),y=new re.Mesh(o,s);g.frustumCulled=m.frustumCulled=y.frustumCulled=!1,g.renderOrder=m.renderOrder=y.renderOrder=820,p.add(g,m,y),p.visible=!1,this.group.add(p),this.lasers.push({active:!1,mesh:p,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:3.5})}let r=new re.SphereGeometry(.0034,14,10);r.scale(1,1,2.05);let n=new re.PlaneGeometry(.0086,.036);n.rotateX(-Math.PI/2),n.translate(0,0,.018);let l=n.clone().rotateZ(Math.PI/2),c=new re.SpriteMaterial({map:this.flareTex,color:new re.Color(.55,2.4,4),transparent:!0,opacity:.94,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.plasmas=[];for(let d=0;d<vr;d++){let p=new re.Group,g=new re.Mesh(r,this.plasmaCoreMat),m=new re.Mesh(n,this.plasmaTailMat),y=new re.Mesh(l,this.plasmaTailMat),S=new re.Sprite(c);S.scale.setScalar(.021),g.frustumCulled=m.frustumCulled=y.frustumCulled=S.frustumCulled=!1,g.renderOrder=m.renderOrder=y.renderOrder=S.renderOrder=822,p.add(g,m,y,S),p.visible=!1,this.group.add(p),this.plasmas.push({active:!1,mesh:p,halo:S,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:4.5})}this.muzzleFlashes=[];for(let d=0;d<gr;d++){let p=new re.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1}),g=new re.Sprite(p);g.visible=!1,g.renderOrder=825,g.frustumCulled=!1,this.group.add(g),this.muzzleFlashes.push({active:!1,sprite:g,localOffset:new re.Vector3,ageS:0,durationS:.1,maxScale:.012})}let h=new re.SphereGeometry(1,14,10),u=new re.RingGeometry(.68,1,24);this.impacts=[];for(let d=0;d<yr;d++){let p=new re.Group,g=new re.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1}),m=new re.Mesh(h,g),y=new re.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,side:re.DoubleSide,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1}),S=new re.Mesh(u,y),x=new re.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:re.AdditiveBlending,depthWrite:!1,toneMapped:!1}),M=new re.Sprite(x);m.renderOrder=S.renderOrder=M.renderOrder=826,m.frustumCulled=S.frustumCulled=M.frustumCulled=!1,p.add(m,S,M),p.visible=!1,this.group.add(p),this.impacts.push({active:!1,group:p,core:m,coreMat:g,ring:S,ringMat:y,glow:M,glowMat:x,posKm:[0,0,0],ageS:0,durationS:.6,maxRadiusKm:.018,justSpawned:!1})}this._disposables=[t,a,o,s,r,n,l,c,h,u]}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser"}clearAll(){for(let e of this.lasers)e.active=!1,e.mesh.visible=!1;for(let e of this.plasmas)e.active=!1,e.mesh.visible=!1;for(let e of this.muzzleFlashes)e.active=!1,e.sprite.visible=!1;for(let e of this.impacts)e.active=!1,e.group.visible=!1;this.muzzleLightEnergy=0,this.muzzleLight.intensity=0}_spawnMuzzleFlash(e,t,a){let o=this.muzzleFlashes.find(s=>!s.active)||this.muzzleFlashes[0];o.active=!0,o.ageS=0,o.durationS=t?.17:.085,o.maxScale=(t?8.2:4.8)*a,o.localOffset.copy(e).multiplyScalar(a),o.sprite.material.color.setRGB(t?.55:3.8,t?2.6:.55,t?4.4:.35),o.sprite.material.opacity=1,o.sprite.visible=!0}_spawnImpact(e,t,a){let o=this.impacts.find(r=>!r.active)||this.impacts[0];o.active=!0,o.justSpawned=!0,o.ageS=0,o.durationS=a?.92:.52,o.maxRadiusKm=a?.036:.017;let s=4e-4;t?(ma.set(t[0],t[1],t[2]).normalize(),o.posKm[0]=e[0]+ma.x*s,o.posKm[1]=e[1]+ma.y*s,o.posKm[2]=e[2]+ma.z*s,Yi.setFromUnitVectors(br,ma),o.ring.quaternion.copy(Yi),o.ring.rotateX(Math.PI/2)):(o.posKm[0]=e[0],o.posKm[1]=e[1],o.posKm[2]=e[2]),a?(o.coreMat.color.setRGB(.65,2.8,4.6),o.ringMat.color.setRGB(.35,2,4.4),o.glowMat.color.setRGB(.6,2.6,4.8)):(o.coreMat.color.setRGB(4.4,1.35,.45),o.ringMat.color.setRGB(3.8,.35,.18),o.glowMat.color.setRGB(4,.75,.3)),o.group.visible=!0}fireLaser({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.laserCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.laserMuzzles.length===0)return!1;this.laserCooldown=.13;let r=s.laserMuzzles,n=Math.max(1,Math.floor(r.length/2)),l=this.laserPairToggle%n;this.laserPairToggle=(this.laserPairToggle+1)%n;let c=r.length>=4?[l*2,l*2+1]:r.map((d,p)=>p);ba.set(0,0,-1).applyQuaternion(a).normalize();let h=[ba.x,ba.y,ba.z],u=!1;for(let d of c){let p=this.lasers.find(S=>!S.active);if(!p)break;let g=r[d];jt.copy(g).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let m=Ts([jt.x,jt.y,jt.z],h,Po);p.active=!0,p.ageS=0,p.maxAgeS=3.5,p.posKm[0]=e[0]+jt.x,p.posKm[1]=e[1]+jt.y,p.posKm[2]=e[2]+jt.z;let y=Ps(t,m,8);p.velKmS[0]=y[0],p.velKmS[1]=y[1],p.velKmS[2]=y[2],Ia.set(m[0],m[1],m[2]).normalize(),p.mesh.quaternion.setFromUnitVectors(ji,Ia),p.mesh.position.copy(jt),p.mesh.visible=!0,this._spawnMuzzleFlash(g,!1,o.shipScaleKm),this.laserRecoil[d]=.34,u=!0}return u&&(this.muzzleLightColor.setHex(16720924),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,2.8)),u}firePlasma({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.plasmaCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.plasmaMuzzles.length===0)return!1;this.plasmaCooldown=.44;let r=s.plasmaMuzzles;ba.set(0,0,-1).applyQuaternion(a).normalize();let n=[ba.x,ba.y,ba.z],l=!1;for(let c=0;c<r.length;c++){let h=this.plasmas.find(g=>!g.active);if(!h)break;let u=r[c];jt.copy(u).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let d=Ts([jt.x,jt.y,jt.z],n,Po);h.active=!0,h.ageS=0,h.maxAgeS=4.5,h.posKm[0]=e[0]+jt.x,h.posKm[1]=e[1]+jt.y,h.posKm[2]=e[2]+jt.z;let p=Ps(t,d,4.5);h.velKmS[0]=p[0],h.velKmS[1]=p[1],h.velKmS[2]=p[2],Ia.set(d[0],d[1],d[2]).normalize(),h.mesh.quaternion.setFromUnitVectors(ji,Ia),h.mesh.position.copy(jt),h.mesh.visible=!0,this._spawnMuzzleFlash(u,!0,o.shipScaleKm),this.plasmaRecoil[c]=.52,l=!0}return l&&(this.muzzleLightColor.setHex(2676479),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,4.4)),l}update({dt:e,simDt:t=e,elapsedS:a,shipPos:o,shipQuat:s,builtShip:r,frameShiftKm:n,coRotQuat:l=null,coRotCenterKm:c=null,dominantBody:h,dominantBodyPos:u,dominantBodyVisual:d=null,simTimeS:p,interiorActive:g,visible:m,onImpact:y}){this.laserCooldown=Math.max(0,this.laserCooldown-e),this.plasmaCooldown=Math.max(0,this.plasmaCooldown-e),this.laserMat.uniforms.uTime.value=a,this.plasmaCoreMat.uniforms.uTime.value=a,this.plasmaTailMat.uniforms.uTime.value=a,this.group.visible=m;let S=r?.weaponMounts;if(S){for(let v=0;v<S.laserBarrels.length;v++){let A=this.laserRecoil[v]||0,w=A>1e-4?A*Math.exp(-18*e):0;this.laserRecoil[v]=w,S.laserBarrels[v].mesh.position.z=S.laserBarrels[v].restZ+w}for(let v=0;v<S.plasmaBarrels.length;v++){let A=this.plasmaRecoil[v]||0,w=A>1e-4?A*Math.exp(-10*e):0;this.plasmaRecoil[v]=w,S.plasmaBarrels[v].mesh.position.z=S.plasmaBarrels[v].restZ+w}}if(this.muzzleLightEnergy=this.muzzleLightEnergy>.001?this.muzzleLightEnergy*Math.exp(-16*e):0,this.muzzleLightEnergy>.01&&m&&!g){ba.set(0,0,-1).applyQuaternion(s);let v=(r?.shipScaleKm??.00245)*6.8;this.muzzleLight.position.copy(ba).multiplyScalar(v),this.muzzleLight.color.copy(this.muzzleLightColor),this.muzzleLight.intensity=this.muzzleLightEnergy}else this.muzzleLight.intensity=0;for(let v of this.muzzleFlashes){if(!v.active)continue;if(v.ageS+=e,v.ageS>=v.durationS){v.active=!1,v.sprite.visible=!1;continue}let A=v.ageS/v.durationS,w=(1-A)*(1-A);ma.copy(v.localOffset).applyQuaternion(s),v.sprite.position.copy(ma),v.sprite.scale.setScalar(v.maxScale*(.55+.65*Math.sin(A*Math.PI))),v.sprite.material.opacity=w,v.sprite.visible=m&&!g}let x=h&&u&&h.landable,M=x?h.radius+(h.terrain?.maxElevation??0)+1.5:0,f=l&&c?[l.x,l.y,l.z,l.w]:null,C=v=>{let A=Qt(h,p,v);if(d){ma.set(A[0],A[1],A[2]);let w=d.surfaceRadiusAt(ma);if(w!==null)return w}return _a(h,A,7)},T=(v,A)=>{for(let w of v){if(!w.active)continue;if(w.ageS+=t,w.ageS>=w.maxAgeS){w.active=!1,w.mesh.visible=!1;continue}let k=[w.posKm[0]+n[0],w.posKm[1]+n[1],w.posKm[2]+n[2]];if(Ui(w.posKm,w.velKmS,n,t),f&&(Ao(k,null,c,f),Ao(w.posKm,w.velKmS,c,f),w.mesh.quaternion.premultiply(l).normalize()),w.mesh.position.set(w.posKm[0]-o[0],w.posKm[1]-o[1],w.posKm[2]-o[2]),A&&w.halo){let L=.9+.18*Math.sin(a*44+w.ageS*20);w.halo.scale.setScalar(.021*L)}if(x){let L=w.posKm[0]-k[0],R=w.posKm[1]-k[1],I=w.posKm[2]-k[2],G=k[0]-u[0],F=k[1]-u[1],E=k[2]-u[2],B=L*L+R*R+I*I,z=B>1e-12?Math.max(0,Math.min(1,-(G*L+F*R+E*I)/B)):0;if(Math.hypot(G+L*z,F+R*z,E+I*z)<M){let J=Math.max(4,Math.min(16,Math.ceil(Math.sqrt(B)/.02))),Z=qi(k,w.posKm,u,C,J);if(Z){let $=Qt(h,p,Z.dir),de=Z.dir;if(d)if(ma.set($[0],$[1],$[2]),d.surfaceRadiusAt(ma,Ia)!==null)de=Xt(h,p,[Ia.x,Ia.y,Ia.z]);else{let{normal:ge}=oa(h,$);de=Xt(h,p,ge)}else{let{normal:ge}=oa(h,$);de=Xt(h,p,ge)}w.active=!1,w.mesh.visible=!1,this._spawnImpact(Z.hitPos,de,A);let V=Math.hypot(Z.hitPos[0]-o[0],Z.hitPos[1]-o[1],Z.hitPos[2]-o[2]);y?.(A?"plasma":"laser",V)}}}}};T(this.lasers,!1),T(this.plasmas,!0);for(let v of this.impacts){if(!v.active)continue;if(v.justSpawned)v.justSpawned=!1;else{if(v.ageS+=e,v.ageS>=v.durationS){v.active=!1,v.group.visible=!1;continue}v.posKm[0]+=n[0],v.posKm[1]+=n[1],v.posKm[2]+=n[2],f&&(Ao(v.posKm,null,c,f),v.ring.quaternion.premultiply(l).normalize())}v.group.position.set(v.posKm[0]-o[0],v.posKm[1]-o[1],v.posKm[2]-o[2]);let A=v.ageS/v.durationS,w=1-Math.pow(1-A,3),k=Math.pow(1-A,1.8);v.core.scale.setScalar(v.maxRadiusKm*(.25+.85*w)),v.coreMat.opacity=k*.95,v.ring.scale.setScalar(v.maxRadiusKm*(.4+2.4*w)),v.ringMat.opacity=k*.85,v.glow.scale.setScalar(v.maxRadiusKm*(1.6+2.2*Math.sin(A*Math.PI))),v.glowMat.opacity=k}}getActiveCount(){let e=0,t=0;for(let a of this.lasers)a.active&&e++;for(let a of this.plasmas)a.active&&t++;return{lasers:e,plasmas:t,total:e+t}}dispose(){this.scene.remove(this.group),this.scene.remove(this.muzzleLight),this.flareTex.dispose(),this.laserMat.dispose(),this.plasmaCoreMat.dispose(),this.plasmaTailMat.dispose();for(let e of this._disposables)e.dispose();for(let e of this.muzzleFlashes)e.sprite.material.dispose();for(let e of this.impacts)e.coreMat.dispose(),e.ringMat.dispose(),e.glowMat.dispose()}};var $t=globalThis.THREE,As=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Cr=`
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
`,Tr=`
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
`,Pr=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,Ro=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:o=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new $t.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new $t.Mesh(new $t.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new $t.Scene,this.quadScene.add(this.quad);let s={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new $t.ShaderMaterial({...s,uniforms:{tSrc:{value:null},texel:{value:new $t.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:As,fragmentShader:Cr}),this.blurMat=new $t.ShaderMaterial({...s,uniforms:{tSrc:{value:null},dir:{value:new $t.Vector2}},vertexShader:As,fragmentShader:Tr}),this.compMat=new $t.ShaderMaterial({...s,blending:$t.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:o}},vertexShader:As,fragmentShader:Pr})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:$t.LinearFilter,magFilter:$t.LinearFilter},o=Math.max(1,this.width>>1),s=Math.max(1,this.height>>1),r=Math.max(1,this.width>>2),n=Math.max(1,this.height>>2);this.sceneTex=new $t.FramebufferTexture(this.width,this.height),this.halfA=new $t.WebGLRenderTarget(o,s,a),this.halfB=new $t.WebGLRenderTarget(o,s,a),this.quarterA=new $t.WebGLRenderTarget(r,n,a),this.quarterB=new $t.WebGLRenderTarget(r,n,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,o){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,o),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var Vt=globalThis.THREE,Ar=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,kr=`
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
`,Bo=class{constructor(e){this.renderer=e,this.camera=new Vt.OrthographicCamera(-1,1,1,-1,0,1),this.material=new Vt.ShaderMaterial({uniforms:{uSun:{value:new Vt.Vector2},uAspect:{value:1},uIntensity:{value:0},uTime:{value:0},uRot:{value:.2},uSize:{value:.1},uColor:{value:new Vt.Color(1,.95,.85)}},vertexShader:Ar,fragmentShader:kr,depthTest:!1,depthWrite:!1,transparent:!0,blending:Vt.AdditiveBlending,toneMapped:!1}),this.quad=new Vt.Mesh(new Vt.PlaneGeometry(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new Vt.Scene,this.scene.add(this.quad),this.intensity=0,this._size=new Vt.Vector2,this._initProbes()}_initProbes(){let e=this.renderer.getContext();this.gl=e&&typeof e.createQuery=="function"?e:null,this.depthClear=1,this.probeScene=new Vt.Scene,this.probeMat=new Vt.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!0}),this.probeGeo=new Vt.SphereGeometry(1,8,6),this.probes=[];for(let t=0;t<5;t++){let a=new Vt.Mesh(this.probeGeo,this.probeMat);a.frustumCulled=!1,a.visible=!1,this.probeScene.add(a),this.probes.push({mesh:a,query:this.gl?this.gl.createQuery():null,pending:!1,clear:1})}this._pDir=new Vt.Vector3,this._pRight=new Vt.Vector3,this._pUp=new Vt.Vector3,this._pTmp=new Vt.Vector3,this._pNdc=new Vt.Vector3}sampleOcclusion(e,t,a){let o=this.gl;if(!o)return;let s=e.position,r=this._pDir.copy(t).sub(s),n=r.length();if(n<1e-6)return;r.multiplyScalar(1/n),e.updateMatrixWorld();let l=this._pRight.setFromMatrixColumn(e.matrixWorld,0),c=this._pUp.setFromMatrixColumn(e.matrixWorld,1),h=a,u=Math.max(h*.12,n*.004),d=h*.7,p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],g=this.renderer,m=g.autoClear,y=g.getRenderTarget();g.autoClear=!1,g.setRenderTarget(null);for(let x=0;x<this.probes.length;x++){let M=this.probes[x];M.pending&&M.query&&o.getQueryParameter(M.query,o.QUERY_RESULT_AVAILABLE)&&(M.clear=o.getQueryParameter(M.query,o.QUERY_RESULT)?1:0,M.pending=!1);let[f,C]=p[x];if(M.mesh.position.copy(t).addScaledVector(r,-1.02*h).addScaledVector(l,f*d).addScaledVector(c,C*d),M.mesh.scale.setScalar(u),M.mesh.updateMatrixWorld(),this._pNdc.copy(M.mesh.position).project(e),!(this._pNdc.z<1&&Math.abs(this._pNdc.x)<.98&&Math.abs(this._pNdc.y)<.98)){M.clear=1;continue}if(!(M.pending||!M.query)){for(let v of this.probes)v.mesh.visible=!1;M.mesh.visible=!0,o.beginQuery(o.ANY_SAMPLES_PASSED,M.query),g.render(this.probeScene,e),o.endQuery(o.ANY_SAMPLES_PASSED),M.mesh.visible=!1,M.pending=!0}}g.setRenderTarget(y),g.autoClear=m;let S=0;for(let x of this.probes)S+=x.clear;this.depthClear=S/this.probes.length}update({ndcX:e,ndcY:t,intensity:a,size:o,color:s,time:r}){let n=this.material.uniforms;this.renderer.getDrawingBufferSize(this._size);let l=this._size.x/Math.max(1,this._size.y);n.uAspect.value=l,n.uSun.value.set(e*l,t),n.uRot.value=.2+e*.12,n.uSize.value=Math.min(.6,Math.max(0,o)),n.uColor.value.copy(s),n.uTime.value=r,this.intensity=a,n.uIntensity.value=a}render(){if(this.intensity<.003)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(t),e.autoClear=a}dispose(){if(this.gl)for(let e of this.probes)e.query&&this.gl.deleteQuery(e.query);this.probeMat.dispose(),this.probeGeo.dispose(),this.material.dispose(),this.quad.geometry.dispose()}};var ye=globalThis.THREE,Io=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new ye.Group,this.group.rotation.z=.16;let t=new ye.SphereGeometry(e.radius,64,48),a=new ye.MeshBasicMaterial({color:0,toneMapped:!1}),o=new ye.Mesh(t,a);o.renderOrder=2,this.group.add(o);let s=new ye.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=_i(e),this.diskMesh=new ye.Mesh(s,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let r=new ye.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new ye.Mesh(r,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let n=e.radius*8.4,l=new ye.PlaneGeometry(n,n);this.lensMat=Di(e),this.lensBillboard=new ye.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Ms("#66c8ff");let c=e.radius*10.5,h=new ye.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new ye.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new ye.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},Lo=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new ye.Group,this.coreMat=Mo(e);let t=new ye.Mesh(new ye.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=wo(e,9),this.coronaMesh=new ye.Mesh(new ye.PlaneGeometry(e.radius*18,e.radius*18),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new ye.Group;let a=new ye.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Ms("#4ae4ff");let o=e.radius*18,s=new ye.CylinderGeometry(e.radius*1.9,e.radius*.22,o,24,1,!0);s.translate(0,e.radius*.95+o*.5,0);let r=s.attributes.uv;for(let n=0;n<r.count;n++)r.setY(n,1-r.getY(n));this.northBeam=new ye.Mesh(s,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new ye.Mesh(s.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.lookAt(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},Go=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new ye.Vector3(0,1,0);antiSun=new ye.Vector3;constructor(e,t){this.group=new ye.Group,this.tailPivot=new ye.Group,this.group.add(this.tailPivot),this.comaMat=Vi(t.ionColorHex);let a=new ye.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new ye.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let o=t.tailLengthKm,s=new ye.CylinderGeometry(e*4.6,e*1.15,o,24,1,!0);s.translate(0,o*.5,0);let r=s.attributes.uv;for(let d=0;d<r.count;d++)r.setY(d,1-r.getY(d));this.ionMat=ws(t.ionColorHex,.92),this.ionMesh=new ye.Mesh(s,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let n=new ye.CylinderGeometry(e*1.9,e*.6,o*.68,18,1,!0);n.translate(0,o*.34,0);let l=n.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new ye.Mesh(n,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=o*.82,h=new ye.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=ws(t.dustColorHex,.76),this.dustMesh=new ye.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};function Rr(i){i.computeVertexNormals();let e=i.attributes.position,t=i.attributes.normal,a=s=>`${e.getX(s).toFixed(5)},${e.getY(s).toFixed(5)},${e.getZ(s).toFixed(5)}`,o=new Map;for(let s=0;s<e.count;s++){let r=a(s),n=o.get(r);n||(n=[0,0,0],o.set(r,n)),n[0]+=t.getX(s),n[1]+=t.getY(s),n[2]+=t.getZ(s)}for(let s=0;s<e.count;s++){let r=o.get(a(s)),n=Math.hypot(r[0],r[1],r[2])||1;t.setXYZ(s,r[0]/n,r[1]/n,r[2]/n)}t.needsUpdate=!0}var Eo=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new ye.Group;let o=Ze(e.seed),s=new ye.IcosahedronGeometry(1,2),r=s.attributes.position;for(let m=0;m<r.count;m++){let y=r.getX(m),S=r.getY(m),x=r.getZ(m),M=.72+.44*Math.abs(Math.sin(y*4.3+S*3.1)*Math.cos(x*5.2));r.setXYZ(m,y*M,S*M*.78,x*M)}let n=s.attributes.uv;for(let m=0;m<n.count;m++)n.setXY(m,n.getX(m)*2.5,n.getY(m)*2.5);Rr(s);let l=e.composition==="metallic",c=new ye.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new ye.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),h=t?Math.min(200,e.count):e.count;this.instanced=new ye.InstancedMesh(s,c,h),this.instanced.frustumCulled=!1;let u=new ye.Object3D,d=new ye.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let m=0;m<h;m++){let y=o()*Math.PI*2,S=e.innerRadiusKm+o()*p,x=(o()-.5)*e.thicknessKm;u.position.set(Math.cos(y)*S,x,Math.sin(y)*S),u.rotation.set(o()*Math.PI*2,o()*Math.PI*2,o()*Math.PI*2);let M=260+Math.pow(o(),2.6)*850;u.scale.set(M*(.75+o()*.55),M*(.55+o()*.45),M*(.75+o()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(m,u.matrix);let f=.55+o()*.45;e.composition==="icy"?d.setRGB(.68*f,.82*f,.96*f):e.composition==="metallic"?d.setRGB(.64*f,.62*f,.58*f):d.setRGB(.56*f,.48*f,.42*f),this.instanced.setColorAt(m,d)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let g=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,g)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Fo=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),o=new Float32Array(a.length*3),s=new Float32Array(a.length*3),r=new ye.Color,n=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],g=u.galacticPosLy[2]-e.galacticPosLy[2],m=Math.sqrt(d*d+p*p+g*g)||1;o[h*3]=d/m*n,o[h*3+1]=p/m*n,o[h*3+2]=g/m*n,r.set(u.isBlackHole?u.coronaColorHex:u.colorHex),s[h*3]=r.r,s[h*3+1]=r.g,s[h*3+2]=r.b}let l=new ye.BufferGeometry;if(l.setAttribute("position",new ye.BufferAttribute(o,3)),l.setAttribute("color",new ye.BufferAttribute(s,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new ye.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new ye.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:ye.AdditiveBlending});this.points=new ye.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var N=globalThis.THREE;function ue(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function Br(i){let e=Math.abs(i.x),t=Math.abs(i.y),a=Math.abs(i.z);if(e>=t&&e>=a){let s=i.x>=0?1:-1;return{face:s>0?0:1,normal:new N.Vector3(s,0,0),uAxis:new N.Vector3(0,0,-s),vAxis:new N.Vector3(0,1,0),u:-s*i.z/e,v:i.y/e}}if(t>=e&&t>=a){let s=i.y>=0?1:-1;return{face:s>0?2:3,normal:new N.Vector3(0,s,0),uAxis:new N.Vector3(1,0,0),vAxis:new N.Vector3(0,0,-s),u:i.x/t,v:-s*i.z/t}}let o=i.z>=0?1:-1;return{face:o>0?4:5,normal:new N.Vector3(0,0,o),uAxis:new N.Vector3(o,0,0),vAxis:new N.Vector3(0,1,0),u:o*i.x/a,v:i.y/a}}function*Xi(i,e){let t=i.category==="asteroid",a=!e&&i.category==="planet",o=a?i.landable?288:128:t&&!e?320:96,s=a?i.landable?192:88:t&&!e?160:64,r=new N.SphereGeometry(i.radius,o,s);yield;let n=r.attributes.position,l=new Float32Array(n.count),c=new Float32Array(n.count);for(let d=0;d<n.count;d++){let p=n.getX(d),g=n.getY(d),m=n.getZ(d),y=Math.sqrt(p*p+g*g+m*m)||1,S=p/y,x=g/y,M=m/y,f=Fa([S,x,M],i.terrain,5),C=i.radius+f.elevationKm;n.setXYZ(d,S*C,x*C,M*C),l[d]=f.rawNormalized,c[d]=f.features,(d&255)===255&&(yield)}r.setAttribute("aRawElev",new N.BufferAttribute(l,1)),r.setAttribute("aFeatures",new N.BufferAttribute(c,1)),yield,r.computeVertexNormals();let h=r.attributes.normal,u=o+1;for(let d=0;d<=s;d++){let p=d*u,g=p+o,m=h.getX(p)+h.getX(g),y=h.getY(p)+h.getY(g),S=h.getZ(p)+h.getZ(g),x=Math.sqrt(m*m+y*y+S*S)||1;h.setXYZ(p,m/x,y/x,S/x),h.setXYZ(g,m/x,y/x,S/x)}return h.needsUpdate=!0,r}function Qi(i,e=1/0){do{let t=i.next();if(t.done)return t.value}while(performance.now()<e);return null}var Zi=.042,Ji=.054,en=.0048;function ks(i,e){let t=i.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function La(i,e,t,a,o,s,r,n){let l=a.getX(o),c=a.getY(o),h=a.getZ(o),u=a.getX(s)-l,d=a.getY(s)-c,p=a.getZ(s)-h,g=a.getX(r)-l,m=a.getY(r)-c,y=a.getZ(r)-h,S=e*y-t*m,x=t*g-i*y,M=i*m-e*g,f=u*S+d*x+p*M;if(Math.abs(f)<1e-12)return!1;let C=1/f,T=-l,v=-c,A=-h,w=(T*S+v*x+A*M)*C,k=v*p-A*d,L=A*u-T*p,R=T*d-v*u,I=(i*k+e*L+t*R)*C,G=1-w-I,F=(g*k+m*L+y*R)*C;if(F<=0)return!1;let E=Math.min(G,w,I);return E>n.minB&&(n.minB=E,n.t=F,n.i0=o,n.i1=s,n.i2=r,n.w0=G,n.w1=w,n.w2=I),E>=-1e-4}function rn(i,e,t){let a=i.attributes.aRawElev,o=i.attributes.normal,s=i.attributes.aFeatures,{i0:r,i1:n,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=i.attributes.aParent;p&&(t.parentOffset=p.getW(r)*c+p.getW(n)*h+p.getW(l)*u),t.rawElev=a.getX(r)*c+a.getX(n)*h+a.getX(l)*u,t.features=s.getX(r)*c+s.getX(n)*h+s.getX(l)*u;let g=o.getX(r)*c+o.getX(n)*h+o.getX(l)*u,m=o.getY(r)*c+o.getY(n)*h+o.getY(l)*u,y=o.getZ(r)*c+o.getZ(n)*h+o.getZ(l)*u,S=Math.sqrt(g*g+m*m+y*y)||1;t.nx=g/S,t.ny=m/S,t.nz=y/S}function Ir(i,e,t,a,o){let{widthSegments:s,heightSegments:r}=i.parameters,n=i.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*s)%s+s)%s,u=Math.max(0,Math.min(r-1,Math.floor(l/Math.PI*r))),d=s+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},g=!1;if(u<=1||u>=r-2){let m=Math.max(0,u-1),y=Math.min(r-1,u+1);for(let S=m;S<=y&&!g;S++)for(let x=0;x<s;x++){let M=S*d+x,f=M+1,C=M+d,T=C+1;if(La(e,t,a,n,f,M,T,p)||La(e,t,a,n,M,C,T,p)){g=!0;break}}}else{let m=[0,-1,1];for(let y=0;y<3&&!g;y++){let S=u+m[y];if(!(S<0||S>=r))for(let x=0;x<3;x++){let M=(h+m[x]+s)%s,f=S*d+M,C=f+1,T=f+d,v=T+1;if(La(e,t,a,n,C,f,v,p)||La(e,t,a,n,f,T,v,p)){g=!0;break}}}}return isFinite(p.minB)?(rn(i,p,o),!0):!1}function tn(i,e,t,a,o,s){let r=t*e.normal.x+a*e.normal.y+o*e.normal.z;if(r<=.05)return!1;let n=(t*e.uAxis.x+a*e.uAxis.y+o*e.uAxis.z)/r,l=(t*e.vAxis.x+a*e.vAxis.y+o*e.vAxis.z)/r,c=((n-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),g=i.attributes.position,m=u+1,y={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},S=!1,x=[0,-1,1];for(let M=0;M<3&&!S;M++){let f=p+x[M];if(!(f<0||f>=u))for(let C=0;C<3;C++){let T=d+x[C];if(T<0||T>=u)continue;let v=f*m+T,A=v+1,w=v+m,k=w+1;if((T+f&1)===0?La(t,a,o,g,v,A,w,y)||La(t,a,o,g,A,k,w,y):La(t,a,o,g,v,A,k,y)||La(t,a,o,g,v,k,w,y)){S=!0;break}}}return isFinite(y.minB)?(rn(i,y,s),!0):!1}function ro(i){let e=i.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),o=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3),n=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let g=0;g<h.count;g++){let m=(n+g)*3,y=(n+g)*2;a[m]=h.getX(g),a[m+1]=h.getY(g),a[m+2]=h.getZ(g),o[m]=u.getX(g),o[m+1]=u.getY(g),o[m+2]=u.getZ(g),d?(s[y]=d.getX(g),s[y+1]=d.getY(g)):(s[y]=.5,s[y+1]=.5),p?(r[m]=p.getX(g),r[m+1]=p.getY(g),r[m+2]=p.getZ(g)):(r[m]=1,r[m+1]=1,r[m+2]=1)}n+=h.count,c.dispose()}let l=new N.BufferGeometry;return l.setAttribute("position",new N.BufferAttribute(a,3)),l.setAttribute("normal",new N.BufferAttribute(o,3)),l.setAttribute("uv",new N.BufferAttribute(s,2)),l.setAttribute("color",new N.BufferAttribute(r,3)),l}function an(i,e,t,a,o){let s=new N.PlaneGeometry(i,e,1,2);s.translate(0,e*.5,0);let r=s.attributes.position,n=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){let h=r.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(r.getX(l))*.14;r.setZ(l,u+d);let p=a+(o-a)*h;n[l*3]=p,n[l*3+1]=p,n[l*3+2]=p}return s.setAttribute("color",new N.BufferAttribute(n,3)),s}function on(i,e,t=.38){let a=i.attributes.position,o=i.attributes.normal,s=new N.Vector3;for(let r=0;r<a.count;r++)s.set(a.getX(r),a.getY(r)-e,a.getZ(r)),s.lengthSq()<1e-6?s.set(0,1,0):s.normalize(),s.y+=t,s.normalize(),o.setXYZ(r,s.x,s.y,s.z);o.needsUpdate=!0}function Lr(i){if(i==="cryogenic"||i==="volcanic"||i==="arid_canyon"){let o=new N.ConeGeometry(.3,1.05,6);o.translate(0,.52,0);let s=new N.ConeGeometry(.2,.68,5);s.rotateZ(.26),s.translate(.16,.32,.08);let r=new N.ConeGeometry(.16,.5,5);return r.rotateZ(-.22),r.rotateX(.18),r.translate(-.14,.24,-.06),ro([o,s,r])}let e=[];if(i==="emerald_jungle"){let o=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],s=0;for(let n of o){for(let l=0;l<n.count;l++){let c=s+l/n.count*Math.PI*2,h=an(n.w,n.len,n.droop,n.aoB,n.aoT);h.rotateX(n.tilt),h.rotateY(c),h.translate(0,n.y,0),e.push(h)}s+=.52}let r=ro(e);return on(r,.66,.45),r}let t=Ze(378);for(let o=0;o<36;o++){let s=o/36,r=(1-s*.82)*(.52+t()*.18),n=an(r*.88,r,.018,.68+s*.28,1.1);n.rotateY((t()-.5)*1.2),n.rotateX(1.8-s*.78+t()*.2),n.rotateY(o*2.39996),n.translate(0,.29+s*.63,0),e.push(n)}let a=ro(e);return on(a,.24,.85),a}var Gr=4;function Er(i,e){let t=Ze(i+4e3+e*97),a=[],o=1+Math.floor(t()*3),s=0;for(let c=0;c<o;c++){let h=.5+t()*.95,u=.11+t()*.2,d=4+Math.floor(t()*4),p=new N.ConeGeometry(u,h,d,1+Math.floor(t()*2));p.translate(0,h*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),s=Math.max(s,h),a.push(p)}let r=ro(a),n=r.attributes.position,l=r.attributes.color;for(let c=0;c<n.count;c++){let h=Math.max(.45,Math.min(1,.55+.45*n.getY(c)/Math.max(.001,s)));l.setXYZ(c,h,h,h)}return l.needsUpdate=!0,r}function sn(i){return i==="emerald_jungle"?.75:i==="terrestrial"?.46:i==="ocean_archipelago"?.36:.14}function zo(i,e,t,a,o){i.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+o*.26))}function Fr(){let i=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new N.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let o=a.attributes.position,s=a.attributes.normal,r=new Float32Array(o.count*3);for(let n=0;n<o.count;n++){let l=o.getY(n),c=Math.max(0,Math.min(1,l));o.setZ(n,c*c*.16),s.setXYZ(n,0,1,0);let h=.46+.58*c;r[n*3]=h,r[n*3+1]=h,r[n*3+2]=h*.94}a.setAttribute("color",new N.BufferAttribute(r,3)),a.rotateY(t),i.push(a)}return ro(i)}function Rs(i){let e=new N.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(i*2);return e.setAttribute("aBillboardScale",new N.InstancedBufferAttribute(t,2)),e}function Bs(i,e,t,a,o,s){let r={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:o},uFadeOutEndKm:{value:s}};return i.onBeforeCompile=n=>{Object.assign(n.uniforms,r),n.vertexShader=`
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
        `)},r}function _o(i,e,t,a){let o={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return i.onBeforeCompile=s=>{Object.assign(s.uniforms,o),s.vertexShader=`
      uniform vec3 uPropOrigin;
      uniform float uPropFade;
      uniform vec3 uShipLocalDir;
      uniform float uPlanetRadius;
      uniform float uFadeInnerKm;
      uniform float uFadeOuterKm;
      varying float vPropFade;
      `+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float propScaleFade = uPropFade;
        #ifdef USE_INSTANCING
          vec3 instOrigin = uPropOrigin + instanceMatrix[3].xyz;
          float dSurfaceKm = length(normalize(instOrigin) - uShipLocalDir) * uPlanetRadius;
          propScaleFade *= (1.0 - smoothstep(uFadeInnerKm, uFadeOuterKm, dSurfaceKm));
        #endif
        vPropFade = clamp(propScaleFade, 0.0, 1.0);
        if (vPropFade <= 0.005) transformed = vec3(0.0);
        `),s.fragmentShader=`
      varying float vPropFade;
      `+s.fragmentShader.replace("#include <alphatest_fragment>",`
        #include <alphatest_fragment>
        if (vPropFade < 0.995) {
          float lodDither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (vPropFade < lodDither) discard;
        }
        `)},o}function nn(i,e,t,a,o,s){let r={...a,uTime:{value:0},uSunDir:{value:new N.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:o},uFadeOuterKm:{value:s}},n={value:e},l={value:new N.Color(t)};return i.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.uniforms.uSwayAmp=n,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},r}function zr(i){let e=new N.IcosahedronGeometry(1,1),t=e.attributes.position,a=Ze(i+88),o=[];for(let r=0;r<7;r++){let n=a()*Math.PI*2,l=(a()-.5)*Math.PI;o.push({nx:Math.cos(n)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(n)*Math.cos(l),cut:.62+a()*.24})}let s=new Float32Array(t.count*3);for(let r=0;r<t.count;r++){let n=t.getX(r),l=t.getY(r),c=t.getZ(r);for(let d of o){let p=n*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let g=(p-d.cut)*.62;n-=d.nx*g,l-=d.ny*g,c-=d.nz*g}}let h=1+.08*Math.sin(l*9+n*3);l*=.68,t.setXYZ(r,n*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));s[r*3]=u,s[r*3+1]=u,s[r*3+2]=u}return e.setAttribute("color",new N.BufferAttribute(s,3)),e.computeVertexNormals(),e}var _r=4;function Dr(i,e){let t=new N.IcosahedronGeometry(1,2),a=t.attributes.position,o=Ze(i+700+e*53),s=o()*Math.PI*2,r=o()*Math.PI*2,n=o()*Math.PI*2,l=1.4+o()*1.2,c=1.8+o()*1.4,h=2.6+o()*1.6,u=.5+o()*.25,d=.85+o()*.3,p=new Float32Array(a.count*3);for(let g=0;g<a.count;g++){let m=a.getX(g),y=a.getY(g),S=a.getZ(g),x=Math.sqrt(m*m+y*y+S*S)||1,M=m/x,f=y/x,C=S/x,T=.55*Math.sin(l*M+s)*Math.cos(c*C+r)+.35*Math.sin(h*f+n+M*2.1),v=1+.14*Math.max(-1,Math.min(1,T));a.setXYZ(g,M*v*d,f*v*u,C*v);let A=Math.max(.5,Math.min(1,.7+f*.3));p[g*3]=A,p[g*3+1]=A,p[g*3+2]=A}return t.setAttribute("color",new N.BufferAttribute(p,3)),t.computeVertexNormals(),t}var Do=class{planet;group;surfaceGroup;propGroup=new N.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;ringBackMesh=null;ringBackMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new N.Vector3,uAxis:new N.Vector3,vAxis:new N.Vector3};lastMesoSpec={normal:new N.Vector3(0,1,0),uAxis:new N.Vector3(1,0,0),vAxis:new N.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new N.Vector3(0,1,0),uAxis:new N.Vector3(1,0,0),vAxis:new N.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new N.Vector3;_camLocalTmp=new N.Vector3;_bodyQuat=new N.Quaternion;_invBodyQuat=new N.Quaternion;_bodyMat4=new N.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new N.Group,this.surfaceGroup=new N.Group,this.group.add(this.surfaceGroup),this.surfaceMat=Ti(e,t);let o=Qi(Xi(e,this.lowRes));this.globalMesh=new N.Mesh(o,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let s=m=>{let y=this.surfaceMat.clone();return y.defines.TERRAIN_PATCH=1,y.polygonOffset=!0,y.polygonOffsetFactor=y.polygonOffsetUnits=m,y.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new N.Vector3(0,1,0)},uDiscardUAxis:{value:new N.Vector3(1,0,0)},uDiscardVAxis:{value:new N.Vector3(0,0,1)},uDiscardCenterUV:{value:new N.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},y};this.mesoMat=s(-1),this.microMat=s(-3),this.nearMaterial=()=>{let m=s(-5);return m.defines.NEAR_TERRAIN=1,m.lights=!0,Object.assign(m.uniforms,N.UniformsUtils.clone(N.UniformsLib.lights)),m},this.mesoPatch=new N.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new N.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let r={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:_r},(m,y)=>Dr(e.terrain.seed,y)):[zr(e.terrain.seed)],c=new N.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new N.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=_o(c,r,.18,.25);let h=new N.Color(1,1,1);this.rockMeshes=l.map(m=>{let y=new N.InstancedMesh(m,c,this.rockCount);return y.setColorAt(0,h),y.visible=!1,y.frustumCulled=!1,y.castShadow=!1,y.receiveShadow=!0,this.propGroup.add(y),y}),this.rockInstanced=this.rockMeshes[0];let u=Rs(this.rockFarCount),d=new N.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:N.DoubleSide});this.rockFarFadeUniforms=Bs(d,r,.18,.25,.57,.74),this.rockFarInstanced=new N.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",g=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||g)){if(p){let M=new N.CylinderGeometry(.009,.036,.91,6);M.translate(0,.435,0);let f=new N.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new N.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(_o(f,r,.3,.42)),this.treeTrunkInstanced=new N.InstancedMesh(M,f,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let C=new N.CircleGeometry(.42,10);C.rotateX(-Math.PI*.5);let T=new N.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=_o(T,r,.3,.42),this.treeShadowInstanced=new N.InstancedMesh(C,T,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let m=p?[Lr(e.biome)]:Array.from({length:Gr},(M,f)=>Er(e.terrain.seed,f)),y=p?new N.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:N.DoubleSide}):new N.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let M=nn(y,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",r,.3,.42);this.foliageUniforms.push(M),this.treeFadeUniforms.push(M)}else this.treeFadeUniforms.push(_o(y,r,.3,.42));this.canopyMeshes=m.map(M=>{let f=new N.InstancedMesh(M,y,this.treeCount);return f.setColorAt(0,h),f.visible=!1,f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,this.propGroup.add(f),f}),this.treeCanopyInstanced=this.canopyMeshes[0];let S=Rs(this.treeFarCount),x=new N.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:N.DoubleSide});if(this.treeFarFadeUniforms=Bs(x,r,.3,.42,.92,1.25),this.treeFarInstanced=new N.InstancedMesh(S,x,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let M=Fr(),f=new N.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:N.DoubleSide}),C=nn(f,.085,"#b8df68",r,.032,.05);this.foliageUniforms.push(C),this.grassFadeUniforms=C,this.grassInstanced=new N.InstancedMesh(M,f,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let T=Rs(this.grassFarCount),v=new N.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:N.DoubleSide});this.grassFarFadeUniforms=Bs(v,r,.032,.05,.078,.098),this.grassFarInstanced=new N.InstancedMesh(T,v,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=io(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let m=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=m;let y=new N.SphereGeometry(m,112,72);this.cloudMat=Ai(e,t),this.cloudMesh=new N.Mesh(y,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let m=e.radius+e.atmosphere.height,y=new N.SphereGeometry(m,112,72);this.atmosphereMat=Pi(e),this.atmosphereMesh=new N.Mesh(y,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let m=e.radius*e.rings.innerRadius,y=e.radius*e.rings.outerRadius,S=new N.RingGeometry(m,y,144,4);this.ringMat=bs(e),this.ringMesh=new N.Mesh(S,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh),this.ringMat.uniforms.uPass.value=1,this.ringBackMat=bs(e),this.ringBackMat.uniforms.uPass.value=0,this.ringBackMesh=new N.Mesh(S,this.ringBackMat),this.ringBackMesh.rotation.copy(this.ringMesh.rotation),this.ringBackMesh.renderOrder=1,this.ringBackMesh.frustumCulled=!1,this.group.add(this.ringBackMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Go(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=Xi(this.planet,!1);let e=Qi(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new N.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new N.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,o=new Float32Array(a*3),s=new Float32Array(a),r=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?r.push(h,u,d,u,p,d):r.push(h,u,p,h,p,d)}let n=new N.BufferGeometry;return n.setAttribute("position",new N.BufferAttribute(o,3)),n.setAttribute("normal",new N.BufferAttribute(new Float32Array(a*3),3)),n.setAttribute("aRawElev",new N.BufferAttribute(s,1)),n.setAttribute("aFeatures",new N.BufferAttribute(new Float32Array(a),1)),n.setAttribute("aParent",new N.BufferAttribute(new Float32Array(a*4),4)),n.setAttribute("aParentElev",new N.BufferAttribute(new Float32Array(a*2),2)),n.setIndex(r),n}rebuildWorldLockedPatch(e,t,a,o,s,r,n,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,g=this.planet.radius,m=new N.Vector3,S=new N.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,x=c.normal.equals(a.normal)?c.samples:null,M=Math.round((o-c.centerU)*t/r),f=Math.round((s-c.centerV)*t*S/r),C=new Array(d.count);c.samples=C,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=o,c.centerV=s,c.spanUv=r,c.gridSize=t,c.flipV=S;let T=d.count;this._morphConformT.length<T&&(this._morphConformT=new Float32Array(T));let v=this._morphConformT,A=this._parentSampleTmp,{aParent:w,aParentElev:k,aFeatures:L,aRegional:R}=u.attributes,I=0;for(let F=0;F<=t;F++){let E=F/t-.5,B=E*S,z=s+B*r;for(let K=0;K<=t;K++){let J=K/t-.5,Z=o+J*r;m.copy(a.normal).addScaledVector(a.uAxis,Z).addScaledVector(a.vAxis,z).normalize();let $=K+M,de=F+f,V=x&&$>=0&&$<=t&&de>=0&&de<=t?x[de*(t+1)+$]:Fa([m.x,m.y,m.z],this.planet.terrain,l?7:5);C[I]=V,R&&R.setXY(I,V.regionalHeight,V.relief);let ge=g+V.elevationKm,me=V.rawNormalized;if(!(l?tn(n.geometry,l,m.x,m.y,m.z,A):Ir(n.geometry,m.x,m.y,m.z,A)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let Re=1-bi(J,E);v[I]=Re,ge+=(A.r-ge)*Re,me+=(A.rawElev-me)*Re,w.setXYZW(I,A.nx,A.ny,A.nz,A.r-ge),k.setXY(I,A.rawElev,A.features),L.setX(I,V.features+(A.features-V.features)*Re),d.setXYZ(I,m.x*ge,m.y*ge,m.z*ge),p.setX(I,me),I++}}d.needsUpdate=!0,p.needsUpdate=!0,w.needsUpdate=k.needsUpdate=L.needsUpdate=!0,R&&(R.needsUpdate=!0),u.computeVertexNormals();let G=u.attributes.normal;for(let F=0;F<I;F++){let E=v[F];if(E>0){let B=G.getX(F)*(1-E)+w.getX(F)*E,z=G.getY(F)*(1-E)+w.getY(F)*E,K=G.getZ(F)*(1-E)+w.getZ(F)*E,J=Math.sqrt(B*B+z*z+K*K)||1;G.setXYZ(F,B/J,z/J,K/J)}}if(G.needsUpdate=!0,h>0){let F=0;for(let E=0;E<=t;E++){let B=E===0||E===t;for(let z=0;z<=t;z++){if(B||z===0||z===t){let K=d.getX(F),J=d.getY(F),Z=d.getZ(F),$=Math.sqrt(K*K+J*J+Z*Z)||1,de=($-h)/$;d.setXYZ(F,K*de,J*de,Z*de)}F++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let o=e.dot(a.normal);if(o<=.05)return null;let s=e.dot(a.uAxis)/o,r=e.dot(a.vAxis)/o;if(Math.max(Math.abs(s-a.centerU),Math.abs(r-a.centerV))>=.49*a.spanUv)return null;let n=this.propSurface(e,s,r);return t&&t.set(n.nx,n.ny,n.nz),n.r}propSurface(e,t,a){let o=this.lastNearSpec,s=this.nearPatch?.visible&&Math.max(Math.abs(t-o.centerU),Math.abs(a-o.centerV))<.48*o.spanUv,r=this._parentSampleTmp;if(!tn(s?this.nearPatch.geometry:this.microPatch.geometry,s?o:this.lastMicroSpec,e.x,e.y,e.z,r))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=s?this.nearPatch:this.microPatch;return r.r+=r.parentOffset*(1-l.material.uniforms.uPatchWeight.value),r}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let C of this.rockMeshes)C.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let C of this.canopyMeshes)C.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,r=this.planet.biome,n=new N.Object3D,l=new N.Object3D,c=new N.Vector3,h=new N.Vector3(0,1,0),u=new N.Color,d=Zi,p=d/o,g=Math.round(t*o/d),m=Math.round(a*o/d),y=this.rockMeshes.length,S=y>1,x=S?.42:.7,M=this.rockMeshes.map(()=>0),f=0;for(let C=-10;C<=10&&f<this.rockCount;C++)for(let T=-10;T<=10&&f<this.rockCount;T++){if(T*T+C*C>100)continue;let v=g+T,A=m+C;if(ue(v,A,e.face,s+101)>x)continue;let k=(ue(v,A,e.face,s+103)-.5)*.85,L=(ue(v,A,e.face,s+107)-.5)*.85,R=(v+k)*p,I=(A+L)*p;c.copy(e.normal).addScaledVector(e.uAxis,R).addScaledVector(e.vAxis,I).normalize();let G=this.propSurface(c,R,I);if(this.planet.terrain.hasOcean&&G.rawElev<this.planet.terrain.oceanLevel)continue;let F=ue(v,A,e.face,s+109),E=32e-5+Math.pow(F,3)*.0035,B=G.r-E*.14;n.position.copy(c).multiplyScalar(B).sub(this.propGroup.position),n.quaternion.setFromUnitVectors(h,c),n.rotateY(ue(v,A,e.face,s+113)*Math.PI*2);let z=E*(.9+ue(v,A,e.face,s+127)*.7),K=E*(.48+ue(v,A,e.face,s+131)*.52),J=E*(.9+ue(v,A,e.face,s+137)*.7);n.scale.set(z,K,J),n.updateMatrix();let Z=S?Math.min(y-1,Math.floor(ue(v,A,e.face,s+149)*y)):0,$=this.rockMeshes[Z],de=M[Z]++;$.setMatrixAt(de,n.matrix);let V=.58+ue(v,A,e.face,s+139)*.34;S?zo(u,this.planet.terrain.midColor,ue(v,A,e.face,s+139),ue(v,A,e.face,s+143),ue(v,A,e.face,s+145)):u.setRGB(.72*V,.69*V,.63*V),$.setColorAt(de,u),f++}if(this.rockMeshes.forEach((C,T)=>{C.count=M[T],C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),C.visible=M[T]>0}),this.canopyMeshes.length){let C=Ji,T=C/o,v=Math.round(t*o/C),A=Math.round(a*o/C),w=this.canopyMeshes.map(()=>0),k=this.canopyMeshes.length,L=0;for(let R=-12;R<=12&&L<this.treeCount;R++)for(let I=-12;I<=12&&L<this.treeCount;I++){if(I*I+R*R>144)continue;let G=v+I,F=A+R,E=ue(G,F,e.face,s+211),B=Math.sin(G*.34+s)*Math.cos(F*.32-s*.5)+.45*Math.sin((G+F)*.22),z=sn(r);if(E>z+B*.68)continue;let K=(ue(G,F,e.face,s+223)-.5)*.9,J=(ue(G,F,e.face,s+227)-.5)*.9,Z=(G+K)*T,$=(F+J)*T;c.copy(e.normal).addScaledVector(e.uAxis,Z).addScaledVector(e.vAxis,$).normalize();let de=this.propSurface(c,Z,$);if(this.planet.terrain.hasOcean&&de.rawElev<this.planet.terrain.oceanLevel+.004||r==="terrestrial"&&(de.rawElev>.62||Math.abs(c.y)>.8))continue;let ge=(.007+ue(G,F,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),me=ge*(this.canopyMeshes.length>1?.9+ue(G,F,e.face,s+233)*.5:.32+ue(G,F,e.face,s+233)*.21),he=de.r-45e-5;n.position.copy(c).multiplyScalar(he).sub(this.propGroup.position),n.quaternion.setFromUnitVectors(h,c),n.rotateY(ue(G,F,e.face,s+239)*Math.PI*2),n.rotateX((ue(G,F,e.face,s+251)-.5)*.07),n.rotateZ((ue(G,F,e.face,s+257)-.5)*.07),n.scale.set(me,ge,me),n.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(L,n.matrix);let Re=k>1?Math.min(k-1,Math.floor(ue(G,F,e.face,s+263)*k)):0,nt=this.canopyMeshes[Re],ut=w[Re]++;nt.setMatrixAt(ut,n.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(de.r+25e-5).sub(this.propGroup.position),c.set(de.nx,de.ny,de.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(me*1.1,me*1.1,me*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(L,l.matrix));let xe=ue(G,F,e.face,s+241);r==="terrestrial"?u.setRGB(.52+xe*.22,.6+xe*.18,.44+xe*.16):r==="ocean_archipelago"?u.setRGB(.62+xe*.2,.72+xe*.16,.5+xe*.16):r==="emerald_jungle"?u.setRGB(.46+xe*.22,.74+xe*.16,.62+xe*.18):zo(u,this.planet.terrain.midColor,xe,ue(G,F,e.face,s+243),ue(G,F,e.face,s+245)),nt.setColorAt(ut,u),L++}this.canopyMeshes.forEach((R,I)=>{R.count=w[I],R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),R.visible=w[I]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=L),this.treeShadowInstanced&&(this.treeShadowInstanced.count=L),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=L>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=L>0)}if(this.grassInstanced){let C=en,T=C/o,v=Math.round(t*o/C),A=Math.round(a*o/C),w=0;for(let k=-19;k<=19&&w<this.grassCount;k++)for(let L=-19;L<=19&&w<this.grassCount;L++){if(L*L+k*k>361)continue;let R=v+L,I=A+k;if(ue(R,I,e.face,s+307)>.84)continue;let F=(ue(R,I,e.face,s+311)-.5)*.92,E=(ue(R,I,e.face,s+313)-.5)*.92,B=(R+F)*T,z=(I+E)*T;c.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,z).normalize();let K=this.propSurface(c,B,z);if(K.rawElev<this.planet.terrain.oceanLevel+.01||K.rawElev>.58)continue;let J=ue(R,I,e.face,s+317),Z=65e-5+J*.00145,$=3e-4+J*55e-5,de=K.r-8e-5;n.position.copy(c).multiplyScalar(de).sub(this.propGroup.position),c.set(K.nx,K.ny,K.nz),n.quaternion.setFromUnitVectors(h,c),n.rotateY(ue(R,I,e.face,s+331)*Math.PI*2),n.scale.set(Z,$,Z),n.updateMatrix(),this.grassInstanced.setMatrixAt(w,n.matrix);let V=ue(R,I,e.face,s+337);r==="emerald_jungle"?u.setRGB(.54+V*.24,.84+V*.18,.62+V*.2):u.setRGB(.64+V*.26,.74+V*.2,.46+V*.16),this.grassInstanced.setColorAt(w,u),w++}this.grassInstanced.count=w,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=w>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,r=this.planet.biome,n=new N.Object3D;n.quaternion.identity(),n.scale.set(1,1,1);let l=new N.Vector3,c=new N.Color,h=Zi,u=h/o,d=Math.round(t*o/h),p=Math.round(a*o/h),g=this.rockFarInstanced.geometry.attributes.aBillboardScale,m=this.rockMeshes.length>1,y=m?.42:.7,S=0;for(let x=-24;x<=24&&S<this.rockFarCount;x++)for(let M=-24;M<=24&&S<this.rockFarCount;M++){if(M*M+x*x>576)continue;let f=d+M,C=p+x;if(ue(f,C,e.face,s+101)>y)continue;let v=(ue(f,C,e.face,s+103)-.5)*.85,A=(ue(f,C,e.face,s+107)-.5)*.85,w=(f+v)*u,k=(C+A)*u;l.copy(e.normal).addScaledVector(e.uAxis,w).addScaledVector(e.vAxis,k).normalize();let L=this.propSurface(l,w,k);if(this.planet.terrain.hasOcean&&L.rawElev<this.planet.terrain.oceanLevel)continue;let R=ue(f,C,e.face,s+109),I=32e-5+Math.pow(R,3)*.0035,G=L.r-I*.14;n.position.copy(l).multiplyScalar(G).sub(this.propGroup.position),n.updateMatrix(),this.rockFarInstanced.setMatrixAt(S,n.matrix);let F=I*(1.25+ue(f,C,e.face,s+127)*.75),E=I*(.5+ue(f,C,e.face,s+131)*.48);if(g.setXY(S,F,E),m)zo(c,this.planet.terrain.midColor,ue(f,C,e.face,s+139),ue(f,C,e.face,s+143),ue(f,C,e.face,s+145));else{let B=.52+ue(f,C,e.face,s+139)*.3;c.setRGB(.72*B,.69*B,.63*B)}this.rockFarInstanced.setColorAt(S,c),S++}if(this.rockFarInstanced.count=S,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=S>0,this.treeFarInstanced){let x=Ji,M=x/o,f=Math.round(t*o/x),C=Math.round(a*o/x),T=this.treeFarInstanced.geometry.attributes.aBillboardScale,v=0;for(let A=-32;A<=32&&v<this.treeFarCount;A++)for(let w=-32;w<=32&&v<this.treeFarCount;w++){if(w*w+A*A>1024)continue;let k=f+w,L=C+A,R=ue(k,L,e.face,s+211),I=Math.sin(k*.34+s)*Math.cos(L*.32-s*.5)+.45*Math.sin((k+L)*.22),G=sn(r);if(R>G+I*.68)continue;let F=(ue(k,L,e.face,s+223)-.5)*.9,E=(ue(k,L,e.face,s+227)-.5)*.9,B=(k+F)*M,z=(L+E)*M;l.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,z).normalize();let K=this.propSurface(l,B,z);if(this.planet.terrain.hasOcean&&K.rawElev<this.planet.terrain.oceanLevel+.004||r==="terrestrial"&&(K.rawElev>.62||Math.abs(l.y)>.8))continue;let Z=(.007+ue(k,L,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),$=Z*(this.canopyMeshes.length>1?.9+ue(k,L,e.face,s+233)*.5:.32+ue(k,L,e.face,s+233)*.21),de=K.r-45e-5;n.position.copy(l).multiplyScalar(de).sub(this.propGroup.position),n.updateMatrix(),this.treeFarInstanced.setMatrixAt(v,n.matrix),T.setXY(v,$*(this.treeTrunkInstanced?1.35:1),Z);let V=ue(k,L,e.face,s+241);r==="terrestrial"?c.setRGB(.44+V*.18,.52+V*.15,.38+V*.12):r==="ocean_archipelago"?c.setRGB(.54+V*.18,.64+V*.16,.44+V*.14):r==="emerald_jungle"?c.setRGB(.46+V*.2,.7+V*.16,.56+V*.16):zo(c,this.planet.terrain.midColor,V,ue(k,L,e.face,s+243),ue(k,L,e.face,s+245)),this.treeFarInstanced.setColorAt(v,c),v++}this.treeFarInstanced.count=v,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,T.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=v>0}if(this.grassFarInstanced){let x=en,M=x/o,f=Math.round(t*o/x),C=Math.round(a*o/x),T=this.grassFarInstanced.geometry.attributes.aBillboardScale,v=0;for(let A=-24;A<=24&&v<this.grassFarCount;A++)for(let w=-24;w<=24&&v<this.grassFarCount;w++){if(w*w+A*A>576)continue;let k=f+w,L=C+A;if(ue(k,L,e.face,s+307)>.84)continue;let I=(ue(k,L,e.face,s+311)-.5)*.92,G=(ue(k,L,e.face,s+313)-.5)*.92,F=(k+I)*M,E=(L+G)*M;l.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,E).normalize();let B=this.propSurface(l,F,E);if(B.rawElev<this.planet.terrain.oceanLevel+.01||B.rawElev>.58)continue;let z=ue(k,L,e.face,s+317),K=65e-5+z*.00145,J=3e-4+z*55e-5,Z=B.r-8e-5;n.position.copy(l).multiplyScalar(Z).sub(this.propGroup.position),n.updateMatrix(),this.grassFarInstanced.setMatrixAt(v,n.matrix),T.setXY(v,K,J);let $=ue(k,L,e.face,s+337);r==="emerald_jungle"?c.setRGB(.54+$*.24,.84+$*.18,.62+$*.2):c.setRGB(.64+$*.26,.74+$*.2,.46+$*.16),this.grassFarInstanced.setColorAt(v,c),v++}this.grassFarInstanced.count=v,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,T.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=v>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+5,this.ringBackMesh.renderOrder=e+.5),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,o,s,r,n,l=null){this.group.position.copy(e);let c=za(this.planet,n);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(o).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=n,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,s);for(let p of this.foliageUniforms)p.uTime.value=n,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=n,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),g=xi(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,r,this.volCloudBand);g.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(g.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=g.frontSide?N.FrontSide:N.BackSide}for(let p of[this.ringMat,this.ringBackMat])p&&(p.uniforms.uSunDir.value.copy(t),p.uniforms.uPlanetCenter.value.copy(e));this.cometTailVisual&&this.cometTailVisual.update(t,n);let u=this.planet.radius,d=yi(s,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,r&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:g}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),g.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let m=Br(h),y=Math.min(115,u*.62),x=y*4/this.mesoGridSize/u,M=Math.round(m.u/x)*x,f=Math.round(m.v/x)*x,C=`${m.face}:${Math.round(m.u/x)}:${Math.round(m.v/x)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let T=!1;if(C!==this.lastMesoKey&&(this.lastMesoKey=C,this.lastMicroKey="",T=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,m,M,f,y/u,this.globalMesh,null,this.lastMesoSpec,.08)),ks(this.globalMesh,this.lastMesoSpec),d.microActive){let k=Math.min(8.4,u*.12),R=k*4/this.microGridSize/u,I=Math.round(m.u/R)*R,G=Math.round(m.v/R)*R,F=`${m.face}:${Math.round(m.u/R)}:${Math.round(m.v/R)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,T||F!==this.lastMicroKey){this.lastMicroKey=F,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,m,I,G,k/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let E=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(E,(E.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(ks(this.mesoPatch,this.lastMicroSpec),s<1.4){let E=this.nearGridSize,B=Math.min(.48,k*.4)/u,z=B*8/E,K=Math.round(m.u/z),J=Math.round(m.v/z),Z=`${m.face}:${K}:${J}`;this.ensureNearPatch(),Z!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,E,m,K*z,J*z,B,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=Z),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-Ht(.18,1.4,s),ks(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let v=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,A=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,w=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(v){let k=(d.grassFade>0?.028:.12)/u,L=Math.round(m.u/k)*k,R=Math.round(m.v/k)*k,I=`${w}:${L}:${R}`;I!==this.lastPropKey&&(this.lastPropKey=I,this.rebuildSurfaceProps(m,L,R)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let G of this.treeFadeUniforms)G.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade);for(let G of this.rockMeshes)G.visible=d.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005);for(let G of this.canopyMeshes)G.visible=d.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else{for(let k of this.rockMeshes)k.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let k of this.canopyMeshes)k.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(A){let k=(d.farGrassFade>0?.028:.24)/u,L=Math.round(m.u/k)*k,R=Math.round(m.v/k)*k,I=`${w}:${L}:${R}`;I!==this.lastFarPropKey&&(this.lastFarPropKey=I,this.rebuildFarSurfaceProps(m,L,R)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var Ut=globalThis.THREE;function we(i){let e=document.createElement("canvas");e.width=i,e.height=i;let t=e.getContext("2d");return[e,t]}function Xe(i,e,t,a=1,o=!1){let s=new Ut.CanvasTexture(i);return s.wrapS=o?Ut.ClampToEdgeWrapping:Ut.RepeatWrapping,s.wrapT=o?Ut.ClampToEdgeWrapping:Ut.RepeatWrapping,s.repeat.set(a,a),s.colorSpace=e?Ut.SRGBColorSpace:Ut.NoColorSpace,s.anisotropy=t,s.generateMipmaps=!0,s.minFilter=Ut.LinearMipmapLinearFilter,s.magFilter=Ut.LinearFilter,s.needsUpdate=!0,s}function ca(i,e){let t=i.width,a=i.height,s=i.getContext("2d").getImageData(0,0,t,a).data,[r,n]=we(t),l=n.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,g=(d%a+a)%a;return s[(g*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),g=h(d,u-1),m=h(d+1,u-1),y=h(d-1,u),S=h(d+1,u),x=h(d-1,u+1),M=h(d,u+1),f=h(d+1,u+1),C=(m+2*S+f-(p+2*y+x))*e,T=(x+2*M+f-(p+2*g+m))*e,v=1,A=1/Math.sqrt(C*C+T*T+v*v),w=(u*t+d)*4;c[w]=Math.round((-C*A*.5+.5)*255),c[w+1]=Math.round((T*A*.5+.5)*255),c[w+2]=Math.round((v*A*.5+.5)*255),c[w+3]=255}return n.putImageData(l,0,0),r}function ln(){let[e,t]=we(256),[a,o]=we(256),s=t.createImageData(256,256),r=o.createImageData(256,256),n=Ze(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,g=Math.cos(32*d)*Math.cos(32*p),m=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),y=h%64<3||c%128<3,S=h%64===5&&c%6<4,x=235+8*g+7*m+n()*10-(y?45:0);s.data.set([x,x,x+2,255],u),r.data[u]=125+10*g+36*m+(S?40:y?-46:0),r.data[u+3]=255}return t.putImageData(s,0,0),o.putImageData(r,0,0),{map:Xe(e,!0,4),normalMap:Xe(ca(a,1.8),!1,4)}}function Vo(i){let t=i.getContext("2d").getImageData(0,0,i.width,i.height).data,a=0,o=0,s=0,r=i.width*i.height,n=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=n[t[l]],o+=n[t[l+1]],s+=n[t[l+2]];return[Math.max(.01,a/r),Math.max(.01,o/r),Math.max(.01,s/r)]}function kt(i,e){let t=Ze(e),a=new Float32Array(i*i);for(let s=0;s<a.length;s++)a[s]=t();let o=(s,r)=>{let n=(s%i+i)%i,l=(r%i+i)%i;return a[l*i+n]};return(s,r)=>{let n=s*i,l=r*i,c=Math.floor(n),h=Math.floor(l),u=n-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),g=d*d*d*(d*(d*6-15)+10),m=o(c,h),y=o(c+1,h),S=o(c,h+1),x=o(c+1,h+1);return m+(y-m)*p+(S-m)*g+(m-y-S+x)*p*g}}function Is(i,e){let t=Ze(e),a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i);for(let n=0;n<i*i;n++)a[n]=t(),o[n]=t(),s[n]=t();let r={f1:0,f2:0,id:0};return(n,l)=>{let c=n*i,h=l*i,u=Math.floor(c),d=Math.floor(h),p=1e9,g=1e9,m=0;for(let y=-1;y<=1;y++)for(let S=-1;S<=1;S++){let x=u+S,M=d+y,f=(x%i+i)%i,T=(M%i+i)%i*i+f,v=x+a[T]-c,A=M+o[T]-h,w=Math.sqrt(v*v+A*A);w<p?(g=p,p=w,m=s[T]):w<g&&(g=w)}return r.f1=p,r.f2=g,r.id=m,r}}function Wa(i,e,t){let a=0,o=.5,s=0;for(let r of t)a+=r(i,e)*o,s+=o,o*=.5;return a/s}function cn(i){let e=new Ut.PMREMGenerator(i);e.compileEquirectangularShader();let t=256,a=128,[o,s]=we(t);o.width=t,o.height=a;let r=s.createLinearGradient(0,0,0,a);r.addColorStop(0,"#070b14"),r.addColorStop(.35,"#263445"),r.addColorStop(.46,"#7591ad"),r.addColorStop(.49,"#c0d1df"),r.addColorStop(.52,"#495969"),r.addColorStop(.72,"#222832"),r.addColorStop(1,"#090b10"),s.fillStyle=r,s.fillRect(0,0,t,a);let n=s.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);n.addColorStop(0,"rgba(255, 246, 232, 0.95)"),n.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),n.addColorStop(1,"rgba(220, 232, 255, 0)"),s.fillStyle=n,s.fillRect(0,0,t,a);let l=s.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),s.fillStyle=l,s.fillRect(0,0,t,a);let c=new Ut.CanvasTexture(o);c.mapping=Ut.EquirectangularReflectionMapping,c.colorSpace=Ut.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function Vr(){let e=Ze(6173),t=new Uint8Array(64**3*4),a=8,o=new Float32Array(a**3*3);for(let u=0;u<o.length;++u)o[u]=e();let s=a-1,r=(u,d,p)=>(((p&s)*a+(d&s))*a+(u&s))*3,n=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let g=1;for(let m=0;m<3;m++){let y=(a<<m)/64,S=p*y,x=d*y,M=u*y,f=Math.floor(S),C=Math.floor(x),T=Math.floor(M),v=n(S-f),A=n(x-C),w=n(M-T),k=m===0?-1:0;for(let L=k;L<=1;L++)for(let R=k;R<=1;R++)for(let I=k;I<=1;I++){let G=r(f+I,C+R,T+L);if(m===0){let E=f+I+o[G]-S,B=C+R+o[G+1]-x,z=T+L+o[G+2]-M;if(g=Math.min(g,E*E+B*B+z*z),I<0||R<0||L<0)continue}let F=(I?v:1-v)*(R?A:1-A)*(L?w:1-w)/(1<<m);for(let E=0;E<3;E++)l[E]+=(o[G+E]-.5)*F}}for(let m=0;m<3;m++)t[c++]=Math.max(0,Math.min(255,128+l[m]*252));t[c++]=255*(1-Math.sqrt(g))}let h=new Ut.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=Ut.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=Ut.LinearMipmapLinearFilter,h.magFilter=Ut.LinearFilter,h.needsUpdate=!0,h}function hn(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),t=Ze(1337),[a,o]=we(512),[s,r]=we(512),[n,l]=we(512);o.fillStyle="#dcdcdc",o.fillRect(0,0,512,512),r.fillStyle="#888888",r.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let H=0;H<4;H++)for(let X=0;X<4;X++){let ae=204+Math.floor(t()*34),ee=Math.floor(t()*8);o.fillStyle=`rgb(${ae-ee*.4},${ae},${ae+ee*.5})`,o.fillRect(H*128+2,X*128+2,124,124);let pe=128+Math.floor(t()*20);r.fillStyle=`rgb(${pe},${pe},${pe})`,r.fillRect(H*128+3,X*128+3,122,122);let Te=72+Math.floor(t()*68);l.fillStyle=`rgb(${Te},${Te},${Te})`,l.fillRect(H*128+2,X*128+2,124,124);let Pe=o.createLinearGradient(H*128,X*128,H*128,X*128+42);Pe.addColorStop(0,"rgba(42, 48, 56, 0.22)"),Pe.addColorStop(1,"rgba(42, 48, 56, 0)"),o.fillStyle=Pe,o.fillRect(H*128+2,X*128+2,124,42),(H+X)%3===0&&(o.strokeStyle="rgba(55, 62, 72, 0.65)",o.lineWidth=2,o.strokeRect(H*128+22,X*128+26,44,34),r.strokeStyle="#323232",r.lineWidth=2.5,r.strokeRect(H*128+22,X*128+26,44,34));for(let Ae of[10,64,118])for(let be of[10,118])o.fillStyle="rgba(65, 72, 82, 0.55)",o.beginPath(),o.arc(H*128+Ae,X*128+be,2,0,Math.PI*2),o.fill(),r.fillStyle="#363636",r.beginPath(),r.arc(H*128+Ae,X*128+be,2.4,0,Math.PI*2),r.fill()}for(let H=0;H<2200;H++){let X=Math.floor(t()*512),ae=Math.floor(t()*512),ee=18+t()*90,pe=114+Math.floor(t()*28);r.fillStyle=`rgba(${pe},${pe},${pe},0.35)`,r.fillRect(ae,X,ee,1),o.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",o.fillRect(ae,X,ee,1);let Te=70+Math.floor(t()*55);l.fillStyle=`rgba(${Te},${Te},${Te},0.32)`,l.fillRect(ae,X,ee,1)}o.strokeStyle="rgba(34, 40, 48, 0.78)",o.lineWidth=2.6,r.strokeStyle="#202020",r.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let H of c)for(let X of[o,r,l])X.beginPath(),X.moveTo(H,0),X.lineTo(H,512),X.stroke(),X.beginPath(),X.moveTo(0,H),X.lineTo(512,H),X.stroke();let h=ca(s,2.4),[u,d]=we(512),[p,g]=we(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),g.fillStyle="#202020",g.fillRect(0,0,512,512);let m=22,y=m*1.5,S=m*Math.sqrt(3);for(let H=-1;H<512/S+2;H++)for(let X=-1;X<512/y+2;X++){let ae=X*y,ee=H*S+(X%2===0?0:S*.5),pe=24+Math.floor(t()*20),Te=Math.floor(t()*7);d.fillStyle=`rgb(${pe+Te},${pe+2},${pe+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let Pe=155+Math.floor(t()*45);g.fillStyle=`rgb(${Pe},${Pe},${Pe})`,g.strokeStyle="#141414",g.lineWidth=2.8;let Ae=be=>{be.beginPath();for(let je=0;je<6;je++){let $e=je*Math.PI/3,Be=ae+Math.cos($e)*(m-1.2),_e=ee+Math.sin($e)*(m-1.2);je===0?be.moveTo(Be,_e):be.lineTo(Be,_e)}be.closePath(),be.fill(),be.stroke()};Ae(d),Ae(g)}let[x,M]=we(256);M.fillStyle="#808080",M.fillRect(0,0,256,256);for(let H=0;H<480;H++){let X=t()*256,ae=t()*256,ee=8+t()*24,pe=45+Math.floor(t()*175);M.fillStyle=`rgba(${pe},${pe},${pe},0.48)`,M.beginPath(),M.moveTo(X,ae),M.lineTo(X+(t()-.5)*ee,ae+(t()-.5)*ee),M.lineTo(X+(t()-.5)*ee,ae+(t()-.5)*ee),M.closePath(),M.fill()}let[f,C]=we(512);C.fillStyle="#071226",C.fillRect(0,0,512,512);let T=24,v=8,A=512/T,w=512/v;for(let H=0;H<v;H++)for(let X=0;X<T;X++){let ae=16+Math.floor(t()*16);C.fillStyle=`rgb(${17+ae},${31+ae},${60+ae*1.25})`,C.fillRect(X*A+1,H*w+2,A-2,w-4),C.fillStyle="rgba(195, 211, 230, 0.65)",C.fillRect(X*A,H*w,1.35,w),C.fillRect(X*A,H*w,A,3)}C.fillStyle="#c8c5b8";for(let H=128;H<512;H+=128)C.fillRect(H-2,0,4,512);C.fillRect(0,252,512,8),C.strokeStyle="#bebfbd",C.lineWidth=5,C.strokeRect(2.5,2.5,507,507),C.fillRect(0,0,512,12),C.fillRect(0,500,512,12);let[k,L]=we(512),[R,I]=we(512);L.fillStyle="#181e28",L.fillRect(0,0,512,512),I.fillStyle="#484848",I.fillRect(0,0,512,512);let G=28,F=512/G;for(let H=0;H<G;H++){let X=H*F,ae=34+Math.floor(t()*14);L.fillStyle=`rgb(${ae},${ae+6},${ae+14})`,L.fillRect(X+2,0,F-4,512),L.fillStyle="rgba(175, 192, 214, 0.38)",L.fillRect(X+2,0,2,512),L.fillStyle="rgba(6, 9, 14, 0.92)",L.fillRect(X,0,2,512),I.fillStyle="#c8c8c8",I.fillRect(X+2.5,0,F-5,512),I.fillStyle="#121212",I.fillRect(X,0,2.5,512)}for(let H=0;H<512;H+=32)L.fillStyle="rgba(180, 196, 216, 0.26)",L.fillRect(0,H,512,2),I.fillStyle="#282828",I.fillRect(0,H,512,2.5);for(let H of[128,256,384])L.fillStyle="#566070",L.fillRect(0,H-5,512,10),L.fillStyle="#a8b4c4",L.fillRect(0,H-5,512,2),I.fillStyle="#f0f0f0",I.fillRect(0,H-5,512,10);let E=ca(R,3.8),B=512,[z,K]=we(B),[J,Z]=we(B);{let H=kt(8,2101),X=kt(16,2102),ae=kt(32,2103),ee=kt(64,2104),pe=kt(160,2105),Te=K.createImageData(B,B),Pe=Z.createImageData(B,B),Ae=Te.data,be=Pe.data;for(let $e=0;$e<B;$e++){let Be=$e/B;for(let _e=0;_e<B;_e++){let Qe=_e/B,ot=Wa(Qe,Be,[H,X,ae]),lt=ee(Qe,Be)*.6+pe(Qe,Be)*.4,Ct=Math.max(0,Math.min(1,(ot-.3)*2.4)),De=Math.max(0,Math.min(1,(.48-ot)*2.8)),yt=34+Ct*96-De*24+(lt-.5)*44,Wt=62+ot*84-De*32+(lt-.5)*48,bt=22+Ct*32-De*12+(lt-.5)*24,at=($e*B+_e)*4;Ae[at]=Math.max(0,Math.min(255,Math.round(yt))),Ae[at+1]=Math.max(0,Math.min(255,Math.round(Wt))),Ae[at+2]=Math.max(0,Math.min(255,Math.round(bt))),Ae[at+3]=255;let Mt=Math.max(0,Math.min(1,Ct*.58+lt*.42)),Kt=Math.round(Mt*255);be[at]=Kt,be[at+1]=Kt,be[at+2]=Kt,be[at+3]=255}}K.putImageData(Te,0,0),Z.putImageData(Pe,0,0);let je=Ze(3031);for(let $e=0;$e<16e3;$e++){let Be=je()*B,_e=je()*B,Qe=5+je()*14,ot=(je()-.5)*1.65-Math.PI*.5,lt=Be+Math.cos(ot)*Qe,Ct=_e+Math.sin(ot)*Qe,De=je(),yt=De<.34?`rgba(${28+Math.floor(De*36)}, ${52+Math.floor(De*48)}, ${20+Math.floor(De*20)}, 0.78)`:De<.76?`rgba(${72+Math.floor(De*52)}, ${122+Math.floor(De*48)}, ${38+Math.floor(De*24)}, 0.72)`:`rgba(${148+Math.floor(De*42)}, ${156+Math.floor(De*36)}, ${64+Math.floor(De*24)}, 0.65)`,Wt=De>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",bt=Be<20?[0,B]:Be>B-20?[0,-B]:[0],at=_e<20?[0,B]:_e>B-20?[0,-B]:[0];K.lineWidth=1.2+je()*1.1,Z.lineWidth=1.4,K.strokeStyle=yt,Z.strokeStyle=Wt;for(let Mt of bt)for(let Kt of at)K.beginPath(),K.moveTo(Be+Mt,_e+Kt),K.lineTo(lt+Mt,Ct+Kt),K.stroke(),Z.beginPath(),Z.moveTo(Be+Mt,_e+Kt),Z.lineTo(lt+Mt,Ct+Kt),Z.stroke()}}let $=ca(J,4.8),[de,V]=we(B),[ge,me]=we(B),[he,Re]=we(B);{let H=kt(6,4101),X=kt(12,4102),ae=kt(24,4103),ee=kt(48,4104),pe=kt(96,4105),Te=kt(192,4106),Pe=Is(9,4107),Ae=Is(31,4108),be=V.createImageData(B,B),je=me.createImageData(B,B),$e=Re.createImageData(B,B),Be=be.data,_e=je.data,Qe=$e.data;for(let ot=0;ot<B;ot++){let lt=ot/B;for(let Ct=0;Ct<B;Ct++){let De=Ct/B,yt=Wa(De,lt,[H,X])*.14,Wt=Wa(De+yt,lt*1+yt*.5,[H,X,ae,ee]),bt=ae(De+yt,lt+yt)*2-1,at=ee(De,lt)*2-1,Mt=Math.max(0,1-Math.sqrt(bt*bt+.025)),Kt=Math.max(0,1-Math.sqrt(at*at+.025)),eo=Math.pow(Mt*.65+Kt*.35,2.2),Qs=pe(De,lt)*.6+Te(De,lt)*.4,Jo=Pe(De,lt),es=Math.max(0,Math.min(1,(Jo.f2-Jo.f1)/.09)),ts=es*es*(3-2*es),jn=Ae(De,lt),as=Math.max(0,Math.min(1,jn.f1/.16)),os=Math.max(0,Math.min(1,Wt*.42+eo*.26+Qs*.15+ts*.12-(1-ts)*.1-(1-as)*.05+.02)),Yn=eo<.22?.55+eo*2:1,Xn=(Jo.id-.5)*30,ss=(88+os*100+(Qs-.5)*38+Xn)*Yn*(.6+.4*ts)*(.74+.26*as),na=(ot*B+Ct)*4;Be[na]=Math.max(0,Math.min(255,Math.round(ss*1.02))),Be[na+1]=Math.max(0,Math.min(255,Math.round(ss*.99))),Be[na+2]=Math.max(0,Math.min(255,Math.round(ss*.94))),Be[na+3]=255;let is=Math.round(os*255);_e[na]=is,_e[na+1]=is,_e[na+2]=is,_e[na+3]=255;let ns=Math.max(120,Math.min(250,Math.round((.66+(1-os)*.28+(1-as)*.06)*255)));Qe[na]=ns,Qe[na+1]=ns,Qe[na+2]=ns,Qe[na+3]=255}}V.putImageData(be,0,0),me.putImageData(je,0,0),Re.putImageData($e,0,0)}let nt=ca(ge,5.2),[ut,xe]=we(B),[Oe,mt]=we(B);{let H=kt(8,5101),X=kt(20,5102),ae=kt(48,5103),ee=kt(96,5104),pe=kt(192,5105),Te=Is(22,5106),Pe=xe.createImageData(B,B),Ae=mt.createImageData(B,B),be=Pe.data,je=Ae.data;for(let Be=0;Be<B;Be++){let _e=Be/B;for(let Qe=0;Qe<B;Qe++){let ot=Qe/B,lt=Wa(ot,_e,[H,X,ae]),Ct=ee(ot,_e)*.65+pe(ot,_e)*.35,De=Te(ot,_e),yt=Math.max(0,Math.min(1,(De.f2-De.f1)/.12)),Wt=yt*yt*(3-2*yt),bt=Math.max(0,Math.min(1,lt*.56+Ct*.24+Wt*.2)),at=106+bt*88+(Ct-.5)*34+(De.id-.5)*22-(1-Wt)*16,Mt=(Be*B+Qe)*4;be[Mt]=Math.max(0,Math.min(255,Math.round(at*1.08))),be[Mt+1]=Math.max(0,Math.min(255,Math.round(at*.96))),be[Mt+2]=Math.max(0,Math.min(255,Math.round(at*.8))),be[Mt+3]=255;let Kt=Math.round(Math.max(0,Math.min(1,bt))*255);je[Mt]=Kt,je[Mt+1]=Kt,je[Mt+2]=Kt,je[Mt+3]=255}}xe.putImageData(Pe,0,0),mt.putImageData(Ae,0,0);let $e=Ze(5501);for(let Be=0;Be<2400;Be++){let _e=$e()*B,Qe=$e()*B,ot=1+$e()*2.9,lt=86+Math.floor($e()*124),Ct=ot*(.58+$e()*.5),De=$e()*Math.PI,yt=168+Math.floor($e()*82);xe.fillStyle=`rgba(${lt},${Math.round(lt*.94)},${Math.round(lt*.86)},0.66)`,mt.fillStyle=`rgba(${yt},${yt},${yt},0.75)`;let Wt=_e<10?[0,B]:_e>B-10?[0,-B]:[0],bt=Qe<10?[0,B]:Qe>B-10?[0,-B]:[0];for(let at of Wt)for(let Mt of bt)xe.beginPath(),xe.ellipse(_e+at,Qe+Mt,ot,Ct,De,0,Math.PI*2),xe.fill(),mt.beginPath(),mt.arc(_e+at,Qe+Mt,ot,0,Math.PI*2),mt.fill()}}let qt=ca(Oe,4.4),[tt,rt]=we(B),[Rt,aa]=we(B);{let H=kt(6,6101),X=kt(16,6102),ae=kt(40,6103),ee=kt(112,6104),pe=rt.createImageData(B,B),Te=aa.createImageData(B,B),Pe=pe.data,Ae=Te.data;for(let be=0;be<B;be++){let je=be/B;for(let $e=0;$e<B;$e++){let Be=$e/B,_e=Wa(Be,je,[H,X])*.11,Qe=(Be*18+je*3+_e*9.5)*Math.PI*2,ot=Math.pow(.5+.5*Math.sin(Qe+.35*Math.sin(Qe)),1.25),lt=.5+.5*Math.sin((Be*9-je*6+_e*5)*Math.PI*2),Ct=Wa(Be,je,[H,X,ae]),De=ee(Be,je),yt=Math.max(0,Math.min(1,ot*.52+lt*.14+Ct*.24+De*.1)),Wt=148+yt*68+(De-.5)*26,bt=(be*B+$e)*4;Pe[bt]=Math.max(0,Math.min(255,Math.round(Wt*1.08))),Pe[bt+1]=Math.max(0,Math.min(255,Math.round(Wt*.98))),Pe[bt+2]=Math.max(0,Math.min(255,Math.round(Wt*.8))),Pe[bt+3]=255;let at=Math.round(yt*255);Ae[bt]=at,Ae[bt+1]=at,Ae[bt+2]=at,Ae[bt+3]=255}}rt.putImageData(pe,0,0),aa.putImageData(Te,0,0)}let ya=ca(Rt,4.2),D={grass:Vo(z),rock:Vo(de),soil:Vo(ut),sand:Vo(tt)},[Ye,U]=we(512);U.clearRect(0,0,512,512);{let H=Ze(7001),X=(ae,ee,pe,Te,Pe)=>{let Ae=ae+Math.cos(pe)*Te,be=ee+Math.sin(pe)*Te;U.strokeStyle=Pe===0?"#423524":"#3a3320",U.lineWidth=Pe===0?7:3.5,U.lineCap="round",U.beginPath(),U.moveTo(ae,ee),U.lineTo(Ae,be),U.stroke();let je=Math.max(14,Math.floor(Te*.26));for(let $e=1;$e<=je;$e++){let Be=$e/je,_e=ae+(Ae-ae)*Be,Qe=ee+(be-ee)*Be,ot=Math.sin(Math.min(1,Be*.92+.08)*Math.PI*.78)*(Pe===0?1.15:.92);for(let lt of[-1,1])for(let Ct=0;Ct<3;Ct++){let De=pe+lt*(.42+H()*.78)+(H()-.5)*.28,yt=(8+H()*18)*(.55+ot*.65),Wt=_e+Math.cos(De)*yt,bt=Qe+Math.sin(De)*yt,at=.42+Be*.34+H()*.24,Mt=Math.min(255,Math.round(40*at+18)),Kt=Math.min(255,Math.round(74*at+28)),eo=Math.min(255,Math.round(38*at+16));U.strokeStyle=`rgb(${Mt},${Kt},${eo})`,U.lineWidth=1.4+H()*1.6,U.beginPath(),U.moveTo(_e,Qe),U.lineTo(Wt,bt),U.stroke()}}if(Pe===0)for(let $e=0;$e<9;$e++){let Be=.08+$e/8*.8,_e=ae+(Ae-ae)*Be,Qe=ee+(be-ee)*Be,ot=Te*(.54-Be*.46);X(_e,Qe,pe-1.1-H()*.42,ot,1),X(_e,Qe,pe+1.1+H()*.42,ot,1)}};X(256,492,-Math.PI*.5,448,0),X(256,476,-Math.PI*.5-.42,290,1),X(256,476,-Math.PI*.5+.42,290,1)}let[te,ne]=we(512);ne.clearRect(0,0,512,512);{let H=Ze(7209);ne.strokeStyle="#3d2d1d",ne.lineWidth=6,ne.lineCap="round";for(let X=0;X<5;X++){let ae=-Math.PI*.5+(X-2)*.36;ne.beginPath(),ne.moveTo(256,485),ne.lineTo(256+Math.cos(ae)*320,485+Math.sin(ae)*320),ne.stroke()}for(let X=0;X<280;X++){let ae=Math.pow(H(),.65)*205,ee=H()*Math.PI*2,pe=256+Math.cos(ee)*ae,Te=250+Math.sin(ee)*ae*.92,Pe=14+H()*18,Ae=26+H()*34,be=ee+(H()-.5)*.8,je=.45+(1-ae/240)*.25+H()*.42;ne.save(),ne.translate(pe,Te),ne.rotate(be),ne.fillStyle=`rgb(${Math.min(255,Math.round(46*je+18))},${Math.min(255,Math.round(145*je+34))},${Math.min(255,Math.round(78*je+20))})`,ne.beginPath(),ne.moveTo(0,-Ae*.5),ne.quadraticCurveTo(Pe*.65,0,0,Ae*.5),ne.quadraticCurveTo(-Pe*.65,0,0,-Ae*.5),ne.fill(),ne.restore()}}let[Ie,Le]=we(512);Le.clearRect(0,0,512,512);{let H=Ze(8123);for(let X=0;X<95;X++){let ae=56+H()*400,ee=508,pe=150+H()*310,Te=(H()-.5)*220,Pe=6+H()*11,Ae=Le.createLinearGradient(ae,ee,ae+Te,ee-pe),be=H();Ae.addColorStop(0,"rgb(34, 48, 22)"),Ae.addColorStop(.45,`rgb(${68+Math.floor(be*28)}, ${108+Math.floor(be*28)}, ${34+Math.floor(be*16)})`),Ae.addColorStop(1,`rgb(${128+Math.floor(be*46)}, ${154+Math.floor(be*36)}, ${56+Math.floor(be*24)})`),Le.fillStyle=Ae,Le.beginPath(),Le.moveTo(ae-Pe*.5,ee),Le.quadraticCurveTo(ae+Te*.35-Pe*.35,ee-pe*.55,ae+Te,ee-pe),Le.quadraticCurveTo(ae+Te*.35+Pe*.35,ee-pe*.55,ae+Pe*.5,ee),Le.closePath(),Le.fill()}}let[et,Ft]=we(256),[ht,At]=we(256);{let H=Ze(9101);Ft.fillStyle="#3d2d20",Ft.fillRect(0,0,256,256),At.fillStyle="#707070",At.fillRect(0,0,256,256);for(let X=0;X<420;X++){let ae=H()*256,ee=H()*256,pe=2+H()*6,Te=24+H()*88,Pe=H()<.48;Ft.fillStyle=Pe?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",Ft.fillRect(ae,ee,pe,Te),At.fillStyle=Pe?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",At.fillRect(ae,ee,pe,Te)}}let xt=ca(ht,3.8),[Nt,ft]=we(128),Ee=ft.createRadialGradient(64,64,4,64,64,62);Ee.addColorStop(0,"rgba(10, 18, 13, 0.46)"),Ee.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),Ee.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),Ee.addColorStop(1,"rgba(10, 18, 13, 0.0)"),ft.fillStyle=Ee,ft.fillRect(0,0,128,128);let[zt,Ot]=we(256);Ot.clearRect(0,0,256,256);{let H=Ze(6411);Ot.fillStyle="#261a10",Ot.fillRect(123,28,10,228);for(let X=0;X<34;X++){let ae=X/34,ee=(112-86*ae)*(.62+H()*.48);for(let pe of[-1,1])Ot.save(),Ot.translate(128,194-170*ae),Ot.rotate(pe*(1.93-.92*ae+(H()-.5)*.48)),Ot.drawImage(Ye,-ee*.29,-ee,ee*.58,ee),Ot.restore()}}let[O,q]=we(256);q.clearRect(0,0,256,256);{let H=Ze(7417);q.fillStyle="#412e1d",q.fillRect(119,138,18,114);for(let X=0;X<95;X++){let ae=H()*Math.PI*2,ee=Math.pow(H(),.55)*86,pe=128+Math.cos(ae)*ee,Te=96+Math.sin(ae)*ee*.68,Pe=18+H()*20,Ae=.48+(1-Te/180)*.4+H()*.22;q.fillStyle=`rgb(${Math.min(255,Math.round(44*Ae+16))},${Math.min(255,Math.round(138*Ae+30))},${Math.min(255,Math.round(74*Ae+18))})`,q.beginPath(),q.arc(pe,Te,Pe,0,Math.PI*2),q.fill()}}let[se,j]=we(256);j.clearRect(0,0,256,256);{let H=Ze(4421),X=4+Math.floor(H()*3),ae=[];for(let ee=0;ee<X;ee++){let pe=20+H()*216,Te=22+H()*36,Pe=pe+(H()-.5)*60,Ae=14+H()*110,be=.7+H()*.3;ae.push({bx:pe,w:Te,tipX:Pe,tipY:Ae,mid:Pe+(H()-.5)*10,c1:`rgb(${Math.round(190*be)},${Math.round(184*be)},${Math.round(176*be)})`,c2:`rgb(${Math.round(130*be)},${Math.round(124*be)},${Math.round(118*be)})`})}ae.sort((ee,pe)=>ee.tipY-pe.tipY);for(let ee of ae)j.fillStyle=ee.c1,j.beginPath(),j.moveTo(ee.tipX,ee.tipY),j.lineTo(ee.mid,ee.tipY+(254-ee.tipY)*.45),j.lineTo(ee.bx-ee.w,254),j.lineTo(ee.bx,254),j.closePath(),j.fill(),j.fillStyle=ee.c2,j.beginPath(),j.moveTo(ee.tipX,ee.tipY),j.lineTo(ee.bx,254),j.lineTo(ee.bx+ee.w,254),j.closePath(),j.fill()}let[ie,Y]=we(128);Y.clearRect(0,0,128,128);{let H=Ze(5279),X=2+Math.floor(H()*3);for(let ae=0;ae<X;ae++){let ee=34+H()*60,pe=116-H()*6,Te=16+H()*20,Pe=10+H()*12,Ae=.72+H()*.28;Y.fillStyle=`rgb(${Math.round(176*Ae)},${Math.round(172*Ae)},${Math.round(166*Ae)})`,Y.beginPath(),Y.ellipse(ee,pe,Te,Pe,0,Math.PI,2*Math.PI),Y.lineTo(ee+Te,pe+4),Y.lineTo(ee-Te,pe+4),Y.closePath(),Y.fill()}Y.fillStyle="rgba(40, 38, 35, 0.35)",Y.fillRect(10,118,108,8)}let oe=Xe(a,!0,e,2),ce=Xe(h,!1,e,2),fe=Xe(n,!1,e,2),Ge=Xe(u,!0,e,2),We=Xe(p,!1,e,2),Ne=Xe(x,!1,e,3),Ke=Xe(f,!0,e,1),dt=Xe(k,!0,e,1),He=Xe(E,!1,e,1),_t=Xe(z,!0,e,1),ze=Xe($,!1,e,1),le=Xe(de,!0,e,1),St=Xe(nt,!1,e,1),vt=Xe(ut,!0,e,1),da=Xe(qt,!1,e,1),ia=Xe(tt,!0,e,1),ke=Xe(ya,!1,e,1),pt=Xe(Ye,!0,e,1,!0),gt=Xe(te,!0,e,1,!0),Yt=Xe(zt,!0,e,1,!0),Pa=Xe(O,!0,e,1,!0),Xa=Xe(se,!0,e,1,!0),Qa=Xe(ie,!0,e,1,!0),$a=Xe(Ie,!0,e,1,!0),Za=Xe(et,!0,e,1),Ja=Xe(xt,!1,e,1),Ua=Xe(Nt,!0,e,1,!0),js=Xe(ge,!1,e,4),Ys=Xe(he,!1,e,4),Xs=Vr();return{cloudNoise:Xs,hullPanelMap:oe,hullPanelNormal:ce,hullPanelRoughness:fe,heatshieldMap:Ge,heatshieldBump:We,goldFoilBump:Ne,solarCellMap:Ke,fighterSolarMap:dt,fighterSolarNormal:He,grassAlbedo:_t,grassNormal:ze,rockAlbedo:le,rockNormal:St,soilAlbedo:vt,soilNormal:da,sandAlbedo:ia,sandNormal:ke,detailMeans:D,pineBoughMap:pt,jungleLeafMap:gt,pineBillboardMap:Yt,jungleBillboardMap:Pa,spireBillboardMap:Xa,rockBillboardMap:Qa,grassBladeMap:$a,barkMap:Za,barkNormal:Ja,softShadowDisc:Ua,terrainDetailBump:js,terrainDetailRoughness:Ys,dispose:()=>{Xs.dispose(),oe.dispose(),ce.dispose(),fe.dispose(),Ge.dispose(),We.dispose(),Ne.dispose(),Ke.dispose(),dt.dispose(),He.dispose(),_t.dispose(),ze.dispose(),le.dispose(),St.dispose(),vt.dispose(),da.dispose(),ia.dispose(),ke.dispose(),pt.dispose(),gt.dispose(),Yt.dispose(),Pa.dispose(),Xa.dispose(),Qa.dispose(),$a.dispose(),Za.dispose(),Ja.dispose(),Ua.dispose(),js.dispose(),Ys.dispose()}}}var wt=globalThis.THREE,Ka=.49,Nr=new wt.Vector3(0,Math.cos(Ka),Math.sin(Ka)),Ls=36e5,Or=42e5,Va=2,dn=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function Hr(i,e){for(let t=0;t<500;t++){let a=2*i()-1,o=i()*Math.PI*2,s=Math.sqrt(1-a*a),r=new wt.Vector3(s*Math.cos(o),a,s*Math.sin(o));if(Math.abs(r.dot(Nr))>=e)return r}return new wt.Vector3(.6,.6,.5).normalize()}function $r(i){let e=Ze(i+4201),t=13e3,a=2400,s=t+a+120,r=new Float32Array(s*3),n=new Float32Array(s*3),l=new Float32Array(s),c=new Float32Array(s);for(let p=0;p<s;p++){let g=p>=t+a,m=!g&&p>=t,y=e()<(g?.5:.62),S=e()*Math.PI*2,x=y?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),M=Math.sin(x),f=M*Math.cos(S),C=Math.cos(x),T=M*Math.sin(S),v=C*Math.cos(Ka)-T*Math.sin(Ka),A=C*Math.sin(Ka)+T*Math.cos(Ka);C=v,T=A,r[p*3]=f*Ls,r[p*3+1]=C*Ls,r[p*3+2]=T*Ls;let w=dn[Math.floor(e()*dn.length)],k;g?k=.9+e()*.35:m?k=.35+Math.pow(e(),1.6)*.55:k=Math.pow(e(),2.6)*.7+.1,n[p*3]=w[0]*k,n[p*3+1]=w[1]*k,n[p*3+2]=w[2]*k,g?(l[p]=2.2+e()*1.2,c[p]=1):m?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new wt.BufferGeometry;h.setAttribute("position",new wt.BufferAttribute(r,3)),h.setAttribute("color",new wt.BufferAttribute(n,3)),h.setAttribute("aSize",new wt.BufferAttribute(l,1)),h.setAttribute("aBright",new wt.BufferAttribute(c,1));let u=new wt.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:wt.AdditiveBlending}),d=new wt.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function lo(i,e){let t=new Float32Array(i.length*e);return i.forEach((a,o)=>{t[o*e]=a.x,t[o*e+1]=a.y,t[o*e+2]=a.z,e===4&&(t[o*e+3]=a.w)}),t}function Ur(i){let e=Ze(i+9173),t=[],a=[],o=[],s=[],r=[],n=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Va;l++){let c=Hr(e,.45),h=Math.abs(c.y)<.9?new wt.Vector3(0,1,0):new wt.Vector3(1,0,0),u=new wt.Vector3().crossVectors(h,c).normalize(),d=new wt.Vector3().crossVectors(c,u).normalize(),p=n[l%n.length],g=m=>m[0]+(m[1]-m[0])*e();t.push(c),a.push(u),o.push(d),s.push(new wt.Vector4(g(p.radius),g(p.ratio),e()*Math.PI,g(p.bright))),r.push(new wt.Vector3(...p.color))}return{dirs:t,us:a,vs:o,params:s,colors:r}}function No(i){let e=new wt.Group,t=$r(i),a=Ur(i);e.add(t.points);let o=new wt.SphereGeometry(Or,48,32),s=new wt.ShaderMaterial({side:wt.BackSide,depthWrite:!1,uniforms:{uSeed:{value:i%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:lo(a.dirs,3)},uGalU:{value:lo(a.us,3)},uGalV:{value:lo(a.vs,3)},uGalP:{value:lo(a.params,4)},uGalCol:{value:lo(a.colors,3)}},vertexShader:`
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
      uniform vec3 uGalDir[${Va}];
      uniform vec3 uGalU[${Va}];
      uniform vec3 uGalV[${Va}];
      uniform vec4 uGalP[${Va}];
      uniform vec3 uGalCol[${Va}];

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
        for (int i = 0; i < ${Va}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `}),r=new wt.Mesh(o,s);return r.frustumCulled=!1,r.renderOrder=-110,e.add(r),{group:e,setDaytimeSkyVisibility:n=>{let l=Math.max(0,Math.min(1,n));t.mat.uniforms.uStarVisibility.value=l,s.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),o.dispose(),s.dispose()}}}var un=2.2,Es=1.52,ja=.43,Fs=.12,Oo=.121;function Gs(i,e){return Ue(i,ve(e,-ta(i,e)))}function pn(i,e){return{localDir:i,forward:Me(Gs(e,i)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function mn(i,e,t){let a=Tt(i.forward,i.localDir);i.forward=Me(Ue(ve(i.forward,Math.cos(e)),ve(a,Math.sin(e)))),i.facingYaw-=e,i.pitch=Math.max(-.65,Math.min(1.24,i.pitch+t))}function fn(i,e){i.height===0&&i.verticalSpeed===0&&(i.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),i.landing=0)}function vn(i,e,t,a,o,s){if(e===0)return;i.time+=e;let r=Tt(i.forward,i.localDir),n=Ue(ve(i.forward,t),ve(r,a)),l=ve(n,un/Math.max(1,Math.hypot(t,a))),c=i.height>0||i.verticalSpeed>0,h=Math.exp(-(c?2.6:15)*e);if(i.velocity=Ue(ve(i.velocity,h),ve(l,1-h)),i.speed=Fe(i.velocity),i.speed>.01){let d=Math.atan2(ta(i.velocity,r),ta(i.velocity,i.forward))-i.facingYaw;i.facingYaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-16*e)),i.localDir=Me(Ue(i.localDir,ve(i.velocity,e/(o*1e3)))),i.forward=Me(Gs(i.forward,i.localDir)),i.velocity=Gs(i.velocity,i.localDir),c||(i.phase=(i.phase+i.speed*e/Es)%1)}i.landing*=Math.exp(-10*e),c&&(i.height+=(i.verticalSpeed-s*e*.5)*e,i.verticalSpeed-=s*e,i.height<=0&&(i.height=0,i.verticalSpeed=0,i.landing=1))}function gn(i,e=0,t=0){let a=Math.min(1,i.height/.28),o=Math.min(1,i.speed/un)*(1-a),s=i.phase*2*Math.PI,r=Math.sin(s)*o,n=Math.cos(s)*o,l=Math.abs(Oo*t-Es*.25*n*e);return{hips:.96-(.052+.04*Math.cos(2*s))*o-.085*i.landing-l,walk:o,air:a,sway:r,swing:n,slopeForward:e,slopeRight:t}}function yn(i,e,{hips:t,walk:a,air:o,slopeForward:s,slopeRight:r}){let n=(i+(e===1?.5:0))%1,l=Math.max(0,2*n-1),c=Math.sin(Math.PI*l),u=(.25-n+l*l*(3-2*l))*Es*a-e*.18*o,d=u*s+e*Oo*r,p=t-Fs-d-.16*c*c*a-(.17-e*.07)*o,g=Math.acos(Math.min(1,Math.hypot(p,u)/(2*ja))),m=Math.atan2(u,p)+g,y=-2*g,S=Math.atan(s)-m-y-.34*c*c*a-.3*o;return{hip:m,knee:y,ankle:S}}var Je=globalThis.THREE;function qr(i,e,t,a){let o=new Je.BoxGeometry(1,1,1,5,5,5),{position:s,normal:r}=o.attributes,n=new Je.Vector3(i/2-a,e/2-a,t/2-a),l=new Je.Vector3;for(let c=0;c<s.count;c++){l.fromBufferAttribute(s,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),r.setXYZ(c,l.x,l.y,l.z),s.setXYZ(c,n.x*h+a*l.x,n.y*u+a*l.y,n.z*d+a*l.z)}return o}function Wr(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new Je.CanvasTexture(i);return t.colorSpace=Je.SRGBColorSpace,t}function bn(i){let e=new Je.Group;e.scale.setScalar(.001),e.name="astronaut";let t=ln(),a=Wr(),o=(R,I,G,F)=>new Je.MeshStandardMaterial({color:R,roughness:I,metalness:G,...F}),s=o(16776434,.84,0,{...t,normalScale:new Je.Vector2(.68,.68)}),r=o(16119802,.32,.22),n=o(16736798,.42,.16),l=o(2634564,.76,.06,t),c=o(7767704,.34,.68),h=o(1383465,.64,.04),u=new Je.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=o(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function p(R,I,G,F,E){return I.position.set(G,F,E),R.add(I),I}let g=(R,I,G,F)=>p(R,new Je.Group,I,G,F);function m(R,I,G,F,E,B){let z=new Je.Mesh(G,I);return z.castShadow=!0,z.receiveShadow=!0,p(R,z,F,E,B)}let y=(R,I,G,F,E,B,z,K,J)=>m(R,I,qr(B,z,K,J),G,F,E);function S(R,I,G,F,E,B,z,K){let J=m(R,I,new Je.SphereGeometry(1,24,16),G,F,E);return J.scale.set(B,z,K),J}let x=(R,I,G,F,E)=>m(R,I,new Je.CylinderGeometry(F,F,E,24),0,G,0);function M(R,I,G){let F=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([E,B])=>new Je.Vector2(E*G,-B*I));m(R,s,new Je.LatheGeometry(F,20),0,0,0)}let f=p(e,new Je.Mesh(new Je.PlaneGeometry(1.18,.9),new Je.MeshBasicMaterial({map:i.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);f.rotation.x=-Math.PI/2;let C=g(e,0,0,0);y(C,l,0,.015,0,.43,.25,.32,.11);let T=g(C,0,.055,0);y(T,s,0,.25,0,.466,.55,.36,.134),y(T,h,0,.033,0,.47,.09,.37,.04),y(T,c,0,.033,-.181,.14,.074,.04,.016),y(T,r,0,.387,-.014,.51,.264,.37,.102),y(T,l,0,.32,-.202,.287,.19,.081,.032),y(T,n,0,.357,-.244,.237,.065,.02,.009),y(T,d,.05,.29,-.244,.117,.021,.014,.006),x(T,l,.523,.184,.067),x(T,c,.561,.193,.033);let v=g(T,0,.716,-.015);S(v,r,0,0,0,.203,.206,.21);for(let[R,I,G,F]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])m(v,R,new Je.SphereGeometry(I,36,22,1.5*Math.PI-G,2*G,Math.PI/2-F,2*F),0,0,0);y(v,c,0,-.024,.198,.14,.065,.028,.012),y(v,d,0,-.024,.214,.091,.016,.008,.003);let A=g(T,0,.284,.237);y(A,l,0,0,-.03,.42,.55,.17,.057),y(A,r,0,.013,.054,.36,.51,.181,.048),y(A,c,0,.056,.145,.302,.325,.021,.01),m(A,o(16777215,.49,.13,{map:a}),new Je.PlaneGeometry(.28,.3),0,.056,.157),y(A,h,0,-.163,.144,.29,.07,.028,.012),y(A,d,.055,-.163,.16,.124,.018,.008,.003);let w=[];for(let R of[-1,1]){let I=g(v,R*.192,-.012,0);I.rotation.z=-R*Math.PI/2,x(I,h,0,.082,.045),x(I,r,.027,.066,.032),x(I,n,.045,.039,.009);let G=g(A,R*.198,0,.014);m(G,c,new Je.CapsuleGeometry(.053,.302,6,16),0,0,0),x(G,n,.088,.055,.065),x(G,h,-.103,.056,.037);let F=new Je.CatmullRomCurve3([new Je.Vector3(R*.193,.14,.25),new Je.Vector3(R*.245,.015,.21),new Je.Vector3(R*.244,.003,-.054),new Je.Vector3(R*.133,.18,-.173)]);m(T,c,new Je.TubeGeometry(F,18,.022,8),0,0,0),S(T,n,R*.133,.18,-.173,.041,.041,.036);let E=g(C,R*Oo,0,0);M(E,ja,.12),y(E,r,R*.101,-.21,.008,.058,.167,.153,.024),x(E,n,-.3,.11,.044);let B=g(E,0,-ja,0);S(B,l,0,0,0,.104,.124,.106),y(B,c,0,0,-.086,.172,.161,.084,.04),M(B,ja,.108),x(B,c,-.294,.101,.049);let z=g(B,0,-ja,0);x(z,l,.035,.098,.16),y(z,h,0,-Fs+.032,-.046,.213,.064,.343,.025),y(z,r,0,-.014,-.042,.205,.132,.31,.061),y(z,c,0,-.034,-.165,.204,.077,.104,.035);let K=g(T,R*.288,.424,0);M(K,.312,.095),S(K,r,0,0,0,.109,.112,.12),x(K,n,-.097,.099,.055);let J=g(K,0,-.312,0);S(J,l,0,0,0,.081,.091,.084),M(J,.25,.089),x(J,c,-.21,.082,.054),x(J,n,-.25,.076,.033);let Z=g(J,0,-.272,0);S(Z,h,0,-.069,0,.065,.102,.077),S(Z,r,R*.027,-.04,0,.052,.073,.071),S(Z,l,-R*.042,-.058,-.057,.031,.056,.033),w.push({side:R,hip:E,knee:B,ankle:z,shoulder:K,elbow:J,wrist:Z})}function k(R,I){let F=(1-Math.min(1,R.height/.28))/Math.max(.94,I.y),E=gn(R,Je.MathUtils.clamp(I.z*F,-.35,.35),Je.MathUtils.clamp(-I.x*F,-.35,.35)),{hips:B,walk:z,air:K,sway:J,swing:Z}=E,$=Math.sin(R.time*2.3)*(1-z);f.material.opacity=1/(1+2*R.height),f.quaternion.setFromUnitVectors(new Je.Vector3(0,0,1),I),C.position.set(.027*J,B+R.height,0),T.position.y=.055+.006*$,T.rotation.set(-.045-.104*z-.15*R.landing,.14*Z,.047*J),v.rotation.set(-T.rotation.x*.74+.023*$,-.1*Z,-.035*J);for(let{side:de,hip:V,knee:ge,ankle:me,shoulder:he,elbow:Re,wrist:nt}of w){let ut=yn(R.phase,de,E);V.rotation.x=ut.hip,ge.rotation.x=ut.knee,me.rotation.x=ut.ankle,me.rotation.z=Math.atan(E.slopeRight),he.rotation.set(-.14+de*(.47*Z+.38*K),0,de*(.1+.4*K+.065*z+.015*$)),Re.rotation.x=.33+.28*z+.17*de*Z+.32*K,nt.rotation.x=-.14+.09*de*J}}function L(){let R=new Set;e.traverse(I=>{I.isMesh&&(I.geometry.dispose(),R.add(I.material))});for(let I of R)I.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:k,dispose:L}}var it=globalThis.THREE;function Ho(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function fa(i,e,{repeat:t=!0,anisotropy:a=8}={}){let o=new it.CanvasTexture(i);return o.wrapS=o.wrapT=t?it.RepeatWrapping:it.ClampToEdgeWrapping,o.colorSpace=e?it.SRGBColorSpace:it.NoColorSpace,o.anisotropy=a,o.generateMipmaps=!0,o.minFilter=it.LinearMipmapLinearFilter,o.magFilter=it.LinearFilter,o.needsUpdate=!0,o}function co(i,e,t,a,o=!0){let s=Math.floor(e*.9);for(let r=0;r<s;r++){let n=t()*e,l=t()*e,c=24+t()*(e*.28),h=t()>.5?255:0;i.fillStyle=`rgba(${h},${h},${h},${a*t()})`,o?(i.fillRect(n,l,c,1),n+c>e&&i.fillRect(n-e,l,c,1)):(i.fillRect(l,n,1,c),n+c>e&&i.fillRect(l,n-e,1,c))}}function Na(i,e,t,a,o){for(let s=0;s<a;s++){let r=t()>.5?255:0;i.fillStyle=`rgba(${r},${r},${r},${o*t()})`,i.fillRect(t()*e,t()*e,1+t()*1.5,1+t()*1.5)}}function Mn(i,e,t,a,o,s,r,{seamW:n=3,chamfer:l=7,shade:c=.48,roughGroove:h="#c8c8c8"}={}){e.fillStyle="#b0b0b0",e.fillRect(a+n,o+n,s-n*2,r-n*2),e.fillStyle="#cfcfcf",e.fillRect(a+l,o+l,s-l*2,r-l*2),e.fillStyle="#181818",e.fillRect(a,o,s,n),e.fillRect(a,o,n,r),e.fillRect(a+s-n,o,n,r),e.fillRect(a,o+r-n,s,n),i.fillStyle=`rgba(8,12,18,${c})`,i.fillRect(a,o,s,n),i.fillRect(a,o,n,r),i.fillRect(a+s-n,o,n,r),i.fillRect(a,o+r-n,s,n),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(a+n,o+n,s-n*2,2),i.fillRect(a+n,o+n,2,r-n*2),i.fillStyle="rgba(0,0,0,0.12)",i.fillRect(a+n,o+r-n-2,s-n*2,2),i.fillRect(a+s-n-2,o+n,2,r-n*2),t.fillStyle=h,t.fillRect(a,o,s,n+2),t.fillRect(a,o,n+2,r),t.fillRect(a+s-n-2,o,n+2,r),t.fillRect(a,o+r-n-2,s,n+2)}function wn(i,e,t,a,o){i.fillStyle="rgba(18,22,28,0.55)",i.beginPath(),i.arc(a,o,3.6,0,Math.PI*2),i.fill(),i.fillStyle="rgba(205,214,224,0.55)",i.beginPath(),i.arc(a-.5,o-.5,2.2,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(20,26,32,0.55)",i.lineWidth=1,i.beginPath(),i.moveTo(a-1.6,o),i.lineTo(a+1.6,o),i.stroke(),e.fillStyle="#555555",e.beginPath(),e.arc(a,o,4,0,Math.PI*2),e.fill(),e.fillStyle="#dfdfdf",e.beginPath(),e.arc(a,o,2.2,0,Math.PI*2),e.fill(),t.fillStyle="#505050",t.beginPath(),t.arc(a,o,3.2,0,Math.PI*2),t.fill()}function zs({seed:i,base:e,roughBase:t="#8a8a8a",accent:a="#4aa8d8",vents:o=!0,acoustic:s=!1,wear:r=.35,normalStrength:n=2.2}){let h=Ho(i),[u,d]=we(512),[p,g]=we(512),[m,y]=we(512);d.fillStyle=e,d.fillRect(0,0,512,512),g.fillStyle="#a0a0a0",g.fillRect(0,0,512,512),y.fillStyle=t,y.fillRect(0,0,512,512);for(let S=0;S<2;S++)for(let x=0;x<2;x++){let M=x*256,f=S*256,C=(h()-.5)*.08;d.fillStyle=C>0?`rgba(255,255,255,${C})`:`rgba(0,0,0,${-C})`,d.fillRect(M,f,256,256);let T=Math.round(125+(h()-.5)*26);if(y.fillStyle=`rgb(${T},${T},${T})`,y.fillRect(M+4,f+4,248,248),Mn(d,g,y,M,f,256,256,{seamW:3,chamfer:8,shade:.52}),(x+S)%2===1){let w=f+Math.round(158.72);g.fillStyle="#3a3a3a",g.fillRect(M+10,w,236,2),d.fillStyle="rgba(0,0,0,0.28)",d.fillRect(M+10,w,236,2),d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(M+10,w+2,236,1)}let v=18;for(let[w,k]of[[v,v],[256-v,v],[v,256-v],[256-v,256-v]])wn(d,g,y,M+w,f+k);let A=(x*2+S+i%4)%4;if(o&&A===0){let w=M+48,k=160;d.fillStyle="rgba(10,14,20,0.25)",d.fillRect(w-6,f+74,k+12,108),g.fillStyle="#888888",g.fillRect(w-6,f+74,k+12,108);for(let L=0;L<8;L++){let R=f+82+L*12;g.fillStyle="#181818",g.fillRect(w,R,k,5),g.fillStyle="#d8d8d8",g.fillRect(w,R+5,k,3),d.fillStyle="rgba(6,9,14,0.82)",d.fillRect(w,R,k,5),d.fillStyle="rgba(255,255,255,0.09)",d.fillRect(w,R+5,k,2)}}else if(s&&A===1){let w=M+36,k=f+44,L=184,R=168;d.strokeStyle="rgba(0,0,0,0.22)",d.lineWidth=1.5,d.strokeRect(w,k,L,R),d.fillStyle="rgba(12,18,24,0.28)",g.fillStyle="#686868";for(let I=k+8;I<k+R-4;I+=8)for(let G=w+8;G<w+L-4;G+=8)d.fillRect(G,I,2,2),g.fillRect(G,I,2,2)}else if(A===2){let w=M+81.92,k=f+256*.44,L=256*.36;g.fillStyle="#484848",g.fillRect(w,k,L,14),g.fillStyle="#e0e0e0",g.fillRect(w+4,k+4,L-8,6),d.fillStyle="rgba(12,16,22,0.55)",d.fillRect(w,k,L,14),d.fillStyle="rgba(180,192,204,0.38)",d.fillRect(w+4,k+4,L-8,5),d.fillStyle=a,d.globalAlpha=.72,d.fillRect(w,k+24,34,4),d.fillStyle="rgba(210,220,232,0.4)",d.fillRect(w+40,k+24,18,4),d.globalAlpha=1}else A===3&&r>.4&&(d.fillStyle="rgba(225,170,65,0.48)",d.fillRect(M+22,f+256-32,28,5),d.fillStyle="rgba(200,210,220,0.28)",d.fillRect(M+56,f+256-32,14,5),d.fillRect(M+74,f+256-32,8,5))}co(d,512,h,.032),co(g,512,h,.04),co(y,512,h,.06),Na(d,512,h,700*r,.08),Na(y,512,h,1200*r,.18);for(let S=0;S<18;S++){let x=h()*512,M=(h()>.5?1:0)*256,f=24+h()*34,C=d.createLinearGradient(0,M,0,M+f);C.addColorStop(0,`rgba(0,0,0,${.08*r*h()})`),C.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=C,d.fillRect(x,M,6+h()*18,f)}return{map:fa(u,!0),normal:fa(ca(p,n),!1),rough:fa(m,!1)}}function Kr(){let t=Ho(99),[a,o]=we(512),[s,r]=we(512),[n,l]=we(512);o.fillStyle="#2b323c",o.fillRect(0,0,512,512),r.fillStyle="#8a8a8a",r.fillRect(0,0,512,512),l.fillStyle="#888888",l.fillRect(0,0,512,512);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=h*256,d=c*256;Mn(o,r,l,u,d,256,256,{seamW:4,chamfer:10,shade:.72,roughGroove:"#dcdcdc"});let p=22;o.fillStyle="rgba(18,22,28,0.42)",o.fillRect(u+p,d+p,256-p*2,256-p*2),r.fillStyle="#767676",r.fillRect(u+p,d+p,256-p*2,256-p*2),l.fillStyle="#9c9c9c",l.fillRect(u+p,d+p,256-p*2,256-p*2);let g=(h+c)%2===0,m=12;for(let y=d+p+6;y<d+256-p-6;y+=m)for(let S=u+p+6;S<u+256-p-6;S+=m){let x=g?8:3,M=g?3:8;r.fillStyle="#d4d4d4",r.fillRect(S,y,x,M),o.fillStyle="rgba(128,142,158,0.22)",o.fillRect(S,y,x,M),l.fillStyle="#626262",l.fillRect(S,y,x,M)}for(let[y,S]of[[14,14],[242,14],[14,242],[242,242]])wn(o,r,l,u+y,d+S)}return co(o,512,t,.035),co(l,512,t,.08,!1),Na(o,512,t,1400,.07),Na(l,512,t,1800,.16),{map:fa(a,!0),normal:fa(ca(s,2),!1),rough:fa(n,!1)}}function jr(){let e=Ho(404),[t,a]=we(256),[o,s]=we(256),[r,n]=we(256);a.fillStyle="#323c4a",a.fillRect(0,0,256,256),s.fillStyle="#989898",s.fillRect(0,0,256,256),n.fillStyle="#909090",n.fillRect(0,0,256,256);let l=32;for(let c=0;c<256;c+=l){let h=s.createLinearGradient(0,c,0,c+l);h.addColorStop(0,"#383838"),h.addColorStop(.18,"#c2c2c2"),h.addColorStop(.5,"#e0e0e0"),h.addColorStop(.82,"#c2c2c2"),h.addColorStop(1,"#383838"),s.fillStyle=h,s.fillRect(0,c,256,l);let u=a.createLinearGradient(0,c,0,c+l);u.addColorStop(0,"rgba(0,0,0,0.34)"),u.addColorStop(.22,"rgba(255,255,255,0.05)"),u.addColorStop(.5,"rgba(255,255,255,0.08)"),u.addColorStop(.85,"rgba(0,0,0,0.08)"),u.addColorStop(1,"rgba(0,0,0,0.34)"),a.fillStyle=u,a.fillRect(0,c,256,l),a.fillStyle="rgba(180,195,212,0.28)";for(let d=2;d<256;d+=8)a.fillRect(d,c+2,4,1)}return Na(a,256,e,2200,.06),Na(s,256,e,2600,.12),Na(n,256,e,2e3,.15),{map:fa(t,!0,{anisotropy:4}),normal:fa(ca(o,1.8),!1,{anisotropy:4}),rough:fa(r,!1,{anisotropy:4})}}function Yr(){let[t,a]=we(512);t.height=128;let o=Ho(712);a.fillStyle="#262d36",a.fillRect(0,0,512,128),a.save(),a.beginPath(),a.rect(14,18,484,92),a.clip(),a.fillStyle="#1b2027",a.fillRect(14,18,484,92),a.fillStyle="#c88d32";for(let s=-4;s<24;s++)a.beginPath(),a.moveTo(s*34,128),a.lineTo(s*34+17,128),a.lineTo(s*34+54,0),a.lineTo(s*34+37,0),a.closePath(),a.fill();a.restore(),a.strokeStyle="#5c6876",a.lineWidth=4,a.strokeRect(4,4,504,120);for(let s=0;s<350;s++)a.fillStyle=`rgba(38,45,54,${.15+o()*.35})`,a.fillRect(o()*512,o()*128,2+o()*14,1+o()*3);return fa(t,!0,{repeat:!1,anisotropy:4})}var Ga={vessel:0,nav:1,engineering:2,quarters:3,hydro:4,airlock:5,bridge:6,caution:7};function Xr(){let[r,n]=we(1024);return r.height=512,[{title:"USV APHELION-01",sub:"DEEP SPACE EXPLORATION VESSEL \xB7 DECK A",accent:"#62c8eb",code:"01"},{title:"ASTROMETRICS",sub:"STAR NAVIGATION \xB7 ORBITAL TELEMETRY",accent:"#62c8eb",code:"02"},{title:"ENGINEERING BAY",sub:"FUSION CORE \xB7 SHIP CONFIGURATION",accent:"#e5a04d",code:"03"},{title:"CREW BERTHING",sub:"HABITATION PODS \xB7 DECK A PORT",accent:"#9fb8cf",code:"04"},{title:"HYDROPONICS",sub:"CLOSED-LOOP LIFE SUPPORT \xB7 O2",accent:"#6ad18c",code:"05"},{title:"AFT AIRLOCK",sub:"PRESSURE BULKHEAD \xB7 EVA ACCESS",accent:"#e5a04d",code:"06"},{title:"FLIGHT DECK",sub:"COMMAND & HELM OPERATIONS",accent:"#62c8eb",code:"00"},{title:"AIRLOCK CHAMBER",sub:"VERIFY EXTERIOR PRESSURE BEFORE EVA",accent:"#e5a04d",code:"!"}].forEach((c,h)=>{let u=h%2,d=Math.floor(h/2),p=u*512,g=d*128,m=8,y=512-m*2,S=128-m*2,x=n.createLinearGradient(p,g,p,g+128);x.addColorStop(0,"#1c232d"),x.addColorStop(.5,"#151b23"),x.addColorStop(1,"#10151c"),n.fillStyle=x,n.fillRect(p+m,g+m,y,S),n.strokeStyle="rgba(180,198,218,0.34)",n.lineWidth=2,n.strokeRect(p+m+2,g+m+2,y-4,S-4),n.fillStyle=c.accent,n.fillRect(p+m+14,g+m+18,6,S-36),n.fillStyle="rgba(255,255,255,0.06)",n.fillRect(p+m+28,g+m+18,52,S-36),n.fillStyle=c.accent,n.font='700 26px Oxanium, "JetBrains Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(c.code,p+m+54,g+128*.5),n.textAlign="left",n.fillStyle="#e6eef6",n.font='700 32px Oxanium, "JetBrains Mono", monospace',n.fillText(c.title,p+m+98,g+128*.39),n.fillStyle="rgba(176,196,216,0.78)",n.font='500 15px "JetBrains Mono", monospace',n.fillText(c.sub,p+m+98,g+128*.69),n.fillStyle="rgba(190,206,222,0.45)";for(let[M,f]of[[10,10],[y-10,10],[10,S-10],[y-10,S-10]])n.beginPath(),n.arc(p+m+M,g+m+f,2.5,0,Math.PI*2),n.fill()}),fa(r,!0,{repeat:!1,anisotropy:8})}function Qr(){let[i,e]=we(256);i.height=8,e.fillStyle="#7a7a7a",e.fillRect(0,0,256,8);let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(.88,"rgba(255,255,255,0.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,8);let a=new it.CanvasTexture(i);return a.wrapS=a.wrapT=it.RepeatWrapping,a.colorSpace=it.SRGBColorSpace,a.generateMipmaps=!1,a.minFilter=it.LinearFilter,a.magFilter=it.LinearFilter,a}function Zr(i){let e=new it.Scene,t=new it.Mesh(new it.BoxGeometry(16,7,30),new it.MeshBasicMaterial({color:2502201,side:it.BackSide}));e.add(t);let a=new it.Mesh(new it.PlaneGeometry(16,30),new it.MeshBasicMaterial({color:1053723,side:it.DoubleSide}));a.rotation.x=-Math.PI/2,a.position.y=-3.45,e.add(a);let o=(n,l,c,h,u,d,p,g=0,m=0)=>{let y=new it.Mesh(new it.PlaneGeometry(n,l),new it.MeshBasicMaterial({color:new it.Color(c).multiplyScalar(h),side:it.DoubleSide,toneMapped:!1}));y.position.set(u,d,p),y.rotation.set(g,m,0),e.add(y)};for(let n=-2;n<=2;n++)o(4.2,1.3,16773856,5.2,0,3.42,n*5.2,Math.PI/2);o(7.5,2.8,12115199,2.8,0,.5,-14.8,0,0),o(5.5,2,11064568,2.2,7.9,.7,-3.5,0,Math.PI/2),o(5.5,2,11064568,1.8,-7.9,.7,-3.5,0,Math.PI/2),o(4,1.6,16765604,2.4,0,1.4,14.8,0,0),o(2.6,2.6,5691647,2.6,0,-1.6,-4,Math.PI/2);let s=new it.PMREMGenerator(i),r=s.fromScene(e,.035);return s.dispose(),e.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()}),r}function xn(i){let e=zs({seed:7,base:"#c8cfd8",roughBase:"#969696",accent:"#4aa8d8",vents:!1,acoustic:!0,wear:.28,normalStrength:1.9}),t=zs({seed:21,base:"#404a56",roughBase:"#7a7a7a",accent:"#e29a42",vents:!0,acoustic:!1,wear:.52,normalStrength:2.3}),a=zs({seed:33,base:"#bcc4ce",roughBase:"#9a9a9a",accent:"#62b4d8",vents:!1,acoustic:!0,wear:.2,normalStrength:1.6}),o=Kr(),s=jr(),r=Yr(),n=Xr(),l=Qr(),c=Zr(i),h=[e,t,a,o,s];return{wallLight:e,wallDark:t,ceiling:a,floor:o,upholstery:s,hazardPlate:r,plaqueAtlas:n,flowCyan:l,env:c.texture,dispose(){for(let u of h)for(let d of Object.keys(u))u[d].dispose();r.dispose(),n.dispose(),l.dispose(),c.dispose()}}}var P=globalThis.THREE,Q=-1.5,Se=1.8,Jr=1.68,el=.34,_s=2.7,Ya=-9,sa=8,$o=-5.5,Jt=3.8,Uo=2.6,kn=[[-Uo,Ya],[Uo,Ya],[Jt,$o],[Jt,sa],[-Jt,sa],[-Jt,$o]],ha={x:0,z:-3},Sn=Q+1.24,tl=new P.Vector3(0,Q+1.44,-.52),Cn=-.12,Ma=.36,Ds=Q+1.02,Tn=0,ho=1,Ns={terrestrial:4891647,volcanic:16738874,gas_giant:15254666,ringed_ice_giant:9427199,emerald_jungle:5693583,cryogenic:12577023,barren_crater:12103069},al=[{type:"circle",x:ha.x,z:ha.z,r:1.62},{type:"circle",x:0,z:-.35,r:.44},{type:"box",x0:-2.55,x1:2.55,z0:-9,z1:-7.95},{type:"circle",x:-1.45,z:-7.25,r:.44},{type:"circle",x:1.45,z:-7.25,r:.44},{type:"circle",x:-3.08,z:1,r:.8},{type:"box",x0:-3.8,x1:-2.85,z0:2.05,z1:3.55},{type:"box",x0:2.75,x1:3.8,z0:-.45,z1:2.3},{type:"box",x0:-3.8,x1:-2.62,z0:4.2,z1:7.45},{type:"box",x0:2.6,x1:3.8,z0:4.2,z1:7.45},{type:"box",x0:-3.8,x1:-1.25,z0:7.35,z1:8},{type:"box",x0:1.25,x1:3.8,z0:7.35,z1:8}],ol=[{id:"helm",x:0,z:-.9,range:2.15,label:"Take the helm"},{id:"map",x:2.35,z:.9,range:1.95,label:"Open the star map"},{id:"hangar",x:-2.1,z:2.75,range:1.85,label:"Ship configuration"},{id:"airlock",x:0,z:6.7,range:1.95,label:"Airlock"}];function Pn(i,e=0,t=0,a=0){let o=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv;if(!o||!s||!r)return i;for(let n=0;n<o.count;n++){let l=Math.abs(s.getX(n)),c=Math.abs(s.getY(n)),h=Math.abs(s.getZ(n)),u=o.getX(n)+e,d=o.getY(n)+t,p=o.getZ(n)+a;l>=c&&l>=h?r.setXY(n,p*.5,d*.5):c>=h?r.setXY(n,u*.5,p*.5):r.setXY(n,u*.5,d*.5)}return i}function sl(i=[]){let e=new P.Shape;kn.forEach(([t,a],o)=>o?e.lineTo(t,-a):e.moveTo(t,-a));for(let[t,a,o,s]of i){let r=new P.Path;r.moveTo(t,-o),r.lineTo(t,-s),r.lineTo(a,-s),r.lineTo(a,-o),r.closePath(),e.holes.push(r)}return e}function An(i,e,t){let a=new P.ExtrudeGeometry(sl(i),{depth:e,bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,t,0);let o=a.attributes.uv;for(let s=0;s<o.count;s++)o.setXY(s,o.getX(s)*.5,o.getY(s)*.5);return a}function il(i,e,t){let a=Math.min(t,i*.48,e*.48),o=new P.Shape,s=-i/2,r=-e/2;return o.moveTo(s+a,r),o.lineTo(s+i-a,r),o.quadraticCurveTo(s+i,r,s+i,r+a),o.lineTo(s+i,r+e-a),o.quadraticCurveTo(s+i,r+e,s+i-a,r+e),o.lineTo(s+a,r+e),o.quadraticCurveTo(s,r+e,s,r+e-a),o.lineTo(s,r+a),o.quadraticCurveTo(s,r,s+a,r),o}function Zt(i,e,t,a,o=.018){let s=new P.ExtrudeGeometry(il(i,e,a),{depth:Math.max(.002,t-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:4});return s.translate(0,0,-(t-o*2)/2),s}function nl(){let e=[],t=[],a=[];for(let s=0;s<=5;s++){let r=s/5,n=Math.sin(r*Math.PI)*.055*(1-r*.25),l=r*.34-r*r*.09,c=r*r*.22,h=Math.sin(r*Math.PI)*.012;if(e.push(-n,l,c,0,l+h,c-.006,n,l,c),t.push(0,r,.5,r,1,r),s<5){let u=s*3,d=u+3;a.push(u,u+1,d,u+1,d+1,d,u+1,u+2,d+1,u+2,d+2,d+1)}}let o=new P.BufferGeometry;return o.setAttribute("position",new P.Float32BufferAttribute(e,3)),o.setAttribute("uv",new P.Float32BufferAttribute(t,2)),o.setIndex(a),o.computeVertexNormals(),o}function rl(i,e,t){let a=new P.PlaneGeometry(i,e),o=2,s=4,r=t%o,n=Math.floor(t/o),l=r/o+.004,c=(r+1)/o-.004,h=1-n/s-.004,u=1-(n+1)/s+.004,d=a.attributes.uv;return d.setXY(0,l,h),d.setXY(1,c,h),d.setXY(2,l,u),d.setXY(3,c,u),a}function uo(i,e=.6,t={}){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new P.Color(i)},uOpacity:{value:e}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vP = position;
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime; uniform vec3 uColor; uniform float uOpacity;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        #include <logdepthbuf_fragment>
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.9);
        float scan = 0.5 + 0.5 * sin(vP.y * 65.0 - uTime * 2.4);
        float pulse = 0.95 + 0.05 * sin(uTime * 22.0 + vP.x * 7.0);
        vec3 c = uColor * (0.42 + 1.55 * f + 0.28 * scan) * pulse;
        gl_FragColor = vec4(c, uOpacity * (0.3 + f * 0.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1,side:P.DoubleSide,...t})}function ll(){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uA:{value:new P.Color(.28,.95,1.45)},uB:{value:new P.Color(1.4,.72,.24)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vP = position;
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime; uniform vec3 uA; uniform vec3 uB;
      varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main() {
        #include <logdepthbuf_fragment>
        float band = 0.5 + 0.5 * sin(vP.y * 7.5 - uTime * 2.8);
        float swirl = 0.5 + 0.5 * sin(vP.y * 28.0 + uTime * 4.5 + atan(vP.z, vP.x) * 3.0);
        float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.4);
        vec3 c = mix(uA, uB, smoothstep(0.58, 1.0, band)) * (0.45 + 0.55 * band + 0.25 * swirl) * (0.45 + f);
        gl_FragColor = vec4(c * 0.42, 0.62);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1})}var Rn=i=>i>=1e4?`${(i/1e3).toFixed(1)} km/s`:`${Math.round(i)} m/s`,Vs=i=>i>=1e6?`${(i/1e6).toFixed(2)} Mkm`:i>=1e3?`${(i/1e3).toFixed(1)} Mm`:`${i.toFixed(i<10?1:0)} km`,ea='"JetBrains Mono", monospace';function po(i,e,t,a){let o=document.createElement("canvas");o.width=i,o.height=e,t&&t(o.getContext("2d"),i,e);let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d"),n=new P.CanvasTexture(s);return n.colorSpace=P.SRGBColorSpace,n.generateMipmaps=!1,n.minFilter=P.LinearFilter,n.magFilter=P.LinearFilter,n.anisotropy=1,{material:new P.MeshBasicMaterial({map:n,toneMapped:!0}),texture:n,w:i,h:e,redraw(c,h){r.drawImage(o,0,0),a(r,i,e,c,h),n.needsUpdate=!0}}}function cl(i,e,t){let a=e/2,o=t/2;i.fillStyle="#061019",i.fillRect(0,0,e,t);let s=i.createRadialGradient(a,o,18,a,o,e*.5);s.addColorStop(0,"rgba(38,118,152,0.32)"),s.addColorStop(.65,"rgba(14,42,60,0.22)"),s.addColorStop(1,"rgba(4,12,20,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.strokeStyle="rgba(110,210,240,0.48)",i.lineWidth=1.5;for(let r of[240,214,152,92])i.beginPath(),i.arc(a,o,r,0,Math.PI*2),i.stroke();i.strokeStyle="rgba(110,210,240,0.2)",i.beginPath(),i.moveTo(a-240,o),i.lineTo(a+240,o),i.moveTo(a,o-240),i.lineTo(a,o+240),i.stroke(),i.strokeStyle="rgba(130,220,245,0.6)";for(let r=0;r<72;r++){let n=r/72*Math.PI*2,l=r%6===0?15:7;i.beginPath(),i.moveTo(a+Math.cos(n)*240,o+Math.sin(n)*240),i.lineTo(a+Math.cos(n)*(240-l),o+Math.sin(n)*(240-l)),i.stroke()}}function hl(i,e,t,a,o){let s=e/2,r=t/2,n=(l,c,h,u,d)=>{i.lineWidth=12,i.strokeStyle="rgba(50,90,112,0.4)",i.beginPath(),i.arc(s,r,190,l,c),i.stroke(),i.strokeStyle=u,i.beginPath(),i.arc(s,r,190,l,l+(c-l)*Math.max(.01,Math.min(1,h))),i.stroke();let p=(l+c)/2;i.save(),i.translate(s+Math.cos(p)*168,r+Math.sin(p)*168),i.rotate(p+Math.PI/2),i.fillStyle=u,i.font=`600 14px ${ea}`,i.textAlign="center",i.fillText(d,0,0),i.restore()};n(Math.PI*1.08,Math.PI*1.42,a.throttle,"#64dcff","THROTTLE"),n(Math.PI*1.58,Math.PI*1.92,a.fuelPct/100,"#7ae59f","FUEL"),n(Math.PI*.58,Math.PI*.92,Math.min(1,a.hullTempC/400),"#f2a64d","HULL TEMP"),i.textAlign="center",i.fillStyle="#dcf6ff",i.font=`700 28px ${ea}`,i.fillText(Rn(a.speedMs),s,t-106),i.font=`500 14px ${ea}`,i.fillStyle="rgba(160,218,236,0.85)",i.fillText(`ALT ${Vs(a.altitudeKm)}  \xB7  ${a.phase}`,s,t-82),i.fillText(`TGT ${a.targetName}  ${Vs(a.targetDistanceKm)}`,s,t-62),i.fillStyle=a.hyper?"#66e8ff":`rgba(242,188,108,${.65+.35*Math.sin(o*2.5)})`,i.fillText(a.hyper?"HYPERDRIVE ENGAGED":a.gear?"LANDING GEAR DEPLOYED":"FLIGHT SYSTEMS NOMINAL",s,64)}function dl(i,e,t){i.fillStyle="#07111a",i.fillRect(0,0,e,t),i.fillStyle="rgba(100,196,232,0.08)",i.fillRect(0,0,e,68),i.strokeStyle="rgba(110,198,230,0.42)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.strokeStyle="rgba(110,198,230,0.22)",i.beginPath(),i.moveTo(20,78),i.lineTo(e-20,78),i.moveTo(20,t-46),i.lineTo(e-20,t-46),i.stroke(),i.fillStyle="#86dcf7",i.font=`700 26px Oxanium, ${ea}`,i.textAlign="left",i.fillText("ASTROMETRICS \xB7 SYSTEM CHART",22,42)}function ul(i,e,t,a,o){i.textAlign="left",i.font=`500 14px ${ea}`,i.fillStyle="rgba(176,222,238,0.82)",i.fillText(`${a.systemName}  \xB7  SPECTRAL CLASS ${a.starClass}`,22,64),(a.bodies||[]).slice(0,6).forEach((r,n)=>{let l=108+n*32,c=r.id===a.targetId;c&&(i.fillStyle="rgba(74,186,224,0.2)",i.fillRect(18,l-20,e-36,27),i.fillStyle="#62d8ff",i.fillRect(18,l-20,4,27)),i.fillStyle=`#${r.color.toString(16).padStart(6,"0")}`,i.beginPath(),i.arc(36,l-6,6.5,0,Math.PI*2),i.fill(),i.fillStyle=c?"#ffffff":"#b8dfec",i.font=`${c?700:500} 17px ${ea}`,i.fillText(r.name,54,l),c&&(i.textAlign="right",i.fillStyle="#f2b86d",i.font=`600 14px ${ea}`,i.fillText("LOCKED TGT",e-26,l),i.textAlign="left")}),i.fillStyle=`rgba(244,194,116,${.65+.35*Math.sin(o*2.5)})`,i.font=`600 15px ${ea}`,i.fillText("PRESS [F]  \xB7  OPEN INTERACTIVE STAR MAP",22,t-20)}function pl(i,e,t){i.fillStyle="#0b1116",i.fillRect(0,0,e,t),i.fillStyle="rgba(235,164,74,0.1)",i.fillRect(0,0,e,50),i.strokeStyle="rgba(235,164,74,0.45)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.fillStyle="#f2b86d",i.font=`700 22px Oxanium, ${ea}`,i.textAlign="left",i.fillText("ENGINEERING \xB7 PROPULSION",22,36)}function ml(i,e,t,a,o){let s=(n,l,c,h,u)=>{i.textAlign="left",i.font=`500 13px ${ea}`,i.fillStyle="rgba(220,230,238,0.85)",i.fillText(l,22,n),i.textAlign="right",i.fillStyle=h,i.fillText(u,e-22,n),i.fillStyle="rgba(255,255,255,0.09)",i.fillRect(22,n+6,e-44,12),i.fillStyle=h,i.fillRect(22,n+6,(e-44)*Math.max(0,Math.min(1,c)),12)},r=.85+.04*Math.sin(o*1.5)+.02*Math.sin(o*4.3);s(76,"FUSION REACTOR OUTPUT",r,"#f2b155",`${Math.round(r*100)}%`),s(118,"PROPELLANT RESERVE",a.fuelPct/100,"#6de096",`${Math.round(a.fuelPct)}%`),s(160,"THERMAL SHIELD LOAD",Math.min(1,a.hullTempC/400),"#eb7b5c",`${Math.round(a.hullTempC)}\xB0C`),i.textAlign="left",i.fillStyle="rgba(130,218,244,0.9)",i.font=`600 14px ${ea}`,i.fillText("PRESS [F]  \xB7  OPEN SHIP CONFIGURATION",22,t-20)}function fl(i,e,t){let a=e/2,o=t/2,s=t*.42;i.fillStyle="#061218",i.fillRect(0,0,e,t),i.strokeStyle="rgba(92,216,196,0.34)",i.lineWidth=1.5;for(let r of[.25,.5,.75,1])i.beginPath(),i.arc(a,o,r*s,0,Math.PI*2),i.stroke();i.beginPath(),i.moveTo(a-s,o),i.lineTo(a+s,o),i.moveTo(a,o-s),i.lineTo(a,o+s),i.stroke(),i.fillStyle="rgba(120,224,206,0.75)",i.font=`600 13px ${ea}`,i.textAlign="left",i.fillText("PROXIMITY LIDAR",16,26)}function vl(i,e,t,a,o){let s=e/2,r=t/2,n=t*.42,l=o*1.4;for(let c=0;c<6;c++){let h=l-c*.11,u=h-.12;i.fillStyle=`rgba(92,235,204,${.26*(1-c/6)})`,i.beginPath(),i.moveTo(s,r),i.arc(s,r,n,u,h),i.closePath(),i.fill()}i.strokeStyle="rgba(140,255,228,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(s,r),i.lineTo(s+Math.cos(l)*n,r+Math.sin(l)*n),i.stroke(),i.fillStyle="#c8fff2";for(let c=0;c<5;c++){let h=c*1.37+.4,u=(.28+.52*(c*.37%1))*n;i.beginPath(),i.arc(s+Math.cos(h)*u,r+Math.sin(h)*u,3,0,Math.PI*2),i.fill()}}function gl(i,e,t){i.fillStyle="#071019",i.fillRect(0,0,e,t),i.strokeStyle="rgba(100,192,226,0.16)",i.lineWidth=1;for(let a=24;a<e;a+=32)i.beginPath(),i.moveTo(a,12),i.lineTo(a,t-60),i.stroke();for(let a=24;a<t-60;a+=28)i.beginPath(),i.moveTo(12,a),i.lineTo(e-12,a),i.stroke();i.fillStyle="rgba(130,214,240,0.75)",i.font=`600 13px ${ea}`,i.textAlign="left",i.fillText("ORBITAL TELEMETRY",16,24)}function yl(i,e,t,a,o){i.strokeStyle="rgba(242,180,86,0.92)",i.lineWidth=2.2,i.beginPath();for(let s=14;s<e-14;s+=6){let r=t*.42+Math.sin(s*.045+o*2.2)*20+Math.sin(s*.14-o*4.5)*7;s===14?i.moveTo(s,r):i.lineTo(s,r)}i.stroke(),i.strokeStyle="rgba(104,218,248,0.92)",i.beginPath();for(let s=14;s<e-14;s+=6){let r=t*.42+Math.sin(s*.07-o*1.7)*13+Math.cos(s*.2+o*2.8)*5;s===14?i.moveTo(s,r):i.lineTo(s,r)}i.stroke(),i.fillStyle="#dcf6ff",i.font=`700 22px ${ea}`,i.textAlign="left",i.fillText(Rn(a.speedMs),16,t-34),i.font=`500 13px ${ea}`,i.fillStyle="rgba(154,216,236,0.82)",i.fillText(`ALT ${Vs(a.altitudeKm)}  \xB7  THR ${Math.round(a.throttle*100)}%`,16,t-14)}var qo=class{constructor(e,{shadows:t=!0}={}){this.renderer=e,this.scene=new P.Scene,this.camera=new P.PerspectiveCamera(70,16/9,.05,80),this._camFov=70,this._camAspect=16/9,this.visible=!1,this.time=0,this.pos=new P.Vector2(0,1.2),this.vel=new P.Vector2,this.yaw=0,this.pitch=0,this.bobPhase=0,this.helm=!1,this.helmT=0,this.speed=0,this.screenClock=0,this.screenCursor=0,this.status={speedMs:0,altitudeKm:0,throttle:.5,fuelPct:100,hullTempC:22,phase:"ORBIT",targetName:"\u2014",targetDistanceKm:0,systemName:"\u2014",starClass:"G",gear:!1,hyper:!1,bodies:[],targetId:""},this.tex=xn(e),this.flow=this.tex.flowCyan,this.staticHoloMats=[],this.dynamicHoloMats=[],this.spinners=[],this.screens=[],this.disposables=[],this.flowMats={},this.shadows=!1,this.holoDots=new Map,this.holoSystemKey=null,this.scene.environment=this.tex.env,this.scene.environmentIntensity=.72,this.scene.fog=new P.FogExp2(725016,.008),this.buildMaterials(),this.buildLights(),this.buildShell(),this.buildBridge(),this.buildHoloTable(),this.buildReactor(),this.buildNavTerminal(),this.buildQuarters(),this.buildGarden(),this.buildRear(),this.buildDecor(),this.mergeStatic(),this.assignLayers(),this.freezeStatic(),this.buildDepthResetPass();for(let a of this.screens)a.redraw(this.status,0)}buildDepthResetPass(){this._depthResetScene=new P.Scene,this._depthResetCam=new P.OrthographicCamera(-1,1,1,-1,0,1);let e=new P.BufferGeometry;e.setAttribute("position",new P.Float32BufferAttribute([-1,-1,1,3,-1,1,-1,3,1],3));let t=new P.ShaderMaterial({vertexShader:"void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }",colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:P.AlwaysDepth}),a=new P.Mesh(e,t);a.frustumCulled=!1,this._depthResetScene.add(a),this.disposables.push(e,t)}mergeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set([...Object.values(this.m),...Object.values(this.flowMats)]);e.delete(this.m.redGlow),e.delete(this.m.greenGlow);let t=new Set(this.spinners.map(s=>s.obj));t.add(this.holo),this.airlockLamp&&t.add(this.airlockLamp);let a=s=>{for(let r=s;r;r=r.parent)if(t.has(r))return!0;return!1},o=new Map;this.scene.traverse(s=>{!s.isMesh||!e.has(s.material)||s.material.transparent||a(s)||(o.has(s.material)||o.set(s.material,[]),o.get(s.material).push(s))});for(let[s,r]of o){if(r.length<2)continue;let n=0,l=0,c=[];for(let x of r){let M=x.geometry.clone();M.applyMatrix4(x.matrixWorld);let f=M.attributes.position;if(!f){M.dispose();continue}M.attributes.normal||M.computeVertexNormals();let C=f.count,T=M.index,v=T?T.count:C;c.push({g:M,vCount:C,iCount:v,idxAttr:T}),n+=C,l+=v}let h=new Float32Array(n*3),u=new Float32Array(n*3),d=new Float32Array(n*2),p=n>65535?new Uint32Array(l):new Uint16Array(l),g=0,m=0;for(let{g:x,vCount:M,iCount:f,idxAttr:C}of c){if(h.set(x.attributes.position.array,g*3),u.set(x.attributes.normal.array,g*3),x.attributes.uv&&d.set(x.attributes.uv.array,g*2),C){let T=C.array;for(let v=0;v<f;v++)p[m+v]=T[v]+g}else for(let T=0;T<f;T++)p[m+T]=g+T;g+=M,m+=f,x.dispose()}let y=new P.BufferGeometry;y.setAttribute("position",new P.BufferAttribute(h,3)),y.setAttribute("normal",new P.BufferAttribute(u,3)),y.setAttribute("uv",new P.BufferAttribute(d,2)),y.setIndex(new P.BufferAttribute(p,1));let S=new P.Mesh(y,s);this.scene.add(S),this.disposables.push(y);for(let x of r){if(x.children.length)for(let M of[...x.children])this.scene.attach(M);x.parent?.remove(x)}}}assignLayers(){this.scene.traverse(e=>{if(e.isLight){e.layers.enableAll();return}if(!e.isMesh&&!e.isLine)return;let t=e.material,a=!!(t&&(t.transparent||t.blending===P.AdditiveBlending));e.layers.set(a?ho:Tn)})}freezeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set(this.spinners.map(t=>t.obj));e.add(this.holo),this.scene.traverse(t=>{if(!(t===this.scene||e.has(t)||t.isLight)){for(let a=t.parent;a;a=a.parent)if(a===this.holo)return;t.matrixAutoUpdate=!1}})}buildMaterials(){let e=this.tex,t=(a,o)=>new P.MeshStandardMaterial({map:a.map,normalMap:a.normal,roughnessMap:a.rough,normalScale:new P.Vector2(.85,.85),...o});this.m={wallLight:t(e.wallLight,{color:14476010,metalness:.16,roughness:.82,envMapIntensity:.78}),wallDark:t(e.wallDark,{color:10135220,metalness:.48,roughness:.78,envMapIntensity:.92}),ceiling:t(e.ceiling,{color:13620959,metalness:.18,roughness:.84,envMapIntensity:.72}),floor:t(e.floor,{color:12502736,metalness:.62,roughness:.72,envMapIntensity:.9,normalScale:new P.Vector2(.75,.75)}),titanium:new P.MeshStandardMaterial({color:11976907,metalness:.86,roughness:.28,envMapIntensity:1.15}),graphite:new P.MeshStandardMaterial({color:2765373,metalness:.56,roughness:.44,envMapIntensity:.85}),copper:new P.MeshStandardMaterial({color:11961943,metalness:.82,roughness:.32,envMapIntensity:1.05}),ceramic:new P.MeshStandardMaterial({color:14476008,metalness:.08,roughness:.34,envMapIntensity:.85}),berthPad:new P.MeshStandardMaterial({color:14078148,metalness:0,roughness:.88,envMapIntensity:.45}),podGlass:new P.MeshStandardMaterial({color:1055784,metalness:.35,roughness:.14,transparent:!0,opacity:.36,envMapIntensity:1.2}),leather:t(e.upholstery,{color:12108494,metalness:.06,roughness:.74,envMapIntensity:.6,normalScale:new P.Vector2(.95,.95)}),glass:new P.MeshStandardMaterial({color:11195116,metalness:.15,roughness:.08,transparent:!0,opacity:.075,envMapIntensity:1.3,side:P.DoubleSide,depthWrite:!1}),floorGlass:new P.MeshStandardMaterial({color:10276072,metalness:.18,roughness:.07,transparent:!0,opacity:.11,envMapIntensity:1.4,side:P.DoubleSide,depthWrite:!1}),tubeGlass:new P.MeshStandardMaterial({color:11853042,metalness:.12,roughness:.1,transparent:!0,opacity:.14,envMapIntensity:1.1,side:P.DoubleSide,depthWrite:!1}),hazardPlate:new P.MeshStandardMaterial({map:e.hazardPlate,metalness:.45,roughness:.58,envMapIntensity:.7}),plaque:new P.MeshStandardMaterial({map:e.plaqueAtlas,metalness:.42,roughness:.36,emissiveMap:e.plaqueAtlas,emissive:new P.Color(5269624),emissiveIntensity:.32,envMapIntensity:.85}),soil:new P.MeshStandardMaterial({color:2826778,roughness:.96,metalness:0}),leaf:new P.MeshStandardMaterial({color:3897924,roughness:.58,metalness:.02,side:P.DoubleSide}),leaf2:new P.MeshStandardMaterial({color:6067782,roughness:.52,metalness:.02,side:P.DoubleSide}),warmDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.95,.82)}),coolDiffuser:new P.MeshBasicMaterial({color:new P.Color(.86,.93,1.02)}),growDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.82,.94)}),amberGlow:new P.MeshBasicMaterial({color:new P.Color(1.05,.65,.24)}),cyanGlow:new P.MeshBasicMaterial({color:new P.Color(.28,.86,1.05)}),greenGlow:new P.MeshBasicMaterial({color:new P.Color(.26,.98,.48)}),redGlow:new P.MeshBasicMaterial({color:new P.Color(1.15,.2,.16)})};for(let a of Object.values(this.m))this.disposables.push(a)}flowMat(e){let t={cyan:[.24,.78,.96],amber:[.95,.62,.24],warm:[.95,.88,.76],green:[.3,.85,.5]};return this.flowMats[e]||(this.flowMats[e]=new P.MeshBasicMaterial({map:this.flow,color:new P.Color(...t[e]),side:P.DoubleSide}),this.disposables.push(this.flowMats[e])),this.flowMats[e]}add(e,t,a=0,o=0,s=0,{parent:r=this.scene,ry:n=0,rx:l=0,rz:c=0,uv:h=!0}={}){h&&e.attributes.normal&&e.attributes.uv&&e.type==="BoxGeometry"&&Pn(e,a,o,s);let u=new P.Mesh(e,t);return u.position.set(a,o,s),u.rotation.set(l,n,c),r.add(u),this.disposables.push(e),u}box(e,t,a,o,s,r,n,l){return this.add(new P.BoxGeometry(e,t,a),o,s,r,n,l)}strip(e,t,a,o,s,r,{ry:n=0,rx:l=0,rz:c=0,parent:h=this.scene,density:u=.35}={}){let d=new P.PlaneGeometry(e,t),p=d.attributes.uv;for(let m=0;m<p.count;m++)p.setX(m,p.getX(m)*e*u);let g=this.add(d,this.flowMat(a),o,s,r,{ry:n,rx:l,rz:c,parent:h,uv:!1});return g.rotation.order="YXZ",g}plaque(e,t,a,o,s,r,{ry:n=0,rx:l=0,parent:c=this.scene}={}){let h=new P.Group;return h.position.set(o,s,r),h.rotation.set(l,n,0),c.add(h),this.box(t+.04,a+.04,.018,this.m.graphite,0,0,-.01,{parent:h,uv:!1}),this.add(rl(t,a,e),this.m.plaque,0,0,.002,{parent:h,uv:!1}),h}buildLights(){this.scene.add(new P.HemisphereLight(13951730,2501944,.88)),this.overheadKey=new P.DirectionalLight(15922943,.92),this.overheadKey.position.set(.5,4.8,1.5),this.overheadKey.target.position.set(0,-1.5,-2),this.scene.add(this.overheadKey,this.overheadKey.target),this.sunLight=new P.DirectionalLight(16774368,0),this.sunLight.position.set(0,2,-10),this.scene.add(this.sunLight);let e=(t,a,o,s,r,n)=>{let l=new P.PointLight(t,a,o,1.7);return l.position.set(s,r,n),this.scene.add(l),l};this.holoLight=e(5428479,2,5.6,ha.x,Sn+.12,ha.z),this.reactorLight=e(8050943,1.8,5.2,-2.5,Q+1.55,1),this.aftWarmLight=e(16769732,3.4,9.2,0,Se-.38,4.8)}buildShell(){let{m:e}=this,t=[[-3.52,-1.94,-5.3,-.7],[1.94,3.52,-5.3,-.7],[-2.34,-1.04,3.65,5.95],[1.04,2.34,3.65,5.95]];this.add(An(t,.4,Q-.4),e.floor,0,0,0,{uv:!1}),this.add(An([[-2.15,2.15,-5.35,-.8]],.35,Se),e.ceiling,0,0,0,{uv:!1});let a=(y,S,x,M,f)=>{let C=S-y,T=M-x,v=(y+S)*.5,A=(x+M)*.5,w=.38,k=Q-w*.5;this.box(C+.08,w,.06,e.graphite,v,k,x-.02,{uv:!1}),this.box(C+.08,w,.06,e.graphite,v,k,M+.02,{uv:!1}),this.box(.06,w,T-.02,e.graphite,y-.02,k,A,{uv:!1}),this.box(.06,w,T-.02,e.graphite,S+.02,k,A,{uv:!1}),this.box(C+.11,.024,.07,e.titanium,v,Q+.006,x-.02,{uv:!1}),this.box(C+.11,.024,.07,e.titanium,v,Q+.006,M+.02,{uv:!1}),this.box(.07,.024,T-.03,e.titanium,y-.02,Q+.006,A,{uv:!1}),this.box(.07,.024,T-.03,e.titanium,S+.02,Q+.006,A,{uv:!1});for(let R=1;R<=f;R++){let I=x+T*R/(f+1);this.box(C,.065,.075,e.graphite,v,Q-.058,I,{uv:!1}),this.box(C,.022,.042,e.titanium,v,Q-.022,I,{uv:!1})}this.box(C-.04,.012,.016,e.warmDiffuser,v,Q-.04,x+.02,{uv:!1}),this.box(C-.04,.012,.016,e.warmDiffuser,v,Q-.04,M-.02,{uv:!1});let L=new P.Mesh(new P.PlaneGeometry(C,T),e.floorGlass);L.rotation.x=-Math.PI/2,L.position.set(v,Q-.008,A),this.scene.add(L),this.disposables.push(L.geometry)};a(-3.52,-1.94,-5.3,-.7,2),a(1.94,3.52,-5.3,-.7,2),a(-2.34,-1.04,3.65,5.95,1),a(1.04,2.34,3.65,5.95,1),this.box(1.48,.014,8.2,e.graphite,0,Q+.007,3.25);for(let y of[-1,1])this.box(.06,.022,8.2,e.titanium,y*.76,Q+.011,3.25),this.strip(8,.018,"warm",y*.71,Q+.016,3.25,{rx:-Math.PI/2,ry:Math.PI/2});for(let y=-.3;y<=6.9;y+=.9)this.box(1.36,.008,.06,e.wallDark,0,Q+.016,y);let o=4.3,s=4.55,r=-3.075;this.box(o+.24,.242,.14,e.graphite,0,Se+.119,-5.4,{uv:!1}),this.box(o+.24,.242,.14,e.graphite,0,Se+.119,-.75,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,-2.2,Se+.119,r,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,2.2,Se+.119,r,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Se-.0215,-5.35,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Se-.0215,-.8,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,-2.15,Se-.0215,r,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,2.15,Se-.0215,r,{uv:!1}),this.box(o-.04,.07,.075,e.graphite,0,Se+.12,r,{uv:!1}),this.box(o-.04,.026,.04,e.titanium,0,Se+.078,r,{uv:!1}),this.box(.075,.064,s-.04,e.graphite,0,Se+.12,r,{uv:!1}),this.box(.04,.022,s-.04,e.titanium,0,Se+.078,r,{uv:!1});let n=new P.Mesh(new P.PlaneGeometry(o,s),e.glass);n.rotation.x=Math.PI/2,n.position.set(0,Se+.18,r),this.scene.add(n),this.disposables.push(n.geometry);let[l,c,h,u,d,p]=kn;this.wallSegment(p,l,[{s0:.18,s1:3.52,y0:Q+.28,y1:Se-.16,mull:1}],[]),this.wallSegment(l,c,[{s0:.14,s1:5.06,y0:Q+.88,y1:Se-.14,mull:2}],[]),this.wallSegment(c,h,[{s0:.18,s1:3.52,y0:Q+.28,y1:Se-.16,mull:1}],[]),this.wallSegment(h,u,[{s0:.22,s1:4.65,y0:Q+.22,y1:Se-.28,mull:1},{s0:9,s1:12.85,y0:Q+.45,y1:Se-.28,mull:1}],[.12,4.82,8.85,13.02]),this.wallSegment(u,d,[],[.28,7.32]),this.wallSegment(d,p,[{s0:8.85,s1:13.28,y0:Q+.22,y1:Se-.28,mull:1}],[.48,4.5,8.68,13.38]);for(let y of[-1,1])this.box(.46,.42,13.5,e.wallLight,y*(Jt-.14),Se-.14,1.25,{rz:y*Math.PI*.25}),this.box(.06,.05,13.5,e.titanium,y*(Jt-.36),Se-.03,1.25),this.add(new P.CylinderGeometry(.036,.036,13.4,12),e.titanium,y*(Jt-.28),Se-.28,1.25,{rx:Math.PI/2}),this.box(.18,.18,13.5,e.graphite,y*(Jt-.04),Q+.04,1.25,{rz:-y*Math.PI*.25});for(let y of[-6.95,-5.52,-.62,.55,3.1,5.95]){let S=y<-5.55?6.1:7.52;if(this.box(S,.2,.3,e.wallDark,0,Se-.1,y),this.box(S-.2,.04,.14,e.titanium,0,Se-.21,y),y>=-5.55)for(let x of[-1,1])this.box(.46,.13,.32,e.wallDark,x*(Jt-.2),Se-.2,y,{rz:x*Math.PI*.25}),this.box(.44,.032,.14,e.titanium,x*(Jt-.24),Se-.24,y,{rz:x*Math.PI*.25})}let g=(y,S,x,M)=>{this.box(S+.2,.055,x+.2,e.graphite,0,Se-.025,y),this.box(S,.018,x,M,0,Se-.058,y,{uv:!1});let f=Math.max(2,Math.round(x/.42));for(let C=1;C<f;C++){let T=y-x/2+x*C/f;this.box(S+.04,.028,.026,e.titanium,0,Se-.072,T,{uv:!1})}};g(-6.24,2,.88,e.coolDiffuser),g(1.82,2.6,1.75,e.warmDiffuser),g(4.52,2.6,1.85,e.warmDiffuser),g(6.92,2.2,1.05,e.warmDiffuser),this.add(new P.TorusGeometry(1.86,.035,8,48),e.titanium,ha.x,Q+.015,ha.z,{rx:Math.PI/2});let m=new P.Mesh(new P.TorusGeometry(1.78,.014,6,48),this.flowMat("cyan"));m.rotation.x=Math.PI/2,m.position.set(ha.x,Q+.018,ha.z),m.geometry.attributes.uv.array.forEach((y,S,x)=>{S%2===0&&(x[S]*=10)}),this.scene.add(m),this.disposables.push(m.geometry)}wallSegment(e,t,a,o){let{m:s}=this,r=t[0]-e[0],n=t[1]-e[1],l=Math.hypot(r,n),c=Math.atan2(-n,r),h=[(e[0]+t[0])/2,(e[1]+t[1])/2],u=Math.sign(Math.sin(c)*(0-h[0])+Math.cos(c)*(-.5-h[1]))||1,d=new P.Group;d.position.set(h[0],0,h[1]),d.rotation.y=c,this.scene.add(d);let p=Q-.4,g=Se+.35,m=(M,f,C,T)=>{if(f-M<.01||T-C<.01)return;let v=(A,w,k)=>{if(w-A<.01)return;let L=this.add(new P.BoxGeometry(f-M,w-A,Ma),k,(M+f)/2-l/2,(A+w)/2,-u*Ma*.5,{parent:d,uv:!1});Pn(L.geometry,(M+f)/2,(A+w)/2,0)};v(C,Math.min(T,Ds),s.wallDark),v(Math.max(C,Ds),T,s.wallLight)},y=(M,f)=>{f-M<.05||this.box(f-M,.055,.05,s.titanium,(M+f)/2-l/2,Ds,u*.02,{parent:d,uv:!1})},S=[...a].sort((M,f)=>M.s0-f.s0),x=0;for(let M of S){m(x,M.s0,p,g),y(x,M.s0),m(M.s0,M.s1,p,M.y0),m(M.s0,M.s1,M.y1,g),x=M.s1;let f=M.s1-M.s0,C=M.y1-M.y0,T=(M.s0+M.s1)/2-l/2,v=(M.y0+M.y1)/2,A=(L,R,I,G,F,E,B)=>this.box(L,R,F,B,I,G,E,{parent:d,uv:!1});A(f+.18,.09,T,M.y0-.03,.14,u*.03,s.titanium),A(f+.18,.09,T,M.y1+.03,.14,u*.03,s.titanium),A(.09,C+.04,T-f/2-.03,v,.14,u*.03,s.titanium),A(.09,C+.04,T+f/2+.03,v,.14,u*.03,s.titanium),A(f+.02,.04,T,M.y0+.015,Ma,-u*Ma*.5,s.graphite),A(f+.02,.04,T,M.y1-.015,Ma,-u*Ma*.5,s.graphite),A(.04,C,T-f/2+.015,v,Ma,-u*Ma*.5,s.graphite),A(.04,C,T+f/2-.015,v,Ma,-u*Ma*.5,s.graphite),M.y0>Q+.4&&A(f+.2,.045,T,M.y0-.075,.16,u*.06,s.wallDark);let w=M.mull??Math.max(0,Math.round(f/2.2)-1);for(let L=1;L<=w;L++){let R=T-f/2+f*L/(w+1);A(.085,C,R,v,.2,-u*.06,s.graphite),A(.04,C,R,v,.05,u*.04,s.titanium)}let k=new P.Mesh(new P.PlaneGeometry(f,C),s.glass);k.position.set(T,v,-u*.14),d.add(k),this.disposables.push(k.geometry)}m(x,l,p,g),y(x,l);for(let M of o){let f=M-l/2,C=(Se+Q)/2,T=Se-Q;this.box(.32,T,.16,s.wallDark,f,C,u*.08,{parent:d}),this.box(.1,T-.2,.04,s.titanium,f,C,u*.17,{parent:d,uv:!1}),this.box(.022,.26,.02,s.warmDiffuser,f,Se-.55,u*.19,{parent:d,uv:!1})}return d}chair(e,t,a=0){let{m:o}=this,s=new P.Group;s.position.set(e,Q,t),s.rotation.y=a,this.scene.add(s),this.add(new P.CylinderGeometry(.36,.4,.055,24),o.graphite,0,.028,0,{parent:s}),this.add(new P.CylinderGeometry(.24,.28,.04,20),o.titanium,0,.072,0,{parent:s}),this.add(new P.CylinderGeometry(.068,.082,.36,14),o.titanium,0,.26,0,{parent:s}),this.box(.34,.07,.36,o.graphite,0,.44,.02,{parent:s,uv:!1}),this.add(Zt(.56,.52,.11,.1,.035),o.leather,0,.52,-.02,{parent:s,rx:-Math.PI/2,uv:!1});for(let r of[-1,1])this.add(Zt(.1,.48,.13,.04,.025),o.leather,r*.29,.56,0,{parent:s,rx:-Math.PI/2,rz:-r*.18,uv:!1});this.add(Zt(.58,.88,.08,.12,.03),o.graphite,0,1.02,.31,{parent:s,rx:-.14,uv:!1}),this.box(.11,.78,.055,o.titanium,0,1.01,.355,{parent:s,rx:-.14,uv:!1}),this.box(.32,.14,.025,o.wallDark,0,.82,.345,{parent:s,rx:-.14,uv:!1});for(let r of[-1,1])this.box(.11,.06,.09,o.titanium,r*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.box(.07,.03,.1,o.graphite,r*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.add(Zt(.11,.72,.11,.04,.02),o.leather,r*.28,1.02,.22,{parent:s,rx:-.14,ry:-r*.32,uv:!1});this.add(Zt(.46,.8,.09,.09,.03),o.leather,0,1.02,.25,{parent:s,rx:-.14,uv:!1});for(let r of[-1,1])this.add(new P.CylinderGeometry(.016,.016,.2,8),o.titanium,r*.09,1.48,.36,{parent:s,rx:-.12});this.add(Zt(.34,.22,.08,.06,.025),o.graphite,0,1.6,.38,{parent:s,rx:-.1,uv:!1}),this.add(Zt(.3,.19,.07,.05,.022),o.leather,0,1.6,.35,{parent:s,rx:-.1,uv:!1});for(let r of[-1,1])this.box(.065,.26,.06,o.titanium,r*.35,.62,.15,{parent:s,uv:!1}),this.add(Zt(.095,.065,.48,.025,.012),o.graphite,r*.36,.74,0,{parent:s,uv:!1}),this.box(.07,.025,.32,o.leather,r*.36,.78,.05,{parent:s,uv:!1}),r>0?this.add(new P.CylinderGeometry(.015,.02,.1,10),o.graphite,r*.36,.82,-.18,{parent:s,rx:.18}):this.box(.075,.032,.04,o.titanium,r*.36,.8,-.17,{parent:s,uv:!1}),this.box(.024,.008,.06,o.cyanGlow,r*.36,.778,-.12,{parent:s,uv:!1});return s}buildBridge(){let{m:e}=this,t=-8.42;this.box(5.04,.52,.72,e.graphite,0,Q+.26,t-.1,{uv:!1}),this.add(Zt(5.16,.38,.94,.08,.03),e.wallDark,0,Q+.68,t,{uv:!1}),this.add(new P.CylinderGeometry(.024,.024,5,12),e.titanium,0,Q+.86,t+.48,{rz:Math.PI/2}),this.box(4.85,.04,.74,e.graphite,0,Q+.89,t+.02,{uv:!1}),this.strip(4.6,.022,"amber",0,Q+.46,t+.468,{ry:0}),this.box(4.96,.048,.42,e.graphite,0,Q+1.44,t-.15,{rx:.14,uv:!1}),this.box(4.96,.022,.042,e.titanium,0,Q+1.468,t+.05,{uv:!1});for(let s of[-2.42,-.78,.78,2.42])this.box(.06,.56,.26,e.graphite,s,Q+1.17,t-.16,{uv:!1}),this.box(.022,.52,.04,e.titanium,s,Q+1.17,t-.02,{uv:!1});let a=po(384,384,fl,vl),o=po(448,256,gl,yl);this.screens.push(a,o);for(let[s,r,n,l]of[[-1.5,a,.64,.56],[1.5,o,1.12,.56]]){let c=new P.Group;c.position.set(s,Q+1.15,t-.04),c.rotation.x=-.38,this.scene.add(c),this.add(Zt(n+.1,l+.09,.11,.04,.018),e.graphite,0,0,-.04,{parent:c,uv:!1}),this.box(n+.05,.022,.07,e.titanium,0,l/2+.036,.02,{parent:c,uv:!1});let h=new P.Mesh(new P.PlaneGeometry(n,l),r.material);h.position.set(0,0,.025),c.add(h),this.disposables.push(h.geometry)}this.box(1.18,.1,.48,e.wallDark,0,Q+.96,t+.06,{rx:.22,uv:!1});for(let s=0;s<6;s++){let r=-.44+s%3*.18,n=t-.04+Math.floor(s/3)*.14;this.box(.09,.022,.06,e.graphite,r,Q+1.02,n,{uv:!1}),this.box(.065,.01,.016,s%3===0?e.amberGlow:e.cyanGlow,r,Q+1.033,n,{uv:!1})}for(let s of[.22,.36])this.box(.022,.18,.032,e.titanium,s,Q+1.09,t+.05,{rx:-.25,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,.08,10),e.graphite,s,Q+1.18,t+.02,{rz:Math.PI/2});this.chair(-1.45,-7.25,0),this.chair(1.45,-7.25,0),this.plaque(Ga.bridge,1.04,.19,0,Se-.075,Ya+.04)}buildHoloTable(){let{m:e}=this,t=new P.Group;t.position.set(ha.x,Q,ha.z),this.scene.add(t);let a=[[.001,0],[1.06,0],[1.06,.06],[.74,.12],[.52,.24],[.44,.52],[.58,.74],[1.24,.85],[1.52,.9],[1.56,.945],[1.49,.972],[1.44,.955],[.001,.955]];this.add(new P.LatheGeometry(a.map(([M,f])=>new P.Vector2(M,f)),48),e.wallDark,0,0,0,{parent:t});for(let M=0;M<6;M++){let f=M/6*Math.PI*2,C=new P.Group;C.rotation.y=f,t.add(C),this.box(.08,.62,.24,e.titanium,0,.44,.62,{parent:C,rx:.45,uv:!1}),this.box(.04,.12,.16,e.copper,0,.14,.88,{parent:C,uv:!1})}this.add(new P.TorusGeometry(1.52,.036,10,64),e.titanium,0,.96,0,{parent:t,rx:Math.PI/2});let o=new P.Mesh(new P.TorusGeometry(1.45,.015,6,64),this.flowMat("cyan"));o.rotation.x=Math.PI/2,o.position.y=.976,o.geometry.attributes.uv.array.forEach((M,f,C)=>{f%2===0&&(C[f]*=12)}),t.add(o),this.disposables.push(o.geometry);let s=po(512,512,cl,hl);this.screens.push(s);let r=new P.Mesh(new P.CircleGeometry(1.42,48),s.material);r.rotation.x=-Math.PI/2,r.position.y=.974,t.add(r),this.disposables.push(r.geometry),this.add(new P.CylinderGeometry(.24,.3,.05,28),e.graphite,0,.995,0,{parent:t}),this.add(new P.CylinderGeometry(.18,.2,.02,24),e.titanium,0,1.022,0,{parent:t}),this.add(new P.TorusGeometry(.2,.01,6,36),e.cyanGlow,0,1.032,0,{parent:t,rx:Math.PI/2});let n=uo(4577023,.055);this.staticHoloMats.push(n);let l=new P.Mesh(new P.CylinderGeometry(1.3,.22,.26,40,1,!0),n);l.position.y=1.13,t.add(l),this.disposables.push(l.geometry),this.holo=new P.Group,this.holo.position.set(ha.x,Sn,ha.z),this.holo.rotation.x=.26,this.holo.scale.setScalar(1.06),this.scene.add(this.holo),this.holoRings=new P.Group,this.holoBodies=new P.Group,this.holo.add(this.holoRings,this.holoBodies);let c=new P.MeshBasicMaterial({color:new P.Color(2.2,1.65,.72)});this.holoStar=new P.Mesh(new P.SphereGeometry(.068,20,14),c),this.holo.add(this.holoStar),this.disposables.push(this.holoStar.geometry,c);let h=uo(16763248,.32),u=new P.Mesh(new P.SphereGeometry(.12,20,14),h);this.staticHoloMats.push(h),this.holo.add(u),this.disposables.push(u.geometry),this.holoShip=new P.Mesh(new P.ConeGeometry(.032,.1,4),new P.MeshBasicMaterial({color:new P.Color(.48,1.85,2.2)})),this.holoShip.rotation.x=Math.PI/2,this.holo.add(this.holoShip),this.disposables.push(this.holoShip.geometry,this.holoShip.material);let d=new P.MeshBasicMaterial({color:new P.Color(.32,1.15,1.45),transparent:!0,opacity:.65,blending:P.AdditiveBlending,depthWrite:!1}),p=new P.Mesh(new P.TorusGeometry(1.28,.005,4,72),d);p.rotation.x=Math.PI/2,this.holo.add(p),this.disposables.push(p.geometry,d);let g=[];for(let M=0;M<36;M++){let f=M/36*Math.PI*2,C=M%3===0?1.16:1.21;g.push(Math.cos(f)*C,0,Math.sin(f)*C,Math.cos(f)*1.27,0,Math.sin(f)*1.27)}let m=new P.BufferGeometry;m.setAttribute("position",new P.Float32BufferAttribute(g,3));let y=new P.LineBasicMaterial({color:new P.Color(.36,1.25,1.55),transparent:!0,opacity:.62,blending:P.AdditiveBlending,depthWrite:!1}),S=new P.LineSegments(m,y);this.holo.add(S),this.spinners.push({obj:S,axis:"y",rate:.18}),this.disposables.push(m,y);let x=new P.MeshBasicMaterial({color:new P.Color(.45,1.55,1.95),transparent:!0,opacity:.45,blending:P.AdditiveBlending,depthWrite:!1});this.holoSweep=new P.Mesh(new P.TorusGeometry(1.08,.007,4,64),x),this.holoSweep.rotation.x=Math.PI/2,this.holo.add(this.holoSweep),this.disposables.push(this.holoSweep.geometry,x),this.chair(0,-.35,0)}rebuildHolo(e){for(let t of[this.holoRings,this.holoBodies])for(let a of[...t.children])t.remove(a),a.traverse(o=>{o.geometry?.dispose?.(),o.material?.dispose?.()});this.dynamicHoloMats.length=0,this.holoDots.clear();for(let t of e.bodies){let a=new P.Color(t.color).multiplyScalar(1.35),o=[];for(let c=0;c<=64;c++)o.push(new P.Vector3(Math.cos(c/64*Math.PI*2),0,Math.sin(c/64*Math.PI*2)));let s=new P.LineLoop(new P.BufferGeometry().setFromPoints(o),new P.LineBasicMaterial({color:new P.Color(.24,.88,1.15),transparent:!0,opacity:.34,blending:P.AdditiveBlending,depthWrite:!1}));s.layers.set(ho),this.holoRings.add(s);let r=t.category==="dwarf_planet"?.022:.03+Math.min(.028,t.radius/6e5),n=uo(t.color,.88),l=new P.Mesh(new P.SphereGeometry(r,14,10),n);if(l.layers.set(ho),this.dynamicHoloMats.push(n),this.holoBodies.add(l),t.rings){let c=new P.Mesh(new P.TorusGeometry(r*1.8,.003,4,24),new P.MeshBasicMaterial({color:a,transparent:!0,opacity:.78,blending:P.AdditiveBlending,depthWrite:!1}));c.rotation.x=Math.PI/2+.4,c.layers.set(ho),l.add(c)}this.holoDots.set(t.id,{ring:s,dot:l})}this.holoSystemKey=e.key}updateHolo(e){if(!e)return;e.key!==this.holoSystemKey&&this.rebuildHolo(e);let t=s=>{let r=Math.max(1.01,e.maxDist/e.minDist),n=Math.log(Math.max(s,e.minDist*.3)/e.minDist)/Math.log(r);return P.MathUtils.clamp(.24+1*n,.1,1.28)};for(let s of e.bodies){let r=this.holoDots.get(s.id);if(!r)continue;let n=t(Math.hypot(s.x,s.z)),l=Math.atan2(s.z,s.x);r.dot.position.set(Math.cos(l)*n,0,Math.sin(l)*n),r.ring.scale.set(n,1,n),r.ring.material.opacity=s.id===e.targetId?.9:.28,r.dot.scale.setScalar(s.id===e.targetId?1.42:1)}let a=t(Math.hypot(e.ship.x,e.ship.z)),o=Math.atan2(e.ship.z,e.ship.x);this.holoShip.position.set(Math.cos(o)*a,.03,Math.sin(o)*a),this.holoShip.rotation.z=-o+Math.PI/2}buildReactor(){let{m:e}=this,t=new P.Group;t.position.set(-3.08,Q,1),this.scene.add(t);let a=Se-Q;this.add(new P.CylinderGeometry(.76,.84,.36,32),e.wallDark,0,.18,0,{parent:t}),this.add(new P.CylinderGeometry(.62,.76,.12,32),e.titanium,0,.42,0,{parent:t}),this.add(new P.CylinderGeometry(.56,.6,.08,28),e.copper,0,.5,0,{parent:t}),this.add(new P.CylinderGeometry(.82,.76,.34,32),e.wallDark,0,a-.17,0,{parent:t}),this.add(new P.CylinderGeometry(.76,.62,.12,32),e.titanium,0,a-.4,0,{parent:t}),this.add(new P.CylinderGeometry(.6,.56,.08,28),e.copper,0,a-.48,0,{parent:t});for(let p=0;p<4;p++){let g=p/4*Math.PI*2+Math.PI*.25,m=Math.cos(g)*.58,y=Math.sin(g)*.58;this.add(new P.CylinderGeometry(.038,.038,a-.88,10),e.titanium,m,a*.5,y,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.34,y,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.66,y,{parent:t})}for(let p of[-.22,.22])this.add(new P.CylinderGeometry(.055,.055,.75,10),e.titanium,-.45,a-.22,p,{parent:t,rz:Math.PI/2}),this.add(new P.CylinderGeometry(.072,.072,.06,10),e.copper,-.52,a-.22,p,{parent:t,rz:Math.PI/2});let o=new P.Mesh(new P.CylinderGeometry(.5,.5,a-.96,32,1,!0),e.tubeGlass);o.position.y=a*.5,t.add(o),this.disposables.push(o.geometry);let s=ll(),r=new P.Mesh(new P.CylinderGeometry(.18,.18,a-1,20,8,!0),s);r.position.y=a*.5,t.add(r),this.staticHoloMats.push(s),this.disposables.push(r.geometry);let n=uo(3847896,.05),l=new P.Mesh(new P.CylinderGeometry(.32,.32,a-1,20,1,!0),n);l.position.y=a*.5,t.add(l),this.staticHoloMats.push(n),this.disposables.push(l.geometry);for(let p=0;p<4;p++){let g=new P.Group;g.position.y=.85+p*.48,t.add(g);let m=new P.Mesh(new P.TorusGeometry(.41,.024,8,32),e.graphite);m.rotation.x=Math.PI/2;let y=new P.Mesh(new P.TorusGeometry(.385,.01,6,32),p%2?e.amberGlow:e.cyanGlow);y.rotation.x=Math.PI/2,g.add(m,y),this.spinners.push({obj:g,axis:"bob",rate:.55+p*.2,base:.85+p*.48,phase:p*1.4}),this.disposables.push(m.geometry,y.geometry)}let c=new P.Group;c.position.set(-3.36,Q,2.8),this.scene.add(c),this.add(Zt(1.4,.88,.7,.08,.03),e.wallDark,0,.44,0,{parent:c,ry:Math.PI/2,uv:!1}),this.box(.74,.05,1.38,e.titanium,.04,.9,0,{parent:c,uv:!1});let h=po(448,256,pl,ml);this.screens.push(h);let u=new P.Group;u.position.set(-.1,1.54,0),u.rotation.y=Math.PI/2,c.add(u),this.add(Zt(1.56,.92,.12,.05,.02),e.graphite,0,0,-.04,{parent:u,uv:!1}),this.box(1.56,.04,.22,e.wallDark,0,.48,.06,{parent:u,uv:!1});let d=new P.Mesh(new P.PlaneGeometry(1.44,.8),h.material);d.position.z=.025,u.add(d),this.disposables.push(d.geometry);for(let p=0;p<6;p++){let g=-.46+p*.18;this.box(.11,.025,.08,e.graphite,.08,.94,g,{parent:c,uv:!1}),this.box(.03,.012,.05,p%2?e.amberGlow:e.cyanGlow,.09,.956,g,{parent:c,uv:!1})}this.strip(1.18,.024,"amber",.365,.56,0,{parent:c,ry:Math.PI/2}),this.plaque(Ga.engineering,1.24,.28,-Jt+.03,Se-.62,2.8,{ry:Math.PI/2})}buildNavTerminal(){let{m:e}=this,t=new P.Group;t.position.set(3.28,Q,.92),this.scene.add(t),this.add(Zt(2,.94,.78,.08,.03),e.wallDark,.08,.47,0,{parent:t,ry:-Math.PI/2,uv:!1}),this.box(.84,.05,1.94,e.titanium,.04,.96,0,{parent:t,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,1.88,10),e.titanium,-.39,.96,0,{parent:t,rx:Math.PI/2}),this.strip(1.72,.022,"cyan",-.34,.62,0,{parent:t,ry:-Math.PI/2});let a=po(448,352,dl,ul);this.screens.push(a);let o=new P.Group;o.position.set(.36,1.86,0),o.rotation.y=-Math.PI/2,t.add(o),this.add(Zt(2.16,1.48,.12,.06,.02),e.graphite,0,0,-.04,{parent:o,uv:!1}),this.box(2.18,.05,.24,e.wallDark,0,.76,.08,{parent:o,uv:!1});let s=new P.Mesh(new P.PlaneGeometry(2.02,1.34),a.material);s.position.z=.025,o.add(s),this.disposables.push(s.geometry);for(let l of[-.52,.52])this.box(.06,.42,.06,e.titanium,.36,1.15,l,{parent:t,uv:!1});this.box(.32,.04,.68,e.graphite,-.04,1,-.34,{parent:t,rz:.16,uv:!1}),this.add(new P.CylinderGeometry(.11,.14,.045,20),e.graphite,0,1.01,.48,{parent:t}),this.add(new P.TorusGeometry(.095,.008,6,24),e.cyanGlow,0,1.036,.48,{parent:t,rx:Math.PI/2});let r=uo(6211327,.65),n=new P.Mesh(new P.SphereGeometry(.16,18,12),r);n.position.set(0,1.24,.48),t.add(n),this.staticHoloMats.push(r),this.spinners.push({obj:n,axis:"y",rate:.45}),this.disposables.push(n.geometry),this.plaque(Ga.nav,1.18,.25,3.55,Q+2.78,.92,{ry:-Math.PI/2})}buildQuarters(){let{m:e}=this;this.box(1.06,2.38,3.04,e.wallDark,-3.26,Q+1.19,5.75),this.box(1.1,.12,3.1,e.titanium,-3.25,Q+2.42,5.75,{uv:!1}),this.box(1.08,.1,3.08,e.graphite,-3.25,Q+.05,5.75,{uv:!1});for(let o=0;o<2;o++)for(let s of[0,1]){let r=5+o*1.5,n=Q+.66+s*1.1,l=new P.Group;l.position.set(-2.73,n,r),this.scene.add(l),this.box(.018,.72,1.16,e.berthPad,.012,0,0,{parent:l,uv:!1}),this.box(.024,.028,.88,e.warmDiffuser,.024,.32,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,.4,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,-.4,0,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,-.62,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,.62,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,.4,0,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,-.4,0,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,-.62,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,.62,{parent:l,uv:!1}),this.box(.025,.22,.025,e.titanium,.06,-.04,.44,{parent:l,uv:!1}),this.box(.016,.026,.05,s?e.cyanGlow:e.greenGlow,.06,.32,.52,{parent:l,uv:!1});let c=new P.Mesh(new P.PlaneGeometry(1.16,.72),e.podGlass);c.position.set(.042,0,0),c.rotation.y=Math.PI/2,l.add(c),this.disposables.push(c.geometry)}let t=-2.64,a=5.75;for(let o of[-.14,.14])this.add(new P.CylinderGeometry(.016,.016,2.24,8),e.titanium,t,Q+1.18,a+o);for(let o=0;o<6;o++)this.add(new P.CylinderGeometry(.012,.012,.28,8),e.titanium,t,Q+.34+o*.34,a,{rx:Math.PI/2});this.plaque(Ga.quarters,1.24,.26,-2.69,Q+2.48,5.75,{ry:Math.PI/2})}buildGarden(){let{m:e}=this,t=17,a=()=>(t=t*16807%2147483647)/2147483647,o=nl();this.disposables.push(o);let s=3.24,r=5.75,n=Se-Q-.18;this.box(1.06,.16,2.94,e.wallDark,s,Q+.08,r),this.box(1.02,.18,2.94,e.ceramic,s,Q+n-.09,r);for(let l of[4.32,5.75,7.18])this.box(.08,n,.08,e.titanium,s-.48,Q+n*.5,l,{uv:!1}),this.box(.08,n,.08,e.graphite,s+.46,Q+n*.5,l,{uv:!1});this.add(new P.CylinderGeometry(.022,.022,n-.3,8),e.copper,s-.42,Q+n*.5,r-.06),this.add(new P.CylinderGeometry(.022,.022,n-.3,8),e.titanium,s-.42,Q+n*.5,r+.06);for(let l=0;l<2;l++){let c=5.04+l*1.43,h=new P.Group;h.position.set(s,Q,c),this.scene.add(h);for(let d of[.58,1.62]){this.add(Zt(1.26,.22,.88,.04,.015),e.ceramic,0,d,0,{parent:h,ry:Math.PI/2,uv:!1}),this.box(.76,.04,1.16,e.soil,0,d+.122,0,{parent:h,uv:!1});let p=d+.88;this.box(.46,.05,1.22,e.graphite,0,p,0,{parent:h,uv:!1}),this.box(.28,.016,1.14,e.growDiffuser,0,p-.028,0,{parent:h,uv:!1});for(let g=0;g<4;g++){let m=new P.Group;m.position.set((a()-.5)*.34,d+.135,-.44+g*.29+(a()-.5)*.05);let y=.88+a()*.52,S=(g+l)%2===0?e.leaf:e.leaf2;for(let x=0;x<8;x++){let M=new P.Mesh(o,S),f=x/8*Math.PI*2+a()*.45;M.rotation.set(.22+a()*.45,f,0,"YXZ"),M.scale.setScalar(y*(.76+a()*.46)),m.add(M)}h.add(m)}}let u=new P.Mesh(new P.PlaneGeometry(1.32,n-.42),e.glass);u.position.set(-.48,n*.5,0),u.rotation.y=-Math.PI/2,h.add(u),this.disposables.push(u.geometry),this.box(.022,.34,.022,e.titanium,-.51,1.32,l===0?.54:-.54,{parent:h,uv:!1})}this.plaque(Ga.hydro,1.2,.27,Jt-.03,Se-.56,3.62,{ry:-Math.PI/2})}buildRear(){let{m:e}=this,t=sa-.06,a=new P.Group;a.position.set(0,Q+1.18,t),this.scene.add(a),this.add(new P.CylinderGeometry(1.12,1.16,.24,36),e.wallDark,0,0,-.02,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(1,.12,12,40),e.titanium,0,0,-.1,{parent:a}),this.add(new P.CylinderGeometry(.92,.92,.14,32),e.graphite,0,0,-.04,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.84,.84,.08,32),e.wallDark,0,0,-.08,{parent:a,rx:Math.PI/2});for(let o=0;o<8;o++){let s=o/8*Math.PI*2,r=new P.Group;r.rotation.z=s,a.add(r),this.box(.11,.24,.1,e.titanium,0,.88,-.12,{parent:r,uv:!1}),this.box(.06,.12,.08,e.copper,0,.72,-.12,{parent:r,uv:!1})}this.add(new P.TorusGeometry(.34,.032,8,28),e.titanium,0,0,-.16,{parent:a});for(let o=0;o<3;o++){let s=this.box(.045,.66,.03,e.titanium,0,0,-.15,{parent:a,uv:!1});s.rotation.z=o*Math.PI/3}this.add(new P.CylinderGeometry(.14,.16,.08,20),e.graphite,0,0,-.15,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.11,.11,.03,18),e.podGlass,0,0,-.185,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(.84,.012,6,40),e.cyanGlow,0,0,-.11,{parent:a});for(let o of[-1,1]){this.add(new P.CylinderGeometry(.02,.02,.92,10),e.copper,o*1.18,.02,-.18,{parent:a});for(let s of[-.42,.46])this.box(.06,.05,.14,e.graphite,o*1.18,s,-.11,{parent:a,uv:!1})}this.box(.24,.44,.08,e.graphite,1.02,.92,-.06,{parent:a,uv:!1}),this.box(.18,.08,.04,e.titanium,1.02,.78,-.09,{parent:a,uv:!1}),this.airlockLamp=new P.Mesh(new P.BoxGeometry(.14,.09,.035),e.redGlow),this.airlockLamp.position.set(1.02,.98,-.095),a.add(this.airlockLamp),this.disposables.push(this.airlockLamp.geometry),this.plaque(Ga.airlock,1.32,.3,0,Se-.36,sa-.04,{ry:Math.PI}),this.box(2.1,.028,.42,e.hazardPlate,0,Q+.012,6.45,{uv:!1});for(let o of[-1,1]){let s=o*2.26;this.box(2.18,.14,.56,e.graphite,s,Q+.07,sa-.3,{uv:!1}),this.box(2.18,.18,.56,e.wallDark,s,Q+2.58,sa-.3,{uv:!1});for(let r=0;r<4;r++){let n=o*(1.48+r*.52);this.box(.49,2.34,.52,e.wallDark,n,Q+1.31,sa-.3),this.box(.44,2.22,.03,e.wallLight,n,Q+1.31,sa-.565,{uv:!1});for(let l of[Q+2.24,Q+2.18,Q+.42,Q+.36])this.box(.32,.022,.02,e.graphite,n,l,sa-.582,{uv:!1});this.box(.024,.28,.04,e.titanium,n+o*.14,Q+1.32,sa-.59,{uv:!1}),this.box(.08,.032,.015,e.copper,n-o*.08,Q+1.98,sa-.584,{uv:!1}),this.box(.028,.014,.015,r===0?e.amberGlow:e.cyanGlow,n+o*.14,Q+1.54,sa-.584,{uv:!1})}}}buildDecor(){let{m:e}=this;this.plaque(Ga.vessel,1.12,.26,-Jt+.03,Se-.62,-.05,{ry:Math.PI/2});for(let t of[-1,1])this.box(.14,.1,13.4,e.graphite,t*3.22,Se-.05,1.25,{uv:!1}),this.strip(13,.02,"warm",t*3.14,Se-.105,1.25,{rx:Math.PI/2,ry:Math.PI/2})}setStatus(e){Object.assign(this.status,e)}look(e,t){this.helm||this.helmT>.001||(this.yaw-=e,this.pitch=P.MathUtils.clamp(this.pitch-t,-1.35,1.35))}placeAtStart(){this.pos.set(0,3.2),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}placeAtAirlock(){this.pos.set(0,5.6),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}enterHelm(){this.helm||(this.helm=!0,this.yaw=P.MathUtils.euclideanModulo(this.yaw+Math.PI,Math.PI*2)-Math.PI,this.vel.set(0,0))}leaveHelm(){this.helm&&(this.helm=!1,this.pos.set(0,.55),this.yaw=0,this.pitch=Cn)}resolveCollisions(){let e=el,{x:t,y:a}=this.pos;a=Math.max(Ya+e,Math.min(sa-e,a));let o=a>$o?Jt:Uo+(Jt-Uo)*((a-Ya)/($o-Ya));t=Math.max(-o+e,Math.min(o-e,t));for(let s of al)if(s.type==="circle"){let r=t-s.x,n=a-s.z,l=Math.hypot(r,n),c=s.r+e;if(l<c){let h=l>1e-5?c/l:1;t=l>1e-5?s.x+r*h:s.x+c,a=l>1e-5?s.z+n*h:s.z}}else{let r=Math.max(s.x0,Math.min(s.x1,t)),n=Math.max(s.z0,Math.min(s.z1,a)),l=t-r,c=a-n,h=Math.hypot(l,c);if(h<e)if(h>1e-5)t=r+l/h*e,a=n+c/h*e;else{let u=[t-s.x0,s.x1-t,a-s.z0,s.z1-a],d=u.indexOf(Math.min(...u));d===0?t=s.x0-e:d===1?t=s.x1+e:d===2?a=s.z0-e:a=s.z1+e}}this.pos.set(t,a)}getInteraction(e={}){if(this.helmT>.001&&this.helm)return{id:"stand",label:"Leave the helm",key:"F"};if(this.helmT>.001)return null;let t=-Math.sin(this.yaw),a=-Math.cos(this.yaw),o=null,s=1/0;for(let n of ol){let l=n.x-this.pos.x,c=n.z-this.pos.y,h=Math.hypot(l,c);if(h>n.range)continue;let u=h<.9?1:(l*t+c*a)/h;if(u<.25)continue;let d=h-u*.8;d<s&&(s=d,o=n)}if(!o)return null;let r=o.label;return o.id==="airlock"&&(r=e.landed?"Exit ship (EVA)":"Airlock sealed \u2014 land on a world to go outside"),{id:o.id,label:r,key:o.id==="airlock"&&!e.landed?"":"F"}}update(e,t,a,o={}){if(!o.active)return;this.time+=e;let s=this.helm?1:0;if(this.helmT=P.MathUtils.clamp(this.helmT+(s?1:-1)*e*1.25,0,1),this.helm||this.helmT>0)this.speed=0;else{let l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=l*t+h*a,p=c*t+u*a,g=Math.hypot(d,p);g>1&&(d/=g,p/=g);let m=1-Math.exp(-11*e);this.vel.x+=(d*_s-this.vel.x)*m,this.vel.y+=(p*_s-this.vel.y)*m,this.pos.x+=this.vel.x*e,this.pos.y+=this.vel.y*e,this.resolveCollisions(),this.speed=this.vel.length(),this.bobPhase+=this.speed*e*2.3}let n=this.time;this.flow.offset.x=-n*.24;for(let l of this.staticHoloMats)l.uniforms.uTime.value=n;for(let l of this.dynamicHoloMats)l.uniforms.uTime.value=n;for(let l of this.spinners)l.axis==="y"?l.obj.rotation.y=n*l.rate:l.axis==="z"?l.obj.rotation.z=n*l.rate:l.axis==="bob"&&(l.obj.position.y=l.base+Math.sin(n*l.rate+l.phase)*.14);if(this.holoSweep){let l=n*.2%1;this.holoSweep.position.y=Math.sin(l*Math.PI)*.28-.02,this.holoSweep.scale.setScalar(.42+Math.sin(l*Math.PI)*.58)}this.holoStar&&this.holoStar.scale.setScalar(1+Math.sin(n*2.2)*.05),this.airlockLamp&&(this.airlockLamp.material=o.landed?this.m.greenGlow:this.m.redGlow),this.screenClock+=e,this.screenClock>.14&&this.screens.length&&(this.screenClock=0,this.screens[this.screenCursor].redraw(this.status,n),this.screenCursor=(this.screenCursor+1)%this.screens.length)}setSun(e,t,a=1){if(!e||!this.sunLight)return;this.sunLight.position.copy(e).multiplyScalar(12),t&&this.sunLight.color.copy(t);let o=Math.max(0,-e.z),s=Math.abs(e.x),r=Math.max(0,e.y),n=Math.max(0,-e.y),l=P.MathUtils.clamp(o*.98+s*.72+r*.85+n*.45,.08,1);this.sunLight.intensity=P.MathUtils.clamp(a*.52,0,1.85)*l}getEye(e){let t=Math.sin(this.bobPhase)*.028*Math.min(1,this.speed/_s);e.set(this.pos.x,Q+Jr+t,this.pos.y);let a=P.MathUtils.smootherstep(this.helmT,0,1);return a>0&&e.lerp(tl,a),e}getQuat(e){let t=P.MathUtils.smootherstep(this.helmT,0,1),a=this.yaw*(1-t),o=P.MathUtils.lerp(this.pitch,Cn,t);return e.setFromEuler(bl.set(o,a,0,"YXZ"))}get seated(){return this.helm&&this.helmT>.98}syncCamera(e,t,a,o){let s=this.camera;(Math.abs(this._camFov-e)>1e-4||Math.abs(this._camAspect-t)>1e-4)&&(this._camFov=e,this._camAspect=t,s.fov=e,s.aspect=t,s.updateProjectionMatrix()),s.position.copy(a),s.quaternion.copy(o)}renderOpaque(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,r=s.getContext(),n=s.state.buffers.stencil,l=s.autoClear;s.autoClear=!1,n.setLocked(!1),n.setMask(255),s.clear(!0,!0,!0),n.setTest(!0),n.setFunc(r.ALWAYS,1,255),n.setOp(r.KEEP,r.KEEP,r.REPLACE),n.setMask(255),n.setLocked(!0),this.camera.layers.set(Tn),s.render(this.scene,this.camera),n.setLocked(!1),s.autoClear=l}renderTransparent(){let e=this.renderer,t=e.getContext(),a=e.state.buffers.stencil,o=e.autoClear;e.autoClear=!1,a.setLocked(!1),a.setTest(!0),a.setFunc(t.EQUAL,0,255),a.setOp(t.KEEP,t.KEEP,t.KEEP),a.setMask(0),a.setLocked(!0),e.render(this._depthResetScene,this._depthResetCam),a.setLocked(!1),a.setTest(!1),this.camera.layers.set(ho),e.render(this.scene,this.camera),e.autoClear=o}render(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,r=s.autoClear;s.autoClear=!1,s.clearDepth(),this.camera.layers.enableAll(),s.render(this.scene,this.camera),s.autoClear=r}dispose(){this.tex.dispose();for(let t of this.screens)t.texture.dispose(),t.material.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());let a=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let o of a)o.map&&o.map.isCanvasTexture&&o.map.dispose(),o.dispose()});for(let t of this.disposables)t.dispose?.()}},bl=new P.Euler;var b=globalThis.THREE;function wa(i){let e=i.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}var Os=null;function Ml(){if(Os)return Os;let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#344a5e"),t.addColorStop(.28,"#7ab8d8"),t.addColorStop(.55,"#1f3446"),t.addColorStop(.82,"#4689a8"),t.addColorStop(1,"#16222d"),e.fillStyle=t,e.fillRect(0,0,256,128);let a=e.createRadialGradient(128,22,6,128,22,118);a.addColorStop(0,"rgba(255,232,196,0.75)"),a.addColorStop(.5,"rgba(210,224,240,0.22)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,80);let o=e.createRadialGradient(128,96,4,128,96,86);o.addColorStop(0,"rgba(92,226,255,0.68)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,48,256,80),e.fillStyle="rgba(8,14,22,0.34)";for(let r=32;r<256;r+=64)e.fillRect(r-3,0,6,128);let s=new b.CanvasTexture(i);return s.colorSpace=b.SRGBColorSpace,s.wrapS=s.wrapT=b.ClampToEdgeWrapping,s.needsUpdate=!0,Os=s,s}function wl(){let i=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new b.LatheGeometry(i.map(([o,s])=>new b.Vector2(o,s)),32),t=new b.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=i.map(([,,o])=>new b.Color(o));for(let o=0;o<t.count;o++){let s=a[o%i.length];t.setXYZ(o,s.r,s.g,s.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function xl({width:i,height:e,depth:t=.14,frameW:a=.12,mullionsX:o=0,mullionsY:s=0,frameMat:r,trimMat:n,glassMat:l}){let c=new b.Group,h=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),r);h.position.set(0,e*.5+a*.5,0);let u=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),r);u.position.set(0,-e*.5-a*.5,0);let d=new b.Mesh(new b.BoxGeometry(a,e,t),r);d.position.set(-i*.5-a*.5,0,0);let p=new b.Mesh(new b.BoxGeometry(a,e,t),r);p.position.set(i*.5+a*.5,0,0),c.add(h,u,d,p);let g=t*.4,m=t*.34,y=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,g),n);y.position.set(0,e*.5+a*.28,m);let S=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,g),n);S.position.set(0,-e*.5-a*.28,m);let x=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,g),n);x.position.set(-i*.5-a*.28,0,m);let M=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,g),n);M.position.set(i*.5+a*.28,0,m),c.add(y,S,x,M);let f=new b.Mesh(new b.BoxGeometry(i,e,t*.42),l);f.position.z=-t*.08,c.add(f);let C=Math.max(.055,a*.62);for(let T=1;T<=o;T++){let v=-i*.5+i*T/(o+1),A=new b.Mesh(new b.BoxGeometry(C,e+a*.3,t*.92),r);A.position.set(v,0,t*.08);let w=new b.Mesh(new b.BoxGeometry(C*.48,e,g*.9),n);w.position.set(v,0,m),c.add(A,w)}for(let T=1;T<=s;T++){let v=-e*.5+e*T/(s+1),A=new b.Mesh(new b.BoxGeometry(i+a*.3,C,t*.92),r);A.position.set(0,v,t*.08);let w=new b.Mesh(new b.BoxGeometry(i,C*.48,g*.9),n);w.position.set(0,v,m),c.add(A,w)}return c}function Bn(i,e){let t=new b.Group,a={interceptor:2.45,vanguard:2.45,meridian:2.25,atlas:2.05}[i.hull]??2.4,o=.001*a;t.scale.setScalar(o);let s=so[i.finish]??so.gunmetal_interceptor,r=Da(i),n=i.hull==="interceptor",l=i.utility==="solar_wings",c=i.wings==="swept"?1.18:.28,h=[],u=[],d=[],p=[],g=[],m=9607065,y=2698805,S=13289147;function x(O,q,se,j,ie,Y,oe,ce=0){let fe=new b.Matrix4().makeRotationZ(ce);fe.scale(new b.Vector3(ie,Y,oe)).setPosition(q,se,j),h.push({matrix:fe,color:O})}let M=new b.Color(s.primaryHex);M.r>.75&&M.g>.75&&M.b>.75&&M.multiplyScalar(.84);let f=new b.MeshPhysicalMaterial({color:M,map:i.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:i.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new b.Vector2(.92,.92),bumpMap:i.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:i.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:n?1.48:.65}),C=new b.MeshStandardMaterial({color:new b.Color(s.secondaryHex).multiplyScalar(.96),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.7,.7),roughnessMap:e.hullPanelRoughness,metalness:.66,roughness:.42,envMapIntensity:n?1.25:.75}),T=new b.MeshStandardMaterial({color:2501686,map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.55,.55),metalness:.68,roughness:.38,envMapIntensity:1.15}),v=new b.MeshStandardMaterial({color:10924222,metalness:.82,roughness:.25,envMapIntensity:1.75}),A=new b.MeshPhysicalMaterial({color:16777215,map:e.fighterSolarMap??e.solarCellMap,normalMap:e.fighterSolarNormal??null,normalScale:new b.Vector2(1.55,1.55),metalness:.44,roughness:.3,clearcoat:.42,clearcoatRoughness:.24,emissive:new b.Color(1054498),emissiveMap:e.fighterSolarMap??e.solarCellMap,emissiveIntensity:.65,envMapIntensity:1.4}),w=new b.MeshPhysicalMaterial({color:594718,metalness:.32,roughness:.04,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,emissive:new b.Color(1989762),emissiveIntensity:.28,envMapIntensity:2}),k=new b.MeshStandardMaterial({color:16745006,emissive:new b.Color(16734738),emissiveIntensity:2.6,roughness:.25,metalness:.1,toneMapped:!1}),L=new b.MeshStandardMaterial({color:9237759,emissive:new b.Color(2675455),emissiveIntensity:2.8,roughness:.2,metalness:.1,toneMapped:!1}),R=new b.MeshStandardMaterial({color:16734789,emissive:new b.Color(16720408),emissiveIntensity:1.9,roughness:.25,metalness:.2,toneMapped:!1}),I=new b.MeshStandardMaterial({color:7400703,emissive:new b.Color(1886463),emissiveIntensity:2.1,roughness:.2,metalness:.2,toneMapped:!1}),G=new b.MeshStandardMaterial({color:new b.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),F=new b.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),E=new b.MeshStandardMaterial({color:m,metalness:.72,roughness:.31,envMapIntensity:1.3}),B=E.clone();B.color.setHex(16777215),B.vertexColors=!0,B.metalness=.58,B.envMapIntensity=1.85;let z=new b.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),K=Ml(),J=new b.MeshPhysicalMaterial({color:792870,metalness:.25,roughness:.04,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new b.Color(5948652),emissiveMap:K,emissiveIntensity:.48,envMapIntensity:1.75}),Z=new b.MeshStandardMaterial({color:2107184,metalness:.62,roughness:.42,envMapIntensity:.9}),$=new b.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),de=new b.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new b.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65}),V=(O,q,se,j,ie=0,Y=0,oe=0)=>{let ce=xl({frameMat:Z,trimMat:E,glassMat:J,...O});return ce.position.set(q,se,j),ce.rotation.set(ie,Y,oe,"YXZ"),t.add(ce),ce},ge=(O,q,se,j,ie=2.6,Y=.14)=>{let oe=new b.Group;oe.position.set(q,se,j);let ce=new b.Mesh(new b.BoxGeometry(Y*3.1,Y*2.5,ie*.44),T);ce.position.z=-ie*.12,oe.add(ce);let fe=new b.Mesh(new b.BoxGeometry(Y*2.2,Y*.6,ie*.48),v);fe.position.set(0,Y*1.15,-ie*.14),oe.add(fe);let Ge=new b.Group,We=new b.Mesh(new b.CylinderGeometry(Y*.64,Y*.86,ie,10).rotateX(Math.PI/2),v);We.position.z=-ie*.5,Ge.add(We);for(let dt of[.38,.62,.84]){let He=new b.Mesh(new b.CylinderGeometry(Y*.96,Y*.96,ie*.08,10).rotateX(Math.PI/2),T);He.position.z=-ie*dt,Ge.add(He)}let Ne=new b.Mesh(new b.TorusGeometry(Y*.62,Y*.18,6,12),R);Ne.position.z=-ie,Ge.add(Ne),oe.add(Ge),O.add(oe),O.updateMatrixWorld(!0);let Ke=new b.Vector3(q,se,j-ie-.15);if(O!==t){t.updateMatrixWorld(!0),Ke.applyMatrix4(O.matrixWorld);let dt=new b.Matrix4().copy(t.matrixWorld).invert();Ke.applyMatrix4(dt)}return u.push(Ke),p.push({mesh:Ge,restZ:0}),oe},me=(O,q,se,j,ie=3.2,Y=.2)=>{let oe=new b.Group;oe.position.set(q,se,j);let ce=new b.Mesh(new b.BoxGeometry(Y*3.4,Y*2.9,ie*.48),f);ce.position.z=-ie*.1,oe.add(ce);let fe=new b.Mesh(new b.BoxGeometry(Y*3.8,Y*2,ie*.18),T);fe.position.z=-ie*.35,oe.add(fe);let Ge=new b.Group;for(let dt of[-1,1]){let He=new b.Mesh(new b.BoxGeometry(Y*1.1,Y*.58,ie*.92),v);He.position.set(0,dt*Y*.72,-ie*.54),Ge.add(He)}let We=new b.Mesh(new b.CylinderGeometry(Y*.42,Y*.48,ie*.86,10).rotateX(Math.PI/2),I);We.position.z=-ie*.52,Ge.add(We);let Ne=new b.Mesh(new b.TorusGeometry(Y*.92,Y*.2,8,16),T);Ne.position.z=-ie*.96,Ge.add(Ne),oe.add(Ge),O.add(oe),O.updateMatrixWorld(!0);let Ke=new b.Vector3(q,se,j-ie-.18);if(O!==t){t.updateMatrixWorld(!0),Ke.applyMatrix4(O.matrixWorld);let dt=new b.Matrix4().copy(t.matrixWorld).invert();Ke.applyMatrix4(dt)}return d.push(Ke),g.push({mesh:Ge,restZ:0}),oe};if(i.hull==="interceptor"){let O=new b.Shape;O.moveTo(-2.05,-.82),O.lineTo(2.05,-.82),O.lineTo(2.45,-.18),O.lineTo(1.75,.78),O.lineTo(1.05,1.05),O.lineTo(-1.05,1.05),O.lineTo(-1.75,.78),O.lineTo(-2.45,-.18),O.closePath();let q=new b.ExtrudeGeometry(O,{depth:7.4,bevelEnabled:!0,bevelThickness:.42,bevelSize:.22,bevelSegments:2});q.translate(0,0,-3.1),wa(q);let se=new b.Mesh(q,f);se.castShadow=!0,se.receiveShadow=!0,t.add(se);let j=new b.Shape;j.moveTo(-1.82,0),j.lineTo(1.82,0),j.lineTo(1.12,2.35),j.lineTo(.52,4.45),j.lineTo(-.52,4.45),j.lineTo(-1.12,2.35),j.closePath();let ie=new b.ExtrudeGeometry(j,{depth:.92,bevelEnabled:!0,bevelThickness:.24,bevelSize:.2,bevelSegments:2});ie.rotateX(-Math.PI/2),wa(ie);let Y=new b.Mesh(ie,f);Y.position.set(0,-.64,-3),t.add(Y);let oe=new b.Shape;oe.moveTo(-1.18,0),oe.lineTo(1.18,0),oe.lineTo(.62,3.65),oe.lineTo(-.62,3.65),oe.closePath();let ce=new b.ExtrudeGeometry(oe,{depth:.34,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});ce.rotateX(-Math.PI/2),wa(ce);let fe=new b.Mesh(ce,f);fe.position.set(0,.56,-3.55),fe.rotation.x=.17,t.add(fe);let Ge=new b.Mesh(new b.BoxGeometry(.95,.28,.45),T);Ge.position.set(0,-.08,-7.45),t.add(Ge);let We=new b.Mesh(new b.BoxGeometry(1.42,.24,4.2),F);We.position.set(0,-.82,-5.1),We.rotation.x=-.06,t.add(We);let Ne=new b.Shape;Ne.moveTo(-1.02,0),Ne.lineTo(1.02,0),Ne.lineTo(.74,3.85),Ne.lineTo(-.74,3.85),Ne.closePath();let Ke=new b.ExtrudeGeometry(Ne,{depth:.56,bevelEnabled:!0,bevelThickness:.16,bevelSize:.16,bevelSegments:2});Ke.rotateX(-Math.PI/2),wa(Ke);let dt=new b.Mesh(Ke,f);dt.position.set(0,.92,-.75),t.add(dt);let He=new b.Group;He.position.set(0,1.48,-3.35);let _t=new b.Mesh(new b.BoxGeometry(1.22,.62,2.38),w);_t.position.set(0,.14,0),_t.rotation.x=.16,He.add(_t);let ze=new b.Mesh(new b.BoxGeometry(1.08,.14,1.38),w);ze.position.set(0,.14,-1.52),ze.rotation.x=.48,He.add(ze);let le=[-1.05,-.22,.62,1.18];for(let ke of le){let pt=ke<-.5?1.16:1.34,gt=new b.Mesh(new b.BoxGeometry(pt,.09,.12),T);gt.position.set(0,.44-Math.max(0,-ke)*.12,ke),He.add(gt);let Yt=new b.Mesh(new b.BoxGeometry(pt*.94,.04,.05),v);Yt.position.set(0,.48-Math.max(0,-ke)*.12,ke),He.add(Yt)}for(let ke of[-1,1]){let pt=new b.Mesh(new b.BoxGeometry(.11,.14,2.95),T);pt.position.set(ke*.64,.34,-.35),pt.rotation.x=.14,He.add(pt);let gt=new b.Mesh(new b.BoxGeometry(.08,.44,2.15),w);gt.position.set(ke*.66,.1,-.15),gt.rotation.z=ke*-.28,He.add(gt)}let St=new b.Mesh(new b.BoxGeometry(.08,.12,1.45),T);St.position.set(0,.2,-1.52),St.rotation.x=.48,He.add(St),t.add(He);let vt=new b.Mesh(new b.BoxGeometry(1.52,.68,2.25),f);vt.position.set(0,1.38,-.65),vt.rotation.x=-.18,t.add(vt);for(let ke of[-1,1]){let pt=new b.Mesh(new b.BoxGeometry(.1,.05,.62),G);pt.position.set(ke*.42,1.66,-.62),pt.rotation.x=-.18,t.add(pt);let gt=new b.Mesh(new b.BoxGeometry(.14,.06,.45),G);gt.position.set(ke*1.32,1.06,-1.85),t.add(gt)}let da=new b.Mesh(new b.BoxGeometry(.76,.34,4.6),T);da.position.set(0,1.06,2.25),t.add(da);for(let ke=0;ke<7;ke++){let pt=.45+ke*.64,gt=new b.Mesh(new b.BoxGeometry(.68,.14,.32),f);gt.position.set(0,1.24-ke*.02,pt),t.add(gt);let Yt=new b.Mesh(new b.BoxGeometry(.72,.045,.09),v);Yt.position.set(0,1.31-ke*.02,pt+.12),t.add(Yt)}for(let ke of[-1,1]){let pt=new b.Mesh(new b.BoxGeometry(1.38,1.18,4.15),f);pt.position.set(ke*1.16,.56,2.15),pt.rotation.z=ke*-.14,t.add(pt);let gt=new b.Mesh(new b.BoxGeometry(1.06,.24,3.65),C);gt.position.set(ke*1.18,1.2,2.05),gt.rotation.z=ke*-.14,t.add(gt);let Yt=new b.Mesh(new b.CylinderGeometry(.98,1.14,1.1,16,1,!1).rotateX(Math.PI/2),T);Yt.position.set(ke*1.12,-.05,4.32),t.add(Yt);let Pa=new b.Mesh(new b.TorusGeometry(1.02,.075,8,24),v);Pa.position.set(ke*1.12,-.05,4.78),t.add(Pa);let Xa=new b.Mesh(new b.CylinderGeometry(.54,.64,2.75,12).rotateX(Math.PI/2),T);Xa.position.set(ke*2.42,-.34,3.65),t.add(Xa);let Qa=new b.Mesh(new b.TorusGeometry(.56,.06,6,18),v);Qa.position.set(ke*2.42,-.34,5),t.add(Qa);let $a=new b.Mesh(new b.BoxGeometry(1.25,.58,5.2),f);$a.position.set(ke*1.92,.14,-.35),$a.rotation.z=ke*-.34,t.add($a);for(let Ua=0;Ua<4;Ua++)x(y,ke*1.92,.72,-1.6+Ua*1.1,.42,.08,.62,ke*-.34);let Za=new b.Mesh(new b.BoxGeometry(.36,.44,.85),T);Za.position.set(ke*.24,-.58,4.95),t.add(Za);let Ja=new b.Mesh(new b.BoxGeometry(.24,.3,.1),L);Ja.position.set(ke*.24,-.58,5.4),t.add(Ja)}let ia=new b.Mesh(new b.BoxGeometry(3.2,.24,7.2),F);ia.position.set(0,-.96,.6),t.add(ia);for(let ke of[-1,1])ge(t,ke*1.78,.22,-3.25,2.85,.15)}else if(i.hull==="vanguard"){let O=new b.Shape;O.moveTo(-2.1,-1),O.lineTo(2.1,-1),O.lineTo(1.5,1.05),O.lineTo(-1.5,1.05),O.closePath();let q=new b.ExtrudeGeometry(O,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});q.translate(0,0,-5.25),wa(q);let se=new b.Mesh(q,f);se.castShadow=!0,se.receiveShadow=!0,t.add(se);let j=[new b.Vector2(.01,5.2),new b.Vector2(.45,4.55),new b.Vector2(1.12,2.95),new b.Vector2(1.62,1.15),new b.Vector2(1.88,0)],ie=new b.LatheGeometry(j.reverse(),24);ie.rotateX(-Math.PI/2),ie.scale(1.12,.72,1);let Y=new b.Mesh(ie,f);Y.position.set(0,.02,-5.65),Y.castShadow=!0,t.add(Y);let oe=new b.Shape;oe.moveTo(-1.52,0),oe.lineTo(1.52,0),oe.lineTo(1.18,1.45),oe.lineTo(-1.18,1.45),oe.closePath();let ce=new b.ExtrudeGeometry(oe,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});ce.rotateX(-Math.PI/2),wa(ce);let fe=new b.Mesh(ce,f);fe.position.set(0,1.3,-4.6),fe.rotation.x=.12,t.add(fe),V({width:2.34,height:.96,depth:.16,frameW:.1,mullionsX:2},0,1.04,-6.42,-.54,Math.PI,0);for(let le of[-1,1])V({width:1.86,height:.92,depth:.14,frameW:.1,mullionsX:1},le*1.76,.88,-5.52,-.36,le*(Math.PI*.5+.36),0);let Ge=new b.Mesh(new b.BoxGeometry(.42,.07,2.3),G);Ge.position.set(0,.52,-7.85),Ge.rotation.x=.26,t.add(Ge),V({width:2.36,height:2.86,depth:.14,frameW:.13,mullionsX:1,mullionsY:1},0,1.44,-2.2,-Math.PI/2,0,0);let We=.285;for(let le of[-1,1])V({width:3.16,height:1.06,depth:.14,frameW:.11,mullionsX:1},le*2.02,.54,-2.05,-We,le*Math.PI*.5,0),V({width:1.78,height:.94,depth:.14,frameW:.1,mullionsX:1},le*2.02,.58,2.35,-We,le*Math.PI*.5,0);let Ne=-1.34,Ke=(le,St,vt,da)=>{let ia=new b.Mesh(new b.BoxGeometry(le,.24,St),F);ia.position.set(vt,Ne,da),t.add(ia)};Ke(1.16,12.1,0,-.35),Ke(4.1,2.75,0,-5.08),Ke(4.1,1.85,0,.52),Ke(4.1,2.25,0,4.48);for(let le of[-1,1])Ke(.32,8.6,le*1.98,.15),V({width:1.12,height:3.12,depth:.16,frameW:.1,mullionsY:2},le*1.22,Ne-.04,-2.06,Math.PI/2,0,0),V({width:1.02,height:1.78,depth:.16,frameW:.09,mullionsY:1},le*1.18,Ne-.04,2.38,Math.PI/2,0,0);let dt=new b.Mesh(new b.BoxGeometry(1.15,.44,4.8),C);dt.position.set(0,1.54,2.65),t.add(dt);let He=new b.Mesh(new b.TorusGeometry(.66,.09,8,32),E);He.rotation.x=Math.PI/2,He.position.set(0,1.82,1.85),t.add(He);let _t=new b.Mesh(new b.CylinderGeometry(.57,.76,.3,24),C);_t.position.set(0,1.68,1.85),t.add(_t),x(y,0,0,5.81,3.32,2.14,.12),x(m,0,1.79,4.05,1.08,.095,1.75);let ze=new b.TorusGeometry(.23,.052,6,16);for(let le of[-1,1]){x(m,le*1.81,0,5.86,.14,2.68,.16,le*.29),x(S,le*1.52,1.15,5.86,.38,.12,.18),x(y,le*1.05,1.47,2.55,.76,.12,4.6),x(m,le*1.47,1.52,.65,.08,.15,8.25);for(let vt=0;vt<3;vt++)x(vt===1?y:m,le*1.03,1.55,vt*1.62+.85,.72,.08,1.48),x(S,le*.64,1.64,vt*1.62+.85,.07,.11,1.44);for(let vt of[3.2,4.65])x(y,le*.45,1.85,vt,.1,.06,.15),x(S,le*.45,1.89,vt,.055,.035,.065);x(m,le*.85,1.07,5.93,1.54,.065,.18),x(10318664,le*1.54,.33,5.92,.045,1.28,.09),x(m,le*1.46,.33,5.92,.045,1.28,.09);let St=new b.Mesh(ze,E);St.position.set(le*1.06,.64,5.99),t.add(St),x(1053207,le*1.06,.64,5.93,.42,.42,.105),x(S,le*.36,1.88,1.85,.065,.085,.74),x(m,0,1.88,1.85+le*.34,.7,.085,.07)}}else if(i.hull==="meridian"){let O=new b.CylinderGeometry(1.85,2.05,8.8,24);O.rotateX(Math.PI/2);let q=new b.Mesh(O,f);q.position.set(0,0,-1.6),q.castShadow=!0,t.add(q);let se=new b.CylinderGeometry(.65,1.85,3.6,24);se.rotateX(-Math.PI/2);let j=new b.Mesh(se,f);j.position.set(0,0,-7.8),t.add(j);let ie=new b.Mesh(new b.CylinderGeometry(1.65,1.65,4,16),z);ie.rotation.x=Math.PI/2,ie.position.set(0,0,4.6),t.add(ie);for(let oe of[-1,1]){let ce=new b.Mesh(new b.CapsuleGeometry(.78,5.2,8,16),C);ce.rotation.x=Math.PI/2,ce.position.set(oe*2.55,-.2,1.2),t.add(ce)}V({width:2.15,height:.92,depth:.16,frameW:.1,mullionsX:2},0,1.15,-6.78,-.42,Math.PI,0);for(let oe of[-1,1])V({width:1.72,height:.88,depth:.14,frameW:.09,mullionsX:1},oe*1.38,1,-5.82,-.24,oe*(Math.PI*.5+.4),0),V({width:3.1,height:1,depth:.14,frameW:.1,mullionsX:1},oe*1.72,.82,-2.9,-.42,oe*Math.PI*.5,0),V({width:1.65,height:.88,depth:.14,frameW:.09,mullionsX:1},oe*1.78,.82,.85,-.42,oe*Math.PI*.5,0);V({width:2.15,height:2.95,depth:.14,frameW:.12,mullionsX:1,mullionsY:1},0,1.94,-2.95,-Math.PI/2,0,0);let Y=(oe,ce,fe,Ge)=>{let We=new b.Mesh(new b.BoxGeometry(oe,.24,ce),F);We.position.set(fe,-1.94,Ge),t.add(We)};Y(.92,10.6,0,-1),Y(3.4,2,0,-5.3),Y(3.4,1.4,0,-.5),Y(3.4,2.1,0,3.25);for(let oe of[-1,1])V({width:.98,height:2.85,depth:.16,frameW:.09,mullionsY:2},oe*1.02,-1.98,-2.85,Math.PI/2,0,0),V({width:.88,height:1.65,depth:.16,frameW:.08,mullionsY:1},oe*.98,-1.98,1.15,Math.PI/2,0,0)}else{let O=new b.CylinderGeometry(2.8,3.25,9.6,8);O.rotateX(Math.PI/2);let q=new b.Mesh(O,f);q.castShadow=!0,t.add(q);let se=new b.Mesh(new b.CylinderGeometry(1.65,2.8,3.2,8),C);se.rotation.x=-Math.PI/2,se.position.set(0,.1,-6.3),t.add(se);for(let Y of[-1,1]){let oe=new b.Mesh(new b.BoxGeometry(1.5,2.2,7.6),f);oe.position.set(Y*3.35,-.35,.6),t.add(oe);let ce=new b.Mesh(new b.BoxGeometry(1.56,.34,4.2),G);ce.position.set(Y*3.35,.45,.2),t.add(ce)}V({width:2.65,height:1.08,depth:.18,frameW:.12,mullionsX:2},0,1.68,-5.85,-.38,Math.PI,0);for(let Y of[-1,1])V({width:1.95,height:1,depth:.15,frameW:.1,mullionsX:1},Y*1.72,1.48,-4.9,-.2,Y*(Math.PI*.5+.38),0),V({width:3.25,height:1.18,depth:.15,frameW:.11,mullionsX:1},Y*2.1,1.92,-2,-.72,Y*Math.PI*.5,0),V({width:1.8,height:1.02,depth:.15,frameW:.1,mullionsX:1},Y*2.22,1.92,2,-.72,Y*Math.PI*.5,0);let j=new b.Mesh(new b.BoxGeometry(2.74,.24,3.38),C);j.position.set(0,2.94,-1.9),t.add(j),V({width:2.45,height:3.1,depth:.15,frameW:.13,mullionsX:1,mullionsY:1},0,3.07,-1.9,-Math.PI/2,0,0);let ie=(Y,oe,ce,fe)=>{let Ge=new b.Mesh(new b.BoxGeometry(Y,.3,oe),F);Ge.position.set(ce,-2.74,fe),t.add(Ge)};ie(1.3,8.8,0,.1),ie(4.8,1.6,0,-3.9),ie(4.8,1.4,0,.55),ie(4.8,1.8,0,3.8);for(let Y of[-1,1])V({width:1.28,height:2.85,depth:.18,frameW:.11,mullionsY:2},Y*1.38,-2.82,-1.7,Math.PI/2,0,0),V({width:1.15,height:1.68,depth:.18,frameW:.1,mullionsY:1},Y*1.32,-2.82,2.1,Math.PI/2,0,0)}let he=i.hull==="atlas"?3.8:i.hull==="meridian"?2.3:i.hull==="interceptor"?2.15:2.05,Re=he+(i.hull==="meridian"?1.28:.55);if(i.wings==="bent_foils"){let q=new b.Shape;q.moveTo(0,-1.85),q.lineTo(2.85,-.85),q.lineTo(2.85,1.95),q.lineTo(0,2.95),q.closePath();let se=new b.ExtrudeGeometry(q,{depth:.44,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});se.rotateX(Math.PI/2),wa(se);let j=fe=>{let Ge=[[-2.35,.05],[-4.25,1.65],[-5.65,4.35],[-4.75,4.52],[1.15,3.65],[2.75,1.75],[2.15,.05]],We=[[-1.88,.36],[-3.68,1.72],[-4.96,4.02],[-4.46,4.14],[.82,3.32],[2.28,1.68],[1.72,.36]],Ne=St=>{let vt=St.map(([da,ia])=>new b.Vector2(da,ia*fe));return fe<0?vt.reverse():vt},Ke=new b.Shape(Ne(Ge)),dt=new b.Path(Ne(We).reverse());Ke.holes.push(dt);let He=new b.ExtrudeGeometry(Ke,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.055,bevelSegments:2});He.translate(0,0,-.12),He.rotateY(-Math.PI/2),wa(He);let _t=new b.Shape(Ne(We)),ze=new b.ExtrudeGeometry(_t,{depth:.1,bevelEnabled:!1});ze.translate(0,0,-.05),ze.rotateY(-Math.PI/2);let le=ze.attributes.uv;for(let St=0;St<le.count;St++)le.setXY(St,le.getX(St)/4.2,le.getY(St)/4.2);return{frameGeo:He,solarGeo:ze}},ie=j(1),Y=j(-1),oe=.46,ce=.24;for(let fe of[-1,1]){let Ge=fe*(he-.15),We=Ge+fe*2.85,Ne=new b.Mesh(se,f);Ne.scale.x=fe,Ne.position.set(Ge,.22,.35),t.add(Ne);let Ke=new b.Mesh(new b.BoxGeometry(2.85*.92,.62,.56),C);Ke.position.set(Ge+fe*2.85*.5,0,.72),t.add(Ke);let dt=new b.Mesh(new b.BoxGeometry(2.85*.96,.12,.16),v);dt.position.set(Ge+fe*2.85*.5,.34,.28),t.add(dt);let He=new b.Mesh(new b.BoxGeometry(1.38,.38,.32),T);He.position.set(Ge+fe*1.18,-.02,3.12),He.rotation.y=fe*.32,t.add(He);for(let ze=-2;ze<=2;ze++){let le=new b.Mesh(new b.BoxGeometry(.13,.24,.12),k);le.position.set(ze*.23,0,.14),He.add(le)}let _t=new b.Mesh(new b.CylinderGeometry(.56,.58,3.25,12).rotateX(Math.PI/2),T);_t.position.set(We,0,.85),t.add(_t);for(let ze of[-.55,.85,2.25]){let le=new b.Mesh(new b.TorusGeometry(.6,.075,6,16),v);le.position.set(We,0,ze),t.add(le)}me(t,We+fe*.12,0,-.82,3.35,.21);for(let ze of[1,-1]){let le=new b.Group;le.position.set(We+fe*.06,ze*.14,.65),le.rotation.order="YZX",le.rotation.y=fe*ce,le.rotation.z=fe*ze*oe;let{frameGeo:St,solarGeo:vt}=ze>0?ie:Y,da=new b.Mesh(St,v),ia=new b.Mesh(vt,A);le.add(da,ia);let ke=new b.Mesh(new b.BoxGeometry(.28,4.45,.22),T);ke.position.set(0,ze*2.1,-1.65),ke.rotation.x=ze*.72,le.add(ke);let pt=new b.Mesh(new b.BoxGeometry(.26,3.7,.2),T);pt.position.set(0,ze*1.95,.55),pt.rotation.x=ze*-.44,le.add(pt);let gt=new b.Mesh(new b.BoxGeometry(.3,.22,5.2),v);gt.position.set(0,ze*1.75,-.95),le.add(gt);let Yt=new b.Mesh(new b.BoxGeometry(.26,.42,4.15),f);if(Yt.position.set(fe*.24,ze*2.55,-2.55),Yt.rotation.x=ze*.54,le.add(Yt),t.add(le),ze>0)ge(le,0,ze*3.92,-4.45,1.85,.11);else{let Pa=new b.Mesh(new b.CylinderGeometry(.055,.11,1.85,8).rotateX(Math.PI/2),v);Pa.position.set(0,ze*3.92,-5.3),le.add(Pa)}}}}else if(i.wings==="delta"){let O=l?.78:5.4,q=new b.Shape;q.moveTo(0,-4.4),q.lineTo(O,1.8),q.lineTo(O,3.8),q.lineTo(0,4.1),q.closePath();let se=new b.ExtrudeGeometry(q,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});se.rotateX(Math.PI/2),wa(se);for(let j of[-1,1]){let ie=j*(he-.35),Y=new b.Mesh(se,f);Y.scale.x=j,Y.position.set(ie,-.32,.35),Y.castShadow=!0,t.add(Y);let oe=l?j*(he-.48):ie+j*(O-.08),ce=new b.Mesh(new b.BoxGeometry(.2,2.15,2.35),C);if(ce.position.set(oe+j*.2,l?1.32:.62,3.15),ce.rotation.z=j*(l?-.42:-.22),t.add(ce),l){x(S,oe+j*.64,2.31,3.15,.21,.07,2.36,ce.rotation.z),x(m,ce.position.x,1.32,4.35,.22,2.15,.08,ce.rotation.z);continue}let fe=new b.Mesh(new b.BoxGeometry(.24,.36,2.2),G);fe.position.set(oe+j*.36,1.38,3.15),fe.rotation.z=j*-.22,t.add(fe)}}else if(i.wings==="swept"){let q=new b.Shape;q.moveTo(0,-2),q.lineTo(6.4,1.6),q.lineTo(6.4-.2,2.9),q.lineTo(0,1.2),q.closePath();let se=new b.ExtrudeGeometry(q,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});se.rotateX(Math.PI/2),wa(se);for(let j of[-1,1]){let ie=new b.Mesh(se,f);ie.scale.x=j,ie.position.set(j*(he-.25),-.24,.6),t.add(ie);let Y=new b.Mesh(new b.BoxGeometry(2.1,.14,.9),G);Y.position.set(j*(he+.5),-.1,-4.1),Y.rotation.y=j*-.35,t.add(Y)}for(let j of[-1,1]){let ie=new b.Mesh(new b.BoxGeometry(.18,2.8,2.4),C);ie.position.set(j*1.45,1.65,3.8),ie.rotation.z=j*-.45,t.add(ie)}}else for(let O of[-1,1]){let q=new b.Mesh(new b.BoxGeometry(1.1,.42,7.2),C);q.position.set(O*(he+.35),-.5,1),t.add(q);let se=new b.Mesh(new b.CylinderGeometry(.32,.42,4.4,12),G);se.rotation.x=Math.PI/2,se.position.set(O*(he+.95),-.5,1.4),t.add(se)}if(u.length===0)for(let O of[-1,1])ge(t,O*(he+.2),-.1,-3.1,2.5,.14);if(d.length===0)for(let O of[-1,1])me(t,O*(he+1.05),-.35,-1.8,2.8,.19);let nt=[],ut=[],xe=wl(),Oe=i.hull==="meridian"?6.4:i.hull==="atlas"?4.7:n?3.65:5.65,mt=n?[{pos:[-1.12,-.05,Oe],scale:1.06},{pos:[1.12,-.05,Oe],scale:1.06},{pos:[-2.42,-.34,Oe+.55],scale:.54},{pos:[2.42,-.34,Oe+.55],scale:.54}]:(i.engine==="methalox"?[[0,.52,Oe],[-1.25,-.45,Oe],[1.25,-.45,Oe]]:i.engine==="nerva"?[[0,0,Oe]]:[[-1.35,0,Oe],[1.35,0,Oe]]).map(O=>({pos:O,scale:i.engine==="nerva"?1.45:i.engine==="vasimr"?1.05:.92})),qt=new b.BoxGeometry(1,1,1);qt.translate(0,0,.5);let tt=[];for(let{pos:[O,q,se],scale:j}of mt){let ie=2.15*j;tt.push([O,q,se+ie]);let Y=new b.Group;Y.position.set(O,q,se);let oe=new b.Mesh(xe,B);oe.scale.setScalar(j),oe.castShadow=!0,oe.receiveShadow=!0,Y.add(oe);let ce=new b.Mesh(new b.TorusGeometry(.54*j,.046*Math.max(.7,j),6,24),E);ce.position.z=.94*j,Y.add(ce);let fe=new b.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new b.Color(r.plumeColorCore),emissiveIntensity:n?1.35:0,toneMapped:!1});ut.push(fe);let Ge=new b.Mesh(new b.CircleGeometry(.52*j,20),fe);if(Ge.position.z=n?1.55*j:.55*j,Y.add(Ge),n){let Ke=new b.Mesh(new b.TorusGeometry(.66*j,.065*j,6,20),L);Ke.position.z=1.92*j,Y.add(Ke)}let We=ki(r.plumeColorCore,r.plumeColorOuter,nt.length);nt.push(We);let Ne=new b.Mesh(qt,We);Ne.position.z=ie,Ne.scale.setScalar(j),Ne.frustumCulled=!1,Ne.renderOrder=800,Y.add(Ne),t.add(Y)}let rt=new b.PointLight(new b.Color(r.plumeColorOuter),0,.036*a,0);if(rt.position.set(0,-.4,Oe+6.5),t.add(rt),i.utility==="weapons_array")for(let O of[-1,1]){let q=new b.Mesh(new b.BoxGeometry(.36,.32,2.35),T);q.position.set(O*1.48,1.18,.85),t.add(q);let se=new b.Mesh(new b.BoxGeometry(.14,.1,1.65),I);se.position.set(O*1.48,1.35,.85),t.add(se)}else if(l){let O=new b.BoxGeometry(5.35,.068,2.35);for(let q of[-1,1]){x(y,q*(Re-.2),c,1.52,.16,.18,3.72);for(let se of[-.12,3.16]){x(m,q*(Re-.8),c,se,1.8,.14,.14),x(y,q*(Re-.42),c,se,.25,.3,.37);let j=new b.Mesh(O,$);j.position.set(q*(Re+2.675),c,se),j.rotation.z=se>0?-q*.064:0,se>0&&(j.position.y-=.17),t.add(j)}}}else if(i.utility==="deep_dish"){let O=new b.Mesh(new b.CylinderGeometry(.14,.2,1.8,10),E);O.position.set(0,2.15,2.6),t.add(O);let q=[new b.Vector2(.01,0),new b.Vector2(.5,.1),new b.Vector2(1.15,.35),new b.Vector2(1.65,.78)],se=new b.LatheGeometry(q,24),j=new b.Mesh(se,z);j.position.set(0,2.85,2.6),j.rotation.x=-.55,t.add(j)}else if(i.utility==="radiators")for(let O of[-1,1]){let q=new b.Mesh(new b.BoxGeometry(3.4,.12,4.6),de);q.position.set(O*(he+1.4),1.35,2.6),q.rotation.z=O*.42,t.add(q)}else if(i.utility==="aux_tanks")for(let O of[-1,1]){let q=new b.Mesh(new b.CapsuleGeometry(.72,4.6,8,16),z);q.rotation.x=Math.PI/2,q.position.set(O*(he+.55),.65,1.8),t.add(q)}if(h.length){let O=new b.InstancedMesh(new b.BoxGeometry,new b.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),h.length);h.forEach(({matrix:q,color:se},j)=>{O.setMatrixAt(j,q),O.setColorAt(j,new b.Color(se))}),t.add(O)}let Rt=[],aa=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],ya=i.gear==="crater_legs"?3.4:i.gear==="hydraulic_skids"?2.6:2.9,D=i.wings==="bent_foils"?Math.max(ya,3.45):ya;for(let[O,q,se]of aa){let j=new b.Group;j.position.set(O,q,se);let ie=new b.Mesh(new b.CylinderGeometry(.14,.11,D,10),E);ie.position.y=-D*.5,j.add(ie);let Y=new b.Mesh(new b.CylinderGeometry(.19,.19,D*.45,10),C);if(Y.position.y=-D*.25,j.add(Y),i.gear==="hydraulic_skids"){let ce=new b.Mesh(new b.BoxGeometry(.45,.18,2.2),C);ce.position.y=-D,j.add(ce)}else{let ce=i.gear==="crater_legs"?.72:.48,fe=new b.Mesh(new b.CylinderGeometry(ce*.65,ce,.22,12),C);fe.position.y=-D,j.add(fe)}t.add(j);let oe=new b.Vector3(Math.sign(O),0,Math.sign(se)*.3).normalize();Rt.push({group:j,side:oe,baseAngle:Math.sign(O)*.34})}let Ye=new b.SphereGeometry(.14,8,8),U=new b.Mesh(Ye,new b.MeshBasicMaterial({color:16726832,toneMapped:!1}));i.wings==="bent_foils"?U.position.set(-(he+2.75),.56,.55):l?U.position.set(-Re-.14,c,-1.26):U.position.set(-(he+1.2),.2,-1.2),t.add(U);let te=new b.Mesh(Ye,new b.MeshBasicMaterial({color:3458905,toneMapped:!1}));te.position.copy(U.position),te.position.x*=-1,t.add(te);let ne=[],Ie=new b.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:b.AdditiveBlending,depthWrite:!1,toneMapped:!1}),Le=new b.ConeGeometry(.24,1.8,8,1,!0);Le.translate(0,.9,0);let et=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[he+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(he+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let O of et){let q=new b.Mesh(Le,Ie);q.position.set(...O.pos),q.rotation.set(...O.rot),q.visible=!1,t.add(q),ne.push({mesh:q,axis:O.axis})}let Ft=Bi(),ht=new b.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);ht.rotateX(-Math.PI/2),ht.scale(1.38,.62,1.78);let At=new b.Mesh(ht,Ft);At.position.set(0,-.15,-1.2),At.renderOrder=801,t.add(At);let xt=document.createElement("canvas");xt.width=128,xt.height=128;let Nt=xt.getContext("2d"),ft=Nt.createRadialGradient(64,64,8,64,64,62);ft.addColorStop(0,"rgba(0,0,0,0.68)"),ft.addColorStop(.55,"rgba(0,0,0,0.32)"),ft.addColorStop(1,"rgba(0,0,0,0)"),Nt.fillStyle=ft,Nt.fillRect(0,0,128,128);let Ee=new b.CanvasTexture(xt),zt=new b.Mesh(new b.CircleGeometry(7.5,24),new b.MeshBasicMaterial({map:Ee,transparent:!0,depthWrite:!1,opacity:0}));zt.rotation.x=-Math.PI/2,zt.position.y=-4.2,t.add(zt),t.traverse(O=>{let q=O;q.isMesh&&!q.material.transparent&&(q.castShadow=!0,q.receiveShadow=!0)});let Ot=(1.2+D)*o;return{root:t,plumeMaterials:nt,engineAftZ:Oe,nozzleOffsets:tt,throatMaterials:ut,entryPlasmaMaterial:Ft,gearPivots:Rt,rcsCones:ne,engineLight:rt,contactShadow:zt,shipScaleKm:o,hullScale:a,gearFootOffsetKm:Ot,isInterceptor:n,weaponMounts:{laserMuzzles:u,plasmaMuzzles:d,laserBarrels:p,plasmaBarrels:g},dispose:()=>{Ee.dispose(),t.traverse(O=>{O.isInstancedMesh&&O.dispose(),O.geometry&&O.geometry.dispose();let q=O.material;Array.isArray(q)?q.forEach(se=>se.dispose()):q&&q.dispose()})}}}function Sl(i,e){let t=Math.floor(i.sampleRate*e),a=i.createBuffer(2,t,i.sampleRate);for(let o=0;o<2;o++){let s=a.getChannelData(o),r=0;for(let n=0;n<t;n++){let l=n/t;r+=(Math.random()*2-1-r)*(.9-.7*l),s[n]=r*Math.pow(1-l,3)}}return a}var Wo=class{ctx=null;masterGain=null;noiseBuffer=null;hyperBus=null;hyperSub=null;hyperAirFilter=null;hyperAirGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let o=t.sampleRate*2,s=t.createBuffer(1,o,t.sampleRate),r=s.getChannelData(0),n=0,l=0,c=0;for(let K=0;K<o;K++){let J=Math.random()*2-1;n=.997*n+J*.029,l=.985*l+J*.032,c=.95*c+J*.048,r[K]=(n+l+c+J*.06)*1.4}let h=t.createBufferSource();h.buffer=s,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let g=t.createGain();g.gain.value=.16,h.connect(u),p.connect(g),g.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let m=t.createBufferSource();m.buffer=s,m.loop=!0;let y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=320,y.Q.value=1.2;let S=t.createGain();S.gain.value=0,m.connect(y),y.connect(S),S.connect(a),m.start(),this.noiseBuffer=s;let x=t.createGain();x.gain.value=.9;let M=t.createDynamicsCompressor();M.threshold.value=-20,M.knee.value=12,M.ratio.value=4,M.attack.value=.01,M.release.value=.4,x.connect(M),M.connect(a);let f=t.createConvolver();f.buffer=Sl(t,2.6);let C=t.createGain();C.gain.value=.3;let T=t.createGain();T.gain.value=.7,M.connect(C),C.connect(f),f.connect(T),T.connect(a),this.hyperBus=x;let v=t.createGain();v.gain.value=0,v.connect(x);let A=t.createBiquadFilter();A.type="lowpass",A.frequency.value=220,A.Q.value=1.1,A.connect(v);let w=t.createOscillator();w.type="sine",w.frequency.value=.31;let k=t.createGain();k.gain.value=60,w.connect(k),k.connect(A.frequency);let L=t.createOscillator();L.type="sawtooth",L.frequency.value=112,L.detune.value=-6;let R=t.createOscillator();R.type="sawtooth",R.frequency.value=168,R.detune.value=6;let I=t.createGain();I.gain.value=.45,L.connect(I),R.connect(I),I.connect(A);let G=t.createOscillator();G.type="sine",G.frequency.value=56;let F=t.createGain();F.gain.value=.5,G.connect(F),F.connect(v);let E=t.createBufferSource();E.buffer=s,E.loop=!0;let B=t.createBiquadFilter();B.type="bandpass",B.frequency.value=700,B.Q.value=.9;let z=t.createGain();z.gain.value=0,E.connect(B),B.connect(z),z.connect(v),L.start(),R.start(),G.start(),w.start(),E.start(),this.hyperAirFilter=B,this.hyperAirGain=z,this.hyperSub=G,this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=S,this.aeroFilter=y,this.hyperGain=v,this.hyperOscA=L,this.hyperOscB=R,this.hyperFilter=A,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,o,s=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&o&&!this.muted&&this.ctx.resume().catch(()=>{});let r=this.ctx.currentTime;if(!o||this.muted){this.engineGain.gain.setTargetAtTime(0,r,.08),this.aeroGain.gain.setTargetAtTime(0,r,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,r,.08);return}let n=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*n):0,c=95+e*(160+n*920);this.engineGain.gain.setTargetAtTime(l,r,.07),this.engineFilter.frequency.setTargetAtTime(c,r,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,r,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,r,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),r,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter&&this.hyperAirFilter&&this.hyperAirGain){let d=Math.max(0,Math.min(1,s));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.22:0,r,.09);let p=84+d*124;this.hyperOscA.frequency.setTargetAtTime(p,r,.12),this.hyperOscB.frequency.setTargetAtTime(p*1.5,r,.12),this.hyperSub&&this.hyperSub.frequency.setTargetAtTime(p*.5,r,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,r,.12),this.hyperAirFilter.frequency.setTargetAtTime(700+d*2600,r,.15),this.hyperAirGain.gain.setTargetAtTime(d*.5,r,.15)}}playHyperJump(e,{jump:t=!1,factor:a=1}={}){!this.initialized||!this.ctx||!this.hyperBus||this.muted||(e?this.scheduleHyperSpoolUp(t):this.scheduleHyperDropOut(a))}scheduleHyperSpoolUp(e){let t=this.ctx.currentTime+.01,a=e?2.2:1.5;if(this.scheduleToneSweep(t,{type:"sawtooth",from:58,to:300,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.16,attack:.25,detune:-8}),this.scheduleToneSweep(t,{type:"sawtooth",from:87,to:450,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.12,attack:.3,detune:8}),this.scheduleNoiseSweep(t,{type:"bandpass",from:300,to:4200,dur:a,q:1.1,peak:.2,attack:a*.8}),this.scheduleToneSweep(t,{type:"sine",from:96,to:36,dur:.9,lpFrom:400,lpTo:200,q:.7,peak:.42,attack:.03}),e){let o=t+a-.05;this.scheduleToneSweep(o,{type:"sine",from:52,to:26,dur:1.8,lpFrom:300,lpTo:120,q:.7,peak:.55,attack:.02}),this.scheduleNoiseSweep(o,{type:"lowpass",from:2200,to:300,dur:.9,q:.7,peak:.3,attack:.02})}}scheduleHyperDropOut(e=1){let t=this.ctx.currentTime+.01,a=Math.max(.25,Math.min(1,e)),o=.8+a*.65,s=84+a*124,r=42;this.scheduleToneSweep(t,{type:"sawtooth",from:s,to:r,dur:o,lpFrom:320+a*1100,lpTo:110,q:2.2,peak:.16,attack:.08,sustain:.62,sustainLevel:.58,detune:-6}),this.scheduleToneSweep(t,{type:"sawtooth",from:s*1.5,to:r*1.5,dur:o*.96,lpFrom:400+a*1300,lpTo:130,q:2.2,peak:.11,attack:.08,sustain:.62,sustainLevel:.55,detune:6}),this.scheduleToneSweep(t,{type:"triangle",from:s*2,to:r*2,dur:o*.91,lpFrom:500+a*1600,lpTo:160,q:2.6,peak:.085,attack:.09,sustain:.58,sustainLevel:.5}),this.scheduleToneSweep(t,{type:"sine",from:s*.5,to:32,dur:o,lpFrom:280,lpTo:75,q:.7,peak:.17,attack:.12,sustain:.62,sustainLevel:.5}),this.scheduleNoiseSweep(t,{type:"bandpass",from:700+a*2600,to:210,dur:o*.93,q:.9,peak:.11,attack:.08,sustain:.55,sustainLevel:.45})}createSweepGain(e,t,{peak:a,attack:o,sustain:s=0,sustainLevel:r=.55}){let n=this.ctx.createGain();return n.gain.setValueAtTime(1e-4,e),s>0&&t*s>o?(n.gain.linearRampToValueAtTime(a,e+o),n.gain.linearRampToValueAtTime(a*r,e+t*s)):n.gain.exponentialRampToValueAtTime(a,e+o),n.gain.exponentialRampToValueAtTime(1e-4,e+t),n.connect(this.hyperBus),n}scheduleToneSweep(e,{type:t,from:a,to:o,dur:s,lpFrom:r,lpTo:n,q:l,peak:c,attack:h,sustain:u=0,sustainLevel:d=.55,detune:p=0}){let g=this.ctx,m=g.createOscillator();m.type=t,m.frequency.setValueAtTime(a,e),m.frequency.exponentialRampToValueAtTime(o,e+s),m.detune.value=p;let y=g.createBiquadFilter();y.type="lowpass",y.Q.value=l,y.frequency.setValueAtTime(r,e),y.frequency.exponentialRampToValueAtTime(n,e+s);let S=this.createSweepGain(e,s,{peak:c,attack:h,sustain:u,sustainLevel:d});m.connect(y),y.connect(S),m.start(e),m.stop(e+s+.05)}scheduleNoiseSweep(e,{type:t,from:a,to:o,dur:s,q:r,peak:n,attack:l,sustain:c=0,sustainLevel:h=.55}){let u=this.ctx,d=u.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;let p=u.createBiquadFilter();p.type=t,p.Q.value=r,p.frequency.setValueAtTime(a,e),p.frequency.exponentialRampToValueAtTime(o,e+s);let g=this.createSweepGain(e,s,{peak:n,attack:l,sustain:c,sustainLevel:h});d.connect(p),p.connect(g),d.start(e,Math.random()),d.stop(e+s+.05)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playLaserShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.94+Math.random()*.12,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(2250*a,t),o.frequency.exponentialRampToValueAtTime(185*a,t+.16);let s=e.createOscillator();s.type="triangle",s.frequency.setValueAtTime(1480*a,t),s.frequency.exponentialRampToValueAtTime(130*a,t+.15);let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=4.8,r.frequency.setValueAtTime(3100*a,t),r.frequency.exponentialRampToValueAtTime(340*a,t+.16);let n=e.createGain();if(n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.28,t+.006),n.gain.exponentialRampToValueAtTime(.001,t+.18),o.connect(r),s.connect(r),r.connect(n),n.connect(this.masterGain),o.start(t),s.start(t),o.stop(t+.19),s.stop(t+.19),this.noiseBuffer){let l=e.createBufferSource();l.buffer=this.noiseBuffer;let c=e.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let h=e.createGain();h.gain.setValueAtTime(.18,t),h.gain.exponentialRampToValueAtTime(.001,t+.032),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t,Math.random()),l.stop(t+.04)}}playPlasmaShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.96+Math.random()*.08,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(180*a,t),o.frequency.exponentialRampToValueAtTime(38,t+.42);let s=e.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.42,t+.012),s.gain.exponentialRampToValueAtTime(.001,t+.44),o.connect(s),s.connect(this.masterGain),o.start(t),o.stop(t+.46);let r=e.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(680*a,t),r.frequency.exponentialRampToValueAtTime(115*a,t+.34);let n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(680*a*1.015,t),n.frequency.exponentialRampToValueAtTime(112*a,t+.34);let l=e.createBiquadFilter();l.type="bandpass",l.Q.value=3.8,l.frequency.setValueAtTime(1600*a,t),l.frequency.exponentialRampToValueAtTime(220,t+.36);let c=e.createGain();if(c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.24,t+.015),c.gain.exponentialRampToValueAtTime(.001,t+.38),r.connect(l),n.connect(l),l.connect(c),c.connect(this.masterGain),r.start(t),n.start(t),r.stop(t+.4),n.stop(t+.4),this.noiseBuffer){let h=e.createBufferSource();h.buffer=this.noiseBuffer;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.setValueAtTime(2200,t),u.frequency.exponentialRampToValueAtTime(320,t+.34);let d=e.createGain();d.gain.setValueAtTime(.22,t),d.gain.exponentialRampToValueAtTime(.001,t+.36),h.connect(u),u.connect(d),d.connect(this.masterGain),h.start(t,Math.random()),h.stop(t+.38)}}playWeaponImpact(e,t=.2){if(!this.initialized||!this.ctx||!this.masterGain||this.muted||!this.noiseBuffer)return;let a=Math.max(.06,Math.min(1,1/(1+t*1.4))),o=this.ctx,s=o.currentTime,r=e==="plasma",n=r?.55:.28,l=o.createBufferSource();l.buffer=this.noiseBuffer;let c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?980:1400,s),c.frequency.exponentialRampToValueAtTime(110,s+n);let h=o.createGain();h.gain.setValueAtTime((r?.34:.2)*a,s),h.gain.exponentialRampToValueAtTime(.001,s+n),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(s,Math.random()),l.stop(s+n+.02)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),o.gain.setValueAtTime(.09,t),o.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(o),o.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var _=globalThis.THREE,In=.03,Ea="star-prime",Cl=24;function Tl(i){return{id:Ea,name:i.name,category:"star",biome:"star",landable:!0,radius:i.radius,mu:i.mu,soiRadius:i.safeOrbitRadius*1.75,surfaceGravity:i.mu/(i.radius*i.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var Pl=.8,Al=10,kl=.05,Ko=new _.Vector3,Ve=new _.Vector3,jo=new _.Vector3,va=new _.Vector3,Ca=new _.Vector3,Pt=new _.Vector3,ct=new _.Vector3,xa=new _.Vector3,Ta=new _.Vector3,Oa=new _.Vector3,Yo=new _.Vector3,Sa=new _.Vector3,ga=new _.Vector3,Xo=new _.Vector3,Rl=new _.Color(1,1,1),Ws=new _.Raycaster;Ws.firstHitOnly=!0;var Ln=new _.Vector2,Ks=[[0,0]];for(let i=0;i<8;i++)Ks.push([Math.cos(i/8*Math.PI*2),Math.sin(i/8*Math.PI*2)]);var Bl=new _.Vector3(1,0,0),Il=new _.Vector3(0,1,0),Ll=new _.Vector3(0,0,1),Hs=new _.Vector3,Gn=new _.Vector3,$s=new _.Quaternion,Ha=new _.Quaternion,mo=new _.Quaternion,En=new _.Quaternion,Fn=new _.Quaternion,Qo=new _.Quaternion,zn=new _.Quaternion,_n=new _.Quaternion,Us=new _.Matrix4,fc=new _.Quaternion;function qs(i,e,t,a=1){let o=za(i,e),s=za(i,t);return En.set(o[0],o[1],o[2],o[3]),Fn.set(s[0],s[1],s[2],s[3]),Qo.copy(Fn).multiply(En.invert()),a<1&&(zn.identity(),Qo.copy(zn).slerp(Qo,Math.max(0,Math.min(1,a)))),Qo}function Gl(){try{let i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,o=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(o)}catch{return!0}}var Zo=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;hyperTrails=[];trailFrameShift=[0,0,0];weapons;selectedWeapon="laser";fireLaserHold=!1;firePlasmaHold=!1;pointerDragDist=0;weaponFlashKind=null;weaponFlashUntilS=0;afterburnAmount=0;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new _.Quaternion;targetQuat=new _.Quaternion;hyperLockedQuat=new _.Quaternion;currentTurnRate=0;angularVel=new _.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;interiorMode="walk";holoClock=1;_holoKey=0;_holoSys=null;_intEye=new _.Vector3;_intQuat=new _.Quaternion;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new _.Vector3(.025,.012,.035);currentCamUp=new _.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,o){this.container=e,this.callbacks=o,this.isSoftwareGl=Gl(),this.shipConfig={...a},this.shipSpecs=Da(this.shipConfig),this.audio=new Wo,this.renderer=new _.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!0}),this.renderer.outputColorSpace=_.SRGBColorSpace,this.renderer.toneMapping=_.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=_.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new Ro(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.lensFlare=this.isSoftwareGl?null:new Bo(this.renderer),this.flareOccluders=[],this.flareShipMeshes=[],this.flareVisibility=0,this.flareColor=new _.Color(1,.95,.85),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new _.Scene,this.scene.environment=cn(this.renderer),this.scene.environmentIntensity=.48;let s=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new _.PerspectiveCamera(56,s,5e-4,15e6),this.sunLight=new _.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let r=.065;this.sunLight.shadow.camera.left=-r,this.sunLight.shadow.camera.right=r,this.sunLight.shadow.camera.top=r,this.sunLight.shadow.camera.bottom=-r,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new _.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new _.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new _.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=hn(this.renderer),this.backdrop=No(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new _.Group,this.scene.add(this.starGroup);let n=new _.BufferGeometry,l=new _.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new _.Line(n,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let y=0;y<this.dustCount;y++)this.dustPositions[y*3]=(Math.random()-.5)*.14,this.dustPositions[y*3+1]=(Math.random()-.5)*.14,this.dustPositions[y*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new _.CanvasTexture(c),p=new _.BufferGeometry;p.setAttribute("position",new _.BufferAttribute(this.dustPositions,3));let g=new _.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:_.AdditiveBlending});this.dustPoints=new _.Points(p,g),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new xo,this.scene.add(this.hyperdriveVisual.group),this.weapons=new ko(this.scene),this.buildShipVisuals(),this.orbitDist=.036*this.camScale,this.interior=new qo(this.renderer,{shadows:!this.isSoftwareGl}),this.interior.placeAtStart(),this.currentStarNode=vo(),this.system=qa(t===this.currentStarNode.seed?this.currentStarNode:t);let m=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,m),this.spawnAtPlanet(m,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let o of this.hyperTrails)o.clear();this.weapons?.clearAll();for(let o of this.planetVisuals.values())this.scene.remove(o.group),o.dispose();this.planetVisuals.clear();for(let o of this.asteroidBeltVisuals)this.scene.remove(o.group),o.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let o=this.starGroup.children[0];this.starGroup.remove(o),o.geometry&&o.geometry.dispose();let s=o.material;s&&!Array.isArray(s)&&s.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new Io(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new Lo(e.star),this.starGroup.add(this.pulsarVisual.group);else{let o=new _.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=Mo(e.star);let s=new _.Mesh(o,this.starSurfaceMat);this.starGroup.add(s);let r=18,n=e.star.radius*r,l=new _.PlaneGeometry(n,n);this.starCoronaMat=wo(e.star,r/2),this.starCoronaMesh=new _.Mesh(l,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let o of e.planets){let s=new Do(o,this.textures,o.id!==t);this.planetVisuals.set(o.id,s),this.scene.add(s.group)}for(let o of e.asteroidBelts){let s=new Eo(o,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(s),this.scene.add(s.group)}let a=Aa(e.sector);this.neighborStarsVisual=new Fo(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(u=>u.treeTrunkInstanced),a=e.find(u=>u.treeCanopyInstanced&&!u.treeTrunkInstanced),o=t??a??e.find(u=>u.planet.landable),s=o?.ensureNearPatch(),r=this.sunLight.castShadow,n=this.builtShip.root.visible,l=this.builtShip.contactShadow.visible;if(this.sunLight.castShadow=!this.isSoftwareGl,this.builtShip.root.visible=!0,this.builtShip.contactShadow.visible=!0,this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!o){this.sunLight.castShadow=r,this.builtShip.root.visible=n,this.builtShip.contactShadow.visible=l;return}let c=[...o.propGroup.children];t&&a&&c.push(a.treeCanopyInstanced,a.treeFarInstanced);let h=this.renderer.getViewport(new _.Vector4);try{for(let u of c)u.visible=!0,u.count=1;o.mesoPatch.visible=s.visible=!0,s.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(h),s.frustumCulled=!0,o.mesoPatch.visible=s.visible=!1;for(let u of c)u.visible=!1,u.count=u.instanceMatrix.count;this.sunLight.castShadow=r,this.builtShip.root.visible=n,this.builtShip.contactShadow.visible=l}}regenerateSystem(e){if(this.system=qa(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=No(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=qa(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=No(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(o=>o.biome==="terrestrial")||this.system.planets.find(o=>o.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0,{jump:!0}),this.flushTelemetryNow()}spawnAtCentralStar(){let e=gi(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new _.Vector3(...e.forward).normalize(),a=new _.Vector3(...e.up).normalize(),o=new _.Vector3().crossVectors(t,a).normalize(),s=new _.Vector3().crossVectors(o,t).normalize(),r=new _.Matrix4().makeBasis(o,s,t.clone().negate());this.shipQuat.setFromRotationMatrix(r),this.targetQuat.copy(this.shipQuat),ct.set(0,0,-1).applyQuaternion(this.shipQuat),Pt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(ct).multiplyScalar(-.029*this.camScale).addScaledVector(Pt,.0095*this.camScale),this.currentCamUp.copy(Pt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let o=this.system.planets.find(p=>p.id===e)||this.system.planets[0],s=Lt(o,this.system.planets,this.simTimeS),r,n,l,c=null;if(o.category==="comet"){let p=Me(ve(s.position,-1)),g=ve(p,-1),m=Me(Tt([0,1,0],p)),y=Me([m[0]*.88+p[0]*.34,.26,m[2]*.88+p[2]*.34]),S=o.radius*5.4;r=Ue(s.position,ve(y,S));let x=Ue(s.position,ve(g,o.radius*1.4)),M=Me(st(x,r));n=new _.Vector3(...M).normalize(),l=new _.Vector3(0,1,0)}else if(a&&o.category==="planet"){let p=vi(o,this.system.planets,this.simTimeS);r=p.position,n=new _.Vector3(...p.forward).normalize(),l=new _.Vector3(...p.up).normalize(),c=p.velocity}else{let p=o.category==="asteroid"?Math.max(t,1.55):o.category==="dwarf_planet"?Math.max(t,.62):t,g=fi(o,this.system.planets,this.simTimeS,p);r=g.position,n=o.category==="asteroid"?new _.Vector3(...Me(st(s.position,g.position))).normalize():new _.Vector3(...g.forward).normalize(),l=new _.Vector3(...g.up).normalize()}this.shipPos=[...r],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...s.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=o.id;let h=new _.Vector3().crossVectors(n,l).normalize(),u=new _.Vector3().crossVectors(h,n).normalize(),d=new _.Matrix4().makeBasis(h,u,n.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),ct.set(0,0,-1).applyQuaternion(this.shipQuat),Pt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(ct).multiplyScalar(-.029*this.camScale).addScaledVector(Pt,.0115*this.camScale),this.currentCamUp.copy(Pt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}buildShipVisuals(){this.builtShip=Bn(this.shipConfig,this.textures),this.hullScale=this.builtShip.hullScale,this.camScale=this.hullScale*.82,this.hullClearKm=.0018*this.hullScale,this.scene.add(this.builtShip.root),this.engineLightOffset=this.builtShip.engineLight.position.clone(),this.scene.add(this.builtShip.engineLight),this.hyperTrails=this.builtShip.nozzleOffsets.map((e,t)=>new To(t));for(let e of this.hyperTrails)this.scene.add(e.group)}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Da(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.engineLight),this.scene.remove(this.builtShip.root),this.builtShip.dispose();for(let a of this.hyperTrails)this.scene.remove(a.group),a.dispose();this.buildShipVisuals()}setGameState(e){e==="playing"&&this.gameState==="title"&&!this.eva&&this.interiorMode==="walk"&&this.interior.placeAtStart(),this.gameState=e,e!=="playing"&&(this.keys.clear(),this.fireLaserHold=!1,this.firePlasmaHold=!1,this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.fireLaserHold=!1,this.firePlasmaHold=!1,this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036*this.camScale,ct.set(0,0,-1).applyQuaternion(this.shipQuat),Pt.set(0,1,0).applyQuaternion(this.shipQuat),xa.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,o=Math.sin(this.orbitPitch)*t+.003*this.camScale,s=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(xa).multiplyScalar(a).addScaledVector(Pt,o).addScaledVector(ct,-s),this.currentCamUp.copy(Pt)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}get canFireWeapons(){return this.gameState==="playing"&&this.overlayView==="none"&&!this.eva&&this.interiorMode==="helm"&&!this.hyperSpeedActive&&!this.hyperStopping}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser",this.weapons?.setSelectedWeapon(this.selectedWeapon),this.audio.playChime(this.selectedWeapon==="plasma"?480:720),this.flushTelemetryNow()}setWeaponHold(e,t){this.audio.unlock(),e==="plasma"?(this.firePlasmaHold=!!t,t&&this.firePlasma()):(this.fireLaserHold=!!t,t&&this.fireLaser())}fireLaser(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.fireLaser({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playLaserShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.018),this.weaponFlashKind="laser",this.weaponFlashUntilS=this.elapsedRealS+.12),e}firePlasma(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.firePlasma({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playPlasmaShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.065),this.weaponFlashKind="plasma",this.weaponFlashUntilS=this.elapsedRealS+.2),e}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=Ra(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,o=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(o,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=Ra(this.shipPos,this.system,this.simTimeS),a=st(this.shipPos,t.bodyPos),o=Fe(a),s=Qt(t.body,this.simTimeS,Me(a)),{surfaceRadiusKm:r}=oa(t.body,s),n=o-r;if(!pi(this.isLanded,n)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Fe(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1,{factor:this.hyperSpeedFactor}))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=Xt(e,this.simTimeS,this.landedLocalDir),o=(e.terrain?.maxElevation??0)+6;this.shipPos=Ue(t.position,ve(a,e.radius+o)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Ra(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(S=>S.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let o=Lt(a,this.system.planets,this.simTimeS),s=Me(ve(o.position,-1)),r=Me(Tt([0,1,0],s)),n=Me([s[0]*.78+r[0]*.52,.24,s[2]*.78+r[2]*.52]),l=-999;for(let S=0;S<42;S++){let x=(S-18)*.085,M=.06+S%7*.065,f=Me([s[0]*Math.cos(x)+r[0]*Math.sin(x),M,s[2]*Math.cos(x)+r[2]*Math.sin(x)]),C=Qt(a,this.simTimeS,f),T=Fa(C,a.terrain,6),{slopeDeg:v}=oa(a,C),A=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,w=0;T.normalized>A?w+=20:w-=50,T.normalized>A&&T.normalized<.44&&(w+=16),v<14&&(w+=10),w+=ta(f,s)*12,w>l&&(l=w,n=f)}let c=Qt(a,this.simTimeS,n),{surfaceRadiusKm:h}=oa(a,c),u=.24;this.shipPos=Ue(o.position,ve(n,h+u));let d=Me(Tt([0,1,0],n));this.relVel=[0,0,0],this.shipVel=[...o.velocity];let p=new _.Vector3(...n).normalize(),g=new _.Vector3(...d).normalize(),m=new _.Vector3().crossVectors(g,p).normalize(),y=new _.Vector3().crossVectors(m,g).normalize();this.shipQuat.setFromRotationMatrix(new _.Matrix4().makeBasis(m,y,g.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,ct.set(0,0,-1).applyQuaternion(this.shipQuat),Pt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(ct).multiplyScalar(-.028*this.camScale).addScaledVector(Pt,.0068*this.camScale),this.currentCamUp.copy(Pt),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("contextmenu",this.onContextMenu),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextMenu=e=>{this.gameState==="playing"&&this.overlayView==="none"&&this.interiorMode==="helm"&&e.preventDefault()};onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0,this.fireLaserHold=!1,this.firePlasmaHold=!1};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.eva?this.toggleEva():this.interiorMode==="helm"?this.leaveHelm():this.interactInterior();else if(this.eva)a==="Space"&&fn(this.eva,this.eva.frame.body.surfaceGravity);else if(this.interiorMode!=="walk"){if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyJ"||a==="ShiftLeft"||a==="ShiftRight")this.fireLaser();else if(a==="KeyK")this.firePlasma();else if(a==="Digit1")this.setSelectedWeapon("laser");else if(a==="Digit2")this.setSelectedWeapon("plasma");else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let o=["chase","cockpit","orbit"],s=o[(o.indexOf(this.cameraMode)+1)%o.length];this.setCameraMode(s)}else if(a==="Period"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.min(o.length-1,s+1)])}else if(a==="Comma"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.max(0,s-1)])}}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}get walkingInside(){return!this.eva&&this.interiorMode==="walk"&&this.gameState==="playing"&&this.overlayView==="none"}get controllingOnFoot(){return this.controllingEva||this.walkingInside}get interiorActive(){return this.gameState!=="title"&&this.overlayView!=="hangar"&&!this.eva&&(this.interiorMode==="walk"||this.cameraMode==="cockpit")}onFootLook(e,t){this.eva?mn(this.eva,e,t):this.interior.look(e,t)}interactInterior(){if(!this.walkingInside)return;let e=this.interior.getInteraction(this.interiorContext());e&&(this.audio.playChime(560),e.id==="helm"?this.enterHelm():e.id==="map"||e.id==="hangar"?this.callbacks.onRequestOverlay?.(e.id):e.id==="airlock"&&this.isLanded&&this.toggleEva())}interiorContext(){return{landed:this.isLanded&&!!this.landedBodyId&&this.landedBodyId!==Ea,active:this.interiorActive}}enterHelm(){this.interiorMode="helm",this.interior.enterHelm(),this.cameraMode="cockpit",this.releaseEvaMouse(),this.keys.clear(),this.flushTelemetryNow()}leaveHelm(){this.interiorMode="walk",this.interior.leaveHelm(),this.keys.clear(),this.lockEvaMouse(),this.audio.playChime(440),this.flushTelemetryNow()}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingOnFoot?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingOnFoot&&document.pointerLockElement===this.renderer.domElement&&this.onFootLook(e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1)return;if(e.pointerType==="mouse"&&e.button===2){this.canFireWeapons&&(e.preventDefault(),this.audio.unlock(),this.firePlasmaHold=!0,this.firePlasma());return}if(e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingOnFoot&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist=0,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist+=Math.hypot(t,a),this.controllingOnFoot)document.pointerLockElement!==this.renderer.domElement&&this.onFootLook(t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&this.interiorMode==="helm"&&(t!==0||a!==0)){let o=e.pointerType==="touch"?.005:.003;Ha.setFromAxisAngle(Il,-t*o),mo.setFromAxisAngle(Bl,-a*o),this.targetQuat.multiply(Ha).multiply(mo).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{if(e.pointerType==="mouse"&&e.button===2){this.firePlasmaHold=!1;return}if(e.pointerId!==this.activePointerId)return;let t=this.pointerDragDist<6;this.isDragging=!1,this.activePointerId=null,t&&this.canFireWeapons&&(this.selectedWeapon==="plasma"?this.firePlasma():this.fireLaser())};onWheel=e=>{this.controllingEva?this.eva.distance=_.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.walkingInside||(this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016*this.camScale,Math.min(.11*this.camScale,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05)))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new _.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,o=4.2){let s=e.clone().normalize(),r=t.clone().normalize();Math.abs(s.dot(r))>.96&&r.set(1,0,0);let n=new _.Vector3().crossVectors(s,r).normalize(),l=new _.Vector3().crossVectors(n,s).normalize();Us.makeBasis(n,l,s.clone().negate()),mo.setFromRotationMatrix(Us),this.targetQuat.copy(mo),this.shipQuat.slerp(mo,1-Math.exp(-o*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",o=a?t*this.timeWarp:t*.4,s=this.simTimeS,r=Ra(this.shipPos,this.system,s);this.simTimeS+=o;let n=Ra(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&n.distanceKm<=n.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||n.distanceKm>n.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:Lt(n.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:r.body.id===n.body.id?r.bodyPos:Lt(n.body,this.system.planets,s).position,u=st(c.position,h);this.trailFrameShift=this.hyperSpeedActive?[0,0,0]:u;let d=st(this.shipPos,h),p=Fe(d),g=Me(d),m=Qt(n.body,s,g),{normal:y,surfaceRadiusKm:S}=oa(n.body,m),x=Xt(n.body,s,y),M=p-S,f=go(n.body,p-n.body.radius),C=this.mousePitchInput,T=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let v=0,A=0,w=0,k=0,L=0;a&&(!this.eva&&this.interiorMode==="helm"&&(this.keys.has("KeyQ")&&(v+=1),this.keys.has("KeyE")&&(v-=1),v=Math.max(-1,Math.min(1,v+this.rollInput))),A=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),w=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),!this.eva&&this.interiorMode==="walk"&&(k=A,L=w,A=0,w=0),(A!==0||w!==0||v!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),v!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let R=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(A!==0||w!==0)&&R>0){let U=this.findBody(this.landedBodyId)||n.body,te=Xt(U,s,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Ue(this.shipPos,ve(te,.003*this.hullScale))}if(!this.isLanded)if(this.autopilotMode==="descent"){let U=new _.Vector3(...g).lerp(Ve.set(...x),1-_.MathUtils.smoothstep(M,.012,.35)).normalize(),te=new _.Vector3().crossVectors(new _.Vector3(0,1,0),U);te.lengthSq()<.01&&te.set(1,0,0),this.alignShipToward(te.normalize(),U,t,4.5)}else if(this.sasMode==="surface_level"){let U=new _.Vector3(...x).normalize();ct.set(0,0,-1).applyQuaternion(this.targetQuat);let te=ct.clone().addScaledVector(U,-ct.dot(U));te.lengthSq()<.01&&te.set(1,0,0),this.alignShipToward(te.normalize(),U,t,4.2)}else{v!==0&&(Ha.setFromAxisAngle(Ll,v*1.75*t),this.targetQuat.multiply(Ha).normalize());let U=this.shipQuat.angleTo(this.targetQuat);if(U>1e-5){let te=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),ne=Math.min(te,U*6.5);this.currentTurnRate=_.MathUtils.damp(this.currentTurnRate,ne,11,t);let Ie=Math.min(U,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,Ie)}else this.currentTurnRate=_.MathUtils.damp(this.currentTurnRate,0,12,t)}}let I=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let U of this.builtShip.rcsCones)U.mesh.visible=!this.isLanded&&(U.axis==="pitch+"&&C>.1||U.axis==="pitch-"&&C<-.1||U.axis==="yaw+"&&T>.1||U.axis==="yaw-"&&T<-.1||U.axis==="roll+"&&v>.1||U.axis==="roll-"&&v<-.1||I>.08&&(U.axis==="yaw+"||U.axis==="yaw-"));let G=!1,F=null,E=c.position;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let U=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+o/3),U<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let te=Number.POSITIVE_INFINITY;for(let ht of this.system.planets){let At=Lt(ht,this.system.planets,this.simTimeS),xt=Fe(st(At.position,this.shipPos));te=Math.min(te,Math.max(0,xt-ht.radius))}ct.set(0,0,-1).applyQuaternion(this.shipQuat);let ne=[ct.x,ct.y,ct.z],Ie=mi(this.hyperSpeedFactor,te),Le=Ie*o,et=!1,Ft=1;for(let ht of this.system.planets){let At=Lt(ht,this.system.planets,this.simTimeS),xt=st(At.position,this.shipPos),Nt=Fe(xt),ft=ht.radius+(ht.terrain?.maxElevation??0)+4,Ee=ta(xt,ne);if(Ee>0&&Nt<ft)et=!0;else if(Le>.001&&Ee>0&&Ee<Le+ft){let zt=Math.max(0,Nt*Nt-Ee*Ee);if(zt<ft*ft){let O=Math.max(0,Ee-Math.sqrt(ft*ft-zt))/Le;O<Ft&&(Ft=O,et=O<=.02)}}}this.relVel=[ne[0]*Ie,ne[1]*Ie,ne[2]*Ie],this.shipVel=Ue(c.velocity,this.relVel),this.shipPos=Ue(this.shipPos,ve(this.relVel,o*Ft)),this.gForce=_.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=_.MathUtils.damp(this.hullTempC,22,2,t),(et||Ft<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-o/.22);let U=Math.max(this.hyperStopSpeedKmS/.2,15)*o,te=Fe(this.relVel);te<=U?this.relVel=[0,0,0]:this.relVel=ve(this.relVel,(te-U)/te),this.shipPos=Ue(this.shipPos,Ue(u,ve(this.relVel,o))),this.shipVel=Ue(c.velocity,this.relVel),this.gForce=_.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=_.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Fe(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let U=this.findBody(this.landedBodyId)||n.body,te=this.stateOfBody(U,this.simTimeS),{surfaceRadiusKm:ne}=oa(U,this.landedLocalDir),Ie=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,Le=Xt(U,this.simTimeS,this.landedLocalDir);this.shipPos=Ue(te.position,ve(Le,ne+Ie));let et=qs(U,s,this.simTimeS,1);this.shipQuat.premultiply(et).normalize(),this.targetQuat.premultiply(et).normalize(),this.currentCamPos.applyQuaternion(et),this.currentCamUp.applyQuaternion(et).normalize(),this.landedBodyId!==Ea&&(F=_n.copy(et),E=te.position),this.relVel=[0,0,0],this.shipVel=[...te.velocity],this.gForce=0,this.hullTempC=_.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let U=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(n.body.atmosphere.enabled){let Ee=Math.max(1,n.body.atmosphere.height);U=Math.max(0,Math.min(1,1-(M-Ee*.45)/(Ee*.55)))}else{let Ee=Math.max(12,n.body.radius*.12);U=Math.max(0,Math.min(1,1-(M-Ee*.35)/(Ee*.65)))}let te=[0,0,0],ne=Math.max(R,Fe(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){G=!0,l||(U=1);let Ee=l?p-this.system.star.radius:M;Ee<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let zt=Ee>8?Ee*.08:Ee>1.2?.14:Ee>.25?.032:Ee>.04?.01:.004;te=ve(g,-zt),ne=Math.max(zt*2.5,.08)}else a&&this.autopilotMode==="brake"?(te=[0,0,0],ne=Math.max(R,Fe(this.relVel)*2.5,.25)/.32,Fe(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(A!==0||w!==0)&&R>0&&(G=!0,ct.set(0,0,-1).applyQuaternion(this.shipQuat),xa.set(1,0,0).applyQuaternion(this.shipQuat),Ve.copy(ct).multiplyScalar(A).addScaledVector(xa,w),Ve.lengthSq()>1e-6&&Ve.normalize(),te=[Ve.x*R,Ve.y*R,Ve.z*R],ne=Math.max(R,.04)/1.5);!l&&U>1e-4&&(F=_n.copy(qs(n.body,s,this.simTimeS,U)),E=c.position);let Ie=Fe(this.relVel),Le=this.timeWarp>10?8:this.timeWarp>1?4:1,et=o/Le,Ft=ve(u,1/Le);for(let Ee=0;Ee<Le;Ee++){let zt=s+et*Ee,Ot=s+et*(Ee+1),O=Ue(h,ve(u,Ee/Le)),q=Ue(h,ve(u,(Ee+1)/Le));if(U>1e-4){let Y=qs(n.body,zt,Ot,U);Ve.set(this.shipPos[0]-O[0],this.shipPos[1]-O[1],this.shipPos[2]-O[2]).applyQuaternion(Y),this.shipPos=[O[0]+Ve.x,O[1]+Ve.y,O[2]+Ve.z],Ve.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(Y),this.relVel=[Ve.x,Ve.y,Ve.z],Ve.set(te[0],te[1],te[2]).applyQuaternion(Y),te=[Ve.x,Ve.y,Ve.z],this.shipQuat.premultiply(Y).normalize(),this.targetQuat.premultiply(Y).normalize(),this.currentCamPos.applyQuaternion(Y),this.currentCamUp.applyQuaternion(Y).normalize()}let se=st(te,this.relVel),j=Fe(se),ie=ne*et;if(j<=ie?this.relVel=te:this.relVel=Ue(this.relVel,ve(se,ie/j)),this.shipPos=Ue(this.shipPos,Ue(Ft,ve(this.relVel,et))),this.shipVel=Ue(c.velocity,this.relVel),!l&&n.body.landable){let Y=st(this.shipPos,q),oe=Fe(Y),ce=Me(Y),fe=Qt(n.body,Ot,ce),{normal:Ge,surfaceRadiusKm:We}=oa(n.body,fe),Ne=Xt(n.body,Ot,Ge),Ke=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm;if(oe<=We+Ke){let dt=ta(this.relVel,ce),He=G&&ta(te,ce)>.01;if(this.shipPos=Ue(q,ve(ce,We+Ke)),!He&&(this.autopilotMode==="descent"||dt<=0)){this.isLanded=!0,this.landedBodyId=n.body.id,this.landedLocalDir=fe,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let _t=new _.Vector3(...Ne).normalize();ct.set(0,0,-1).applyQuaternion(this.shipQuat);let ze=ct.clone().addScaledVector(_t,-ct.dot(_t));ze.lengthSq()<.01&&ze.set(1,0,0),this.alignShipToward(ze.normalize(),_t,1,20),this.audio.playTouchdown();break}else dt<0&&(this.relVel=st(this.relVel,ve(ce,dt)),this.shipVel=Ue(c.velocity,this.relVel))}}}let ht=Fe(this.relVel),At=Math.abs(ht-Ie)/Math.max(1e-4,o)*1e3/9.81;this.gForce=_.MathUtils.damp(this.gForce,At,6,t);let xt=ht*1e3,ft=22+f*Math.pow(Math.max(0,xt-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=_.MathUtils.damp(this.hullTempC,Math.min(950,ft),2.8,t)}if(this.eva&&this.updateEva(a?t:0,A,w),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let U=this.system.star.radius,te=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,ne=Fe(this.shipPos);if(ne>0&&ne<=U+te){let Ie=Me(this.shipPos),Le=ta(this.relVel,Ie);this.shipPos=ve(Ie,U+te),(Le<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=Ea,this.landedLocalDir=Qt(this.starBody,this.simTimeS,Ie),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===Ea&&(this.hullTempC=_.MathUtils.damp(this.hullTempC,950,2.8,t));let B=this.isLanded&&this.landedBodyId?(()=>{let U=this.findBody(this.landedBodyId)||n.body,te=this.stateOfBody(U,this.simTimeS);return{body:U,bodyPos:te.position,bodyVel:te.velocity,distanceKm:Fe(st(this.shipPos,te.position))}})():Ra(this.shipPos,this.system,this.simTimeS),z=st(this.shipPos,B.bodyPos),K=this.orbitingStarMode||B.distanceKm>B.body.soiRadius,J=K?[...this.relVel]:st(this.shipVel,B.bodyVel),Z=Fe(z),$=this.isLanded&&this.landedBodyId?Xt(B.body,this.simTimeS,this.landedLocalDir):Me(z),de=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Qt(B.body,this.simTimeS,$),{slopeDeg:V,surfaceRadiusKm:ge}=oa(B.body,de),me=Math.max(0,Z-ge),he=go(B.body,Z-B.body.radius),Re=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=_.MathUtils.damp(this.gearDeployAnim,Re,5.5,t);for(let U of this.builtShip.gearPivots){let te=1-this.gearDeployAnim;U.group.rotation.z=U.baseAngle*this.gearDeployAnim+Math.sign(U.baseAngle)*te*1.45,U.group.scale.y=.05+.95*this.gearDeployAnim,U.group.visible=this.gearDeployAnim>.04}let nt=R>1e-4?Math.min(1,Fe(this.relVel)/R):0,ut=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,nt*.72+(G?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=_.MathUtils.damp(this.moveVisualFactor,ut,8,t);let xe=this.moveVisualFactor,Oe=a&&A>0&&this.throttle>=Pl&&!this.eva&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping,mt=this.hyperSpeedActive?this.hyperSpeedFactor:Oe?1:0;this.afterburnAmount=_.MathUtils.damp(this.afterburnAmount,mt,mt>this.afterburnAmount?14:6,t);let qt=Fe(this.relVel),tt=this.builtShip.isInterceptor&&!this.isLanded?Math.max(xe,.28):xe;for(let U of this.builtShip.plumeMaterials){let te=U.uniforms;te.uTime.value=this.elapsedRealS,te.uThrottle.value=tt,te.uPressure.value=he*(1-this.hyperSpeedFactor),te.uHyper.value=this.hyperSpeedFactor,te.uAmount.value=this.afterburnAmount,te.uLength.value=2+4*tt+Al*this.afterburnAmount+4*this.hyperSpeedFactor,Ri(U,qt)}for(let U of this.builtShip.throatMaterials)this.builtShip.isInterceptor?U.emissiveIntensity=this.isLanded?.45:1.35+tt*1.45:U.emissiveIntensity=xe>.01?.35+xe*1.45:0;let rt=this.hyperdriveVisual.getJumpBurst(),Rt=Math.max(this.hyperSpeedFactor,rt*.85);this.builtShip.engineLight.intensity=this.interiorActive?0:xe*(.42+Rt*1.45)+rt*.85+this.afterburnAmount*1.6,Rt>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900),this.afterburnAmount>.02&&this.builtShip.plumeMaterials.length&&this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value,this.afterburnAmount);let aa=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,aa,this.elapsedRealS,this.overlayView==="none");let ya=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=ya;let D=Math.max(0,me*1e3);if(D<110&&B.body.landable){let U=Math.max(0,1-D/110)*.68;this.builtShip.contactShadow.material.opacity=U,this.builtShip.contactShadow.position.y=-Math.max(3.6,(D+1.2)/this.hullScale),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.builtShip.root.visible=!this.interiorActive,this.builtShip.engineLight.position.copy(this.engineLightOffset).applyQuaternion(this.shipQuat),this.weapons?.update({dt:t,simDt:o,elapsedS:this.elapsedRealS,shipPos:this.shipPos,shipQuat:this.shipQuat,builtShip:this.builtShip,frameShiftKm:this.trailFrameShift,coRotQuat:F,coRotCenterKm:E,dominantBody:B.body,dominantBodyPos:B.bodyPos,dominantBodyVisual:K?null:this.planetVisuals.get(B.body.id)??null,simTimeS:this.simTimeS,interiorActive:this.interiorActive,visible:this.overlayView==="none",onImpact:(U,te)=>{this.audio.playWeaponImpact(U,te),te<.25&&(this.cameraTrauma=Math.min(1,this.cameraTrauma+(U==="plasma"?.14:.06)))}}),this.canFireWeapons&&((this.fireLaserHold||this.keys.has("KeyJ")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&this.fireLaser(),(this.firePlasmaHold||this.keys.has("KeyK"))&&this.firePlasma()),this.updateInterior(t,k,L),this.updateCamera(t,$,me),this.updateHyperTrail(),this.updateWorldVisuals(B,z,J,me,he,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:xe,he,Fe(J)*1e3,a,this.hyperSpeedFactor);let Ye=performance.now();Ye-this.lastTelemetryMs>100&&(this.lastTelemetryMs=Ye,this.emitTelemetry(B,z,J,Z,me,he,V)),this.emitNavMarkers(B,J)}updateHyperTrail(){let e=this.builtShip,t=(this.hyperSpeedActive||this.hyperStopping)&&this.hyperSpeedFactor>kl,a=this.overlayView==="none"&&!this.eva;e.nozzleOffsets.forEach(([o,s,r],n)=>{Ko.set(o,s,r).multiplyScalar(e.shipScaleKm).applyQuaternion(this.shipQuat),this.hyperTrails[n].update({nowS:this.elapsedRealS,shipPosKm:this.shipPos,emitPosKm:[this.shipPos[0]+Ko.x,this.shipPos[1]+Ko.y,this.shipPos[2]+Ko.z],emitting:t,drive:this.hyperSpeedFactor,frameShiftKm:this.trailFrameShift,cameraPos:this.camera.position,visible:a})})}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Tl(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===Ea||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,o=new _.Vector3(...Xt(e,t,this.landedLocalDir)).normalize(),s=new _.Vector3(1,0,0).applyQuaternion(this.shipQuat),r=s.sub(o.clone().multiplyScalar(s.dot(o))).normalize(),n=new _.Vector3(...st(this.shipPos,a)).addScaledVector(r,.0085*this.hullScale).normalize(),l=new _.Vector3().crossVectors(o,r).normalize();this.eva=pn(Qt(e,t,n.toArray()),Qt(e,t,l.toArray())),this.evaModel||(this.evaModel=bn(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>In||(this.clearEva(),this.interiorMode="walk",this.interior.placeAtAirlock(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let o=this.planetVisuals.get(e.id).surfaceRadiusAt(Ve.fromArray(t),a);if(o!==null)return o;if(!a)return _a(e,t,7);let s=oa(e,t);return a.fromArray(s.normal),s.surfaceRadiusKm}updateEva(e,t,a){let o=this.eva,s=this.simTimeS,r=this.findBody(this.landedBodyId);vn(o,e,t,a,o.frame?.radiusKm??r.radius,r.surfaceGravity);let n=va,l=this.evaGroundRadius(r,o.localDir,n),c=new _.Vector3(...Xt(r,s,o.localDir)).normalize(),h=new _.Vector3(...Xt(r,s,o.forward)).normalize(),u=new _.Vector3().crossVectors(h,c).normalize(),d=new _.Vector3(...st(this.stateOfBody(r,s).position,this.shipPos)),p=this.evaModel;p.group.position.copy(d).addScaledVector(c,l);let g=Ve.copy(p.group.position).addScaledVector(c,o.height*.001).length();o.frame={body:r,center:d,radiusKm:l,up:c,fwd:h,right:u,distanceKm:g},p.group.quaternion.setFromRotationMatrix(Us.makeBasis(u,c,Ve.copy(h).negate())),p.group.rotateY(-o.facingYaw),n.fromArray(Xt(r,s,n.toArray())),n.applyQuaternion(Ha.copy(p.group.quaternion).invert()),p.animate(o,n)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:o}=this.eva,s=Oa.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),r=this.camera.position.copy(s).addScaledVector(e.fwd,-Math.cos(o)*a*.001).addScaledVector(e.up,Math.sin(o)*a*.001),n=jo.copy(r).sub(e.center),l=n.length(),c=Qt(e.body,this.simTimeS,n.normalize().toArray()),h=this.evaGroundRadius(e.body,c)+32e-5;l<h&&r.addScaledVector(n,h-l),this.camera.up.copy(e.up),this.camera.lookAt(s),this.currentCamPos.copy(r),this.currentCamUp.copy(e.up)}updateInterior(e,t,a){let o=this.interior;o.update(this.gameState==="playing"?e:0,this.walkingInside?t:0,this.walkingInside?a:0,this.interiorContext()),this.holoClock+=e,this.holoClock>.25&&this.interiorActive&&(this.holoClock=0,o.updateHolo(this.buildHoloData()))}buildHoloData(){this._holoSys!==this.system&&(this._holoSys=this.system,this._holoKey++);let t=this.system.planets.filter(r=>r.category==="planet"||r.category==="dwarf_planet").map(r=>{let n=Lt(r,this.system.planets,this.simTimeS).position;return{id:r.id,name:r.name,category:r.category,radius:r.radius,x:n[0],y:n[1],z:n[2],color:Ns[r.biome]??13624319,rings:!!r.rings?.enabled}}),a=t.map(r=>Math.hypot(r.x,r.z)).filter(r=>r>0),o=Math.max(1,Math.min(...a,Math.hypot(this.shipPos[0],this.shipPos[2])||1/0)),s=Math.max(o*1.5,...a);return{key:this._holoKey,bodies:t,minDist:o,maxDist:s,targetId:this.targetBodyId,starColor:this.system.star.colorHex,ship:{x:this.shipPos[0],z:this.shipPos[2]}}}updateInteriorCamera(e){let t=this.interior;t.getEye(this._intEye),t.getQuat(this._intQuat),this.camera.position.copy(this._intEye).multiplyScalar(.001).applyQuaternion(this.shipQuat),this.camera.quaternion.copy(this.shipQuat).multiply(this._intQuat),this.camera.up.set(0,1,0).applyQuaternion(this.shipQuat);let a=72+this.hyperSpeedFactor*6;Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=_.MathUtils.damp(this.camera.fov,a,7.5,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(this.camera.position),this.currentCamUp.copy(this.camera.up)}findBody(e){return e===Ea?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===Ea?{position:[0,0,0],velocity:[0,0,0]}:Lt(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let o=this.cameraTrauma*this.cameraTrauma*9e-4;if(ct.set(0,0,-1).applyQuaternion(this.shipQuat),Pt.set(0,1,0).applyQuaternion(this.shipQuat),xa.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(Pt).addScaledVector(xa,-.85).addScaledVector(ct,-.48),this.hangarFillLight.intensity=.74*_.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let s=Math.sin(this.titleOrbitAngle)*.0055*this.camScale,r=(.0155+Math.cos(this.titleOrbitAngle*.7)*.002)*this.camScale;Ta.copy(ct).multiplyScalar(-.024*this.camScale).addScaledVector(Pt,r).addScaledVector(xa,.014*this.camScale+s),this.camera.position.copy(Ta),this.camera.up.copy(Pt),Oa.copy(xa).multiplyScalar(-.0045*this.camScale).addScaledVector(Pt,-.0045*this.camScale).addScaledVector(ct,.006*this.camScale),this.camera.lookAt(Oa),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let s=Math.max(.026*this.camScale,this.orbitDist),r=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*s,n=Math.sin(this.orbitPitch)*s+.003*this.camScale,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*s;Ta.copy(xa).multiplyScalar(r).addScaledVector(Pt,n).addScaledVector(ct,-l),this.currentCamPos.lerp(Ta,1-Math.exp(-9*e)),this.currentCamUp.lerp(Pt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),Ve.crossVectors(Ta,this.currentCamUp).normalize(),Oa.copy(Ve).multiplyScalar(-.0052*this.camScale),this.camera.lookAt(Oa),this.hangarFillLight.intensity=1.25;return}if(this.interiorActive)this.updateInteriorCamera(e);else if(this.cameraMode==="orbit"){let s=Math.max(.022*this.camScale,this.orbitDist),r=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*s,n=Math.sin(this.orbitPitch)*s,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*s;Ta.copy(xa).multiplyScalar(r).addScaledVector(Pt,n).addScaledVector(ct,-l),this.currentCamPos.lerp(Ta,1-Math.exp(-9*e)),this.currentCamUp.lerp(Pt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let s=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;$s.copy(this.shipQuat).slerp(this.targetQuat,s),Hs.set(0,0,-1).applyQuaternion($s),Gn.set(0,1,0).applyQuaternion($s),Ve.copy(Gn),(this.isLanded||a<4)&&(jo.set(...t).normalize(),Ve.lerp(jo,this.isLanded?.85:.45).normalize());let r=this.hyperdriveVisual.getJumpBurst(),n=yo(this.hyperSpeedFactor,r),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=(.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+r*.005)*this.camScale,h=(.0115-l*.0046-this.hyperSpeedFactor*.0024)*this.camScale;Ta.copy(Hs).multiplyScalar(-c).addScaledVector(Ve,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(Ta,u),this.currentCamUp.lerp(Ve,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=o+this.hyperSpeedFactor*9e-5+r*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=(-.003+l*.0042+this.hyperSpeedFactor*.0024)*this.camScale;Oa.copy(Hs).multiplyScalar(.018*this.camScale).addScaledVector(Ve,p),this.camera.lookAt(Oa);let g=n.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-g)>.05&&(this.camera.fov=_.MathUtils.damp(this.camera.fov,g,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,o,s,r){let n=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(n,l,c),Yo.set(n,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(Ve.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(Ve.set(0,0,0),this.camera.position,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.lookAt(this.camera.position)),Ve.set(n,l,c);for(let z of this.asteroidBeltVisuals)z.update(Ve,this.simTimeS);let h=jo.set(t[0],t[1],t[2]).normalize(),u=h.dot(Yo),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-o/(d*1.05))):0,g=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(Yo).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let m=2.65+this.system.star.luminosity*.35,y=Math.max(0,Math.min(1,(u+.06)/.22)),S=m*(1-p*(1-y*.92));if(this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.intensity=this.overlayView==="hangar"?2.4:S,this.sunLight.color.set(this.system.star.colorHex),p>.02){let z=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=_.MathUtils.lerp(this.sunLight.color.r,1,z*.65),this.sunLight.color.g=_.MathUtils.lerp(this.sunLight.color.g,.58,z*.65),this.sunLight.color.b=_.MathUtils.lerp(this.sunLight.color.b,.26,z*.72)}this.interiorActive&&(Ha.copy(this.shipQuat).invert(),Ve.copy(Yo).applyQuaternion(Ha),this.interior.setSun(Ve,this.sunLight.color,S));let x=bo(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let z=x.midSkyColor,K=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+z[0]*.95),Math.min(1,.2+z[1]*.95),Math.min(1,.24+z[2]*.95)),this.hemiLight.groundColor.setRGB(K[0]*.42+.04,K[1]*.42+.04,K[2]*.42+.03);let J=Math.max(.45,Math.min(1.25,.48+x.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*g*J)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*g*Math.min(.36,.14+x.opticalDepth*.14),Ve.copy(h).negate();let M=Math.max(0,1-o/(e.body.radius*1.4)),f=Math.max(0,u);this.bounceLight.position.copy(Ve),this.bounceLight.intensity=this.overlayView==="hangar"?.35:M*f*_.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,x.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,x.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,x.horizonColor[2]*.95):.5);let C=Mi(u,Fe(t)-e.body.radius,e.body.radius,d,x.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(C),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=C*.94);let T=this.camera.position,v=n-T.x,A=l-T.y,w=c-T.z,k=[{kind:"star",pv:null,distSq:v*v+A*A+w*w,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],L=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),R=L?.lowRes?L:null;this.flareOccluders.length=0;for(let z of this.system.planets){let K=this.planetVisuals.get(z.id);if(!K)continue;let J=Lt(z,this.system.planets,this.simTimeS);va.set(J.position[0]-this.shipPos[0],J.position[1]-this.shipPos[1],J.position[2]-this.shipPos[2]),this.flareOccluders.push({x:va.x,y:va.y,z:va.z,r:z.radius+(z.atmosphere.enabled?z.atmosphere.height*.12:0)});let Z=!this.orbitingStarMode&&z.id===e.body.id;!R&&K.lowRes&&va.length()<z.radius*Cl&&(R=K),K===R&&K.advanceDetailUpgrade();let $=Z?o:va.length()-z.radius,de=Ca.fromArray(J.position).negate().normalize();K.update(va,de,this.system.star.colorHex,h,$,Z,this.simTimeS,T);let V=va.x-T.x,ge=va.y-T.y,me=va.z-T.z,he=V*V+ge*ge+me*me,Re=z.atmosphere.enabled?z.radius+z.atmosphere.height:0,nt=z.atmosphere.enabled&&he<Re*Re;k.push({kind:"planet",pv:K,distSq:he,insideAtmo:nt,baseOrder:10,localSkyOrder:500})}wi(k);for(let z of k)z.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(z.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(z.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=z.baseOrder+1):z.pv&&z.pv.setRenderOrder(z.baseOrder,z.insideAtmo,z.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let I=Fe(a),G=Math.min(.18,I*.08)*Math.min(12,Math.max(1,this.timeWarp)),F=I>.002?Me(a):[0,0,-1],E=.07;for(let z=0;z<this.dustCount;z++){let K=this.dustPositions[z*3]-F[0]*G*r,J=this.dustPositions[z*3+1]-F[1]*G*r,Z=this.dustPositions[z*3+2]-F[2]*G*r;K>E&&(K-=E*2),K<-E&&(K+=E*2),J>E&&(J-=E*2),J<-E&&(J+=E*2),Z>E&&(Z-=E*2),Z<-E&&(Z+=E*2),this.dustPositions[z*3]=K,this.dustPositions[z*3+1]=J,this.dustPositions[z*3+2]=Z}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let B=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||B<.02?0:B*Math.min(.32,Math.max(0,I-.06)*.09)}projectDirection(e){return Sa.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:Sa.z>=-1&&Sa.z<=1&&Math.abs(Sa.x)<=.96&&Math.abs(Sa.y)<=.94,x:(Sa.x+1)*.5,y:(1-Sa.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Fe(t),o={visible:!1,x:.5,y:.5},s={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Ca.set(t[0],t[1],t[2]).normalize(),o=this.projectDirection(Ca),Ca.negate(),s=this.projectDirection(Ca)),this.targetBodyId==="star-prime")Ca.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let n=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=Lt(n,this.system.planets,this.simTimeS);Ca.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let r=Ca.lengthSq()>1?this.projectDirection(Ca):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:o,retrograde:s,target:r})}flushTelemetryNow(){if(this.disposed)return;let e=Ra(this.shipPos,this.system,this.simTimeS),t=st(this.shipPos,e.bodyPos),o=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:st(this.shipVel,e.bodyVel),s=Fe(t),r=this.isLanded&&this.landedBodyId?this.landedLocalDir:Qt(e.body,this.simTimeS,Me(t)),{slopeDeg:n,surfaceRadiusKm:l}=oa(e.body,r),c=s-l,h=go(e.body,s-e.body.radius);this.emitTelemetry(e,t,o,s,c,h,n)}emitTelemetry(e,t,a,o,s,r,n){let l=Fe(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,g=c?l:o,m=di(h,u,d,p),y=Me(h),S=ta(u,y),x=Fe(st(u,ve(y,S))),M=e.body.id,f=e.body.name,C=o;if(this.targetBodyId==="star-prime")M="star-prime",f=this.system.star.name,C=l;else{let w=this.system.planets.find(L=>L.id===this.targetBodyId)||e.body,k=Lt(w,this.system.planets,this.simTimeS);M=w.id,f=w.name,C=Fe(st(k.position,this.shipPos))}let T=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":ui(this.isLanded,s,e.body,m,o,this.hyperSpeedActive||this.hyperStopping),v=c?"star":e.body.category,A={interior:{mode:this.eva?"eva":this.interiorMode,prompt:this.walkingInside?this.interior.getInteraction(this.interiorContext()):null},eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=In,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,g-p),terrainAltitudeM:c?Math.max(0,(g-p)*1e3):Math.max(0,s*1e3),speedMs:Fe(u)*1e3,verticalSpeedMs:S*1e3,horizontalSpeedMs:x*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:r,flightPhase:T,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:v,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:M,targetBodyName:f,targetDistanceKm:C,orbital:m,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:n,selectedWeapon:this.selectedWeapon,weaponFlashKind:this.elapsedRealS<this.weaponFlashUntilS?this.weaponFlashKind:null};this.interior.setStatus({speedMs:A.speedMs,altitudeKm:A.altitudeKm,throttle:A.throttle,fuelPct:A.fuelPct,hullTempC:A.hullTempC,phase:(T||"").toUpperCase().replace("_"," "),targetName:A.targetBodyName,targetDistanceKm:A.targetDistanceKm,systemName:A.systemName,starClass:A.starClass,gear:A.gearDeployed,hyper:A.hyperSpeedActive,targetId:A.targetBodyId,bodies:this.system.planets.filter(w=>w.category==="planet"||w.category==="dwarf_planet").map(w=>({id:w.id,name:w.name,category:w.category,color:Ns[w.biome]??13624319}))}),this.callbacks.onTelemetry(A)}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let o=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(o,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(o,5)}else this.frameId=window.setTimeout(e,90)}sampleShipClearance(e,t,a){let o=this.flareShipMeshes;o.length=0;let s=c=>{if(c.visible){c.isMesh&&!c.material?.transparent&&!c.material?.isShaderMaterial&&o.push(c);for(let h of c.children)s(h)}};if(this.builtShip?.root&&s(this.builtShip.root),this.evaModel?.group?.parent&&s(this.evaModel.group),o.length===0)return 1;let r=this.camera.aspect||1,n=Math.max(a,.02),l=0;for(let[c,h]of Ks)Ln.set(e+c*n*.8/r,t+h*n*.8),Ws.setFromCamera(Ln,this.camera),Ws.intersectObjects(o,!1).length===0&&l++;return l/Ks.length}probeSunOcclusion(){let e=this.lensFlare,t=this.system?.star;if(!e||!t||!this.starSurfaceMat||t.isBlackHole||t.isPulsar||this.overlayView==="hangar"){e&&(e.depthClear=1);return}let a=this.camera.position;ga.copy(this.starGroup.position).sub(a);let o=ga.length();if(this.camera.updateMatrixWorld(),this.camera.getWorldDirection(Xo),o<=t.radius*1.05||ga.dot(Xo)/o<=.02){e.depthClear=1;return}e.sampleOcclusion(this.camera,this.starGroup.position,t.radius)}updateLensFlare(e){let t=this.lensFlare,a=this.system?.star,o=a&&this.starSurfaceMat&&!a.isBlackHole&&!a.isPulsar&&this.overlayView!=="hangar",s=0,r=0,n=0,l=.1;if(o){let c=this.camera.position;ga.copy(this.starGroup.position).sub(c);let h=ga.length();if(h>a.radius*1.05&&(ga.multiplyScalar(1/h),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(Xo),ga.dot(Xo)>.02)){Sa.copy(c).addScaledVector(ga,1).project(this.camera),r=Sa.x,n=Sa.y;let u=Math.asin(Math.min(1,a.radius/h)),d=_.MathUtils.degToRad(this.camera.fov)*.5;l=Math.tan(u)/Math.tan(d);let p=1;for(let S of this.flareOccluders){let x=S.x-c.x,M=S.y-c.y,f=S.z-c.z,C=Math.hypot(x,M,f);if(C>=h)continue;if(C<=S.r){p=0;break}let T=Math.asin(S.r/C),v=(x*ga.x+M*ga.y+f*ga.z)/C,A=Math.acos(Math.min(1,Math.max(-1,v)));if(A>=T+u)continue;let w=_.MathUtils.smoothstep(A,T-u,T+u);T<u&&(w=Math.max(w,1-(T/u)**2)),p=Math.min(p,w)}p>0&&(p*=this.sampleShipClearance(r,n,l)),p>0&&(p*=t.depthClear);let g=Math.max(Math.abs(r),Math.abs(n)),m=1-_.MathUtils.smoothstep(g,1,1.7),y=_.MathUtils.clamp(.55+.45*(a.luminosity??1),.5,1.3);s=p*m*y}}this.flareVisibility=s>0?_.MathUtils.damp(this.flareVisibility,s,s>this.flareVisibility?10:14,e):0,o&&this.flareColor.set(a.colorHex).lerp(Rl,.4),t.update({ndcX:r,ndcY:n,intensity:this.flareVisibility,size:l,color:this.flareColor,time:this.elapsedRealS})}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t);let a=this.isSoftwareGl?1:Math.min(window.devicePixelRatio,this.interiorActive?1.5:2);if(this._pixelRatio!==a&&(this._pixelRatio=a,this.renderer.setPixelRatio(a),this.handleResize()),this.interiorActive){this.interior.renderOpaque(this.camera.fov,this.camera.aspect,this._intEye,this._intQuat);let o=this.renderer.getContext(),s=this.renderer.state.buffers.stencil,r=this.renderer.autoClear;this.renderer.autoClear=!1,s.setLocked(!1),s.setTest(!0),s.setFunc(o.EQUAL,0,255),s.setOp(o.KEEP,o.KEEP,o.KEEP),s.setMask(0),s.setLocked(!0),this.renderer.render(this.scene,this.camera),s.setLocked(!1),s.setTest(!1),this.renderer.autoClear=r,this.probeSunOcclusion(),this.interior.renderTransparent()}else this.renderer.render(this.scene,this.camera),this.probeSunOcclusion();this.bloom?.render(),this.lensFlare&&(this.updateLensFlare(t),this.lensFlare.render()),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),e.removeEventListener("contextmenu",this.onContextMenu),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose(),this.lensFlare?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.weapons?.dispose(),this.interior.dispose();for(let t of this.hyperTrails)t.dispose();this.clearEva(),this.evaModel?.dispose(),this.scene.remove(this.builtShip.engineLight),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var El={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function Ce(i,e=16,t=""){let a=El[i]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function qe(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fl(i,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:i<100?{value:i.toFixed(1),unit:"km"}:{value:Math.round(i).toLocaleString(),unit:"km"}}function zl(i){let e=i/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(i).toLocaleString(),unit:"m/s"}}function Dn(i){return Number.isFinite(i)?i<0?"SUB":`${Math.round(i)} km`:"ESC"}var _l={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},Dl=[["surface_level","Level"]],Vl=[1,10,100,1e3];function Vn(i){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
        ${Ce("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${Ce("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${Ce("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${Ce("pause",16)}
      </button>
    </div>

    <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
      <span class="mobile-roll-label">ROLL</span>
      <button type="button" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
      <button type="button" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
    </div>

    <div class="weapons-hud hidden" data-role="weapons-hud" role="group" aria-label="Combat Weapons">
      <button type="button" tabindex="-1" data-fire="laser" class="weapon-trigger-btn is-laser" title="Fire Quad Laser Blasters (Hold J / Shift / Left Click)">
        <span class="weapon-dot"></span>
        <span class="weapon-name">LASER</span>
        <kbd>J</kbd>
      </button>
      <button type="button" tabindex="-1" data-fire="plasma" class="weapon-trigger-btn is-plasma" title="Fire Heavy Plasma Cannons (Hold K / Right Click)">
        <span class="weapon-dot"></span>
        <span class="weapon-name">PLASMA</span>
        <kbd>K</kbd>
      </button>
    </div>

    <div class="walk-dot" aria-hidden="true"></div>
    <div class="interact-prompt hidden" data-role="interact-prompt" aria-live="polite"></div>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <div class="surface-controls hidden" data-role="surface-controls"></div>
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${Ce("chevronUp",14)}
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
          ${Ce("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${Dl.map(([D,Ye])=>`
            <button type="button" tabindex="-1" data-sas="${D}" class="sas-btn" title="Align ship level with horizon">${Ye}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${Ce("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${Ce("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>

          <button type="button" tabindex="-1" data-action="gear" class="dock-action-btn btn-gear" data-role="gear-btn">
            Gear Up
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${Ce("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${Vl.map(D=>`
              <button type="button" tabindex="-1" data-warp="${D}" class="warp-btn tabular-nums">${D}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let o=a.querySelector('[data-role="hyper-vignette"]'),s=a.querySelector('[data-reticle="wings"]'),r=a.querySelector('[data-reticle="top"]'),n=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),g=a.querySelector('[data-role="dom-meta"]'),m=a.querySelector('[data-role="phase-label"]'),y=a.querySelector('[data-role="vel-wrap"]'),S=a.querySelector('[data-role="vel-val"]'),x=a.querySelector('[data-role="vel-unit"]'),M=a.querySelector('[data-role="alt-val"]'),f=a.querySelector('[data-role="alt-unit"]'),C=a.querySelector('[data-role="apoapsis"]'),T=a.querySelector('[data-role="periapsis"]'),v=a.querySelector('[data-role="vspeed"]'),A=a.querySelector('[data-role="atm-bar"]'),w=a.querySelector('[data-role="hull-temp"]'),k=a.querySelector('[data-role="mute-btn"]'),L=a.querySelector('[data-role="weapons-hud"]'),R=a.querySelector('button[data-fire="laser"]'),I=a.querySelector('button[data-fire="plasma"]'),G=a.querySelector('[data-role="surface-controls"]'),F=a.querySelector('[data-role="interact-prompt"]'),E=a.querySelector('[data-role="dock-toggle"]'),B=a.querySelector('[data-role="flight-dock"]'),z=a.querySelector("#hud-throttle"),K=a.querySelector('[data-role="thr-pct"]'),J=a.querySelector('[data-role="thr-toggle"]'),Z=a.querySelector('[data-role="hyper-btn"]'),$=a.querySelector('[data-role="hyper-label"]'),de=a.querySelector('[data-role="circ-btn"]'),V=a.querySelector('[data-role="brake-btn"]'),ge=a.querySelector('[data-role="land-btn"]'),me=a.querySelector('[data-role="land-label"]'),he=a.querySelector('[data-role="antigrav-btn"]'),Re=a.querySelector('[data-role="gear-btn"]'),nt=a.querySelector('[data-role="cam-label"]'),ut=[...a.querySelectorAll("[data-sas]")],xe=[...a.querySelectorAll("[data-warp]")],Oe=null,mt=null,qt=null;z.addEventListener("input",()=>{i.onThrottleChange(Number(z.value)/100)}),a.addEventListener("pointerdown",D=>{let Ye=D.target.closest("button[data-fire]");if(Ye&&mt===null){D.preventDefault(),mt=D.pointerId,qt=Ye.dataset.fire,Ye.setPointerCapture(D.pointerId),Ye.classList.add("is-firing"),i.onWeaponHold?.(qt,!0);return}let U=D.target.closest("button[data-roll]");!U||Oe!==null||(D.preventDefault(),Oe=D.pointerId,U.setPointerCapture(D.pointerId),i.onRollChange(Number(U.dataset.roll)))});let tt=D=>{if(D.pointerId===mt){mt=null;let Ye=qt;qt=null,R?.classList.remove("is-firing"),I?.classList.remove("is-firing"),Ye&&i.onWeaponHold?.(Ye,!1)}D.pointerId===Oe&&(Oe=null,i.onRollChange(0))};a.addEventListener("pointerup",tt),a.addEventListener("pointercancel",tt),a.addEventListener("click",D=>{let Ye=D.target.closest("button[data-sas]");if(Ye){Ye.blur();let Ie=Ye.dataset.sas,Le=t?.sasMode;i.onSASChange(Le===Ie?"off":Ie);return}let U=D.target.closest("button[data-warp]");if(U){U.blur(),i.onTimeWarpChange(Number(U.dataset.warp));return}let te=D.target.closest("button[data-action]");if(!te)return;te.blur();let ne=te.dataset.action;if(ne==="map")i.onOpenMap();else if(ne==="hangar")i.onOpenHangar();else if(ne==="mute")i.onToggleMute();else if(ne==="pause")i.onPause();else if(ne==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),B.classList.toggle("hidden",e),E.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),E.innerHTML=e?`${Ce("chevronUp",14)}<span>Show Controls</span>`:`${Ce("chevronDown",14)}<span>Hide Controls</span>`;else if(ne==="thr-toggle"){let Ie=t?.throttle??0;i.onThrottleChange(Ie>.05?0:1)}else if(ne==="hyper")i.onToggleHyperSpeed();else if(ne==="circularize")i.onAutopilot("circularize");else if(ne==="brake")i.onBrake();else if(ne==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?i.onLowApproach():i.onAutopilot("descent");else if(ne==="antigrav")i.onToggleAntiGravity();else if(ne==="gear")i.onToggleGear();else if(ne==="camera"){let Ie=["chase","cockpit","orbit"],Le=t?.cameraMode||"chase",et=Ie[(Ie.indexOf(Le)+1)%Ie.length];i.onCameraChange(et)}});function rt(D,Ye,U){let te=(ne,Ie)=>{Ie.visible?(ne.style.opacity="1",ne.style.transform=`translate3d(${(Ie.x*Ye).toFixed(1)}px, ${(Ie.y*U).toFixed(1)}px, 0)`):ne.style.opacity="0"};te(c,D.prograde),te(h,D.retrograde),te(u,D.target)}function Rt(D){k.setAttribute("aria-label",D?"Unmute Audio":"Mute Audio"),k.innerHTML=D?Ce("volumeX",16,"color:#94a3b8;"):Ce("volume2",16)}function aa(D){t=D,a.dataset.flightPhase=D.flightPhase;let Ye=D.interior?.mode,U=Ye==="walk",te=Ye==="helm";a.classList.toggle("on-foot",!!D.eva||U),a.classList.toggle("walking",U);let ne=U?D.interior.prompt:null;if(F.classList.toggle("hidden",!ne),ne){let O=`${ne.key?`<kbd>${ne.key}</kbd>`:""}${ne.label}`;F.dataset.text!==O&&(F.dataset.text=O,F.innerHTML=O)}if(L.classList.toggle("hidden",!te||!!D.hyperSpeedActive),R?.classList.toggle("is-selected",D.selectedWeapon!=="plasma"),I?.classList.toggle("is-selected",D.selectedWeapon==="plasma"),G.classList.toggle("hidden",!D.eva&&!U&&!te),U)G.textContent="WASD Move \xB7 Mouse Look \xB7 F Use station \xB7 Walk to the glowing console to take the helm";else if(te)G.textContent="V Change view \xB7 Mouse steer \xB7 W/S Thrust \xB7 Q/E Roll \xB7 Click/J Laser \xB7 RMB/K Plasma \xB7 F Stand up";else if(D.eva){let O=D.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",q=D.eva.canBoard?"F Board":"Return to ship";G.textContent=`WASD Move \xB7 Space Jump \xB7 ${O} \xB7 Wheel Zoom \xB7 ${q} (${Math.round(D.eva.distanceM)} m)`}let Ie=Math.max(0,Math.min(1,D.hyperSpeedFactor));o.style.opacity=Ie>.02?String(Ie*.72):"0";let Le=D.weaponFlashKind==="laser",et=D.weaponFlashKind==="plasma";s.setAttribute("stroke",Le?"#ff4d4d":et?"#38e8ff":D.hyperSpeedActive?"#67e8f9":"#e2e8f0"),s.setAttribute("stroke-opacity",Le||et?"0.98":D.hyperSpeedActive?"0.85":"0.6"),r.setAttribute("stroke",Le?"#ff4d4d":et?"#38e8ff":D.hyperSpeedActive?"#67e8f9":"#e2e8f0"),n.setAttribute("fill",Le?"#ff3333":et?"#38e8ff":D.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",Le?"#ff4d4d":et?"#38e8ff":D.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=D.targetBodyName,p.textContent=D.dominantBodyName;let Ft=D.dominantBodyCategory==="star"?D.starClass==="BH"?"BLACK HOLE":D.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${D.starClass} STAR`:D.dominantBodyCategory.replace("_"," ").toUpperCase();g.textContent=`${D.systemName} \xB7 ${Ft}`,m.textContent=D.eva?"ON FOOT":U?"ABOARD":_l[D.flightPhase]||D.flightPhase.toUpperCase(),m.className="telemetry-phase "+(D.flightPhase==="hyperdrive"?"phase-hyperdrive":D.flightPhase==="landed"?"phase-landed":D.flightPhase==="descent"||D.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let ht=D.eva?{value:D.eva.speed.toFixed(1),unit:"m/s"}:zl(D.speedMs);S.textContent=ht.value,x.textContent=ht.unit,y.classList.toggle("is-hyper",D.hyperSpeedActive);let At=D.eva?{value:D.eva.height.toFixed(1),unit:"m AGL"}:Fl(D.altitudeKm,D.terrainAltitudeM);M.textContent=At.value,f.textContent=At.unit,C.textContent=Dn(D.orbital.apoapsisKm),T.textContent=Dn(D.orbital.periapsisKm);let xt=Math.round(D.verticalSpeedMs);v.textContent=`${xt>=0?`+${xt}`:xt} m/s`,v.style.color=xt<-25&&D.terrainAltitudeM<1e3?"#fbbf24":"",A.textContent=`ATM ${D.atmPressureAtm.toFixed(2)} bar`;let Nt=Math.round(D.hullTempC),ft=Nt>340;w.className=ft?"telemetry-heat-warn":"",w.innerHTML=ft?`${Ce("flame",12)}HULL ${Nt}\xB0C`:`HULL ${Nt}\xB0C`;let Ee=Math.round(D.throttle*100);K.textContent=`${Ee}%`,document.activeElement!==z&&(z.value=String(Ee)),J.textContent=D.throttle>.05?"Cut":"Full",ut.forEach(O=>{O.classList.toggle("is-active",D.sasMode===O.dataset.sas)});let zt=D.hyperSpeedActive||D.flightPhase!=="landed"&&D.terrainAltitudeM>=8e3;Z.disabled=!zt,Z.title=zt?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",Z.classList.toggle("is-active",D.hyperSpeedActive),Z.classList.toggle("is-ready",!D.hyperSpeedActive&&zt),$.textContent=D.hyperSpeedActive?"Hyper Active":"Hyper Speed",de&&de.classList.toggle("is-active",D.autopilotMode==="circularize"),V.classList.toggle("is-active",D.autopilotMode==="brake"),V.disabled=D.flightPhase==="landed"||D.speedMs<.5;let Ot=D.dominantBodyLandable&&D.flightPhase!=="landed";ge.classList.toggle("hidden",!Ot),ge.classList.toggle("is-active",D.autopilotMode==="descent"),me.textContent=D.autopilotMode==="descent"?"Landing Active":D.altitudeKm>28?"Descend & Land":"Auto-Land",he&&(he.setAttribute("aria-checked",String(D.antiGravityEnabled)),he.classList.toggle("is-active",D.antiGravityEnabled)),Re.classList.toggle("is-active",D.gearDeployed),Re.textContent=`Gear ${D.gearDeployed?"Down":"Up"}`,nt.textContent=D.cameraMode==="chase"?"Chase":D.cameraMode==="cockpit"?"Interior":"Orbit Cam",xe.forEach(O=>{O.classList.toggle("is-active",Number(O.dataset.warp)===D.timeWarp)})}function ya(D){a.classList.toggle("hidden",!D)}return{element:a,updateTelemetry:aa,updateNavMarkers:rt,updateMute:Rt,setVisible:ya}}function Nn(i){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
          ${Ce("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${Ce("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${Ce("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${Ce("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${Ce("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),o=e.querySelector('[data-role="speed"]'),s=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?i.onResume():h==="hangar"?i.onOpenHangar():h==="map"?i.onOpenMap():h==="new-system"?i.onNewSystem():h==="title"&&i.onReturnTitle()});function r(l,c){t.textContent=c,a.textContent=l.dominantBodyName,o.textContent=`${Math.round(l.speedMs)} m/s`,s.textContent="\u221E"}function n(l){e.classList.toggle("hidden",!l)}return{element:e,update:r,setVisible:n}}var Nl=[{id:"interceptor",label:"Sirocco Interceptor",note:"Starfighter \xB7 Quad blasters"},{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Ol=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],Hl=[{id:"bent_foils",label:"Bent Solar Foils",note:"Interceptor \xB7 Twin plasma"},{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],$l=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Ul=[{id:"weapons_array",label:"Heavy Plasma Core",note:"+40 s Isp \xB7 Overcharge"},{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],ql=Object.entries(so);function On(i){let e={...ka},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
            ${Ce("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${Ce("x",16)}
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
          <div class="hangar-grid-2" data-group="wings"></div>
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
  `;let a=t.querySelector('[data-role="caption-name"]'),o=t.querySelector("#ship-name-input"),s=t.querySelector('[data-spec="deltav"]'),r=t.querySelector('[data-spec="twr"]'),n=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),g=t.querySelector('[data-group="utility"]');c.innerHTML=ql.map(([M,f])=>`
    <button type="button" data-key="finish" data-val="${M}" aria-label="Select ${qe(f.label)} Finish" title="${qe(f.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${f.primaryHex};" data-swatch-check="${M}"></span>
      <span class="swatch-label">${qe(f.label.split(" ")[0])}</span>
    </button>
  `).join("");let m=(M,f,C)=>{M.innerHTML=C.map(T=>`
      <button type="button" data-key="${f}" data-val="${T.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${qe(T.label)}</span>
        <span class="hangar-list-note">${qe(T.note)}</span>
      </button>
    `).join("")},y=(M,f,C,T=!1)=>{M.innerHTML=C.map(v=>`
      <button type="button" data-key="${f}" data-val="${v.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${qe(v.label)}</div>
        <div class="hangar-tile-note ${T?"font-mono":""}">${qe(v.note)}</div>
      </button>
    `).join("")};m(h,"hull",Nl),m(u,"engine",Ol),y(d,"wings",Hl),y(p,"gear",$l),y(g,"utility",Ul,!0),o.addEventListener("input",()=>{i.onChange({...e,name:o.value})}),t.addEventListener("click",M=>{let f=M.target.closest("button[data-action]");if(f){f.blur(),f.dataset.action==="reset"?i.onChange({...ka}):f.dataset.action==="close"&&i.onClose();return}let C=M.target.closest("button[data-key][data-val]");if(C){let T=C.dataset.key,v=C.dataset.val;i.onChange({...e,[T]:v})}});function S(M){e={...M};let f=Da(M);a.textContent=M.name,document.activeElement!==o&&o.value!==M.name&&(o.value=M.name),s.textContent="\u221E",r.textContent=f.surfaceTWR.toFixed(2),n.textContent=`${f.dryMassTons} t`,l.textContent=`${f.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(C=>{let T=M[C.dataset.key]===C.dataset.val;C.classList.toggle("is-active",T)}),t.querySelectorAll("[data-swatch-check]").forEach(C=>{let T=M.finish===C.dataset.swatchCheck;C.innerHTML=T?Ce("check",14):""})}function x(M){t.classList.toggle("hidden",!M)}return S(e),{element:t,update:S,setVisible:x}}var Wl={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Kl={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},Hn={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function $n(i){let e="system",t="planet-1",a="all",o="4219",s={x:0,y:0,z:0},r="all",n=Aa(s),l=(n.find(f=>f.isBlackHole)||n[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function g(){return r==="exotic"?n.filter(f=>f.isBlackHole||f.isPulsar||f.spectralClass==="WD"||f.spectralClass==="RG"||f.spectralClass==="O"):r==="habitable"?n.filter(f=>f.hasHabitableWorld):n}function m(f,C,T){s={x:s.x+f,y:s.y+C,z:s.z+T},n=Aa(s),l=(n.find(A=>A.isBlackHole)||n[0]).id,y()}function y(){if(!c||!u)return;let f=c,C=h,T=n.find(E=>E.id===l)||n[0],v=g(),A=t==="star-prime",w=A?null:f.planets.find(E=>E.id===t)||f.planets[0],k=f.planets.filter(E=>E.parentId===null),L=Math.max(...k.map(E=>E.orbitRadius*(1+E.orbitEccentricity*.45)),735e3),R=a==="all"?f.planets:a==="planet"?f.planets.filter(E=>E.category==="planet"||E.category==="moon"):f.planets.filter(E=>E.category===a),I=e==="system"?`${qe(f.star.classificationLabel)} \xB7 ${f.star.solarMasses} M\u2609 \xB7 ${f.planets.length} Bodies \xB7 ${f.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${n.length} Star Systems in Sector \xB7 Current: ${qe(f.name)}`,G=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${qe(o)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${Ce("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${Ce("disc",14)}
            Jump to Black Hole
          </button>
        `,F="";if(e==="system"){let E=f.asteroidBelts.map(V=>{let ge=34+V.innerRadiusKm/L*204,me=34+V.outerRadiusKm/L*204,he=(ge+me)*.5,Re=Math.max(4,me-ge);return`<circle cx="270" cy="270" r="${he}" fill="none" stroke="${V.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${V.composition==="icy"?.14:.16}" stroke-width="${Re}" stroke-dasharray="2 5" />`}).join(""),B="";f.star.isBlackHole?B=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:f.star.isPulsar?B=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:B=`
          <circle cx="270" cy="270" r="20" fill="${f.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${f.star.colorHex}" />
        `;let z=k.map((V,ge)=>{let me=34+V.orbitRadius/L*204,he=V.orbitEccentricity,Re=me*Math.sqrt(Math.max(.15,1-he*he)),nt=me*he,ut=V.category==="comet"?ge*53%360:0,xe=ut*Math.PI/180,Oe=V.orbitPhase0+(V.category==="comet"?0:ge*.62),mt=Math.cos(Oe)*me-nt,qt=Math.sin(Oe)*Re,tt=270+mt*Math.cos(xe)-qt*Math.sin(xe),rt=270+mt*Math.sin(xe)+qt*Math.cos(xe),Rt=t===V.id,aa=C===V.id,ya=f.planets.filter(ht=>ht.parentId===V.id),D=tt-270,Ye=rt-270,U=Math.sqrt(D*D+Ye*Ye)||1,te=tt+D/U*22,ne=rt+Ye/U*22,Ie=V.biome==="gas_giant"||V.biome==="ringed_ice_giant"?8:V.category==="planet"?5.6:V.category==="dwarf_planet"?4.4:3.8,Le=270-nt*Math.cos(xe),et=270-nt*Math.sin(xe),Ft=ya.map((ht,At)=>{let xt=tt+Math.cos(ht.orbitPhase0+At)*16,Nt=rt+Math.sin(ht.orbitPhase0+At)*16,ft=t===ht.id;return`
                <g data-select-body="${ht.id}" style="cursor:pointer;">
                  <circle cx="${tt}" cy="${rt}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${ft?`<circle cx="${xt}" cy="${Nt}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${xt}" cy="${Nt}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${Le}" cy="${et}" rx="${me}" ry="${Re}" ${ut?`transform="rotate(${ut} ${Le} ${et})"`:""} fill="none" stroke="${Rt?"#f59e0b":V.category==="comet"?"#22d3ee":V.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${Rt?.95:V.category==="comet"?.42:.65}" stroke-width="${Rt?1.5:.9}" ${Rt?"":`stroke-dasharray="${V.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${V.id}" style="cursor:pointer;">
                ${V.category==="comet"?`<line x1="${tt}" y1="${rt}" x2="${te}" y2="${ne}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${V.rings.enabled?`<ellipse cx="${tt}" cy="${rt}" rx="12.5" ry="4.2" transform="rotate(-22 ${tt} ${rt})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${Rt?`<circle cx="${tt}" cy="${rt}" r="${Ie+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${aa?`<circle cx="${tt}" cy="${rt}" r="${Ie+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${tt}" cy="${rt}" r="${Ie}" fill="${Hn[V.biome]}" />
                <text x="${tt+Ie+5}" y="${rt+3.5}" fill="${Rt?"#f8fafc":V.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${qe(V.name)}</text>
              </g>
              ${Ft}
            </g>
          `}).join(""),K=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([V,ge])=>`
            <button type="button" data-body-filter="${V}" class="filter-pill-btn ${a===V?"is-active":""}">${ge}</button>
          `).join(""),J=R.map(V=>{let ge=t===V.id,he=C===V.id?'<span style="color:#38bdf8;">HERE</span>':V.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':V.category==="dwarf_planet"?"DWARF":V.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${V.id}" class="body-item-btn ${ge?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${Hn[V.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${V.parentId?`\u21B3 ${qe(V.name)}`:qe(V.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${he}</span>
            </button>
          `}).join(""),Z="";A?Z=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${qe(f.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${f.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${qe(f.star.classificationLabel)}</div>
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
        `:w&&(Z=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${qe(w.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Kl[w.category]} \xB7 ${w.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Wl[w.biome]}</div>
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
        `);let $=A?"star-prime":w.id,de=A?f.star.name:w.name;F=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${E}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${A?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${C==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${B}
              </g>
              ${z}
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
              <div class="map-filter-bar">${K}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${A?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${f.star.coronaColorHex};background-color:${f.star.isBlackHole?"#000000":f.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${qe(f.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${f.star.isBlackHole?"BLACK HOLE":f.star.isPulsar?"PULSAR":`CLASS ${f.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${J}</div>

              ${Z}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${qe($)}" class="btn-primary-full">
                ${Ce("orbit",16)}
                Transfer to ${qe(de)} Orbit
              </button>

              ${!A&&w?.landable?`<button type="button" data-action="approach" data-target="${qe(w.id)}" class="btn-map-secondary">
                      ${Ce("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${qe($)}" class="btn-map-ghost">
                ${Ce("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let E=n.find($=>$.id===f.id||$.seed===f.seed),B="";if(E&&T&&E.id!==T.id){let de=270+(E.galacticPosLy[0]-s.x*ra)*3.55,V=230+(E.galacticPosLy[2]-s.z*ra)*3.55,ge=270+(T.galacticPosLy[0]-s.x*ra)*3.55,me=230+(T.galacticPosLy[2]-s.z*ra)*3.55;B=`<line x1="${de}" y1="${V}" x2="${ge}" y2="${me}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let z=n.map($=>{let V=$.galacticPosLy[0]-s.x*ra,ge=$.galacticPosLy[2]-s.z*ra,me=270+V*3.55,he=230+ge*3.55,Re=T.id===$.id,nt=f.id===$.id||f.seed===$.seed,ut=!v.some(Oe=>Oe.id===$.id),xe="";if($.isBlackHole)xe=`
              <ellipse cx="${me}" cy="${he}" rx="12" ry="4.2" transform="rotate(-20 ${me} ${he})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${me}" cy="${he}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if($.isPulsar)xe=`
              <line x1="${me-8}" y1="${he-10}" x2="${me+8}" y2="${he+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${me}" cy="${he}" r="4.8" fill="#d8f4ff" />
            `;else{let Oe=$.spectralClass==="RG"||$.spectralClass==="O"?6.2:4.6;xe=`
              <circle cx="${me}" cy="${he}" r="9" fill="${$.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${me}" cy="${he}" r="${Oe}" fill="${$.colorHex}" />
            `}return`
            <g data-select-star="${$.id}" style="cursor:pointer;" opacity="${ut?.22:1}">
              ${nt?`<circle cx="${me}" cy="${he}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Re?`<circle cx="${me}" cy="${he}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${xe}
              ${Re||nt||$.isBlackHole||$.isPulsar?`<text x="${me+12}" y="${he+3.5}" fill="${Re?"#f8fafc":$.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${qe($.name)}</text>`:""}
            </g>
          `}).join(""),K=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([$,de])=>`
            <button type="button" data-galaxy-filter="${$}" class="filter-pill-btn ${r===$?"is-active":""}" style="font-size:10px;padding:2px 8px;">${de}</button>
          `).join(""),J=v.map($=>{let de=T.id===$.id,V=f.id===$.id||f.seed===$.seed,ge=us(f.galacticPosLy,$.galacticPosLy);return`
            <button type="button" data-select-star="${$.id}" class="star-list-btn ${de?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${$.coronaColorHex};background-color:${$.isBlackHole?"#000000":$.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${qe($.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${qe($.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${V?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${ge.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),Z=us(f.galacticPosLy,T.galacticPosLy);F=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map($=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${$}</span>
                    <button type="button" data-sector-axis="${$}" data-sector-delta="-1" aria-label="Decrease Sector ${$.toUpperCase()}" class="sector-step-btn">
                      ${Ce("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${s[$]}</span>
                    <button type="button" data-sector-axis="${$}" data-sector-delta="1" aria-label="Increase Sector ${$.toUpperCase()}" class="sector-step-btn">
                      ${Ce("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${Ce("compass",12,"color:#38bdf8;")}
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
              ${z}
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
                <div style="display:flex;align-items:center;gap:4px;">${K}</div>
              </div>

              <div class="star-list">${J}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${qe(T.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${T.isBlackHole?"BLACK HOLE":T.isPulsar?"PULSAR":`CLASS ${T.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${qe(T.classificationLabel)} \xB7 Sector (${T.sector.x}, ${T.sector.y}, ${T.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${Z.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${T.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${T.planetCount} Planets \xB7 ${T.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${T.cometCount} Comets \xB7 ${T.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${Ce("zap",16)}
                Engage Interstellar Hyperjump to ${qe(T.name)}
              </button>

              ${T.isBlackHole||T.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${Ce("globe",14,"color:#38bdf8;")}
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
              ${Ce("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${Ce("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${qe(f.name)} System`:`Galactic Sector (${s.x}, ${s.y}, ${s.z})`}
            </h2>
            <div class="map-subheading">${I}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${G}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${Ce("x",16)}
          </button>
        </div>
      </div>

      ${F}
    `}p.addEventListener("submit",f=>{let C=f.target.closest('[data-role="seed-form"]');if(!C)return;f.preventDefault();let T=C.querySelector("#system-seed-input"),v=parseInt(T?.value||"",10),A=Number.isFinite(v)&&v>0?v:Math.floor(1e3+Math.random()*89999);o=String(A),i.onGenerateSeed(A)}),p.addEventListener("input",f=>{f.target&&f.target.id==="system-seed-input"&&(o=f.target.value)}),p.addEventListener("click",f=>{let C=f.target.closest("button[data-tab]");if(C){e=C.dataset.tab,y();return}let T=f.target.closest("[data-select-body]");if(T){t=T.dataset.selectBody,i.onSelectTarget(t),y();return}let v=f.target.closest("button[data-body-filter]");if(v){if(a=v.dataset.bodyFilter,a!=="all"&&c){let I=a==="planet"?c.planets.filter(G=>G.category==="planet"||G.category==="moon"):c.planets.filter(G=>G.category===a);I.length>0&&!I.some(G=>G.id===t)&&(t=I[0].id,i.onSelectTarget(t))}y();return}let A=f.target.closest("[data-select-star]");if(A){l=A.dataset.selectStar,y();return}let w=f.target.closest("button[data-galaxy-filter]");if(w){r=w.dataset.galaxyFilter,y();return}let k=f.target.closest("button[data-sector-axis]");if(k){let I=k.dataset.sectorAxis,G=Number(k.dataset.sectorDelta);m(I==="x"?G:0,I==="y"?G:0,I==="z"?G:0);return}let L=f.target.closest("button[data-action]");if(!L)return;let R=L.dataset.action;if(R==="close")i.onClose();else if(R==="random-seed"){let I=Math.floor(1e3+Math.random()*89999);o=String(I),i.onGenerateSeed(I)}else if(R==="jump-bh"){let I=n.find(G=>G.isBlackHole)||Aa({x:0,y:0,z:0}).find(G=>G.isBlackHole);i.onJumpToStarSystem(I,!0),i.onClose()}else if(R==="home-sector")s={x:0,y:0,z:0},n=Aa(s),l=(n[1]||n[0]).id,y();else if(R==="transfer")i.onTransferToOrbit(L.dataset.target),i.onClose();else if(R==="approach")i.onApproachSurface(L.dataset.target),i.onClose();else if(R==="target-only")i.onSelectTarget(L.dataset.target),i.onClose();else if(R==="hyperjump-central"){let I=n.find(G=>G.id===l)||n[0];i.onJumpToStarSystem(I,I.isBlackHole||I.isPulsar),i.onClose()}else if(R==="hyperjump-exo"){let I=n.find(G=>G.id===l)||n[0];i.onJumpToStarSystem(I,!1),i.onClose()}});function S(f){c=f,o=String(f.seed),t!=="star-prime"&&!f.planets.some(C=>C.id===t)&&(t=f.planets[0]?.id||"star-prime"),u&&y()}function x(f){h=f}function M(f,C,T,v){u=f,d.classList.toggle("hidden",!f),f&&(C&&(c=C,o=String(C.seed)),T&&(h=T),t=v||h||"planet-1",y())}return{element:d,setSystem:S,setDominantBody:x,setVisible:M}}function Un(i){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
          ${Ce("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${Ce("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${Ce("refreshCw",16,"color:#94a3b8;")}
          New System
        </button>
      </div>
    </div>

    <div class="title-hints">
      <div class="title-hints-keys">
        <span>WASD Walk the ship</span>
        <span aria-hidden="true">\xB7</span>
        <span>F Use / Take the helm</span>
        <span aria-hidden="true">\xB7</span>
        <span>Mouse Look / Steer</span>
        <span aria-hidden="true">\xB7</span>
        <span>Q/E Roll</span>
        <span aria-hidden="true">\xB7</span>
        <span>Z/X/Scroll Max Speed</span>
        <span aria-hidden="true">\xB7</span>
        <span>Space Hyperdrive</span>
        <span aria-hidden="true">\xB7</span>
        <span>Click/J Laser</span>
        <span aria-hidden="true">\xB7</span>
        <span>RMB/K Plasma</span>
        <span aria-hidden="true">\xB7</span>
        <span>G Gear</span>
        <span aria-hidden="true">\xB7</span>
        <span>V Interior / Chase view</span>
        <span aria-hidden="true">\xB7</span>
        <span>Esc Pause</span>
      </div>
      <div class="title-hints-cta">
        ${Ce("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",s=>{let r=s.target.closest("button[data-action]");if(!r)return;r.blur();let n=r.dataset.action;n==="start"?i.onStart():n==="hangar"?i.onOpenHangar():n==="new-system"&&i.onNewSystem()});function a(s){let r=s.planets.filter(n=>n.landable).length;t.innerHTML=`
      <span class="title-meta-name">${qe(s.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${qe(s.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${s.sector.x}, ${s.sector.y}, ${s.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${r} Landable Bodies</span>
    `}function o(s){e.classList.toggle("hidden",!s)}return{element:e,update:a,setVisible:o}}var Kn="aphelion_ship_config_v2",qn=Math.floor(1+Math.random()*2147483646),jl={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function Yl(){try{let i=window.localStorage.getItem(Kn);if(!i)return{...ka};let e=JSON.parse(i);return{...ka,...e}}catch{return{...ka}}}function Wn(){let i=document.getElementById("app");if(!i)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",i.appendChild(e);let t="title",a="none",o=!1,s=qa(qn),r=Yl(),n={...jl},l=null;function c(){y.setVisible(t==="title"&&a==="none"),S.setVisible(t==="playing"&&a==="none"),x.setVisible(a==="hangar"),M.setVisible(a==="map",s,n.dominantBodyId,n.targetBodyId),f.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&f.update(n,s.name)}function h(v){t=v,document.body.dataset.state=v,l?.setGameState(v),c()}function u(v){a=v,l?.setOverlayView(v),c()}function d(v){r=v,x.update(v),l?.updateShipConfig(v);try{window.localStorage.setItem(Kn,JSON.stringify(v))}catch{}}function p(){let v=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(v)}function g(v){l?.regenerateSystem(v)}function m(){o=!o,l?.audio.setMuted(o),S.updateMute(o)}let y=Un({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:p}),S=Vn({onThrottleChange:v=>l?.setThrottle(v),onRollChange:v=>l?.setRollInput(v),onSASChange:v=>l?.setSASMode(v),onToggleGear:()=>l?.toggleGear(),onCameraChange:v=>l?.setCameraMode(v),onTimeWarpChange:v=>l?.setTimeWarp(v),onAutopilot:v=>l?.engageAutopilot(v),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(n.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:m,onWeaponHold:(v,A)=>l?.setWeaponHold(v,A),onSelectWeapon:v=>l?.setSelectedWeapon(v),onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),x=On({onChange:d,onClose:()=>u("none")}),M=$n({onSelectTarget:v=>l?.setTargetBody(v),onTransferToOrbit:v=>l?.spawnAtPlanet(v,.34),onApproachSurface:v=>l?.initiateLowApproach(v),onJumpToStarSystem:(v,A)=>l?.jumpToStarSystem(v,A),onGenerateSeed:g,onClose:()=>u("none")}),f=Nn({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{p(),h("playing")},onReturnTitle:()=>h("title")});i.appendChild(y.element),i.appendChild(S.element),i.appendChild(x.element),i.appendChild(M.element),i.appendChild(f.element),y.update(s),x.update(r),M.setSystem(s),S.updateTelemetry(n),S.updateMute(o);let C=new URLSearchParams(window.location.search),T=C.get("autostart")==="1";l=new Zo(e,qn,r,{onTelemetry:v=>{n=v,S.updateTelemetry(v),M.setDominantBody(v.dominantBodyId),t==="paused"&&a==="none"&&f.update(v,s.name)},onNavMarkers:v=>{let A=e.clientWidth||window.innerWidth,w=e.clientHeight||window.innerHeight;S.updateNavMarkers(v,A,w)},onRequestOverlay:v=>u(v),onSystemChanged:v=>{s=v,y.update(v),M.setSystem(v)}}),C.get("debug")==="1"&&(window.__sj=l),T?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",v=>{let A=v.target?.tagName;if(!(A==="INPUT"||A==="TEXTAREA")){if(t==="title"&&a==="none"){(v.code==="Enter"||v.code==="Space")&&(v.preventDefault(),h("playing"));return}if(v.code==="Escape"){v.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}v.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):v.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):v.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):v.code==="KeyM"&&t==="playing"&&m()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Wn):Wn();})();
