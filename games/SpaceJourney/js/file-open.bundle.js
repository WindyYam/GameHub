(()=>{function it(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zt(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function ps(i){return i*i*i*(i*(i*6-15)+10)}function Gt(i,e,t){return i+(e-i)*t}function bo(i,e,t,a){let o=Math.floor(i),s=Math.floor(e),n=Math.floor(t),r=i-o,l=e-s,c=t-n,h=ps(r),u=ps(l),d=ps(c),p=zt(o,s,n,a),g=zt(o+1,s,n,a),m=zt(o,s+1,n,a),y=zt(o+1,s+1,n,a),w=zt(o,s,n+1,a),S=zt(o+1,s,n+1,a),M=zt(o,s+1,n+1,a),v=zt(o+1,s+1,n+1,a),C=Gt(p,g,h),T=Gt(m,y,h),f=Gt(w,S,h),A=Gt(M,v,h),x=Gt(C,T,u),R=Gt(f,A,u);return Gt(x,R,d)*2-1}function io(i,e,t,a,o,s=2.08,n=.5){let r=0,l=.5,c=1,h=0;for(let u=0;u<o;u++)r+=l*bo(i*c,e*c,t*c,a+u*31),h+=l,c*=s,l*=n;return r/h}function ms(i,e,t,a,o){let s=0,n=.5,r=1,l=1,c=0;for(let h=0;h<o;h++){let u=bo(i*r,e*r,t*r,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),s+=d*n,c+=n,r*=2.12,n*=.48}return s/c*2-1}function en(i,e,t,a,o){if(o<=.01)return 0;let s=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=i*r,h=e*r,u=t*r,d=Math.floor(c),p=Math.floor(h),g=Math.floor(u);if(zt(d,p,g,a+911+n*137)<o*.65){let y=d+.36+.28*zt(d+3,p,g,a+17),w=p+.36+.28*zt(d,p+5,g,a+29),S=g+.36+.28*zt(d,p,g+7,a+43),M=c-y,v=h-w,C=u-S,T=Math.sqrt(M*M+v*v+C*C),f=.15+.09*zt(d,p,g,a+71);if(T<f*1.45){let A=T/f;if(A<1){let x=(A*A-1)*.9;s+=x*l}else{let x=(A-1)/.45,R=Math.sin((1-x)*Math.PI*.5);s+=R*R*.22*l}}}}return s}function tn(i,e,t,a,o){let s=io(i*1.3,e*1.3,t*1.3,a+611,2),n=io(i*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=ms(i*2.6+s*.9,e*2.6+n*.9,t*2.6-s*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*o)}function an(i,e,t,a,o){if(o<=.01)return 0;let s=6.5,n=i*s,r=e*s,l=t*s,c=Math.floor(n),h=Math.floor(r),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let y=c+m,w=h+g,S=u+p;if(zt(y,w,S,a+1301)>=o)continue;let M=y+.25+.5*zt(y+3,w,S,a+1307),v=w+.25+.5*zt(y,w+5,S,a+1311),C=S+.25+.5*zt(y,w,S+7,a+1313),T=Math.sqrt(M*M+v*v+C*C),f=Math.max(-1,Math.min(1,(i*M+e*v+t*C)/T)),A=Math.acos(f),x=.035+.02*zt(y,w,S,a+1319),R=A/x;if(R>=1)continue;let k=.35+.25*zt(y,w,S,a+1327),G=Math.pow(1-R,2.2)*k;R<.22&&(G-=k*.3*(1-R/.22)),d+=G}return d}var fs=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function on(i,e,t,a){let o=io(i*37,e*37,t*37,a+433,3)*.018,s=e*.8-t*.6+o,n=i*.8+e*.36+t*.48-o*.7,r=i*.6-e*.48-t*.64+o*.4,l=0;for(let c=0;c<fs.length;c++){let h=fs[c],u=h[0],d=bo(s*u,n*u,r*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function Da(i,e,t=6,a,o){let[s,n,r]=i,l=e.seed,c=io(s*1.9,n*1.9,r*1.9,l+11,4),h=ms(s*4.8,n*4.8,r*4.8,l+101,5),u=ms(s*26,n*26,r*26,l+307,2)*.11,d=a??1,p=o??(t>5?1:0),g=en(s,n,r,l,e.craterDensity),m=Math.max(0,Math.min(1,(c+.18)*1.3)),y=e.ridgeSharpness??.5,w=Math.max(0,Math.min(1,(c+.05)*2.2)),S=tn(s,n,r,l,y)*w*(.34+.3*y),M=an(s,n,r,l,e.volcanoDensity??.15*y),v=c*.58+h*(.34+.28*y)*m+g+u*(.45+.55*m)+S+M,C=Math.min(1,Math.max(0,(v-(e.hasOcean?e.oceanLevel:-.25))*5)),T=d>0?on(s,n,r,l)*d:0,f=T*(.6+.4*C),A=v+f,x=p>0?io(s*21500,n*21500,r*21500,l+709,3)*13e-5*p:0,R=A+x,k=R,G=!1;e.hasOcean&&R<e.oceanLevel&&(G=!0,R=e.oceanLevel);let z=Math.abs(n),L=Math.max(0,Math.min(1,(z-.72+c*.08)*5)),D,F,I;if(G){let O=Math.max(0,e.oceanLevel-(c*.58+h*.34*m)),K=Math.exp(-O*8);D=e.oceanColor[0]+K*.06,F=e.oceanColor[1]+K*.19,I=e.oceanColor[2]+K*.18}else{let O=e.hasOcean?(R-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(R+.62)/1.4,K=Math.max(0,Math.min(1,O));if(K<.32){let U=K/.32;D=Gt(e.lowColor[0],e.midColor[0],U),F=Gt(e.lowColor[1],e.midColor[1],U),I=Gt(e.lowColor[2],e.midColor[2],U)}else if(K<.7){let U=(K-.32)/.38;D=Gt(e.midColor[0],e.highColor[0],U),F=Gt(e.midColor[1],e.highColor[1],U),I=Gt(e.midColor[2],e.highColor[2],U)}else{let U=(K-.7)/.3;D=Gt(e.highColor[0],e.peakColor[0],U),F=Gt(e.highColor[1],e.peakColor[1],U),I=Gt(e.highColor[2],e.peakColor[2],U)}let ie=.78+.36*Math.max(0,Math.min(1,.5+f*3.8))+.14*bo(s*110,n*165,r*110,l+521);D*=ie,F*=ie,I*=ie}return L>.01&&e.hasOcean&&(D=Gt(D,.86,L*.85),F=Gt(F,.91,L*.85),I=Gt(I,.96,L*.85)),{features:g+M,relief:T,regionalHeight:A,elevationKm:R*e.maxElevation,normalized:R,rawNormalized:k,color:[Math.max(0,Math.min(1,D)),Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,I))],isOcean:G}}var si=`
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
    ${fs.map(([i,e],t)=>`{
      float n = terrainNoise(p * ${i}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var pa=120,vs=4219,ii=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],ri=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],ni=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],gs={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function li(i,e,t,a=0){let o=Math.imul(i+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)%899999+1e4}function ys(i,e){let t=i[0]-e[0],a=i[1]-e[1],o=i[2]-e[2];return Math.sqrt(t*t+a*a+o*o)}function Ia(i){let e=li(i.x,i.y,i.z,901),t=it(e),a=i.x===0&&i.y===0&&i.z===0,o=[],s=24;for(let n=0;n<s;n++){let r,l,c;if(a&&n===0)l=vs,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=li(i.x,i.y,i.z,n*31+101);let f=t();f<.08?r="BH":f<.14?r="NS":f<.21?r="WD":f<.28?r="RG":f<.36?r="O":f<.45?r="B":f<.55?r="A":f<.67?r="F":f<.8?r="G":f<.91?r="K":r="M";let A=Math.floor(100+t()*899);r==="BH"?c=`${ri[Math.floor(t()*ri.length)]}-${A%99}`:r==="NS"?c=`${ni[Math.floor(t()*ni.length)]}-${A%99}`:c=`${ii[Math.floor(t()*ii.length)]}-${A}`}let h=n/s*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(pa*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,g=a&&n===0?0:(t()-.5)*(pa*.28),m=[i.x*pa+d,i.y*pa+g,i.z*pa+p],y=gs[r],w=y.massRange[0]+t()*(y.massRange[1]-y.massRange[0]),S=r==="BH"?5:r==="NS"?4:6+n%3,M=2+n%2,v=2,C=r==="WD"?1:2,T=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;o.push({id:`sys-${i.x}_${i.y}_${i.z}-${n}`,seed:l,name:c,sector:{...i},galacticPosLy:m,spectralClass:r,classificationLabel:y.label,colorHex:y.colorHex,coronaColorHex:y.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:S,dwarfCount:M,cometCount:v,asteroidBeltCount:C,hasHabitableWorld:T,solarMasses:Number(w.toFixed(2))})}return o}function wo(){return Ia({x:0,y:0,z:0})[0]}var ci=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],Ms=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],bs=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],ws=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],xs=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function ro(i,e,t,a){switch(i){case"terrestrial":{let o=.96+e()*.05,s=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.015+o*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let o=1.82+e()*.72,s=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.02+o*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let o=2.55+e()*1.05,s=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.022+o*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let o=.18+e()*.2,s=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let o=.38+e()*.48,s=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let o=1.95+e()*1.15,s=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function sn(i){return i==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:i==="NS"||i==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:i==="O"||i==="B"||i==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function no(i){return i*2.399963229728653%(Math.PI*2)}function hi(i,e){let t=Math.cos(e),a=Math.sin(e);return[i[0]*t+i[2]*a,i[1],-i[0]*a+i[2]*t]}function ja(i){let e=null,t;typeof i=="number"?(t=i,t===vs&&(e=wo())):(e=i,t=i.seed);let a=it(t),o,s,n,r,l;if(e)o=e.spectralClass,s=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let x=["G","F","K","M","A","B","O","RG","WD","NS","BH"];o=x[Math.floor(a()*x.length)];let R=ci[Math.floor(a()*ci.length)],k=Math.floor(100+a()*899);s=`${R}-${k}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=gs[o],h=o==="BH",u=o==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,g=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),m=h?d*9.8:u?d*9.5:d*3.6,y={name:h?`${s} Singularity`:u?`${s} Core`:`${s} Prime`,spectralClass:o,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:m,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:g,luminosity:c.luminosity},w=sn(o),S=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],M=[.22,.55,.69,.41,.64,.85,.34,1.12],v=[];for(let x=0;x<w.length;x++){let R=w[x],k=Ms[x%Ms.length],G=k[Math.floor(a()*k.length)],z=`planet-${x}`,L=975+a()*325,D=8.6+a()*2.4;R==="volcanic"?(L=775+a()*188,D=7.4+a()*1.8):R==="terrestrial"?(L=1350+a()*275,D=9.81):R==="ocean_archipelago"?(L=1200+a()*238,D=9.2):R==="emerald_jungle"?(L=1450+a()*275,D=10.6):R==="arid_canyon"?(L=1025+a()*225,D=6.4+a()*1.4):R==="gas_giant"?(L=3200+a()*600,D=22.5):R==="ringed_ice_giant"?(L=2650+a()*475,D=16.4):R==="cryogenic"?(L=1050+a()*262,D=7.8+a()*1.5):R==="barren_crater"&&(L=850+a()*200,D=4.6+a()*1.1);let F=D/1e3*L*L,I=S[x]*(.96+a()*.08),O=x===1?.012:.018+a()*.045,K=(a()-.5)*.5,ee=no(v.length),ie=x===1?.55:M[x]+(a()-.5)*.08,U=Math.sqrt(y.mu/I),me=2*Math.PI*I/U,B=Math.max(L*9.5,I*.068),Z=ro(R,a,L,t+(x+1)*7919),ae={enabled:R==="gas_giant"||R==="ringed_ice_giant"||R==="emerald_jungle"&&a()>.3||R==="cryogenic"&&a()>.4,innerRadius:R==="ringed_ice_giant"?1.35:1.44,outerRadius:R==="gas_giant"?2.65:R==="ringed_ice_giant"?2.45:2.05,tiltRad:R==="gas_giant"?.36:R==="ringed_ice_giant"?.48:.24,colorInner:R==="gas_giant"?"#e2caa3":R==="ringed_ice_giant"?"#92dcff":R==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:R==="gas_giant"?"#8c7254":R==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:R==="gas_giant"?.82:R==="ringed_ice_giant"?.76:.48};if(v.push({id:z,name:G,category:"planet",biome:R,landable:Z.landable,radius:L,mu:F,surfaceGravity:D,soiRadius:B,orbitRadius:I,orbitEccentricity:O,orbitInclination:K,orbitNodeAngle:ee,orbitPhase0:ie,orbitalSpeed:U,orbitalPeriod:me,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:Z.atmosphere,rings:ae,terrain:Z.terrain}),x===1||R==="gas_giant"||R==="ringed_ice_giant"){let he=v.length,Pe=Ms[5],Le=Pe[he%Pe.length],fe=x===1?"barren_crater":R==="gas_giant"?"volcanic":"cryogenic",Se=x===1?385+a()*80:525+a()*120,rt=fe==="barren_crater"?2.2:4.1,yt=rt/1e3*Se*Se,Qe=x===1?L*4.2:L*3.9,Fe=Math.sqrt(F/Qe),dt=2*Math.PI*Qe/Fe,We=ro(fe,a,Se,t+he*13001);v.push({id:`moon-${z}`,name:Le,category:"moon",biome:fe,landable:!0,radius:Se,mu:yt,surfaceGravity:rt,soiRadius:Se*4.8,orbitRadius:Qe,orbitEccentricity:.015,orbitInclination:(he%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:no(he),orbitPhase0:x===1?2.05:1.15,orbitalSpeed:Fe,orbitalPeriod:dt,rotationPeriod:dt,axialTilt:.05,parentId:z,atmosphere:We.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:We.terrain})}}let C=[{id:"belt-main",name:`${s} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];o!=="WD"&&C.push({id:"belt-kuiper",name:`${s} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let T=2;for(let x=0;x<T;x++){let R=xs[(Math.floor(a()*xs.length)+x*3)%xs.length],k=70+a()*55,G=.85+a()*.7,z=G/1e3*k*k,L=226500+x*14400+(a()-.5)*5400,D=Math.sqrt(y.mu/L),F=2*Math.PI*L/D,I=ro("metallic_asteroid",a,k,t+(x+1)*31337);v.push({id:`asteroid-${x}`,name:R,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:k,mu:z,surfaceGravity:G,soiRadius:Math.max(k*14,1800),orbitRadius:L,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:no(v.length),orbitPhase0:.45+x*2.4+a()*.4,orbitalSpeed:D,orbitalPeriod:F,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:I.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:I.terrain})}let f=e?.dwarfCount??2;for(let x=0;x<f;x++){let R=bs[(Math.floor(a()*bs.length)+x*2)%bs.length],k=240+a()*120,G=1.4+a()*.9,z=G/1e3*k*k,L=624e3+x*72e3+a()*24e3,D=Math.sqrt(y.mu/L),F=2*Math.PI*L/D,I=ro("dwarf_ice",a,k,t+(x+1)*44221);v.push({id:`dwarf-${x}`,name:R,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:k,mu:z,surfaceGravity:G,soiRadius:Math.max(k*11,3750),orbitRadius:L,orbitEccentricity:.13+a()*.12,orbitInclination:(x%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:no(v.length),orbitPhase0:.8+x*2.1+a()*.4,orbitalSpeed:D,orbitalPeriod:F,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:I.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:I.terrain})}let A=e?.cometCount??2;for(let x=0;x<A;x++){let R=ws[(Math.floor(a()*ws.length)+x*3)%ws.length],k=80+a()*35,G=.72+a()*.35,z=G/1e3*k*k,L=312e3+x*126e3+a()*36e3,D=.52+a()*.14,F=Math.sqrt(y.mu/L),I=2*Math.PI*L/F,O=ro("comet_nucleus",a,k,t+(x+1)*65537);v.push({id:`comet-${x}`,name:R,category:"comet",biome:"comet_nucleus",landable:!0,radius:k,mu:z,surfaceGravity:G,soiRadius:Math.max(k*16,2200),orbitRadius:L,orbitEccentricity:D,orbitInclination:(x%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:no(v.length),orbitPhase0:x===0?.38:2.35+a()*.6,orbitalSpeed:F,orbitalPeriod:I,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:O.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:O.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:x===0?"#4be0ff":"#74c6ff",dustColorHex:x===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:s,sector:n,galacticPosLy:r,star:y,planets:v,asteroidBelts:C}}function Ft(i,e,t){let a=2*Math.PI/i.orbitalPeriod,o=i.orbitPhase0+a*t,s=Math.atan2(Math.sin(o),Math.cos(o)),n=i.orbitEccentricity,r=s+n*Math.sin(s);for(let T=0;T<8;T++){let f=r-n*Math.sin(r)-s,A=1-n*Math.cos(r);r-=f/Math.max(1e-6,A)}let l=Math.cos(r),c=Math.sin(r),h=i.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-n*n)),d=h*(l-n),p=u*c,g=Math.cos(i.orbitInclination),m=Math.sin(i.orbitInclination),y=i.orbitNodeAngle??0,w=a/Math.max(1e-6,1-n*l),S=-h*c*w,M=u*l*w,v=hi([d,p*m,p*g],y),C=hi([S,M*m,M*g],y);if(i.parentId){let T=e.find(f=>f.id===i.parentId);if(T){let f=Ft(T,e,t);for(let A=0;A<3;A++)v[A]+=f.position[A],C[A]+=f.velocity[A]}}return{position:v,velocity:C}}function Va(i,e){let t=Math.max(1,i.rotationPeriod||1800),a=e/t*Math.PI*2,o=i.axialTilt||0,s=Math.sin(o*.5),n=Math.cos(o*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-s*r,n*r,s*l,n*l]}function di(i,e){let t=i[0],a=i[1],o=i[2],s=i[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-o*r),h=2*(o*n-t*l),u=2*(t*r-a*n);return[n+s*c+(a*u-o*h),r+s*h+(o*c-t*u),l+s*u+(t*h-a*c)]}function ta(i,e,t){return di(Va(i,e),t)}function Zt(i,e,t){let a=Va(i,e);return di([-a[0],-a[1],-a[2],a[3]],t)}var La={name:"SIROCCO-IX",hull:"interceptor",engine:"methalox",wings:"bent_foils",gear:"quad_struts",utility:"weapons_array",finish:"gunmetal_interceptor"},ui={interceptor:{dryMass:24,fuelCap:72,drag:.72,heat:90,rcs:1.42},vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},pi={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#dff8ff",outer:"#26b8ff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},mi={bent_foils:{mass:4.5,dragMult:.84,heatBonus:10,rcsBonus:.28},delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},fi={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},vi={weapons_array:{mass:1.8,fuelBonus:0,heatBonus:4,ispBonus:40},solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},lo={gunmetal_interceptor:{label:"Gunmetal Armor",primaryHex:"#747e8c",secondaryHex:"#313844",accentHex:"#ff6818",metalness:.62,roughness:.35,clearcoat:.28},ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Na(i){let e=ui[i.hull]??ui.interceptor,t=pi[i.engine]??pi.methalox,a=mi[i.wings]??mi.bent_foils,o=fi[i.gear]??fi.quad_struts,s=vi[i.utility]??vi.weapons_array,n=e.dryMass+t.mass+a.mass+o.mass+s.mass,r=e.fuelCap+s.fuelBonus,l=n+r,c=t.isp+s.ispBonus,h=9.80665,u=c*h*Math.log(l/n),d=t.thrustKN/(l*h);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+s.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-o.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Ne(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2])}function ct(i,e){return[i[0]-e[0],i[1]-e[1],i[2]-e[2]]}function Ye(i,e){return[i[0]+e[0],i[1]+e[1],i[2]+e[2]]}function ye(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function na(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Bt(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function xe(i){let e=Ne(i);return e<1e-12?[0,1,0]:[i[0]/e,i[1]/e,i[2]/e]}function Ea(i,e,t){let a=null,o=null,s=null;for(let n of e.planets){let r=Ft(n,e.planets,t),l=Ne(ct(i,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!s||l<s.distanceKm)&&(s=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!o||l<o.distanceKm)&&(o=c))}return a||o||s}function gi(i,e,t,a){let o=Math.max(1e-6,Ne(i)),s=Ne(e),r=.5*(s*s)-t/o,l=Bt(i,e),c=Ne(l),h=Bt(e,l),u=[h[0]/t-i[0]/o,h[1]/t-i[1]/o,h[2]/t-i[2]/o],d=Ne(u),p=r>=0||d>=.999,g=Math.abs(r)>1e-9?-t/(2*r):1e9,m=c*c/t,y=m/(1+d),w=p?1/0:m/Math.max(1e-5,1-d),S=y-a,M=p?1/0:w-a,v=!p&&g>0?2*Math.PI*Math.sqrt(g*g*g/t):1/0,C=Math.sqrt(2*t/o)*1e3,T=Math.sqrt(t/o)*1e3;return{semiMajorAxisKm:g,eccentricity:d,apoapsisKm:M,periapsisKm:S,orbitalPeriodS:v,speedMs:s*1e3,escapeSpeedMs:C,circularSpeedMs:T,isEscaping:p}}function xo(i,e){if(!i.atmosphere.enabled||e>=i.atmosphere.height)return 0;let t=Math.max(0,e),a=i.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,i.atmosphere.scaleHeight)),o=Math.max(0,Math.min(1,(i.atmosphere.height-t)/(i.atmosphere.height*.18)));return a*o}function Oa(i,e,t=6){let a=Da(e,i.terrain,t);return i.radius+a.elevationKm}function ca(i,e){let t=xe(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],o=xe(Bt(a,t)),s=Bt(t,o),n=Math.min(18e-5,.008/i.radius),r=Oa(i,t,7),l=xe(Ye(t,ye(o,n))),c=xe(Ye(t,ye(s,n))),h=Oa(i,l,7),u=Oa(i,c,7),d=ye(t,r),p=ye(l,h),g=ye(c,u),m=ct(p,d),y=ct(g,d),w=xe(Bt(m,y));na(w,t)<0&&(w=ye(w,-1));let S=Math.max(-1,Math.min(1,na(w,t))),M=Math.acos(S)*180/Math.PI;return{normal:w,slopeDeg:M,surfaceRadiusKm:r}}function yi(i,e,t,a,o,s=!1){return s?"hyperdrive":i?"landed":o>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Mi(i,e){return!i&&e>=4}function bi(i,e){let t=Math.max(0,Math.min(1,i));if(t<=.001)return 0;let o=Math.pow(t,2.4)*1e4,s=Math.max(.06,Math.min(1,e/14e3));return o*s}function So(i,e){let t=Math.max(0,Math.min(1,i)),a=Math.max(0,Math.min(1.2,e)),o=Math.min(1,a),s=1-o,n=o>.02?Math.sin(o*Math.PI)*.92+o*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+o*5,spearLengthScale:Math.pow(t,1.45)*.6+o*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+o*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+o*.3),shockwaveProgress:s,shockwaveOpacity:Math.min(.95,n*.75)}}function wi(i,e,t,a=.36){let o=Ft(i,e,t),s=i.radius*(1+a),n=xe(ye(o.position,-1)),l=xe(Bt([0,1,0],n)),c=xe([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),h=xe(Bt([0,1,0],c)),u=Math.sqrt(i.mu/s),d=Ye(o.position,ye(c,s)),p=Ye(o.velocity,ye(h,u));return{position:d,velocity:p,forward:h,up:c}}function xi(i,e,t){let a=Ft(i,e,t),o=xe(ye(a.position,-1)),s=xe(Bt([0,1,0],o)),n=xe([o[0]*.15+s[0]*.99,o[1]*.15+s[1]*.99,o[2]*.15+s[2]*.99]),r=i.radius*4,l=Ye(a.position,ye(n,r)),c=null,h=1/0;for(let S of e){if(S.id===i.id||S.category!=="planet")continue;let M=Ne(ct(Ft(S,e,t).position,a.position));M<h&&(h=M,c=S)}let u=xe(ct(a.position,l)),d=u;if(c){let S=Ft(c,e,t).position,M=xe(ct(S,l));d=xe(Ye(ye(u,.72),ye(M,.28)))}let p=xe(Bt([0,1,0],n)),g=Math.sqrt(i.mu/r),m=Ye(a.velocity,ye(p,g)),y=[0,1,0],w=xe(ct(y,ye(d,na(y,d))));return{position:l,velocity:m,forward:d,up:w,secondaryId:c?c.id:null}}function Si(i){let e=i.safeOrbitRadius,t=i.isBlackHole?.31:i.isPulsar?.28:.2,a=Math.cos(t),o=Math.sin(t),s=xe([a*.85,o,a*.52]),n=xe(Bt([0,1,0],s)),r=Math.sqrt(i.mu/e),l=xe(ye(s,-1)),c=xe(Bt(l,Bt([0,1,0],l))),h=xe([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=xe(Bt(h,Bt([0,1,0],h)));return{position:ye(s,e),velocity:ye(n,r),forward:h,up:u}}function qt(i,e,t){if(i===e)return t<i?0:1;let a=Math.max(0,Math.min(1,(t-i)/(e-i)));return a*a*(3-2*a)}function Ci(i,e){let t=Math.max(20,e),a=Math.max(0,i),o=Math.min(185,Math.max(36,t*.92)),s=Math.min(48,o*.34),n=Math.min(s,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=Math.min(700,o*3.4),c=a<l,h=1-qt(o,l,a),u=a<o,d=a<n,p=1-qt(s,o,a),g=1-qt(r,n,a),m=1-qt(2.6,7.5,a),y=1-qt(2.2,6.5,a),w=1-qt(1,3.2,a),S=1-qt(.06,.18,a),M=1-qt(5.5,14,a),v=1-qt(4,10.5,a),C=1-qt(.08,.22,a);return{macroActive:c,macroWeight:h,mesoActive:u,microActive:d,mesoWeight:p,microWeight:g,rockFade:y,treeFade:m,shadowFade:w,grassFade:S,farTreeFade:M,farRockFade:v,farGrassFade:C}}function Ti(i,e){let t=Math.max(Math.abs(i),Math.abs(e));return 1-qt(.29,.48,t)}function ba(i){return Math.max(0,Math.min(1,i))}function _t(i,e,t){return i+(e-i)*t}function Co(i,e,t,a,o,s){if(!i||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-qt(.18,.92,l),u=qt(1.15,2.85,l),[d,p,g]=o,[m,y,w]=s,S=_t(.56,.14,h)*_t(1,1.24,u),M=[ba(_t(d*.42,d*.54+m*.18,u)*S),ba(_t(p*.58,p*.76+y*.14,u)*S),ba(_t(g*.92,g*.82+w*.16,u)*S)],v=_t(.86,.42,h)*_t(1,1.18,u),C=[ba(_t(d*.62,d*.55+m*.34,u)*v),ba(_t(p*.82,p*.78+y*.24,u)*v),ba(_t(g*.98,g*.72+w*.22,u)*v)],T=_t(.16,.54,u)+h*.18,f=_t(.95,.68,h)*_t(1,1.15,u),A=[ba(_t(d*.86+.12,m*1.05,T)*f),ba(_t(p*.92+.14,y*.98,T)*f),ba(_t(g*.98+.16,w*.86,T)*f)],x=_t(_t(4.6,7.6,h),2.1,u),R=ba(_t(.98,.44,h)+u*.02),k=ba(h*.62),G=Math.max(.28,Math.min(2.6,.45+l*.72)),z=Math.max(.14,Math.min(2.4,.24+l*.68)),L=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:M,midSkyColor:C,horizonColor:A,horizonPower:x,zenithSkyOpacity:R,dayStarVisibilityMax:k,limbDensity:G,aerialHazeScale:z,sunsetStrength:L}}function Pi(i,e,t,a,o){if(a<=0||e>=a)return 1;let s=Math.max(0,e),n=Math.sqrt(1-(t/(t+s))**2),r=qt(-.21,-.025,i+n*.68);return 1-(1-qt(.15,1,s/a))*r*(1-o)}var rn=500;function Ai(i){i.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(rn,20+i.length*10);for(let t=0;t<i.length;t++)i[t].baseOrder=10+t*10,i[t].localSkyOrder=e;return i}function co(i,e,t,a){let o=t?Math.max(0,a*e):0,s=Math.max(o+3.2,e*.48,5.2),n=Math.max(s+3.4,i*.86);return{baseAlt:Math.max(s,n-Math.max(3.4,(n-o)*.34)),topAlt:n}}function Ri(i,e,t,a,o){let s=o?o.baseAlt:5.2,n=o?o.topAlt:Math.max(8.6,t*.86);return!a||i>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:i<s?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var W=globalThis.THREE,ma=`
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
`;function Ss(i){let e=i.atmosphere,t=Co(e.enabled,e.surfacePressureAtm,e.height,i.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:i.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new W.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new W.Vector3(...t.horizonColor)},uRayleighColor:{value:new W.Vector3(...e.rayleighColor)},uMieColor:{value:new W.Vector3(...e.mieColor)}}}var Cs=`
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
`,ki=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function Ii(i,e){let t=co(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel),a=i.biome==="terrestrial"?0:i.biome==="arid_canyon"?1:i.biome==="cryogenic"?2:i.biome==="volcanic"?3:i.biome==="gas_giant"?4:i.biome==="barren_crater"?5:i.biome==="ocean_archipelago"?6:i.biome==="emerald_jungle"?7:i.biome==="ringed_ice_giant"?8:i.biome==="dwarf_ice"?9:i.biome==="comet_nucleus"?10:i.biome==="metallic_asteroid"?12:11;return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uSunColor:{value:new W.Color(16774370)},uPlanetCenter:{value:new W.Vector3},uPatchOrigin:{value:new W.Vector3},uPatchWorldOrigin:{value:new W.Vector3},...Ss(i),uCloudCoverage:{value:i.atmosphere.enabled?i.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:i.terrain.seed%1e3*.137},uTerrainSeed:{value:i.terrain.seed>>>0},uRidgeSharpness:{value:i.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:i.terrain.hasOcean?1:0},uOceanLevel:{value:i.terrain.oceanLevel},uMaxElev:{value:i.terrain.maxElevation},uOceanColor:{value:new W.Vector3(...i.terrain.oceanColor)},uLowColor:{value:new W.Vector3(...i.terrain.lowColor)},uMidColor:{value:new W.Vector3(...i.terrain.midColor)},uHighColor:{value:new W.Vector3(...i.terrain.highColor)},uPeakColor:{value:new W.Vector3(...i.terrain.peakColor)},uRoughnessBase:{value:i.terrain.roughnessBase},uCoreColor:{value:new W.Vector3(...i.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:i.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new W.Vector3(0,1,0)},uDiscardUAxis:{value:new W.Vector3(1,0,0)},uDiscardVAxis:{value:new W.Vector3(0,0,1)},uDiscardCenterUV:{value:new W.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new W.Vector3(...e.detailMeans.grass)},uRockMean:{value:new W.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new W.Vector3(...e.detailMeans.soil)},uSandMean:{value:new W.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new W.Matrix3},uInvBodyMat:{value:new W.Matrix3}},vertexShader:`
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
        ${ki}
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${ma}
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
      ${Cs}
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

      ${ma}
      ${si}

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

      ${ki}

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
    `,toneMapped:!1})}function Li(i){return new W.ShaderMaterial({uniforms:{uPlanetCenter:{value:new W.Vector3},uSunDir:{value:new W.Vector3(1,0,0)},...Ss(i)},vertexShader:`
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

      ${ma}
      ${Cs}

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
    `,transparent:!0,depthWrite:!1,side:W.BackSide,blending:W.CustomBlending,blendEquation:W.AddEquation,blendSrc:W.OneFactor,blendDst:W.OneMinusSrcAlphaFactor,toneMapped:!1})}function Ei(i,e){let t=co(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel);return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uPlanetCenter:{value:new W.Vector3},...Ss(i),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:i.atmosphere.cloudCoverage},uCloudTint:{value:new W.Vector3(...i.atmosphere.cloudTint)},uSeed:{value:i.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new W.Matrix3}},vertexShader:`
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

      ${ma}

      ${Cs}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,toneMapped:!1})}function Ts(i){return new W.ShaderMaterial({uniforms:{uSunDir:{value:new W.Vector3(1,0,0)},uPlanetCenter:{value:new W.Vector3},uPlanetRadius:{value:i.radius},uInnerRadius:{value:i.radius*i.rings.innerRadius},uOuterRadius:{value:i.radius*i.rings.outerRadius},uColorInner:{value:new W.Color(i.rings.colorInner)},uColorOuter:{value:new W.Color(i.rings.colorOuter)},uOpacity:{value:i.rings.opacity},uPass:{value:0}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,toneMapped:!1})}function To(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new W.Color(i.colorHex)},uCoronaColor:{value:new W.Color(i.coronaColorHex)}},vertexShader:`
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

      ${ma}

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
    `,toneMapped:!1})}function Po(i,e=4.75){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uHalfSize:{value:e},uCoreColor:{value:new W.Color(i.colorHex)},uCoronaColor:{value:new W.Color(i.coronaColorHex)}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Gi(i,e,t){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:t*2.4},uThrottle:{value:0},uPressure:{value:0},uHyper:{value:0},uAmount:{value:0},uLength:{value:1},uEngineCore:{value:new W.Color(i)},uEngineOuter:{value:new W.Color(e)},uCoreColor:{value:new W.Color(i)},uOuterColor:{value:new W.Color(e)}},vertexShader:`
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
      ${ma}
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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Bi(i){let e=Math.max(1e3,Math.min(4e4,i))/100,t=n=>Math.max(0,Math.min(255,n)),a,o,s;return e<=66?(a=255,o=99.4708025861*Math.log(e)-161.1195681661,s=e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307):(a=329.698727446*Math.pow(e-60,-.1332047592),o=288.1221695283*Math.pow(e-60,-.0755148492),s=255),[t(a)/255,t(o)/255,t(s)/255]}var nn=1e4;function ln(i){let e=Math.max(0,Math.min(1,Math.log10(1+Math.max(0,i))/Math.log10(1+nn)));return 1800+18e3*Math.pow(e,.9)}function zi(i,e){let t=ln(e),a=Math.max(1200,t*.55);return i.uniforms.uCoreColor.value.setRGB(...Bi(t),W.SRGBColorSpace),i.uniforms.uOuterColor.value.setRGB(...Bi(a),W.SRGBColorSpace),t}function Fi(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function _i(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Di(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,side:W.BackSide,blending:W.AdditiveBlending,toneMapped:!1})}function Vi(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Oi(){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Ni(){return new W.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Hi(){return new W.ShaderMaterial({uniforms:{uTravel:{value:0},uLength:{value:0},uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function $i(i){let e=i.radius*1.48,t=i.radius*5.8;return new W.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new W.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new W.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function Ui(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new W.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new W.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${ma}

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
    `,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,toneMapped:!1})}function Ps(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}function qi(i){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.FrontSide,blending:W.AdditiveBlending,toneMapped:!1})}function As(i,e=.78){return new W.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new W.Color(i)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:W.DoubleSide,blending:W.AdditiveBlending,toneMapped:!1})}var Dt=globalThis.THREE;function cn(i){let e=new Dt.InstancedBufferGeometry,t=new Dt.PlaneGeometry;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.instanceCount=i;let a=new Dt.InstancedBufferAttribute(new Float32Array(i*4),4),o=new Dt.InstancedBufferAttribute(new Float32Array(i*3),3),s=new Dt.InstancedBufferAttribute(new Float32Array(i*3),3),n=["#65eeff","#52bdff","#7a92ff","#ac80ff","#ffc481","#defaff"].map(r=>new Dt.Color(r));for(let r=0;r<i;r++){let l=Math.random()**3,c=.014+.105*Math.random()**1.35,h=.65+.65*Math.random()+.38*l;a.setXYZW(r,r*2.399963,c,Math.random(),h),o.setXYZ(r,42e-5+81e-5*l,(.42+.85*Math.random())*h,.38+.62*l);let u=Math.random(),d=n[u<.28?0:u<.52?1:u<.7?2:u<.82?3:u<.87?4:5];s.setXYZ(r,d.r,d.g,d.b)}return e.setAttribute("aPath",a),e.setAttribute("aStyle",o),e.setAttribute("aTint",s),e}function hn(){let i=[];for(let a=0;a<=18;a++){let o=a/18,s=4e-4+Math.pow(o,.56)*.0112,n=-.0135+o*.0255;i.push(new Dt.Vector2(s,n))}let t=new Dt.LatheGeometry(i,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Ao=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;travel=0;jumpBurst=0;constructor(){this.group=new Dt.Group,this.group.visible=!1;let e=new Dt.CylinderGeometry(.036,.125,.46,64,12,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=Di(),this.outerTunnelMesh=new Dt.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Dt.CylinderGeometry(.017,.056,.38,64,12,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=_i(),this.innerTunnelMesh=new Dt.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=hn();this.bowShockMat=Vi(),this.bowShockMesh=new Dt.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let o=new Dt.PlaneGeometry(.145,.145);this.apertureMat=Oi(),this.apertureMesh=new Dt.Mesh(o,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let s=new Dt.PlaneGeometry(.088,.088);this.shockwaveMat=Ni(),this.shockwaveMesh=new Dt.Mesh(s,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=cn(420);this.spearMat=Hi(),this.spearsMesh=new Dt.Mesh(n,this.spearMat),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,o,s){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!s||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=So(t,this.jumpBurst);this.travel+=a*(.18+1.24*t**1.4+.85*this.jumpBurst),this.outerTunnelMat.uniforms.uTime.value=this.travel,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=this.travel,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.bowShockMat.uniforms.uTime.value=o,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(o*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=o,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let h=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;this.spearMat.uniforms.uTravel.value=this.travel,this.spearMat.uniforms.uLength.value=.004+r.spearLengthScale*.128,this.spearMat.uniforms.uOpacity.value=Math.min(1,t**.85*.9+this.jumpBurst*.62),this.spearMat.uniforms.uBurst.value=this.jumpBurst}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};var Vt=globalThis.THREE,wa=640,dn=1/120,Rs=4.5,ko=[.004,.008,.012,.018,.026,.04,.065,.1,.2],Wi=wa+1+ko.length,un=`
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
`,pn=`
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
`,Ga=new Vt.Vector3,ks=new Vt.Vector3,ho=new Vt.Vector3,Ki=new Vt.Vector3,mn=new Vt.Vector3,Bs=new Vt.Vector3,ji=new Vt.Vector3,Ro=new Vt.Vector3,Bo=class{group=new Vt.Group;geometry=new Vt.BufferGeometry;samplesKm=new Float64Array(wa*3);sampleTimeS=new Float64Array(wa);sampleDrive=new Float32Array(wa);start=0;count=0;lastEmitS=-1/0;wasEmitting=!1;constructor(e){for(let[o,s]of[["position",3],["aData",4],["aDrive",1]]){let n=new Vt.BufferAttribute(new Float32Array(Wi*2*s),s);this.geometry.setAttribute(o,n.setUsage(Vt.DynamicDrawUsage))}let t=[];for(let o=0;o<(Wi-1)*2;o+=2)t.push(o,o+1,o+2,o+1,o+3,o+2);this.geometry.setIndex(t),this.material=new Vt.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:e*2.4}},vertexShader:un,fragmentShader:pn,transparent:!0,depthWrite:!1,side:Vt.DoubleSide,forceSinglePass:!0,blending:Vt.AdditiveBlending,toneMapped:!1});let a=new Vt.Mesh(this.geometry,this.material);a.frustumCulled=!1,a.renderOrder=805,this.group.add(a),this.clear()}clear(){this.start=0,this.count=0,this.lastEmitS=-1/0,this.wasEmitting=!1,this.geometry.setDrawRange(0,0),this.group.visible=!1}shift(e,t,a){if(!(e===0&&t===0&&a===0))for(let o=0;o<this.count;o++){let s=(this.start+o)%wa*3;this.samplesKm[s]+=e,this.samplesKm[s+1]+=t,this.samplesKm[s+2]+=a}}emit(e,t,a){let o=(this.start+this.count)%wa;this.count<wa?this.count++:this.start=(this.start+1)%wa,this.samplesKm.set(e,o*3),this.sampleTimeS[o]=t,this.sampleDrive[o]=a,this.lastEmitS=t}putPair(e,t,a,o,s,n){let r=Math.max(.0022,t.distanceTo(n)*.026)*(1+.7*(1-o)),{position:l,aData:c,aDrive:h}=this.geometry.attributes;for(let u=0;u<2;u++){let d=e*2+u,p=u===0?r:-r;Ro.copy(t).addScaledVector(Ki,p),l.setXYZ(d,Ro.x,Ro.y,Ro.z),c.setXYZW(d,p,r,a,o),h.setX(d,s)}}update({nowS:e,shipPosKm:t,emitPosKm:a,emitting:o,drive:s,cameraPos:n,visible:r,frameShiftKm:l}){for(o&&!this.wasEmitting&&this.clear(),this.wasEmitting=o,l&&this.shift(...l),o&&e-this.lastEmitS>=dn&&this.emit(a,e,s);this.count&&e-this.sampleTimeS[this.start]>Rs;)this.start=(this.start+1)%wa,this.count--;if(this.group.visible=!1,!r||!this.count)return;let c=(this.start+this.count-1)%wa;if(o?Ga.fromArray(a):Ga.fromArray(this.samplesKm,c*3),ho.fromArray(this.samplesKm,this.start*3).sub(Ga),ho.lengthSq()<1e-20)return;ho.normalize(),Bs.fromArray(t),Ga.sub(Bs),Ki.crossVectors(ho,mn.subVectors(n,Ga)).normalize();let h=o?1:1-(e-this.lastEmitS)/Rs,u=o?s:this.sampleDrive[c];this.putPair(0,Ga,0,h,u,n);let d=1,p=0,g=0;for(let m=this.count-1;m>=0;m--){let y=(this.start+m)%wa;ks.fromArray(this.samplesKm,y*3).sub(Bs);let w=ks.distanceTo(Ga);if(w<=g)continue;let S=1-(e-this.sampleTimeS[y])/Rs;for(;p<ko.length&&ko[p]<w;){let M=ko[p++];M<=g||(ji.copy(Ga).addScaledVector(ho,M),this.putPair(d++,ji,M,Vt.MathUtils.lerp(h,S,M/w),Vt.MathUtils.lerp(u,this.sampleDrive[y],M/w),n))}this.putPair(d++,ks,w,S,this.sampleDrive[y],n),g=w}this.material.uniforms.uTime.value=e,this.geometry.setDrawRange(0,(d-1)*6);for(let m of Object.values(this.geometry.attributes))m.needsUpdate=!0;this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var Io=Number.POSITIVE_INFINITY;function Is(i,e,t=Io){let a=Math.hypot(e[0],e[1],e[2]),o=a>1e-9?e[0]/a:0,s=a>1e-9?e[1]/a:0,n=a>1e-9?e[2]/a:-1;if(!Number.isFinite(t))return[o,s,n];let r=o*t-i[0],l=s*t-i[1],c=n*t-i[2],h=Math.hypot(r,l,c);return h<1e-9?[o,s,n]:[r/h,l/h,c/h]}function Ls(i,e,t){let a=Number.isFinite(i?.[0])?i[0]:0,o=Number.isFinite(i?.[1])?i[1]:0,s=Number.isFinite(i?.[2])?i[2]:0;return[a+e[0]*t,o+e[1]*t,s+e[2]*t]}function Xi(i,e,t,a){i[0]+=t[0]+e[0]*a,i[1]+=t[1]+e[1]*a,i[2]+=t[2]+e[2]*a}function Yi(i,e,t,a){let o=i[0],s=i[1],n=i[2],r=i[3],l=2*(s*a-n*t),c=2*(n*e-o*a),h=2*(o*t-s*e);return[e+r*l+(s*h-n*c),t+r*c+(n*l-o*h),a+r*h+(o*c-s*l)]}function uo(i,e,t,a){let o=i[0]-t[0],s=i[1]-t[1],n=i[2]-t[2],r=Yi(a,o,s,n);if(i[0]=t[0]+r[0],i[1]=t[1]+r[1],i[2]=t[2]+r[2],e){let l=Yi(a,e[0],e[1],e[2]);e[0]=l[0],e[1]=l[1],e[2]=l[2]}}function Lo(i,e,t,a,o=8){let s=e[0]-i[0],n=e[1]-i[1],r=e[2]-i[2],l=u=>{let d=i[0]+s*u,p=i[1]+n*u,g=i[2]+r*u,m=d-t[0],y=p-t[1],w=g-t[2],S=Math.hypot(m,y,w);if(S<1e-9)return{clearance:-1,dist:0,dir:[0,1,0],pos:[d,p,g],surfaceRadiusKm:0};let M=[m/S,y/S,w/S],v=a(M);return{clearance:S-v,dist:S,dir:M,pos:[d,p,g],surfaceRadiusKm:v}},c=0,h=l(0);if(h.clearance<=0)return{hitPos:[t[0]+h.dir[0]*h.surfaceRadiusKm,t[1]+h.dir[1]*h.surfaceRadiusKm,t[2]+h.dir[2]*h.surfaceRadiusKm],dir:h.dir,surfaceRadiusKm:h.surfaceRadiusKm};for(let u=1;u<=o;u++){let d=u/o;if(h=l(d),h.clearance<=0){let p=c,g=d,m=h;for(let y=0;y<6;y++){let w=.5*(p+g),S=l(w);S.clearance<=0?(g=w,m=S):p=w}return{hitPos:[t[0]+m.dir[0]*m.surfaceRadiusKm,t[1]+m.dir[1]*m.surfaceRadiusKm,t[2]+m.dir[2]*m.surfaceRadiusKm],dir:m.dir,surfaceRadiusKm:m.surfaceRadiusKm}}c=d}return null}var ce=globalThis.THREE;var wn=72,xn=28,Sn=16,Cn=16,Ta=new ce.Vector3,Ot=new ce.Vector3,Wt=new ce.Vector3,Gs=new ce.Vector3(0,0,-1),Tn=new ce.Vector3(0,1,0),aa=new ce.Vector3,Ji=new ce.Quaternion;function Pn(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),a=128*.5,o=128*.5,s=t.createRadialGradient(a,o,1,a,o,a);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,255,255,0.92)"),s.addColorStop(.45,"rgba(255,255,255,0.28)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,128,128);let n=(l,c,h)=>{t.save(),t.translate(a,o),t.scale(l/a,c/o);let u=t.createRadialGradient(0,0,1,0,0,a);u.addColorStop(0,`rgba(255,255,255,${h})`),u.addColorStop(.5,`rgba(255,255,255,${h*.3})`),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.fill(),t.restore()};n(a*.98,o*.14,.9),n(a*.14,o*.98,.72);let r=new ce.CanvasTexture(e);return r.colorSpace=ce.SRGBColorSpace,r.needsUpdate=!0,r}function An(){return new ce.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new ce.Color(4.8,3.9,3.6)},uGlowColor:{value:new ce.Color(3.9,.15,.1)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:ce.DoubleSide,blending:ce.AdditiveBlending,toneMapped:!1})}function Rn(){return new ce.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new ce.Color(3.9,4.8,5.4)},uMidColor:{value:new ce.Color(.2,2.6,4.8)},uEdgeColor:{value:new ce.Color(.55,.25,3.8)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:ce.AdditiveBlending,toneMapped:!1})}function kn(){return new ce.ShaderMaterial({uniforms:{uTime:{value:0},uHeadColor:{value:new ce.Color(1.4,3.4,5)},uTailColor:{value:new ce.Color(.35,.22,2.8)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:ce.DoubleSide,blending:ce.AdditiveBlending,toneMapped:!1})}var Eo=class{constructor(e){this.scene=e,this.group=new ce.Group,this.group.frustumCulled=!1,e.add(this.group),this.flareTex=Pn(),this.laserMat=An(),this.plasmaCoreMat=Rn(),this.plasmaTailMat=kn(),this.muzzleLight=new ce.PointLight(16721952,0,.095,0),e.add(this.muzzleLight),this.muzzleLightEnergy=0,this.muzzleLightColor=new ce.Color(16721952),this.muzzleLightShipAnchored=!0,this.muzzleLightScenePos=new ce.Vector3,this._pistolRaycaster=new ce.Raycaster,this._pistolRaycaster.firstHitOnly=!0,this.laserCooldown=0,this.plasmaCooldown=0,this.pistolCooldown=0,this.laserPairToggle=0,this.selectedWeapon="laser",this.laserRecoil=[],this.plasmaRecoil=[];let t=new ce.PlaneGeometry(.0072,.042);t.rotateX(-Math.PI/2),t.translate(0,0,-.021);let a=t.clone().rotateZ(Math.PI/2),o=new ce.CylinderGeometry(95e-5,95e-5,.038,6,1);o.rotateX(Math.PI/2),o.translate(0,0,-.019);let s=new ce.MeshBasicMaterial({color:new ce.Color(4.4,3.4,3.2),transparent:!0,opacity:.95,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.lasers=[];for(let d=0;d<wn;d++){let p=new ce.Group,g=new ce.Mesh(t,this.laserMat),m=new ce.Mesh(a,this.laserMat),y=new ce.Mesh(o,s);g.frustumCulled=m.frustumCulled=y.frustumCulled=!1,g.renderOrder=m.renderOrder=y.renderOrder=820,p.add(g,m,y),p.visible=!1,this.group.add(p),this.lasers.push({active:!1,mesh:p,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:3.5})}let n=new ce.SphereGeometry(.0034,14,10);n.scale(1,1,2.05);let r=new ce.PlaneGeometry(.0086,.036);r.rotateX(-Math.PI/2),r.translate(0,0,.018);let l=r.clone().rotateZ(Math.PI/2),c=new ce.SpriteMaterial({map:this.flareTex,color:new ce.Color(.55,2.4,4),transparent:!0,opacity:.94,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.plasmas=[];for(let d=0;d<xn;d++){let p=new ce.Group,g=new ce.Mesh(n,this.plasmaCoreMat),m=new ce.Mesh(r,this.plasmaTailMat),y=new ce.Mesh(l,this.plasmaTailMat),w=new ce.Sprite(c);w.scale.setScalar(.021),g.frustumCulled=m.frustumCulled=y.frustumCulled=w.frustumCulled=!1,g.renderOrder=m.renderOrder=y.renderOrder=w.renderOrder=822,p.add(g,m,y,w),p.visible=!1,this.group.add(p),this.plasmas.push({active:!1,isPistol:!1,mesh:p,halo:w,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:4.5})}this.muzzleFlashes=[];for(let d=0;d<Sn;d++){let p=new ce.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1}),g=new ce.Sprite(p);g.visible=!1,g.renderOrder=825,g.frustumCulled=!1,this.group.add(g),this.muzzleFlashes.push({active:!1,anchoredToShip:!0,justSpawned:!1,sprite:g,localOffset:new ce.Vector3,posKm:[0,0,0],ageS:0,durationS:.1,maxScale:.012})}let h=new ce.SphereGeometry(1,14,10),u=new ce.RingGeometry(.68,1,24);this.impacts=[];for(let d=0;d<Cn;d++){let p=new ce.Group,g=new ce.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1}),m=new ce.Mesh(h,g),y=new ce.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,side:ce.DoubleSide,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1}),w=new ce.Mesh(u,y),S=new ce.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:ce.AdditiveBlending,depthWrite:!1,toneMapped:!1}),M=new ce.Sprite(S);m.renderOrder=w.renderOrder=M.renderOrder=826,m.frustumCulled=w.frustumCulled=M.frustumCulled=!1,p.add(m,w,M),p.visible=!1,this.group.add(p),this.impacts.push({active:!1,group:p,core:m,coreMat:g,ring:w,ringMat:y,glow:M,glowMat:S,posKm:[0,0,0],ageS:0,durationS:.6,maxRadiusKm:.018,justSpawned:!1})}this._disposables=[t,a,o,s,n,r,l,c,h,u]}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser"}clearAll(){for(let e of this.lasers)e.active=!1,e.mesh.visible=!1;for(let e of this.plasmas)e.active=!1,e.mesh.visible=!1;for(let e of this.muzzleFlashes)e.active=!1,e.sprite.visible=!1;for(let e of this.impacts)e.active=!1,e.group.visible=!1;this.muzzleLightEnergy=0,this.muzzleLight.intensity=0}_spawnMuzzleFlash(e,t,a){let o=this.muzzleFlashes.find(s=>!s.active)||this.muzzleFlashes[0];o.active=!0,o.anchoredToShip=!0,o.justSpawned=!1,o.ageS=0,o.durationS=t?.17:.085,o.maxScale=(t?8.2:4.8)*a,o.localOffset.copy(e).multiplyScalar(a),o.sprite.material.color.setRGB(t?.55:3.8,t?2.6:.55,t?4.4:.35),o.sprite.material.opacity=1,o.sprite.visible=!0}_spawnPistolMuzzleFlash(e,t){let a=this.muzzleFlashes.find(o=>!o.active)||this.muzzleFlashes[0];a.active=!0,a.anchoredToShip=!1,a.justSpawned=!0,a.ageS=0,a.durationS=.09,a.maxScale=65e-5,a.posKm[0]=e[0]+t.x,a.posKm[1]=e[1]+t.y,a.posKm[2]=e[2]+t.z,a.sprite.position.copy(t),a.sprite.scale.setScalar(a.maxScale*.6),a.sprite.material.color.setRGB(.65,2.8,4.6),a.sprite.material.opacity=1,a.sprite.visible=!0}_spawnImpact(e,t,a,o=!1){let s=this.impacts.find(r=>!r.active)||this.impacts[0];s.active=!0,s.justSpawned=!0,s.ageS=0,s.durationS=o?.34:a?.92:.52,s.maxRadiusKm=o?55e-5:a?.036:.017;let n=o?8e-5:4e-4;t?(aa.set(t[0],t[1],t[2]).normalize(),s.posKm[0]=e[0]+aa.x*n,s.posKm[1]=e[1]+aa.y*n,s.posKm[2]=e[2]+aa.z*n,Ji.setFromUnitVectors(Tn,aa),s.ring.quaternion.copy(Ji),s.ring.rotateX(Math.PI/2)):(s.posKm[0]=e[0],s.posKm[1]=e[1],s.posKm[2]=e[2]),a?(s.coreMat.color.setRGB(.65,2.8,4.6),s.ringMat.color.setRGB(.35,2,4.4),s.glowMat.color.setRGB(.6,2.6,4.8)):(s.coreMat.color.setRGB(4.4,1.35,.45),s.ringMat.color.setRGB(3.8,.35,.18),s.glowMat.color.setRGB(4,.75,.3)),s.group.visible=!0}fireLaser({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.laserCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.laserMuzzles.length===0)return!1;this.laserCooldown=.13;let n=s.laserMuzzles,r=Math.max(1,Math.floor(n.length/2)),l=this.laserPairToggle%r;this.laserPairToggle=(this.laserPairToggle+1)%r;let c=n.length>=4?[l*2,l*2+1]:n.map((d,p)=>p);Ta.set(0,0,-1).applyQuaternion(a).normalize();let h=[Ta.x,Ta.y,Ta.z],u=!1;for(let d of c){let p=this.lasers.find(w=>!w.active);if(!p)break;let g=n[d];Ot.copy(g).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let m=Is([Ot.x,Ot.y,Ot.z],h,Io);p.active=!0,p.ageS=0,p.maxAgeS=3.5,p.posKm[0]=e[0]+Ot.x,p.posKm[1]=e[1]+Ot.y,p.posKm[2]=e[2]+Ot.z;let y=Ls(t,m,8);p.velKmS[0]=y[0],p.velKmS[1]=y[1],p.velKmS[2]=y[2],Wt.set(m[0],m[1],m[2]).normalize(),p.mesh.quaternion.setFromUnitVectors(Gs,Wt),p.mesh.position.copy(Ot),p.mesh.visible=!0,this._spawnMuzzleFlash(g,!1,o.shipScaleKm),this.laserRecoil[d]=.34,u=!0}return u&&(this.muzzleLightShipAnchored=!0,this.muzzleLightColor.setHex(16720924),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,2.8)),u}firePlasma({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.plasmaCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.plasmaMuzzles.length===0)return!1;this.plasmaCooldown=.44;let n=s.plasmaMuzzles;Ta.set(0,0,-1).applyQuaternion(a).normalize();let r=[Ta.x,Ta.y,Ta.z],l=!1;for(let c=0;c<n.length;c++){let h=this.plasmas.find(g=>!g.active);if(!h)break;let u=n[c];Ot.copy(u).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let d=Is([Ot.x,Ot.y,Ot.z],r,Io);h.active=!0,h.isPistol=!1,h.mesh.scale.setScalar(1),h.ageS=0,h.maxAgeS=4.5,h.posKm[0]=e[0]+Ot.x,h.posKm[1]=e[1]+Ot.y,h.posKm[2]=e[2]+Ot.z;let p=Ls(t,d,4.5);h.velKmS[0]=p[0],h.velKmS[1]=p[1],h.velKmS[2]=p[2],Wt.set(d[0],d[1],d[2]).normalize(),h.mesh.quaternion.setFromUnitVectors(Gs,Wt),h.mesh.position.copy(Ot),h.mesh.visible=!0,this._spawnMuzzleFlash(u,!0,o.shipScaleKm),this.plasmaRecoil[c]=.52,l=!0}return l&&(this.muzzleLightShipAnchored=!0,this.muzzleLightColor.setHex(2676479),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,4.4)),l}firePistolPlasma({shipPos:e,muzzleScenePos:t,aimDir:a}){if(this.pistolCooldown>0)return!1;let o=this.plasmas.find(s=>!s.active)||this.plasmas[0];return this.pistolCooldown=.24,Wt.copy(a).normalize(),o.active=!0,o.isPistol=!0,o.mesh.scale.setScalar(.052),o.ageS=0,o.maxAgeS=2.2,o.posKm[0]=e[0]+t.x,o.posKm[1]=e[1]+t.y,o.posKm[2]=e[2]+t.z,o.velKmS[0]=Wt.x*.24,o.velKmS[1]=Wt.y*.24,o.velKmS[2]=Wt.z*.24,o.mesh.quaternion.setFromUnitVectors(Gs,Wt),o.mesh.position.copy(t),o.mesh.visible=!0,this._spawnPistolMuzzleFlash(e,t),this.muzzleLightShipAnchored=!1,this.muzzleLightScenePos.copy(t),this.muzzleLightColor.setHex(2676479),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,1.8),!0}update({dt:e,simDt:t=e,elapsedS:a,shipPos:o,shipQuat:s,builtShip:n,frameShiftKm:r,coRotQuat:l=null,coRotCenterKm:c=null,dominantBody:h,dominantBodyPos:u,dominantBodyVisual:d=null,simTimeS:p,interiorActive:g,visible:m,onImpact:y}){this.laserCooldown=Math.max(0,this.laserCooldown-e),this.plasmaCooldown=Math.max(0,this.plasmaCooldown-e),this.pistolCooldown=Math.max(0,this.pistolCooldown-e),this.laserMat.uniforms.uTime.value=a,this.plasmaCoreMat.uniforms.uTime.value=a,this.plasmaTailMat.uniforms.uTime.value=a,this.group.visible=m;let w=n?.weaponMounts;if(w){for(let f=0;f<w.laserBarrels.length;f++){let A=this.laserRecoil[f]||0,x=A>1e-4?A*Math.exp(-18*e):0;this.laserRecoil[f]=x,w.laserBarrels[f].mesh.position.z=w.laserBarrels[f].restZ+x}for(let f=0;f<w.plasmaBarrels.length;f++){let A=this.plasmaRecoil[f]||0,x=A>1e-4?A*Math.exp(-10*e):0;this.plasmaRecoil[f]=x,w.plasmaBarrels[f].mesh.position.z=w.plasmaBarrels[f].restZ+x}}if(this.muzzleLightEnergy=this.muzzleLightEnergy>.001?this.muzzleLightEnergy*Math.exp(-16*e):0,this.muzzleLightEnergy>.01&&m&&!g){if(this.muzzleLightShipAnchored){Ta.set(0,0,-1).applyQuaternion(s);let f=(n?.shipScaleKm??.00245)*6.8;this.muzzleLight.position.copy(Ta).multiplyScalar(f),this.muzzleLight.distance=.095}else this.muzzleLight.position.copy(this.muzzleLightScenePos),this.muzzleLight.distance=.014;this.muzzleLight.color.copy(this.muzzleLightColor),this.muzzleLight.intensity=this.muzzleLightEnergy}else this.muzzleLight.intensity=0;let S=l&&c?[l.x,l.y,l.z,l.w]:null;for(let f of this.muzzleFlashes){if(!f.active)continue;if(f.justSpawned)f.justSpawned=!1;else{if(f.ageS+=e,f.ageS>=f.durationS){f.active=!1,f.sprite.visible=!1;continue}f.anchoredToShip||(f.posKm[0]+=r[0],f.posKm[1]+=r[1],f.posKm[2]+=r[2],S&&uo(f.posKm,null,c,S))}let A=f.ageS/f.durationS,x=(1-A)*(1-A);f.anchoredToShip?(aa.copy(f.localOffset).applyQuaternion(s),f.sprite.position.copy(aa)):f.sprite.position.set(f.posKm[0]-o[0],f.posKm[1]-o[1],f.posKm[2]-o[2]),f.sprite.scale.setScalar(f.maxScale*(.55+.65*Math.sin(A*Math.PI))),f.sprite.material.opacity=x,f.sprite.visible=m&&!g}let M=h&&u&&h.landable,v=M?h.radius+(h.terrain?.maxElevation??0)+1.5:0,C=f=>{let A=Zt(h,p,f);if(d){aa.set(A[0],A[1],A[2]);let x=d.surfaceRadiusAt(aa);if(x!==null)return x}return Oa(h,A,7)},T=(f,A)=>{for(let x of f){if(!x.active)continue;if(x.ageS+=t,x.ageS>=x.maxAgeS){x.active=!1,x.mesh.visible=!1;continue}let R=[x.posKm[0]+r[0],x.posKm[1]+r[1],x.posKm[2]+r[2]];if(Xi(x.posKm,x.velKmS,r,t),S&&(uo(R,null,c,S),uo(x.posKm,x.velKmS,c,S),x.mesh.quaternion.premultiply(l).normalize()),x.mesh.position.set(x.posKm[0]-o[0],x.posKm[1]-o[1],x.posKm[2]-o[2]),A&&x.halo){let k=.9+.18*Math.sin(a*44+x.ageS*20);x.halo.scale.setScalar(.021*k)}if(x.isPistol&&!g&&n?.root?.visible){let k=R[0]-o[0],G=R[1]-o[1],z=R[2]-o[2];if(k*k+G*G+z*z<.004){Ot.set(k,G,z),Wt.set(x.posKm[0]-R[0],x.posKm[1]-R[1],x.posKm[2]-R[2]);let L=Wt.length();if(L>1e-6){Wt.divideScalar(L),this._pistolRaycaster.set(Ot,Wt),this._pistolRaycaster.near=0,this._pistolRaycaster.far=L;let F=this._pistolRaycaster.intersectObject(n.root,!0).find(I=>I.object.visible&&!I.object.material?.transparent&&I.object!==n.contactShadow);if(F){x.active=!1,x.mesh.visible=!1;let I=[o[0]+F.point.x,o[1]+F.point.y,o[2]+F.point.z],O=[0,1,0];F.face&&(aa.copy(F.face.normal).transformDirection(F.object.matrixWorld).normalize(),O=[aa.x,aa.y,aa.z]),this._spawnImpact(I,O,!0,!0),y?.("plasma",F.distance+Math.hypot(k,G,z));continue}}}}if(M){let k=x.posKm[0]-R[0],G=x.posKm[1]-R[1],z=x.posKm[2]-R[2],L=R[0]-u[0],D=R[1]-u[1],F=R[2]-u[2],I=k*k+G*G+z*z,O=I>1e-12?Math.max(0,Math.min(1,-(L*k+D*G+F*z)/I)):0;if(Math.hypot(L+k*O,D+G*O,F+z*O)<v){let ee=Math.max(4,Math.min(16,Math.ceil(Math.sqrt(I)/(x.isPistol?.002:.02)))),ie=Lo(R,x.posKm,u,C,ee);if(ie){let U=Zt(h,p,ie.dir),me=ie.dir;if(d)if(aa.set(U[0],U[1],U[2]),d.surfaceRadiusAt(aa,Wt)!==null)me=ta(h,p,[Wt.x,Wt.y,Wt.z]);else{let{normal:Z}=ca(h,U);me=ta(h,p,Z)}else{let{normal:Z}=ca(h,U);me=ta(h,p,Z)}x.active=!1,x.mesh.visible=!1,this._spawnImpact(ie.hitPos,me,A,!!x.isPistol);let B=Math.hypot(ie.hitPos[0]-o[0],ie.hitPos[1]-o[1],ie.hitPos[2]-o[2]);y?.(A?"plasma":"laser",B)}}}}};T(this.lasers,!1),T(this.plasmas,!0);for(let f of this.impacts){if(!f.active)continue;if(f.justSpawned)f.justSpawned=!1;else{if(f.ageS+=e,f.ageS>=f.durationS){f.active=!1,f.group.visible=!1;continue}f.posKm[0]+=r[0],f.posKm[1]+=r[1],f.posKm[2]+=r[2],S&&(uo(f.posKm,null,c,S),f.ring.quaternion.premultiply(l).normalize())}f.group.position.set(f.posKm[0]-o[0],f.posKm[1]-o[1],f.posKm[2]-o[2]);let A=f.ageS/f.durationS,x=1-Math.pow(1-A,3),R=Math.pow(1-A,1.8);f.core.scale.setScalar(f.maxRadiusKm*(.25+.85*x)),f.coreMat.opacity=R*.95,f.ring.scale.setScalar(f.maxRadiusKm*(.4+2.4*x)),f.ringMat.opacity=R*.85,f.glow.scale.setScalar(f.maxRadiusKm*(1.6+2.2*Math.sin(A*Math.PI))),f.glowMat.opacity=R}}getActiveCount(){let e=0,t=0;for(let a of this.lasers)a.active&&e++;for(let a of this.plasmas)a.active&&t++;return{lasers:e,plasmas:t,total:e+t}}dispose(){this.scene.remove(this.group),this.scene.remove(this.muzzleLight),this.flareTex.dispose(),this.laserMat.dispose(),this.plasmaCoreMat.dispose(),this.plasmaTailMat.dispose();for(let e of this._disposables)e.dispose();for(let e of this.muzzleFlashes)e.sprite.material.dispose();for(let e of this.impacts)e.coreMat.dispose(),e.ringMat.dispose(),e.glowMat.dispose()}};var Kt=globalThis.THREE,zs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Bn=`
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
`,In=`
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
`,Ln=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,Go=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:o=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new Kt.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new Kt.Mesh(new Kt.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new Kt.Scene,this.quadScene.add(this.quad);let s={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new Kt.ShaderMaterial({...s,uniforms:{tSrc:{value:null},texel:{value:new Kt.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:zs,fragmentShader:Bn}),this.blurMat=new Kt.ShaderMaterial({...s,uniforms:{tSrc:{value:null},dir:{value:new Kt.Vector2}},vertexShader:zs,fragmentShader:In}),this.compMat=new Kt.ShaderMaterial({...s,blending:Kt.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:o}},vertexShader:zs,fragmentShader:Ln})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Kt.LinearFilter,magFilter:Kt.LinearFilter},o=Math.max(1,this.width>>1),s=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new Kt.FramebufferTexture(this.width,this.height),this.halfA=new Kt.WebGLRenderTarget(o,s,a),this.halfB=new Kt.WebGLRenderTarget(o,s,a),this.quarterA=new Kt.WebGLRenderTarget(n,r,a),this.quarterB=new Kt.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,o){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,o),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var Nt=globalThis.THREE,En=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Gn=`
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
`,zo=class{constructor(e){this.renderer=e,this.camera=new Nt.OrthographicCamera(-1,1,1,-1,0,1),this.material=new Nt.ShaderMaterial({uniforms:{uSun:{value:new Nt.Vector2},uAspect:{value:1},uIntensity:{value:0},uTime:{value:0},uRot:{value:.2},uSize:{value:.1},uColor:{value:new Nt.Color(1,.95,.85)}},vertexShader:En,fragmentShader:Gn,depthTest:!1,depthWrite:!1,transparent:!0,blending:Nt.AdditiveBlending,toneMapped:!1}),this.quad=new Nt.Mesh(new Nt.PlaneGeometry(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new Nt.Scene,this.scene.add(this.quad),this.intensity=0,this._size=new Nt.Vector2,this._initProbes()}_initProbes(){let e=this.renderer.getContext();this.gl=e&&typeof e.createQuery=="function"?e:null,this.depthClear=1,this.probeScene=new Nt.Scene,this.probeMat=new Nt.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!0}),this.probeGeo=new Nt.SphereGeometry(1,8,6),this.probes=[];for(let t=0;t<5;t++){let a=new Nt.Mesh(this.probeGeo,this.probeMat);a.frustumCulled=!1,a.visible=!1,this.probeScene.add(a),this.probes.push({mesh:a,query:this.gl?this.gl.createQuery():null,pending:!1,clear:1})}this._pDir=new Nt.Vector3,this._pRight=new Nt.Vector3,this._pUp=new Nt.Vector3,this._pTmp=new Nt.Vector3,this._pNdc=new Nt.Vector3}sampleOcclusion(e,t,a){let o=this.gl;if(!o)return;let s=e.position,n=this._pDir.copy(t).sub(s),r=n.length();if(r<1e-6)return;n.multiplyScalar(1/r),e.updateMatrixWorld();let l=this._pRight.setFromMatrixColumn(e.matrixWorld,0),c=this._pUp.setFromMatrixColumn(e.matrixWorld,1),h=a,u=Math.max(h*.12,r*.004),d=h*.7,p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],g=this.renderer,m=g.autoClear,y=g.getRenderTarget();g.autoClear=!1,g.setRenderTarget(null);for(let S=0;S<this.probes.length;S++){let M=this.probes[S];M.pending&&M.query&&o.getQueryParameter(M.query,o.QUERY_RESULT_AVAILABLE)&&(M.clear=o.getQueryParameter(M.query,o.QUERY_RESULT)?1:0,M.pending=!1);let[v,C]=p[S];if(M.mesh.position.copy(t).addScaledVector(n,-1.02*h).addScaledVector(l,v*d).addScaledVector(c,C*d),M.mesh.scale.setScalar(u),M.mesh.updateMatrixWorld(),this._pNdc.copy(M.mesh.position).project(e),!(this._pNdc.z<1&&Math.abs(this._pNdc.x)<.98&&Math.abs(this._pNdc.y)<.98)){M.clear=1;continue}if(!(M.pending||!M.query)){for(let f of this.probes)f.mesh.visible=!1;M.mesh.visible=!0,o.beginQuery(o.ANY_SAMPLES_PASSED,M.query),g.render(this.probeScene,e),o.endQuery(o.ANY_SAMPLES_PASSED),M.mesh.visible=!1,M.pending=!0}}g.setRenderTarget(y),g.autoClear=m;let w=0;for(let S of this.probes)w+=S.clear;this.depthClear=w/this.probes.length}update({ndcX:e,ndcY:t,intensity:a,size:o,color:s,time:n}){let r=this.material.uniforms;this.renderer.getDrawingBufferSize(this._size);let l=this._size.x/Math.max(1,this._size.y);r.uAspect.value=l,r.uSun.value.set(e*l,t),r.uRot.value=.2+e*.12,r.uSize.value=Math.min(.6,Math.max(0,o)),r.uColor.value.copy(s),r.uTime.value=n,this.intensity=a,r.uIntensity.value=a}render(){if(this.intensity<.003)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(t),e.autoClear=a}dispose(){if(this.gl)for(let e of this.probes)e.query&&this.gl.deleteQuery(e.query);this.probeMat.dispose(),this.probeGeo.dispose(),this.material.dispose(),this.quad.geometry.dispose()}};var be=globalThis.THREE,Fo=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new be.Group,this.group.rotation.z=.16;let t=new be.SphereGeometry(e.radius,64,48),a=new be.MeshBasicMaterial({color:0,toneMapped:!1}),o=new be.Mesh(t,a);o.renderOrder=2,this.group.add(o);let s=new be.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=$i(e),this.diskMesh=new be.Mesh(s,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new be.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new be.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new be.PlaneGeometry(r,r);this.lensMat=Ui(e),this.lensBillboard=new be.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Ps("#66c8ff");let c=e.radius*10.5,h=new be.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new be.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new be.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},_o=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new be.Group,this.coreMat=To(e);let t=new be.Mesh(new be.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=Po(e,9),this.coronaMesh=new be.Mesh(new be.PlaneGeometry(e.radius*18,e.radius*18),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new be.Group;let a=new be.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Ps("#4ae4ff");let o=e.radius*18,s=new be.CylinderGeometry(e.radius*1.9,e.radius*.22,o,24,1,!0);s.translate(0,e.radius*.95+o*.5,0);let n=s.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new be.Mesh(s,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new be.Mesh(s.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.lookAt(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},Do=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new be.Vector3(0,1,0);antiSun=new be.Vector3;constructor(e,t){this.group=new be.Group,this.tailPivot=new be.Group,this.group.add(this.tailPivot),this.comaMat=qi(t.ionColorHex);let a=new be.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new be.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let o=t.tailLengthKm,s=new be.CylinderGeometry(e*4.6,e*1.15,o,24,1,!0);s.translate(0,o*.5,0);let n=s.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=As(t.ionColorHex,.92),this.ionMesh=new be.Mesh(s,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new be.CylinderGeometry(e*1.9,e*.6,o*.68,18,1,!0);r.translate(0,o*.34,0);let l=r.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new be.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=o*.82,h=new be.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=As(t.dustColorHex,.76),this.dustMesh=new be.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};function zn(i){i.computeVertexNormals();let e=i.attributes.position,t=i.attributes.normal,a=s=>`${e.getX(s).toFixed(5)},${e.getY(s).toFixed(5)},${e.getZ(s).toFixed(5)}`,o=new Map;for(let s=0;s<e.count;s++){let n=a(s),r=o.get(n);r||(r=[0,0,0],o.set(n,r)),r[0]+=t.getX(s),r[1]+=t.getY(s),r[2]+=t.getZ(s)}for(let s=0;s<e.count;s++){let n=o.get(a(s)),r=Math.hypot(n[0],n[1],n[2])||1;t.setXYZ(s,n[0]/r,n[1]/r,n[2]/r)}t.needsUpdate=!0}var Vo=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new be.Group;let o=it(e.seed),s=new be.IcosahedronGeometry(1,2),n=s.attributes.position;for(let m=0;m<n.count;m++){let y=n.getX(m),w=n.getY(m),S=n.getZ(m),M=.72+.44*Math.abs(Math.sin(y*4.3+w*3.1)*Math.cos(S*5.2));n.setXYZ(m,y*M,w*M*.78,S*M)}let r=s.attributes.uv;for(let m=0;m<r.count;m++)r.setXY(m,r.getX(m)*2.5,r.getY(m)*2.5);zn(s);let l=e.composition==="metallic",c=new be.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new be.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),h=t?Math.min(200,e.count):e.count;this.instanced=new be.InstancedMesh(s,c,h),this.instanced.frustumCulled=!1;let u=new be.Object3D,d=new be.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let m=0;m<h;m++){let y=o()*Math.PI*2,w=e.innerRadiusKm+o()*p,S=(o()-.5)*e.thicknessKm;u.position.set(Math.cos(y)*w,S,Math.sin(y)*w),u.rotation.set(o()*Math.PI*2,o()*Math.PI*2,o()*Math.PI*2);let M=260+Math.pow(o(),2.6)*850;u.scale.set(M*(.75+o()*.55),M*(.55+o()*.45),M*(.75+o()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(m,u.matrix);let v=.55+o()*.45;e.composition==="icy"?d.setRGB(.68*v,.82*v,.96*v):e.composition==="metallic"?d.setRGB(.64*v,.62*v,.58*v):d.setRGB(.56*v,.48*v,.42*v),this.instanced.setColorAt(m,d)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let g=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,g)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Oo=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),o=new Float32Array(a.length*3),s=new Float32Array(a.length*3),n=new be.Color,r=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],g=u.galacticPosLy[2]-e.galacticPosLy[2],m=Math.sqrt(d*d+p*p+g*g)||1;o[h*3]=d/m*r,o[h*3+1]=p/m*r,o[h*3+2]=g/m*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),s[h*3]=n.r,s[h*3+1]=n.g,s[h*3+2]=n.b}let l=new be.BufferGeometry;if(l.setAttribute("position",new be.BufferAttribute(o,3)),l.setAttribute("color",new be.BufferAttribute(s,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new be.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new be.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:be.AdditiveBlending});this.points=new be.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var H=globalThis.THREE;function pe(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function Fn(i){let e=Math.abs(i.x),t=Math.abs(i.y),a=Math.abs(i.z);if(e>=t&&e>=a){let s=i.x>=0?1:-1;return{face:s>0?0:1,normal:new H.Vector3(s,0,0),uAxis:new H.Vector3(0,0,-s),vAxis:new H.Vector3(0,1,0),u:-s*i.z/e,v:i.y/e}}if(t>=e&&t>=a){let s=i.y>=0?1:-1;return{face:s>0?2:3,normal:new H.Vector3(0,s,0),uAxis:new H.Vector3(1,0,0),vAxis:new H.Vector3(0,0,-s),u:i.x/t,v:-s*i.z/t}}let o=i.z>=0?1:-1;return{face:o>0?4:5,normal:new H.Vector3(0,0,o),uAxis:new H.Vector3(o,0,0),vAxis:new H.Vector3(0,1,0),u:o*i.x/a,v:i.y/a}}function*er(i,e){let t=i.category==="asteroid",a=!e&&i.category==="planet",o=a?i.landable?288:128:t&&!e?320:96,s=a?i.landable?192:88:t&&!e?160:64,n=new H.SphereGeometry(i.radius,o,s);yield;let r=n.attributes.position,l=new Float32Array(r.count),c=new Float32Array(r.count);for(let d=0;d<r.count;d++){let p=r.getX(d),g=r.getY(d),m=r.getZ(d),y=Math.sqrt(p*p+g*g+m*m)||1,w=p/y,S=g/y,M=m/y,v=Da([w,S,M],i.terrain,5),C=i.radius+v.elevationKm;r.setXYZ(d,w*C,S*C,M*C),l[d]=v.rawNormalized,c[d]=v.features,(d&255)===255&&(yield)}n.setAttribute("aRawElev",new H.BufferAttribute(l,1)),n.setAttribute("aFeatures",new H.BufferAttribute(c,1)),yield,n.computeVertexNormals();let h=n.attributes.normal,u=o+1;for(let d=0;d<=s;d++){let p=d*u,g=p+o,m=h.getX(p)+h.getX(g),y=h.getY(p)+h.getY(g),w=h.getZ(p)+h.getZ(g),S=Math.sqrt(m*m+y*y+w*w)||1;h.setXYZ(p,m/S,y/S,w/S),h.setXYZ(g,m/S,y/S,w/S)}return h.needsUpdate=!0,n}function tr(i,e=1/0){do{let t=i.next();if(t.done)return t.value}while(performance.now()<e);return null}var ar=.042,or=.054,sr=.0048;function Fs(i,e){let t=i.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function za(i,e,t,a,o,s,n,r){let l=a.getX(o),c=a.getY(o),h=a.getZ(o),u=a.getX(s)-l,d=a.getY(s)-c,p=a.getZ(s)-h,g=a.getX(n)-l,m=a.getY(n)-c,y=a.getZ(n)-h,w=e*y-t*m,S=t*g-i*y,M=i*m-e*g,v=u*w+d*S+p*M;if(Math.abs(v)<1e-12)return!1;let C=1/v,T=-l,f=-c,A=-h,x=(T*w+f*S+A*M)*C,R=f*p-A*d,k=A*u-T*p,G=T*d-f*u,z=(i*R+e*k+t*G)*C,L=1-x-z,D=(g*R+m*k+y*G)*C;if(D<=0)return!1;let F=Math.min(L,x,z);return F>r.minB&&(r.minB=F,r.t=D,r.i0=o,r.i1=s,r.i2=n,r.w0=L,r.w1=x,r.w2=z),F>=-1e-4}function hr(i,e,t){let a=i.attributes.aRawElev,o=i.attributes.normal,s=i.attributes.aFeatures,{i0:n,i1:r,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=i.attributes.aParent;p&&(t.parentOffset=p.getW(n)*c+p.getW(r)*h+p.getW(l)*u),t.rawElev=a.getX(n)*c+a.getX(r)*h+a.getX(l)*u,t.features=s.getX(n)*c+s.getX(r)*h+s.getX(l)*u;let g=o.getX(n)*c+o.getX(r)*h+o.getX(l)*u,m=o.getY(n)*c+o.getY(r)*h+o.getY(l)*u,y=o.getZ(n)*c+o.getZ(r)*h+o.getZ(l)*u,w=Math.sqrt(g*g+m*m+y*y)||1;t.nx=g/w,t.ny=m/w,t.nz=y/w}function _n(i,e,t,a,o){let{widthSegments:s,heightSegments:n}=i.parameters,r=i.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*s)%s+s)%s,u=Math.max(0,Math.min(n-1,Math.floor(l/Math.PI*n))),d=s+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},g=!1;if(u<=1||u>=n-2){let m=Math.max(0,u-1),y=Math.min(n-1,u+1);for(let w=m;w<=y&&!g;w++)for(let S=0;S<s;S++){let M=w*d+S,v=M+1,C=M+d,T=C+1;if(za(e,t,a,r,v,M,T,p)||za(e,t,a,r,M,C,T,p)){g=!0;break}}}else{let m=[0,-1,1];for(let y=0;y<3&&!g;y++){let w=u+m[y];if(!(w<0||w>=n))for(let S=0;S<3;S++){let M=(h+m[S]+s)%s,v=w*d+M,C=v+1,T=v+d,f=T+1;if(za(e,t,a,r,C,v,f,p)||za(e,t,a,r,v,T,f,p)){g=!0;break}}}}return isFinite(p.minB)?(hr(i,p,o),!0):!1}function ir(i,e,t,a,o,s){let n=t*e.normal.x+a*e.normal.y+o*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+o*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+o*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),g=i.attributes.position,m=u+1,y={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},w=!1,S=[0,-1,1];for(let M=0;M<3&&!w;M++){let v=p+S[M];if(!(v<0||v>=u))for(let C=0;C<3;C++){let T=d+S[C];if(T<0||T>=u)continue;let f=v*m+T,A=f+1,x=f+m,R=x+1;if((T+v&1)===0?za(t,a,o,g,f,A,x,y)||za(t,a,o,g,A,R,x,y):za(t,a,o,g,f,A,R,y)||za(t,a,o,g,f,R,x,y)){w=!0;break}}}return isFinite(y.minB)?(hr(i,y,s),!0):!1}function po(i){let e=i.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),o=new Float32Array(t*3),s=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let g=0;g<h.count;g++){let m=(r+g)*3,y=(r+g)*2;a[m]=h.getX(g),a[m+1]=h.getY(g),a[m+2]=h.getZ(g),o[m]=u.getX(g),o[m+1]=u.getY(g),o[m+2]=u.getZ(g),d?(s[y]=d.getX(g),s[y+1]=d.getY(g)):(s[y]=.5,s[y+1]=.5),p?(n[m]=p.getX(g),n[m+1]=p.getY(g),n[m+2]=p.getZ(g)):(n[m]=1,n[m+1]=1,n[m+2]=1)}r+=h.count,c.dispose()}let l=new H.BufferGeometry;return l.setAttribute("position",new H.BufferAttribute(a,3)),l.setAttribute("normal",new H.BufferAttribute(o,3)),l.setAttribute("uv",new H.BufferAttribute(s,2)),l.setAttribute("color",new H.BufferAttribute(n,3)),l}function rr(i,e,t,a,o){let s=new H.PlaneGeometry(i,e,1,2);s.translate(0,e*.5,0);let n=s.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let h=n.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(n.getX(l))*.14;n.setZ(l,u+d);let p=a+(o-a)*h;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return s.setAttribute("color",new H.BufferAttribute(r,3)),s}function nr(i,e,t=.38){let a=i.attributes.position,o=i.attributes.normal,s=new H.Vector3;for(let n=0;n<a.count;n++)s.set(a.getX(n),a.getY(n)-e,a.getZ(n)),s.lengthSq()<1e-6?s.set(0,1,0):s.normalize(),s.y+=t,s.normalize(),o.setXYZ(n,s.x,s.y,s.z);o.needsUpdate=!0}function Dn(i){if(i==="cryogenic"||i==="volcanic"||i==="arid_canyon"){let o=new H.ConeGeometry(.3,1.05,6);o.translate(0,.52,0);let s=new H.ConeGeometry(.2,.68,5);s.rotateZ(.26),s.translate(.16,.32,.08);let n=new H.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),po([o,s,n])}let e=[];if(i==="emerald_jungle"){let o=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],s=0;for(let r of o){for(let l=0;l<r.count;l++){let c=s+l/r.count*Math.PI*2,h=rr(r.w,r.len,r.droop,r.aoB,r.aoT);h.rotateX(r.tilt),h.rotateY(c),h.translate(0,r.y,0),e.push(h)}s+=.52}let n=po(e);return nr(n,.66,.45),n}let t=it(378);for(let o=0;o<36;o++){let s=o/36,n=(1-s*.82)*(.52+t()*.18),r=rr(n*.88,n,.018,.68+s*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-s*.78+t()*.2),r.rotateY(o*2.39996),r.translate(0,.29+s*.63,0),e.push(r)}let a=po(e);return nr(a,.24,.85),a}var Vn=4;function On(i,e){let t=it(i+4e3+e*97),a=[],o=1+Math.floor(t()*3),s=0;for(let c=0;c<o;c++){let h=.5+t()*.95,u=.11+t()*.2,d=4+Math.floor(t()*4),p=new H.ConeGeometry(u,h,d,1+Math.floor(t()*2));p.translate(0,h*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),s=Math.max(s,h),a.push(p)}let n=po(a),r=n.attributes.position,l=n.attributes.color;for(let c=0;c<r.count;c++){let h=Math.max(.45,Math.min(1,.55+.45*r.getY(c)/Math.max(.001,s)));l.setXYZ(c,h,h,h)}return l.needsUpdate=!0,n}function lr(i){return i==="emerald_jungle"?.75:i==="terrestrial"?.46:i==="ocean_archipelago"?.36:.14}function No(i,e,t,a,o){i.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+o*.26))}function Nn(){let i=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new H.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let o=a.attributes.position,s=a.attributes.normal,n=new Float32Array(o.count*3);for(let r=0;r<o.count;r++){let l=o.getY(r),c=Math.max(0,Math.min(1,l));o.setZ(r,c*c*.16),s.setXYZ(r,0,1,0);let h=.46+.58*c;n[r*3]=h,n[r*3+1]=h,n[r*3+2]=h*.94}a.setAttribute("color",new H.BufferAttribute(n,3)),a.rotateY(t),i.push(a)}return po(i)}function _s(i){let e=new H.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(i*2);return e.setAttribute("aBillboardScale",new H.InstancedBufferAttribute(t,2)),e}function Ds(i,e,t,a,o,s){let n={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:o},uFadeOutEndKm:{value:s}};return i.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`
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
        `)},n}function Ho(i,e,t,a){let o={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return i.onBeforeCompile=s=>{Object.assign(s.uniforms,o),s.vertexShader=`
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
        `)},o}function cr(i,e,t,a,o,s){let n={...a,uTime:{value:0},uSunDir:{value:new H.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:o},uFadeOuterKm:{value:s}},r={value:e},l={value:new H.Color(t)};return i.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},n}function Hn(i){let e=new H.IcosahedronGeometry(1,1),t=e.attributes.position,a=it(i+88),o=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;o.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let s=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let d of o){let p=r*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let g=(p-d.cut)*.62;r-=d.nx*g,l-=d.ny*g,c-=d.nz*g}}let h=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));s[n*3]=u,s[n*3+1]=u,s[n*3+2]=u}return e.setAttribute("color",new H.BufferAttribute(s,3)),e.computeVertexNormals(),e}var $n=4;function Un(i,e){let t=new H.IcosahedronGeometry(1,2),a=t.attributes.position,o=it(i+700+e*53),s=o()*Math.PI*2,n=o()*Math.PI*2,r=o()*Math.PI*2,l=1.4+o()*1.2,c=1.8+o()*1.4,h=2.6+o()*1.6,u=.5+o()*.25,d=.85+o()*.3,p=new Float32Array(a.count*3);for(let g=0;g<a.count;g++){let m=a.getX(g),y=a.getY(g),w=a.getZ(g),S=Math.sqrt(m*m+y*y+w*w)||1,M=m/S,v=y/S,C=w/S,T=.55*Math.sin(l*M+s)*Math.cos(c*C+n)+.35*Math.sin(h*v+r+M*2.1),f=1+.14*Math.max(-1,Math.min(1,T));a.setXYZ(g,M*f*d,v*f*u,C*f);let A=Math.max(.5,Math.min(1,.7+v*.3));p[g*3]=A,p[g*3+1]=A,p[g*3+2]=A}return t.setAttribute("color",new H.BufferAttribute(p,3)),t.computeVertexNormals(),t}var $o=class{planet;group;surfaceGroup;propGroup=new H.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;ringBackMesh=null;ringBackMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new H.Vector3,uAxis:new H.Vector3,vAxis:new H.Vector3};lastMesoSpec={normal:new H.Vector3(0,1,0),uAxis:new H.Vector3(1,0,0),vAxis:new H.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new H.Vector3(0,1,0),uAxis:new H.Vector3(1,0,0),vAxis:new H.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new H.Vector3;_camLocalTmp=new H.Vector3;_bodyQuat=new H.Quaternion;_invBodyQuat=new H.Quaternion;_bodyMat4=new H.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new H.Group,this.surfaceGroup=new H.Group,this.group.add(this.surfaceGroup),this.surfaceMat=Ii(e,t);let o=tr(er(e,this.lowRes));this.globalMesh=new H.Mesh(o,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let s=m=>{let y=this.surfaceMat.clone();return y.defines.TERRAIN_PATCH=1,y.polygonOffset=!0,y.polygonOffsetFactor=y.polygonOffsetUnits=m,y.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new H.Vector3(0,1,0)},uDiscardUAxis:{value:new H.Vector3(1,0,0)},uDiscardVAxis:{value:new H.Vector3(0,0,1)},uDiscardCenterUV:{value:new H.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},y};this.mesoMat=s(-1),this.microMat=s(-3),this.nearMaterial=()=>{let m=s(-5);return m.defines.NEAR_TERRAIN=1,m.lights=!0,Object.assign(m.uniforms,H.UniformsUtils.clone(H.UniformsLib.lights)),m},this.mesoPatch=new H.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new H.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let n={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:$n},(m,y)=>Un(e.terrain.seed,y)):[Hn(e.terrain.seed)],c=new H.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new H.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=Ho(c,n,.18,.25);let h=new H.Color(1,1,1);this.rockMeshes=l.map(m=>{let y=new H.InstancedMesh(m,c,this.rockCount);return y.setColorAt(0,h),y.visible=!1,y.frustumCulled=!1,y.castShadow=!1,y.receiveShadow=!0,this.propGroup.add(y),y}),this.rockInstanced=this.rockMeshes[0];let u=_s(this.rockFarCount),d=new H.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:H.DoubleSide});this.rockFarFadeUniforms=Ds(d,n,.18,.25,.57,.74),this.rockFarInstanced=new H.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",g=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||g)){if(p){let M=new H.CylinderGeometry(.009,.036,.91,6);M.translate(0,.435,0);let v=new H.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new H.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(Ho(v,n,.3,.42)),this.treeTrunkInstanced=new H.InstancedMesh(M,v,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let C=new H.CircleGeometry(.42,10);C.rotateX(-Math.PI*.5);let T=new H.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=Ho(T,n,.3,.42),this.treeShadowInstanced=new H.InstancedMesh(C,T,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let m=p?[Dn(e.biome)]:Array.from({length:Vn},(M,v)=>On(e.terrain.seed,v)),y=p?new H.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:H.DoubleSide}):new H.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let M=cr(y,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",n,.3,.42);this.foliageUniforms.push(M),this.treeFadeUniforms.push(M)}else this.treeFadeUniforms.push(Ho(y,n,.3,.42));this.canopyMeshes=m.map(M=>{let v=new H.InstancedMesh(M,y,this.treeCount);return v.setColorAt(0,h),v.visible=!1,v.frustumCulled=!1,v.castShadow=!0,v.receiveShadow=!0,this.propGroup.add(v),v}),this.treeCanopyInstanced=this.canopyMeshes[0];let w=_s(this.treeFarCount),S=new H.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:H.DoubleSide});if(this.treeFarFadeUniforms=Ds(S,n,.3,.42,.92,1.25),this.treeFarInstanced=new H.InstancedMesh(w,S,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let M=Nn(),v=new H.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:H.DoubleSide}),C=cr(v,.085,"#b8df68",n,.032,.05);this.foliageUniforms.push(C),this.grassFadeUniforms=C,this.grassInstanced=new H.InstancedMesh(M,v,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let T=_s(this.grassFarCount),f=new H.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:H.DoubleSide});this.grassFarFadeUniforms=Ds(f,n,.032,.05,.078,.098),this.grassFarInstanced=new H.InstancedMesh(T,f,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=co(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let m=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=m;let y=new H.SphereGeometry(m,112,72);this.cloudMat=Ei(e,t),this.cloudMesh=new H.Mesh(y,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let m=e.radius+e.atmosphere.height,y=new H.SphereGeometry(m,112,72);this.atmosphereMat=Li(e),this.atmosphereMesh=new H.Mesh(y,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let m=e.radius*e.rings.innerRadius,y=e.radius*e.rings.outerRadius,w=new H.RingGeometry(m,y,144,4);this.ringMat=Ts(e),this.ringMesh=new H.Mesh(w,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh),this.ringMat.uniforms.uPass.value=1,this.ringBackMat=Ts(e),this.ringBackMat.uniforms.uPass.value=0,this.ringBackMesh=new H.Mesh(w,this.ringBackMat),this.ringBackMesh.rotation.copy(this.ringMesh.rotation),this.ringBackMesh.renderOrder=1,this.ringBackMesh.frustumCulled=!1,this.group.add(this.ringBackMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Do(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=er(this.planet,!1);let e=tr(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new H.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new H.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,o=new Float32Array(a*3),s=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?n.push(h,u,d,u,p,d):n.push(h,u,p,h,p,d)}let r=new H.BufferGeometry;return r.setAttribute("position",new H.BufferAttribute(o,3)),r.setAttribute("normal",new H.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("aRawElev",new H.BufferAttribute(s,1)),r.setAttribute("aFeatures",new H.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new H.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new H.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,o,s,n,r,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,g=this.planet.radius,m=new H.Vector3,w=new H.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,S=c.normal.equals(a.normal)?c.samples:null,M=Math.round((o-c.centerU)*t/n),v=Math.round((s-c.centerV)*t*w/n),C=new Array(d.count);c.samples=C,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=o,c.centerV=s,c.spanUv=n,c.gridSize=t,c.flipV=w;let T=d.count;this._morphConformT.length<T&&(this._morphConformT=new Float32Array(T));let f=this._morphConformT,A=this._parentSampleTmp,{aParent:x,aParentElev:R,aFeatures:k,aRegional:G}=u.attributes,z=0;for(let D=0;D<=t;D++){let F=D/t-.5,I=F*w,O=s+I*n;for(let K=0;K<=t;K++){let ee=K/t-.5,ie=o+ee*n;m.copy(a.normal).addScaledVector(a.uAxis,ie).addScaledVector(a.vAxis,O).normalize();let U=K+M,me=D+v,B=S&&U>=0&&U<=t&&me>=0&&me<=t?S[me*(t+1)+U]:Da([m.x,m.y,m.z],this.planet.terrain,l?7:5);C[z]=B,G&&G.setXY(z,B.regionalHeight,B.relief);let Z=g+B.elevationKm,te=B.rawNormalized;if(!(l?ir(r.geometry,l,m.x,m.y,m.z,A):_n(r.geometry,m.x,m.y,m.z,A)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let he=1-Ti(ee,F);f[z]=he,Z+=(A.r-Z)*he,te+=(A.rawElev-te)*he,x.setXYZW(z,A.nx,A.ny,A.nz,A.r-Z),R.setXY(z,A.rawElev,A.features),k.setX(z,B.features+(A.features-B.features)*he),d.setXYZ(z,m.x*Z,m.y*Z,m.z*Z),p.setX(z,te),z++}}d.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=R.needsUpdate=k.needsUpdate=!0,G&&(G.needsUpdate=!0),u.computeVertexNormals();let L=u.attributes.normal;for(let D=0;D<z;D++){let F=f[D];if(F>0){let I=L.getX(D)*(1-F)+x.getX(D)*F,O=L.getY(D)*(1-F)+x.getY(D)*F,K=L.getZ(D)*(1-F)+x.getZ(D)*F,ee=Math.sqrt(I*I+O*O+K*K)||1;L.setXYZ(D,I/ee,O/ee,K/ee)}}if(L.needsUpdate=!0,h>0){let D=0;for(let F=0;F<=t;F++){let I=F===0||F===t;for(let O=0;O<=t;O++){if(I||O===0||O===t){let K=d.getX(D),ee=d.getY(D),ie=d.getZ(D),U=Math.sqrt(K*K+ee*ee+ie*ie)||1,me=(U-h)/U;d.setXYZ(D,K*me,ee*me,ie*me)}D++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let o=e.dot(a.normal);if(o<=.05)return null;let s=e.dot(a.uAxis)/o,n=e.dot(a.vAxis)/o;if(Math.max(Math.abs(s-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,s,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let o=this.lastNearSpec,s=this.nearPatch?.visible&&Math.max(Math.abs(t-o.centerU),Math.abs(a-o.centerV))<.48*o.spanUv,n=this._parentSampleTmp;if(!ir(s?this.nearPatch.geometry:this.microPatch.geometry,s?o:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=s?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-l.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let C of this.rockMeshes)C.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let C of this.canopyMeshes)C.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,n=this.planet.biome,r=new H.Object3D,l=new H.Object3D,c=new H.Vector3,h=new H.Vector3(0,1,0),u=new H.Color,d=ar,p=d/o,g=Math.round(t*o/d),m=Math.round(a*o/d),y=this.rockMeshes.length,w=y>1,S=w?.42:.7,M=this.rockMeshes.map(()=>0),v=0;for(let C=-10;C<=10&&v<this.rockCount;C++)for(let T=-10;T<=10&&v<this.rockCount;T++){if(T*T+C*C>100)continue;let f=g+T,A=m+C;if(pe(f,A,e.face,s+101)>S)continue;let R=(pe(f,A,e.face,s+103)-.5)*.85,k=(pe(f,A,e.face,s+107)-.5)*.85,G=(f+R)*p,z=(A+k)*p;c.copy(e.normal).addScaledVector(e.uAxis,G).addScaledVector(e.vAxis,z).normalize();let L=this.propSurface(c,G,z);if(this.planet.terrain.hasOcean&&L.rawElev<this.planet.terrain.oceanLevel)continue;let D=pe(f,A,e.face,s+109),F=32e-5+Math.pow(D,3)*.0035,I=L.r-F*.14;r.position.copy(c).multiplyScalar(I).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(pe(f,A,e.face,s+113)*Math.PI*2);let O=F*(.9+pe(f,A,e.face,s+127)*.7),K=F*(.48+pe(f,A,e.face,s+131)*.52),ee=F*(.9+pe(f,A,e.face,s+137)*.7);r.scale.set(O,K,ee),r.updateMatrix();let ie=w?Math.min(y-1,Math.floor(pe(f,A,e.face,s+149)*y)):0,U=this.rockMeshes[ie],me=M[ie]++;U.setMatrixAt(me,r.matrix);let B=.58+pe(f,A,e.face,s+139)*.34;w?No(u,this.planet.terrain.midColor,pe(f,A,e.face,s+139),pe(f,A,e.face,s+143),pe(f,A,e.face,s+145)):u.setRGB(.72*B,.69*B,.63*B),U.setColorAt(me,u),v++}if(this.rockMeshes.forEach((C,T)=>{C.count=M[T],C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0),C.visible=M[T]>0}),this.canopyMeshes.length){let C=or,T=C/o,f=Math.round(t*o/C),A=Math.round(a*o/C),x=this.canopyMeshes.map(()=>0),R=this.canopyMeshes.length,k=0;for(let G=-12;G<=12&&k<this.treeCount;G++)for(let z=-12;z<=12&&k<this.treeCount;z++){if(z*z+G*G>144)continue;let L=f+z,D=A+G,F=pe(L,D,e.face,s+211),I=Math.sin(L*.34+s)*Math.cos(D*.32-s*.5)+.45*Math.sin((L+D)*.22),O=lr(n);if(F>O+I*.68)continue;let K=(pe(L,D,e.face,s+223)-.5)*.9,ee=(pe(L,D,e.face,s+227)-.5)*.9,ie=(L+K)*T,U=(D+ee)*T;c.copy(e.normal).addScaledVector(e.uAxis,ie).addScaledVector(e.vAxis,U).normalize();let me=this.propSurface(c,ie,U);if(this.planet.terrain.hasOcean&&me.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(me.rawElev>.62||Math.abs(c.y)>.8))continue;let Z=(.007+pe(L,D,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),te=Z*(this.canopyMeshes.length>1?.9+pe(L,D,e.face,s+233)*.5:.32+pe(L,D,e.face,s+233)*.21),ae=me.r-45e-5;r.position.copy(c).multiplyScalar(ae).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(pe(L,D,e.face,s+239)*Math.PI*2),r.rotateX((pe(L,D,e.face,s+251)-.5)*.07),r.rotateZ((pe(L,D,e.face,s+257)-.5)*.07),r.scale.set(te,Z,te),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(k,r.matrix);let he=R>1?Math.min(R-1,Math.floor(pe(L,D,e.face,s+263)*R)):0,Pe=this.canopyMeshes[he],Le=x[he]++;Pe.setMatrixAt(Le,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(me.r+25e-5).sub(this.propGroup.position),c.set(me.nx,me.ny,me.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(te*1.1,te*1.1,te*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(k,l.matrix));let fe=pe(L,D,e.face,s+241);n==="terrestrial"?u.setRGB(.52+fe*.22,.6+fe*.18,.44+fe*.16):n==="ocean_archipelago"?u.setRGB(.62+fe*.2,.72+fe*.16,.5+fe*.16):n==="emerald_jungle"?u.setRGB(.46+fe*.22,.74+fe*.16,.62+fe*.18):No(u,this.planet.terrain.midColor,fe,pe(L,D,e.face,s+243),pe(L,D,e.face,s+245)),Pe.setColorAt(Le,u),k++}this.canopyMeshes.forEach((G,z)=>{G.count=x[z],G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),G.visible=x[z]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=k),this.treeShadowInstanced&&(this.treeShadowInstanced.count=k),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=k>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=k>0)}if(this.grassInstanced){let C=sr,T=C/o,f=Math.round(t*o/C),A=Math.round(a*o/C),x=0;for(let R=-19;R<=19&&x<this.grassCount;R++)for(let k=-19;k<=19&&x<this.grassCount;k++){if(k*k+R*R>361)continue;let G=f+k,z=A+R;if(pe(G,z,e.face,s+307)>.84)continue;let D=(pe(G,z,e.face,s+311)-.5)*.92,F=(pe(G,z,e.face,s+313)-.5)*.92,I=(G+D)*T,O=(z+F)*T;c.copy(e.normal).addScaledVector(e.uAxis,I).addScaledVector(e.vAxis,O).normalize();let K=this.propSurface(c,I,O);if(K.rawElev<this.planet.terrain.oceanLevel+.01||K.rawElev>.58)continue;let ee=pe(G,z,e.face,s+317),ie=65e-5+ee*.00145,U=3e-4+ee*55e-5,me=K.r-8e-5;r.position.copy(c).multiplyScalar(me).sub(this.propGroup.position),c.set(K.nx,K.ny,K.nz),r.quaternion.setFromUnitVectors(h,c),r.rotateY(pe(G,z,e.face,s+331)*Math.PI*2),r.scale.set(ie,U,ie),r.updateMatrix(),this.grassInstanced.setMatrixAt(x,r.matrix);let B=pe(G,z,e.face,s+337);n==="emerald_jungle"?u.setRGB(.54+B*.24,.84+B*.18,.62+B*.2):u.setRGB(.64+B*.26,.74+B*.2,.46+B*.16),this.grassInstanced.setColorAt(x,u),x++}this.grassInstanced.count=x,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=x>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,n=this.planet.biome,r=new H.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new H.Vector3,c=new H.Color,h=ar,u=h/o,d=Math.round(t*o/h),p=Math.round(a*o/h),g=this.rockFarInstanced.geometry.attributes.aBillboardScale,m=this.rockMeshes.length>1,y=m?.42:.7,w=0;for(let S=-24;S<=24&&w<this.rockFarCount;S++)for(let M=-24;M<=24&&w<this.rockFarCount;M++){if(M*M+S*S>576)continue;let v=d+M,C=p+S;if(pe(v,C,e.face,s+101)>y)continue;let f=(pe(v,C,e.face,s+103)-.5)*.85,A=(pe(v,C,e.face,s+107)-.5)*.85,x=(v+f)*u,R=(C+A)*u;l.copy(e.normal).addScaledVector(e.uAxis,x).addScaledVector(e.vAxis,R).normalize();let k=this.propSurface(l,x,R);if(this.planet.terrain.hasOcean&&k.rawElev<this.planet.terrain.oceanLevel)continue;let G=pe(v,C,e.face,s+109),z=32e-5+Math.pow(G,3)*.0035,L=k.r-z*.14;r.position.copy(l).multiplyScalar(L).sub(this.propGroup.position),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(w,r.matrix);let D=z*(1.25+pe(v,C,e.face,s+127)*.75),F=z*(.5+pe(v,C,e.face,s+131)*.48);if(g.setXY(w,D,F),m)No(c,this.planet.terrain.midColor,pe(v,C,e.face,s+139),pe(v,C,e.face,s+143),pe(v,C,e.face,s+145));else{let I=.52+pe(v,C,e.face,s+139)*.3;c.setRGB(.72*I,.69*I,.63*I)}this.rockFarInstanced.setColorAt(w,c),w++}if(this.rockFarInstanced.count=w,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=w>0,this.treeFarInstanced){let S=or,M=S/o,v=Math.round(t*o/S),C=Math.round(a*o/S),T=this.treeFarInstanced.geometry.attributes.aBillboardScale,f=0;for(let A=-32;A<=32&&f<this.treeFarCount;A++)for(let x=-32;x<=32&&f<this.treeFarCount;x++){if(x*x+A*A>1024)continue;let R=v+x,k=C+A,G=pe(R,k,e.face,s+211),z=Math.sin(R*.34+s)*Math.cos(k*.32-s*.5)+.45*Math.sin((R+k)*.22),L=lr(n);if(G>L+z*.68)continue;let D=(pe(R,k,e.face,s+223)-.5)*.9,F=(pe(R,k,e.face,s+227)-.5)*.9,I=(R+D)*M,O=(k+F)*M;l.copy(e.normal).addScaledVector(e.uAxis,I).addScaledVector(e.vAxis,O).normalize();let K=this.propSurface(l,I,O);if(this.planet.terrain.hasOcean&&K.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(K.rawElev>.62||Math.abs(l.y)>.8))continue;let ie=(.007+pe(R,k,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),U=ie*(this.canopyMeshes.length>1?.9+pe(R,k,e.face,s+233)*.5:.32+pe(R,k,e.face,s+233)*.21),me=K.r-45e-5;r.position.copy(l).multiplyScalar(me).sub(this.propGroup.position),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(f,r.matrix),T.setXY(f,U*(this.treeTrunkInstanced?1.35:1),ie);let B=pe(R,k,e.face,s+241);n==="terrestrial"?c.setRGB(.44+B*.18,.52+B*.15,.38+B*.12):n==="ocean_archipelago"?c.setRGB(.54+B*.18,.64+B*.16,.44+B*.14):n==="emerald_jungle"?c.setRGB(.46+B*.2,.7+B*.16,.56+B*.16):No(c,this.planet.terrain.midColor,B,pe(R,k,e.face,s+243),pe(R,k,e.face,s+245)),this.treeFarInstanced.setColorAt(f,c),f++}this.treeFarInstanced.count=f,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,T.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=f>0}if(this.grassFarInstanced){let S=sr,M=S/o,v=Math.round(t*o/S),C=Math.round(a*o/S),T=this.grassFarInstanced.geometry.attributes.aBillboardScale,f=0;for(let A=-24;A<=24&&f<this.grassFarCount;A++)for(let x=-24;x<=24&&f<this.grassFarCount;x++){if(x*x+A*A>576)continue;let R=v+x,k=C+A;if(pe(R,k,e.face,s+307)>.84)continue;let z=(pe(R,k,e.face,s+311)-.5)*.92,L=(pe(R,k,e.face,s+313)-.5)*.92,D=(R+z)*M,F=(k+L)*M;l.copy(e.normal).addScaledVector(e.uAxis,D).addScaledVector(e.vAxis,F).normalize();let I=this.propSurface(l,D,F);if(I.rawElev<this.planet.terrain.oceanLevel+.01||I.rawElev>.58)continue;let O=pe(R,k,e.face,s+317),K=65e-5+O*.00145,ee=3e-4+O*55e-5,ie=I.r-8e-5;r.position.copy(l).multiplyScalar(ie).sub(this.propGroup.position),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(f,r.matrix),T.setXY(f,K,ee);let U=pe(R,k,e.face,s+337);n==="emerald_jungle"?c.setRGB(.54+U*.24,.84+U*.18,.62+U*.2):c.setRGB(.64+U*.26,.74+U*.2,.46+U*.16),this.grassFarInstanced.setColorAt(f,c),f++}this.grassFarInstanced.count=f,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,T.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=f>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+5,this.ringBackMesh.renderOrder=e+.5),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,o,s,n,r,l=null){this.group.position.copy(e);let c=Va(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(o).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,s);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),g=Ri(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);g.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(g.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=g.frontSide?H.FrontSide:H.BackSide}for(let p of[this.ringMat,this.ringBackMat])p&&(p.uniforms.uSunDir.value.copy(t),p.uniforms.uPlanetCenter.value.copy(e));this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,d=Ci(s,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:g}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),g.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let m=Fn(h),y=Math.min(115,u*.62),S=y*4/this.mesoGridSize/u,M=Math.round(m.u/S)*S,v=Math.round(m.v/S)*S,C=`${m.face}:${Math.round(m.u/S)}:${Math.round(m.v/S)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let T=!1;if(C!==this.lastMesoKey&&(this.lastMesoKey=C,this.lastMicroKey="",T=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,m,M,v,y/u,this.globalMesh,null,this.lastMesoSpec,.08)),Fs(this.globalMesh,this.lastMesoSpec),d.microActive){let R=Math.min(8.4,u*.12),G=R*4/this.microGridSize/u,z=Math.round(m.u/G)*G,L=Math.round(m.v/G)*G,D=`${m.face}:${Math.round(m.u/G)}:${Math.round(m.v/G)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,T||D!==this.lastMicroKey){this.lastMicroKey=D,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,m,z,L,R/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let F=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(F,(F.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(Fs(this.mesoPatch,this.lastMicroSpec),s<1.4){let F=this.nearGridSize,I=Math.min(.48,R*.4)/u,O=I*8/F,K=Math.round(m.u/O),ee=Math.round(m.v/O),ie=`${m.face}:${K}:${ee}`;this.ensureNearPatch(),ie!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,F,m,K*O,ee*O,I,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=ie),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-qt(.18,1.4,s),Fs(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let f=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,A=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,x=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(f){let R=(d.grassFade>0?.028:.12)/u,k=Math.round(m.u/R)*R,G=Math.round(m.v/R)*R,z=`${x}:${k}:${G}`;z!==this.lastPropKey&&(this.lastPropKey=z,this.rebuildSurfaceProps(m,k,G)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let L of this.treeFadeUniforms)L.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade);for(let L of this.rockMeshes)L.visible=d.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005);for(let L of this.canopyMeshes)L.visible=d.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else{for(let R of this.rockMeshes)R.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let R of this.canopyMeshes)R.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(A){let R=(d.farGrassFade>0?.028:.24)/u,k=Math.round(m.u/R)*R,G=Math.round(m.v/R)*R,z=`${x}:${k}:${G}`;z!==this.lastFarPropKey&&(this.lastFarPropKey=z,this.rebuildFarSurfaceProps(m,k,G)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var jt=globalThis.THREE;function Te(i){let e=document.createElement("canvas");e.width=i,e.height=i;let t=e.getContext("2d");return[e,t]}function at(i,e,t,a=1,o=!1){let s=new jt.CanvasTexture(i);return s.wrapS=o?jt.ClampToEdgeWrapping:jt.RepeatWrapping,s.wrapT=o?jt.ClampToEdgeWrapping:jt.RepeatWrapping,s.repeat.set(a,a),s.colorSpace=e?jt.SRGBColorSpace:jt.NoColorSpace,s.anisotropy=t,s.generateMipmaps=!0,s.minFilter=jt.LinearMipmapLinearFilter,s.magFilter=jt.LinearFilter,s.needsUpdate=!0,s}function fa(i,e){let t=i.width,a=i.height,s=i.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Te(t),l=r.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,g=(d%a+a)%a;return s[(g*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),g=h(d,u-1),m=h(d+1,u-1),y=h(d-1,u),w=h(d+1,u),S=h(d-1,u+1),M=h(d,u+1),v=h(d+1,u+1),C=(m+2*w+v-(p+2*y+S))*e,T=(S+2*M+v-(p+2*g+m))*e,f=1,A=1/Math.sqrt(C*C+T*T+f*f),x=(u*t+d)*4;c[x]=Math.round((-C*A*.5+.5)*255),c[x+1]=Math.round((T*A*.5+.5)*255),c[x+2]=Math.round((f*A*.5+.5)*255),c[x+3]=255}return r.putImageData(l,0,0),n}function dr(){let[e,t]=Te(256),[a,o]=Te(256),s=t.createImageData(256,256),n=o.createImageData(256,256),r=it(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,g=Math.cos(32*d)*Math.cos(32*p),m=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),y=h%64<3||c%128<3,w=h%64===5&&c%6<4,S=235+8*g+7*m+r()*10-(y?45:0);s.data.set([S,S,S+2,255],u),n.data[u]=125+10*g+36*m+(w?40:y?-46:0),n.data[u+3]=255}return t.putImageData(s,0,0),o.putImageData(n,0,0),{map:at(e,!0,4),normalMap:at(fa(a,1.8),!1,4)}}function Uo(i){let t=i.getContext("2d").getImageData(0,0,i.width,i.height).data,a=0,o=0,s=0,n=i.width*i.height,r=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=r[t[l]],o+=r[t[l+1]],s+=r[t[l+2]];return[Math.max(.01,a/n),Math.max(.01,o/n),Math.max(.01,s/n)]}function Et(i,e){let t=it(e),a=new Float32Array(i*i);for(let s=0;s<a.length;s++)a[s]=t();let o=(s,n)=>{let r=(s%i+i)%i,l=(n%i+i)%i;return a[l*i+r]};return(s,n)=>{let r=s*i,l=n*i,c=Math.floor(r),h=Math.floor(l),u=r-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),g=d*d*d*(d*(d*6-15)+10),m=o(c,h),y=o(c+1,h),w=o(c,h+1),S=o(c+1,h+1);return m+(y-m)*p+(w-m)*g+(m-y-w+S)*p*g}}function Vs(i,e){let t=it(e),a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i);for(let r=0;r<i*i;r++)a[r]=t(),o[r]=t(),s[r]=t();let n={f1:0,f2:0,id:0};return(r,l)=>{let c=r*i,h=l*i,u=Math.floor(c),d=Math.floor(h),p=1e9,g=1e9,m=0;for(let y=-1;y<=1;y++)for(let w=-1;w<=1;w++){let S=u+w,M=d+y,v=(S%i+i)%i,T=(M%i+i)%i*i+v,f=S+a[T]-c,A=M+o[T]-h,x=Math.sqrt(f*f+A*A);x<p?(g=p,p=x,m=s[T]):x<g&&(g=x)}return n.f1=p,n.f2=g,n.id=m,n}}function Ya(i,e,t){let a=0,o=.5,s=0;for(let n of t)a+=n(i,e)*o,s+=o,o*=.5;return a/s}function ur(i){let e=new jt.PMREMGenerator(i);e.compileEquirectangularShader();let t=256,a=128,[o,s]=Te(t);o.width=t,o.height=a;let n=s.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),s.fillStyle=n,s.fillRect(0,0,t,a);let r=s.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),s.fillStyle=r,s.fillRect(0,0,t,a);let l=s.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),s.fillStyle=l,s.fillRect(0,0,t,a);let c=new jt.CanvasTexture(o);c.mapping=jt.EquirectangularReflectionMapping,c.colorSpace=jt.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function qn(){let e=it(6173),t=new Uint8Array(64**3*4),a=8,o=new Float32Array(a**3*3);for(let u=0;u<o.length;++u)o[u]=e();let s=a-1,n=(u,d,p)=>(((p&s)*a+(d&s))*a+(u&s))*3,r=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let g=1;for(let m=0;m<3;m++){let y=(a<<m)/64,w=p*y,S=d*y,M=u*y,v=Math.floor(w),C=Math.floor(S),T=Math.floor(M),f=r(w-v),A=r(S-C),x=r(M-T),R=m===0?-1:0;for(let k=R;k<=1;k++)for(let G=R;G<=1;G++)for(let z=R;z<=1;z++){let L=n(v+z,C+G,T+k);if(m===0){let F=v+z+o[L]-w,I=C+G+o[L+1]-S,O=T+k+o[L+2]-M;if(g=Math.min(g,F*F+I*I+O*O),z<0||G<0||k<0)continue}let D=(z?f:1-f)*(G?A:1-A)*(k?x:1-x)/(1<<m);for(let F=0;F<3;F++)l[F]+=(o[L+F]-.5)*D}}for(let m=0;m<3;m++)t[c++]=Math.max(0,Math.min(255,128+l[m]*252));t[c++]=255*(1-Math.sqrt(g))}let h=new jt.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=jt.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=jt.LinearMipmapLinearFilter,h.magFilter=jt.LinearFilter,h.needsUpdate=!0,h}function pr(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),t=it(1337),[a,o]=Te(512),[s,n]=Te(512),[r,l]=Te(512);o.fillStyle="#dcdcdc",o.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let $=0;$<4;$++)for(let Y=0;Y<4;Y++){let ne=204+Math.floor(t()*34),se=Math.floor(t()*8);o.fillStyle=`rgb(${ne-se*.4},${ne},${ne+se*.5})`,o.fillRect($*128+2,Y*128+2,124,124);let ve=128+Math.floor(t()*20);n.fillStyle=`rgb(${ve},${ve},${ve})`,n.fillRect($*128+3,Y*128+3,122,122);let ke=72+Math.floor(t()*68);l.fillStyle=`rgb(${ke},${ke},${ke})`,l.fillRect($*128+2,Y*128+2,124,124);let Be=o.createLinearGradient($*128,Y*128,$*128,Y*128+42);Be.addColorStop(0,"rgba(42, 48, 56, 0.22)"),Be.addColorStop(1,"rgba(42, 48, 56, 0)"),o.fillStyle=Be,o.fillRect($*128+2,Y*128+2,124,42),($+Y)%3===0&&(o.strokeStyle="rgba(55, 62, 72, 0.65)",o.lineWidth=2,o.strokeRect($*128+22,Y*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect($*128+22,Y*128+26,44,34));for(let Ie of[10,64,118])for(let we of[10,118])o.fillStyle="rgba(65, 72, 82, 0.55)",o.beginPath(),o.arc($*128+Ie,Y*128+we,2,0,Math.PI*2),o.fill(),n.fillStyle="#363636",n.beginPath(),n.arc($*128+Ie,Y*128+we,2.4,0,Math.PI*2),n.fill()}for(let $=0;$<2200;$++){let Y=Math.floor(t()*512),ne=Math.floor(t()*512),se=18+t()*90,ve=114+Math.floor(t()*28);n.fillStyle=`rgba(${ve},${ve},${ve},0.35)`,n.fillRect(ne,Y,se,1),o.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",o.fillRect(ne,Y,se,1);let ke=70+Math.floor(t()*55);l.fillStyle=`rgba(${ke},${ke},${ke},0.32)`,l.fillRect(ne,Y,se,1)}o.strokeStyle="rgba(34, 40, 48, 0.78)",o.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let $ of c)for(let Y of[o,n,l])Y.beginPath(),Y.moveTo($,0),Y.lineTo($,512),Y.stroke(),Y.beginPath(),Y.moveTo(0,$),Y.lineTo(512,$),Y.stroke();let h=fa(s,2.4),[u,d]=Te(512),[p,g]=Te(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),g.fillStyle="#202020",g.fillRect(0,0,512,512);let m=22,y=m*1.5,w=m*Math.sqrt(3);for(let $=-1;$<512/w+2;$++)for(let Y=-1;Y<512/y+2;Y++){let ne=Y*y,se=$*w+(Y%2===0?0:w*.5),ve=24+Math.floor(t()*20),ke=Math.floor(t()*7);d.fillStyle=`rgb(${ve+ke},${ve+2},${ve+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let Be=155+Math.floor(t()*45);g.fillStyle=`rgb(${Be},${Be},${Be})`,g.strokeStyle="#141414",g.lineWidth=2.8;let Ie=we=>{we.beginPath();for(let Je=0;Je<6;Je++){let je=Je*Math.PI/3,Oe=ne+Math.cos(je)*(m-1.2),$e=se+Math.sin(je)*(m-1.2);Je===0?we.moveTo(Oe,$e):we.lineTo(Oe,$e)}we.closePath(),we.fill(),we.stroke()};Ie(d),Ie(g)}let[S,M]=Te(256);M.fillStyle="#808080",M.fillRect(0,0,256,256);for(let $=0;$<480;$++){let Y=t()*256,ne=t()*256,se=8+t()*24,ve=45+Math.floor(t()*175);M.fillStyle=`rgba(${ve},${ve},${ve},0.48)`,M.beginPath(),M.moveTo(Y,ne),M.lineTo(Y+(t()-.5)*se,ne+(t()-.5)*se),M.lineTo(Y+(t()-.5)*se,ne+(t()-.5)*se),M.closePath(),M.fill()}let[v,C]=Te(512);C.fillStyle="#071226",C.fillRect(0,0,512,512);let T=24,f=8,A=512/T,x=512/f;for(let $=0;$<f;$++)for(let Y=0;Y<T;Y++){let ne=16+Math.floor(t()*16);C.fillStyle=`rgb(${17+ne},${31+ne},${60+ne*1.25})`,C.fillRect(Y*A+1,$*x+2,A-2,x-4),C.fillStyle="rgba(195, 211, 230, 0.65)",C.fillRect(Y*A,$*x,1.35,x),C.fillRect(Y*A,$*x,A,3)}C.fillStyle="#c8c5b8";for(let $=128;$<512;$+=128)C.fillRect($-2,0,4,512);C.fillRect(0,252,512,8),C.strokeStyle="#bebfbd",C.lineWidth=5,C.strokeRect(2.5,2.5,507,507),C.fillRect(0,0,512,12),C.fillRect(0,500,512,12);let[R,k]=Te(512),[G,z]=Te(512);k.fillStyle="#181e28",k.fillRect(0,0,512,512),z.fillStyle="#484848",z.fillRect(0,0,512,512);let L=28,D=512/L;for(let $=0;$<L;$++){let Y=$*D,ne=34+Math.floor(t()*14);k.fillStyle=`rgb(${ne},${ne+6},${ne+14})`,k.fillRect(Y+2,0,D-4,512),k.fillStyle="rgba(175, 192, 214, 0.38)",k.fillRect(Y+2,0,2,512),k.fillStyle="rgba(6, 9, 14, 0.92)",k.fillRect(Y,0,2,512),z.fillStyle="#c8c8c8",z.fillRect(Y+2.5,0,D-5,512),z.fillStyle="#121212",z.fillRect(Y,0,2.5,512)}for(let $=0;$<512;$+=32)k.fillStyle="rgba(180, 196, 216, 0.26)",k.fillRect(0,$,512,2),z.fillStyle="#282828",z.fillRect(0,$,512,2.5);for(let $ of[128,256,384])k.fillStyle="#566070",k.fillRect(0,$-5,512,10),k.fillStyle="#a8b4c4",k.fillRect(0,$-5,512,2),z.fillStyle="#f0f0f0",z.fillRect(0,$-5,512,10);let F=fa(G,3.8),I=512,[O,K]=Te(I),[ee,ie]=Te(I);{let $=Et(8,2101),Y=Et(16,2102),ne=Et(32,2103),se=Et(64,2104),ve=Et(160,2105),ke=K.createImageData(I,I),Be=ie.createImageData(I,I),Ie=ke.data,we=Be.data;for(let je=0;je<I;je++){let Oe=je/I;for(let $e=0;$e<I;$e++){let st=$e/I,lt=Ya(st,Oe,[$,Y,ne]),pt=se(st,Oe)*.6+ve(st,Oe)*.4,kt=Math.max(0,Math.min(1,(lt-.3)*2.4)),Ue=Math.max(0,Math.min(1,(.48-lt)*2.8)),Ct=34+kt*96-Ue*24+(pt-.5)*44,Xt=62+lt*84-Ue*32+(pt-.5)*48,Tt=22+kt*32-Ue*12+(pt-.5)*24,nt=(je*I+$e)*4;Ie[nt]=Math.max(0,Math.min(255,Math.round(Ct))),Ie[nt+1]=Math.max(0,Math.min(255,Math.round(Xt))),Ie[nt+2]=Math.max(0,Math.min(255,Math.round(Tt))),Ie[nt+3]=255;let Pt=Math.max(0,Math.min(1,kt*.58+pt*.42)),Qt=Math.round(Pt*255);we[nt]=Qt,we[nt+1]=Qt,we[nt+2]=Qt,we[nt+3]=255}}K.putImageData(ke,0,0),ie.putImageData(Be,0,0);let Je=it(3031);for(let je=0;je<16e3;je++){let Oe=Je()*I,$e=Je()*I,st=5+Je()*14,lt=(Je()-.5)*1.65-Math.PI*.5,pt=Oe+Math.cos(lt)*st,kt=$e+Math.sin(lt)*st,Ue=Je(),Ct=Ue<.34?`rgba(${28+Math.floor(Ue*36)}, ${52+Math.floor(Ue*48)}, ${20+Math.floor(Ue*20)}, 0.78)`:Ue<.76?`rgba(${72+Math.floor(Ue*52)}, ${122+Math.floor(Ue*48)}, ${38+Math.floor(Ue*24)}, 0.72)`:`rgba(${148+Math.floor(Ue*42)}, ${156+Math.floor(Ue*36)}, ${64+Math.floor(Ue*24)}, 0.65)`,Xt=Ue>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",Tt=Oe<20?[0,I]:Oe>I-20?[0,-I]:[0],nt=$e<20?[0,I]:$e>I-20?[0,-I]:[0];K.lineWidth=1.2+Je()*1.1,ie.lineWidth=1.4,K.strokeStyle=Ct,ie.strokeStyle=Xt;for(let Pt of Tt)for(let Qt of nt)K.beginPath(),K.moveTo(Oe+Pt,$e+Qt),K.lineTo(pt+Pt,kt+Qt),K.stroke(),ie.beginPath(),ie.moveTo(Oe+Pt,$e+Qt),ie.lineTo(pt+Pt,kt+Qt),ie.stroke()}}let U=fa(ee,4.8),[me,B]=Te(I),[Z,te]=Te(I),[ae,he]=Te(I);{let $=Et(6,4101),Y=Et(12,4102),ne=Et(24,4103),se=Et(48,4104),ve=Et(96,4105),ke=Et(192,4106),Be=Vs(9,4107),Ie=Vs(31,4108),we=B.createImageData(I,I),Je=te.createImageData(I,I),je=he.createImageData(I,I),Oe=we.data,$e=Je.data,st=je.data;for(let lt=0;lt<I;lt++){let pt=lt/I;for(let kt=0;kt<I;kt++){let Ue=kt/I,Ct=Ya(Ue,pt,[$,Y])*.14,Xt=Ya(Ue+Ct,pt*1+Ct*.5,[$,Y,ne,se]),Tt=ne(Ue+Ct,pt+Ct)*2-1,nt=se(Ue,pt)*2-1,Pt=Math.max(0,1-Math.sqrt(Tt*Tt+.025)),Qt=Math.max(0,1-Math.sqrt(nt*nt+.025)),so=Math.pow(Pt*.65+Qt*.35,2.2),oi=ve(Ue,pt)*.6+ke(Ue,pt)*.4,is=Be(Ue,pt),rs=Math.max(0,Math.min(1,(is.f2-is.f1)/.09)),ns=rs*rs*(3-2*rs),Qr=Ie(Ue,pt),ls=Math.max(0,Math.min(1,Qr.f1/.16)),cs=Math.max(0,Math.min(1,Xt*.42+so*.26+oi*.15+ns*.12-(1-ns)*.1-(1-ls)*.05+.02)),Zr=so<.22?.55+so*2:1,Jr=(is.id-.5)*30,hs=(88+cs*100+(oi-.5)*38+Jr)*Zr*(.6+.4*ns)*(.74+.26*ls),ua=(lt*I+kt)*4;Oe[ua]=Math.max(0,Math.min(255,Math.round(hs*1.02))),Oe[ua+1]=Math.max(0,Math.min(255,Math.round(hs*.99))),Oe[ua+2]=Math.max(0,Math.min(255,Math.round(hs*.94))),Oe[ua+3]=255;let ds=Math.round(cs*255);$e[ua]=ds,$e[ua+1]=ds,$e[ua+2]=ds,$e[ua+3]=255;let us=Math.max(120,Math.min(250,Math.round((.66+(1-cs)*.28+(1-ls)*.06)*255)));st[ua]=us,st[ua+1]=us,st[ua+2]=us,st[ua+3]=255}}B.putImageData(we,0,0),te.putImageData(Je,0,0),he.putImageData(je,0,0)}let Pe=fa(Z,5.2),[Le,fe]=Te(I),[Se,rt]=Te(I);{let $=Et(8,5101),Y=Et(20,5102),ne=Et(48,5103),se=Et(96,5104),ve=Et(192,5105),ke=Vs(22,5106),Be=fe.createImageData(I,I),Ie=rt.createImageData(I,I),we=Be.data,Je=Ie.data;for(let Oe=0;Oe<I;Oe++){let $e=Oe/I;for(let st=0;st<I;st++){let lt=st/I,pt=Ya(lt,$e,[$,Y,ne]),kt=se(lt,$e)*.65+ve(lt,$e)*.35,Ue=ke(lt,$e),Ct=Math.max(0,Math.min(1,(Ue.f2-Ue.f1)/.12)),Xt=Ct*Ct*(3-2*Ct),Tt=Math.max(0,Math.min(1,pt*.56+kt*.24+Xt*.2)),nt=106+Tt*88+(kt-.5)*34+(Ue.id-.5)*22-(1-Xt)*16,Pt=(Oe*I+st)*4;we[Pt]=Math.max(0,Math.min(255,Math.round(nt*1.08))),we[Pt+1]=Math.max(0,Math.min(255,Math.round(nt*.96))),we[Pt+2]=Math.max(0,Math.min(255,Math.round(nt*.8))),we[Pt+3]=255;let Qt=Math.round(Math.max(0,Math.min(1,Tt))*255);Je[Pt]=Qt,Je[Pt+1]=Qt,Je[Pt+2]=Qt,Je[Pt+3]=255}}fe.putImageData(Be,0,0),rt.putImageData(Ie,0,0);let je=it(5501);for(let Oe=0;Oe<2400;Oe++){let $e=je()*I,st=je()*I,lt=1+je()*2.9,pt=86+Math.floor(je()*124),kt=lt*(.58+je()*.5),Ue=je()*Math.PI,Ct=168+Math.floor(je()*82);fe.fillStyle=`rgba(${pt},${Math.round(pt*.94)},${Math.round(pt*.86)},0.66)`,rt.fillStyle=`rgba(${Ct},${Ct},${Ct},0.75)`;let Xt=$e<10?[0,I]:$e>I-10?[0,-I]:[0],Tt=st<10?[0,I]:st>I-10?[0,-I]:[0];for(let nt of Xt)for(let Pt of Tt)fe.beginPath(),fe.ellipse($e+nt,st+Pt,lt,kt,Ue,0,Math.PI*2),fe.fill(),rt.beginPath(),rt.arc($e+nt,st+Pt,lt,0,Math.PI*2),rt.fill()}}let yt=fa(Se,4.4),[Qe,Fe]=Te(I),[dt,We]=Te(I);{let $=Et(6,6101),Y=Et(16,6102),ne=Et(40,6103),se=Et(112,6104),ve=Fe.createImageData(I,I),ke=We.createImageData(I,I),Be=ve.data,Ie=ke.data;for(let we=0;we<I;we++){let Je=we/I;for(let je=0;je<I;je++){let Oe=je/I,$e=Ya(Oe,Je,[$,Y])*.11,st=(Oe*18+Je*3+$e*9.5)*Math.PI*2,lt=Math.pow(.5+.5*Math.sin(st+.35*Math.sin(st)),1.25),pt=.5+.5*Math.sin((Oe*9-Je*6+$e*5)*Math.PI*2),kt=Ya(Oe,Je,[$,Y,ne]),Ue=se(Oe,Je),Ct=Math.max(0,Math.min(1,lt*.52+pt*.14+kt*.24+Ue*.1)),Xt=148+Ct*68+(Ue-.5)*26,Tt=(we*I+je)*4;Be[Tt]=Math.max(0,Math.min(255,Math.round(Xt*1.08))),Be[Tt+1]=Math.max(0,Math.min(255,Math.round(Xt*.98))),Be[Tt+2]=Math.max(0,Math.min(255,Math.round(Xt*.8))),Be[Tt+3]=255;let nt=Math.round(Ct*255);Ie[Tt]=nt,Ie[Tt+1]=nt,Ie[Tt+2]=nt,Ie[Tt+3]=255}}Fe.putImageData(ve,0,0),We.putImageData(ke,0,0)}let Jt=fa(dt,4.2),Ht={grass:Uo(O),rock:Uo(me),soil:Uo(Le),sand:Uo(Qe)},[Yt,E]=Te(512);E.clearRect(0,0,512,512);{let $=it(7001),Y=(ne,se,ve,ke,Be)=>{let Ie=ne+Math.cos(ve)*ke,we=se+Math.sin(ve)*ke;E.strokeStyle=Be===0?"#423524":"#3a3320",E.lineWidth=Be===0?7:3.5,E.lineCap="round",E.beginPath(),E.moveTo(ne,se),E.lineTo(Ie,we),E.stroke();let Je=Math.max(14,Math.floor(ke*.26));for(let je=1;je<=Je;je++){let Oe=je/Je,$e=ne+(Ie-ne)*Oe,st=se+(we-se)*Oe,lt=Math.sin(Math.min(1,Oe*.92+.08)*Math.PI*.78)*(Be===0?1.15:.92);for(let pt of[-1,1])for(let kt=0;kt<3;kt++){let Ue=ve+pt*(.42+$()*.78)+($()-.5)*.28,Ct=(8+$()*18)*(.55+lt*.65),Xt=$e+Math.cos(Ue)*Ct,Tt=st+Math.sin(Ue)*Ct,nt=.42+Oe*.34+$()*.24,Pt=Math.min(255,Math.round(40*nt+18)),Qt=Math.min(255,Math.round(74*nt+28)),so=Math.min(255,Math.round(38*nt+16));E.strokeStyle=`rgb(${Pt},${Qt},${so})`,E.lineWidth=1.4+$()*1.6,E.beginPath(),E.moveTo($e,st),E.lineTo(Xt,Tt),E.stroke()}}if(Be===0)for(let je=0;je<9;je++){let Oe=.08+je/8*.8,$e=ne+(Ie-ne)*Oe,st=se+(we-se)*Oe,lt=ke*(.54-Oe*.46);Y($e,st,ve-1.1-$()*.42,lt,1),Y($e,st,ve+1.1+$()*.42,lt,1)}};Y(256,492,-Math.PI*.5,448,0),Y(256,476,-Math.PI*.5-.42,290,1),Y(256,476,-Math.PI*.5+.42,290,1)}let[Ze,Me]=Te(512);Me.clearRect(0,0,512,512);{let $=it(7209);Me.strokeStyle="#3d2d1d",Me.lineWidth=6,Me.lineCap="round";for(let Y=0;Y<5;Y++){let ne=-Math.PI*.5+(Y-2)*.36;Me.beginPath(),Me.moveTo(256,485),Me.lineTo(256+Math.cos(ne)*320,485+Math.sin(ne)*320),Me.stroke()}for(let Y=0;Y<280;Y++){let ne=Math.pow($(),.65)*205,se=$()*Math.PI*2,ve=256+Math.cos(se)*ne,ke=250+Math.sin(se)*ne*.92,Be=14+$()*18,Ie=26+$()*34,we=se+($()-.5)*.8,Je=.45+(1-ne/240)*.25+$()*.42;Me.save(),Me.translate(ve,ke),Me.rotate(we),Me.fillStyle=`rgb(${Math.min(255,Math.round(46*Je+18))},${Math.min(255,Math.round(145*Je+34))},${Math.min(255,Math.round(78*Je+20))})`,Me.beginPath(),Me.moveTo(0,-Ie*.5),Me.quadraticCurveTo(Be*.65,0,0,Ie*.5),Me.quadraticCurveTo(-Be*.65,0,0,-Ie*.5),Me.fill(),Me.restore()}}let[et,Ce]=Te(512);Ce.clearRect(0,0,512,512);{let $=it(8123);for(let Y=0;Y<95;Y++){let ne=56+$()*400,se=508,ve=150+$()*310,ke=($()-.5)*220,Be=6+$()*11,Ie=Ce.createLinearGradient(ne,se,ne+ke,se-ve),we=$();Ie.addColorStop(0,"rgb(34, 48, 22)"),Ie.addColorStop(.45,`rgb(${68+Math.floor(we*28)}, ${108+Math.floor(we*28)}, ${34+Math.floor(we*16)})`),Ie.addColorStop(1,`rgb(${128+Math.floor(we*46)}, ${154+Math.floor(we*36)}, ${56+Math.floor(we*24)})`),Ce.fillStyle=Ie,Ce.beginPath(),Ce.moveTo(ne-Be*.5,se),Ce.quadraticCurveTo(ne+ke*.35-Be*.35,se-ve*.55,ne+ke,se-ve),Ce.quadraticCurveTo(ne+ke*.35+Be*.35,se-ve*.55,ne+Be*.5,se),Ce.closePath(),Ce.fill()}}let[j,oe]=Te(256),[_e,ot]=Te(256);{let $=it(9101);oe.fillStyle="#3d2d20",oe.fillRect(0,0,256,256),ot.fillStyle="#707070",ot.fillRect(0,0,256,256);for(let Y=0;Y<420;Y++){let ne=$()*256,se=$()*256,ve=2+$()*6,ke=24+$()*88,Be=$()<.48;oe.fillStyle=Be?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",oe.fillRect(ne,se,ve,ke),ot.fillStyle=Be?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",ot.fillRect(ne,se,ve,ke)}}let ft=fa(_e,3.8),[vt,Lt]=Te(128),wt=Lt.createRadialGradient(64,64,4,64,64,62);wt.addColorStop(0,"rgba(10, 18, 13, 0.46)"),wt.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),wt.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),wt.addColorStop(1,"rgba(10, 18, 13, 0.0)"),Lt.fillStyle=wt,Lt.fillRect(0,0,128,128);let[$t,xt]=Te(256);xt.clearRect(0,0,256,256);{let $=it(6411);xt.fillStyle="#261a10",xt.fillRect(123,28,10,228);for(let Y=0;Y<34;Y++){let ne=Y/34,se=(112-86*ne)*(.62+$()*.48);for(let ve of[-1,1])xt.save(),xt.translate(128,194-170*ne),xt.rotate(ve*(1.93-.92*ne+($()-.5)*.48)),xt.drawImage(Yt,-se*.29,-se,se*.58,se),xt.restore()}}let[ra,Rt]=Te(256);Rt.clearRect(0,0,256,256);{let $=it(7417);Rt.fillStyle="#412e1d",Rt.fillRect(119,138,18,114);for(let Y=0;Y<95;Y++){let ne=$()*Math.PI*2,se=Math.pow($(),.55)*86,ve=128+Math.cos(ne)*se,ke=96+Math.sin(ne)*se*.68,Be=18+$()*20,Ie=.48+(1-ke/180)*.4+$()*.22;Rt.fillStyle=`rgb(${Math.min(255,Math.round(44*Ie+16))},${Math.min(255,Math.round(138*Ie+30))},${Math.min(255,Math.round(74*Ie+18))})`,Rt.beginPath(),Rt.arc(ve,ke,Be,0,Math.PI*2),Rt.fill()}}let[V,N]=Te(256);N.clearRect(0,0,256,256);{let $=it(4421),Y=4+Math.floor($()*3),ne=[];for(let se=0;se<Y;se++){let ve=20+$()*216,ke=22+$()*36,Be=ve+($()-.5)*60,Ie=14+$()*110,we=.7+$()*.3;ne.push({bx:ve,w:ke,tipX:Be,tipY:Ie,mid:Be+($()-.5)*10,c1:`rgb(${Math.round(190*we)},${Math.round(184*we)},${Math.round(176*we)})`,c2:`rgb(${Math.round(130*we)},${Math.round(124*we)},${Math.round(118*we)})`})}ne.sort((se,ve)=>se.tipY-ve.tipY);for(let se of ne)N.fillStyle=se.c1,N.beginPath(),N.moveTo(se.tipX,se.tipY),N.lineTo(se.mid,se.tipY+(254-se.tipY)*.45),N.lineTo(se.bx-se.w,254),N.lineTo(se.bx,254),N.closePath(),N.fill(),N.fillStyle=se.c2,N.beginPath(),N.moveTo(se.tipX,se.tipY),N.lineTo(se.bx,254),N.lineTo(se.bx+se.w,254),N.closePath(),N.fill()}let[J,q]=Te(128);q.clearRect(0,0,128,128);{let $=it(5279),Y=2+Math.floor($()*3);for(let ne=0;ne<Y;ne++){let se=34+$()*60,ve=116-$()*6,ke=16+$()*20,Be=10+$()*12,Ie=.72+$()*.28;q.fillStyle=`rgb(${Math.round(176*Ie)},${Math.round(172*Ie)},${Math.round(166*Ie)})`,q.beginPath(),q.ellipse(se,ve,ke,Be,0,Math.PI,2*Math.PI),q.lineTo(se+ke,ve+4),q.lineTo(se-ke,ve+4),q.closePath(),q.fill()}q.fillStyle="rgba(40, 38, 35, 0.35)",q.fillRect(10,118,108,8)}let le=at(a,!0,e,2),X=at(h,!1,e,2),re=at(r,!1,e,2),ge=at(u,!0,e,2),ue=at(p,!1,e,2),De=at(S,!1,e,3),Ee=at(v,!0,e,1),Ve=at(R,!0,e,1),tt=at(F,!1,e,1),Mt=at(O,!0,e,1),Ke=at(U,!1,e,1),Ut=at(me,!0,e,1),He=at(Pe,!1,e,1),de=at(Le,!0,e,1),gt=at(yt,!1,e,1),ut=at(Qe,!0,e,1),Ma=at(Jt,!1,e,1),da=at(Yt,!0,e,1,!0),Ge=at(Ze,!0,e,1,!0),bt=at($t,!0,e,1,!0),St=at(ra,!0,e,1,!0),ea=at(V,!0,e,1,!0),Ba=at(J,!0,e,1,!0),eo=at(et,!0,e,1,!0),to=at(j,!0,e,1),Wa=at(ft,!1,e,1),ao=at(vt,!0,e,1,!0),oo=at(Z,!1,e,4),Ka=at(ae,!1,e,4),ai=qn();return{cloudNoise:ai,hullPanelMap:le,hullPanelNormal:X,hullPanelRoughness:re,heatshieldMap:ge,heatshieldBump:ue,goldFoilBump:De,solarCellMap:Ee,fighterSolarMap:Ve,fighterSolarNormal:tt,grassAlbedo:Mt,grassNormal:Ke,rockAlbedo:Ut,rockNormal:He,soilAlbedo:de,soilNormal:gt,sandAlbedo:ut,sandNormal:Ma,detailMeans:Ht,pineBoughMap:da,jungleLeafMap:Ge,pineBillboardMap:bt,jungleBillboardMap:St,spireBillboardMap:ea,rockBillboardMap:Ba,grassBladeMap:eo,barkMap:to,barkNormal:Wa,softShadowDisc:ao,terrainDetailBump:oo,terrainDetailRoughness:Ka,dispose:()=>{ai.dispose(),le.dispose(),X.dispose(),re.dispose(),ge.dispose(),ue.dispose(),De.dispose(),Ee.dispose(),Ve.dispose(),tt.dispose(),Mt.dispose(),Ke.dispose(),Ut.dispose(),He.dispose(),de.dispose(),gt.dispose(),ut.dispose(),Ma.dispose(),da.dispose(),Ge.dispose(),bt.dispose(),St.dispose(),ea.dispose(),Ba.dispose(),eo.dispose(),to.dispose(),Wa.dispose(),ao.dispose(),oo.dispose(),Ka.dispose()}}}var At=globalThis.THREE,Xa=.49,Wn=new At.Vector3(0,Math.cos(Xa),Math.sin(Xa)),Os=36e5,Kn=42e5,Ha=2,mr=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function jn(i,e){for(let t=0;t<500;t++){let a=2*i()-1,o=i()*Math.PI*2,s=Math.sqrt(1-a*a),n=new At.Vector3(s*Math.cos(o),a,s*Math.sin(o));if(Math.abs(n.dot(Wn))>=e)return n}return new At.Vector3(.6,.6,.5).normalize()}function Yn(i){let e=it(i+4201),t=13e3,a=2400,s=t+a+120,n=new Float32Array(s*3),r=new Float32Array(s*3),l=new Float32Array(s),c=new Float32Array(s);for(let p=0;p<s;p++){let g=p>=t+a,m=!g&&p>=t,y=e()<(g?.5:.62),w=e()*Math.PI*2,S=y?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),M=Math.sin(S),v=M*Math.cos(w),C=Math.cos(S),T=M*Math.sin(w),f=C*Math.cos(Xa)-T*Math.sin(Xa),A=C*Math.sin(Xa)+T*Math.cos(Xa);C=f,T=A,n[p*3]=v*Os,n[p*3+1]=C*Os,n[p*3+2]=T*Os;let x=mr[Math.floor(e()*mr.length)],R;g?R=.9+e()*.35:m?R=.35+Math.pow(e(),1.6)*.55:R=Math.pow(e(),2.6)*.7+.1,r[p*3]=x[0]*R,r[p*3+1]=x[1]*R,r[p*3+2]=x[2]*R,g?(l[p]=2.2+e()*1.2,c[p]=1):m?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new At.BufferGeometry;h.setAttribute("position",new At.BufferAttribute(n,3)),h.setAttribute("color",new At.BufferAttribute(r,3)),h.setAttribute("aSize",new At.BufferAttribute(l,1)),h.setAttribute("aBright",new At.BufferAttribute(c,1));let u=new At.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:At.AdditiveBlending}),d=new At.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function mo(i,e){let t=new Float32Array(i.length*e);return i.forEach((a,o)=>{t[o*e]=a.x,t[o*e+1]=a.y,t[o*e+2]=a.z,e===4&&(t[o*e+3]=a.w)}),t}function Xn(i){let e=it(i+9173),t=[],a=[],o=[],s=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Ha;l++){let c=jn(e,.45),h=Math.abs(c.y)<.9?new At.Vector3(0,1,0):new At.Vector3(1,0,0),u=new At.Vector3().crossVectors(h,c).normalize(),d=new At.Vector3().crossVectors(c,u).normalize(),p=r[l%r.length],g=m=>m[0]+(m[1]-m[0])*e();t.push(c),a.push(u),o.push(d),s.push(new At.Vector4(g(p.radius),g(p.ratio),e()*Math.PI,g(p.bright))),n.push(new At.Vector3(...p.color))}return{dirs:t,us:a,vs:o,params:s,colors:n}}function qo(i){let e=new At.Group,t=Yn(i),a=Xn(i);e.add(t.points);let o=new At.SphereGeometry(Kn,48,32),s=new At.ShaderMaterial({side:At.BackSide,depthWrite:!1,uniforms:{uSeed:{value:i%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:mo(a.dirs,3)},uGalU:{value:mo(a.us,3)},uGalV:{value:mo(a.vs,3)},uGalP:{value:mo(a.params,4)},uGalCol:{value:mo(a.colors,3)}},vertexShader:`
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
      uniform vec3 uGalDir[${Ha}];
      uniform vec3 uGalU[${Ha}];
      uniform vec3 uGalV[${Ha}];
      uniform vec4 uGalP[${Ha}];
      uniform vec3 uGalCol[${Ha}];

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
        for (int i = 0; i < ${Ha}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `}),n=new At.Mesh(o,s);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let l=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=l,s.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),o.dispose(),s.dispose()}}}var $a=2.2,Ns=5,$s=1.52,Qa=.43,Us=.12,Wo=.121;function Hs(i,e){return Ye(i,ye(e,-na(i,e)))}function fr(i){return Math.atan2(Math.sin(i),Math.cos(i))}function vr(i,e){return{localDir:i,forward:xe(Hs(e,i)),facingYaw:0,pelvisYaw:0,armed:!0,velocity:[0,0,0],speed:0,phase:0,time:0,running:!1,runBlend:0,moveForward:1,moveRight:0,height:0,verticalSpeed:0,landing:0,pitch:.08,distance:3.4}}function gr(i,e,t){let a=Bt(i.forward,i.localDir);i.forward=xe(Ye(ye(i.forward,Math.cos(e)),ye(a,Math.sin(e))));let o=fr(i.facingYaw-e);i.facingYaw=i.armed!==!1?Math.max(-.75,Math.min(.75,o)):o,i.pitch=Math.max(-.85,Math.min(1.24,i.pitch+t))}function yr(i,e){i.height===0&&i.verticalSpeed===0&&(i.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),i.landing=0)}function Mr(i,e,t,a,o,s,n=!1){if(e===0)return;i.time+=e;let r=Bt(i.forward,i.localDir),l=Ye(ye(i.forward,t),ye(r,a)),c=t!==0||a!==0;i.running=!!n&&c;let h=i.running?Ns:$a,u=ye(l,h/Math.max(1,Math.hypot(t,a))),d=i.height>0||i.verticalSpeed>0,p=Math.exp(-(d?2.6:15)*e);i.velocity=Ye(ye(i.velocity,p),ye(u,1-p)),i.speed=Ne(i.velocity);let g=i.speed>$a?Math.min(1,(i.speed-$a)/(Ns-$a)):0;i.runBlend+=(g-(i.runBlend??0))*(1-Math.exp(-12*e));let m=i.armed!==!1;if(m){let w=i.speed>.01?16:12;i.facingYaw*=Math.exp(-w*e)}let y=0;if(i.speed>.01){let w=na(i.velocity,i.forward)/i.speed,S=na(i.velocity,r)/i.speed,M=1-Math.exp(-14*e);i.moveForward=(i.moveForward??1)+(w-(i.moveForward??1))*M,i.moveRight=(i.moveRight??0)+(S-(i.moveRight??0))*M;let v=1;if(m)v=w<-.15?-1:1,y=w<-.15?Math.atan2(S,Math.max(.25,-w)):Math.atan2(-S,Math.max(0,w));else{let T=Math.atan2(S,w)-i.facingYaw;i.facingYaw=fr(i.facingYaw+Math.atan2(Math.sin(T),Math.cos(T))*(1-Math.exp(-16*e)))}i.localDir=xe(Ye(i.localDir,ye(i.velocity,e/(o*1e3)))),i.forward=xe(Hs(i.forward,i.localDir)),i.velocity=Hs(i.velocity,i.localDir),d||(i.phase=(i.phase+v*i.speed*e/$s+1)%1)}else{let w=1-Math.exp(-10*e);i.moveForward=(i.moveForward??1)+(1-(i.moveForward??1))*w,i.moveRight=(i.moveRight??0)*Math.exp(-10*e)}i.pelvisYaw=(i.pelvisYaw??0)+(y-(i.pelvisYaw??0))*(1-Math.exp(-12*e)),i.landing*=Math.exp(-10*e),d&&(i.height+=(i.verticalSpeed-s*e*.5)*e,i.verticalSpeed-=s*e,i.height<=0&&(i.height=0,i.verticalSpeed=0,i.landing=1))}function br(i,e=0,t=0){let a=Math.min(1,i.height/.28),o=Math.min(1,i.speed/$a)*(1-a),s=Math.max(0,Math.min(1,(i.speed-$a)/(Ns-$a)))*(1-a),n=i.phase*2*Math.PI,r=Math.sin(n)*o,l=Math.cos(n)*o,c=Math.abs(Wo*t-$s*.25*l*e);return{hips:.96-(.052+.04*Math.cos(2*n))*o-.025*s-.085*i.landing-c,walk:o,run:s,air:a,sway:r,swing:l,slopeForward:e,slopeRight:t,moveForward:i.moveForward??1,moveRight:i.moveRight??0}}function wr(i,e,{hips:t,walk:a,air:o,slopeForward:s,slopeRight:n}){let r=(i+(e===1?.5:0))%1,l=Math.max(0,2*r-1),c=Math.sin(Math.PI*l),u=(.25-r+l*l*(3-2*l))*$s*a-e*.18*o,d=u*s+e*Wo*n,p=t-Us-d-.16*c*c*a-(.17-e*.07)*o,g=Math.acos(Math.min(1,Math.hypot(p,u)/(2*Qa))),m=Math.atan2(u,p)+g,y=-2*g,w=Math.atan(s)-m-y-.34*c*c*a-.3*o;return{hip:m,knee:y,ankle:w,hipRoll:0}}var ze=globalThis.THREE;function Qn(i,e,t,a){let o=new ze.BoxGeometry(1,1,1,5,5,5),{position:s,normal:n}=o.attributes,r=new ze.Vector3(i/2-a,e/2-a,t/2-a),l=new ze.Vector3;for(let c=0;c<s.count;c++){l.fromBufferAttribute(s,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),n.setXYZ(c,l.x,l.y,l.z),s.setXYZ(c,r.x*h+a*l.x,r.y*u+a*l.y,r.z*d+a*l.z)}return o}function Zn(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new ze.CanvasTexture(i);return t.colorSpace=ze.SRGBColorSpace,t}function xr(i){let e=new ze.Group;e.scale.setScalar(.001),e.name="astronaut";let t=dr(),a=Zn(),o=(B,Z,te,ae)=>new ze.MeshStandardMaterial({color:B,roughness:Z,metalness:te,...ae}),s=o(16776434,.84,0,{...t,normalScale:new ze.Vector2(.68,.68)}),n=o(16119802,.32,.22),r=o(16736798,.42,.16),l=o(2634564,.76,.06,t),c=o(7767704,.34,.68),h=o(1383465,.64,.04),u=new ze.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=o(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6}),p=o(12582143,.15,.1,{emissive:2282478,emissiveIntensity:2.4});function g(B,Z,te,ae,he){return Z.position.set(te,ae,he),B.add(Z),Z}let m=(B,Z,te,ae)=>g(B,new ze.Group,Z,te,ae);function y(B,Z,te,ae,he,Pe){let Le=new ze.Mesh(te,Z);return Le.castShadow=!0,Le.receiveShadow=!0,g(B,Le,ae,he,Pe)}let w=(B,Z,te,ae,he,Pe,Le,fe,Se)=>y(B,Z,Qn(Pe,Le,fe,Se),te,ae,he);function S(B,Z,te,ae,he,Pe,Le,fe){let Se=y(B,Z,new ze.SphereGeometry(1,24,16),te,ae,he);return Se.scale.set(Pe,Le,fe),Se}let M=(B,Z,te,ae,he)=>y(B,Z,new ze.CylinderGeometry(ae,ae,he,24),0,te,0);function v(B,Z,te){let ae=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([he,Pe])=>new ze.Vector2(he*te,-Pe*Z));y(B,s,new ze.LatheGeometry(ae,20),0,0,0)}let C=g(e,new ze.Mesh(new ze.PlaneGeometry(1.18,.9),new ze.MeshBasicMaterial({map:i.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);C.rotation.x=-Math.PI/2;let T=m(e,0,0,0);w(T,l,0,.015,0,.43,.25,.32,.11);let f=m(T,0,.055,0);w(f,s,0,.25,0,.466,.55,.36,.134),w(f,h,0,.033,0,.47,.09,.37,.04),w(f,c,0,.033,-.181,.14,.074,.04,.016),w(f,n,0,.387,-.014,.51,.264,.37,.102),w(f,l,0,.32,-.202,.287,.19,.081,.032),w(f,r,0,.357,-.244,.237,.065,.02,.009),w(f,d,.05,.29,-.244,.117,.021,.014,.006),M(f,l,.523,.184,.067),M(f,c,.561,.193,.033);let A=m(f,0,.716,-.015);S(A,n,0,0,0,.203,.206,.21);for(let[B,Z,te,ae]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])y(A,B,new ze.SphereGeometry(Z,36,22,1.5*Math.PI-te,2*te,Math.PI/2-ae,2*ae),0,0,0);w(A,c,0,-.024,.198,.14,.065,.028,.012),w(A,d,0,-.024,.214,.091,.016,.008,.003);let x=m(f,0,.284,.237);w(x,l,0,0,-.03,.42,.55,.17,.057),w(x,n,0,.013,.054,.36,.51,.181,.048),w(x,c,0,.056,.145,.302,.325,.021,.01),y(x,o(16777215,.49,.13,{map:a}),new ze.PlaneGeometry(.28,.3),0,.056,.157),w(x,h,0,-.163,.144,.29,.07,.028,.012),w(x,d,.055,-.163,.16,.124,.018,.008,.003);let R=[];for(let B of[-1,1]){let Z=m(A,B*.192,-.012,0);Z.rotation.z=-B*Math.PI/2,M(Z,h,0,.082,.045),M(Z,n,.027,.066,.032),M(Z,r,.045,.039,.009);let te=m(x,B*.198,0,.014);y(te,c,new ze.CapsuleGeometry(.053,.302,6,16),0,0,0),M(te,r,.088,.055,.065),M(te,h,-.103,.056,.037);let ae=new ze.CatmullRomCurve3([new ze.Vector3(B*.193,.14,.25),new ze.Vector3(B*.245,.015,.21),new ze.Vector3(B*.244,.003,-.054),new ze.Vector3(B*.133,.18,-.173)]);y(f,c,new ze.TubeGeometry(ae,18,.022,8),0,0,0),S(f,r,B*.133,.18,-.173,.041,.041,.036);let he=m(T,B*Wo,0,0);v(he,Qa,.12),w(he,n,B*.101,-.21,.008,.058,.167,.153,.024),M(he,r,-.3,.11,.044);let Pe=m(he,0,-Qa,0);S(Pe,l,0,0,0,.104,.124,.106),w(Pe,c,0,0,-.086,.172,.161,.084,.04),v(Pe,Qa,.108),M(Pe,c,-.294,.101,.049);let Le=m(Pe,0,-Qa,0);M(Le,l,.035,.098,.16),w(Le,h,0,-Us+.032,-.046,.213,.064,.343,.025),w(Le,n,0,-.014,-.042,.205,.132,.31,.061),w(Le,c,0,-.034,-.165,.204,.077,.104,.035);let fe=m(f,B*.288,.424,0);B===1&&(fe.rotation.order="YXZ"),v(fe,.312,.095),S(fe,n,0,0,0,.109,.112,.12),M(fe,r,-.097,.099,.055);let Se=m(fe,0,-.312,0);S(Se,l,0,0,0,.081,.091,.084),v(Se,.25,.089),M(Se,c,-.21,.082,.054),M(Se,r,-.25,.076,.033);let rt=m(Se,0,-.272,0);S(rt,h,0,-.069,0,.065,.102,.077),S(rt,n,B*.027,-.04,0,.052,.073,.071),S(rt,l,-B*.042,-.058,-.057,.031,.056,.033),R.push({side:B,hip:he,knee:Pe,ankle:Le,shoulder:fe,elbow:Se,wrist:rt})}let k=R.find(B=>B.side===1).wrist,G=m(k,0,-.075,-.01);G.name="plasma-pistol";let z=m(G,0,.008,.046);z.rotation.x=.2,w(z,h,0,0,0,.042,.056,.125,.014),w(z,c,0,0,.066,.046,.062,.02,.008),w(G,c,0,-.046,.024,.022,.046,.034,.007),w(G,l,0,-.078,-.024,.05,.215,.054,.015),w(G,n,0,-.095,-.056,.054,.228,.044,.013),w(G,r,0,-.026,-.064,.058,.066,.024,.008),w(G,p,0,-.145,-.052,.06,.115,.018,.006),w(G,p,0,-.138,-.074,.02,.118,.014,.005),y(G,c,new ze.CylinderGeometry(.023,.027,.048,16),0,-.224,-.048),y(G,p,new ze.CylinderGeometry(.014,.014,.016,14),0,-.248,-.048);let L=m(G,0,-.26,-.048);L.name="plasma-pistol-muzzle";let D=new ze.Vector3,F=new ze.Vector3,I=new ze.Quaternion,O=new ze.Quaternion,K=new ze.Vector3,ee=new ze.Vector3,ie=new ze.Vector3(0,0,1);function U(B,Z,te){let ae=te?.armed??B.armed!==!1;G.visible=ae;let he=B.pelvisYaw??0;ee.copy(Z).applyAxisAngle(ie.set(0,1,0),-he),ie.set(0,0,1);let Le=(1-Math.min(1,B.height/.28))/Math.max(.94,ee.y),fe=br(B,ze.MathUtils.clamp(ee.z*Le,-.35,.35),ze.MathUtils.clamp(-ee.x*Le,-.35,.35)),{hips:Se,walk:rt,run:yt,air:Qe,sway:Fe,swing:dt}=fe,We=Math.sin(B.time*2.3)*(1-rt),Jt=ae?te?.recoil??0:0;C.material.opacity=1/(1+2*B.height),C.quaternion.setFromUnitVectors(ie,Z),T.position.set(.027*Fe*Math.cos(he),Se+B.height,-.027*Fe*Math.sin(he)),T.rotation.set(0,he,0),f.position.y=.055+.006*We;let Ht=0,Yt=0;if(ae){te?.targetLocal?D.copy(te.targetLocal).sub(K.set(0,1.44+B.height,0)):te?.dirLocal?D.copy(te.dirLocal):D.set(0,-Math.sin(B.pitch),-Math.cos(B.pitch)),D.lengthSq()<1e-8&&D.set(0,0,-1),D.normalize();let E=Math.atan2(-D.x,-D.z),Ze=Math.asin(ze.MathUtils.clamp(D.y,-.95,.95)),Me=he*.45+ze.MathUtils.clamp(E,-.75,.75)*.55,et=Me-he;f.rotation.set(-.045-.08*rt-.12*yt-.15*B.landing,et+.05*dt*(1-.4*yt),.035*Fe),A.rotation.set(-f.rotation.x*.74+Ze*.58+.02*We,ze.MathUtils.clamp(E-Me,-.75,.75)*.9-.03*dt,-.03*Fe),O.multiplyQuaternions(T.quaternion,f.quaternion),te?.targetLocal&&(K.set(.288,.424,0).applyQuaternion(f.quaternion).add(f.position),K.applyQuaternion(T.quaternion).add(T.position),D.copy(te.targetLocal).sub(K),D.lengthSq()<1e-8&&D.set(0,0,-1),D.normalize()),F.copy(D).applyQuaternion(I.copy(O).invert()).normalize(),Ht=Math.asin(ze.MathUtils.clamp(F.y,-.95,.95)),Yt=Math.atan2(-F.x,-F.z),p.emissiveIntensity=2.4+3.6*Jt}else f.rotation.set(-.045-.104*rt-.12*yt-.15*B.landing,.14*dt,.047*Fe),A.rotation.set(-f.rotation.x*.74+.023*We,-.1*dt,-.035*Fe);for(let{side:E,hip:Ze,knee:Me,ankle:et,shoulder:Ce,elbow:j,wrist:oe}of R){let _e=wr(B.phase,E,fe);if(Ze.rotation.x=_e.hip,Ze.rotation.z=_e.hipRoll??0,Me.rotation.x=_e.knee,et.rotation.x=_e.ankle,et.rotation.z=Math.atan(fe.slopeRight),ae&&E===1){let ot=.018*Math.sin(B.phase*2*Math.PI)*yt;Ce.rotation.set(Math.PI/2+Ht+ot-.06*Jt,Yt,0),j.rotation.set(.2+.14*Jt,0,0),oe.rotation.set(-.2+.22*Jt,0,0)}else Ce.rotation.set(-.14+E*(.47*dt*(1+.55*yt)+.38*Qe),0,E*(.1+.4*Qe+.065*rt+.05*yt+.015*We)),j.rotation.x=.33+.28*rt+.42*yt+.17*E*dt+.32*Qe,oe.rotation.x=-.14+.09*E*Fe}}function me(){let B=new Set;e.traverse(Z=>{Z.isMesh&&(Z.geometry.dispose(),B.add(Z.material))});for(let Z of B)Z.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,muzzle:L,animate:U,dispose:me}}var ht=globalThis.THREE;function Ko(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function xa(i,e,{repeat:t=!0,anisotropy:a=8}={}){let o=new ht.CanvasTexture(i);return o.wrapS=o.wrapT=t?ht.RepeatWrapping:ht.ClampToEdgeWrapping,o.colorSpace=e?ht.SRGBColorSpace:ht.NoColorSpace,o.anisotropy=a,o.generateMipmaps=!0,o.minFilter=ht.LinearMipmapLinearFilter,o.magFilter=ht.LinearFilter,o.needsUpdate=!0,o}function fo(i,e,t,a,o=!0){let s=Math.floor(e*.9);for(let n=0;n<s;n++){let r=t()*e,l=t()*e,c=24+t()*(e*.28),h=t()>.5?255:0;i.fillStyle=`rgba(${h},${h},${h},${a*t()})`,o?(i.fillRect(r,l,c,1),r+c>e&&i.fillRect(r-e,l,c,1)):(i.fillRect(l,r,1,c),r+c>e&&i.fillRect(l,r-e,1,c))}}function Ua(i,e,t,a,o){for(let s=0;s<a;s++){let n=t()>.5?255:0;i.fillStyle=`rgba(${n},${n},${n},${o*t()})`,i.fillRect(t()*e,t()*e,1+t()*1.5,1+t()*1.5)}}function Sr(i,e,t,a,o,s,n,{seamW:r=3,chamfer:l=7,shade:c=.48,roughGroove:h="#c8c8c8"}={}){e.fillStyle="#b0b0b0",e.fillRect(a+r,o+r,s-r*2,n-r*2),e.fillStyle="#cfcfcf",e.fillRect(a+l,o+l,s-l*2,n-l*2),e.fillStyle="#181818",e.fillRect(a,o,s,r),e.fillRect(a,o,r,n),e.fillRect(a+s-r,o,r,n),e.fillRect(a,o+n-r,s,r),i.fillStyle=`rgba(8,12,18,${c})`,i.fillRect(a,o,s,r),i.fillRect(a,o,r,n),i.fillRect(a+s-r,o,r,n),i.fillRect(a,o+n-r,s,r),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(a+r,o+r,s-r*2,2),i.fillRect(a+r,o+r,2,n-r*2),i.fillStyle="rgba(0,0,0,0.12)",i.fillRect(a+r,o+n-r-2,s-r*2,2),i.fillRect(a+s-r-2,o+r,2,n-r*2),t.fillStyle=h,t.fillRect(a,o,s,r+2),t.fillRect(a,o,r+2,n),t.fillRect(a+s-r-2,o,r+2,n),t.fillRect(a,o+n-r-2,s,r+2)}function Cr(i,e,t,a,o){i.fillStyle="rgba(18,22,28,0.55)",i.beginPath(),i.arc(a,o,3.6,0,Math.PI*2),i.fill(),i.fillStyle="rgba(205,214,224,0.55)",i.beginPath(),i.arc(a-.5,o-.5,2.2,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(20,26,32,0.55)",i.lineWidth=1,i.beginPath(),i.moveTo(a-1.6,o),i.lineTo(a+1.6,o),i.stroke(),e.fillStyle="#555555",e.beginPath(),e.arc(a,o,4,0,Math.PI*2),e.fill(),e.fillStyle="#dfdfdf",e.beginPath(),e.arc(a,o,2.2,0,Math.PI*2),e.fill(),t.fillStyle="#505050",t.beginPath(),t.arc(a,o,3.2,0,Math.PI*2),t.fill()}function qs({seed:i,base:e,roughBase:t="#8a8a8a",accent:a="#4aa8d8",vents:o=!0,acoustic:s=!1,wear:n=.35,normalStrength:r=2.2}){let h=Ko(i),[u,d]=Te(512),[p,g]=Te(512),[m,y]=Te(512);d.fillStyle=e,d.fillRect(0,0,512,512),g.fillStyle="#a0a0a0",g.fillRect(0,0,512,512),y.fillStyle=t,y.fillRect(0,0,512,512);for(let w=0;w<2;w++)for(let S=0;S<2;S++){let M=S*256,v=w*256,C=(h()-.5)*.08;d.fillStyle=C>0?`rgba(255,255,255,${C})`:`rgba(0,0,0,${-C})`,d.fillRect(M,v,256,256);let T=Math.round(125+(h()-.5)*26);if(y.fillStyle=`rgb(${T},${T},${T})`,y.fillRect(M+4,v+4,248,248),Sr(d,g,y,M,v,256,256,{seamW:3,chamfer:8,shade:.52}),(S+w)%2===1){let x=v+Math.round(158.72);g.fillStyle="#3a3a3a",g.fillRect(M+10,x,236,2),d.fillStyle="rgba(0,0,0,0.28)",d.fillRect(M+10,x,236,2),d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(M+10,x+2,236,1)}let f=18;for(let[x,R]of[[f,f],[256-f,f],[f,256-f],[256-f,256-f]])Cr(d,g,y,M+x,v+R);let A=(S*2+w+i%4)%4;if(o&&A===0){let x=M+48,R=160;d.fillStyle="rgba(10,14,20,0.25)",d.fillRect(x-6,v+74,R+12,108),g.fillStyle="#888888",g.fillRect(x-6,v+74,R+12,108);for(let k=0;k<8;k++){let G=v+82+k*12;g.fillStyle="#181818",g.fillRect(x,G,R,5),g.fillStyle="#d8d8d8",g.fillRect(x,G+5,R,3),d.fillStyle="rgba(6,9,14,0.82)",d.fillRect(x,G,R,5),d.fillStyle="rgba(255,255,255,0.09)",d.fillRect(x,G+5,R,2)}}else if(s&&A===1){let x=M+36,R=v+44,k=184,G=168;d.strokeStyle="rgba(0,0,0,0.22)",d.lineWidth=1.5,d.strokeRect(x,R,k,G),d.fillStyle="rgba(12,18,24,0.28)",g.fillStyle="#686868";for(let z=R+8;z<R+G-4;z+=8)for(let L=x+8;L<x+k-4;L+=8)d.fillRect(L,z,2,2),g.fillRect(L,z,2,2)}else if(A===2){let x=M+81.92,R=v+256*.44,k=256*.36;g.fillStyle="#484848",g.fillRect(x,R,k,14),g.fillStyle="#e0e0e0",g.fillRect(x+4,R+4,k-8,6),d.fillStyle="rgba(12,16,22,0.55)",d.fillRect(x,R,k,14),d.fillStyle="rgba(180,192,204,0.38)",d.fillRect(x+4,R+4,k-8,5),d.fillStyle=a,d.globalAlpha=.72,d.fillRect(x,R+24,34,4),d.fillStyle="rgba(210,220,232,0.4)",d.fillRect(x+40,R+24,18,4),d.globalAlpha=1}else A===3&&n>.4&&(d.fillStyle="rgba(225,170,65,0.48)",d.fillRect(M+22,v+256-32,28,5),d.fillStyle="rgba(200,210,220,0.28)",d.fillRect(M+56,v+256-32,14,5),d.fillRect(M+74,v+256-32,8,5))}fo(d,512,h,.032),fo(g,512,h,.04),fo(y,512,h,.06),Ua(d,512,h,700*n,.08),Ua(y,512,h,1200*n,.18);for(let w=0;w<18;w++){let S=h()*512,M=(h()>.5?1:0)*256,v=24+h()*34,C=d.createLinearGradient(0,M,0,M+v);C.addColorStop(0,`rgba(0,0,0,${.08*n*h()})`),C.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=C,d.fillRect(S,M,6+h()*18,v)}return{map:xa(u,!0),normal:xa(fa(p,r),!1),rough:xa(m,!1)}}function Jn(){let t=Ko(99),[a,o]=Te(512),[s,n]=Te(512),[r,l]=Te(512);o.fillStyle="#2b323c",o.fillRect(0,0,512,512),n.fillStyle="#8a8a8a",n.fillRect(0,0,512,512),l.fillStyle="#888888",l.fillRect(0,0,512,512);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=h*256,d=c*256;Sr(o,n,l,u,d,256,256,{seamW:4,chamfer:10,shade:.72,roughGroove:"#dcdcdc"});let p=22;o.fillStyle="rgba(18,22,28,0.42)",o.fillRect(u+p,d+p,256-p*2,256-p*2),n.fillStyle="#767676",n.fillRect(u+p,d+p,256-p*2,256-p*2),l.fillStyle="#9c9c9c",l.fillRect(u+p,d+p,256-p*2,256-p*2);let g=(h+c)%2===0,m=12;for(let y=d+p+6;y<d+256-p-6;y+=m)for(let w=u+p+6;w<u+256-p-6;w+=m){let S=g?8:3,M=g?3:8;n.fillStyle="#d4d4d4",n.fillRect(w,y,S,M),o.fillStyle="rgba(128,142,158,0.22)",o.fillRect(w,y,S,M),l.fillStyle="#626262",l.fillRect(w,y,S,M)}for(let[y,w]of[[14,14],[242,14],[14,242],[242,242]])Cr(o,n,l,u+y,d+w)}return fo(o,512,t,.035),fo(l,512,t,.08,!1),Ua(o,512,t,1400,.07),Ua(l,512,t,1800,.16),{map:xa(a,!0),normal:xa(fa(s,2),!1),rough:xa(r,!1)}}function el(){let e=Ko(404),[t,a]=Te(256),[o,s]=Te(256),[n,r]=Te(256);a.fillStyle="#323c4a",a.fillRect(0,0,256,256),s.fillStyle="#989898",s.fillRect(0,0,256,256),r.fillStyle="#909090",r.fillRect(0,0,256,256);let l=32;for(let c=0;c<256;c+=l){let h=s.createLinearGradient(0,c,0,c+l);h.addColorStop(0,"#383838"),h.addColorStop(.18,"#c2c2c2"),h.addColorStop(.5,"#e0e0e0"),h.addColorStop(.82,"#c2c2c2"),h.addColorStop(1,"#383838"),s.fillStyle=h,s.fillRect(0,c,256,l);let u=a.createLinearGradient(0,c,0,c+l);u.addColorStop(0,"rgba(0,0,0,0.34)"),u.addColorStop(.22,"rgba(255,255,255,0.05)"),u.addColorStop(.5,"rgba(255,255,255,0.08)"),u.addColorStop(.85,"rgba(0,0,0,0.08)"),u.addColorStop(1,"rgba(0,0,0,0.34)"),a.fillStyle=u,a.fillRect(0,c,256,l),a.fillStyle="rgba(180,195,212,0.28)";for(let d=2;d<256;d+=8)a.fillRect(d,c+2,4,1)}return Ua(a,256,e,2200,.06),Ua(s,256,e,2600,.12),Ua(r,256,e,2e3,.15),{map:xa(t,!0,{anisotropy:4}),normal:xa(fa(o,1.8),!1,{anisotropy:4}),rough:xa(n,!1,{anisotropy:4})}}function tl(){let[t,a]=Te(512);t.height=128;let o=Ko(712);a.fillStyle="#262d36",a.fillRect(0,0,512,128),a.save(),a.beginPath(),a.rect(14,18,484,92),a.clip(),a.fillStyle="#1b2027",a.fillRect(14,18,484,92),a.fillStyle="#c88d32";for(let s=-4;s<24;s++)a.beginPath(),a.moveTo(s*34,128),a.lineTo(s*34+17,128),a.lineTo(s*34+54,0),a.lineTo(s*34+37,0),a.closePath(),a.fill();a.restore(),a.strokeStyle="#5c6876",a.lineWidth=4,a.strokeRect(4,4,504,120);for(let s=0;s<350;s++)a.fillStyle=`rgba(38,45,54,${.15+o()*.35})`,a.fillRect(o()*512,o()*128,2+o()*14,1+o()*3);return xa(t,!0,{repeat:!1,anisotropy:4})}var Fa={vessel:0,nav:1,engineering:2,quarters:3,hydro:4,airlock:5,bridge:6,caution:7};function al(){let[n,r]=Te(1024);return n.height=512,[{title:"USV APHELION-01",sub:"DEEP SPACE EXPLORATION VESSEL \xB7 DECK A",accent:"#62c8eb",code:"01"},{title:"ASTROMETRICS",sub:"STAR NAVIGATION \xB7 ORBITAL TELEMETRY",accent:"#62c8eb",code:"02"},{title:"ENGINEERING BAY",sub:"FUSION CORE \xB7 SHIP CONFIGURATION",accent:"#e5a04d",code:"03"},{title:"CREW BERTHING",sub:"HABITATION PODS \xB7 DECK A PORT",accent:"#9fb8cf",code:"04"},{title:"HYDROPONICS",sub:"CLOSED-LOOP LIFE SUPPORT \xB7 O2",accent:"#6ad18c",code:"05"},{title:"AFT AIRLOCK",sub:"PRESSURE BULKHEAD \xB7 EVA ACCESS",accent:"#e5a04d",code:"06"},{title:"FLIGHT DECK",sub:"COMMAND & HELM OPERATIONS",accent:"#62c8eb",code:"00"},{title:"AIRLOCK CHAMBER",sub:"VERIFY EXTERIOR PRESSURE BEFORE EVA",accent:"#e5a04d",code:"!"}].forEach((c,h)=>{let u=h%2,d=Math.floor(h/2),p=u*512,g=d*128,m=8,y=512-m*2,w=128-m*2,S=r.createLinearGradient(p,g,p,g+128);S.addColorStop(0,"#1c232d"),S.addColorStop(.5,"#151b23"),S.addColorStop(1,"#10151c"),r.fillStyle=S,r.fillRect(p+m,g+m,y,w),r.strokeStyle="rgba(180,198,218,0.34)",r.lineWidth=2,r.strokeRect(p+m+2,g+m+2,y-4,w-4),r.fillStyle=c.accent,r.fillRect(p+m+14,g+m+18,6,w-36),r.fillStyle="rgba(255,255,255,0.06)",r.fillRect(p+m+28,g+m+18,52,w-36),r.fillStyle=c.accent,r.font='700 26px Oxanium, "JetBrains Mono", monospace',r.textAlign="center",r.textBaseline="middle",r.fillText(c.code,p+m+54,g+128*.5),r.textAlign="left",r.fillStyle="#e6eef6",r.font='700 32px Oxanium, "JetBrains Mono", monospace',r.fillText(c.title,p+m+98,g+128*.39),r.fillStyle="rgba(176,196,216,0.78)",r.font='500 15px "JetBrains Mono", monospace',r.fillText(c.sub,p+m+98,g+128*.69),r.fillStyle="rgba(190,206,222,0.45)";for(let[M,v]of[[10,10],[y-10,10],[10,w-10],[y-10,w-10]])r.beginPath(),r.arc(p+m+M,g+m+v,2.5,0,Math.PI*2),r.fill()}),xa(n,!0,{repeat:!1,anisotropy:8})}function ol(){let[i,e]=Te(256);i.height=8,e.fillStyle="#7a7a7a",e.fillRect(0,0,256,8);let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(.88,"rgba(255,255,255,0.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,8);let a=new ht.CanvasTexture(i);return a.wrapS=a.wrapT=ht.RepeatWrapping,a.colorSpace=ht.SRGBColorSpace,a.generateMipmaps=!1,a.minFilter=ht.LinearFilter,a.magFilter=ht.LinearFilter,a}function sl(i){let e=new ht.Scene,t=new ht.Mesh(new ht.BoxGeometry(16,7,30),new ht.MeshBasicMaterial({color:2502201,side:ht.BackSide}));e.add(t);let a=new ht.Mesh(new ht.PlaneGeometry(16,30),new ht.MeshBasicMaterial({color:1053723,side:ht.DoubleSide}));a.rotation.x=-Math.PI/2,a.position.y=-3.45,e.add(a);let o=(r,l,c,h,u,d,p,g=0,m=0)=>{let y=new ht.Mesh(new ht.PlaneGeometry(r,l),new ht.MeshBasicMaterial({color:new ht.Color(c).multiplyScalar(h),side:ht.DoubleSide,toneMapped:!1}));y.position.set(u,d,p),y.rotation.set(g,m,0),e.add(y)};for(let r=-2;r<=2;r++)o(4.2,1.3,16773856,5.2,0,3.42,r*5.2,Math.PI/2);o(7.5,2.8,12115199,2.8,0,.5,-14.8,0,0),o(5.5,2,11064568,2.2,7.9,.7,-3.5,0,Math.PI/2),o(5.5,2,11064568,1.8,-7.9,.7,-3.5,0,Math.PI/2),o(4,1.6,16765604,2.4,0,1.4,14.8,0,0),o(2.6,2.6,5691647,2.6,0,-1.6,-4,Math.PI/2);let s=new ht.PMREMGenerator(i),n=s.fromScene(e,.035);return s.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),n}function Tr(i){let e=qs({seed:7,base:"#c8cfd8",roughBase:"#969696",accent:"#4aa8d8",vents:!1,acoustic:!0,wear:.28,normalStrength:1.9}),t=qs({seed:21,base:"#404a56",roughBase:"#7a7a7a",accent:"#e29a42",vents:!0,acoustic:!1,wear:.52,normalStrength:2.3}),a=qs({seed:33,base:"#bcc4ce",roughBase:"#9a9a9a",accent:"#62b4d8",vents:!1,acoustic:!0,wear:.2,normalStrength:1.6}),o=Jn(),s=el(),n=tl(),r=al(),l=ol(),c=sl(i),h=[e,t,a,o,s];return{wallLight:e,wallDark:t,ceiling:a,floor:o,upholstery:s,hazardPlate:n,plaqueAtlas:r,flowCyan:l,env:c.texture,dispose(){for(let u of h)for(let d of Object.keys(u))u[d].dispose();n.dispose(),r.dispose(),l.dispose(),c.dispose()}}}var P=globalThis.THREE,Q=-1.5,Ae=1.8,il=1.68,rl=.34,Ws=2.7,Za=-9,ha=8,jo=-5.5,sa=3.8,Yo=2.6,Ir=[[-Yo,Za],[Yo,Za],[sa,jo],[sa,ha],[-sa,ha],[-sa,jo]],va={x:0,z:-3},Pr=Q+1.24,nl=new P.Vector3(0,Q+1.44,-.52),Ar=-.12,Pa=.36,Ks=Q+1.02,Rr=0,vo=1,Ys={terrestrial:4891647,volcanic:16738874,gas_giant:15254666,ringed_ice_giant:9427199,emerald_jungle:5693583,cryogenic:12577023,barren_crater:12103069},ll=[{type:"circle",x:va.x,z:va.z,r:1.62},{type:"circle",x:0,z:-.35,r:.44},{type:"box",x0:-2.55,x1:2.55,z0:-9,z1:-7.95},{type:"circle",x:-1.45,z:-7.25,r:.44},{type:"circle",x:1.45,z:-7.25,r:.44},{type:"circle",x:-3.08,z:1,r:.8},{type:"box",x0:-3.8,x1:-2.85,z0:2.05,z1:3.55},{type:"box",x0:2.75,x1:3.8,z0:-.45,z1:2.3},{type:"box",x0:-3.8,x1:-2.62,z0:4.2,z1:7.45},{type:"box",x0:2.6,x1:3.8,z0:4.2,z1:7.45},{type:"box",x0:-3.8,x1:-1.25,z0:7.35,z1:8},{type:"box",x0:1.25,x1:3.8,z0:7.35,z1:8}],cl=[{id:"helm",x:0,z:-.9,range:2.15,label:"Take the helm"},{id:"map",x:2.35,z:.9,range:1.95,label:"Open the star map"},{id:"hangar",x:-2.1,z:2.75,range:1.85,label:"Ship configuration"},{id:"airlock",x:0,z:6.7,range:1.95,label:"Airlock"}];function kr(i,e=0,t=0,a=0){let o=i.attributes.position,s=i.attributes.normal,n=i.attributes.uv;if(!o||!s||!n)return i;for(let r=0;r<o.count;r++){let l=Math.abs(s.getX(r)),c=Math.abs(s.getY(r)),h=Math.abs(s.getZ(r)),u=o.getX(r)+e,d=o.getY(r)+t,p=o.getZ(r)+a;l>=c&&l>=h?n.setXY(r,p*.5,d*.5):c>=h?n.setXY(r,u*.5,p*.5):n.setXY(r,u*.5,d*.5)}return i}function hl(i=[]){let e=new P.Shape;Ir.forEach(([t,a],o)=>o?e.lineTo(t,-a):e.moveTo(t,-a));for(let[t,a,o,s]of i){let n=new P.Path;n.moveTo(t,-o),n.lineTo(t,-s),n.lineTo(a,-s),n.lineTo(a,-o),n.closePath(),e.holes.push(n)}return e}function Br(i,e,t){let a=new P.ExtrudeGeometry(hl(i),{depth:e,bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,t,0);let o=a.attributes.uv;for(let s=0;s<o.count;s++)o.setXY(s,o.getX(s)*.5,o.getY(s)*.5);return a}function dl(i,e,t){let a=Math.min(t,i*.48,e*.48),o=new P.Shape,s=-i/2,n=-e/2;return o.moveTo(s+a,n),o.lineTo(s+i-a,n),o.quadraticCurveTo(s+i,n,s+i,n+a),o.lineTo(s+i,n+e-a),o.quadraticCurveTo(s+i,n+e,s+i-a,n+e),o.lineTo(s+a,n+e),o.quadraticCurveTo(s,n+e,s,n+e-a),o.lineTo(s,n+a),o.quadraticCurveTo(s,n,s+a,n),o}function oa(i,e,t,a,o=.018){let s=new P.ExtrudeGeometry(dl(i,e,a),{depth:Math.max(.002,t-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:4});return s.translate(0,0,-(t-o*2)/2),s}function ul(){let e=[],t=[],a=[];for(let s=0;s<=5;s++){let n=s/5,r=Math.sin(n*Math.PI)*.055*(1-n*.25),l=n*.34-n*n*.09,c=n*n*.22,h=Math.sin(n*Math.PI)*.012;if(e.push(-r,l,c,0,l+h,c-.006,r,l,c),t.push(0,n,.5,n,1,n),s<5){let u=s*3,d=u+3;a.push(u,u+1,d,u+1,d+1,d,u+1,u+2,d+1,u+2,d+2,d+1)}}let o=new P.BufferGeometry;return o.setAttribute("position",new P.Float32BufferAttribute(e,3)),o.setAttribute("uv",new P.Float32BufferAttribute(t,2)),o.setIndex(a),o.computeVertexNormals(),o}function pl(i,e,t){let a=new P.PlaneGeometry(i,e),o=2,s=4,n=t%o,r=Math.floor(t/o),l=n/o+.004,c=(n+1)/o-.004,h=1-r/s-.004,u=1-(r+1)/s+.004,d=a.attributes.uv;return d.setXY(0,l,h),d.setXY(1,c,h),d.setXY(2,l,u),d.setXY(3,c,u),a}function go(i,e=.6,t={}){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new P.Color(i)},uOpacity:{value:e}},vertexShader:`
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
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1,side:P.DoubleSide,...t})}function ml(){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uA:{value:new P.Color(.28,.95,1.45)},uB:{value:new P.Color(1.4,.72,.24)}},vertexShader:`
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
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1})}var Lr=i=>i>=1e4?`${(i/1e3).toFixed(1)} km/s`:`${Math.round(i)} m/s`,js=i=>i>=1e6?`${(i/1e6).toFixed(2)} Mkm`:i>=1e3?`${(i/1e3).toFixed(1)} Mm`:`${i.toFixed(i<10?1:0)} km`,ia='"JetBrains Mono", monospace';function yo(i,e,t,a){let o=document.createElement("canvas");o.width=i,o.height=e,t&&t(o.getContext("2d"),i,e);let s=document.createElement("canvas");s.width=i,s.height=e;let n=s.getContext("2d"),r=new P.CanvasTexture(s);return r.colorSpace=P.SRGBColorSpace,r.generateMipmaps=!1,r.minFilter=P.LinearFilter,r.magFilter=P.LinearFilter,r.anisotropy=1,{material:new P.MeshBasicMaterial({map:r,toneMapped:!0}),texture:r,w:i,h:e,redraw(c,h){n.drawImage(o,0,0),a(n,i,e,c,h),r.needsUpdate=!0}}}function fl(i,e,t){let a=e/2,o=t/2;i.fillStyle="#061019",i.fillRect(0,0,e,t);let s=i.createRadialGradient(a,o,18,a,o,e*.5);s.addColorStop(0,"rgba(38,118,152,0.32)"),s.addColorStop(.65,"rgba(14,42,60,0.22)"),s.addColorStop(1,"rgba(4,12,20,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.strokeStyle="rgba(110,210,240,0.48)",i.lineWidth=1.5;for(let n of[240,214,152,92])i.beginPath(),i.arc(a,o,n,0,Math.PI*2),i.stroke();i.strokeStyle="rgba(110,210,240,0.2)",i.beginPath(),i.moveTo(a-240,o),i.lineTo(a+240,o),i.moveTo(a,o-240),i.lineTo(a,o+240),i.stroke(),i.strokeStyle="rgba(130,220,245,0.6)";for(let n=0;n<72;n++){let r=n/72*Math.PI*2,l=n%6===0?15:7;i.beginPath(),i.moveTo(a+Math.cos(r)*240,o+Math.sin(r)*240),i.lineTo(a+Math.cos(r)*(240-l),o+Math.sin(r)*(240-l)),i.stroke()}}function vl(i,e,t,a,o){let s=e/2,n=t/2,r=(l,c,h,u,d)=>{i.lineWidth=12,i.strokeStyle="rgba(50,90,112,0.4)",i.beginPath(),i.arc(s,n,190,l,c),i.stroke(),i.strokeStyle=u,i.beginPath(),i.arc(s,n,190,l,l+(c-l)*Math.max(.01,Math.min(1,h))),i.stroke();let p=(l+c)/2;i.save(),i.translate(s+Math.cos(p)*168,n+Math.sin(p)*168),i.rotate(p+Math.PI/2),i.fillStyle=u,i.font=`600 14px ${ia}`,i.textAlign="center",i.fillText(d,0,0),i.restore()};r(Math.PI*1.08,Math.PI*1.42,a.throttle,"#64dcff","THROTTLE"),r(Math.PI*1.58,Math.PI*1.92,a.fuelPct/100,"#7ae59f","FUEL"),r(Math.PI*.58,Math.PI*.92,Math.min(1,a.hullTempC/400),"#f2a64d","HULL TEMP"),i.textAlign="center",i.fillStyle="#dcf6ff",i.font=`700 28px ${ia}`,i.fillText(Lr(a.speedMs),s,t-106),i.font=`500 14px ${ia}`,i.fillStyle="rgba(160,218,236,0.85)",i.fillText(`ALT ${js(a.altitudeKm)}  \xB7  ${a.phase}`,s,t-82),i.fillText(`TGT ${a.targetName}  ${js(a.targetDistanceKm)}`,s,t-62),i.fillStyle=a.hyper?"#66e8ff":`rgba(242,188,108,${.65+.35*Math.sin(o*2.5)})`,i.fillText(a.hyper?"HYPERDRIVE ENGAGED":a.gear?"LANDING GEAR DEPLOYED":"FLIGHT SYSTEMS NOMINAL",s,64)}function gl(i,e,t){i.fillStyle="#07111a",i.fillRect(0,0,e,t),i.fillStyle="rgba(100,196,232,0.08)",i.fillRect(0,0,e,68),i.strokeStyle="rgba(110,198,230,0.42)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.strokeStyle="rgba(110,198,230,0.22)",i.beginPath(),i.moveTo(20,78),i.lineTo(e-20,78),i.moveTo(20,t-46),i.lineTo(e-20,t-46),i.stroke(),i.fillStyle="#86dcf7",i.font=`700 26px Oxanium, ${ia}`,i.textAlign="left",i.fillText("ASTROMETRICS \xB7 SYSTEM CHART",22,42)}function yl(i,e,t,a,o){i.textAlign="left",i.font=`500 14px ${ia}`,i.fillStyle="rgba(176,222,238,0.82)",i.fillText(`${a.systemName}  \xB7  SPECTRAL CLASS ${a.starClass}`,22,64),(a.bodies||[]).slice(0,6).forEach((n,r)=>{let l=108+r*32,c=n.id===a.targetId;c&&(i.fillStyle="rgba(74,186,224,0.2)",i.fillRect(18,l-20,e-36,27),i.fillStyle="#62d8ff",i.fillRect(18,l-20,4,27)),i.fillStyle=`#${n.color.toString(16).padStart(6,"0")}`,i.beginPath(),i.arc(36,l-6,6.5,0,Math.PI*2),i.fill(),i.fillStyle=c?"#ffffff":"#b8dfec",i.font=`${c?700:500} 17px ${ia}`,i.fillText(n.name,54,l),c&&(i.textAlign="right",i.fillStyle="#f2b86d",i.font=`600 14px ${ia}`,i.fillText("LOCKED TGT",e-26,l),i.textAlign="left")}),i.fillStyle=`rgba(244,194,116,${.65+.35*Math.sin(o*2.5)})`,i.font=`600 15px ${ia}`,i.fillText("PRESS [F]  \xB7  OPEN INTERACTIVE STAR MAP",22,t-20)}function Ml(i,e,t){i.fillStyle="#0b1116",i.fillRect(0,0,e,t),i.fillStyle="rgba(235,164,74,0.1)",i.fillRect(0,0,e,50),i.strokeStyle="rgba(235,164,74,0.45)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.fillStyle="#f2b86d",i.font=`700 22px Oxanium, ${ia}`,i.textAlign="left",i.fillText("ENGINEERING \xB7 PROPULSION",22,36)}function bl(i,e,t,a,o){let s=(r,l,c,h,u)=>{i.textAlign="left",i.font=`500 13px ${ia}`,i.fillStyle="rgba(220,230,238,0.85)",i.fillText(l,22,r),i.textAlign="right",i.fillStyle=h,i.fillText(u,e-22,r),i.fillStyle="rgba(255,255,255,0.09)",i.fillRect(22,r+6,e-44,12),i.fillStyle=h,i.fillRect(22,r+6,(e-44)*Math.max(0,Math.min(1,c)),12)},n=.85+.04*Math.sin(o*1.5)+.02*Math.sin(o*4.3);s(76,"FUSION REACTOR OUTPUT",n,"#f2b155",`${Math.round(n*100)}%`),s(118,"PROPELLANT RESERVE",a.fuelPct/100,"#6de096",`${Math.round(a.fuelPct)}%`),s(160,"THERMAL SHIELD LOAD",Math.min(1,a.hullTempC/400),"#eb7b5c",`${Math.round(a.hullTempC)}\xB0C`),i.textAlign="left",i.fillStyle="rgba(130,218,244,0.9)",i.font=`600 14px ${ia}`,i.fillText("PRESS [F]  \xB7  OPEN SHIP CONFIGURATION",22,t-20)}function wl(i,e,t){let a=e/2,o=t/2,s=t*.42;i.fillStyle="#061218",i.fillRect(0,0,e,t),i.strokeStyle="rgba(92,216,196,0.34)",i.lineWidth=1.5;for(let n of[.25,.5,.75,1])i.beginPath(),i.arc(a,o,n*s,0,Math.PI*2),i.stroke();i.beginPath(),i.moveTo(a-s,o),i.lineTo(a+s,o),i.moveTo(a,o-s),i.lineTo(a,o+s),i.stroke(),i.fillStyle="rgba(120,224,206,0.75)",i.font=`600 13px ${ia}`,i.textAlign="left",i.fillText("PROXIMITY LIDAR",16,26)}function xl(i,e,t,a,o){let s=e/2,n=t/2,r=t*.42,l=o*1.4;for(let c=0;c<6;c++){let h=l-c*.11,u=h-.12;i.fillStyle=`rgba(92,235,204,${.26*(1-c/6)})`,i.beginPath(),i.moveTo(s,n),i.arc(s,n,r,u,h),i.closePath(),i.fill()}i.strokeStyle="rgba(140,255,228,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(s,n),i.lineTo(s+Math.cos(l)*r,n+Math.sin(l)*r),i.stroke(),i.fillStyle="#c8fff2";for(let c=0;c<5;c++){let h=c*1.37+.4,u=(.28+.52*(c*.37%1))*r;i.beginPath(),i.arc(s+Math.cos(h)*u,n+Math.sin(h)*u,3,0,Math.PI*2),i.fill()}}function Sl(i,e,t){i.fillStyle="#071019",i.fillRect(0,0,e,t),i.strokeStyle="rgba(100,192,226,0.16)",i.lineWidth=1;for(let a=24;a<e;a+=32)i.beginPath(),i.moveTo(a,12),i.lineTo(a,t-60),i.stroke();for(let a=24;a<t-60;a+=28)i.beginPath(),i.moveTo(12,a),i.lineTo(e-12,a),i.stroke();i.fillStyle="rgba(130,214,240,0.75)",i.font=`600 13px ${ia}`,i.textAlign="left",i.fillText("ORBITAL TELEMETRY",16,24)}function Cl(i,e,t,a,o){i.strokeStyle="rgba(242,180,86,0.92)",i.lineWidth=2.2,i.beginPath();for(let s=14;s<e-14;s+=6){let n=t*.42+Math.sin(s*.045+o*2.2)*20+Math.sin(s*.14-o*4.5)*7;s===14?i.moveTo(s,n):i.lineTo(s,n)}i.stroke(),i.strokeStyle="rgba(104,218,248,0.92)",i.beginPath();for(let s=14;s<e-14;s+=6){let n=t*.42+Math.sin(s*.07-o*1.7)*13+Math.cos(s*.2+o*2.8)*5;s===14?i.moveTo(s,n):i.lineTo(s,n)}i.stroke(),i.fillStyle="#dcf6ff",i.font=`700 22px ${ia}`,i.textAlign="left",i.fillText(Lr(a.speedMs),16,t-34),i.font=`500 13px ${ia}`,i.fillStyle="rgba(154,216,236,0.82)",i.fillText(`ALT ${js(a.altitudeKm)}  \xB7  THR ${Math.round(a.throttle*100)}%`,16,t-14)}var Xo=class{constructor(e,{shadows:t=!0}={}){this.renderer=e,this.scene=new P.Scene,this.camera=new P.PerspectiveCamera(70,16/9,.05,80),this._camFov=70,this._camAspect=16/9,this.visible=!1,this.time=0,this.pos=new P.Vector2(0,1.2),this.vel=new P.Vector2,this.yaw=0,this.pitch=0,this.bobPhase=0,this.helm=!1,this.helmT=0,this.speed=0,this.screenClock=0,this.screenCursor=0,this.status={speedMs:0,altitudeKm:0,throttle:.5,fuelPct:100,hullTempC:22,phase:"ORBIT",targetName:"\u2014",targetDistanceKm:0,systemName:"\u2014",starClass:"G",gear:!1,hyper:!1,bodies:[],targetId:""},this.tex=Tr(e),this.flow=this.tex.flowCyan,this.staticHoloMats=[],this.dynamicHoloMats=[],this.spinners=[],this.screens=[],this.disposables=[],this.flowMats={},this.shadows=!1,this.holoDots=new Map,this.holoSystemKey=null,this.scene.environment=this.tex.env,this.scene.environmentIntensity=.72,this.scene.fog=new P.FogExp2(725016,.008),this.buildMaterials(),this.buildLights(),this.buildShell(),this.buildBridge(),this.buildHoloTable(),this.buildReactor(),this.buildNavTerminal(),this.buildQuarters(),this.buildGarden(),this.buildRear(),this.buildDecor(),this.mergeStatic(),this.assignLayers(),this.freezeStatic(),this.buildDepthResetPass();for(let a of this.screens)a.redraw(this.status,0)}buildDepthResetPass(){this._depthResetScene=new P.Scene,this._depthResetCam=new P.OrthographicCamera(-1,1,1,-1,0,1);let e=new P.BufferGeometry;e.setAttribute("position",new P.Float32BufferAttribute([-1,-1,1,3,-1,1,-1,3,1],3));let t=new P.ShaderMaterial({vertexShader:"void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }",colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:P.AlwaysDepth}),a=new P.Mesh(e,t);a.frustumCulled=!1,this._depthResetScene.add(a),this.disposables.push(e,t)}mergeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set([...Object.values(this.m),...Object.values(this.flowMats)]);e.delete(this.m.redGlow),e.delete(this.m.greenGlow);let t=new Set(this.spinners.map(s=>s.obj));t.add(this.holo),this.airlockLamp&&t.add(this.airlockLamp);let a=s=>{for(let n=s;n;n=n.parent)if(t.has(n))return!0;return!1},o=new Map;this.scene.traverse(s=>{!s.isMesh||!e.has(s.material)||s.material.transparent||a(s)||(o.has(s.material)||o.set(s.material,[]),o.get(s.material).push(s))});for(let[s,n]of o){if(n.length<2)continue;let r=0,l=0,c=[];for(let S of n){let M=S.geometry.clone();M.applyMatrix4(S.matrixWorld);let v=M.attributes.position;if(!v){M.dispose();continue}M.attributes.normal||M.computeVertexNormals();let C=v.count,T=M.index,f=T?T.count:C;c.push({g:M,vCount:C,iCount:f,idxAttr:T}),r+=C,l+=f}let h=new Float32Array(r*3),u=new Float32Array(r*3),d=new Float32Array(r*2),p=r>65535?new Uint32Array(l):new Uint16Array(l),g=0,m=0;for(let{g:S,vCount:M,iCount:v,idxAttr:C}of c){if(h.set(S.attributes.position.array,g*3),u.set(S.attributes.normal.array,g*3),S.attributes.uv&&d.set(S.attributes.uv.array,g*2),C){let T=C.array;for(let f=0;f<v;f++)p[m+f]=T[f]+g}else for(let T=0;T<v;T++)p[m+T]=g+T;g+=M,m+=v,S.dispose()}let y=new P.BufferGeometry;y.setAttribute("position",new P.BufferAttribute(h,3)),y.setAttribute("normal",new P.BufferAttribute(u,3)),y.setAttribute("uv",new P.BufferAttribute(d,2)),y.setIndex(new P.BufferAttribute(p,1));let w=new P.Mesh(y,s);this.scene.add(w),this.disposables.push(y);for(let S of n){if(S.children.length)for(let M of[...S.children])this.scene.attach(M);S.parent?.remove(S)}}}assignLayers(){this.scene.traverse(e=>{if(e.isLight){e.layers.enableAll();return}if(!e.isMesh&&!e.isLine)return;let t=e.material,a=!!(t&&(t.transparent||t.blending===P.AdditiveBlending));e.layers.set(a?vo:Rr)})}freezeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set(this.spinners.map(t=>t.obj));e.add(this.holo),this.scene.traverse(t=>{if(!(t===this.scene||e.has(t)||t.isLight)){for(let a=t.parent;a;a=a.parent)if(a===this.holo)return;t.matrixAutoUpdate=!1}})}buildMaterials(){let e=this.tex,t=(a,o)=>new P.MeshStandardMaterial({map:a.map,normalMap:a.normal,roughnessMap:a.rough,normalScale:new P.Vector2(.85,.85),...o});this.m={wallLight:t(e.wallLight,{color:14476010,metalness:.16,roughness:.82,envMapIntensity:.78}),wallDark:t(e.wallDark,{color:10135220,metalness:.48,roughness:.78,envMapIntensity:.92}),ceiling:t(e.ceiling,{color:13620959,metalness:.18,roughness:.84,envMapIntensity:.72}),floor:t(e.floor,{color:12502736,metalness:.62,roughness:.72,envMapIntensity:.9,normalScale:new P.Vector2(.75,.75)}),titanium:new P.MeshStandardMaterial({color:11976907,metalness:.86,roughness:.28,envMapIntensity:1.15}),graphite:new P.MeshStandardMaterial({color:2765373,metalness:.56,roughness:.44,envMapIntensity:.85}),copper:new P.MeshStandardMaterial({color:11961943,metalness:.82,roughness:.32,envMapIntensity:1.05}),ceramic:new P.MeshStandardMaterial({color:14476008,metalness:.08,roughness:.34,envMapIntensity:.85}),berthPad:new P.MeshStandardMaterial({color:14078148,metalness:0,roughness:.88,envMapIntensity:.45}),podGlass:new P.MeshStandardMaterial({color:1055784,metalness:.35,roughness:.14,transparent:!0,opacity:.36,envMapIntensity:1.2}),leather:t(e.upholstery,{color:12108494,metalness:.06,roughness:.74,envMapIntensity:.6,normalScale:new P.Vector2(.95,.95)}),glass:new P.MeshStandardMaterial({color:11195116,metalness:.15,roughness:.08,transparent:!0,opacity:.075,envMapIntensity:1.3,side:P.DoubleSide,depthWrite:!1}),floorGlass:new P.MeshStandardMaterial({color:10276072,metalness:.18,roughness:.07,transparent:!0,opacity:.11,envMapIntensity:1.4,side:P.DoubleSide,depthWrite:!1}),tubeGlass:new P.MeshStandardMaterial({color:11853042,metalness:.12,roughness:.1,transparent:!0,opacity:.14,envMapIntensity:1.1,side:P.DoubleSide,depthWrite:!1}),hazardPlate:new P.MeshStandardMaterial({map:e.hazardPlate,metalness:.45,roughness:.58,envMapIntensity:.7}),plaque:new P.MeshStandardMaterial({map:e.plaqueAtlas,metalness:.42,roughness:.36,emissiveMap:e.plaqueAtlas,emissive:new P.Color(5269624),emissiveIntensity:.32,envMapIntensity:.85}),soil:new P.MeshStandardMaterial({color:2826778,roughness:.96,metalness:0}),leaf:new P.MeshStandardMaterial({color:3897924,roughness:.58,metalness:.02,side:P.DoubleSide}),leaf2:new P.MeshStandardMaterial({color:6067782,roughness:.52,metalness:.02,side:P.DoubleSide}),warmDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.95,.82)}),coolDiffuser:new P.MeshBasicMaterial({color:new P.Color(.86,.93,1.02)}),growDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.82,.94)}),amberGlow:new P.MeshBasicMaterial({color:new P.Color(1.05,.65,.24)}),cyanGlow:new P.MeshBasicMaterial({color:new P.Color(.28,.86,1.05)}),greenGlow:new P.MeshBasicMaterial({color:new P.Color(.26,.98,.48)}),redGlow:new P.MeshBasicMaterial({color:new P.Color(1.15,.2,.16)})};for(let a of Object.values(this.m))this.disposables.push(a)}flowMat(e){let t={cyan:[.24,.78,.96],amber:[.95,.62,.24],warm:[.95,.88,.76],green:[.3,.85,.5]};return this.flowMats[e]||(this.flowMats[e]=new P.MeshBasicMaterial({map:this.flow,color:new P.Color(...t[e]),side:P.DoubleSide}),this.disposables.push(this.flowMats[e])),this.flowMats[e]}add(e,t,a=0,o=0,s=0,{parent:n=this.scene,ry:r=0,rx:l=0,rz:c=0,uv:h=!0}={}){h&&e.attributes.normal&&e.attributes.uv&&e.type==="BoxGeometry"&&kr(e,a,o,s);let u=new P.Mesh(e,t);return u.position.set(a,o,s),u.rotation.set(l,r,c),n.add(u),this.disposables.push(e),u}box(e,t,a,o,s,n,r,l){return this.add(new P.BoxGeometry(e,t,a),o,s,n,r,l)}strip(e,t,a,o,s,n,{ry:r=0,rx:l=0,rz:c=0,parent:h=this.scene,density:u=.35}={}){let d=new P.PlaneGeometry(e,t),p=d.attributes.uv;for(let m=0;m<p.count;m++)p.setX(m,p.getX(m)*e*u);let g=this.add(d,this.flowMat(a),o,s,n,{ry:r,rx:l,rz:c,parent:h,uv:!1});return g.rotation.order="YXZ",g}plaque(e,t,a,o,s,n,{ry:r=0,rx:l=0,parent:c=this.scene}={}){let h=new P.Group;return h.position.set(o,s,n),h.rotation.set(l,r,0),c.add(h),this.box(t+.04,a+.04,.018,this.m.graphite,0,0,-.01,{parent:h,uv:!1}),this.add(pl(t,a,e),this.m.plaque,0,0,.002,{parent:h,uv:!1}),h}buildLights(){this.scene.add(new P.HemisphereLight(13951730,2501944,.88)),this.overheadKey=new P.DirectionalLight(15922943,.92),this.overheadKey.position.set(.5,4.8,1.5),this.overheadKey.target.position.set(0,-1.5,-2),this.scene.add(this.overheadKey,this.overheadKey.target),this.sunLight=new P.DirectionalLight(16774368,0),this.sunLight.position.set(0,2,-10),this.scene.add(this.sunLight);let e=(t,a,o,s,n,r)=>{let l=new P.PointLight(t,a,o,1.7);return l.position.set(s,n,r),this.scene.add(l),l};this.holoLight=e(5428479,2,5.6,va.x,Pr+.12,va.z),this.reactorLight=e(8050943,1.8,5.2,-2.5,Q+1.55,1),this.aftWarmLight=e(16769732,3.4,9.2,0,Ae-.38,4.8)}buildShell(){let{m:e}=this,t=[[-3.52,-1.94,-5.3,-.7],[1.94,3.52,-5.3,-.7],[-2.34,-1.04,3.65,5.95],[1.04,2.34,3.65,5.95]];this.add(Br(t,.4,Q-.4),e.floor,0,0,0,{uv:!1}),this.add(Br([[-2.15,2.15,-5.35,-.8]],.35,Ae),e.ceiling,0,0,0,{uv:!1});let a=(y,w,S,M,v)=>{let C=w-y,T=M-S,f=(y+w)*.5,A=(S+M)*.5,x=.38,R=Q-x*.5;this.box(C+.08,x,.06,e.graphite,f,R,S-.02,{uv:!1}),this.box(C+.08,x,.06,e.graphite,f,R,M+.02,{uv:!1}),this.box(.06,x,T-.02,e.graphite,y-.02,R,A,{uv:!1}),this.box(.06,x,T-.02,e.graphite,w+.02,R,A,{uv:!1}),this.box(C+.11,.024,.07,e.titanium,f,Q+.006,S-.02,{uv:!1}),this.box(C+.11,.024,.07,e.titanium,f,Q+.006,M+.02,{uv:!1}),this.box(.07,.024,T-.03,e.titanium,y-.02,Q+.006,A,{uv:!1}),this.box(.07,.024,T-.03,e.titanium,w+.02,Q+.006,A,{uv:!1});for(let G=1;G<=v;G++){let z=S+T*G/(v+1);this.box(C,.065,.075,e.graphite,f,Q-.058,z,{uv:!1}),this.box(C,.022,.042,e.titanium,f,Q-.022,z,{uv:!1})}this.box(C-.04,.012,.016,e.warmDiffuser,f,Q-.04,S+.02,{uv:!1}),this.box(C-.04,.012,.016,e.warmDiffuser,f,Q-.04,M-.02,{uv:!1});let k=new P.Mesh(new P.PlaneGeometry(C,T),e.floorGlass);k.rotation.x=-Math.PI/2,k.position.set(f,Q-.008,A),this.scene.add(k),this.disposables.push(k.geometry)};a(-3.52,-1.94,-5.3,-.7,2),a(1.94,3.52,-5.3,-.7,2),a(-2.34,-1.04,3.65,5.95,1),a(1.04,2.34,3.65,5.95,1),this.box(1.48,.014,8.2,e.graphite,0,Q+.007,3.25);for(let y of[-1,1])this.box(.06,.022,8.2,e.titanium,y*.76,Q+.011,3.25),this.strip(8,.018,"warm",y*.71,Q+.016,3.25,{rx:-Math.PI/2,ry:Math.PI/2});for(let y=-.3;y<=6.9;y+=.9)this.box(1.36,.008,.06,e.wallDark,0,Q+.016,y);let o=4.3,s=4.55,n=-3.075;this.box(o+.24,.242,.14,e.graphite,0,Ae+.119,-5.4,{uv:!1}),this.box(o+.24,.242,.14,e.graphite,0,Ae+.119,-.75,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,-2.2,Ae+.119,n,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,2.2,Ae+.119,n,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Ae-.0215,-5.35,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Ae-.0215,-.8,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,-2.15,Ae-.0215,n,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,2.15,Ae-.0215,n,{uv:!1}),this.box(o-.04,.07,.075,e.graphite,0,Ae+.12,n,{uv:!1}),this.box(o-.04,.026,.04,e.titanium,0,Ae+.078,n,{uv:!1}),this.box(.075,.064,s-.04,e.graphite,0,Ae+.12,n,{uv:!1}),this.box(.04,.022,s-.04,e.titanium,0,Ae+.078,n,{uv:!1});let r=new P.Mesh(new P.PlaneGeometry(o,s),e.glass);r.rotation.x=Math.PI/2,r.position.set(0,Ae+.18,n),this.scene.add(r),this.disposables.push(r.geometry);let[l,c,h,u,d,p]=Ir;this.wallSegment(p,l,[{s0:.18,s1:3.52,y0:Q+.28,y1:Ae-.16,mull:1}],[]),this.wallSegment(l,c,[{s0:.14,s1:5.06,y0:Q+.88,y1:Ae-.14,mull:2}],[]),this.wallSegment(c,h,[{s0:.18,s1:3.52,y0:Q+.28,y1:Ae-.16,mull:1}],[]),this.wallSegment(h,u,[{s0:.22,s1:4.65,y0:Q+.22,y1:Ae-.28,mull:1},{s0:9,s1:12.85,y0:Q+.45,y1:Ae-.28,mull:1}],[.12,4.82,8.85,13.02]),this.wallSegment(u,d,[],[.28,7.32]),this.wallSegment(d,p,[{s0:8.85,s1:13.28,y0:Q+.22,y1:Ae-.28,mull:1}],[.48,4.5,8.68,13.38]);for(let y of[-1,1])this.box(.46,.42,13.5,e.wallLight,y*(sa-.14),Ae-.14,1.25,{rz:y*Math.PI*.25}),this.box(.06,.05,13.5,e.titanium,y*(sa-.36),Ae-.03,1.25),this.add(new P.CylinderGeometry(.036,.036,13.4,12),e.titanium,y*(sa-.28),Ae-.28,1.25,{rx:Math.PI/2}),this.box(.18,.18,13.5,e.graphite,y*(sa-.04),Q+.04,1.25,{rz:-y*Math.PI*.25});for(let y of[-6.95,-5.52,-.62,.55,3.1,5.95]){let w=y<-5.55?6.1:7.52;if(this.box(w,.2,.3,e.wallDark,0,Ae-.1,y),this.box(w-.2,.04,.14,e.titanium,0,Ae-.21,y),y>=-5.55)for(let S of[-1,1])this.box(.46,.13,.32,e.wallDark,S*(sa-.2),Ae-.2,y,{rz:S*Math.PI*.25}),this.box(.44,.032,.14,e.titanium,S*(sa-.24),Ae-.24,y,{rz:S*Math.PI*.25})}let g=(y,w,S,M)=>{this.box(w+.2,.055,S+.2,e.graphite,0,Ae-.025,y),this.box(w,.018,S,M,0,Ae-.058,y,{uv:!1});let v=Math.max(2,Math.round(S/.42));for(let C=1;C<v;C++){let T=y-S/2+S*C/v;this.box(w+.04,.028,.026,e.titanium,0,Ae-.072,T,{uv:!1})}};g(-6.24,2,.88,e.coolDiffuser),g(1.82,2.6,1.75,e.warmDiffuser),g(4.52,2.6,1.85,e.warmDiffuser),g(6.92,2.2,1.05,e.warmDiffuser),this.add(new P.TorusGeometry(1.86,.035,8,48),e.titanium,va.x,Q+.015,va.z,{rx:Math.PI/2});let m=new P.Mesh(new P.TorusGeometry(1.78,.014,6,48),this.flowMat("cyan"));m.rotation.x=Math.PI/2,m.position.set(va.x,Q+.018,va.z),m.geometry.attributes.uv.array.forEach((y,w,S)=>{w%2===0&&(S[w]*=10)}),this.scene.add(m),this.disposables.push(m.geometry)}wallSegment(e,t,a,o){let{m:s}=this,n=t[0]-e[0],r=t[1]-e[1],l=Math.hypot(n,r),c=Math.atan2(-r,n),h=[(e[0]+t[0])/2,(e[1]+t[1])/2],u=Math.sign(Math.sin(c)*(0-h[0])+Math.cos(c)*(-.5-h[1]))||1,d=new P.Group;d.position.set(h[0],0,h[1]),d.rotation.y=c,this.scene.add(d);let p=Q-.4,g=Ae+.35,m=(M,v,C,T)=>{if(v-M<.01||T-C<.01)return;let f=(A,x,R)=>{if(x-A<.01)return;let k=this.add(new P.BoxGeometry(v-M,x-A,Pa),R,(M+v)/2-l/2,(A+x)/2,-u*Pa*.5,{parent:d,uv:!1});kr(k.geometry,(M+v)/2,(A+x)/2,0)};f(C,Math.min(T,Ks),s.wallDark),f(Math.max(C,Ks),T,s.wallLight)},y=(M,v)=>{v-M<.05||this.box(v-M,.055,.05,s.titanium,(M+v)/2-l/2,Ks,u*.02,{parent:d,uv:!1})},w=[...a].sort((M,v)=>M.s0-v.s0),S=0;for(let M of w){m(S,M.s0,p,g),y(S,M.s0),m(M.s0,M.s1,p,M.y0),m(M.s0,M.s1,M.y1,g),S=M.s1;let v=M.s1-M.s0,C=M.y1-M.y0,T=(M.s0+M.s1)/2-l/2,f=(M.y0+M.y1)/2,A=(k,G,z,L,D,F,I)=>this.box(k,G,D,I,z,L,F,{parent:d,uv:!1});A(v+.18,.09,T,M.y0-.03,.14,u*.03,s.titanium),A(v+.18,.09,T,M.y1+.03,.14,u*.03,s.titanium),A(.09,C+.04,T-v/2-.03,f,.14,u*.03,s.titanium),A(.09,C+.04,T+v/2+.03,f,.14,u*.03,s.titanium),A(v+.02,.04,T,M.y0+.015,Pa,-u*Pa*.5,s.graphite),A(v+.02,.04,T,M.y1-.015,Pa,-u*Pa*.5,s.graphite),A(.04,C,T-v/2+.015,f,Pa,-u*Pa*.5,s.graphite),A(.04,C,T+v/2-.015,f,Pa,-u*Pa*.5,s.graphite),M.y0>Q+.4&&A(v+.2,.045,T,M.y0-.075,.16,u*.06,s.wallDark);let x=M.mull??Math.max(0,Math.round(v/2.2)-1);for(let k=1;k<=x;k++){let G=T-v/2+v*k/(x+1);A(.085,C,G,f,.2,-u*.06,s.graphite),A(.04,C,G,f,.05,u*.04,s.titanium)}let R=new P.Mesh(new P.PlaneGeometry(v,C),s.glass);R.position.set(T,f,-u*.14),d.add(R),this.disposables.push(R.geometry)}m(S,l,p,g),y(S,l);for(let M of o){let v=M-l/2,C=(Ae+Q)/2,T=Ae-Q;this.box(.32,T,.16,s.wallDark,v,C,u*.08,{parent:d}),this.box(.1,T-.2,.04,s.titanium,v,C,u*.17,{parent:d,uv:!1}),this.box(.022,.26,.02,s.warmDiffuser,v,Ae-.55,u*.19,{parent:d,uv:!1})}return d}chair(e,t,a=0){let{m:o}=this,s=new P.Group;s.position.set(e,Q,t),s.rotation.y=a,this.scene.add(s),this.add(new P.CylinderGeometry(.36,.4,.055,24),o.graphite,0,.028,0,{parent:s}),this.add(new P.CylinderGeometry(.24,.28,.04,20),o.titanium,0,.072,0,{parent:s}),this.add(new P.CylinderGeometry(.068,.082,.36,14),o.titanium,0,.26,0,{parent:s}),this.box(.34,.07,.36,o.graphite,0,.44,.02,{parent:s,uv:!1}),this.add(oa(.56,.52,.11,.1,.035),o.leather,0,.52,-.02,{parent:s,rx:-Math.PI/2,uv:!1});for(let n of[-1,1])this.add(oa(.1,.48,.13,.04,.025),o.leather,n*.29,.56,0,{parent:s,rx:-Math.PI/2,rz:-n*.18,uv:!1});this.add(oa(.58,.88,.08,.12,.03),o.graphite,0,1.02,.31,{parent:s,rx:-.14,uv:!1}),this.box(.11,.78,.055,o.titanium,0,1.01,.355,{parent:s,rx:-.14,uv:!1}),this.box(.32,.14,.025,o.wallDark,0,.82,.345,{parent:s,rx:-.14,uv:!1});for(let n of[-1,1])this.box(.11,.06,.09,o.titanium,n*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.box(.07,.03,.1,o.graphite,n*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.add(oa(.11,.72,.11,.04,.02),o.leather,n*.28,1.02,.22,{parent:s,rx:-.14,ry:-n*.32,uv:!1});this.add(oa(.46,.8,.09,.09,.03),o.leather,0,1.02,.25,{parent:s,rx:-.14,uv:!1});for(let n of[-1,1])this.add(new P.CylinderGeometry(.016,.016,.2,8),o.titanium,n*.09,1.48,.36,{parent:s,rx:-.12});this.add(oa(.34,.22,.08,.06,.025),o.graphite,0,1.6,.38,{parent:s,rx:-.1,uv:!1}),this.add(oa(.3,.19,.07,.05,.022),o.leather,0,1.6,.35,{parent:s,rx:-.1,uv:!1});for(let n of[-1,1])this.box(.065,.26,.06,o.titanium,n*.35,.62,.15,{parent:s,uv:!1}),this.add(oa(.095,.065,.48,.025,.012),o.graphite,n*.36,.74,0,{parent:s,uv:!1}),this.box(.07,.025,.32,o.leather,n*.36,.78,.05,{parent:s,uv:!1}),n>0?this.add(new P.CylinderGeometry(.015,.02,.1,10),o.graphite,n*.36,.82,-.18,{parent:s,rx:.18}):this.box(.075,.032,.04,o.titanium,n*.36,.8,-.17,{parent:s,uv:!1}),this.box(.024,.008,.06,o.cyanGlow,n*.36,.778,-.12,{parent:s,uv:!1});return s}buildBridge(){let{m:e}=this,t=-8.42;this.box(5.04,.52,.72,e.graphite,0,Q+.26,t-.1,{uv:!1}),this.add(oa(5.16,.38,.94,.08,.03),e.wallDark,0,Q+.68,t,{uv:!1}),this.add(new P.CylinderGeometry(.024,.024,5,12),e.titanium,0,Q+.86,t+.48,{rz:Math.PI/2}),this.box(4.85,.04,.74,e.graphite,0,Q+.89,t+.02,{uv:!1}),this.strip(4.6,.022,"amber",0,Q+.46,t+.468,{ry:0}),this.box(4.96,.048,.42,e.graphite,0,Q+1.44,t-.15,{rx:.14,uv:!1}),this.box(4.96,.022,.042,e.titanium,0,Q+1.468,t+.05,{uv:!1});for(let s of[-2.42,-.78,.78,2.42])this.box(.06,.56,.26,e.graphite,s,Q+1.17,t-.16,{uv:!1}),this.box(.022,.52,.04,e.titanium,s,Q+1.17,t-.02,{uv:!1});let a=yo(384,384,wl,xl),o=yo(448,256,Sl,Cl);this.screens.push(a,o);for(let[s,n,r,l]of[[-1.5,a,.64,.56],[1.5,o,1.12,.56]]){let c=new P.Group;c.position.set(s,Q+1.15,t-.04),c.rotation.x=-.38,this.scene.add(c),this.add(oa(r+.1,l+.09,.11,.04,.018),e.graphite,0,0,-.04,{parent:c,uv:!1}),this.box(r+.05,.022,.07,e.titanium,0,l/2+.036,.02,{parent:c,uv:!1});let h=new P.Mesh(new P.PlaneGeometry(r,l),n.material);h.position.set(0,0,.025),c.add(h),this.disposables.push(h.geometry)}this.box(1.18,.1,.48,e.wallDark,0,Q+.96,t+.06,{rx:.22,uv:!1});for(let s=0;s<6;s++){let n=-.44+s%3*.18,r=t-.04+Math.floor(s/3)*.14;this.box(.09,.022,.06,e.graphite,n,Q+1.02,r,{uv:!1}),this.box(.065,.01,.016,s%3===0?e.amberGlow:e.cyanGlow,n,Q+1.033,r,{uv:!1})}for(let s of[.22,.36])this.box(.022,.18,.032,e.titanium,s,Q+1.09,t+.05,{rx:-.25,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,.08,10),e.graphite,s,Q+1.18,t+.02,{rz:Math.PI/2});this.chair(-1.45,-7.25,0),this.chair(1.45,-7.25,0),this.plaque(Fa.bridge,1.04,.19,0,Ae-.075,Za+.04)}buildHoloTable(){let{m:e}=this,t=new P.Group;t.position.set(va.x,Q,va.z),this.scene.add(t);let a=[[.001,0],[1.06,0],[1.06,.06],[.74,.12],[.52,.24],[.44,.52],[.58,.74],[1.24,.85],[1.52,.9],[1.56,.945],[1.49,.972],[1.44,.955],[.001,.955]];this.add(new P.LatheGeometry(a.map(([M,v])=>new P.Vector2(M,v)),48),e.wallDark,0,0,0,{parent:t});for(let M=0;M<6;M++){let v=M/6*Math.PI*2,C=new P.Group;C.rotation.y=v,t.add(C),this.box(.08,.62,.24,e.titanium,0,.44,.62,{parent:C,rx:.45,uv:!1}),this.box(.04,.12,.16,e.copper,0,.14,.88,{parent:C,uv:!1})}this.add(new P.TorusGeometry(1.52,.036,10,64),e.titanium,0,.96,0,{parent:t,rx:Math.PI/2});let o=new P.Mesh(new P.TorusGeometry(1.45,.015,6,64),this.flowMat("cyan"));o.rotation.x=Math.PI/2,o.position.y=.976,o.geometry.attributes.uv.array.forEach((M,v,C)=>{v%2===0&&(C[v]*=12)}),t.add(o),this.disposables.push(o.geometry);let s=yo(512,512,fl,vl);this.screens.push(s);let n=new P.Mesh(new P.CircleGeometry(1.42,48),s.material);n.rotation.x=-Math.PI/2,n.position.y=.974,t.add(n),this.disposables.push(n.geometry),this.add(new P.CylinderGeometry(.24,.3,.05,28),e.graphite,0,.995,0,{parent:t}),this.add(new P.CylinderGeometry(.18,.2,.02,24),e.titanium,0,1.022,0,{parent:t}),this.add(new P.TorusGeometry(.2,.01,6,36),e.cyanGlow,0,1.032,0,{parent:t,rx:Math.PI/2});let r=go(4577023,.055);this.staticHoloMats.push(r);let l=new P.Mesh(new P.CylinderGeometry(1.3,.22,.26,40,1,!0),r);l.position.y=1.13,t.add(l),this.disposables.push(l.geometry),this.holo=new P.Group,this.holo.position.set(va.x,Pr,va.z),this.holo.rotation.x=.26,this.holo.scale.setScalar(1.06),this.scene.add(this.holo),this.holoRings=new P.Group,this.holoBodies=new P.Group,this.holo.add(this.holoRings,this.holoBodies);let c=new P.MeshBasicMaterial({color:new P.Color(2.2,1.65,.72)});this.holoStar=new P.Mesh(new P.SphereGeometry(.068,20,14),c),this.holo.add(this.holoStar),this.disposables.push(this.holoStar.geometry,c);let h=go(16763248,.32),u=new P.Mesh(new P.SphereGeometry(.12,20,14),h);this.staticHoloMats.push(h),this.holo.add(u),this.disposables.push(u.geometry),this.holoShip=new P.Mesh(new P.ConeGeometry(.032,.1,4),new P.MeshBasicMaterial({color:new P.Color(.48,1.85,2.2)})),this.holoShip.rotation.x=Math.PI/2,this.holo.add(this.holoShip),this.disposables.push(this.holoShip.geometry,this.holoShip.material);let d=new P.MeshBasicMaterial({color:new P.Color(.32,1.15,1.45),transparent:!0,opacity:.65,blending:P.AdditiveBlending,depthWrite:!1}),p=new P.Mesh(new P.TorusGeometry(1.28,.005,4,72),d);p.rotation.x=Math.PI/2,this.holo.add(p),this.disposables.push(p.geometry,d);let g=[];for(let M=0;M<36;M++){let v=M/36*Math.PI*2,C=M%3===0?1.16:1.21;g.push(Math.cos(v)*C,0,Math.sin(v)*C,Math.cos(v)*1.27,0,Math.sin(v)*1.27)}let m=new P.BufferGeometry;m.setAttribute("position",new P.Float32BufferAttribute(g,3));let y=new P.LineBasicMaterial({color:new P.Color(.36,1.25,1.55),transparent:!0,opacity:.62,blending:P.AdditiveBlending,depthWrite:!1}),w=new P.LineSegments(m,y);this.holo.add(w),this.spinners.push({obj:w,axis:"y",rate:.18}),this.disposables.push(m,y);let S=new P.MeshBasicMaterial({color:new P.Color(.45,1.55,1.95),transparent:!0,opacity:.45,blending:P.AdditiveBlending,depthWrite:!1});this.holoSweep=new P.Mesh(new P.TorusGeometry(1.08,.007,4,64),S),this.holoSweep.rotation.x=Math.PI/2,this.holo.add(this.holoSweep),this.disposables.push(this.holoSweep.geometry,S),this.chair(0,-.35,0)}rebuildHolo(e){for(let t of[this.holoRings,this.holoBodies])for(let a of[...t.children])t.remove(a),a.traverse(o=>{o.geometry?.dispose?.(),o.material?.dispose?.()});this.dynamicHoloMats.length=0,this.holoDots.clear();for(let t of e.bodies){let a=new P.Color(t.color).multiplyScalar(1.35),o=[];for(let c=0;c<=64;c++)o.push(new P.Vector3(Math.cos(c/64*Math.PI*2),0,Math.sin(c/64*Math.PI*2)));let s=new P.LineLoop(new P.BufferGeometry().setFromPoints(o),new P.LineBasicMaterial({color:new P.Color(.24,.88,1.15),transparent:!0,opacity:.34,blending:P.AdditiveBlending,depthWrite:!1}));s.layers.set(vo),this.holoRings.add(s);let n=t.category==="dwarf_planet"?.022:.03+Math.min(.028,t.radius/6e5),r=go(t.color,.88),l=new P.Mesh(new P.SphereGeometry(n,14,10),r);if(l.layers.set(vo),this.dynamicHoloMats.push(r),this.holoBodies.add(l),t.rings){let c=new P.Mesh(new P.TorusGeometry(n*1.8,.003,4,24),new P.MeshBasicMaterial({color:a,transparent:!0,opacity:.78,blending:P.AdditiveBlending,depthWrite:!1}));c.rotation.x=Math.PI/2+.4,c.layers.set(vo),l.add(c)}this.holoDots.set(t.id,{ring:s,dot:l})}this.holoSystemKey=e.key}updateHolo(e){if(!e)return;e.key!==this.holoSystemKey&&this.rebuildHolo(e);let t=s=>{let n=Math.max(1.01,e.maxDist/e.minDist),r=Math.log(Math.max(s,e.minDist*.3)/e.minDist)/Math.log(n);return P.MathUtils.clamp(.24+1*r,.1,1.28)};for(let s of e.bodies){let n=this.holoDots.get(s.id);if(!n)continue;let r=t(Math.hypot(s.x,s.z)),l=Math.atan2(s.z,s.x);n.dot.position.set(Math.cos(l)*r,0,Math.sin(l)*r),n.ring.scale.set(r,1,r),n.ring.material.opacity=s.id===e.targetId?.9:.28,n.dot.scale.setScalar(s.id===e.targetId?1.42:1)}let a=t(Math.hypot(e.ship.x,e.ship.z)),o=Math.atan2(e.ship.z,e.ship.x);this.holoShip.position.set(Math.cos(o)*a,.03,Math.sin(o)*a),this.holoShip.rotation.z=-o+Math.PI/2}buildReactor(){let{m:e}=this,t=new P.Group;t.position.set(-3.08,Q,1),this.scene.add(t);let a=Ae-Q;this.add(new P.CylinderGeometry(.76,.84,.36,32),e.wallDark,0,.18,0,{parent:t}),this.add(new P.CylinderGeometry(.62,.76,.12,32),e.titanium,0,.42,0,{parent:t}),this.add(new P.CylinderGeometry(.56,.6,.08,28),e.copper,0,.5,0,{parent:t}),this.add(new P.CylinderGeometry(.82,.76,.34,32),e.wallDark,0,a-.17,0,{parent:t}),this.add(new P.CylinderGeometry(.76,.62,.12,32),e.titanium,0,a-.4,0,{parent:t}),this.add(new P.CylinderGeometry(.6,.56,.08,28),e.copper,0,a-.48,0,{parent:t});for(let p=0;p<4;p++){let g=p/4*Math.PI*2+Math.PI*.25,m=Math.cos(g)*.58,y=Math.sin(g)*.58;this.add(new P.CylinderGeometry(.038,.038,a-.88,10),e.titanium,m,a*.5,y,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.34,y,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.66,y,{parent:t})}for(let p of[-.22,.22])this.add(new P.CylinderGeometry(.055,.055,.75,10),e.titanium,-.45,a-.22,p,{parent:t,rz:Math.PI/2}),this.add(new P.CylinderGeometry(.072,.072,.06,10),e.copper,-.52,a-.22,p,{parent:t,rz:Math.PI/2});let o=new P.Mesh(new P.CylinderGeometry(.5,.5,a-.96,32,1,!0),e.tubeGlass);o.position.y=a*.5,t.add(o),this.disposables.push(o.geometry);let s=ml(),n=new P.Mesh(new P.CylinderGeometry(.18,.18,a-1,20,8,!0),s);n.position.y=a*.5,t.add(n),this.staticHoloMats.push(s),this.disposables.push(n.geometry);let r=go(3847896,.05),l=new P.Mesh(new P.CylinderGeometry(.32,.32,a-1,20,1,!0),r);l.position.y=a*.5,t.add(l),this.staticHoloMats.push(r),this.disposables.push(l.geometry);for(let p=0;p<4;p++){let g=new P.Group;g.position.y=.85+p*.48,t.add(g);let m=new P.Mesh(new P.TorusGeometry(.41,.024,8,32),e.graphite);m.rotation.x=Math.PI/2;let y=new P.Mesh(new P.TorusGeometry(.385,.01,6,32),p%2?e.amberGlow:e.cyanGlow);y.rotation.x=Math.PI/2,g.add(m,y),this.spinners.push({obj:g,axis:"bob",rate:.55+p*.2,base:.85+p*.48,phase:p*1.4}),this.disposables.push(m.geometry,y.geometry)}let c=new P.Group;c.position.set(-3.36,Q,2.8),this.scene.add(c),this.add(oa(1.4,.88,.7,.08,.03),e.wallDark,0,.44,0,{parent:c,ry:Math.PI/2,uv:!1}),this.box(.74,.05,1.38,e.titanium,.04,.9,0,{parent:c,uv:!1});let h=yo(448,256,Ml,bl);this.screens.push(h);let u=new P.Group;u.position.set(-.1,1.54,0),u.rotation.y=Math.PI/2,c.add(u),this.add(oa(1.56,.92,.12,.05,.02),e.graphite,0,0,-.04,{parent:u,uv:!1}),this.box(1.56,.04,.22,e.wallDark,0,.48,.06,{parent:u,uv:!1});let d=new P.Mesh(new P.PlaneGeometry(1.44,.8),h.material);d.position.z=.025,u.add(d),this.disposables.push(d.geometry);for(let p=0;p<6;p++){let g=-.46+p*.18;this.box(.11,.025,.08,e.graphite,.08,.94,g,{parent:c,uv:!1}),this.box(.03,.012,.05,p%2?e.amberGlow:e.cyanGlow,.09,.956,g,{parent:c,uv:!1})}this.strip(1.18,.024,"amber",.365,.56,0,{parent:c,ry:Math.PI/2}),this.plaque(Fa.engineering,1.24,.28,-sa+.03,Ae-.62,2.8,{ry:Math.PI/2})}buildNavTerminal(){let{m:e}=this,t=new P.Group;t.position.set(3.28,Q,.92),this.scene.add(t),this.add(oa(2,.94,.78,.08,.03),e.wallDark,.08,.47,0,{parent:t,ry:-Math.PI/2,uv:!1}),this.box(.84,.05,1.94,e.titanium,.04,.96,0,{parent:t,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,1.88,10),e.titanium,-.39,.96,0,{parent:t,rx:Math.PI/2}),this.strip(1.72,.022,"cyan",-.34,.62,0,{parent:t,ry:-Math.PI/2});let a=yo(448,352,gl,yl);this.screens.push(a);let o=new P.Group;o.position.set(.36,1.86,0),o.rotation.y=-Math.PI/2,t.add(o),this.add(oa(2.16,1.48,.12,.06,.02),e.graphite,0,0,-.04,{parent:o,uv:!1}),this.box(2.18,.05,.24,e.wallDark,0,.76,.08,{parent:o,uv:!1});let s=new P.Mesh(new P.PlaneGeometry(2.02,1.34),a.material);s.position.z=.025,o.add(s),this.disposables.push(s.geometry);for(let l of[-.52,.52])this.box(.06,.42,.06,e.titanium,.36,1.15,l,{parent:t,uv:!1});this.box(.32,.04,.68,e.graphite,-.04,1,-.34,{parent:t,rz:.16,uv:!1}),this.add(new P.CylinderGeometry(.11,.14,.045,20),e.graphite,0,1.01,.48,{parent:t}),this.add(new P.TorusGeometry(.095,.008,6,24),e.cyanGlow,0,1.036,.48,{parent:t,rx:Math.PI/2});let n=go(6211327,.65),r=new P.Mesh(new P.SphereGeometry(.16,18,12),n);r.position.set(0,1.24,.48),t.add(r),this.staticHoloMats.push(n),this.spinners.push({obj:r,axis:"y",rate:.45}),this.disposables.push(r.geometry),this.plaque(Fa.nav,1.18,.25,3.55,Q+2.78,.92,{ry:-Math.PI/2})}buildQuarters(){let{m:e}=this;this.box(1.06,2.38,3.04,e.wallDark,-3.26,Q+1.19,5.75),this.box(1.1,.12,3.1,e.titanium,-3.25,Q+2.42,5.75,{uv:!1}),this.box(1.08,.1,3.08,e.graphite,-3.25,Q+.05,5.75,{uv:!1});for(let o=0;o<2;o++)for(let s of[0,1]){let n=5+o*1.5,r=Q+.66+s*1.1,l=new P.Group;l.position.set(-2.73,r,n),this.scene.add(l),this.box(.018,.72,1.16,e.berthPad,.012,0,0,{parent:l,uv:!1}),this.box(.024,.028,.88,e.warmDiffuser,.024,.32,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,.4,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,-.4,0,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,-.62,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,.62,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,.4,0,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,-.4,0,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,-.62,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,.62,{parent:l,uv:!1}),this.box(.025,.22,.025,e.titanium,.06,-.04,.44,{parent:l,uv:!1}),this.box(.016,.026,.05,s?e.cyanGlow:e.greenGlow,.06,.32,.52,{parent:l,uv:!1});let c=new P.Mesh(new P.PlaneGeometry(1.16,.72),e.podGlass);c.position.set(.042,0,0),c.rotation.y=Math.PI/2,l.add(c),this.disposables.push(c.geometry)}let t=-2.64,a=5.75;for(let o of[-.14,.14])this.add(new P.CylinderGeometry(.016,.016,2.24,8),e.titanium,t,Q+1.18,a+o);for(let o=0;o<6;o++)this.add(new P.CylinderGeometry(.012,.012,.28,8),e.titanium,t,Q+.34+o*.34,a,{rx:Math.PI/2});this.plaque(Fa.quarters,1.24,.26,-2.69,Q+2.48,5.75,{ry:Math.PI/2})}buildGarden(){let{m:e}=this,t=17,a=()=>(t=t*16807%2147483647)/2147483647,o=ul();this.disposables.push(o);let s=3.24,n=5.75,r=Ae-Q-.18;this.box(1.06,.16,2.94,e.wallDark,s,Q+.08,n),this.box(1.02,.18,2.94,e.ceramic,s,Q+r-.09,n);for(let l of[4.32,5.75,7.18])this.box(.08,r,.08,e.titanium,s-.48,Q+r*.5,l,{uv:!1}),this.box(.08,r,.08,e.graphite,s+.46,Q+r*.5,l,{uv:!1});this.add(new P.CylinderGeometry(.022,.022,r-.3,8),e.copper,s-.42,Q+r*.5,n-.06),this.add(new P.CylinderGeometry(.022,.022,r-.3,8),e.titanium,s-.42,Q+r*.5,n+.06);for(let l=0;l<2;l++){let c=5.04+l*1.43,h=new P.Group;h.position.set(s,Q,c),this.scene.add(h);for(let d of[.58,1.62]){this.add(oa(1.26,.22,.88,.04,.015),e.ceramic,0,d,0,{parent:h,ry:Math.PI/2,uv:!1}),this.box(.76,.04,1.16,e.soil,0,d+.122,0,{parent:h,uv:!1});let p=d+.88;this.box(.46,.05,1.22,e.graphite,0,p,0,{parent:h,uv:!1}),this.box(.28,.016,1.14,e.growDiffuser,0,p-.028,0,{parent:h,uv:!1});for(let g=0;g<4;g++){let m=new P.Group;m.position.set((a()-.5)*.34,d+.135,-.44+g*.29+(a()-.5)*.05);let y=.88+a()*.52,w=(g+l)%2===0?e.leaf:e.leaf2;for(let S=0;S<8;S++){let M=new P.Mesh(o,w),v=S/8*Math.PI*2+a()*.45;M.rotation.set(.22+a()*.45,v,0,"YXZ"),M.scale.setScalar(y*(.76+a()*.46)),m.add(M)}h.add(m)}}let u=new P.Mesh(new P.PlaneGeometry(1.32,r-.42),e.glass);u.position.set(-.48,r*.5,0),u.rotation.y=-Math.PI/2,h.add(u),this.disposables.push(u.geometry),this.box(.022,.34,.022,e.titanium,-.51,1.32,l===0?.54:-.54,{parent:h,uv:!1})}this.plaque(Fa.hydro,1.2,.27,sa-.03,Ae-.56,3.62,{ry:-Math.PI/2})}buildRear(){let{m:e}=this,t=ha-.06,a=new P.Group;a.position.set(0,Q+1.18,t),this.scene.add(a),this.add(new P.CylinderGeometry(1.12,1.16,.24,36),e.wallDark,0,0,-.02,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(1,.12,12,40),e.titanium,0,0,-.1,{parent:a}),this.add(new P.CylinderGeometry(.92,.92,.14,32),e.graphite,0,0,-.04,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.84,.84,.08,32),e.wallDark,0,0,-.08,{parent:a,rx:Math.PI/2});for(let o=0;o<8;o++){let s=o/8*Math.PI*2,n=new P.Group;n.rotation.z=s,a.add(n),this.box(.11,.24,.1,e.titanium,0,.88,-.12,{parent:n,uv:!1}),this.box(.06,.12,.08,e.copper,0,.72,-.12,{parent:n,uv:!1})}this.add(new P.TorusGeometry(.34,.032,8,28),e.titanium,0,0,-.16,{parent:a});for(let o=0;o<3;o++){let s=this.box(.045,.66,.03,e.titanium,0,0,-.15,{parent:a,uv:!1});s.rotation.z=o*Math.PI/3}this.add(new P.CylinderGeometry(.14,.16,.08,20),e.graphite,0,0,-.15,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.11,.11,.03,18),e.podGlass,0,0,-.185,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(.84,.012,6,40),e.cyanGlow,0,0,-.11,{parent:a});for(let o of[-1,1]){this.add(new P.CylinderGeometry(.02,.02,.92,10),e.copper,o*1.18,.02,-.18,{parent:a});for(let s of[-.42,.46])this.box(.06,.05,.14,e.graphite,o*1.18,s,-.11,{parent:a,uv:!1})}this.box(.24,.44,.08,e.graphite,1.02,.92,-.06,{parent:a,uv:!1}),this.box(.18,.08,.04,e.titanium,1.02,.78,-.09,{parent:a,uv:!1}),this.airlockLamp=new P.Mesh(new P.BoxGeometry(.14,.09,.035),e.redGlow),this.airlockLamp.position.set(1.02,.98,-.095),a.add(this.airlockLamp),this.disposables.push(this.airlockLamp.geometry),this.plaque(Fa.airlock,1.32,.3,0,Ae-.36,ha-.04,{ry:Math.PI}),this.box(2.1,.028,.42,e.hazardPlate,0,Q+.012,6.45,{uv:!1});for(let o of[-1,1]){let s=o*2.26;this.box(2.18,.14,.56,e.graphite,s,Q+.07,ha-.3,{uv:!1}),this.box(2.18,.18,.56,e.wallDark,s,Q+2.58,ha-.3,{uv:!1});for(let n=0;n<4;n++){let r=o*(1.48+n*.52);this.box(.49,2.34,.52,e.wallDark,r,Q+1.31,ha-.3),this.box(.44,2.22,.03,e.wallLight,r,Q+1.31,ha-.565,{uv:!1});for(let l of[Q+2.24,Q+2.18,Q+.42,Q+.36])this.box(.32,.022,.02,e.graphite,r,l,ha-.582,{uv:!1});this.box(.024,.28,.04,e.titanium,r+o*.14,Q+1.32,ha-.59,{uv:!1}),this.box(.08,.032,.015,e.copper,r-o*.08,Q+1.98,ha-.584,{uv:!1}),this.box(.028,.014,.015,n===0?e.amberGlow:e.cyanGlow,r+o*.14,Q+1.54,ha-.584,{uv:!1})}}}buildDecor(){let{m:e}=this;this.plaque(Fa.vessel,1.12,.26,-sa+.03,Ae-.62,-.05,{ry:Math.PI/2});for(let t of[-1,1])this.box(.14,.1,13.4,e.graphite,t*3.22,Ae-.05,1.25,{uv:!1}),this.strip(13,.02,"warm",t*3.14,Ae-.105,1.25,{rx:Math.PI/2,ry:Math.PI/2})}setStatus(e){Object.assign(this.status,e)}look(e,t){this.helm||this.helmT>.001||(this.yaw-=e,this.pitch=P.MathUtils.clamp(this.pitch-t,-1.35,1.35))}placeAtStart(){this.pos.set(0,3.2),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}placeAtAirlock(){this.pos.set(0,5.6),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}enterHelm(){this.helm||(this.helm=!0,this.yaw=P.MathUtils.euclideanModulo(this.yaw+Math.PI,Math.PI*2)-Math.PI,this.vel.set(0,0))}leaveHelm(){this.helm&&(this.helm=!1,this.pos.set(0,.55),this.yaw=0,this.pitch=Ar)}resolveCollisions(){let e=rl,{x:t,y:a}=this.pos;a=Math.max(Za+e,Math.min(ha-e,a));let o=a>jo?sa:Yo+(sa-Yo)*((a-Za)/(jo-Za));t=Math.max(-o+e,Math.min(o-e,t));for(let s of ll)if(s.type==="circle"){let n=t-s.x,r=a-s.z,l=Math.hypot(n,r),c=s.r+e;if(l<c){let h=l>1e-5?c/l:1;t=l>1e-5?s.x+n*h:s.x+c,a=l>1e-5?s.z+r*h:s.z}}else{let n=Math.max(s.x0,Math.min(s.x1,t)),r=Math.max(s.z0,Math.min(s.z1,a)),l=t-n,c=a-r,h=Math.hypot(l,c);if(h<e)if(h>1e-5)t=n+l/h*e,a=r+c/h*e;else{let u=[t-s.x0,s.x1-t,a-s.z0,s.z1-a],d=u.indexOf(Math.min(...u));d===0?t=s.x0-e:d===1?t=s.x1+e:d===2?a=s.z0-e:a=s.z1+e}}this.pos.set(t,a)}getInteraction(e={}){if(this.helmT>.001&&this.helm)return{id:"stand",label:"Leave the helm",key:"F"};if(this.helmT>.001)return null;let t=-Math.sin(this.yaw),a=-Math.cos(this.yaw),o=null,s=1/0;for(let r of cl){let l=r.x-this.pos.x,c=r.z-this.pos.y,h=Math.hypot(l,c);if(h>r.range)continue;let u=h<.9?1:(l*t+c*a)/h;if(u<.25)continue;let d=h-u*.8;d<s&&(s=d,o=r)}if(!o)return null;let n=o.label;return o.id==="airlock"&&(n=e.landed?"Exit ship (EVA)":"Airlock sealed \u2014 land on a world to go outside"),{id:o.id,label:n,key:o.id==="airlock"&&!e.landed?"":"F"}}update(e,t,a,o={}){if(!o.active)return;this.time+=e;let s=this.helm?1:0;if(this.helmT=P.MathUtils.clamp(this.helmT+(s?1:-1)*e*1.25,0,1),this.helm||this.helmT>0)this.speed=0;else{let l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=l*t+h*a,p=c*t+u*a,g=Math.hypot(d,p);g>1&&(d/=g,p/=g);let m=1-Math.exp(-11*e);this.vel.x+=(d*Ws-this.vel.x)*m,this.vel.y+=(p*Ws-this.vel.y)*m,this.pos.x+=this.vel.x*e,this.pos.y+=this.vel.y*e,this.resolveCollisions(),this.speed=this.vel.length(),this.bobPhase+=this.speed*e*2.3}let r=this.time;this.flow.offset.x=-r*.24;for(let l of this.staticHoloMats)l.uniforms.uTime.value=r;for(let l of this.dynamicHoloMats)l.uniforms.uTime.value=r;for(let l of this.spinners)l.axis==="y"?l.obj.rotation.y=r*l.rate:l.axis==="z"?l.obj.rotation.z=r*l.rate:l.axis==="bob"&&(l.obj.position.y=l.base+Math.sin(r*l.rate+l.phase)*.14);if(this.holoSweep){let l=r*.2%1;this.holoSweep.position.y=Math.sin(l*Math.PI)*.28-.02,this.holoSweep.scale.setScalar(.42+Math.sin(l*Math.PI)*.58)}this.holoStar&&this.holoStar.scale.setScalar(1+Math.sin(r*2.2)*.05),this.airlockLamp&&(this.airlockLamp.material=o.landed?this.m.greenGlow:this.m.redGlow),this.screenClock+=e,this.screenClock>.14&&this.screens.length&&(this.screenClock=0,this.screens[this.screenCursor].redraw(this.status,r),this.screenCursor=(this.screenCursor+1)%this.screens.length)}setSun(e,t,a=1){if(!e||!this.sunLight)return;this.sunLight.position.copy(e).multiplyScalar(12),t&&this.sunLight.color.copy(t);let o=Math.max(0,-e.z),s=Math.abs(e.x),n=Math.max(0,e.y),r=Math.max(0,-e.y),l=P.MathUtils.clamp(o*.98+s*.72+n*.85+r*.45,.08,1);this.sunLight.intensity=P.MathUtils.clamp(a*.52,0,1.85)*l}getEye(e){let t=Math.sin(this.bobPhase)*.028*Math.min(1,this.speed/Ws);e.set(this.pos.x,Q+il+t,this.pos.y);let a=P.MathUtils.smootherstep(this.helmT,0,1);return a>0&&e.lerp(nl,a),e}getQuat(e){let t=P.MathUtils.smootherstep(this.helmT,0,1),a=this.yaw*(1-t),o=P.MathUtils.lerp(this.pitch,Ar,t);return e.setFromEuler(Tl.set(o,a,0,"YXZ"))}get seated(){return this.helm&&this.helmT>.98}syncCamera(e,t,a,o){let s=this.camera;(Math.abs(this._camFov-e)>1e-4||Math.abs(this._camAspect-t)>1e-4)&&(this._camFov=e,this._camAspect=t,s.fov=e,s.aspect=t,s.updateProjectionMatrix()),s.position.copy(a),s.quaternion.copy(o)}renderOpaque(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,n=s.getContext(),r=s.state.buffers.stencil,l=s.autoClear;s.autoClear=!1,r.setLocked(!1),r.setMask(255),s.clear(!0,!0,!0),r.setTest(!0),r.setFunc(n.ALWAYS,1,255),r.setOp(n.KEEP,n.KEEP,n.REPLACE),r.setMask(255),r.setLocked(!0),this.camera.layers.set(Rr),s.render(this.scene,this.camera),r.setLocked(!1),s.autoClear=l}renderTransparent(){let e=this.renderer,t=e.getContext(),a=e.state.buffers.stencil,o=e.autoClear;e.autoClear=!1,a.setLocked(!1),a.setTest(!0),a.setFunc(t.EQUAL,0,255),a.setOp(t.KEEP,t.KEEP,t.KEEP),a.setMask(0),a.setLocked(!0),e.render(this._depthResetScene,this._depthResetCam),a.setLocked(!1),a.setTest(!1),this.camera.layers.set(vo),e.render(this.scene,this.camera),e.autoClear=o}render(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,n=s.autoClear;s.autoClear=!1,s.clearDepth(),this.camera.layers.enableAll(),s.render(this.scene,this.camera),s.autoClear=n}dispose(){this.tex.dispose();for(let t of this.screens)t.texture.dispose(),t.material.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());let a=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let o of a)o.map&&o.map.isCanvasTexture&&o.map.dispose(),o.dispose()});for(let t of this.disposables)t.dispose?.()}},Tl=new P.Euler;var b=globalThis.THREE;function Aa(i){let e=i.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}var Xs=null;function Pl(){if(Xs)return Xs;let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#344a5e"),t.addColorStop(.28,"#7ab8d8"),t.addColorStop(.55,"#1f3446"),t.addColorStop(.82,"#4689a8"),t.addColorStop(1,"#16222d"),e.fillStyle=t,e.fillRect(0,0,256,128);let a=e.createRadialGradient(128,22,6,128,22,118);a.addColorStop(0,"rgba(255,232,196,0.75)"),a.addColorStop(.5,"rgba(210,224,240,0.22)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,80);let o=e.createRadialGradient(128,96,4,128,96,86);o.addColorStop(0,"rgba(92,226,255,0.68)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,48,256,80),e.fillStyle="rgba(8,14,22,0.34)";for(let n=32;n<256;n+=64)e.fillRect(n-3,0,6,128);let s=new b.CanvasTexture(i);return s.colorSpace=b.SRGBColorSpace,s.wrapS=s.wrapT=b.ClampToEdgeWrapping,s.needsUpdate=!0,Xs=s,s}function Al(){let i=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new b.LatheGeometry(i.map(([o,s])=>new b.Vector2(o,s)),32),t=new b.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=i.map(([,,o])=>new b.Color(o));for(let o=0;o<t.count;o++){let s=a[o%i.length];t.setXYZ(o,s.r,s.g,s.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function Rl({width:i,height:e,depth:t=.14,frameW:a=.12,mullionsX:o=0,mullionsY:s=0,frameMat:n,trimMat:r,glassMat:l}){let c=new b.Group,h=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),n);h.position.set(0,e*.5+a*.5,0);let u=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),n);u.position.set(0,-e*.5-a*.5,0);let d=new b.Mesh(new b.BoxGeometry(a,e,t),n);d.position.set(-i*.5-a*.5,0,0);let p=new b.Mesh(new b.BoxGeometry(a,e,t),n);p.position.set(i*.5+a*.5,0,0),c.add(h,u,d,p);let g=t*.4,m=t*.34,y=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,g),r);y.position.set(0,e*.5+a*.28,m);let w=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,g),r);w.position.set(0,-e*.5-a*.28,m);let S=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,g),r);S.position.set(-i*.5-a*.28,0,m);let M=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,g),r);M.position.set(i*.5+a*.28,0,m),c.add(y,w,S,M);let v=new b.Mesh(new b.BoxGeometry(i,e,t*.42),l);v.position.z=-t*.08,c.add(v);let C=Math.max(.055,a*.62);for(let T=1;T<=o;T++){let f=-i*.5+i*T/(o+1),A=new b.Mesh(new b.BoxGeometry(C,e+a*.3,t*.92),n);A.position.set(f,0,t*.08);let x=new b.Mesh(new b.BoxGeometry(C*.48,e,g*.9),r);x.position.set(f,0,m),c.add(A,x)}for(let T=1;T<=s;T++){let f=-e*.5+e*T/(s+1),A=new b.Mesh(new b.BoxGeometry(i+a*.3,C,t*.92),n);A.position.set(0,f,t*.08);let x=new b.Mesh(new b.BoxGeometry(i,C*.48,g*.9),r);x.position.set(0,f,m),c.add(A,x)}return c}function Er(i,e){let t=new b.Group,a={interceptor:2.45,vanguard:2.45,meridian:2.25,atlas:2.05}[i.hull]??2.4,o=.001*a;t.scale.setScalar(o);let s=lo[i.finish]??lo.gunmetal_interceptor,n=Na(i),r=i.hull==="interceptor",l=i.utility==="solar_wings",c=i.wings==="swept"?1.18:.28,h=[],u=[],d=[],p=[],g=[],m=9607065,y=2698805,w=13289147;function S(V,N,J,q,le,X,re,ge=0){let ue=new b.Matrix4().makeRotationZ(ge);ue.scale(new b.Vector3(le,X,re)).setPosition(N,J,q),h.push({matrix:ue,color:V})}let M=new b.Color(s.primaryHex);M.r>.75&&M.g>.75&&M.b>.75&&M.multiplyScalar(.84);let v=new b.MeshPhysicalMaterial({color:M,map:i.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:i.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new b.Vector2(.92,.92),bumpMap:i.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:i.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:r?1.48:.65}),C=new b.MeshStandardMaterial({color:new b.Color(s.secondaryHex).multiplyScalar(.96),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.7,.7),roughnessMap:e.hullPanelRoughness,metalness:.66,roughness:.42,envMapIntensity:r?1.25:.75}),T=new b.MeshStandardMaterial({color:2501686,map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.55,.55),metalness:.68,roughness:.38,envMapIntensity:1.15}),f=new b.MeshStandardMaterial({color:10924222,metalness:.82,roughness:.25,envMapIntensity:1.75}),A=new b.MeshPhysicalMaterial({color:16777215,map:e.fighterSolarMap??e.solarCellMap,normalMap:e.fighterSolarNormal??null,normalScale:new b.Vector2(1.55,1.55),metalness:.44,roughness:.3,clearcoat:.42,clearcoatRoughness:.24,emissive:new b.Color(1054498),emissiveMap:e.fighterSolarMap??e.solarCellMap,emissiveIntensity:.65,envMapIntensity:1.4}),x=new b.MeshPhysicalMaterial({color:594718,metalness:.32,roughness:.04,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,emissive:new b.Color(1989762),emissiveIntensity:.28,envMapIntensity:2}),R=new b.MeshStandardMaterial({color:16745006,emissive:new b.Color(16734738),emissiveIntensity:2.6,roughness:.25,metalness:.1,toneMapped:!1}),k=new b.MeshStandardMaterial({color:9237759,emissive:new b.Color(2675455),emissiveIntensity:2.8,roughness:.2,metalness:.1,toneMapped:!1}),G=new b.MeshStandardMaterial({color:16734789,emissive:new b.Color(16720408),emissiveIntensity:1.9,roughness:.25,metalness:.2,toneMapped:!1}),z=new b.MeshStandardMaterial({color:7400703,emissive:new b.Color(1886463),emissiveIntensity:2.1,roughness:.2,metalness:.2,toneMapped:!1}),L=new b.MeshStandardMaterial({color:new b.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),D=new b.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),F=new b.MeshStandardMaterial({color:m,metalness:.72,roughness:.31,envMapIntensity:1.3}),I=F.clone();I.color.setHex(16777215),I.vertexColors=!0,I.metalness=.58,I.envMapIntensity=1.85;let O=new b.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),K=Pl(),ee=new b.MeshPhysicalMaterial({color:792870,metalness:.25,roughness:.04,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new b.Color(5948652),emissiveMap:K,emissiveIntensity:.48,envMapIntensity:1.75}),ie=new b.MeshStandardMaterial({color:2107184,metalness:.62,roughness:.42,envMapIntensity:.9}),U=new b.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),me=new b.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new b.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65}),B=(V,N,J,q,le=0,X=0,re=0)=>{let ge=Rl({frameMat:ie,trimMat:F,glassMat:ee,...V});return ge.position.set(N,J,q),ge.rotation.set(le,X,re,"YXZ"),t.add(ge),ge},Z=(V,N,J,q,le=2.6,X=.14)=>{let re=new b.Group;re.position.set(N,J,q);let ge=new b.Mesh(new b.BoxGeometry(X*3.1,X*2.5,le*.44),T);ge.position.z=-le*.12,re.add(ge);let ue=new b.Mesh(new b.BoxGeometry(X*2.2,X*.6,le*.48),f);ue.position.set(0,X*1.15,-le*.14),re.add(ue);let De=new b.Group,Ee=new b.Mesh(new b.CylinderGeometry(X*.64,X*.86,le,10).rotateX(Math.PI/2),f);Ee.position.z=-le*.5,De.add(Ee);for(let Mt of[.38,.62,.84]){let Ke=new b.Mesh(new b.CylinderGeometry(X*.96,X*.96,le*.08,10).rotateX(Math.PI/2),T);Ke.position.z=-le*Mt,De.add(Ke)}let Ve=new b.Mesh(new b.TorusGeometry(X*.62,X*.18,6,12),G);Ve.position.z=-le,De.add(Ve),re.add(De),V.add(re),V.updateMatrixWorld(!0);let tt=new b.Vector3(N,J,q-le-.15);if(V!==t){t.updateMatrixWorld(!0),tt.applyMatrix4(V.matrixWorld);let Mt=new b.Matrix4().copy(t.matrixWorld).invert();tt.applyMatrix4(Mt)}return u.push(tt),p.push({mesh:De,restZ:0}),re},te=(V,N,J,q,le=3.2,X=.2)=>{let re=new b.Group;re.position.set(N,J,q);let ge=new b.Mesh(new b.BoxGeometry(X*3.4,X*2.9,le*.48),v);ge.position.z=-le*.1,re.add(ge);let ue=new b.Mesh(new b.BoxGeometry(X*3.8,X*2,le*.18),T);ue.position.z=-le*.35,re.add(ue);let De=new b.Group;for(let Mt of[-1,1]){let Ke=new b.Mesh(new b.BoxGeometry(X*1.1,X*.58,le*.92),f);Ke.position.set(0,Mt*X*.72,-le*.54),De.add(Ke)}let Ee=new b.Mesh(new b.CylinderGeometry(X*.42,X*.48,le*.86,10).rotateX(Math.PI/2),z);Ee.position.z=-le*.52,De.add(Ee);let Ve=new b.Mesh(new b.TorusGeometry(X*.92,X*.2,8,16),T);Ve.position.z=-le*.96,De.add(Ve),re.add(De),V.add(re),V.updateMatrixWorld(!0);let tt=new b.Vector3(N,J,q-le-.18);if(V!==t){t.updateMatrixWorld(!0),tt.applyMatrix4(V.matrixWorld);let Mt=new b.Matrix4().copy(t.matrixWorld).invert();tt.applyMatrix4(Mt)}return d.push(tt),g.push({mesh:De,restZ:0}),re};if(i.hull==="interceptor"){let V=new b.Shape;V.moveTo(-2.05,-.82),V.lineTo(2.05,-.82),V.lineTo(2.45,-.18),V.lineTo(1.75,.78),V.lineTo(1.05,1.05),V.lineTo(-1.05,1.05),V.lineTo(-1.75,.78),V.lineTo(-2.45,-.18),V.closePath();let N=new b.ExtrudeGeometry(V,{depth:7.4,bevelEnabled:!0,bevelThickness:.42,bevelSize:.22,bevelSegments:2});N.translate(0,0,-3.1),Aa(N);let J=new b.Mesh(N,v);J.castShadow=!0,J.receiveShadow=!0,t.add(J);let q=new b.Shape;q.moveTo(-1.82,0),q.lineTo(1.82,0),q.lineTo(1.12,2.35),q.lineTo(.52,4.45),q.lineTo(-.52,4.45),q.lineTo(-1.12,2.35),q.closePath();let le=new b.ExtrudeGeometry(q,{depth:.92,bevelEnabled:!0,bevelThickness:.24,bevelSize:.2,bevelSegments:2});le.rotateX(-Math.PI/2),Aa(le);let X=new b.Mesh(le,v);X.position.set(0,-.64,-3),t.add(X);let re=new b.Shape;re.moveTo(-1.18,0),re.lineTo(1.18,0),re.lineTo(.62,3.65),re.lineTo(-.62,3.65),re.closePath();let ge=new b.ExtrudeGeometry(re,{depth:.34,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});ge.rotateX(-Math.PI/2),Aa(ge);let ue=new b.Mesh(ge,v);ue.position.set(0,.56,-3.55),ue.rotation.x=.17,t.add(ue);let De=new b.Mesh(new b.BoxGeometry(.95,.28,.45),T);De.position.set(0,-.08,-7.45),t.add(De);let Ee=new b.Mesh(new b.BoxGeometry(1.42,.24,4.2),D);Ee.position.set(0,-.82,-5.1),Ee.rotation.x=-.06,t.add(Ee);let Ve=new b.Shape;Ve.moveTo(-1.02,0),Ve.lineTo(1.02,0),Ve.lineTo(.74,3.85),Ve.lineTo(-.74,3.85),Ve.closePath();let tt=new b.ExtrudeGeometry(Ve,{depth:.56,bevelEnabled:!0,bevelThickness:.16,bevelSize:.16,bevelSegments:2});tt.rotateX(-Math.PI/2),Aa(tt);let Mt=new b.Mesh(tt,v);Mt.position.set(0,.92,-.75),t.add(Mt);let Ke=new b.Group;Ke.position.set(0,1.48,-3.35);let Ut=new b.Mesh(new b.BoxGeometry(1.22,.62,2.38),x);Ut.position.set(0,.14,0),Ut.rotation.x=.16,Ke.add(Ut);let He=new b.Mesh(new b.BoxGeometry(1.08,.14,1.38),x);He.position.set(0,.14,-1.52),He.rotation.x=.48,Ke.add(He);let de=[-1.05,-.22,.62,1.18];for(let Ge of de){let bt=Ge<-.5?1.16:1.34,St=new b.Mesh(new b.BoxGeometry(bt,.09,.12),T);St.position.set(0,.44-Math.max(0,-Ge)*.12,Ge),Ke.add(St);let ea=new b.Mesh(new b.BoxGeometry(bt*.94,.04,.05),f);ea.position.set(0,.48-Math.max(0,-Ge)*.12,Ge),Ke.add(ea)}for(let Ge of[-1,1]){let bt=new b.Mesh(new b.BoxGeometry(.11,.14,2.95),T);bt.position.set(Ge*.64,.34,-.35),bt.rotation.x=.14,Ke.add(bt);let St=new b.Mesh(new b.BoxGeometry(.08,.44,2.15),x);St.position.set(Ge*.66,.1,-.15),St.rotation.z=Ge*-.28,Ke.add(St)}let gt=new b.Mesh(new b.BoxGeometry(.08,.12,1.45),T);gt.position.set(0,.2,-1.52),gt.rotation.x=.48,Ke.add(gt),t.add(Ke);let ut=new b.Mesh(new b.BoxGeometry(1.52,.68,2.25),v);ut.position.set(0,1.38,-.65),ut.rotation.x=-.18,t.add(ut);for(let Ge of[-1,1]){let bt=new b.Mesh(new b.BoxGeometry(.1,.05,.62),L);bt.position.set(Ge*.42,1.66,-.62),bt.rotation.x=-.18,t.add(bt);let St=new b.Mesh(new b.BoxGeometry(.14,.06,.45),L);St.position.set(Ge*1.32,1.06,-1.85),t.add(St)}let Ma=new b.Mesh(new b.BoxGeometry(.76,.34,4.6),T);Ma.position.set(0,1.06,2.25),t.add(Ma);for(let Ge=0;Ge<7;Ge++){let bt=.45+Ge*.64,St=new b.Mesh(new b.BoxGeometry(.68,.14,.32),v);St.position.set(0,1.24-Ge*.02,bt),t.add(St);let ea=new b.Mesh(new b.BoxGeometry(.72,.045,.09),f);ea.position.set(0,1.31-Ge*.02,bt+.12),t.add(ea)}for(let Ge of[-1,1]){let bt=new b.Mesh(new b.BoxGeometry(1.38,1.18,4.15),v);bt.position.set(Ge*1.16,.56,2.15),bt.rotation.z=Ge*-.14,t.add(bt);let St=new b.Mesh(new b.BoxGeometry(1.06,.24,3.65),C);St.position.set(Ge*1.18,1.2,2.05),St.rotation.z=Ge*-.14,t.add(St);let ea=new b.Mesh(new b.CylinderGeometry(.98,1.14,1.1,16,1,!1).rotateX(Math.PI/2),T);ea.position.set(Ge*1.12,-.05,4.32),t.add(ea);let Ba=new b.Mesh(new b.TorusGeometry(1.02,.075,8,24),f);Ba.position.set(Ge*1.12,-.05,4.78),t.add(Ba);let eo=new b.Mesh(new b.CylinderGeometry(.54,.64,2.75,12).rotateX(Math.PI/2),T);eo.position.set(Ge*2.42,-.34,3.65),t.add(eo);let to=new b.Mesh(new b.TorusGeometry(.56,.06,6,18),f);to.position.set(Ge*2.42,-.34,5),t.add(to);let Wa=new b.Mesh(new b.BoxGeometry(1.25,.58,5.2),v);Wa.position.set(Ge*1.92,.14,-.35),Wa.rotation.z=Ge*-.34,t.add(Wa);for(let Ka=0;Ka<4;Ka++)S(y,Ge*1.92,.72,-1.6+Ka*1.1,.42,.08,.62,Ge*-.34);let ao=new b.Mesh(new b.BoxGeometry(.36,.44,.85),T);ao.position.set(Ge*.24,-.58,4.95),t.add(ao);let oo=new b.Mesh(new b.BoxGeometry(.24,.3,.1),k);oo.position.set(Ge*.24,-.58,5.4),t.add(oo)}let da=new b.Mesh(new b.BoxGeometry(3.2,.24,7.2),D);da.position.set(0,-.96,.6),t.add(da);for(let Ge of[-1,1])Z(t,Ge*1.78,.22,-3.25,2.85,.15)}else if(i.hull==="vanguard"){let V=new b.Shape;V.moveTo(-2.1,-1),V.lineTo(2.1,-1),V.lineTo(1.5,1.05),V.lineTo(-1.5,1.05),V.closePath();let N=new b.ExtrudeGeometry(V,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});N.translate(0,0,-5.25),Aa(N);let J=new b.Mesh(N,v);J.castShadow=!0,J.receiveShadow=!0,t.add(J);let q=[new b.Vector2(.01,5.2),new b.Vector2(.45,4.55),new b.Vector2(1.12,2.95),new b.Vector2(1.62,1.15),new b.Vector2(1.88,0)],le=new b.LatheGeometry(q.reverse(),24);le.rotateX(-Math.PI/2),le.scale(1.12,.72,1);let X=new b.Mesh(le,v);X.position.set(0,.02,-5.65),X.castShadow=!0,t.add(X);let re=new b.Shape;re.moveTo(-1.52,0),re.lineTo(1.52,0),re.lineTo(1.18,1.45),re.lineTo(-1.18,1.45),re.closePath();let ge=new b.ExtrudeGeometry(re,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});ge.rotateX(-Math.PI/2),Aa(ge);let ue=new b.Mesh(ge,v);ue.position.set(0,1.3,-4.6),ue.rotation.x=.12,t.add(ue),B({width:2.34,height:.96,depth:.16,frameW:.1,mullionsX:2},0,1.04,-6.42,-.54,Math.PI,0);for(let de of[-1,1])B({width:1.86,height:.92,depth:.14,frameW:.1,mullionsX:1},de*1.76,.88,-5.52,-.36,de*(Math.PI*.5+.36),0);let De=new b.Mesh(new b.BoxGeometry(.42,.07,2.3),L);De.position.set(0,.52,-7.85),De.rotation.x=.26,t.add(De),B({width:2.36,height:2.86,depth:.14,frameW:.13,mullionsX:1,mullionsY:1},0,1.44,-2.2,-Math.PI/2,0,0);let Ee=.285;for(let de of[-1,1])B({width:3.16,height:1.06,depth:.14,frameW:.11,mullionsX:1},de*2.02,.54,-2.05,-Ee,de*Math.PI*.5,0),B({width:1.78,height:.94,depth:.14,frameW:.1,mullionsX:1},de*2.02,.58,2.35,-Ee,de*Math.PI*.5,0);let Ve=-1.34,tt=(de,gt,ut,Ma)=>{let da=new b.Mesh(new b.BoxGeometry(de,.24,gt),D);da.position.set(ut,Ve,Ma),t.add(da)};tt(1.16,12.1,0,-.35),tt(4.1,2.75,0,-5.08),tt(4.1,1.85,0,.52),tt(4.1,2.25,0,4.48);for(let de of[-1,1])tt(.32,8.6,de*1.98,.15),B({width:1.12,height:3.12,depth:.16,frameW:.1,mullionsY:2},de*1.22,Ve-.04,-2.06,Math.PI/2,0,0),B({width:1.02,height:1.78,depth:.16,frameW:.09,mullionsY:1},de*1.18,Ve-.04,2.38,Math.PI/2,0,0);let Mt=new b.Mesh(new b.BoxGeometry(1.15,.44,4.8),C);Mt.position.set(0,1.54,2.65),t.add(Mt);let Ke=new b.Mesh(new b.TorusGeometry(.66,.09,8,32),F);Ke.rotation.x=Math.PI/2,Ke.position.set(0,1.82,1.85),t.add(Ke);let Ut=new b.Mesh(new b.CylinderGeometry(.57,.76,.3,24),C);Ut.position.set(0,1.68,1.85),t.add(Ut),S(y,0,0,5.81,3.32,2.14,.12),S(m,0,1.79,4.05,1.08,.095,1.75);let He=new b.TorusGeometry(.23,.052,6,16);for(let de of[-1,1]){S(m,de*1.81,0,5.86,.14,2.68,.16,de*.29),S(w,de*1.52,1.15,5.86,.38,.12,.18),S(y,de*1.05,1.47,2.55,.76,.12,4.6),S(m,de*1.47,1.52,.65,.08,.15,8.25);for(let ut=0;ut<3;ut++)S(ut===1?y:m,de*1.03,1.55,ut*1.62+.85,.72,.08,1.48),S(w,de*.64,1.64,ut*1.62+.85,.07,.11,1.44);for(let ut of[3.2,4.65])S(y,de*.45,1.85,ut,.1,.06,.15),S(w,de*.45,1.89,ut,.055,.035,.065);S(m,de*.85,1.07,5.93,1.54,.065,.18),S(10318664,de*1.54,.33,5.92,.045,1.28,.09),S(m,de*1.46,.33,5.92,.045,1.28,.09);let gt=new b.Mesh(He,F);gt.position.set(de*1.06,.64,5.99),t.add(gt),S(1053207,de*1.06,.64,5.93,.42,.42,.105),S(w,de*.36,1.88,1.85,.065,.085,.74),S(m,0,1.88,1.85+de*.34,.7,.085,.07)}}else if(i.hull==="meridian"){let V=new b.CylinderGeometry(1.85,2.05,8.8,24);V.rotateX(Math.PI/2);let N=new b.Mesh(V,v);N.position.set(0,0,-1.6),N.castShadow=!0,t.add(N);let J=new b.CylinderGeometry(.65,1.85,3.6,24);J.rotateX(-Math.PI/2);let q=new b.Mesh(J,v);q.position.set(0,0,-7.8),t.add(q);let le=new b.Mesh(new b.CylinderGeometry(1.65,1.65,4,16),O);le.rotation.x=Math.PI/2,le.position.set(0,0,4.6),t.add(le);for(let re of[-1,1]){let ge=new b.Mesh(new b.CapsuleGeometry(.78,5.2,8,16),C);ge.rotation.x=Math.PI/2,ge.position.set(re*2.55,-.2,1.2),t.add(ge)}B({width:2.15,height:.92,depth:.16,frameW:.1,mullionsX:2},0,1.15,-6.78,-.42,Math.PI,0);for(let re of[-1,1])B({width:1.72,height:.88,depth:.14,frameW:.09,mullionsX:1},re*1.38,1,-5.82,-.24,re*(Math.PI*.5+.4),0),B({width:3.1,height:1,depth:.14,frameW:.1,mullionsX:1},re*1.72,.82,-2.9,-.42,re*Math.PI*.5,0),B({width:1.65,height:.88,depth:.14,frameW:.09,mullionsX:1},re*1.78,.82,.85,-.42,re*Math.PI*.5,0);B({width:2.15,height:2.95,depth:.14,frameW:.12,mullionsX:1,mullionsY:1},0,1.94,-2.95,-Math.PI/2,0,0);let X=(re,ge,ue,De)=>{let Ee=new b.Mesh(new b.BoxGeometry(re,.24,ge),D);Ee.position.set(ue,-1.94,De),t.add(Ee)};X(.92,10.6,0,-1),X(3.4,2,0,-5.3),X(3.4,1.4,0,-.5),X(3.4,2.1,0,3.25);for(let re of[-1,1])B({width:.98,height:2.85,depth:.16,frameW:.09,mullionsY:2},re*1.02,-1.98,-2.85,Math.PI/2,0,0),B({width:.88,height:1.65,depth:.16,frameW:.08,mullionsY:1},re*.98,-1.98,1.15,Math.PI/2,0,0)}else{let V=new b.CylinderGeometry(2.8,3.25,9.6,8);V.rotateX(Math.PI/2);let N=new b.Mesh(V,v);N.castShadow=!0,t.add(N);let J=new b.Mesh(new b.CylinderGeometry(1.65,2.8,3.2,8),C);J.rotation.x=-Math.PI/2,J.position.set(0,.1,-6.3),t.add(J);for(let X of[-1,1]){let re=new b.Mesh(new b.BoxGeometry(1.5,2.2,7.6),v);re.position.set(X*3.35,-.35,.6),t.add(re);let ge=new b.Mesh(new b.BoxGeometry(1.56,.34,4.2),L);ge.position.set(X*3.35,.45,.2),t.add(ge)}B({width:2.65,height:1.08,depth:.18,frameW:.12,mullionsX:2},0,1.68,-5.85,-.38,Math.PI,0);for(let X of[-1,1])B({width:1.95,height:1,depth:.15,frameW:.1,mullionsX:1},X*1.72,1.48,-4.9,-.2,X*(Math.PI*.5+.38),0),B({width:3.25,height:1.18,depth:.15,frameW:.11,mullionsX:1},X*2.1,1.92,-2,-.72,X*Math.PI*.5,0),B({width:1.8,height:1.02,depth:.15,frameW:.1,mullionsX:1},X*2.22,1.92,2,-.72,X*Math.PI*.5,0);let q=new b.Mesh(new b.BoxGeometry(2.74,.24,3.38),C);q.position.set(0,2.94,-1.9),t.add(q),B({width:2.45,height:3.1,depth:.15,frameW:.13,mullionsX:1,mullionsY:1},0,3.07,-1.9,-Math.PI/2,0,0);let le=(X,re,ge,ue)=>{let De=new b.Mesh(new b.BoxGeometry(X,.3,re),D);De.position.set(ge,-2.74,ue),t.add(De)};le(1.3,8.8,0,.1),le(4.8,1.6,0,-3.9),le(4.8,1.4,0,.55),le(4.8,1.8,0,3.8);for(let X of[-1,1])B({width:1.28,height:2.85,depth:.18,frameW:.11,mullionsY:2},X*1.38,-2.82,-1.7,Math.PI/2,0,0),B({width:1.15,height:1.68,depth:.18,frameW:.1,mullionsY:1},X*1.32,-2.82,2.1,Math.PI/2,0,0)}let ae=i.hull==="atlas"?3.8:i.hull==="meridian"?2.3:i.hull==="interceptor"?2.15:2.05,he=ae+(i.hull==="meridian"?1.28:.55);if(i.wings==="bent_foils"){let N=new b.Shape;N.moveTo(0,-1.85),N.lineTo(2.85,-.85),N.lineTo(2.85,1.95),N.lineTo(0,2.95),N.closePath();let J=new b.ExtrudeGeometry(N,{depth:.44,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});J.rotateX(Math.PI/2),Aa(J);let q=ue=>{let De=[[-2.35,.05],[-4.25,1.65],[-5.65,4.35],[-4.75,4.52],[1.15,3.65],[2.75,1.75],[2.15,.05]],Ee=[[-1.88,.36],[-3.68,1.72],[-4.96,4.02],[-4.46,4.14],[.82,3.32],[2.28,1.68],[1.72,.36]],Ve=gt=>{let ut=gt.map(([Ma,da])=>new b.Vector2(Ma,da*ue));return ue<0?ut.reverse():ut},tt=new b.Shape(Ve(De)),Mt=new b.Path(Ve(Ee).reverse());tt.holes.push(Mt);let Ke=new b.ExtrudeGeometry(tt,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.055,bevelSegments:2});Ke.translate(0,0,-.12),Ke.rotateY(-Math.PI/2),Aa(Ke);let Ut=new b.Shape(Ve(Ee)),He=new b.ExtrudeGeometry(Ut,{depth:.1,bevelEnabled:!1});He.translate(0,0,-.05),He.rotateY(-Math.PI/2);let de=He.attributes.uv;for(let gt=0;gt<de.count;gt++)de.setXY(gt,de.getX(gt)/4.2,de.getY(gt)/4.2);return{frameGeo:Ke,solarGeo:He}},le=q(1),X=q(-1),re=.46,ge=.24;for(let ue of[-1,1]){let De=ue*(ae-.15),Ee=De+ue*2.85,Ve=new b.Mesh(J,v);Ve.scale.x=ue,Ve.position.set(De,.22,.35),t.add(Ve);let tt=new b.Mesh(new b.BoxGeometry(2.85*.92,.62,.56),C);tt.position.set(De+ue*2.85*.5,0,.72),t.add(tt);let Mt=new b.Mesh(new b.BoxGeometry(2.85*.96,.12,.16),f);Mt.position.set(De+ue*2.85*.5,.34,.28),t.add(Mt);let Ke=new b.Mesh(new b.BoxGeometry(1.38,.38,.32),T);Ke.position.set(De+ue*1.18,-.02,3.12),Ke.rotation.y=ue*.32,t.add(Ke);for(let He=-2;He<=2;He++){let de=new b.Mesh(new b.BoxGeometry(.13,.24,.12),R);de.position.set(He*.23,0,.14),Ke.add(de)}let Ut=new b.Mesh(new b.CylinderGeometry(.56,.58,3.25,12).rotateX(Math.PI/2),T);Ut.position.set(Ee,0,.85),t.add(Ut);for(let He of[-.55,.85,2.25]){let de=new b.Mesh(new b.TorusGeometry(.6,.075,6,16),f);de.position.set(Ee,0,He),t.add(de)}te(t,Ee+ue*.12,0,-.82,3.35,.21);for(let He of[1,-1]){let de=new b.Group;de.position.set(Ee+ue*.06,He*.14,.65),de.rotation.order="YZX",de.rotation.y=ue*ge,de.rotation.z=ue*He*re;let{frameGeo:gt,solarGeo:ut}=He>0?le:X,Ma=new b.Mesh(gt,f),da=new b.Mesh(ut,A);de.add(Ma,da);let Ge=new b.Mesh(new b.BoxGeometry(.28,4.45,.22),T);Ge.position.set(0,He*2.1,-1.65),Ge.rotation.x=He*.72,de.add(Ge);let bt=new b.Mesh(new b.BoxGeometry(.26,3.7,.2),T);bt.position.set(0,He*1.95,.55),bt.rotation.x=He*-.44,de.add(bt);let St=new b.Mesh(new b.BoxGeometry(.3,.22,5.2),f);St.position.set(0,He*1.75,-.95),de.add(St);let ea=new b.Mesh(new b.BoxGeometry(.26,.42,4.15),v);if(ea.position.set(ue*.24,He*2.55,-2.55),ea.rotation.x=He*.54,de.add(ea),t.add(de),He>0)Z(de,0,He*3.92,-4.45,1.85,.11);else{let Ba=new b.Mesh(new b.CylinderGeometry(.055,.11,1.85,8).rotateX(Math.PI/2),f);Ba.position.set(0,He*3.92,-5.3),de.add(Ba)}}}}else if(i.wings==="delta"){let V=l?.78:5.4,N=new b.Shape;N.moveTo(0,-4.4),N.lineTo(V,1.8),N.lineTo(V,3.8),N.lineTo(0,4.1),N.closePath();let J=new b.ExtrudeGeometry(N,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});J.rotateX(Math.PI/2),Aa(J);for(let q of[-1,1]){let le=q*(ae-.35),X=new b.Mesh(J,v);X.scale.x=q,X.position.set(le,-.32,.35),X.castShadow=!0,t.add(X);let re=l?q*(ae-.48):le+q*(V-.08),ge=new b.Mesh(new b.BoxGeometry(.2,2.15,2.35),C);if(ge.position.set(re+q*.2,l?1.32:.62,3.15),ge.rotation.z=q*(l?-.42:-.22),t.add(ge),l){S(w,re+q*.64,2.31,3.15,.21,.07,2.36,ge.rotation.z),S(m,ge.position.x,1.32,4.35,.22,2.15,.08,ge.rotation.z);continue}let ue=new b.Mesh(new b.BoxGeometry(.24,.36,2.2),L);ue.position.set(re+q*.36,1.38,3.15),ue.rotation.z=q*-.22,t.add(ue)}}else if(i.wings==="swept"){let N=new b.Shape;N.moveTo(0,-2),N.lineTo(6.4,1.6),N.lineTo(6.4-.2,2.9),N.lineTo(0,1.2),N.closePath();let J=new b.ExtrudeGeometry(N,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});J.rotateX(Math.PI/2),Aa(J);for(let q of[-1,1]){let le=new b.Mesh(J,v);le.scale.x=q,le.position.set(q*(ae-.25),-.24,.6),t.add(le);let X=new b.Mesh(new b.BoxGeometry(2.1,.14,.9),L);X.position.set(q*(ae+.5),-.1,-4.1),X.rotation.y=q*-.35,t.add(X)}for(let q of[-1,1]){let le=new b.Mesh(new b.BoxGeometry(.18,2.8,2.4),C);le.position.set(q*1.45,1.65,3.8),le.rotation.z=q*-.45,t.add(le)}}else for(let V of[-1,1]){let N=new b.Mesh(new b.BoxGeometry(1.1,.42,7.2),C);N.position.set(V*(ae+.35),-.5,1),t.add(N);let J=new b.Mesh(new b.CylinderGeometry(.32,.42,4.4,12),L);J.rotation.x=Math.PI/2,J.position.set(V*(ae+.95),-.5,1.4),t.add(J)}if(u.length===0)for(let V of[-1,1])Z(t,V*(ae+.2),-.1,-3.1,2.5,.14);if(d.length===0)for(let V of[-1,1])te(t,V*(ae+1.05),-.35,-1.8,2.8,.19);let Pe=[],Le=[],fe=Al(),Se=i.hull==="meridian"?6.4:i.hull==="atlas"?4.7:r?3.65:5.65,rt=r?[{pos:[-1.12,-.05,Se],scale:1.06},{pos:[1.12,-.05,Se],scale:1.06},{pos:[-2.42,-.34,Se+.55],scale:.54},{pos:[2.42,-.34,Se+.55],scale:.54}]:(i.engine==="methalox"?[[0,.52,Se],[-1.25,-.45,Se],[1.25,-.45,Se]]:i.engine==="nerva"?[[0,0,Se]]:[[-1.35,0,Se],[1.35,0,Se]]).map(V=>({pos:V,scale:i.engine==="nerva"?1.45:i.engine==="vasimr"?1.05:.92})),yt=new b.BoxGeometry(1,1,1);yt.translate(0,0,.5);let Qe=[];for(let{pos:[V,N,J],scale:q}of rt){let le=2.15*q;Qe.push([V,N,J+le]);let X=new b.Group;X.position.set(V,N,J);let re=new b.Mesh(fe,I);re.scale.setScalar(q),re.castShadow=!0,re.receiveShadow=!0,X.add(re);let ge=new b.Mesh(new b.TorusGeometry(.54*q,.046*Math.max(.7,q),6,24),F);ge.position.z=.94*q,X.add(ge);let ue=new b.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new b.Color(n.plumeColorCore),emissiveIntensity:r?1.35:0,toneMapped:!1});Le.push(ue);let De=new b.Mesh(new b.CircleGeometry(.52*q,20),ue);if(De.position.z=r?1.55*q:.55*q,X.add(De),r){let tt=new b.Mesh(new b.TorusGeometry(.66*q,.065*q,6,20),k);tt.position.z=1.92*q,X.add(tt)}let Ee=Gi(n.plumeColorCore,n.plumeColorOuter,Pe.length);Pe.push(Ee);let Ve=new b.Mesh(yt,Ee);Ve.position.z=le,Ve.scale.setScalar(q),Ve.frustumCulled=!1,Ve.renderOrder=800,X.add(Ve),t.add(X)}let Fe=new b.PointLight(new b.Color(n.plumeColorOuter),0,.036*a,0);if(Fe.position.set(0,-.4,Se+6.5),t.add(Fe),i.utility==="weapons_array")for(let V of[-1,1]){let N=new b.Mesh(new b.BoxGeometry(.36,.32,2.35),T);N.position.set(V*1.48,1.18,.85),t.add(N);let J=new b.Mesh(new b.BoxGeometry(.14,.1,1.65),z);J.position.set(V*1.48,1.35,.85),t.add(J)}else if(l){let V=new b.BoxGeometry(5.35,.068,2.35);for(let N of[-1,1]){S(y,N*(he-.2),c,1.52,.16,.18,3.72);for(let J of[-.12,3.16]){S(m,N*(he-.8),c,J,1.8,.14,.14),S(y,N*(he-.42),c,J,.25,.3,.37);let q=new b.Mesh(V,U);q.position.set(N*(he+2.675),c,J),q.rotation.z=J>0?-N*.064:0,J>0&&(q.position.y-=.17),t.add(q)}}}else if(i.utility==="deep_dish"){let V=new b.Mesh(new b.CylinderGeometry(.14,.2,1.8,10),F);V.position.set(0,2.15,2.6),t.add(V);let N=[new b.Vector2(.01,0),new b.Vector2(.5,.1),new b.Vector2(1.15,.35),new b.Vector2(1.65,.78)],J=new b.LatheGeometry(N,24),q=new b.Mesh(J,O);q.position.set(0,2.85,2.6),q.rotation.x=-.55,t.add(q)}else if(i.utility==="radiators")for(let V of[-1,1]){let N=new b.Mesh(new b.BoxGeometry(3.4,.12,4.6),me);N.position.set(V*(ae+1.4),1.35,2.6),N.rotation.z=V*.42,t.add(N)}else if(i.utility==="aux_tanks")for(let V of[-1,1]){let N=new b.Mesh(new b.CapsuleGeometry(.72,4.6,8,16),O);N.rotation.x=Math.PI/2,N.position.set(V*(ae+.55),.65,1.8),t.add(N)}if(h.length){let V=new b.InstancedMesh(new b.BoxGeometry,new b.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),h.length);h.forEach(({matrix:N,color:J},q)=>{V.setMatrixAt(q,N),V.setColorAt(q,new b.Color(J))}),t.add(V)}let dt=[],We={interceptor:{bellyY:-.98,frontX:.76,frontZ:-3.35,frontFold:-1,rearX:1.18,rearZ:2.95},vanguard:{bellyY:-1.38,frontX:.76,frontZ:-5.1,frontFold:1,rearX:1.35,rearZ:3.65},meridian:{bellyY:-1.85,frontX:.76,frontZ:-4.7,frontFold:1,rearX:1.35,rearZ:3.35},atlas:{bellyY:-2.75,frontX:1.45,frontZ:-3.9,frontFold:-1,rearX:1.95,rearZ:3.7}}[i.hull]??{bellyY:-1.38,frontX:.76,frontZ:-5.1,frontFold:1,rearX:1.35,rearZ:3.65},Jt=i.gear==="crater_legs"?3.2:i.gear==="hydraulic_skids"?2.5:2.8,Ht=i.wings==="bent_foils"?Math.max(Jt,4.92+We.bellyY):Jt,Yt=[[-We.frontX,We.bellyY,We.frontZ,0,We.frontFold],[We.frontX,We.bellyY,We.frontZ,0,We.frontFold],[-We.rearX,We.bellyY,We.rearZ,-.22,1],[We.rearX,We.bellyY,We.rearZ,.22,1]],E=i.gear==="hydraulic_skids"?.09:.11;for(let[V,N,J,q,le]of Yt){let X=Ht/Math.cos(Math.abs(q)),re=new b.Group;re.position.set(V,N,J);let ge=new b.Mesh(new b.CylinderGeometry(.14,.11,X,10),F);ge.position.y=-X*.5,re.add(ge);let ue=new b.Mesh(new b.CylinderGeometry(.19,.19,X*.45,10),C);if(ue.position.y=-X*.25,re.add(ue),i.gear==="hydraulic_skids"){let Ee=new b.Mesh(new b.BoxGeometry(.45,.18,2.2),C);Ee.position.y=-X,Ee.rotation.z=-q,re.add(Ee)}else{let Ee=i.gear==="crater_legs"?.72:.48,Ve=new b.Mesh(new b.CylinderGeometry(Ee*.65,Ee,.22,12),C);Ve.position.y=-X,Ve.rotation.z=-q,re.add(Ve)}t.add(re);let De=new b.Vector3(Math.sign(V),0,Math.sign(J)*.3).normalize();dt.push({group:re,side:De,baseAngle:q,foldAngle:le*.55})}let Ze=new b.SphereGeometry(.14,8,8),Me=new b.Mesh(Ze,new b.MeshBasicMaterial({color:16726832,toneMapped:!1}));i.wings==="bent_foils"?Me.position.set(-(ae+2.75),.56,.55):l?Me.position.set(-he-.14,c,-1.26):Me.position.set(-(ae+1.2),.2,-1.2),t.add(Me);let et=new b.Mesh(Ze,new b.MeshBasicMaterial({color:3458905,toneMapped:!1}));et.position.copy(Me.position),et.position.x*=-1,t.add(et);let Ce=[],j=new b.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:b.AdditiveBlending,depthWrite:!1,toneMapped:!1}),oe=new b.ConeGeometry(.24,1.8,8,1,!0);oe.translate(0,.9,0);let _e=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[ae+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(ae+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let V of _e){let N=new b.Mesh(oe,j);N.position.set(...V.pos),N.rotation.set(...V.rot),N.visible=!1,t.add(N),Ce.push({mesh:N,axis:V.axis})}let ot=Fi(),ft=new b.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);ft.rotateX(-Math.PI/2),ft.scale(1.38,.62,1.78);let vt=new b.Mesh(ft,ot);vt.position.set(0,-.15,-1.2),vt.renderOrder=801,t.add(vt);let Lt=document.createElement("canvas");Lt.width=128,Lt.height=128;let wt=Lt.getContext("2d"),$t=wt.createRadialGradient(64,64,8,64,64,62);$t.addColorStop(0,"rgba(0,0,0,0.68)"),$t.addColorStop(.55,"rgba(0,0,0,0.32)"),$t.addColorStop(1,"rgba(0,0,0,0)"),wt.fillStyle=$t,wt.fillRect(0,0,128,128);let xt=new b.CanvasTexture(Lt),ra=new b.Mesh(new b.CircleGeometry(7.5,24),new b.MeshBasicMaterial({map:xt,transparent:!0,depthWrite:!1,opacity:0}));ra.rotation.x=-Math.PI/2,ra.position.y=-4.2,t.add(ra),t.traverse(V=>{let N=V;N.isMesh&&!N.material.transparent&&(N.castShadow=!0,N.receiveShadow=!0)});let Rt=(-We.bellyY+Ht+E)*o;return{root:t,plumeMaterials:Pe,engineAftZ:Se,nozzleOffsets:Qe,throatMaterials:Le,entryPlasmaMaterial:ot,gearPivots:dt,rcsCones:Ce,engineLight:Fe,contactShadow:ra,shipScaleKm:o,hullScale:a,gearFootOffsetKm:Rt,isInterceptor:r,weaponMounts:{laserMuzzles:u,plasmaMuzzles:d,laserBarrels:p,plasmaBarrels:g},dispose:()=>{xt.dispose(),t.traverse(V=>{V.isInstancedMesh&&V.dispose(),V.geometry&&V.geometry.dispose();let N=V.material;Array.isArray(N)?N.forEach(J=>J.dispose()):N&&N.dispose()})}}}function kl(i,e){let t=Math.floor(i.sampleRate*e),a=i.createBuffer(2,t,i.sampleRate);for(let o=0;o<2;o++){let s=a.getChannelData(o),n=0;for(let r=0;r<t;r++){let l=r/t;n+=(Math.random()*2-1-n)*(.9-.7*l),s[r]=n*Math.pow(1-l,3)}}return a}var Qo=class{ctx=null;masterGain=null;noiseBuffer=null;hyperBus=null;hyperSub=null;hyperAirFilter=null;hyperAirGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let o=t.sampleRate*2,s=t.createBuffer(1,o,t.sampleRate),n=s.getChannelData(0),r=0,l=0,c=0;for(let K=0;K<o;K++){let ee=Math.random()*2-1;r=.997*r+ee*.029,l=.985*l+ee*.032,c=.95*c+ee*.048,n[K]=(r+l+c+ee*.06)*1.4}let h=t.createBufferSource();h.buffer=s,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let g=t.createGain();g.gain.value=.16,h.connect(u),p.connect(g),g.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let m=t.createBufferSource();m.buffer=s,m.loop=!0;let y=t.createBiquadFilter();y.type="bandpass",y.frequency.value=320,y.Q.value=1.2;let w=t.createGain();w.gain.value=0,m.connect(y),y.connect(w),w.connect(a),m.start(),this.noiseBuffer=s;let S=t.createGain();S.gain.value=.9;let M=t.createDynamicsCompressor();M.threshold.value=-20,M.knee.value=12,M.ratio.value=4,M.attack.value=.01,M.release.value=.4,S.connect(M),M.connect(a);let v=t.createConvolver();v.buffer=kl(t,2.6);let C=t.createGain();C.gain.value=.3;let T=t.createGain();T.gain.value=.7,M.connect(C),C.connect(v),v.connect(T),T.connect(a),this.hyperBus=S;let f=t.createGain();f.gain.value=0,f.connect(S);let A=t.createBiquadFilter();A.type="lowpass",A.frequency.value=220,A.Q.value=1.1,A.connect(f);let x=t.createOscillator();x.type="sine",x.frequency.value=.31;let R=t.createGain();R.gain.value=60,x.connect(R),R.connect(A.frequency);let k=t.createOscillator();k.type="sawtooth",k.frequency.value=112,k.detune.value=-6;let G=t.createOscillator();G.type="sawtooth",G.frequency.value=168,G.detune.value=6;let z=t.createGain();z.gain.value=.45,k.connect(z),G.connect(z),z.connect(A);let L=t.createOscillator();L.type="sine",L.frequency.value=56;let D=t.createGain();D.gain.value=.5,L.connect(D),D.connect(f);let F=t.createBufferSource();F.buffer=s,F.loop=!0;let I=t.createBiquadFilter();I.type="bandpass",I.frequency.value=700,I.Q.value=.9;let O=t.createGain();O.gain.value=0,F.connect(I),I.connect(O),O.connect(f),k.start(),G.start(),L.start(),x.start(),F.start(),this.hyperAirFilter=I,this.hyperAirGain=O,this.hyperSub=L,this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=w,this.aeroFilter=y,this.hyperGain=f,this.hyperOscA=k,this.hyperOscB=G,this.hyperFilter=A,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,o,s=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&o&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!o||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter&&this.hyperAirFilter&&this.hyperAirGain){let d=Math.max(0,Math.min(1,s));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.22:0,n,.09);let p=84+d*124;this.hyperOscA.frequency.setTargetAtTime(p,n,.12),this.hyperOscB.frequency.setTargetAtTime(p*1.5,n,.12),this.hyperSub&&this.hyperSub.frequency.setTargetAtTime(p*.5,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12),this.hyperAirFilter.frequency.setTargetAtTime(700+d*2600,n,.15),this.hyperAirGain.gain.setTargetAtTime(d*.5,n,.15)}}playHyperJump(e,{jump:t=!1,factor:a=1}={}){!this.initialized||!this.ctx||!this.hyperBus||this.muted||(e?this.scheduleHyperSpoolUp(t):this.scheduleHyperDropOut(a))}scheduleHyperSpoolUp(e){let t=this.ctx.currentTime+.01,a=e?2.2:1.5;if(this.scheduleToneSweep(t,{type:"sawtooth",from:58,to:300,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.16,attack:.25,detune:-8}),this.scheduleToneSweep(t,{type:"sawtooth",from:87,to:450,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.12,attack:.3,detune:8}),this.scheduleNoiseSweep(t,{type:"bandpass",from:300,to:4200,dur:a,q:1.1,peak:.2,attack:a*.8}),this.scheduleToneSweep(t,{type:"sine",from:96,to:36,dur:.9,lpFrom:400,lpTo:200,q:.7,peak:.42,attack:.03}),e){let o=t+a-.05;this.scheduleToneSweep(o,{type:"sine",from:52,to:26,dur:1.8,lpFrom:300,lpTo:120,q:.7,peak:.55,attack:.02}),this.scheduleNoiseSweep(o,{type:"lowpass",from:2200,to:300,dur:.9,q:.7,peak:.3,attack:.02})}}scheduleHyperDropOut(e=1){let t=this.ctx.currentTime+.01,a=Math.max(.25,Math.min(1,e)),o=.8+a*.65,s=84+a*124,n=42;this.scheduleToneSweep(t,{type:"sawtooth",from:s,to:n,dur:o,lpFrom:320+a*1100,lpTo:110,q:2.2,peak:.16,attack:.08,sustain:.62,sustainLevel:.58,detune:-6}),this.scheduleToneSweep(t,{type:"sawtooth",from:s*1.5,to:n*1.5,dur:o*.96,lpFrom:400+a*1300,lpTo:130,q:2.2,peak:.11,attack:.08,sustain:.62,sustainLevel:.55,detune:6}),this.scheduleToneSweep(t,{type:"triangle",from:s*2,to:n*2,dur:o*.91,lpFrom:500+a*1600,lpTo:160,q:2.6,peak:.085,attack:.09,sustain:.58,sustainLevel:.5}),this.scheduleToneSweep(t,{type:"sine",from:s*.5,to:32,dur:o,lpFrom:280,lpTo:75,q:.7,peak:.17,attack:.12,sustain:.62,sustainLevel:.5}),this.scheduleNoiseSweep(t,{type:"bandpass",from:700+a*2600,to:210,dur:o*.93,q:.9,peak:.11,attack:.08,sustain:.55,sustainLevel:.45})}createSweepGain(e,t,{peak:a,attack:o,sustain:s=0,sustainLevel:n=.55}){let r=this.ctx.createGain();return r.gain.setValueAtTime(1e-4,e),s>0&&t*s>o?(r.gain.linearRampToValueAtTime(a,e+o),r.gain.linearRampToValueAtTime(a*n,e+t*s)):r.gain.exponentialRampToValueAtTime(a,e+o),r.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(this.hyperBus),r}scheduleToneSweep(e,{type:t,from:a,to:o,dur:s,lpFrom:n,lpTo:r,q:l,peak:c,attack:h,sustain:u=0,sustainLevel:d=.55,detune:p=0}){let g=this.ctx,m=g.createOscillator();m.type=t,m.frequency.setValueAtTime(a,e),m.frequency.exponentialRampToValueAtTime(o,e+s),m.detune.value=p;let y=g.createBiquadFilter();y.type="lowpass",y.Q.value=l,y.frequency.setValueAtTime(n,e),y.frequency.exponentialRampToValueAtTime(r,e+s);let w=this.createSweepGain(e,s,{peak:c,attack:h,sustain:u,sustainLevel:d});m.connect(y),y.connect(w),m.start(e),m.stop(e+s+.05)}scheduleNoiseSweep(e,{type:t,from:a,to:o,dur:s,q:n,peak:r,attack:l,sustain:c=0,sustainLevel:h=.55}){let u=this.ctx,d=u.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;let p=u.createBiquadFilter();p.type=t,p.Q.value=n,p.frequency.setValueAtTime(a,e),p.frequency.exponentialRampToValueAtTime(o,e+s);let g=this.createSweepGain(e,s,{peak:r,attack:l,sustain:c,sustainLevel:h});d.connect(p),p.connect(g),d.start(e,Math.random()),d.stop(e+s+.05)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playLaserShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.94+Math.random()*.12,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(2250*a,t),o.frequency.exponentialRampToValueAtTime(185*a,t+.16);let s=e.createOscillator();s.type="triangle",s.frequency.setValueAtTime(1480*a,t),s.frequency.exponentialRampToValueAtTime(130*a,t+.15);let n=e.createBiquadFilter();n.type="bandpass",n.Q.value=4.8,n.frequency.setValueAtTime(3100*a,t),n.frequency.exponentialRampToValueAtTime(340*a,t+.16);let r=e.createGain();if(r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.28,t+.006),r.gain.exponentialRampToValueAtTime(.001,t+.18),o.connect(n),s.connect(n),n.connect(r),r.connect(this.masterGain),o.start(t),s.start(t),o.stop(t+.19),s.stop(t+.19),this.noiseBuffer){let l=e.createBufferSource();l.buffer=this.noiseBuffer;let c=e.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let h=e.createGain();h.gain.setValueAtTime(.18,t),h.gain.exponentialRampToValueAtTime(.001,t+.032),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t,Math.random()),l.stop(t+.04)}}playPlasmaShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.96+Math.random()*.08,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(180*a,t),o.frequency.exponentialRampToValueAtTime(38,t+.42);let s=e.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.42,t+.012),s.gain.exponentialRampToValueAtTime(.001,t+.44),o.connect(s),s.connect(this.masterGain),o.start(t),o.stop(t+.46);let n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(680*a,t),n.frequency.exponentialRampToValueAtTime(115*a,t+.34);let r=e.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(680*a*1.015,t),r.frequency.exponentialRampToValueAtTime(112*a,t+.34);let l=e.createBiquadFilter();l.type="bandpass",l.Q.value=3.8,l.frequency.setValueAtTime(1600*a,t),l.frequency.exponentialRampToValueAtTime(220,t+.36);let c=e.createGain();if(c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.24,t+.015),c.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(l),r.connect(l),l.connect(c),c.connect(this.masterGain),n.start(t),r.start(t),n.stop(t+.4),r.stop(t+.4),this.noiseBuffer){let h=e.createBufferSource();h.buffer=this.noiseBuffer;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.setValueAtTime(2200,t),u.frequency.exponentialRampToValueAtTime(320,t+.34);let d=e.createGain();d.gain.setValueAtTime(.22,t),d.gain.exponentialRampToValueAtTime(.001,t+.36),h.connect(u),u.connect(d),d.connect(this.masterGain),h.start(t,Math.random()),h.stop(t+.38)}}playPlasmaPistolShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.95+Math.random()*.1,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(1180*a,t),o.frequency.exponentialRampToValueAtTime(175*a,t+.14);let s=e.createBiquadFilter();s.type="bandpass",s.Q.value=2.6,s.frequency.setValueAtTime(2100*a,t),s.frequency.exponentialRampToValueAtTime(360,t+.14);let n=e.createGain();n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.24,t+.008),n.gain.exponentialRampToValueAtTime(.001,t+.16),o.connect(s),s.connect(n),n.connect(this.masterGain),o.start(t),o.stop(t+.17);let r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(240*a,t),r.frequency.exponentialRampToValueAtTime(62,t+.12);let l=e.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.006),l.gain.exponentialRampToValueAtTime(.001,t+.13),r.connect(l),l.connect(this.masterGain),r.start(t),r.stop(t+.14)}playWeaponImpact(e,t=.2){if(!this.initialized||!this.ctx||!this.masterGain||this.muted||!this.noiseBuffer)return;let a=Math.max(.06,Math.min(1,1/(1+t*1.4))),o=this.ctx,s=o.currentTime,n=e==="plasma",r=n?.55:.28,l=o.createBufferSource();l.buffer=this.noiseBuffer;let c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(n?980:1400,s),c.frequency.exponentialRampToValueAtTime(110,s+r);let h=o.createGain();h.gain.setValueAtTime((n?.34:.2)*a,s),h.gain.exponentialRampToValueAtTime(.001,s+r),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(s,Math.random()),l.stop(s+r+.02)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),o.gain.setValueAtTime(.09,t),o.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(o),o.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var _=globalThis.THREE,Gr=.03,_a="star-prime",Bl=24;function Il(i){return{id:_a,name:i.name,category:"star",biome:"star",landable:!0,radius:i.radius,mu:i.mu,soiRadius:i.safeOrbitRadius*1.75,surfaceGravity:i.mu/(i.radius*i.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var Ll=.8,El=10,Gl=.05,Zo=new _.Vector3,qe=new _.Vector3,Jo=new _.Vector3,Sa=new _.Vector3,ga=new _.Vector3,It=new _.Vector3,mt=new _.Vector3,Ra=new _.Vector3,la=new _.Vector3,ka=new _.Vector3,es=new _.Vector3,ya=new _.Vector3,Ca=new _.Vector3,ts=new _.Vector3,zl=new _.Color(1,1,1),ei=new _.Raycaster;ei.firstHitOnly=!0;var zr=new _.Vector2,ti=[[0,0]];for(let i=0;i<8;i++)ti.push([Math.cos(i/8*Math.PI*2),Math.sin(i/8*Math.PI*2)]);var Mo=new _.Raycaster;Mo.firstHitOnly=!0;var Fl=new _.Vector3(1,0,0),_l=new _.Vector3(0,1,0),Dl=new _.Vector3(0,0,1),as=new _.Vector3,Fr=new _.Vector3,Qs=new _.Quaternion,qa=new _.Quaternion,Ja=new _.Quaternion,_r=new _.Quaternion,Dr=new _.Quaternion,os=new _.Quaternion,Vr=new _.Quaternion,Or=new _.Quaternion,Zs=new _.Matrix4,wc=new _.Quaternion;function Js(i,e,t,a=1){let o=Va(i,e),s=Va(i,t);return _r.set(o[0],o[1],o[2],o[3]),Dr.set(s[0],s[1],s[2],s[3]),os.copy(Dr).multiply(_r.invert()),a<1&&(Vr.identity(),os.copy(Vr).slerp(os,Math.max(0,Math.min(1,a)))),os}function Vl(){try{let i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,o=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(o)}catch{return!0}}var ss=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;hyperTrails=[];trailFrameShift=[0,0,0];weapons;selectedWeapon="laser";fireLaserHold=!1;firePlasmaHold=!1;fireEvaPlasmaHold=!1;evaAimZoom=!1;evaAimZoomFactor=0;evaArmedFactor=1;evaPistolRecoil=0;evaAimTargetScene=new _.Vector3;pointerDragDist=0;weaponFlashKind=null;weaponFlashUntilS=0;afterburnAmount=0;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new _.Quaternion;targetQuat=new _.Quaternion;hyperLockedQuat=new _.Quaternion;currentTurnRate=0;angularVel=new _.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;interiorMode="walk";holoClock=1;_holoKey=0;_holoSys=null;_intEye=new _.Vector3;_intQuat=new _.Quaternion;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new _.Vector3(.025,.012,.035);currentCamUp=new _.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,o){this.container=e,this.callbacks=o,this.isSoftwareGl=Vl(),this.shipConfig={...a},this.shipSpecs=Na(this.shipConfig),this.audio=new Qo,this.renderer=new _.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!0}),this.renderer.outputColorSpace=_.SRGBColorSpace,this.renderer.toneMapping=_.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=_.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new Go(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.lensFlare=this.isSoftwareGl?null:new zo(this.renderer),this.flareOccluders=[],this.flareShipMeshes=[],this.flareVisibility=0,this.flareColor=new _.Color(1,.95,.85),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new _.Scene,this.scene.environment=ur(this.renderer),this.scene.environmentIntensity=.48;let s=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new _.PerspectiveCamera(56,s,5e-4,15e6),this.sunLight=new _.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new _.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new _.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new _.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=pr(this.renderer),this.backdrop=qo(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new _.Group,this.scene.add(this.starGroup);let r=new _.BufferGeometry,l=new _.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new _.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let y=0;y<this.dustCount;y++)this.dustPositions[y*3]=(Math.random()-.5)*.14,this.dustPositions[y*3+1]=(Math.random()-.5)*.14,this.dustPositions[y*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new _.CanvasTexture(c),p=new _.BufferGeometry;p.setAttribute("position",new _.BufferAttribute(this.dustPositions,3));let g=new _.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:_.AdditiveBlending});this.dustPoints=new _.Points(p,g),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Ao,this.scene.add(this.hyperdriveVisual.group),this.weapons=new Eo(this.scene),this.buildShipVisuals(),this.orbitDist=.036*this.camScale,this.interior=new Xo(this.renderer,{shadows:!this.isSoftwareGl}),this.interior.placeAtStart(),this.currentStarNode=wo(),this.system=ja(t===this.currentStarNode.seed?this.currentStarNode:t);let m=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,m),this.spawnAtPlanet(m,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let o of this.hyperTrails)o.clear();this.weapons?.clearAll();for(let o of this.planetVisuals.values())this.scene.remove(o.group),o.dispose();this.planetVisuals.clear();for(let o of this.asteroidBeltVisuals)this.scene.remove(o.group),o.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let o=this.starGroup.children[0];this.starGroup.remove(o),o.geometry&&o.geometry.dispose();let s=o.material;s&&!Array.isArray(s)&&s.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new Fo(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new _o(e.star),this.starGroup.add(this.pulsarVisual.group);else{let o=new _.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=To(e.star);let s=new _.Mesh(o,this.starSurfaceMat);this.starGroup.add(s);let n=18,r=e.star.radius*n,l=new _.PlaneGeometry(r,r);this.starCoronaMat=Po(e.star,n/2),this.starCoronaMesh=new _.Mesh(l,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let o of e.planets){let s=new $o(o,this.textures,o.id!==t);this.planetVisuals.set(o.id,s),this.scene.add(s.group)}for(let o of e.asteroidBelts){let s=new Vo(o,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(s),this.scene.add(s.group)}let a=Ia(e.sector);this.neighborStarsVisual=new Oo(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(u=>u.treeTrunkInstanced),a=e.find(u=>u.treeCanopyInstanced&&!u.treeTrunkInstanced),o=t??a??e.find(u=>u.planet.landable),s=o?.ensureNearPatch(),n=this.sunLight.castShadow,r=this.builtShip.root.visible,l=this.builtShip.contactShadow.visible;if(this.sunLight.castShadow=!this.isSoftwareGl,this.builtShip.root.visible=!0,this.builtShip.contactShadow.visible=!0,this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!o){this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l;return}let c=[...o.propGroup.children];t&&a&&c.push(a.treeCanopyInstanced,a.treeFarInstanced);let h=this.renderer.getViewport(new _.Vector4);try{for(let u of c)u.visible=!0,u.count=1;o.mesoPatch.visible=s.visible=!0,s.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(h),s.frustumCulled=!0,o.mesoPatch.visible=s.visible=!1;for(let u of c)u.visible=!1,u.count=u.instanceMatrix.count;this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l}}regenerateSystem(e){if(this.system=ja(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qo(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=ja(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qo(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(o=>o.biome==="terrestrial")||this.system.planets.find(o=>o.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0,{jump:!0}),this.flushTelemetryNow()}spawnAtCentralStar(){let e=Si(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new _.Vector3(...e.forward).normalize(),a=new _.Vector3(...e.up).normalize(),o=new _.Vector3().crossVectors(t,a).normalize(),s=new _.Vector3().crossVectors(o,t).normalize(),n=new _.Matrix4().makeBasis(o,s,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),mt.set(0,0,-1).applyQuaternion(this.shipQuat),It.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(mt).multiplyScalar(-.029*this.camScale).addScaledVector(It,.0095*this.camScale),this.currentCamUp.copy(It),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let o=this.system.planets.find(p=>p.id===e)||this.system.planets[0],s=Ft(o,this.system.planets,this.simTimeS),n,r,l,c=null;if(o.category==="comet"){let p=xe(ye(s.position,-1)),g=ye(p,-1),m=xe(Bt([0,1,0],p)),y=xe([m[0]*.88+p[0]*.34,.26,m[2]*.88+p[2]*.34]),w=o.radius*5.4;n=Ye(s.position,ye(y,w));let S=Ye(s.position,ye(g,o.radius*1.4)),M=xe(ct(S,n));r=new _.Vector3(...M).normalize(),l=new _.Vector3(0,1,0)}else if(a&&o.category==="planet"){let p=xi(o,this.system.planets,this.simTimeS);n=p.position,r=new _.Vector3(...p.forward).normalize(),l=new _.Vector3(...p.up).normalize(),c=p.velocity}else{let p=o.category==="asteroid"?Math.max(t,1.55):o.category==="dwarf_planet"?Math.max(t,.62):t,g=wi(o,this.system.planets,this.simTimeS,p);n=g.position,r=o.category==="asteroid"?new _.Vector3(...xe(ct(s.position,g.position))).normalize():new _.Vector3(...g.forward).normalize(),l=new _.Vector3(...g.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...s.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=o.id;let h=new _.Vector3().crossVectors(r,l).normalize(),u=new _.Vector3().crossVectors(h,r).normalize(),d=new _.Matrix4().makeBasis(h,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),mt.set(0,0,-1).applyQuaternion(this.shipQuat),It.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(mt).multiplyScalar(-.029*this.camScale).addScaledVector(It,.0115*this.camScale),this.currentCamUp.copy(It),this.lastTrajectoryMs=0,this.flushTelemetryNow()}buildShipVisuals(){this.builtShip=Er(this.shipConfig,this.textures),this.hullScale=this.builtShip.hullScale,this.camScale=this.hullScale*.82,this.hullClearKm=.0018*this.hullScale,this.scene.add(this.builtShip.root),this.engineLightOffset=this.builtShip.engineLight.position.clone(),this.scene.add(this.builtShip.engineLight),this.hyperTrails=this.builtShip.nozzleOffsets.map((e,t)=>new Bo(t));for(let e of this.hyperTrails)this.scene.add(e.group)}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Na(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.engineLight),this.scene.remove(this.builtShip.root),this.builtShip.dispose();for(let a of this.hyperTrails)this.scene.remove(a.group),a.dispose();this.buildShipVisuals()}setGameState(e){e==="playing"&&this.gameState==="title"&&!this.eva&&this.interiorMode==="walk"&&this.interior.placeAtStart(),this.gameState=e,e!=="playing"&&(this.keys.clear(),this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036*this.camScale,mt.set(0,0,-1).applyQuaternion(this.shipQuat),It.set(0,1,0).applyQuaternion(this.shipQuat),Ra.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,o=Math.sin(this.orbitPitch)*t+.003*this.camScale,s=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Ra).multiplyScalar(a).addScaledVector(It,o).addScaledVector(mt,-s),this.currentCamUp.copy(It)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}updateAutoGear(e,t,a=!0){let o=this.gearDeployed;this.isLanded?this.gearDeployed=!0:t?e<=4.5?this.gearDeployed=!0:e>=5.5&&(this.gearDeployed=!1):this.gearDeployed=!1,a&&this.gearDeployed!==o&&this.audio.playChime(this.gearDeployed?520:620)}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}get canFireWeapons(){return this.gameState==="playing"&&this.overlayView==="none"&&!this.eva&&this.interiorMode==="helm"&&!this.hyperSpeedActive&&!this.hyperStopping}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser",this.weapons?.setSelectedWeapon(this.selectedWeapon),this.audio.playChime(this.selectedWeapon==="plasma"?480:720),this.flushTelemetryNow()}setWeaponHold(e,t){this.audio.unlock(),e==="plasma"?(this.firePlasmaHold=!!t,t&&this.firePlasma()):(this.fireLaserHold=!!t,t&&this.fireLaser())}fireLaser(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.fireLaser({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playLaserShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.018),this.weaponFlashKind="laser",this.weaponFlashUntilS=this.elapsedRealS+.12),e}firePlasma(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.firePlasma({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playPlasmaShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.065),this.weaponFlashKind="plasma",this.weaponFlashUntilS=this.elapsedRealS+.2),e}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=Ea(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,o=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(o,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=Ea(this.shipPos,this.system,this.simTimeS),a=ct(this.shipPos,t.bodyPos),o=Ne(a),s=Zt(t.body,this.simTimeS,xe(a)),{surfaceRadiusKm:n}=ca(t.body,s),r=o-n;if(!Mi(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Ne(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1,{factor:this.hyperSpeedFactor}))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=ta(e,this.simTimeS,this.landedLocalDir),o=(e.terrain?.maxElevation??0)+6;this.shipPos=Ye(t.position,ye(a,e.radius+o)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Ea(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(w=>w.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let o=Ft(a,this.system.planets,this.simTimeS),s=xe(ye(o.position,-1)),n=xe(Bt([0,1,0],s)),r=xe([s[0]*.78+n[0]*.52,.24,s[2]*.78+n[2]*.52]),l=-999;for(let w=0;w<42;w++){let S=(w-18)*.085,M=.06+w%7*.065,v=xe([s[0]*Math.cos(S)+n[0]*Math.sin(S),M,s[2]*Math.cos(S)+n[2]*Math.sin(S)]),C=Zt(a,this.simTimeS,v),T=Da(C,a.terrain,6),{slopeDeg:f}=ca(a,C),A=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,x=0;T.normalized>A?x+=20:x-=50,T.normalized>A&&T.normalized<.44&&(x+=16),f<14&&(x+=10),x+=na(v,s)*12,x>l&&(l=x,r=v)}let c=Zt(a,this.simTimeS,r),{surfaceRadiusKm:h}=ca(a,c),u=.24;this.shipPos=Ye(o.position,ye(r,h+u));let d=xe(Bt([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...o.velocity];let p=new _.Vector3(...r).normalize(),g=new _.Vector3(...d).normalize(),m=new _.Vector3().crossVectors(g,p).normalize(),y=new _.Vector3().crossVectors(m,g).normalize();this.shipQuat.setFromRotationMatrix(new _.Matrix4().makeBasis(m,y,g.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,mt.set(0,0,-1).applyQuaternion(this.shipQuat),It.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(mt).multiplyScalar(-.028*this.camScale).addScaledVector(It,.0068*this.camScale),this.currentCamUp.copy(It),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("contextmenu",this.onContextMenu),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextMenu=e=>{this.gameState==="playing"&&this.overlayView==="none"&&(this.interiorMode==="helm"||this.eva)&&e.preventDefault()};onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0,this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.eva?this.toggleEva():this.interiorMode==="helm"?this.leaveHelm():this.interactInterior();else if(this.eva)a==="Space"?yr(this.eva,this.eva.frame.body.surfaceGravity):a==="Digit1"?this.toggleEvaWeapon():(a==="KeyJ"||a==="KeyK")&&this.eva.armed&&this.fireEvaPlasma();else if(this.interiorMode!=="walk"){if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyJ"||a==="ShiftLeft"||a==="ShiftRight")this.fireLaser();else if(a==="KeyK")this.firePlasma();else if(a==="Digit1")this.setSelectedWeapon("laser");else if(a==="Digit2")this.setSelectedWeapon("plasma");else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyV"){let o=["chase","cockpit","orbit"],s=o[(o.indexOf(this.cameraMode)+1)%o.length];this.setCameraMode(s)}else if(a==="Period"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.min(o.length-1,s+1)])}else if(a==="Comma"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.max(0,s-1)])}}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}get walkingInside(){return!this.eva&&this.interiorMode==="walk"&&this.gameState==="playing"&&this.overlayView==="none"}get controllingOnFoot(){return this.controllingEva||this.walkingInside}get interiorActive(){return this.gameState!=="title"&&this.overlayView!=="hangar"&&!this.eva&&(this.interiorMode==="walk"||this.cameraMode==="cockpit")}onFootLook(e,t){this.eva?gr(this.eva,e,t):this.interior.look(e,t)}interactInterior(){if(!this.walkingInside)return;let e=this.interior.getInteraction(this.interiorContext());e&&(this.audio.playChime(560),e.id==="helm"?this.enterHelm():e.id==="map"||e.id==="hangar"?this.callbacks.onRequestOverlay?.(e.id):e.id==="airlock"&&this.isLanded&&this.toggleEva())}interiorContext(){return{landed:this.isLanded&&!!this.landedBodyId&&this.landedBodyId!==_a,active:this.interiorActive}}enterHelm(){this.interiorMode="helm",this.interior.enterHelm(),this.cameraMode="cockpit",this.releaseEvaMouse(),this.keys.clear(),this.flushTelemetryNow()}leaveHelm(){this.interiorMode="walk",this.interior.leaveHelm(),this.keys.clear(),this.lockEvaMouse(),this.audio.playChime(440),this.flushTelemetryNow()}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingOnFoot?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingOnFoot&&document.pointerLockElement===this.renderer.domElement&&this.onFootLook(e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1)return;if(e.pointerType==="mouse"&&e.button===2){this.controllingEva&&this.eva.armed?(e.preventDefault(),this.audio.unlock(),this.evaAimZoom=!0):this.canFireWeapons&&(e.preventDefault(),this.audio.unlock(),this.firePlasmaHold=!0,this.firePlasma());return}if(e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingOnFoot&&e.pointerType==="mouse";if(t&&document.pointerLockElement===this.renderer.domElement){this.controllingEva&&this.eva.armed&&(this.fireEvaPlasmaHold=!0,this.fireEvaPlasma());return}this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist=0,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId)};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist+=Math.hypot(t,a),this.controllingOnFoot)document.pointerLockElement!==this.renderer.domElement&&this.onFootLook(t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&this.interiorMode==="helm"&&(t!==0||a!==0)){let o=e.pointerType==="touch"?.005:.003;qa.setFromAxisAngle(_l,-t*o),Ja.setFromAxisAngle(Fl,-a*o),this.targetQuat.multiply(qa).multiply(Ja).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{if(e.pointerType==="mouse"&&e.button===2){this.firePlasmaHold=!1,this.evaAimZoom=!1;return}if(e.pointerType==="mouse"&&e.button===0&&(this.fireEvaPlasmaHold=!1),e.pointerId!==this.activePointerId)return;let t=this.pointerDragDist<6;this.isDragging=!1,this.activePointerId=null,t&&this.controllingEva&&this.eva.armed?this.fireEvaPlasma():t&&this.canFireWeapons&&(this.selectedWeapon==="plasma"?this.firePlasma():this.fireLaser())};onWheel=e=>{this.controllingEva?this.eva.distance=_.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.2,8):this.walkingInside||(this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016*this.camScale,Math.min(.11*this.camScale,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05)))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new _.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,o=4.2){let s=e.clone().normalize(),n=t.clone().normalize();Math.abs(s.dot(n))>.96&&n.set(1,0,0);let r=new _.Vector3().crossVectors(s,n).normalize(),l=new _.Vector3().crossVectors(r,s).normalize();Zs.makeBasis(r,l,s.clone().negate()),Ja.setFromRotationMatrix(Zs),this.targetQuat.copy(Ja),this.shipQuat.slerp(Ja,1-Math.exp(-o*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",o=a?t*this.timeWarp:t*.4,s=this.simTimeS,n=Ea(this.shipPos,this.system,s);this.simTimeS+=o;let r=Ea(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:Ft(r.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:Ft(r.body,this.system.planets,s).position,u=ct(c.position,h);this.trailFrameShift=this.hyperSpeedActive?[0,0,0]:u;let d=ct(this.shipPos,h),p=Ne(d),g=xe(d),m=Zt(r.body,s,g),{normal:y,surfaceRadiusKm:w}=ca(r.body,m),S=ta(r.body,s,y),M=p-w,v=l?Math.max(0,p-this.system.star.radius):M,C=(l||r.body.landable)&&!this.hyperSpeedActive&&!this.hyperStopping;this.updateAutoGear(v,C,a);let T=xo(r.body,p-r.body.radius),f=this.mousePitchInput,A=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let x=0,R=0,k=0,G=0,z=0;a&&(!this.eva&&this.interiorMode==="helm"&&(this.keys.has("KeyQ")&&(x+=1),this.keys.has("KeyE")&&(x-=1),x=Math.max(-1,Math.min(1,x+this.rollInput))),R=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),k=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),!this.eva&&this.interiorMode==="walk"&&(G=R,z=k,R=0,k=0),(R!==0||k!==0||x!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),x!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let L=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(R!==0||k!==0)&&L>0){let j=this.findBody(this.landedBodyId)||r.body,oe=ta(j,s,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Ye(this.shipPos,ye(oe,.003*this.hullScale))}if(!this.isLanded)if(this.autopilotMode==="descent"){let j=new _.Vector3(...g).lerp(qe.set(...S),1-_.MathUtils.smoothstep(M,.012,.35)).normalize(),oe=new _.Vector3().crossVectors(new _.Vector3(0,1,0),j);oe.lengthSq()<.01&&oe.set(1,0,0),this.alignShipToward(oe.normalize(),j,t,4.5)}else if(this.sasMode==="surface_level"){let j=new _.Vector3(...S).normalize();mt.set(0,0,-1).applyQuaternion(this.targetQuat);let oe=mt.clone().addScaledVector(j,-mt.dot(j));oe.lengthSq()<.01&&oe.set(1,0,0),this.alignShipToward(oe.normalize(),j,t,4.2)}else{x!==0&&(qa.setFromAxisAngle(Dl,x*1.75*t),this.targetQuat.multiply(qa).normalize());let j=this.shipQuat.angleTo(this.targetQuat);if(j>1e-5){let oe=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),_e=Math.min(oe,j*6.5);this.currentTurnRate=_.MathUtils.damp(this.currentTurnRate,_e,11,t);let ot=Math.min(j,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,ot)}else this.currentTurnRate=_.MathUtils.damp(this.currentTurnRate,0,12,t)}}let D=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let j of this.builtShip.rcsCones)j.mesh.visible=!this.isLanded&&(j.axis==="pitch+"&&f>.1||j.axis==="pitch-"&&f<-.1||j.axis==="yaw+"&&A>.1||j.axis==="yaw-"&&A<-.1||j.axis==="roll+"&&x>.1||j.axis==="roll-"&&x<-.1||D>.08&&(j.axis==="yaw+"||j.axis==="yaw-"));let F=!1,I=null,O=c.position;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let j=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+o/3),j<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let oe=Number.POSITIVE_INFINITY;for(let wt of this.system.planets){let $t=Ft(wt,this.system.planets,this.simTimeS),xt=Ne(ct($t.position,this.shipPos));oe=Math.min(oe,Math.max(0,xt-wt.radius))}mt.set(0,0,-1).applyQuaternion(this.shipQuat);let _e=[mt.x,mt.y,mt.z],ot=bi(this.hyperSpeedFactor,oe),ft=ot*o,vt=!1,Lt=1;for(let wt of this.system.planets){let $t=Ft(wt,this.system.planets,this.simTimeS),xt=ct($t.position,this.shipPos),ra=Ne(xt),Rt=wt.radius+(wt.terrain?.maxElevation??0)+4,V=na(xt,_e);if(V>0&&ra<Rt)vt=!0;else if(ft>.001&&V>0&&V<ft+Rt){let N=Math.max(0,ra*ra-V*V);if(N<Rt*Rt){let q=Math.max(0,V-Math.sqrt(Rt*Rt-N))/ft;q<Lt&&(Lt=q,vt=q<=.02)}}}this.relVel=[_e[0]*ot,_e[1]*ot,_e[2]*ot],this.shipVel=Ye(c.velocity,this.relVel),this.shipPos=Ye(this.shipPos,ye(this.relVel,o*Lt)),this.gForce=_.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=_.MathUtils.damp(this.hullTempC,22,2,t),(vt||Lt<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-o/.22);let j=Math.max(this.hyperStopSpeedKmS/.2,15)*o,oe=Ne(this.relVel);oe<=j?this.relVel=[0,0,0]:this.relVel=ye(this.relVel,(oe-j)/oe),this.shipPos=Ye(this.shipPos,Ye(u,ye(this.relVel,o))),this.shipVel=Ye(c.velocity,this.relVel),this.gForce=_.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=_.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Ne(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let j=this.findBody(this.landedBodyId)||r.body,oe=this.stateOfBody(j,this.simTimeS),{surfaceRadiusKm:_e}=ca(j,this.landedLocalDir),ot=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,ft=ta(j,this.simTimeS,this.landedLocalDir);this.shipPos=Ye(oe.position,ye(ft,_e+ot));let vt=Js(j,s,this.simTimeS,1);this.shipQuat.premultiply(vt).normalize(),this.targetQuat.premultiply(vt).normalize(),this.currentCamPos.applyQuaternion(vt),this.currentCamUp.applyQuaternion(vt).normalize(),this.landedBodyId!==_a&&(I=Or.copy(vt),O=oe.position),this.relVel=[0,0,0],this.shipVel=[...oe.velocity],this.gForce=0,this.hullTempC=_.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let j=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let V=Math.max(1,r.body.atmosphere.height);j=Math.max(0,Math.min(1,1-(M-V*.45)/(V*.55)))}else{let V=Math.max(12,r.body.radius*.12);j=Math.max(0,Math.min(1,1-(M-V*.35)/(V*.65)))}let oe=[0,0,0],_e=Math.max(L,Ne(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){F=!0,l||(j=1);let V=l?p-this.system.star.radius:M,N=V>8?V*.08:V>1.2?.14:V>.25?.032:V>.04?.01:.004;oe=ye(g,-N),_e=Math.max(N*2.5,.08)}else a&&this.autopilotMode==="brake"?(oe=[0,0,0],_e=Math.max(L,Ne(this.relVel)*2.5,.25)/.32,Ne(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(R!==0||k!==0)&&L>0&&(F=!0,mt.set(0,0,-1).applyQuaternion(this.shipQuat),Ra.set(1,0,0).applyQuaternion(this.shipQuat),qe.copy(mt).multiplyScalar(R).addScaledVector(Ra,k),qe.lengthSq()>1e-6&&qe.normalize(),oe=[qe.x*L,qe.y*L,qe.z*L],_e=Math.max(L,.04)/1.5);!l&&j>1e-4&&(I=Or.copy(Js(r.body,s,this.simTimeS,j)),O=c.position);let ot=Ne(this.relVel),ft=this.timeWarp>10?8:this.timeWarp>1?4:1,vt=o/ft,Lt=ye(u,1/ft);for(let V=0;V<ft;V++){let N=s+vt*V,J=s+vt*(V+1),q=Ye(h,ye(u,V/ft)),le=Ye(h,ye(u,(V+1)/ft));if(j>1e-4){let ue=Js(r.body,N,J,j);qe.set(this.shipPos[0]-q[0],this.shipPos[1]-q[1],this.shipPos[2]-q[2]).applyQuaternion(ue),this.shipPos=[q[0]+qe.x,q[1]+qe.y,q[2]+qe.z],qe.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(ue),this.relVel=[qe.x,qe.y,qe.z],qe.set(oe[0],oe[1],oe[2]).applyQuaternion(ue),oe=[qe.x,qe.y,qe.z],this.shipQuat.premultiply(ue).normalize(),this.targetQuat.premultiply(ue).normalize(),this.currentCamPos.applyQuaternion(ue),this.currentCamUp.applyQuaternion(ue).normalize()}let X=ct(oe,this.relVel),re=Ne(X),ge=_e*vt;if(re<=ge?this.relVel=oe:this.relVel=Ye(this.relVel,ye(X,ge/re)),this.shipPos=Ye(this.shipPos,Ye(Lt,ye(this.relVel,vt))),this.shipVel=Ye(c.velocity,this.relVel),!l&&r.body.landable){let ue=ct(this.shipPos,le),De=Ne(ue),Ee=xe(ue),Ve=Zt(r.body,J,Ee),{normal:tt,surfaceRadiusKm:Mt}=ca(r.body,Ve),Ke=ta(r.body,J,tt),Ut=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm;if(De<=Mt+Ut){let He=na(this.relVel,Ee),de=F&&na(oe,Ee)>.01;if(this.shipPos=Ye(le,ye(Ee,Mt+Ut)),!de&&(this.autopilotMode==="descent"||He<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=Ve,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let gt=new _.Vector3(...Ke).normalize();mt.set(0,0,-1).applyQuaternion(this.shipQuat);let ut=mt.clone().addScaledVector(gt,-mt.dot(gt));ut.lengthSq()<.01&&ut.set(1,0,0),this.alignShipToward(ut.normalize(),gt,1,20),this.audio.playTouchdown();break}else He<0&&(this.relVel=ct(this.relVel,ye(Ee,He)),this.shipVel=Ye(c.velocity,this.relVel))}}}let wt=Ne(this.relVel),$t=Math.abs(wt-ot)/Math.max(1e-4,o)*1e3/9.81;this.gForce=_.MathUtils.damp(this.gForce,$t,6,t);let xt=wt*1e3,Rt=22+T*Math.pow(Math.max(0,xt-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=_.MathUtils.damp(this.hullTempC,Math.min(950,Rt),2.8,t)}let K=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");if(this.eva&&this.updateEva(a?t:0,R,k,K),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let j=this.system.star.radius,oe=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,_e=Ne(this.shipPos);if(_e>0&&_e<=j+oe){let ot=xe(this.shipPos),ft=na(this.relVel,ot);this.shipPos=ye(ot,j+oe),(ft<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=_a,this.landedLocalDir=Zt(this.starBody,this.simTimeS,ot),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===_a&&(this.hullTempC=_.MathUtils.damp(this.hullTempC,950,2.8,t));let ee=this.isLanded&&this.landedBodyId?(()=>{let j=this.findBody(this.landedBodyId)||r.body,oe=this.stateOfBody(j,this.simTimeS);return{body:j,bodyPos:oe.position,bodyVel:oe.velocity,distanceKm:Ne(ct(this.shipPos,oe.position))}})():Ea(this.shipPos,this.system,this.simTimeS),ie=ct(this.shipPos,ee.bodyPos),U=this.orbitingStarMode||ee.distanceKm>ee.body.soiRadius,me=U?[...this.relVel]:ct(this.shipVel,ee.bodyVel),B=Ne(ie),Z=this.isLanded&&this.landedBodyId?ta(ee.body,this.simTimeS,this.landedLocalDir):xe(ie),te=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Zt(ee.body,this.simTimeS,Z),{slopeDeg:ae,surfaceRadiusKm:he}=ca(ee.body,te),Pe=Math.max(0,B-he),Le=xo(ee.body,B-ee.body.radius),fe=U?Math.max(0,B-this.system.star.radius):Pe,Se=(U||ee.body.landable)&&!this.hyperSpeedActive&&!this.hyperStopping;this.updateAutoGear(fe,Se,a);let rt=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=_.MathUtils.damp(this.gearDeployAnim,rt,5.5,t);for(let j of this.builtShip.gearPivots){let oe=1-this.gearDeployAnim;j.group.rotation.z=j.baseAngle*this.gearDeployAnim,j.group.rotation.x=(j.foldAngle??0)*oe,j.group.scale.y=.05+.95*this.gearDeployAnim,j.group.visible=this.gearDeployAnim>.04}let yt=L>1e-4?Math.min(1,Ne(this.relVel)/L):0,Qe=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,yt*.72+(F?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=_.MathUtils.damp(this.moveVisualFactor,Qe,8,t);let Fe=this.moveVisualFactor,dt=a&&R>0&&this.throttle>=Ll&&!this.eva&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping,We=this.hyperSpeedActive?this.hyperSpeedFactor:dt?1:0;this.afterburnAmount=_.MathUtils.damp(this.afterburnAmount,We,We>this.afterburnAmount?14:6,t);let Jt=Ne(this.relVel),Ht=this.builtShip.isInterceptor&&!this.isLanded?Math.max(Fe,.28):Fe;for(let j of this.builtShip.plumeMaterials){let oe=j.uniforms;oe.uTime.value=this.elapsedRealS,oe.uThrottle.value=Ht,oe.uPressure.value=Le*(1-this.hyperSpeedFactor),oe.uHyper.value=this.hyperSpeedFactor,oe.uAmount.value=this.afterburnAmount,oe.uLength.value=2+4*Ht+El*this.afterburnAmount+4*this.hyperSpeedFactor,zi(j,Jt)}for(let j of this.builtShip.throatMaterials)this.builtShip.isInterceptor?j.emissiveIntensity=this.isLanded?.45:1.35+Ht*1.45:j.emissiveIntensity=Fe>.01?.35+Fe*1.45:0;let Yt=this.hyperdriveVisual.getJumpBurst(),E=Math.max(this.hyperSpeedFactor,Yt*.85);this.builtShip.engineLight.intensity=this.interiorActive?0:Fe*(.42+E*1.45)+Yt*.85+this.afterburnAmount*1.6,E>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900),this.afterburnAmount>.02&&this.builtShip.plumeMaterials.length&&this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value,this.afterburnAmount);let Ze=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Ze,this.elapsedRealS,this.overlayView==="none");let Me=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Me;let et=Math.max(0,Pe*1e3);if(et<110&&ee.body.landable){let j=Math.max(0,1-et/110)*.68;this.builtShip.contactShadow.material.opacity=j,this.builtShip.contactShadow.position.y=-Math.max(3.6,(et+1.2)/this.hullScale),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.builtShip.root.visible=!this.interiorActive,this.builtShip.engineLight.position.copy(this.engineLightOffset).applyQuaternion(this.shipQuat),this.weapons?.update({dt:t,simDt:o,elapsedS:this.elapsedRealS,shipPos:this.shipPos,shipQuat:this.shipQuat,builtShip:this.builtShip,frameShiftKm:this.trailFrameShift,coRotQuat:I,coRotCenterKm:O,dominantBody:ee.body,dominantBodyPos:ee.bodyPos,dominantBodyVisual:U?null:this.planetVisuals.get(ee.body.id)??null,simTimeS:this.simTimeS,interiorActive:this.interiorActive,visible:this.overlayView==="none",onImpact:(j,oe)=>{this.audio.playWeaponImpact(j,oe),oe<.25&&(this.cameraTrauma=Math.min(1,this.cameraTrauma+(j==="plasma"?.14:.06)))}}),this.canFireWeapons?((this.fireLaserHold||this.keys.has("KeyJ")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&this.fireLaser(),(this.firePlasmaHold||this.keys.has("KeyK"))&&this.firePlasma()):this.controllingEva&&this.eva.armed&&(this.fireEvaPlasmaHold||this.keys.has("KeyJ")||this.keys.has("KeyK"))&&this.fireEvaPlasma(),this.updateInterior(t,G,z),this.updateCamera(t,Z,Pe),this.updateHyperTrail(),this.updateWorldVisuals(ee,ie,me,Pe,Le,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:Fe,Le,Ne(me)*1e3,a,this.hyperSpeedFactor);let Ce=performance.now();Ce-this.lastTelemetryMs>100&&(this.lastTelemetryMs=Ce,this.emitTelemetry(ee,ie,me,B,Pe,Le,ae)),this.emitNavMarkers(ee,me)}updateHyperTrail(){let e=this.builtShip,t=(this.hyperSpeedActive||this.hyperStopping)&&this.hyperSpeedFactor>Gl,a=this.overlayView==="none"&&!this.eva;e.nozzleOffsets.forEach(([o,s,n],r)=>{Zo.set(o,s,n).multiplyScalar(e.shipScaleKm).applyQuaternion(this.shipQuat),this.hyperTrails[r].update({nowS:this.elapsedRealS,shipPosKm:this.shipPos,emitPosKm:[this.shipPos[0]+Zo.x,this.shipPos[1]+Zo.y,this.shipPos[2]+Zo.z],emitting:t,drive:this.hyperSpeedFactor,frameShiftKm:this.trailFrameShift,cameraPos:this.camera.position,visible:a})})}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Il(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===_a||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}toggleEvaWeapon(){this.eva&&(this.eva.armed=!this.eva.armed,this.eva.armed||(this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1),this.audio.playChime(this.eva.armed?640:420),this.flushTelemetryNow())}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,o=new _.Vector3(...ta(e,t,this.landedLocalDir)).normalize(),s=new _.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=s.sub(o.clone().multiplyScalar(s.dot(o))).normalize(),r=new _.Vector3(...ct(this.shipPos,a)).addScaledVector(n,.0085*this.hullScale).normalize(),l=new _.Vector3().crossVectors(o,n).normalize();this.eva=vr(Zt(e,t,r.toArray()),Zt(e,t,l.toArray())),this.evaModel||(this.evaModel=xr(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.evaAimZoomFactor=0,this.evaArmedFactor=1,this.evaPistolRecoil=0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0,!1),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>Gr||(this.clearEva(),this.interiorMode="walk",this.interior.placeAtAirlock(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.evaAimZoomFactor=0,this.evaPistolRecoil=0,this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let o=this.planetVisuals.get(e.id).surfaceRadiusAt(qe.fromArray(t),a);if(o!==null)return o;if(!a)return Oa(e,t,7);let s=ca(e,t);return a.fromArray(s.normal),s.surfaceRadiusKm}computeEvaCameraPose(e,t){let{frame:a,height:o,distance:s,pitch:n}=this.eva,r=this.evaArmedFactor,l=this.evaAimZoomFactor*r,c=_.MathUtils.lerp(s,Math.min(s,2.25),l),h=_.MathUtils.lerp(62e-5,54e-5,l),u=_.MathUtils.lerp(0,h,r),d=_.MathUtils.lerp(1.7,1.68,l),p=_.MathUtils.lerp(1.15,d,r)+o*.84;t.copy(this.evaModel.group.position).addScaledVector(a.up,p*.001).addScaledVector(a.right,u),e.copy(t).addScaledVector(a.fwd,-Math.cos(n)*c*.001).addScaledVector(a.up,Math.sin(n)*c*.001);let g=Jo.copy(e).sub(a.center),m=g.length(),y=Zt(a.body,this.simTimeS,g.normalize().toArray()),w=this.evaGroundRadius(a.body,y)+32e-5;return m<w&&e.addScaledVector(g,w-m),c}computeEvaAimTarget(e,t,a,o){let s=this.eva.frame,n=as.copy(t).sub(e).normalize(),r=a*.001+45e-5,c=.25;if(this.builtShip?.root?.visible){Mo.set(e,n),Mo.near=r,Mo.far=c;let m=Mo.intersectObject(this.builtShip.root,!0).find(y=>y.object.visible&&!y.object.material?.transparent&&y.object!==this.builtShip.contactShadow);m&&m.distance<c&&(c=m.distance)}let h=[e.x+n.x*r,e.y+n.y*r,e.z+n.z*r],u=[e.x+n.x*c,e.y+n.y*c,e.z+n.z*c],d=[s.center.x,s.center.y,s.center.z],p=Lo(h,u,d,g=>this.evaGroundRadius(s.body,Zt(s.body,this.simTimeS,g)),10);if(p){o.set(p.hitPos[0],p.hitPos[1],p.hitPos[2]);return}o.copy(e).addScaledVector(n,c)}fireEvaPlasma(){if(!this.controllingEva||!this.eva.armed||!this.weapons||!this.evaModel?.muzzle)return!1;this.audio.unlock(),this.evaModel.group.updateMatrixWorld(!0),this.evaModel.muzzle.getWorldPosition(ga);let e=ya.copy(this.evaAimTargetScene).sub(ga);e.lengthSq()<1e-10&&e.copy(this.eva.frame.fwd),e.normalize();let t=this.weapons.firePistolPlasma({shipPos:this.shipPos,muzzleScenePos:ga,aimDir:e});return t&&(this.evaPistolRecoil=1,this.audio.playPlasmaPistolShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.015),this.weaponFlashKind="plasma",this.weaponFlashUntilS=this.elapsedRealS+.14),t}updateEva(e,t,a,o=!1){let s=this.eva,n=this.simTimeS,r=this.findBody(this.landedBodyId);Mr(s,e,t,a,s.frame?.radiusKm??r.radius,r.surfaceGravity,o);let l=Sa,c=this.evaGroundRadius(r,s.localDir,l),h=new _.Vector3(...ta(r,n,s.localDir)).normalize(),u=new _.Vector3(...ta(r,n,s.forward)).normalize(),d=new _.Vector3().crossVectors(u,h).normalize(),p=new _.Vector3(...ct(this.stateOfBody(r,n).position,this.shipPos)),g=this.evaModel;g.group.position.copy(p).addScaledVector(h,c);let m=qe.copy(g.group.position).addScaledVector(h,s.height*.001).length();s.frame={body:r,center:p,radiusKm:c,up:h,fwd:u,right:d,distanceKm:m},g.group.quaternion.setFromRotationMatrix(Zs.makeBasis(d,h,qe.copy(u).negate())),g.group.rotateY(-s.facingYaw),l.fromArray(ta(r,n,l.toArray())),l.applyQuaternion(qa.copy(g.group.quaternion).invert()),s.armed||(this.evaAimZoom=!1),this.evaArmedFactor+=((s.armed?1:0)-this.evaArmedFactor)*(1-Math.exp(-12*e)),this.evaAimZoomFactor+=((this.evaAimZoom?1:0)-this.evaAimZoomFactor)*(1-Math.exp(-14*e)),this.evaPistolRecoil=this.evaPistolRecoil>1e-4?this.evaPistolRecoil*Math.exp(-14*e):0;let y=this.computeEvaCameraPose(la,ka),w=null;s.armed&&(this.computeEvaAimTarget(la,ka,y,this.evaAimTargetScene),w=ya.copy(this.evaAimTargetScene).sub(g.group.position).applyQuaternion(Ja.copy(g.group.quaternion).invert()).multiplyScalar(1e3)),g.animate(s,l,{targetLocal:w,armed:s.armed,recoil:this.evaPistolRecoil}),g.group.updateMatrixWorld(!0)}updateEvaCamera(e=.016){this.computeEvaCameraPose(la,ka),this.camera.position.copy(la),this.camera.up.copy(this.eva.frame.up),this.camera.lookAt(ka);let t=_.MathUtils.lerp(56+3.5*(this.eva.runBlend??0),44,this.evaAimZoomFactor*this.evaArmedFactor);Math.abs(this.camera.fov-t)>.05&&(this.camera.fov=_.MathUtils.damp(this.camera.fov,t,12,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(la),this.currentCamUp.copy(this.eva.frame.up)}updateInterior(e,t,a){let o=this.interior;o.update(this.gameState==="playing"?e:0,this.walkingInside?t:0,this.walkingInside?a:0,this.interiorContext()),this.holoClock+=e,this.holoClock>.25&&this.interiorActive&&(this.holoClock=0,o.updateHolo(this.buildHoloData()))}buildHoloData(){this._holoSys!==this.system&&(this._holoSys=this.system,this._holoKey++);let t=this.system.planets.filter(n=>n.category==="planet"||n.category==="dwarf_planet").map(n=>{let r=Ft(n,this.system.planets,this.simTimeS).position;return{id:n.id,name:n.name,category:n.category,radius:n.radius,x:r[0],y:r[1],z:r[2],color:Ys[n.biome]??13624319,rings:!!n.rings?.enabled}}),a=t.map(n=>Math.hypot(n.x,n.z)).filter(n=>n>0),o=Math.max(1,Math.min(...a,Math.hypot(this.shipPos[0],this.shipPos[2])||1/0)),s=Math.max(o*1.5,...a);return{key:this._holoKey,bodies:t,minDist:o,maxDist:s,targetId:this.targetBodyId,starColor:this.system.star.colorHex,ship:{x:this.shipPos[0],z:this.shipPos[2]}}}updateInteriorCamera(e){let t=this.interior;t.getEye(this._intEye),t.getQuat(this._intQuat),this.camera.position.copy(this._intEye).multiplyScalar(.001).applyQuaternion(this.shipQuat),this.camera.quaternion.copy(this.shipQuat).multiply(this._intQuat),this.camera.up.set(0,1,0).applyQuaternion(this.shipQuat);let a=72+this.hyperSpeedFactor*6;Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=_.MathUtils.damp(this.camera.fov,a,7.5,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(this.camera.position),this.currentCamUp.copy(this.camera.up)}findBody(e){return e===_a?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===_a?{position:[0,0,0],velocity:[0,0,0]}:Ft(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let o=this.cameraTrauma*this.cameraTrauma*9e-4;if(mt.set(0,0,-1).applyQuaternion(this.shipQuat),It.set(0,1,0).applyQuaternion(this.shipQuat),Ra.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(It).addScaledVector(Ra,-.85).addScaledVector(mt,-.48),this.hangarFillLight.intensity=.74*_.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera(e);return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let s=Math.sin(this.titleOrbitAngle)*.0055*this.camScale,n=(.0155+Math.cos(this.titleOrbitAngle*.7)*.002)*this.camScale;la.copy(mt).multiplyScalar(-.024*this.camScale).addScaledVector(It,n).addScaledVector(Ra,.014*this.camScale+s),this.camera.position.copy(la),this.camera.up.copy(It),ka.copy(Ra).multiplyScalar(-.0045*this.camScale).addScaledVector(It,-.0045*this.camScale).addScaledVector(mt,.006*this.camScale),this.camera.lookAt(ka),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let s=Math.max(.026*this.camScale,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*s,r=Math.sin(this.orbitPitch)*s+.003*this.camScale,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*s;la.copy(Ra).multiplyScalar(n).addScaledVector(It,r).addScaledVector(mt,-l),this.currentCamPos.lerp(la,1-Math.exp(-9*e)),this.currentCamUp.lerp(It,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),qe.crossVectors(la,this.currentCamUp).normalize(),ka.copy(qe).multiplyScalar(-.0052*this.camScale),this.camera.lookAt(ka),this.hangarFillLight.intensity=1.25;return}if(this.interiorActive)this.updateInteriorCamera(e);else if(this.cameraMode==="orbit"){let s=Math.max(.022*this.camScale,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*s,r=Math.sin(this.orbitPitch)*s,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*s;la.copy(Ra).multiplyScalar(n).addScaledVector(It,r).addScaledVector(mt,-l),this.currentCamPos.lerp(la,1-Math.exp(-9*e)),this.currentCamUp.lerp(It,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let s=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;Qs.copy(this.shipQuat).slerp(this.targetQuat,s),as.set(0,0,-1).applyQuaternion(Qs),Fr.set(0,1,0).applyQuaternion(Qs),qe.copy(Fr),(this.isLanded||a<4)&&(Jo.set(...t).normalize(),qe.lerp(Jo,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=So(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=(.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005)*this.camScale,h=(.0115-l*.0046-this.hyperSpeedFactor*.0024)*this.camScale;la.copy(as).multiplyScalar(-c).addScaledVector(qe,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(la,u),this.currentCamUp.lerp(qe,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=o+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=(-.003+l*.0042+this.hyperSpeedFactor*.0024)*this.camScale;ka.copy(as).multiplyScalar(.018*this.camScale).addScaledVector(qe,p),this.camera.lookAt(ka);let g=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-g)>.05&&(this.camera.fov=_.MathUtils.damp(this.camera.fov,g,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,o,s,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),es.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(qe.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(qe.set(0,0,0),this.camera.position,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.lookAt(this.camera.position)),qe.set(r,l,c);for(let O of this.asteroidBeltVisuals)O.update(qe,this.simTimeS);let h=Jo.set(t[0],t[1],t[2]).normalize(),u=h.dot(es),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-o/(d*1.05))):0,g=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(es).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let m=2.65+this.system.star.luminosity*.35,y=Math.max(0,Math.min(1,(u+.06)/.22)),w=m*(1-p*(1-y*.92));if(this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.intensity=this.overlayView==="hangar"?2.4:w,this.sunLight.color.set(this.system.star.colorHex),p>.02){let O=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=_.MathUtils.lerp(this.sunLight.color.r,1,O*.65),this.sunLight.color.g=_.MathUtils.lerp(this.sunLight.color.g,.58,O*.65),this.sunLight.color.b=_.MathUtils.lerp(this.sunLight.color.b,.26,O*.72)}this.interiorActive&&(qa.copy(this.shipQuat).invert(),qe.copy(es).applyQuaternion(qa),this.interior.setSun(qe,this.sunLight.color,w));let S=Co(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let O=S.midSkyColor,K=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+O[0]*.95),Math.min(1,.2+O[1]*.95),Math.min(1,.24+O[2]*.95)),this.hemiLight.groundColor.setRGB(K[0]*.42+.04,K[1]*.42+.04,K[2]*.42+.03);let ee=Math.max(.45,Math.min(1.25,.48+S.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*g*ee)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*g*Math.min(.36,.14+S.opticalDepth*.14),qe.copy(h).negate();let M=Math.max(0,1-o/(e.body.radius*1.4)),v=Math.max(0,u);this.bounceLight.position.copy(qe),this.bounceLight.intensity=this.overlayView==="hangar"?.35:M*v*_.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,S.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,S.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,S.horizonColor[2]*.95):.5);let C=Pi(u,Ne(t)-e.body.radius,e.body.radius,d,S.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(C),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=C*.94);let T=this.camera.position,f=r-T.x,A=l-T.y,x=c-T.z,R=[{kind:"star",pv:null,distSq:f*f+A*A+x*x,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],k=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),G=k?.lowRes?k:null;this.flareOccluders.length=0;for(let O of this.system.planets){let K=this.planetVisuals.get(O.id);if(!K)continue;let ee=Ft(O,this.system.planets,this.simTimeS);Sa.set(ee.position[0]-this.shipPos[0],ee.position[1]-this.shipPos[1],ee.position[2]-this.shipPos[2]),this.flareOccluders.push({x:Sa.x,y:Sa.y,z:Sa.z,r:O.radius+(O.atmosphere.enabled?O.atmosphere.height*.12:0)});let ie=!this.orbitingStarMode&&O.id===e.body.id;!G&&K.lowRes&&Sa.length()<O.radius*Bl&&(G=K),K===G&&K.advanceDetailUpgrade();let U=ie?o:Sa.length()-O.radius,me=ga.fromArray(ee.position).negate().normalize();K.update(Sa,me,this.system.star.colorHex,h,U,ie,this.simTimeS,T);let B=Sa.x-T.x,Z=Sa.y-T.y,te=Sa.z-T.z,ae=B*B+Z*Z+te*te,he=O.atmosphere.enabled?O.radius+O.atmosphere.height:0,Pe=O.atmosphere.enabled&&ae<he*he;R.push({kind:"planet",pv:K,distSq:ae,insideAtmo:Pe,baseOrder:10,localSkyOrder:500})}Ai(R);for(let O of R)O.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(O.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(O.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=O.baseOrder+1):O.pv&&O.pv.setRenderOrder(O.baseOrder,O.insideAtmo,O.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let z=Ne(a),L=Math.min(.18,z*.08)*Math.min(12,Math.max(1,this.timeWarp)),D=z>.002?xe(a):[0,0,-1],F=.07;for(let O=0;O<this.dustCount;O++){let K=this.dustPositions[O*3]-D[0]*L*n,ee=this.dustPositions[O*3+1]-D[1]*L*n,ie=this.dustPositions[O*3+2]-D[2]*L*n;K>F&&(K-=F*2),K<-F&&(K+=F*2),ee>F&&(ee-=F*2),ee<-F&&(ee+=F*2),ie>F&&(ie-=F*2),ie<-F&&(ie+=F*2),this.dustPositions[O*3]=K,this.dustPositions[O*3+1]=ee,this.dustPositions[O*3+2]=ie}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let I=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||I<.02?0:I*Math.min(.32,Math.max(0,z-.06)*.09)}projectDirection(e){return ya.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:ya.z>=-1&&ya.z<=1&&Math.abs(ya.x)<=.96&&Math.abs(ya.y)<=.94,x:(ya.x+1)*.5,y:(1-ya.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Ne(t),o={visible:!1,x:.5,y:.5},s={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(ga.set(t[0],t[1],t[2]).normalize(),o=this.projectDirection(ga),ga.negate(),s=this.projectDirection(ga)),this.targetBodyId==="star-prime")ga.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=Ft(r,this.system.planets,this.simTimeS);ga.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=ga.lengthSq()>1?this.projectDirection(ga):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:o,retrograde:s,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Ea(this.shipPos,this.system,this.simTimeS),t=ct(this.shipPos,e.bodyPos),o=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:ct(this.shipVel,e.bodyVel),s=Ne(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:Zt(e.body,this.simTimeS,xe(t)),{slopeDeg:r,surfaceRadiusKm:l}=ca(e.body,n),c=s-l,h=xo(e.body,s-e.body.radius);this.emitTelemetry(e,t,o,s,c,h,r)}emitTelemetry(e,t,a,o,s,n,r){let l=Ne(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,g=c?l:o,m=gi(h,u,d,p),y=xe(h),w=na(u,y),S=Ne(ct(u,ye(y,w))),M=e.body.id,v=e.body.name,C=o;if(this.targetBodyId==="star-prime")M="star-prime",v=this.system.star.name,C=l;else{let x=this.system.planets.find(k=>k.id===this.targetBodyId)||e.body,R=Ft(x,this.system.planets,this.simTimeS);M=x.id,v=x.name,C=Ne(ct(R.position,this.shipPos))}let T=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":yi(this.isLanded,s,e.body,m,o,this.hyperSpeedActive||this.hyperStopping),f=c?"star":e.body.category,A={interior:{mode:this.eva?"eva":this.interiorMode,prompt:this.walkingInside?this.interior.getInteraction(this.interiorContext()):null},eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,armed:!!this.eva.armed,running:!!this.eva.running,runBlend:this.eva.runBlend??0,aimZoom:!!this.evaAimZoom,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=Gr,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,g-p),terrainAltitudeM:c?Math.max(0,(g-p)*1e3):Math.max(0,s*1e3),speedMs:Ne(u)*1e3,verticalSpeedMs:w*1e3,horizontalSpeedMs:S*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:T,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:f,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:M,targetBodyName:v,targetDistanceKm:C,orbital:m,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r,selectedWeapon:this.selectedWeapon,weaponFlashKind:this.elapsedRealS<this.weaponFlashUntilS?this.weaponFlashKind:null};this.interior.setStatus({speedMs:A.speedMs,altitudeKm:A.altitudeKm,throttle:A.throttle,fuelPct:A.fuelPct,hullTempC:A.hullTempC,phase:(T||"").toUpperCase().replace("_"," "),targetName:A.targetBodyName,targetDistanceKm:A.targetDistanceKm,systemName:A.systemName,starClass:A.starClass,gear:A.gearDeployed,hyper:A.hyperSpeedActive,targetId:A.targetBodyId,bodies:this.system.planets.filter(x=>x.category==="planet"||x.category==="dwarf_planet").map(x=>({id:x.id,name:x.name,category:x.category,color:Ys[x.biome]??13624319}))}),this.callbacks.onTelemetry(A)}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let o=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(o,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(o,5)}else this.frameId=window.setTimeout(e,90)}sampleShipClearance(e,t,a){let o=this.flareShipMeshes;o.length=0;let s=c=>{if(c.visible){c.isMesh&&!c.material?.transparent&&!c.material?.isShaderMaterial&&o.push(c);for(let h of c.children)s(h)}};if(this.builtShip?.root&&s(this.builtShip.root),this.evaModel?.group?.parent&&s(this.evaModel.group),o.length===0)return 1;let n=this.camera.aspect||1,r=Math.max(a,.02),l=0;for(let[c,h]of ti)zr.set(e+c*r*.8/n,t+h*r*.8),ei.setFromCamera(zr,this.camera),ei.intersectObjects(o,!1).length===0&&l++;return l/ti.length}probeSunOcclusion(){let e=this.lensFlare,t=this.system?.star;if(!e||!t||!this.starSurfaceMat||t.isBlackHole||t.isPulsar||this.overlayView==="hangar"){e&&(e.depthClear=1);return}let a=this.camera.position;Ca.copy(this.starGroup.position).sub(a);let o=Ca.length();if(this.camera.updateMatrixWorld(),this.camera.getWorldDirection(ts),o<=t.radius*1.05||Ca.dot(ts)/o<=.02){e.depthClear=1;return}e.sampleOcclusion(this.camera,this.starGroup.position,t.radius)}updateLensFlare(e){let t=this.lensFlare,a=this.system?.star,o=a&&this.starSurfaceMat&&!a.isBlackHole&&!a.isPulsar&&this.overlayView!=="hangar",s=0,n=0,r=0,l=.1;if(o){let c=this.camera.position;Ca.copy(this.starGroup.position).sub(c);let h=Ca.length();if(h>a.radius*1.05&&(Ca.multiplyScalar(1/h),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(ts),Ca.dot(ts)>.02)){ya.copy(c).addScaledVector(Ca,1).project(this.camera),n=ya.x,r=ya.y;let u=Math.asin(Math.min(1,a.radius/h)),d=_.MathUtils.degToRad(this.camera.fov)*.5;l=Math.tan(u)/Math.tan(d);let p=1;for(let w of this.flareOccluders){let S=w.x-c.x,M=w.y-c.y,v=w.z-c.z,C=Math.hypot(S,M,v);if(C>=h)continue;if(C<=w.r){p=0;break}let T=Math.asin(w.r/C),f=(S*Ca.x+M*Ca.y+v*Ca.z)/C,A=Math.acos(Math.min(1,Math.max(-1,f)));if(A>=T+u)continue;let x=_.MathUtils.smoothstep(A,T-u,T+u);T<u&&(x=Math.max(x,1-(T/u)**2)),p=Math.min(p,x)}p>0&&(p*=this.sampleShipClearance(n,r,l)),p>0&&(p*=t.depthClear);let g=Math.max(Math.abs(n),Math.abs(r)),m=1-_.MathUtils.smoothstep(g,1,1.7),y=_.MathUtils.clamp(.55+.45*(a.luminosity??1),.5,1.3);s=p*m*y}}this.flareVisibility=s>0?_.MathUtils.damp(this.flareVisibility,s,s>this.flareVisibility?10:14,e):0,o&&this.flareColor.set(a.colorHex).lerp(zl,.4),t.update({ndcX:n,ndcY:r,intensity:this.flareVisibility,size:l,color:this.flareColor,time:this.elapsedRealS})}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t);let a=this.isSoftwareGl?1:Math.min(window.devicePixelRatio,this.interiorActive?1.5:2);if(this._pixelRatio!==a&&(this._pixelRatio=a,this.renderer.setPixelRatio(a),this.handleResize()),this.interiorActive){this.interior.renderOpaque(this.camera.fov,this.camera.aspect,this._intEye,this._intQuat);let o=this.renderer.getContext(),s=this.renderer.state.buffers.stencil,n=this.renderer.autoClear;this.renderer.autoClear=!1,s.setLocked(!1),s.setTest(!0),s.setFunc(o.EQUAL,0,255),s.setOp(o.KEEP,o.KEEP,o.KEEP),s.setMask(0),s.setLocked(!0),this.renderer.render(this.scene,this.camera),s.setLocked(!1),s.setTest(!1),this.renderer.autoClear=n,this.probeSunOcclusion(),this.interior.renderTransparent()}else this.renderer.render(this.scene,this.camera),this.probeSunOcclusion();this.bloom?.render(),this.lensFlare&&(this.updateLensFlare(t),this.lensFlare.render()),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),e.removeEventListener("contextmenu",this.onContextMenu),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose(),this.lensFlare?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.weapons?.dispose(),this.interior.dispose();for(let t of this.hyperTrails)t.dispose();this.clearEva(),this.evaModel?.dispose(),this.scene.remove(this.builtShip.engineLight),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Ol={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function Re(i,e=16,t=""){let a=Ol[i]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Xe(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Nl(i,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:i<100?{value:i.toFixed(1),unit:"km"}:{value:Math.round(i).toLocaleString(),unit:"km"}}function Hl(i){let e=i/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(i).toLocaleString(),unit:"m/s"}}function Nr(i){return Number.isFinite(i)?i<0?"SUB":`${Math.round(i)} km`:"ESC"}var $l={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},Ul=[["surface_level","Level"]],ql=[1,10,100,1e3];function Hr(i){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
        ${Re("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${Re("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${Re("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${Re("pause",16)}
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

    <div class="eva-weapon-hud hidden" data-role="eva-weapon-hud" role="group" aria-label="EVA Weapon Slot">
      <button type="button" tabindex="-1" data-action="eva-weapon" class="weapon-trigger-btn is-plasma" title="Equip / Unarm Plasma Pistol (1)">
        <span class="weapon-dot"></span>
        <span class="weapon-name" data-role="eva-weapon-name">PLASMA PISTOL</span>
        <kbd>1</kbd>
      </button>
    </div>

    <div class="walk-dot" aria-hidden="true"></div>
    <div class="interact-prompt hidden" data-role="interact-prompt" aria-live="polite"></div>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <div class="surface-controls hidden" data-role="surface-controls"></div>
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${Re("chevronUp",14)}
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
          ${Re("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${Ul.map(([E,Ze])=>`
            <button type="button" tabindex="-1" data-sas="${E}" class="sas-btn" title="Align ship level with horizon">${Ze}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${Re("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${Re("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${Re("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${ql.map(E=>`
              <button type="button" tabindex="-1" data-warp="${E}" class="warp-btn tabular-nums">${E}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let o=a.querySelector('[data-role="hyper-vignette"]'),s=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),g=a.querySelector('[data-role="dom-meta"]'),m=a.querySelector('[data-role="phase-label"]'),y=a.querySelector('[data-role="vel-wrap"]'),w=a.querySelector('[data-role="vel-val"]'),S=a.querySelector('[data-role="vel-unit"]'),M=a.querySelector('[data-role="alt-val"]'),v=a.querySelector('[data-role="alt-unit"]'),C=a.querySelector('[data-role="apoapsis"]'),T=a.querySelector('[data-role="periapsis"]'),f=a.querySelector('[data-role="vspeed"]'),A=a.querySelector('[data-role="atm-bar"]'),x=a.querySelector('[data-role="hull-temp"]'),R=a.querySelector('[data-role="mute-btn"]'),k=a.querySelector('[data-role="weapons-hud"]'),G=a.querySelector('[data-role="eva-weapon-hud"]'),z=a.querySelector('button[data-action="eva-weapon"]'),L=a.querySelector('[data-role="eva-weapon-name"]'),D=a.querySelector('button[data-fire="laser"]'),F=a.querySelector('button[data-fire="plasma"]'),I=a.querySelector('[data-role="surface-controls"]'),O=a.querySelector('[data-role="interact-prompt"]'),K=a.querySelector('[data-role="dock-toggle"]'),ee=a.querySelector('[data-role="flight-dock"]'),ie=a.querySelector("#hud-throttle"),U=a.querySelector('[data-role="thr-pct"]'),me=a.querySelector('[data-role="thr-toggle"]'),B=a.querySelector('[data-role="hyper-btn"]'),Z=a.querySelector('[data-role="hyper-label"]'),te=a.querySelector('[data-role="circ-btn"]'),ae=a.querySelector('[data-role="brake-btn"]'),he=a.querySelector('[data-role="land-btn"]'),Pe=a.querySelector('[data-role="land-label"]'),Le=a.querySelector('[data-role="antigrav-btn"]'),fe=a.querySelector('[data-role="cam-label"]'),Se=[...a.querySelectorAll("[data-sas]")],rt=[...a.querySelectorAll("[data-warp]")],yt=null,Qe=null,Fe=null;ie.addEventListener("input",()=>{i.onThrottleChange(Number(ie.value)/100)}),a.addEventListener("pointerdown",E=>{let Ze=E.target.closest("button[data-fire]");if(Ze&&Qe===null){E.preventDefault(),Qe=E.pointerId,Fe=Ze.dataset.fire,Ze.setPointerCapture(E.pointerId),Ze.classList.add("is-firing"),i.onWeaponHold?.(Fe,!0);return}let Me=E.target.closest("button[data-roll]");!Me||yt!==null||(E.preventDefault(),yt=E.pointerId,Me.setPointerCapture(E.pointerId),i.onRollChange(Number(Me.dataset.roll)))});let dt=E=>{if(E.pointerId===Qe){Qe=null;let Ze=Fe;Fe=null,D?.classList.remove("is-firing"),F?.classList.remove("is-firing"),Ze&&i.onWeaponHold?.(Ze,!1)}E.pointerId===yt&&(yt=null,i.onRollChange(0))};a.addEventListener("pointerup",dt),a.addEventListener("pointercancel",dt),a.addEventListener("click",E=>{let Ze=E.target.closest("button[data-sas]");if(Ze){Ze.blur();let j=Ze.dataset.sas,oe=t?.sasMode;i.onSASChange(oe===j?"off":j);return}let Me=E.target.closest("button[data-warp]");if(Me){Me.blur(),i.onTimeWarpChange(Number(Me.dataset.warp));return}let et=E.target.closest("button[data-action]");if(!et)return;et.blur();let Ce=et.dataset.action;if(Ce==="map")i.onOpenMap();else if(Ce==="hangar")i.onOpenHangar();else if(Ce==="mute")i.onToggleMute();else if(Ce==="pause")i.onPause();else if(Ce==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),ee.classList.toggle("hidden",e),K.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),K.innerHTML=e?`${Re("chevronUp",14)}<span>Show Controls</span>`:`${Re("chevronDown",14)}<span>Hide Controls</span>`;else if(Ce==="thr-toggle"){let j=t?.throttle??0;i.onThrottleChange(j>.05?0:1)}else if(Ce==="hyper")i.onToggleHyperSpeed();else if(Ce==="circularize")i.onAutopilot("circularize");else if(Ce==="brake")i.onBrake();else if(Ce==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?i.onLowApproach():i.onAutopilot("descent");else if(Ce==="antigrav")i.onToggleAntiGravity();else if(Ce==="eva-weapon")i.onToggleEvaWeapon?.();else if(Ce==="camera"){let j=["chase","cockpit","orbit"],oe=t?.cameraMode||"chase",_e=j[(j.indexOf(oe)+1)%j.length];i.onCameraChange(_e)}});function We(E,Ze,Me){let et=(Ce,j)=>{j.visible?(Ce.style.opacity="1",Ce.style.transform=`translate3d(${(j.x*Ze).toFixed(1)}px, ${(j.y*Me).toFixed(1)}px, 0)`):Ce.style.opacity="0"};et(c,E.prograde),et(h,E.retrograde),et(u,E.target)}function Jt(E){R.setAttribute("aria-label",E?"Unmute Audio":"Mute Audio"),R.innerHTML=E?Re("volumeX",16,"color:#94a3b8;"):Re("volume2",16)}function Ht(E){t=E,a.dataset.flightPhase=E.flightPhase;let Ze=E.interior?.mode,Me=Ze==="walk",et=Ze==="helm";a.classList.toggle("on-foot",!!E.eva||Me),a.classList.toggle("walking",Me),a.classList.toggle("eva",!!E.eva),a.classList.toggle("eva-unarmed",!!E.eva&&!E.eva.armed),a.classList.toggle("eva-aim",!!E.eva?.armed&&!!E.eva?.aimZoom),a.classList.toggle("eva-run",!!E.eva?.running);let Ce=Me?E.interior.prompt:null;if(O.classList.toggle("hidden",!Ce),Ce){let J=`${Ce.key?`<kbd>${Ce.key}</kbd>`:""}${Ce.label}`;O.dataset.text!==J&&(O.dataset.text=J,O.innerHTML=J)}if(k.classList.toggle("hidden",!et||!!E.hyperSpeedActive),G.classList.toggle("hidden",!E.eva),E.eva&&(z?.classList.toggle("is-selected",!!E.eva.armed),z?.classList.toggle("is-unarmed",!E.eva.armed),L&&(L.textContent=E.eva.armed?"PLASMA PISTOL":"UNARMED")),D?.classList.toggle("is-selected",E.selectedWeapon!=="plasma"),F?.classList.toggle("is-selected",E.selectedWeapon==="plasma"),I.classList.toggle("hidden",!E.eva&&!Me&&!et),Me)I.textContent="WASD Move \xB7 Mouse Look \xB7 F Use station \xB7 Walk to the glowing console to take the helm";else if(et)I.textContent="V Change view \xB7 Mouse steer \xB7 W/S Thrust \xB7 Q/E Roll \xB7 Click/J Laser \xB7 RMB/K Plasma \xB7 F Stand up";else if(E.eva){let J=E.eva.mouseLocked?E.eva.armed?"Mouse aim \xB7 Esc release":"Mouse orbit \xB7 Esc release":E.eva.armed?"Click/drag aim":"Drag orbit view",q=E.eva.canBoard?"F Board":"Return to ship";I.textContent=E.eva.armed?`1 Unarm \xB7 WASD Walk \xB7 Shift Run \xB7 Space Jump \xB7 Click/J Fire \xB7 RMB Zoom \xB7 ${J} \xB7 ${q} (${Math.round(E.eva.distanceM)} m)`:`1 Plasma Pistol \xB7 WASD Walk \xB7 Shift Run \xB7 Space Jump \xB7 ${J} \xB7 Wheel Zoom \xB7 ${q} (${Math.round(E.eva.distanceM)} m)`}let j=Math.max(0,Math.min(1,E.hyperSpeedFactor));o.style.opacity=j>.02?String(j*.72):"0";let oe=E.weaponFlashKind==="laser",_e=E.weaponFlashKind==="plasma",ot=E.eva?"#38e8ff":"#e2e8f0",ft=E.eva?"#67e8f9":"#f59e0b";s.setAttribute("stroke",oe?"#ff4d4d":_e?"#a5f3fc":E.hyperSpeedActive?"#67e8f9":ot),s.setAttribute("stroke-opacity",oe||_e?"0.98":E.hyperSpeedActive||E.eva?"0.88":"0.6"),n.setAttribute("stroke",oe?"#ff4d4d":_e?"#a5f3fc":E.hyperSpeedActive?"#67e8f9":ot),r.setAttribute("fill",oe?"#ff3333":_e?"#a5f3fc":E.hyperSpeedActive?"#38bdf8":ft),l.setAttribute("stroke",oe?"#ff4d4d":_e?"#a5f3fc":E.hyperSpeedActive?"#38bdf8":ft),a.classList.toggle("reticle-flash",!!(oe||_e)),d.textContent=E.targetBodyName,p.textContent=E.dominantBodyName;let vt=E.dominantBodyCategory==="star"?E.starClass==="BH"?"BLACK HOLE":E.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${E.starClass} STAR`:E.dominantBodyCategory.replace("_"," ").toUpperCase();g.textContent=`${E.systemName} \xB7 ${vt}`,m.textContent=E.eva?"ON FOOT":Me?"ABOARD":$l[E.flightPhase]||E.flightPhase.toUpperCase(),m.className="telemetry-phase "+(E.flightPhase==="hyperdrive"?"phase-hyperdrive":E.flightPhase==="landed"?"phase-landed":E.flightPhase==="descent"||E.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let Lt=E.eva?{value:E.eva.speed.toFixed(1),unit:"m/s"}:Hl(E.speedMs);w.textContent=Lt.value,S.textContent=Lt.unit,y.classList.toggle("is-hyper",E.hyperSpeedActive);let wt=E.eva?{value:E.eva.height.toFixed(1),unit:"m AGL"}:Nl(E.altitudeKm,E.terrainAltitudeM);M.textContent=wt.value,v.textContent=wt.unit,C.textContent=Nr(E.orbital.apoapsisKm),T.textContent=Nr(E.orbital.periapsisKm);let $t=Math.round(E.verticalSpeedMs);f.textContent=`${$t>=0?`+${$t}`:$t} m/s`,f.style.color=$t<-25&&E.terrainAltitudeM<1e3?"#fbbf24":"",A.textContent=`ATM ${E.atmPressureAtm.toFixed(2)} bar`;let xt=Math.round(E.hullTempC),ra=xt>340;x.className=ra?"telemetry-heat-warn":"",x.innerHTML=ra?`${Re("flame",12)}HULL ${xt}\xB0C`:`HULL ${xt}\xB0C`;let Rt=Math.round(E.throttle*100);U.textContent=`${Rt}%`,document.activeElement!==ie&&(ie.value=String(Rt)),me.textContent=E.throttle>.05?"Cut":"Full",Se.forEach(J=>{J.classList.toggle("is-active",E.sasMode===J.dataset.sas)});let V=E.hyperSpeedActive||E.flightPhase!=="landed"&&E.terrainAltitudeM>=8e3;B.disabled=!V,B.title=V?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",B.classList.toggle("is-active",E.hyperSpeedActive),B.classList.toggle("is-ready",!E.hyperSpeedActive&&V),Z.textContent=E.hyperSpeedActive?"Hyper Active":"Hyper Speed",te&&te.classList.toggle("is-active",E.autopilotMode==="circularize"),ae.classList.toggle("is-active",E.autopilotMode==="brake"),ae.disabled=E.flightPhase==="landed"||E.speedMs<.5;let N=E.dominantBodyLandable&&E.flightPhase!=="landed";he.classList.toggle("hidden",!N),he.classList.toggle("is-active",E.autopilotMode==="descent"),Pe.textContent=E.autopilotMode==="descent"?"Landing Active":E.altitudeKm>28?"Descend & Land":"Auto-Land",Le&&(Le.setAttribute("aria-checked",String(E.antiGravityEnabled)),Le.classList.toggle("is-active",E.antiGravityEnabled)),fe.textContent=E.cameraMode==="chase"?"Chase":E.cameraMode==="cockpit"?"Interior":"Orbit Cam",rt.forEach(J=>{J.classList.toggle("is-active",Number(J.dataset.warp)===E.timeWarp)})}function Yt(E){a.classList.toggle("hidden",!E)}return{element:a,updateTelemetry:Ht,updateNavMarkers:We,updateMute:Jt,setVisible:Yt}}function $r(i){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
          ${Re("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${Re("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${Re("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${Re("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${Re("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),o=e.querySelector('[data-role="speed"]'),s=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?i.onResume():h==="hangar"?i.onOpenHangar():h==="map"?i.onOpenMap():h==="new-system"?i.onNewSystem():h==="title"&&i.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,o.textContent=`${Math.round(l.speedMs)} m/s`,s.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var Wl=[{id:"interceptor",label:"Sirocco Interceptor",note:"Starfighter \xB7 Quad blasters"},{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Kl=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],jl=[{id:"bent_foils",label:"Bent Solar Foils",note:"Interceptor \xB7 Twin plasma"},{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],Yl=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Xl=[{id:"weapons_array",label:"Heavy Plasma Core",note:"+40 s Isp \xB7 Overcharge"},{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],Ql=Object.entries(lo);function Ur(i){let e={...La},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
            ${Re("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${Re("x",16)}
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
  `;let a=t.querySelector('[data-role="caption-name"]'),o=t.querySelector("#ship-name-input"),s=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),g=t.querySelector('[data-group="utility"]');c.innerHTML=Ql.map(([M,v])=>`
    <button type="button" data-key="finish" data-val="${M}" aria-label="Select ${Xe(v.label)} Finish" title="${Xe(v.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${v.primaryHex};" data-swatch-check="${M}"></span>
      <span class="swatch-label">${Xe(v.label.split(" ")[0])}</span>
    </button>
  `).join("");let m=(M,v,C)=>{M.innerHTML=C.map(T=>`
      <button type="button" data-key="${v}" data-val="${T.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Xe(T.label)}</span>
        <span class="hangar-list-note">${Xe(T.note)}</span>
      </button>
    `).join("")},y=(M,v,C,T=!1)=>{M.innerHTML=C.map(f=>`
      <button type="button" data-key="${v}" data-val="${f.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Xe(f.label)}</div>
        <div class="hangar-tile-note ${T?"font-mono":""}">${Xe(f.note)}</div>
      </button>
    `).join("")};m(h,"hull",Wl),m(u,"engine",Kl),y(d,"wings",jl),y(p,"gear",Yl),y(g,"utility",Xl,!0),o.addEventListener("input",()=>{i.onChange({...e,name:o.value})}),t.addEventListener("click",M=>{let v=M.target.closest("button[data-action]");if(v){v.blur(),v.dataset.action==="reset"?i.onChange({...La}):v.dataset.action==="close"&&i.onClose();return}let C=M.target.closest("button[data-key][data-val]");if(C){let T=C.dataset.key,f=C.dataset.val;i.onChange({...e,[T]:f})}});function w(M){e={...M};let v=Na(M);a.textContent=M.name,document.activeElement!==o&&o.value!==M.name&&(o.value=M.name),s.textContent="\u221E",n.textContent=v.surfaceTWR.toFixed(2),r.textContent=`${v.dryMassTons} t`,l.textContent=`${v.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(C=>{let T=M[C.dataset.key]===C.dataset.val;C.classList.toggle("is-active",T)}),t.querySelectorAll("[data-swatch-check]").forEach(C=>{let T=M.finish===C.dataset.swatchCheck;C.innerHTML=T?Re("check",14):""})}function S(M){t.classList.toggle("hidden",!M)}return w(e),{element:t,update:w,setVisible:S}}var Zl={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Jl={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},qr={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function Wr(i){let e="system",t="planet-1",a="all",o="4219",s={x:0,y:0,z:0},n="all",r=Ia(s),l=(r.find(v=>v.isBlackHole)||r[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function g(){return n==="exotic"?r.filter(v=>v.isBlackHole||v.isPulsar||v.spectralClass==="WD"||v.spectralClass==="RG"||v.spectralClass==="O"):n==="habitable"?r.filter(v=>v.hasHabitableWorld):r}function m(v,C,T){s={x:s.x+v,y:s.y+C,z:s.z+T},r=Ia(s),l=(r.find(A=>A.isBlackHole)||r[0]).id,y()}function y(){if(!c||!u)return;let v=c,C=h,T=r.find(F=>F.id===l)||r[0],f=g(),A=t==="star-prime",x=A?null:v.planets.find(F=>F.id===t)||v.planets[0],R=v.planets.filter(F=>F.parentId===null),k=Math.max(...R.map(F=>F.orbitRadius*(1+F.orbitEccentricity*.45)),735e3),G=a==="all"?v.planets:a==="planet"?v.planets.filter(F=>F.category==="planet"||F.category==="moon"):v.planets.filter(F=>F.category===a),z=e==="system"?`${Xe(v.star.classificationLabel)} \xB7 ${v.star.solarMasses} M\u2609 \xB7 ${v.planets.length} Bodies \xB7 ${v.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Xe(v.name)}`,L=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Xe(o)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${Re("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${Re("disc",14)}
            Jump to Black Hole
          </button>
        `,D="";if(e==="system"){let F=v.asteroidBelts.map(B=>{let Z=34+B.innerRadiusKm/k*204,te=34+B.outerRadiusKm/k*204,ae=(Z+te)*.5,he=Math.max(4,te-Z);return`<circle cx="270" cy="270" r="${ae}" fill="none" stroke="${B.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${B.composition==="icy"?.14:.16}" stroke-width="${he}" stroke-dasharray="2 5" />`}).join(""),I="";v.star.isBlackHole?I=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:v.star.isPulsar?I=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:I=`
          <circle cx="270" cy="270" r="20" fill="${v.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${v.star.colorHex}" />
        `;let O=R.map((B,Z)=>{let te=34+B.orbitRadius/k*204,ae=B.orbitEccentricity,he=te*Math.sqrt(Math.max(.15,1-ae*ae)),Pe=te*ae,Le=B.category==="comet"?Z*53%360:0,fe=Le*Math.PI/180,Se=B.orbitPhase0+(B.category==="comet"?0:Z*.62),rt=Math.cos(Se)*te-Pe,yt=Math.sin(Se)*he,Qe=270+rt*Math.cos(fe)-yt*Math.sin(fe),Fe=270+rt*Math.sin(fe)+yt*Math.cos(fe),dt=t===B.id,We=C===B.id,Jt=v.planets.filter(_e=>_e.parentId===B.id),Ht=Qe-270,Yt=Fe-270,E=Math.sqrt(Ht*Ht+Yt*Yt)||1,Ze=Qe+Ht/E*22,Me=Fe+Yt/E*22,et=B.biome==="gas_giant"||B.biome==="ringed_ice_giant"?8:B.category==="planet"?5.6:B.category==="dwarf_planet"?4.4:3.8,Ce=270-Pe*Math.cos(fe),j=270-Pe*Math.sin(fe),oe=Jt.map((_e,ot)=>{let ft=Qe+Math.cos(_e.orbitPhase0+ot)*16,vt=Fe+Math.sin(_e.orbitPhase0+ot)*16,Lt=t===_e.id;return`
                <g data-select-body="${_e.id}" style="cursor:pointer;">
                  <circle cx="${Qe}" cy="${Fe}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${Lt?`<circle cx="${ft}" cy="${vt}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${ft}" cy="${vt}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${Ce}" cy="${j}" rx="${te}" ry="${he}" ${Le?`transform="rotate(${Le} ${Ce} ${j})"`:""} fill="none" stroke="${dt?"#f59e0b":B.category==="comet"?"#22d3ee":B.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${dt?.95:B.category==="comet"?.42:.65}" stroke-width="${dt?1.5:.9}" ${dt?"":`stroke-dasharray="${B.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${B.id}" style="cursor:pointer;">
                ${B.category==="comet"?`<line x1="${Qe}" y1="${Fe}" x2="${Ze}" y2="${Me}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${B.rings.enabled?`<ellipse cx="${Qe}" cy="${Fe}" rx="12.5" ry="4.2" transform="rotate(-22 ${Qe} ${Fe})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${dt?`<circle cx="${Qe}" cy="${Fe}" r="${et+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${We?`<circle cx="${Qe}" cy="${Fe}" r="${et+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${Qe}" cy="${Fe}" r="${et}" fill="${qr[B.biome]}" />
                <text x="${Qe+et+5}" y="${Fe+3.5}" fill="${dt?"#f8fafc":B.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Xe(B.name)}</text>
              </g>
              ${oe}
            </g>
          `}).join(""),K=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([B,Z])=>`
            <button type="button" data-body-filter="${B}" class="filter-pill-btn ${a===B?"is-active":""}">${Z}</button>
          `).join(""),ee=G.map(B=>{let Z=t===B.id,ae=C===B.id?'<span style="color:#38bdf8;">HERE</span>':B.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':B.category==="dwarf_planet"?"DWARF":B.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${B.id}" class="body-item-btn ${Z?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${qr[B.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${B.parentId?`\u21B3 ${Xe(B.name)}`:Xe(B.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ae}</span>
            </button>
          `}).join(""),ie="";A?ie=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Xe(v.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${v.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Xe(v.star.classificationLabel)}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">${v.star.isBlackHole?"EVENT HORIZON":"PHOTOSPHERE RADIUS"}</div>
                <div class="dossier-stat-val">${Math.round(v.star.radius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">STELLAR MASS</div>
                <div class="dossier-stat-val">${v.star.solarMasses} M\u2609</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SAFE ORBIT DISTANCE</div>
                <div class="dossier-stat-val">${Math.round(v.star.safeOrbitRadius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">PHENOMENA</div>
                <div class="dossier-stat-val">${v.star.isBlackHole?"Lensing & Jets":v.star.isPulsar?"Lighthouse Beams":`${v.star.temperatureK.toLocaleString()} K`}</div>
              </div>
            </div>
          </div>
        `:x&&(ie=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Xe(x.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Jl[x.category]} \xB7 ${x.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Zl[x.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(x.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${x.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${x.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${x.cometTail?.enabled?`${Math.round(x.cometTail.tailLengthKm)} km Ion/Dust`:x.atmosphere.enabled?`${x.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${x.orbitEccentricity.toFixed(2)} \xB7 ${(x.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let U=A?"star-prime":x.id,me=A?v.star.name:x.name;D=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${F}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${A?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${C==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${I}
              </g>
              ${O}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fbbf24;"></span>
                ${v.star.isBlackHole?"Black Hole":v.star.isPulsar?"Pulsar":"Host Star"}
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
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${v.star.coronaColorHex};background-color:${v.star.isBlackHole?"#000000":v.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(v.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${v.star.isBlackHole?"BLACK HOLE":v.star.isPulsar?"PULSAR":`CLASS ${v.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${ee}</div>

              ${ie}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Xe(U)}" class="btn-primary-full">
                ${Re("orbit",16)}
                Transfer to ${Xe(me)} Orbit
              </button>

              ${!A&&x?.landable?`<button type="button" data-action="approach" data-target="${Xe(x.id)}" class="btn-map-secondary">
                      ${Re("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Xe(U)}" class="btn-map-ghost">
                ${Re("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let F=r.find(U=>U.id===v.id||U.seed===v.seed),I="";if(F&&T&&F.id!==T.id){let me=270+(F.galacticPosLy[0]-s.x*pa)*3.55,B=230+(F.galacticPosLy[2]-s.z*pa)*3.55,Z=270+(T.galacticPosLy[0]-s.x*pa)*3.55,te=230+(T.galacticPosLy[2]-s.z*pa)*3.55;I=`<line x1="${me}" y1="${B}" x2="${Z}" y2="${te}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let O=r.map(U=>{let B=U.galacticPosLy[0]-s.x*pa,Z=U.galacticPosLy[2]-s.z*pa,te=270+B*3.55,ae=230+Z*3.55,he=T.id===U.id,Pe=v.id===U.id||v.seed===U.seed,Le=!f.some(Se=>Se.id===U.id),fe="";if(U.isBlackHole)fe=`
              <ellipse cx="${te}" cy="${ae}" rx="12" ry="4.2" transform="rotate(-20 ${te} ${ae})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${te}" cy="${ae}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(U.isPulsar)fe=`
              <line x1="${te-8}" y1="${ae-10}" x2="${te+8}" y2="${ae+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${te}" cy="${ae}" r="4.8" fill="#d8f4ff" />
            `;else{let Se=U.spectralClass==="RG"||U.spectralClass==="O"?6.2:4.6;fe=`
              <circle cx="${te}" cy="${ae}" r="9" fill="${U.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${te}" cy="${ae}" r="${Se}" fill="${U.colorHex}" />
            `}return`
            <g data-select-star="${U.id}" style="cursor:pointer;" opacity="${Le?.22:1}">
              ${Pe?`<circle cx="${te}" cy="${ae}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${he?`<circle cx="${te}" cy="${ae}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${fe}
              ${he||Pe||U.isBlackHole||U.isPulsar?`<text x="${te+12}" y="${ae+3.5}" fill="${he?"#f8fafc":U.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Xe(U.name)}</text>`:""}
            </g>
          `}).join(""),K=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([U,me])=>`
            <button type="button" data-galaxy-filter="${U}" class="filter-pill-btn ${n===U?"is-active":""}" style="font-size:10px;padding:2px 8px;">${me}</button>
          `).join(""),ee=f.map(U=>{let me=T.id===U.id,B=v.id===U.id||v.seed===U.seed,Z=ys(v.galacticPosLy,U.galacticPosLy);return`
            <button type="button" data-select-star="${U.id}" class="star-list-btn ${me?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${U.coronaColorHex};background-color:${U.isBlackHole?"#000000":U.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(U.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(U.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${B?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${Z.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),ie=ys(v.galacticPosLy,T.galacticPosLy);D=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(U=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${U}</span>
                    <button type="button" data-sector-axis="${U}" data-sector-delta="-1" aria-label="Decrease Sector ${U.toUpperCase()}" class="sector-step-btn">
                      ${Re("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${s[U]}</span>
                    <button type="button" data-sector-axis="${U}" data-sector-delta="1" aria-label="Increase Sector ${U.toUpperCase()}" class="sector-step-btn">
                      ${Re("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${Re("compass",12,"color:#38bdf8;")}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${I}
              ${O}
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

              <div class="star-list">${ee}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Xe(T.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${T.isBlackHole?"BLACK HOLE":T.isPulsar?"PULSAR":`CLASS ${T.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Xe(T.classificationLabel)} \xB7 Sector (${T.sector.x}, ${T.sector.y}, ${T.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${ie.toFixed(1)} ly</div>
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
                ${Re("zap",16)}
                Engage Interstellar Hyperjump to ${Xe(T.name)}
              </button>

              ${T.isBlackHole||T.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${Re("globe",14,"color:#38bdf8;")}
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
              ${Re("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${Re("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${Xe(v.name)} System`:`Galactic Sector (${s.x}, ${s.y}, ${s.z})`}
            </h2>
            <div class="map-subheading">${z}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${L}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${Re("x",16)}
          </button>
        </div>
      </div>

      ${D}
    `}p.addEventListener("submit",v=>{let C=v.target.closest('[data-role="seed-form"]');if(!C)return;v.preventDefault();let T=C.querySelector("#system-seed-input"),f=parseInt(T?.value||"",10),A=Number.isFinite(f)&&f>0?f:Math.floor(1e3+Math.random()*89999);o=String(A),i.onGenerateSeed(A)}),p.addEventListener("input",v=>{v.target&&v.target.id==="system-seed-input"&&(o=v.target.value)}),p.addEventListener("click",v=>{let C=v.target.closest("button[data-tab]");if(C){e=C.dataset.tab,y();return}let T=v.target.closest("[data-select-body]");if(T){t=T.dataset.selectBody,i.onSelectTarget(t),y();return}let f=v.target.closest("button[data-body-filter]");if(f){if(a=f.dataset.bodyFilter,a!=="all"&&c){let z=a==="planet"?c.planets.filter(L=>L.category==="planet"||L.category==="moon"):c.planets.filter(L=>L.category===a);z.length>0&&!z.some(L=>L.id===t)&&(t=z[0].id,i.onSelectTarget(t))}y();return}let A=v.target.closest("[data-select-star]");if(A){l=A.dataset.selectStar,y();return}let x=v.target.closest("button[data-galaxy-filter]");if(x){n=x.dataset.galaxyFilter,y();return}let R=v.target.closest("button[data-sector-axis]");if(R){let z=R.dataset.sectorAxis,L=Number(R.dataset.sectorDelta);m(z==="x"?L:0,z==="y"?L:0,z==="z"?L:0);return}let k=v.target.closest("button[data-action]");if(!k)return;let G=k.dataset.action;if(G==="close")i.onClose();else if(G==="random-seed"){let z=Math.floor(1e3+Math.random()*89999);o=String(z),i.onGenerateSeed(z)}else if(G==="jump-bh"){let z=r.find(L=>L.isBlackHole)||Ia({x:0,y:0,z:0}).find(L=>L.isBlackHole);i.onJumpToStarSystem(z,!0),i.onClose()}else if(G==="home-sector")s={x:0,y:0,z:0},r=Ia(s),l=(r[1]||r[0]).id,y();else if(G==="transfer")i.onTransferToOrbit(k.dataset.target),i.onClose();else if(G==="approach")i.onApproachSurface(k.dataset.target),i.onClose();else if(G==="target-only")i.onSelectTarget(k.dataset.target),i.onClose();else if(G==="hyperjump-central"){let z=r.find(L=>L.id===l)||r[0];i.onJumpToStarSystem(z,z.isBlackHole||z.isPulsar),i.onClose()}else if(G==="hyperjump-exo"){let z=r.find(L=>L.id===l)||r[0];i.onJumpToStarSystem(z,!1),i.onClose()}});function w(v){c=v,o=String(v.seed),t!=="star-prime"&&!v.planets.some(C=>C.id===t)&&(t=v.planets[0]?.id||"star-prime"),u&&y()}function S(v){h=v}function M(v,C,T,f){u=v,d.classList.toggle("hidden",!v),v&&(C&&(c=C,o=String(C.seed)),T&&(h=T),t=f||h||"planet-1",y())}return{element:d,setSystem:w,setDominantBody:S,setVisible:M}}function Kr(i){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
          ${Re("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${Re("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${Re("refreshCw",16,"color:#94a3b8;")}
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
        <span>V Interior / Chase view</span>
        <span aria-hidden="true">\xB7</span>
        <span>Esc Pause</span>
      </div>
      <div class="title-hints-cta">
        ${Re("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",s=>{let n=s.target.closest("button[data-action]");if(!n)return;n.blur();let r=n.dataset.action;r==="start"?i.onStart():r==="hangar"?i.onOpenHangar():r==="new-system"&&i.onNewSystem()});function a(s){let n=s.planets.filter(r=>r.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Xe(s.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Xe(s.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${s.sector.x}, ${s.sector.y}, ${s.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function o(s){e.classList.toggle("hidden",!s)}return{element:e,update:a,setVisible:o}}var Xr="aphelion_ship_config_v2",jr=Math.floor(1+Math.random()*2147483646),e0={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function t0(){try{let i=window.localStorage.getItem(Xr);if(!i)return{...La};let e=JSON.parse(i);return{...La,...e}}catch{return{...La}}}function Yr(){let i=document.getElementById("app");if(!i)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",i.appendChild(e);let t="title",a="none",o=!1,s=ja(jr),n=t0(),r={...e0},l=null;function c(){y.setVisible(t==="title"&&a==="none"),w.setVisible(t==="playing"&&a==="none"),S.setVisible(a==="hangar"),M.setVisible(a==="map",s,r.dominantBodyId,r.targetBodyId),v.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&v.update(r,s.name)}function h(f){t=f,document.body.dataset.state=f,l?.setGameState(f),c()}function u(f){a=f,l?.setOverlayView(f),c()}function d(f){n=f,S.update(f),l?.updateShipConfig(f);try{window.localStorage.setItem(Xr,JSON.stringify(f))}catch{}}function p(){let f=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(f)}function g(f){l?.regenerateSystem(f)}function m(){o=!o,l?.audio.setMuted(o),w.updateMute(o)}let y=Kr({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:p}),w=Hr({onThrottleChange:f=>l?.setThrottle(f),onRollChange:f=>l?.setRollInput(f),onSASChange:f=>l?.setSASMode(f),onCameraChange:f=>l?.setCameraMode(f),onTimeWarpChange:f=>l?.setTimeWarp(f),onAutopilot:f=>l?.engageAutopilot(f),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:m,onWeaponHold:(f,A)=>l?.setWeaponHold(f,A),onSelectWeapon:f=>l?.setSelectedWeapon(f),onToggleEvaWeapon:()=>l?.toggleEvaWeapon(),onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),S=Ur({onChange:d,onClose:()=>u("none")}),M=Wr({onSelectTarget:f=>l?.setTargetBody(f),onTransferToOrbit:f=>l?.spawnAtPlanet(f,.34),onApproachSurface:f=>l?.initiateLowApproach(f),onJumpToStarSystem:(f,A)=>l?.jumpToStarSystem(f,A),onGenerateSeed:g,onClose:()=>u("none")}),v=$r({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{p(),h("playing")},onReturnTitle:()=>h("title")});i.appendChild(y.element),i.appendChild(w.element),i.appendChild(S.element),i.appendChild(M.element),i.appendChild(v.element),y.update(s),S.update(n),M.setSystem(s),w.updateTelemetry(r),w.updateMute(o);let C=new URLSearchParams(window.location.search),T=C.get("autostart")==="1";l=new ss(e,jr,n,{onTelemetry:f=>{r=f,w.updateTelemetry(f),M.setDominantBody(f.dominantBodyId),t==="paused"&&a==="none"&&v.update(f,s.name)},onNavMarkers:f=>{let A=e.clientWidth||window.innerWidth,x=e.clientHeight||window.innerHeight;w.updateNavMarkers(f,A,x)},onRequestOverlay:f=>u(f),onSystemChanged:f=>{s=f,y.update(f),M.setSystem(f)}}),C.get("debug")==="1"&&(window.__sj=l),T?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",f=>{let A=f.target?.tagName;if(!(A==="INPUT"||A==="TEXTAREA")){if(t==="title"&&a==="none"){(f.code==="Enter"||f.code==="Space")&&(f.preventDefault(),h("playing"));return}if(f.code==="Escape"){f.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}f.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):f.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):f.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):f.code==="KeyM"&&t==="playing"&&m()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Yr):Yr();})();
