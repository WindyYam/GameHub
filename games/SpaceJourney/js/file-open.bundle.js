(()=>{function it(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function zt(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function ps(i){return i*i*i*(i*(i*6-15)+10)}function Ft(i,e,t){return i+(e-i)*t}function Mo(i,e,t,a){let o=Math.floor(i),s=Math.floor(e),n=Math.floor(t),r=i-o,l=e-s,c=t-n,h=ps(r),u=ps(l),d=ps(c),p=zt(o,s,n,a),v=zt(o+1,s,n,a),m=zt(o,s+1,n,a),g=zt(o+1,s+1,n,a),x=zt(o,s,n+1,a),C=zt(o+1,s,n+1,a),y=zt(o,s+1,n+1,a),f=zt(o+1,s+1,n+1,a),T=Ft(p,v,h),P=Ft(m,g,h),w=Ft(x,C,h),S=Ft(y,f,h),M=Ft(T,P,u),R=Ft(w,S,u);return Ft(M,R,d)*2-1}function io(i,e,t,a,o,s=2.08,n=.5){let r=0,l=.5,c=1,h=0;for(let u=0;u<o;u++)r+=l*Mo(i*c,e*c,t*c,a+u*31),h+=l,c*=s,l*=n;return r/h}function ms(i,e,t,a,o){let s=0,n=.5,r=1,l=1,c=0;for(let h=0;h<o;h++){let u=Mo(i*r,e*r,t*r,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),s+=d*n,c+=n,r*=2.12,n*=.48}return s/c*2-1}function tr(i,e,t,a,o){if(o<=.01)return 0;let s=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=i*r,h=e*r,u=t*r,d=Math.floor(c),p=Math.floor(h),v=Math.floor(u);if(zt(d,p,v,a+911+n*137)<o*.65){let g=d+.36+.28*zt(d+3,p,v,a+17),x=p+.36+.28*zt(d,p+5,v,a+29),C=v+.36+.28*zt(d,p,v+7,a+43),y=c-g,f=h-x,T=u-C,P=Math.sqrt(y*y+f*f+T*T),w=.15+.09*zt(d,p,v,a+71);if(P<w*1.45){let S=P/w;if(S<1){let M=(S*S-1)*.9;s+=M*l}else{let M=(S-1)/.45,R=Math.sin((1-M)*Math.PI*.5);s+=R*R*.22*l}}}}return s}function ar(i,e,t,a,o){let s=io(i*1.3,e*1.3,t*1.3,a+611,2),n=io(i*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=ms(i*2.6+s*.9,e*2.6+n*.9,t*2.6-s*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*o)}function or(i,e,t,a,o){if(o<=.01)return 0;let s=6.5,n=i*s,r=e*s,l=t*s,c=Math.floor(n),h=Math.floor(r),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){let g=c+m,x=h+v,C=u+p;if(zt(g,x,C,a+1301)>=o)continue;let y=g+.25+.5*zt(g+3,x,C,a+1307),f=x+.25+.5*zt(g,x+5,C,a+1311),T=C+.25+.5*zt(g,x,C+7,a+1313),P=Math.sqrt(y*y+f*f+T*T),w=Math.max(-1,Math.min(1,(i*y+e*f+t*T)/P)),S=Math.acos(w),M=.035+.02*zt(g,x,C,a+1319),R=S/M;if(R>=1)continue;let k=.35+.25*zt(g,x,C,a+1327),F=Math.pow(1-R,2.2)*k;R<.22&&(F-=k*.3*(1-R/.22)),d+=F}return d}var fs=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function sr(i,e,t,a){let o=io(i*37,e*37,t*37,a+433,3)*.018,s=e*.8-t*.6+o,n=i*.8+e*.36+t*.48-o*.7,r=i*.6-e*.48-t*.64+o*.4,l=0;for(let c=0;c<fs.length;c++){let h=fs[c],u=h[0],d=Mo(s*u,n*u,r*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function Da(i,e,t=6,a,o){let[s,n,r]=i,l=e.seed,c=io(s*1.9,n*1.9,r*1.9,l+11,4),h=ms(s*4.8,n*4.8,r*4.8,l+101,5),u=ms(s*26,n*26,r*26,l+307,2)*.11,d=a??1,p=o??(t>5?1:0),v=tr(s,n,r,l,e.craterDensity),m=Math.max(0,Math.min(1,(c+.18)*1.3)),g=e.ridgeSharpness??.5,x=Math.max(0,Math.min(1,(c+.05)*2.2)),C=ar(s,n,r,l,g)*x*(.34+.3*g),y=or(s,n,r,l,e.volcanoDensity??.15*g),f=c*.58+h*(.34+.28*g)*m+v+u*(.45+.55*m)+C+y,T=Math.min(1,Math.max(0,(f-(e.hasOcean?e.oceanLevel:-.25))*5)),P=d>0?sr(s,n,r,l)*d:0,w=P*(.6+.4*T),S=f+w,M=p>0?io(s*21500,n*21500,r*21500,l+709,3)*13e-5*p:0,R=S+M,k=R,F=!1;e.hasOcean&&R<e.oceanLevel&&(F=!0,R=e.oceanLevel);let G=Math.abs(n),E=Math.max(0,Math.min(1,(G-.72+c*.08)*5)),O,z,L;if(F){let H=Math.max(0,e.oceanLevel-(c*.58+h*.34*m)),j=Math.exp(-H*8);O=e.oceanColor[0]+j*.06,z=e.oceanColor[1]+j*.19,L=e.oceanColor[2]+j*.18}else{let H=e.hasOcean?(R-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(R+.62)/1.4,j=Math.max(0,Math.min(1,H));if(j<.32){let q=j/.32;O=Ft(e.lowColor[0],e.midColor[0],q),z=Ft(e.lowColor[1],e.midColor[1],q),L=Ft(e.lowColor[2],e.midColor[2],q)}else if(j<.7){let q=(j-.32)/.38;O=Ft(e.midColor[0],e.highColor[0],q),z=Ft(e.midColor[1],e.highColor[1],q),L=Ft(e.midColor[2],e.highColor[2],q)}else{let q=(j-.7)/.3;O=Ft(e.highColor[0],e.peakColor[0],q),z=Ft(e.highColor[1],e.peakColor[1],q),L=Ft(e.highColor[2],e.peakColor[2],q)}let oe=.78+.36*Math.max(0,Math.min(1,.5+w*3.8))+.14*Mo(s*110,n*165,r*110,l+521);O*=oe,z*=oe,L*=oe}return E>.01&&e.hasOcean&&(O=Ft(O,.86,E*.85),z=Ft(z,.91,E*.85),L=Ft(L,.96,E*.85)),{features:v+y,relief:P,regionalHeight:S,elevationKm:R*e.maxElevation,normalized:R,rawNormalized:k,color:[Math.max(0,Math.min(1,O)),Math.max(0,Math.min(1,z)),Math.max(0,Math.min(1,L))],isOcean:F}}var ii=`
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
`;var pa=120,vs=4219,ni=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],ri=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],li=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],gs={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function ci(i,e,t,a=0){let o=Math.imul(i+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)%899999+1e4}function ys(i,e){let t=i[0]-e[0],a=i[1]-e[1],o=i[2]-e[2];return Math.sqrt(t*t+a*a+o*o)}function Ba(i){let e=ci(i.x,i.y,i.z,901),t=it(e),a=i.x===0&&i.y===0&&i.z===0,o=[],s=24;for(let n=0;n<s;n++){let r,l,c;if(a&&n===0)l=vs,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=ci(i.x,i.y,i.z,n*31+101);let w=t();w<.08?r="BH":w<.14?r="NS":w<.21?r="WD":w<.28?r="RG":w<.36?r="O":w<.45?r="B":w<.55?r="A":w<.67?r="F":w<.8?r="G":w<.91?r="K":r="M";let S=Math.floor(100+t()*899);r==="BH"?c=`${ri[Math.floor(t()*ri.length)]}-${S%99}`:r==="NS"?c=`${li[Math.floor(t()*li.length)]}-${S%99}`:c=`${ni[Math.floor(t()*ni.length)]}-${S}`}let h=n/s*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(pa*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,v=a&&n===0?0:(t()-.5)*(pa*.28),m=[i.x*pa+d,i.y*pa+v,i.z*pa+p],g=gs[r],x=g.massRange[0]+t()*(g.massRange[1]-g.massRange[0]),C=r==="BH"?5:r==="NS"?4:6+n%3,y=2+n%2,f=2,T=r==="WD"?1:2,P=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;o.push({id:`sys-${i.x}_${i.y}_${i.z}-${n}`,seed:l,name:c,sector:{...i},galacticPosLy:m,spectralClass:r,classificationLabel:g.label,colorHex:g.colorHex,coronaColorHex:g.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:C,dwarfCount:y,cometCount:f,asteroidBeltCount:T,hasHabitableWorld:P,solarMasses:Number(x.toFixed(2))})}return o}function wo(){return Ba({x:0,y:0,z:0})[0]}var hi=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],bs=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],Ms=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],ws=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],xs=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function no(i,e,t,a){switch(i){case"terrestrial":{let o=.96+e()*.05,s=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.015+o*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let o=1.82+e()*.72,s=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.02+o*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let o=2.55+e()*1.05,s=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*(.022+o*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let o=.18+e()*.2,s=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let o=.38+e()*.48,s=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let o=1.95+e()*1.15,s=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*s,surfacePressureAtm:Number(o.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function ir(i){return i==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:i==="NS"||i==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:i==="O"||i==="B"||i==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function ro(i){return i*2.399963229728653%(Math.PI*2)}function di(i,e){let t=Math.cos(e),a=Math.sin(e);return[i[0]*t+i[2]*a,i[1],-i[0]*a+i[2]*t]}function ja(i){let e=null,t;typeof i=="number"?(t=i,t===vs&&(e=wo())):(e=i,t=i.seed);let a=it(t),o,s,n,r,l;if(e)o=e.spectralClass,s=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let M=["G","F","K","M","A","B","O","RG","WD","NS","BH"];o=M[Math.floor(a()*M.length)];let R=hi[Math.floor(a()*hi.length)],k=Math.floor(100+a()*899);s=`${R}-${k}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=gs[o],h=o==="BH",u=o==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,v=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),m=h?d*9.8:u?d*9.5:d*3.6,g={name:h?`${s} Singularity`:u?`${s} Core`:`${s} Prime`,spectralClass:o,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:m,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:v,luminosity:c.luminosity},x=ir(o),C=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],y=[.22,.55,.69,.41,.64,.85,.34,1.12],f=[];for(let M=0;M<x.length;M++){let R=x[M],k=bs[M%bs.length],F=k[Math.floor(a()*k.length)],G=`planet-${M}`,E=975+a()*325,O=8.6+a()*2.4;R==="volcanic"?(E=775+a()*188,O=7.4+a()*1.8):R==="terrestrial"?(E=1350+a()*275,O=9.81):R==="ocean_archipelago"?(E=1200+a()*238,O=9.2):R==="emerald_jungle"?(E=1450+a()*275,O=10.6):R==="arid_canyon"?(E=1025+a()*225,O=6.4+a()*1.4):R==="gas_giant"?(E=3200+a()*600,O=22.5):R==="ringed_ice_giant"?(E=2650+a()*475,O=16.4):R==="cryogenic"?(E=1050+a()*262,O=7.8+a()*1.5):R==="barren_crater"&&(E=850+a()*200,O=4.6+a()*1.1);let z=O/1e3*E*E,L=C[M]*(.96+a()*.08),H=M===1?.012:.018+a()*.045,j=(a()-.5)*.5,ae=ro(f.length),oe=M===1?.55:y[M]+(a()-.5)*.08,q=Math.sqrt(g.mu/L),ve=2*Math.PI*L/q,I=Math.max(E*9.5,L*.068),J=no(R,a,E,t+(M+1)*7919),ie={enabled:R==="gas_giant"||R==="ringed_ice_giant"||R==="emerald_jungle"&&a()>.3||R==="cryogenic"&&a()>.4,innerRadius:R==="ringed_ice_giant"?1.35:1.44,outerRadius:R==="gas_giant"?2.65:R==="ringed_ice_giant"?2.45:2.05,tiltRad:R==="gas_giant"?.36:R==="ringed_ice_giant"?.48:.24,colorInner:R==="gas_giant"?"#e2caa3":R==="ringed_ice_giant"?"#92dcff":R==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:R==="gas_giant"?"#8c7254":R==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:R==="gas_giant"?.82:R==="ringed_ice_giant"?.76:.48};if(f.push({id:G,name:F,category:"planet",biome:R,landable:J.landable,radius:E,mu:z,surfaceGravity:O,soiRadius:I,orbitRadius:L,orbitEccentricity:H,orbitInclination:j,orbitNodeAngle:ae,orbitPhase0:oe,orbitalSpeed:q,orbitalPeriod:ve,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:J.atmosphere,rings:ie,terrain:J.terrain}),M===1||R==="gas_giant"||R==="ringed_ice_giant"){let de=f.length,Se=bs[5],ke=Se[de%Se.length],fe=M===1?"barren_crater":R==="gas_giant"?"volcanic":"cryogenic",Pe=M===1?385+a()*80:525+a()*120,et=fe==="barren_crater"?2.2:4.1,Ct=et/1e3*Pe*Pe,nt=M===1?E*4.2:E*3.9,_e=Math.sqrt(z/nt),gt=2*Math.PI*nt/_e,je=no(fe,a,Pe,t+de*13001);f.push({id:`moon-${G}`,name:ke,category:"moon",biome:fe,landable:!0,radius:Pe,mu:Ct,surfaceGravity:et,soiRadius:Pe*4.8,orbitRadius:nt,orbitEccentricity:.015,orbitInclination:(de%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:ro(de),orbitPhase0:M===1?2.05:1.15,orbitalSpeed:_e,orbitalPeriod:gt,rotationPeriod:gt,axialTilt:.05,parentId:G,atmosphere:je.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:je.terrain})}}let T=[{id:"belt-main",name:`${s} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];o!=="WD"&&T.push({id:"belt-kuiper",name:`${s} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let P=2;for(let M=0;M<P;M++){let R=xs[(Math.floor(a()*xs.length)+M*3)%xs.length],k=70+a()*55,F=.85+a()*.7,G=F/1e3*k*k,E=226500+M*14400+(a()-.5)*5400,O=Math.sqrt(g.mu/E),z=2*Math.PI*E/O,L=no("metallic_asteroid",a,k,t+(M+1)*31337);f.push({id:`asteroid-${M}`,name:R,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:k,mu:G,surfaceGravity:F,soiRadius:Math.max(k*14,1800),orbitRadius:E,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:ro(f.length),orbitPhase0:.45+M*2.4+a()*.4,orbitalSpeed:O,orbitalPeriod:z,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:L.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:L.terrain})}let w=e?.dwarfCount??2;for(let M=0;M<w;M++){let R=Ms[(Math.floor(a()*Ms.length)+M*2)%Ms.length],k=240+a()*120,F=1.4+a()*.9,G=F/1e3*k*k,E=624e3+M*72e3+a()*24e3,O=Math.sqrt(g.mu/E),z=2*Math.PI*E/O,L=no("dwarf_ice",a,k,t+(M+1)*44221);f.push({id:`dwarf-${M}`,name:R,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:k,mu:G,surfaceGravity:F,soiRadius:Math.max(k*11,3750),orbitRadius:E,orbitEccentricity:.13+a()*.12,orbitInclination:(M%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:ro(f.length),orbitPhase0:.8+M*2.1+a()*.4,orbitalSpeed:O,orbitalPeriod:z,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:L.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:L.terrain})}let S=e?.cometCount??2;for(let M=0;M<S;M++){let R=ws[(Math.floor(a()*ws.length)+M*3)%ws.length],k=80+a()*35,F=.72+a()*.35,G=F/1e3*k*k,E=312e3+M*126e3+a()*36e3,O=.52+a()*.14,z=Math.sqrt(g.mu/E),L=2*Math.PI*E/z,H=no("comet_nucleus",a,k,t+(M+1)*65537);f.push({id:`comet-${M}`,name:R,category:"comet",biome:"comet_nucleus",landable:!0,radius:k,mu:G,surfaceGravity:F,soiRadius:Math.max(k*16,2200),orbitRadius:E,orbitEccentricity:O,orbitInclination:(M%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:ro(f.length),orbitPhase0:M===0?.38:2.35+a()*.6,orbitalSpeed:z,orbitalPeriod:L,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:H.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:H.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:M===0?"#4be0ff":"#74c6ff",dustColorHex:M===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:s,sector:n,galacticPosLy:r,star:g,planets:f,asteroidBelts:T}}function Gt(i,e,t){let a=2*Math.PI/i.orbitalPeriod,o=i.orbitPhase0+a*t,s=Math.atan2(Math.sin(o),Math.cos(o)),n=i.orbitEccentricity,r=s+n*Math.sin(s);for(let P=0;P<8;P++){let w=r-n*Math.sin(r)-s,S=1-n*Math.cos(r);r-=w/Math.max(1e-6,S)}let l=Math.cos(r),c=Math.sin(r),h=i.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-n*n)),d=h*(l-n),p=u*c,v=Math.cos(i.orbitInclination),m=Math.sin(i.orbitInclination),g=i.orbitNodeAngle??0,x=a/Math.max(1e-6,1-n*l),C=-h*c*x,y=u*l*x,f=di([d,p*m,p*v],g),T=di([C,y*m,y*v],g);if(i.parentId){let P=e.find(w=>w.id===i.parentId);if(P){let w=Gt(P,e,t);for(let S=0;S<3;S++)f[S]+=w.position[S],T[S]+=w.velocity[S]}}return{position:f,velocity:T}}function Va(i,e){let t=Math.max(1,i.rotationPeriod||1800),a=e/t*Math.PI*2,o=i.axialTilt||0,s=Math.sin(o*.5),n=Math.cos(o*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-s*r,n*r,s*l,n*l]}function ui(i,e){let t=i[0],a=i[1],o=i[2],s=i[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-o*r),h=2*(o*n-t*l),u=2*(t*r-a*n);return[n+s*c+(a*u-o*h),r+s*h+(o*c-t*u),l+s*u+(t*h-a*c)]}function ea(i,e,t){return ui(Va(i,e),t)}function Qt(i,e,t){let a=Va(i,e);return ui([-a[0],-a[1],-a[2],a[3]],t)}var La={name:"SIROCCO-IX",hull:"interceptor",engine:"methalox",wings:"bent_foils",gear:"quad_struts",utility:"weapons_array",finish:"gunmetal_interceptor"},pi={interceptor:{dryMass:24,fuelCap:72,drag:.72,heat:90,rcs:1.42},vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},mi={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#dff8ff",outer:"#26b8ff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},fi={bent_foils:{mass:4.5,dragMult:.84,heatBonus:10,rcsBonus:.28},delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},vi={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},gi={weapons_array:{mass:1.8,fuelBonus:0,heatBonus:4,ispBonus:40},solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},lo={gunmetal_interceptor:{label:"Gunmetal Armor",primaryHex:"#747e8c",secondaryHex:"#313844",accentHex:"#ff6818",metalness:.62,roughness:.35,clearcoat:.28},ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Na(i){let e=pi[i.hull]??pi.interceptor,t=mi[i.engine]??mi.methalox,a=fi[i.wings]??fi.bent_foils,o=vi[i.gear]??vi.quad_struts,s=gi[i.utility]??gi.weapons_array,n=e.dryMass+t.mass+a.mass+o.mass+s.mass,r=e.fuelCap+s.fuelBonus,l=n+r,c=t.isp+s.ispBonus,h=9.80665,u=c*h*Math.log(l/n),d=t.thrustKN/(l*h);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+s.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-o.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function He(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2])}function dt(i,e){return[i[0]-e[0],i[1]-e[1],i[2]-e[2]]}function Je(i,e){return[i[0]+e[0],i[1]+e[1],i[2]+e[2]]}function ye(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function na(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Rt(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function Te(i){let e=He(i);return e<1e-12?[0,1,0]:[i[0]/e,i[1]/e,i[2]/e]}function Ea(i,e,t){let a=null,o=null,s=null;for(let n of e.planets){let r=Gt(n,e.planets,t),l=He(dt(i,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!s||l<s.distanceKm)&&(s=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!o||l<o.distanceKm)&&(o=c))}return a||o||s}function yi(i,e,t,a){let o=Math.max(1e-6,He(i)),s=He(e),r=.5*(s*s)-t/o,l=Rt(i,e),c=He(l),h=Rt(e,l),u=[h[0]/t-i[0]/o,h[1]/t-i[1]/o,h[2]/t-i[2]/o],d=He(u),p=r>=0||d>=.999,v=Math.abs(r)>1e-9?-t/(2*r):1e9,m=c*c/t,g=m/(1+d),x=p?1/0:m/Math.max(1e-5,1-d),C=g-a,y=p?1/0:x-a,f=!p&&v>0?2*Math.PI*Math.sqrt(v*v*v/t):1/0,T=Math.sqrt(2*t/o)*1e3,P=Math.sqrt(t/o)*1e3;return{semiMajorAxisKm:v,eccentricity:d,apoapsisKm:y,periapsisKm:C,orbitalPeriodS:f,speedMs:s*1e3,escapeSpeedMs:T,circularSpeedMs:P,isEscaping:p}}function xo(i,e){if(!i.atmosphere.enabled||e>=i.atmosphere.height)return 0;let t=Math.max(0,e),a=i.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,i.atmosphere.scaleHeight)),o=Math.max(0,Math.min(1,(i.atmosphere.height-t)/(i.atmosphere.height*.18)));return a*o}function Oa(i,e,t=6){let a=Da(e,i.terrain,t);return i.radius+a.elevationKm}function ca(i,e){let t=Te(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],o=Te(Rt(a,t)),s=Rt(t,o),n=Math.min(18e-5,.008/i.radius),r=Oa(i,t,7),l=Te(Je(t,ye(o,n))),c=Te(Je(t,ye(s,n))),h=Oa(i,l,7),u=Oa(i,c,7),d=ye(t,r),p=ye(l,h),v=ye(c,u),m=dt(p,d),g=dt(v,d),x=Te(Rt(m,g));na(x,t)<0&&(x=ye(x,-1));let C=Math.max(-1,Math.min(1,na(x,t))),y=Math.acos(C)*180/Math.PI;return{normal:x,slopeDeg:y,surfaceRadiusKm:r}}function bi(i,e,t,a,o,s=!1){return s?"hyperdrive":i?"landed":o>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Mi(i,e){return!i&&e>=4}function wi(i,e){let t=Math.max(0,Math.min(1,i));if(t<=.001)return 0;let o=Math.pow(t,2.4)*1e4,s=Math.max(.06,Math.min(1,e/14e3));return o*s}function So(i,e){let t=Math.max(0,Math.min(1,i)),a=Math.max(0,Math.min(1.2,e)),o=Math.min(1,a),s=1-o,n=o>.02?Math.sin(o*Math.PI)*.92+o*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+o*5,spearLengthScale:Math.pow(t,1.45)*.6+o*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+o*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+o*.3),shockwaveProgress:s,shockwaveOpacity:Math.min(.95,n*.75)}}function xi(i,e,t,a=.36){let o=Gt(i,e,t),s=i.radius*(1+a),n=Te(ye(o.position,-1)),l=Te(Rt([0,1,0],n)),c=Te([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),h=Te(Rt([0,1,0],c)),u=Math.sqrt(i.mu/s),d=Je(o.position,ye(c,s)),p=Je(o.velocity,ye(h,u));return{position:d,velocity:p,forward:h,up:c}}function Si(i,e,t){let a=Gt(i,e,t),o=Te(ye(a.position,-1)),s=Te(Rt([0,1,0],o)),n=Te([o[0]*.15+s[0]*.99,o[1]*.15+s[1]*.99,o[2]*.15+s[2]*.99]),r=i.radius*4,l=Je(a.position,ye(n,r)),c=null,h=1/0;for(let C of e){if(C.id===i.id||C.category!=="planet")continue;let y=He(dt(Gt(C,e,t).position,a.position));y<h&&(h=y,c=C)}let u=Te(dt(a.position,l)),d=u;if(c){let C=Gt(c,e,t).position,y=Te(dt(C,l));d=Te(Je(ye(u,.72),ye(y,.28)))}let p=Te(Rt([0,1,0],n)),v=Math.sqrt(i.mu/r),m=Je(a.velocity,ye(p,v)),g=[0,1,0],x=Te(dt(g,ye(d,na(g,d))));return{position:l,velocity:m,forward:d,up:x,secondaryId:c?c.id:null}}function Ci(i){let e=i.safeOrbitRadius,t=i.isBlackHole?.31:i.isPulsar?.28:.2,a=Math.cos(t),o=Math.sin(t),s=Te([a*.85,o,a*.52]),n=Te(Rt([0,1,0],s)),r=Math.sqrt(i.mu/e),l=Te(ye(s,-1)),c=Te(Rt(l,Rt([0,1,0],l))),h=Te([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=Te(Rt(h,Rt([0,1,0],h)));return{position:ye(s,e),velocity:ye(n,r),forward:h,up:u}}function $t(i,e,t){if(i===e)return t<i?0:1;let a=Math.max(0,Math.min(1,(t-i)/(e-i)));return a*a*(3-2*a)}function Ti(i,e){let t=Math.max(20,e),a=Math.max(0,i),o=Math.min(185,Math.max(36,t*.92)),s=Math.min(48,o*.34),n=Math.min(s,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=Math.min(700,o*3.4),c=a<l,h=1-$t(o,l,a),u=a<o,d=a<n,p=1-$t(s,o,a),v=1-$t(r,n,a),m=1-$t(2.6,7.5,a),g=1-$t(2.2,6.5,a),x=1-$t(1,3.2,a),C=1-$t(.06,.18,a),y=1-$t(5.5,14,a),f=1-$t(4,10.5,a),T=1-$t(.08,.22,a);return{macroActive:c,macroWeight:h,mesoActive:u,microActive:d,mesoWeight:p,microWeight:v,rockFade:g,treeFade:m,shadowFade:x,grassFade:C,farTreeFade:y,farRockFade:f,farGrassFade:T}}function Pi(i,e){let t=Math.max(Math.abs(i),Math.abs(e));return 1-$t(.29,.48,t)}function Ma(i){return Math.max(0,Math.min(1,i))}function _t(i,e,t){return i+(e-i)*t}function Co(i,e,t,a,o,s){if(!i||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-$t(.18,.92,l),u=$t(1.15,2.85,l),[d,p,v]=o,[m,g,x]=s,C=_t(.56,.14,h)*_t(1,1.24,u),y=[Ma(_t(d*.42,d*.54+m*.18,u)*C),Ma(_t(p*.58,p*.76+g*.14,u)*C),Ma(_t(v*.92,v*.82+x*.16,u)*C)],f=_t(.86,.42,h)*_t(1,1.18,u),T=[Ma(_t(d*.62,d*.55+m*.34,u)*f),Ma(_t(p*.82,p*.78+g*.24,u)*f),Ma(_t(v*.98,v*.72+x*.22,u)*f)],P=_t(.16,.54,u)+h*.18,w=_t(.95,.68,h)*_t(1,1.15,u),S=[Ma(_t(d*.86+.12,m*1.05,P)*w),Ma(_t(p*.92+.14,g*.98,P)*w),Ma(_t(v*.98+.16,x*.86,P)*w)],M=_t(_t(4.6,7.6,h),2.1,u),R=Ma(_t(.98,.44,h)+u*.02),k=Ma(h*.62),F=Math.max(.28,Math.min(2.6,.45+l*.72)),G=Math.max(.14,Math.min(2.4,.24+l*.68)),E=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:y,midSkyColor:T,horizonColor:S,horizonPower:M,zenithSkyOpacity:R,dayStarVisibilityMax:k,limbDensity:F,aerialHazeScale:G,sunsetStrength:E}}function Ai(i,e,t,a,o){if(a<=0||e>=a)return 1;let s=Math.max(0,e),n=Math.sqrt(1-(t/(t+s))**2),r=$t(-.21,-.025,i+n*.68);return 1-(1-$t(.15,1,s/a))*r*(1-o)}var nr=500;function Ri(i){i.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(nr,20+i.length*10);for(let t=0;t<i.length;t++)i[t].baseOrder=10+t*10,i[t].localSkyOrder=e;return i}function co(i,e,t,a){let o=t?Math.max(0,a*e):0,s=Math.max(o+3.2,e*.48,5.2),n=Math.max(s+3.4,i*.86);return{baseAlt:Math.max(s,n-Math.max(3.4,(n-o)*.34)),topAlt:n}}function ki(i,e,t,a,o){let s=o?o.baseAlt:5.2,n=o?o.topAlt:Math.max(8.6,t*.86);return!a||i>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:i<s?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var K=globalThis.THREE,ma=`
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
`;function Ss(i){let e=i.atmosphere,t=Co(e.enabled,e.surfacePressureAtm,e.height,i.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:i.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new K.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new K.Vector3(...t.horizonColor)},uRayleighColor:{value:new K.Vector3(...e.rayleighColor)},uMieColor:{value:new K.Vector3(...e.mieColor)}}}var Cs=`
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
`,Ii=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function Li(i,e){let t=co(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel),a=i.biome==="terrestrial"?0:i.biome==="arid_canyon"?1:i.biome==="cryogenic"?2:i.biome==="volcanic"?3:i.biome==="gas_giant"?4:i.biome==="barren_crater"?5:i.biome==="ocean_archipelago"?6:i.biome==="emerald_jungle"?7:i.biome==="ringed_ice_giant"?8:i.biome==="dwarf_ice"?9:i.biome==="comet_nucleus"?10:i.biome==="metallic_asteroid"?12:11;return new K.ShaderMaterial({uniforms:{uSunDir:{value:new K.Vector3(1,0,0)},uSunColor:{value:new K.Color(16774370)},uPlanetCenter:{value:new K.Vector3},uPatchOrigin:{value:new K.Vector3},uPatchWorldOrigin:{value:new K.Vector3},...Ss(i),uCloudCoverage:{value:i.atmosphere.enabled?i.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:i.terrain.seed%1e3*.137},uTerrainSeed:{value:i.terrain.seed>>>0},uRidgeSharpness:{value:i.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:i.terrain.hasOcean?1:0},uOceanLevel:{value:i.terrain.oceanLevel},uMaxElev:{value:i.terrain.maxElevation},uOceanColor:{value:new K.Vector3(...i.terrain.oceanColor)},uLowColor:{value:new K.Vector3(...i.terrain.lowColor)},uMidColor:{value:new K.Vector3(...i.terrain.midColor)},uHighColor:{value:new K.Vector3(...i.terrain.highColor)},uPeakColor:{value:new K.Vector3(...i.terrain.peakColor)},uRoughnessBase:{value:i.terrain.roughnessBase},uCoreColor:{value:new K.Vector3(...i.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:i.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new K.Vector3(0,1,0)},uDiscardUAxis:{value:new K.Vector3(1,0,0)},uDiscardVAxis:{value:new K.Vector3(0,0,1)},uDiscardCenterUV:{value:new K.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new K.Vector3(...e.detailMeans.grass)},uRockMean:{value:new K.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new K.Vector3(...e.detailMeans.soil)},uSandMean:{value:new K.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new K.Matrix3},uInvBodyMat:{value:new K.Matrix3}},vertexShader:`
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
        ${Ii}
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
      ${ii}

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

      ${Ii}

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
    `,toneMapped:!1})}function Ei(i){return new K.ShaderMaterial({uniforms:{uPlanetCenter:{value:new K.Vector3},uSunDir:{value:new K.Vector3(1,0,0)},...Ss(i)},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.BackSide,blending:K.CustomBlending,blendEquation:K.AddEquation,blendSrc:K.OneFactor,blendDst:K.OneMinusSrcAlphaFactor,toneMapped:!1})}function Fi(i,e){let t=co(i.atmosphere.cloudAltitude,i.terrain.maxElevation,i.terrain.hasOcean,i.terrain.oceanLevel);return new K.ShaderMaterial({uniforms:{uSunDir:{value:new K.Vector3(1,0,0)},uPlanetCenter:{value:new K.Vector3},...Ss(i),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:i.atmosphere.cloudCoverage},uCloudTint:{value:new K.Vector3(...i.atmosphere.cloudTint)},uSeed:{value:i.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new K.Matrix3}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,toneMapped:!1})}function Ts(i){return new K.ShaderMaterial({uniforms:{uSunDir:{value:new K.Vector3(1,0,0)},uPlanetCenter:{value:new K.Vector3},uPlanetRadius:{value:i.radius},uInnerRadius:{value:i.radius*i.rings.innerRadius},uOuterRadius:{value:i.radius*i.rings.outerRadius},uColorInner:{value:new K.Color(i.rings.colorInner)},uColorOuter:{value:new K.Color(i.rings.colorOuter)},uOpacity:{value:i.rings.opacity},uPass:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,toneMapped:!1})}function To(i){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new K.Color(i.colorHex)},uCoronaColor:{value:new K.Color(i.coronaColorHex)}},vertexShader:`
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
    `,toneMapped:!1})}function Po(i,e=4.75){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uHalfSize:{value:e},uCoreColor:{value:new K.Color(i.colorHex)},uCoronaColor:{value:new K.Color(i.coronaColorHex)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,toneMapped:!1})}function zi(i,e,t){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:t*2.4},uThrottle:{value:0},uPressure:{value:0},uHyper:{value:0},uAmount:{value:0},uLength:{value:1},uEngineCore:{value:new K.Color(i)},uEngineOuter:{value:new K.Color(e)},uCoreColor:{value:new K.Color(i)},uOuterColor:{value:new K.Color(e)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,toneMapped:!1})}function Bi(i){let e=Math.max(1e3,Math.min(4e4,i))/100,t=n=>Math.max(0,Math.min(255,n)),a,o,s;return e<=66?(a=255,o=99.4708025861*Math.log(e)-161.1195681661,s=e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307):(a=329.698727446*Math.pow(e-60,-.1332047592),o=288.1221695283*Math.pow(e-60,-.0755148492),s=255),[t(a)/255,t(o)/255,t(s)/255]}var rr=1e4;function lr(i){let e=Math.max(0,Math.min(1,Math.log10(1+Math.max(0,i))/Math.log10(1+rr)));return 1800+18e3*Math.pow(e,.9)}function Gi(i,e){let t=lr(e),a=Math.max(1200,t*.55);return i.uniforms.uCoreColor.value.setRGB(...Bi(t),K.SRGBColorSpace),i.uniforms.uOuterColor.value.setRGB(...Bi(a),K.SRGBColorSpace),t}function _i(){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function Di(){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function Vi(){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.BackSide,blending:K.AdditiveBlending,toneMapped:!1})}function Oi(){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function Ni(){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,toneMapped:!1})}function Hi(){return new K.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function $i(){return new K.ShaderMaterial({uniforms:{uTravel:{value:0},uLength:{value:0},uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function Ui(i){let e=i.radius*1.48,t=i.radius*5.8;return new K.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new K.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new K.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function qi(i){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new K.Color(i.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new K.Color(i.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:K.AdditiveBlending,toneMapped:!1})}function Ps(i){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new K.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}function Wi(i){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new K.Color(i)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.FrontSide,blending:K.AdditiveBlending,toneMapped:!1})}function As(i,e=.78){return new K.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new K.Color(i)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:K.DoubleSide,blending:K.AdditiveBlending,toneMapped:!1})}var Dt=globalThis.THREE;function cr(i){let e=new Dt.InstancedBufferGeometry,t=new Dt.PlaneGeometry;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.instanceCount=i;let a=new Dt.InstancedBufferAttribute(new Float32Array(i*4),4),o=new Dt.InstancedBufferAttribute(new Float32Array(i*3),3),s=new Dt.InstancedBufferAttribute(new Float32Array(i*3),3),n=["#65eeff","#52bdff","#7a92ff","#ac80ff","#ffc481","#defaff"].map(r=>new Dt.Color(r));for(let r=0;r<i;r++){let l=Math.random()**3,c=.014+.105*Math.random()**1.35,h=.65+.65*Math.random()+.38*l;a.setXYZW(r,r*2.399963,c,Math.random(),h),o.setXYZ(r,42e-5+81e-5*l,(.42+.85*Math.random())*h,.38+.62*l);let u=Math.random(),d=n[u<.28?0:u<.52?1:u<.7?2:u<.82?3:u<.87?4:5];s.setXYZ(r,d.r,d.g,d.b)}return e.setAttribute("aPath",a),e.setAttribute("aStyle",o),e.setAttribute("aTint",s),e}function hr(){let i=[];for(let a=0;a<=18;a++){let o=a/18,s=4e-4+Math.pow(o,.56)*.0112,n=-.0135+o*.0255;i.push(new Dt.Vector2(s,n))}let t=new Dt.LatheGeometry(i,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Ao=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;travel=0;jumpBurst=0;constructor(){this.group=new Dt.Group,this.group.visible=!1;let e=new Dt.CylinderGeometry(.036,.125,.46,64,12,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=Vi(),this.outerTunnelMesh=new Dt.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Dt.CylinderGeometry(.017,.056,.38,64,12,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=Di(),this.innerTunnelMesh=new Dt.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=hr();this.bowShockMat=Oi(),this.bowShockMesh=new Dt.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let o=new Dt.PlaneGeometry(.145,.145);this.apertureMat=Ni(),this.apertureMesh=new Dt.Mesh(o,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let s=new Dt.PlaneGeometry(.088,.088);this.shockwaveMat=Hi(),this.shockwaveMesh=new Dt.Mesh(s,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=cr(420);this.spearMat=$i(),this.spearsMesh=new Dt.Mesh(n,this.spearMat),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,o,s){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!s||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=So(t,this.jumpBurst);this.travel+=a*(.18+1.24*t**1.4+.85*this.jumpBurst),this.outerTunnelMat.uniforms.uTime.value=this.travel,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=this.travel,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.bowShockMat.uniforms.uTime.value=o,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(o*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=o,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let h=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;this.spearMat.uniforms.uTravel.value=this.travel,this.spearMat.uniforms.uLength.value=.004+r.spearLengthScale*.128,this.spearMat.uniforms.uOpacity.value=Math.min(1,t**.85*.9+this.jumpBurst*.62),this.spearMat.uniforms.uBurst.value=this.jumpBurst}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};var Ot=globalThis.THREE,wa=640,dr=1/120,Rs=4.5,ko=[.004,.008,.012,.018,.026,.04,.065,.1,.2],Ki=wa+1+ko.length,ur=`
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
`,pr=`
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
`,Fa=new Ot.Vector3,ks=new Ot.Vector3,ho=new Ot.Vector3,ji=new Ot.Vector3,mr=new Ot.Vector3,Is=new Ot.Vector3,Yi=new Ot.Vector3,Ro=new Ot.Vector3,Io=class{group=new Ot.Group;geometry=new Ot.BufferGeometry;samplesKm=new Float64Array(wa*3);sampleTimeS=new Float64Array(wa);sampleDrive=new Float32Array(wa);start=0;count=0;lastEmitS=-1/0;wasEmitting=!1;constructor(e){for(let[o,s]of[["position",3],["aData",4],["aDrive",1]]){let n=new Ot.BufferAttribute(new Float32Array(Ki*2*s),s);this.geometry.setAttribute(o,n.setUsage(Ot.DynamicDrawUsage))}let t=[];for(let o=0;o<(Ki-1)*2;o+=2)t.push(o,o+1,o+2,o+1,o+3,o+2);this.geometry.setIndex(t),this.material=new Ot.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:e*2.4}},vertexShader:ur,fragmentShader:pr,transparent:!0,depthWrite:!1,side:Ot.DoubleSide,forceSinglePass:!0,blending:Ot.AdditiveBlending,toneMapped:!1});let a=new Ot.Mesh(this.geometry,this.material);a.frustumCulled=!1,a.renderOrder=805,this.group.add(a),this.clear()}clear(){this.start=0,this.count=0,this.lastEmitS=-1/0,this.wasEmitting=!1,this.geometry.setDrawRange(0,0),this.group.visible=!1}shift(e,t,a){if(!(e===0&&t===0&&a===0))for(let o=0;o<this.count;o++){let s=(this.start+o)%wa*3;this.samplesKm[s]+=e,this.samplesKm[s+1]+=t,this.samplesKm[s+2]+=a}}emit(e,t,a){let o=(this.start+this.count)%wa;this.count<wa?this.count++:this.start=(this.start+1)%wa,this.samplesKm.set(e,o*3),this.sampleTimeS[o]=t,this.sampleDrive[o]=a,this.lastEmitS=t}putPair(e,t,a,o,s,n){let r=Math.max(.0022,t.distanceTo(n)*.026)*(1+.7*(1-o)),{position:l,aData:c,aDrive:h}=this.geometry.attributes;for(let u=0;u<2;u++){let d=e*2+u,p=u===0?r:-r;Ro.copy(t).addScaledVector(ji,p),l.setXYZ(d,Ro.x,Ro.y,Ro.z),c.setXYZW(d,p,r,a,o),h.setX(d,s)}}update({nowS:e,shipPosKm:t,emitPosKm:a,emitting:o,drive:s,cameraPos:n,visible:r,frameShiftKm:l}){for(o&&!this.wasEmitting&&this.clear(),this.wasEmitting=o,l&&this.shift(...l),o&&e-this.lastEmitS>=dr&&this.emit(a,e,s);this.count&&e-this.sampleTimeS[this.start]>Rs;)this.start=(this.start+1)%wa,this.count--;if(this.group.visible=!1,!r||!this.count)return;let c=(this.start+this.count-1)%wa;if(o?Fa.fromArray(a):Fa.fromArray(this.samplesKm,c*3),ho.fromArray(this.samplesKm,this.start*3).sub(Fa),ho.lengthSq()<1e-20)return;ho.normalize(),Is.fromArray(t),Fa.sub(Is),ji.crossVectors(ho,mr.subVectors(n,Fa)).normalize();let h=o?1:1-(e-this.lastEmitS)/Rs,u=o?s:this.sampleDrive[c];this.putPair(0,Fa,0,h,u,n);let d=1,p=0,v=0;for(let m=this.count-1;m>=0;m--){let g=(this.start+m)%wa;ks.fromArray(this.samplesKm,g*3).sub(Is);let x=ks.distanceTo(Fa);if(x<=v)continue;let C=1-(e-this.sampleTimeS[g])/Rs;for(;p<ko.length&&ko[p]<x;){let y=ko[p++];y<=v||(Yi.copy(Fa).addScaledVector(ho,y),this.putPair(d++,Yi,y,Ot.MathUtils.lerp(h,C,y/x),Ot.MathUtils.lerp(u,this.sampleDrive[g],y/x),n))}this.putPair(d++,ks,x,C,this.sampleDrive[g],n),v=x}this.material.uniforms.uTime.value=e,this.geometry.setDrawRange(0,(d-1)*6);for(let m of Object.values(this.geometry.attributes))m.needsUpdate=!0;this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var Bo=Number.POSITIVE_INFINITY;function Bs(i,e,t=Bo){let a=Math.hypot(e[0],e[1],e[2]),o=a>1e-9?e[0]/a:0,s=a>1e-9?e[1]/a:0,n=a>1e-9?e[2]/a:-1;if(!Number.isFinite(t))return[o,s,n];let r=o*t-i[0],l=s*t-i[1],c=n*t-i[2],h=Math.hypot(r,l,c);return h<1e-9?[o,s,n]:[r/h,l/h,c/h]}function Ls(i,e,t){let a=Number.isFinite(i?.[0])?i[0]:0,o=Number.isFinite(i?.[1])?i[1]:0,s=Number.isFinite(i?.[2])?i[2]:0;return[a+e[0]*t,o+e[1]*t,s+e[2]*t]}function Qi(i,e,t,a){i[0]+=t[0]+e[0]*a,i[1]+=t[1]+e[1]*a,i[2]+=t[2]+e[2]*a}function Xi(i,e,t,a){let o=i[0],s=i[1],n=i[2],r=i[3],l=2*(s*a-n*t),c=2*(n*e-o*a),h=2*(o*t-s*e);return[e+r*l+(s*h-n*c),t+r*c+(n*l-o*h),a+r*h+(o*c-s*l)]}function uo(i,e,t,a){let o=i[0]-t[0],s=i[1]-t[1],n=i[2]-t[2],r=Xi(a,o,s,n);if(i[0]=t[0]+r[0],i[1]=t[1]+r[1],i[2]=t[2]+r[2],e){let l=Xi(a,e[0],e[1],e[2]);e[0]=l[0],e[1]=l[1],e[2]=l[2]}}function Lo(i,e,t,a,o=8){let s=e[0]-i[0],n=e[1]-i[1],r=e[2]-i[2],l=u=>{let d=i[0]+s*u,p=i[1]+n*u,v=i[2]+r*u,m=d-t[0],g=p-t[1],x=v-t[2],C=Math.hypot(m,g,x);if(C<1e-9)return{clearance:-1,dist:0,dir:[0,1,0],pos:[d,p,v],surfaceRadiusKm:0};let y=[m/C,g/C,x/C],f=a(y);return{clearance:C-f,dist:C,dir:y,pos:[d,p,v],surfaceRadiusKm:f}},c=0,h=l(0);if(h.clearance<=0)return{hitPos:[t[0]+h.dir[0]*h.surfaceRadiusKm,t[1]+h.dir[1]*h.surfaceRadiusKm,t[2]+h.dir[2]*h.surfaceRadiusKm],dir:h.dir,surfaceRadiusKm:h.surfaceRadiusKm};for(let u=1;u<=o;u++){let d=u/o;if(h=l(d),h.clearance<=0){let p=c,v=d,m=h;for(let g=0;g<6;g++){let x=.5*(p+v),C=l(x);C.clearance<=0?(v=x,m=C):p=x}return{hitPos:[t[0]+m.dir[0]*m.surfaceRadiusKm,t[1]+m.dir[1]*m.surfaceRadiusKm,t[2]+m.dir[2]*m.surfaceRadiusKm],dir:m.dir,surfaceRadiusKm:m.surfaceRadiusKm}}c=d}return null}var he=globalThis.THREE;var wr=72,xr=28,Sr=16,Cr=16,Pa=new he.Vector3,Nt=new he.Vector3,Ut=new he.Vector3,Fs=new he.Vector3(0,0,-1),Tr=new he.Vector3(0,1,0),ta=new he.Vector3,en=new he.Quaternion;function Pr(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d"),a=128*.5,o=128*.5,s=t.createRadialGradient(a,o,1,a,o,a);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,255,255,0.92)"),s.addColorStop(.45,"rgba(255,255,255,0.28)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,128,128);let n=(l,c,h)=>{t.save(),t.translate(a,o),t.scale(l/a,c/o);let u=t.createRadialGradient(0,0,1,0,0,a);u.addColorStop(0,`rgba(255,255,255,${h})`),u.addColorStop(.5,`rgba(255,255,255,${h*.3})`),u.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=u,t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.fill(),t.restore()};n(a*.98,o*.14,.9),n(a*.14,o*.98,.72);let r=new he.CanvasTexture(e);return r.colorSpace=he.SRGBColorSpace,r.needsUpdate=!0,r}function Ar(){return new he.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new he.Color(4.8,3.9,3.6)},uGlowColor:{value:new he.Color(3.9,.15,.1)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he.DoubleSide,blending:he.AdditiveBlending,toneMapped:!1})}function Rr(){return new he.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new he.Color(3.9,4.8,5.4)},uMidColor:{value:new he.Color(.2,2.6,4.8)},uEdgeColor:{value:new he.Color(.55,.25,3.8)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:he.AdditiveBlending,toneMapped:!1})}function kr(){return new he.ShaderMaterial({uniforms:{uTime:{value:0},uHeadColor:{value:new he.Color(1.4,3.4,5)},uTailColor:{value:new he.Color(.35,.22,2.8)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:he.DoubleSide,blending:he.AdditiveBlending,toneMapped:!1})}var Eo=class{constructor(e){this.scene=e,this.group=new he.Group,this.group.frustumCulled=!1,e.add(this.group),this.flareTex=Pr(),this.laserMat=Ar(),this.plasmaCoreMat=Rr(),this.plasmaTailMat=kr(),this.muzzleLight=new he.PointLight(16721952,0,.095,0),e.add(this.muzzleLight),this.muzzleLightEnergy=0,this.muzzleLightColor=new he.Color(16721952),this.muzzleLightShipAnchored=!0,this.muzzleLightScenePos=new he.Vector3,this._pistolRaycaster=new he.Raycaster,this._pistolRaycaster.firstHitOnly=!0,this.laserCooldown=0,this.plasmaCooldown=0,this.pistolCooldown=0,this.laserPairToggle=0,this.selectedWeapon="laser",this.laserRecoil=[],this.plasmaRecoil=[];let t=new he.PlaneGeometry(.0072,.042);t.rotateX(-Math.PI/2),t.translate(0,0,-.021);let a=t.clone().rotateZ(Math.PI/2),o=new he.CylinderGeometry(95e-5,95e-5,.038,6,1);o.rotateX(Math.PI/2),o.translate(0,0,-.019);let s=new he.MeshBasicMaterial({color:new he.Color(4.4,3.4,3.2),transparent:!0,opacity:.95,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.lasers=[];for(let d=0;d<wr;d++){let p=new he.Group,v=new he.Mesh(t,this.laserMat),m=new he.Mesh(a,this.laserMat),g=new he.Mesh(o,s);v.frustumCulled=m.frustumCulled=g.frustumCulled=!1,v.renderOrder=m.renderOrder=g.renderOrder=820,p.add(v,m,g),p.visible=!1,this.group.add(p),this.lasers.push({active:!1,mesh:p,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:3.5})}let n=new he.SphereGeometry(.0034,14,10);n.scale(1,1,2.05);let r=new he.PlaneGeometry(.0086,.036);r.rotateX(-Math.PI/2),r.translate(0,0,.018);let l=r.clone().rotateZ(Math.PI/2),c=new he.SpriteMaterial({map:this.flareTex,color:new he.Color(.55,2.4,4),transparent:!0,opacity:.94,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1});this.plasmas=[];for(let d=0;d<xr;d++){let p=new he.Group,v=new he.Mesh(n,this.plasmaCoreMat),m=new he.Mesh(r,this.plasmaTailMat),g=new he.Mesh(l,this.plasmaTailMat),x=new he.Sprite(c);x.scale.setScalar(.021),v.frustumCulled=m.frustumCulled=g.frustumCulled=x.frustumCulled=!1,v.renderOrder=m.renderOrder=g.renderOrder=x.renderOrder=822,p.add(v,m,g,x),p.visible=!1,this.group.add(p),this.plasmas.push({active:!1,isPistol:!1,mesh:p,halo:x,posKm:[0,0,0],velKmS:[0,0,0],ageS:0,maxAgeS:4.5})}this.muzzleFlashes=[];for(let d=0;d<Sr;d++){let p=new he.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1}),v=new he.Sprite(p);v.visible=!1,v.renderOrder=825,v.frustumCulled=!1,this.group.add(v),this.muzzleFlashes.push({active:!1,anchoredToShip:!0,justSpawned:!1,sprite:v,localOffset:new he.Vector3,posKm:[0,0,0],ageS:0,durationS:.1,maxScale:.012})}let h=new he.SphereGeometry(1,14,10),u=new he.RingGeometry(.68,1,24);this.impacts=[];for(let d=0;d<Cr;d++){let p=new he.Group,v=new he.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1}),m=new he.Mesh(h,v),g=new he.MeshBasicMaterial({color:16777215,transparent:!0,opacity:0,side:he.DoubleSide,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1}),x=new he.Mesh(u,g),C=new he.SpriteMaterial({map:this.flareTex,color:16777215,transparent:!0,opacity:0,blending:he.AdditiveBlending,depthWrite:!1,toneMapped:!1}),y=new he.Sprite(C);m.renderOrder=x.renderOrder=y.renderOrder=826,m.frustumCulled=x.frustumCulled=y.frustumCulled=!1,p.add(m,x,y),p.visible=!1,this.group.add(p),this.impacts.push({active:!1,group:p,core:m,coreMat:v,ring:x,ringMat:g,glow:y,glowMat:C,posKm:[0,0,0],ageS:0,durationS:.6,maxRadiusKm:.018,justSpawned:!1})}this._disposables=[t,a,o,s,n,r,l,c,h,u]}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser"}clearAll(){for(let e of this.lasers)e.active=!1,e.mesh.visible=!1;for(let e of this.plasmas)e.active=!1,e.mesh.visible=!1;for(let e of this.muzzleFlashes)e.active=!1,e.sprite.visible=!1;for(let e of this.impacts)e.active=!1,e.group.visible=!1;this.muzzleLightEnergy=0,this.muzzleLight.intensity=0}_spawnMuzzleFlash(e,t,a){let o=this.muzzleFlashes.find(s=>!s.active)||this.muzzleFlashes[0];o.active=!0,o.anchoredToShip=!0,o.justSpawned=!1,o.ageS=0,o.durationS=t?.17:.085,o.maxScale=(t?8.2:4.8)*a,o.localOffset.copy(e).multiplyScalar(a),o.sprite.material.color.setRGB(t?.55:3.8,t?2.6:.55,t?4.4:.35),o.sprite.material.opacity=1,o.sprite.visible=!0}_spawnPistolMuzzleFlash(e,t){let a=this.muzzleFlashes.find(o=>!o.active)||this.muzzleFlashes[0];a.active=!0,a.anchoredToShip=!1,a.justSpawned=!0,a.ageS=0,a.durationS=.09,a.maxScale=65e-5,a.posKm[0]=e[0]+t.x,a.posKm[1]=e[1]+t.y,a.posKm[2]=e[2]+t.z,a.sprite.position.copy(t),a.sprite.scale.setScalar(a.maxScale*.6),a.sprite.material.color.setRGB(.65,2.8,4.6),a.sprite.material.opacity=1,a.sprite.visible=!0}_spawnImpact(e,t,a,o=!1){let s=this.impacts.find(r=>!r.active)||this.impacts[0];s.active=!0,s.justSpawned=!0,s.ageS=0,s.durationS=o?.34:a?.92:.52,s.maxRadiusKm=o?55e-5:a?.036:.017;let n=o?8e-5:4e-4;t?(ta.set(t[0],t[1],t[2]).normalize(),s.posKm[0]=e[0]+ta.x*n,s.posKm[1]=e[1]+ta.y*n,s.posKm[2]=e[2]+ta.z*n,en.setFromUnitVectors(Tr,ta),s.ring.quaternion.copy(en),s.ring.rotateX(Math.PI/2)):(s.posKm[0]=e[0],s.posKm[1]=e[1],s.posKm[2]=e[2]),a?(s.coreMat.color.setRGB(.65,2.8,4.6),s.ringMat.color.setRGB(.35,2,4.4),s.glowMat.color.setRGB(.6,2.6,4.8)):(s.coreMat.color.setRGB(4.4,1.35,.45),s.ringMat.color.setRGB(3.8,.35,.18),s.glowMat.color.setRGB(4,.75,.3)),s.group.visible=!0}fireLaser({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.laserCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.laserMuzzles.length===0)return!1;this.laserCooldown=.13;let n=s.laserMuzzles,r=Math.max(1,Math.floor(n.length/2)),l=this.laserPairToggle%r;this.laserPairToggle=(this.laserPairToggle+1)%r;let c=n.length>=4?[l*2,l*2+1]:n.map((d,p)=>p);Pa.set(0,0,-1).applyQuaternion(a).normalize();let h=[Pa.x,Pa.y,Pa.z],u=!1;for(let d of c){let p=this.lasers.find(x=>!x.active);if(!p)break;let v=n[d];Nt.copy(v).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let m=Bs([Nt.x,Nt.y,Nt.z],h,Bo);p.active=!0,p.ageS=0,p.maxAgeS=3.5,p.posKm[0]=e[0]+Nt.x,p.posKm[1]=e[1]+Nt.y,p.posKm[2]=e[2]+Nt.z;let g=Ls(t,m,8);p.velKmS[0]=g[0],p.velKmS[1]=g[1],p.velKmS[2]=g[2],Ut.set(m[0],m[1],m[2]).normalize(),p.mesh.quaternion.setFromUnitVectors(Fs,Ut),p.mesh.position.copy(Nt),p.mesh.visible=!0,this._spawnMuzzleFlash(v,!1,o.shipScaleKm),this.laserRecoil[d]=.34,u=!0}return u&&(this.muzzleLightShipAnchored=!0,this.muzzleLightColor.setHex(16720924),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,2.8)),u}firePlasma({shipPos:e,shipVel:t,shipQuat:a,builtShip:o}){if(this.plasmaCooldown>0)return!1;let s=o?.weaponMounts;if(!s||s.plasmaMuzzles.length===0)return!1;this.plasmaCooldown=.44;let n=s.plasmaMuzzles;Pa.set(0,0,-1).applyQuaternion(a).normalize();let r=[Pa.x,Pa.y,Pa.z],l=!1;for(let c=0;c<n.length;c++){let h=this.plasmas.find(v=>!v.active);if(!h)break;let u=n[c];Nt.copy(u).multiplyScalar(o.shipScaleKm).applyQuaternion(a);let d=Bs([Nt.x,Nt.y,Nt.z],r,Bo);h.active=!0,h.isPistol=!1,h.mesh.scale.setScalar(1),h.ageS=0,h.maxAgeS=4.5,h.posKm[0]=e[0]+Nt.x,h.posKm[1]=e[1]+Nt.y,h.posKm[2]=e[2]+Nt.z;let p=Ls(t,d,4.5);h.velKmS[0]=p[0],h.velKmS[1]=p[1],h.velKmS[2]=p[2],Ut.set(d[0],d[1],d[2]).normalize(),h.mesh.quaternion.setFromUnitVectors(Fs,Ut),h.mesh.position.copy(Nt),h.mesh.visible=!0,this._spawnMuzzleFlash(u,!0,o.shipScaleKm),this.plasmaRecoil[c]=.52,l=!0}return l&&(this.muzzleLightShipAnchored=!0,this.muzzleLightColor.setHex(2676479),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,4.4)),l}firePistolPlasma({shipPos:e,muzzleScenePos:t,aimDir:a}){if(this.pistolCooldown>0)return!1;let o=this.plasmas.find(s=>!s.active)||this.plasmas[0];return this.pistolCooldown=.24,Ut.copy(a).normalize(),o.active=!0,o.isPistol=!0,o.mesh.scale.setScalar(.052),o.ageS=0,o.maxAgeS=2.2,o.posKm[0]=e[0]+t.x,o.posKm[1]=e[1]+t.y,o.posKm[2]=e[2]+t.z,o.velKmS[0]=Ut.x*.24,o.velKmS[1]=Ut.y*.24,o.velKmS[2]=Ut.z*.24,o.mesh.quaternion.setFromUnitVectors(Fs,Ut),o.mesh.position.copy(t),o.mesh.visible=!0,this._spawnPistolMuzzleFlash(e,t),this.muzzleLightShipAnchored=!1,this.muzzleLightScenePos.copy(t),this.muzzleLightColor.setHex(2676479),this.muzzleLightEnergy=Math.max(this.muzzleLightEnergy,1.8),!0}update({dt:e,simDt:t=e,elapsedS:a,shipPos:o,shipQuat:s,builtShip:n,frameShiftKm:r,coRotQuat:l=null,coRotCenterKm:c=null,dominantBody:h,dominantBodyPos:u,dominantBodyVisual:d=null,simTimeS:p,interiorActive:v,visible:m,onImpact:g}){this.laserCooldown=Math.max(0,this.laserCooldown-e),this.plasmaCooldown=Math.max(0,this.plasmaCooldown-e),this.pistolCooldown=Math.max(0,this.pistolCooldown-e),this.laserMat.uniforms.uTime.value=a,this.plasmaCoreMat.uniforms.uTime.value=a,this.plasmaTailMat.uniforms.uTime.value=a,this.group.visible=m;let x=n?.weaponMounts;if(x){for(let w=0;w<x.laserBarrels.length;w++){let S=this.laserRecoil[w]||0,M=S>1e-4?S*Math.exp(-18*e):0;this.laserRecoil[w]=M,x.laserBarrels[w].mesh.position.z=x.laserBarrels[w].restZ+M}for(let w=0;w<x.plasmaBarrels.length;w++){let S=this.plasmaRecoil[w]||0,M=S>1e-4?S*Math.exp(-10*e):0;this.plasmaRecoil[w]=M,x.plasmaBarrels[w].mesh.position.z=x.plasmaBarrels[w].restZ+M}}if(this.muzzleLightEnergy=this.muzzleLightEnergy>.001?this.muzzleLightEnergy*Math.exp(-16*e):0,this.muzzleLightEnergy>.01&&m&&!v){if(this.muzzleLightShipAnchored){Pa.set(0,0,-1).applyQuaternion(s);let w=(n?.shipScaleKm??.00245)*6.8;this.muzzleLight.position.copy(Pa).multiplyScalar(w),this.muzzleLight.distance=.095}else this.muzzleLight.position.copy(this.muzzleLightScenePos),this.muzzleLight.distance=.014;this.muzzleLight.color.copy(this.muzzleLightColor),this.muzzleLight.intensity=this.muzzleLightEnergy}else this.muzzleLight.intensity=0;let C=l&&c?[l.x,l.y,l.z,l.w]:null;for(let w of this.muzzleFlashes){if(!w.active)continue;if(w.justSpawned)w.justSpawned=!1;else{if(w.ageS+=e,w.ageS>=w.durationS){w.active=!1,w.sprite.visible=!1;continue}w.anchoredToShip||(w.posKm[0]+=r[0],w.posKm[1]+=r[1],w.posKm[2]+=r[2],C&&uo(w.posKm,null,c,C))}let S=w.ageS/w.durationS,M=(1-S)*(1-S);w.anchoredToShip?(ta.copy(w.localOffset).applyQuaternion(s),w.sprite.position.copy(ta)):w.sprite.position.set(w.posKm[0]-o[0],w.posKm[1]-o[1],w.posKm[2]-o[2]),w.sprite.scale.setScalar(w.maxScale*(.55+.65*Math.sin(S*Math.PI))),w.sprite.material.opacity=M,w.sprite.visible=m&&!v}let y=h&&u&&h.landable,f=y?h.radius+(h.terrain?.maxElevation??0)+1.5:0,T=w=>{let S=Qt(h,p,w);if(d){ta.set(S[0],S[1],S[2]);let M=d.surfaceRadiusAt(ta);if(M!==null)return M}return Oa(h,S,7)},P=(w,S)=>{for(let M of w){if(!M.active)continue;if(M.ageS+=t,M.ageS>=M.maxAgeS){M.active=!1,M.mesh.visible=!1;continue}let R=[M.posKm[0]+r[0],M.posKm[1]+r[1],M.posKm[2]+r[2]];if(Qi(M.posKm,M.velKmS,r,t),C&&(uo(R,null,c,C),uo(M.posKm,M.velKmS,c,C),M.mesh.quaternion.premultiply(l).normalize()),M.mesh.position.set(M.posKm[0]-o[0],M.posKm[1]-o[1],M.posKm[2]-o[2]),S&&M.halo){let k=.9+.18*Math.sin(a*44+M.ageS*20);M.halo.scale.setScalar(.021*k)}if(M.isPistol&&!v&&n?.root?.visible){let k=R[0]-o[0],F=R[1]-o[1],G=R[2]-o[2];if(k*k+F*F+G*G<.004){Nt.set(k,F,G),Ut.set(M.posKm[0]-R[0],M.posKm[1]-R[1],M.posKm[2]-R[2]);let E=Ut.length();if(E>1e-6){Ut.divideScalar(E),this._pistolRaycaster.set(Nt,Ut),this._pistolRaycaster.near=0,this._pistolRaycaster.far=E;let z=this._pistolRaycaster.intersectObject(n.root,!0).find(L=>L.object.visible&&!L.object.material?.transparent&&L.object!==n.contactShadow);if(z){M.active=!1,M.mesh.visible=!1;let L=[o[0]+z.point.x,o[1]+z.point.y,o[2]+z.point.z],H=[0,1,0];z.face&&(ta.copy(z.face.normal).transformDirection(z.object.matrixWorld).normalize(),H=[ta.x,ta.y,ta.z]),this._spawnImpact(L,H,!0,!0),g?.("plasma",z.distance+Math.hypot(k,F,G));continue}}}}if(y){let k=M.posKm[0]-R[0],F=M.posKm[1]-R[1],G=M.posKm[2]-R[2],E=R[0]-u[0],O=R[1]-u[1],z=R[2]-u[2],L=k*k+F*F+G*G,H=L>1e-12?Math.max(0,Math.min(1,-(E*k+O*F+z*G)/L)):0;if(Math.hypot(E+k*H,O+F*H,z+G*H)<f){let ae=Math.max(4,Math.min(16,Math.ceil(Math.sqrt(L)/(M.isPistol?.002:.02)))),oe=Lo(R,M.posKm,u,T,ae);if(oe){let q=Qt(h,p,oe.dir),ve=oe.dir;if(d)if(ta.set(q[0],q[1],q[2]),d.surfaceRadiusAt(ta,Ut)!==null)ve=ea(h,p,[Ut.x,Ut.y,Ut.z]);else{let{normal:J}=ca(h,q);ve=ea(h,p,J)}else{let{normal:J}=ca(h,q);ve=ea(h,p,J)}M.active=!1,M.mesh.visible=!1,this._spawnImpact(oe.hitPos,ve,S,!!M.isPistol);let I=Math.hypot(oe.hitPos[0]-o[0],oe.hitPos[1]-o[1],oe.hitPos[2]-o[2]);g?.(S?"plasma":"laser",I)}}}}};P(this.lasers,!1),P(this.plasmas,!0);for(let w of this.impacts){if(!w.active)continue;if(w.justSpawned)w.justSpawned=!1;else{if(w.ageS+=e,w.ageS>=w.durationS){w.active=!1,w.group.visible=!1;continue}w.posKm[0]+=r[0],w.posKm[1]+=r[1],w.posKm[2]+=r[2],C&&(uo(w.posKm,null,c,C),w.ring.quaternion.premultiply(l).normalize())}w.group.position.set(w.posKm[0]-o[0],w.posKm[1]-o[1],w.posKm[2]-o[2]);let S=w.ageS/w.durationS,M=1-Math.pow(1-S,3),R=Math.pow(1-S,1.8);w.core.scale.setScalar(w.maxRadiusKm*(.25+.85*M)),w.coreMat.opacity=R*.95,w.ring.scale.setScalar(w.maxRadiusKm*(.4+2.4*M)),w.ringMat.opacity=R*.85,w.glow.scale.setScalar(w.maxRadiusKm*(1.6+2.2*Math.sin(S*Math.PI))),w.glowMat.opacity=R}}getActiveCount(){let e=0,t=0;for(let a of this.lasers)a.active&&e++;for(let a of this.plasmas)a.active&&t++;return{lasers:e,plasmas:t,total:e+t}}dispose(){this.scene.remove(this.group),this.scene.remove(this.muzzleLight),this.flareTex.dispose(),this.laserMat.dispose(),this.plasmaCoreMat.dispose(),this.plasmaTailMat.dispose();for(let e of this._disposables)e.dispose();for(let e of this.muzzleFlashes)e.sprite.material.dispose();for(let e of this.impacts)e.coreMat.dispose(),e.ringMat.dispose(),e.glowMat.dispose()}};var qt=globalThis.THREE,zs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ir=`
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
`,Br=`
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
`,Lr=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,Fo=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:o=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new qt.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new qt.Mesh(new qt.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new qt.Scene,this.quadScene.add(this.quad);let s={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new qt.ShaderMaterial({...s,uniforms:{tSrc:{value:null},texel:{value:new qt.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:zs,fragmentShader:Ir}),this.blurMat=new qt.ShaderMaterial({...s,uniforms:{tSrc:{value:null},dir:{value:new qt.Vector2}},vertexShader:zs,fragmentShader:Br}),this.compMat=new qt.ShaderMaterial({...s,blending:qt.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:o}},vertexShader:zs,fragmentShader:Lr})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:qt.LinearFilter,magFilter:qt.LinearFilter},o=Math.max(1,this.width>>1),s=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new qt.FramebufferTexture(this.width,this.height),this.halfA=new qt.WebGLRenderTarget(o,s,a),this.halfB=new qt.WebGLRenderTarget(o,s,a),this.quarterA=new qt.WebGLRenderTarget(n,r,a),this.quarterB=new qt.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,o){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,o),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var Ht=globalThis.THREE,Er=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Fr=`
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
`,zo=class{constructor(e){this.renderer=e,this.camera=new Ht.OrthographicCamera(-1,1,1,-1,0,1),this.material=new Ht.ShaderMaterial({uniforms:{uSun:{value:new Ht.Vector2},uAspect:{value:1},uIntensity:{value:0},uTime:{value:0},uRot:{value:.2},uSize:{value:.1},uColor:{value:new Ht.Color(1,.95,.85)}},vertexShader:Er,fragmentShader:Fr,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ht.AdditiveBlending,toneMapped:!1}),this.quad=new Ht.Mesh(new Ht.PlaneGeometry(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new Ht.Scene,this.scene.add(this.quad),this.intensity=0,this._size=new Ht.Vector2,this._initProbes()}_initProbes(){let e=this.renderer.getContext();this.gl=e&&typeof e.createQuery=="function"?e:null,this.depthClear=1,this.probeScene=new Ht.Scene,this.probeMat=new Ht.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!0}),this.probeGeo=new Ht.SphereGeometry(1,8,6),this.probes=[];for(let t=0;t<5;t++){let a=new Ht.Mesh(this.probeGeo,this.probeMat);a.frustumCulled=!1,a.visible=!1,this.probeScene.add(a),this.probes.push({mesh:a,query:this.gl?this.gl.createQuery():null,pending:!1,clear:1})}this._pDir=new Ht.Vector3,this._pRight=new Ht.Vector3,this._pUp=new Ht.Vector3,this._pTmp=new Ht.Vector3,this._pNdc=new Ht.Vector3}sampleOcclusion(e,t,a){let o=this.gl;if(!o)return;let s=e.position,n=this._pDir.copy(t).sub(s),r=n.length();if(r<1e-6)return;n.multiplyScalar(1/r),e.updateMatrixWorld();let l=this._pRight.setFromMatrixColumn(e.matrixWorld,0),c=this._pUp.setFromMatrixColumn(e.matrixWorld,1),h=a,u=Math.max(h*.12,r*.004),d=h*.7,p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],v=this.renderer,m=v.autoClear,g=v.getRenderTarget();v.autoClear=!1,v.setRenderTarget(null);for(let C=0;C<this.probes.length;C++){let y=this.probes[C];y.pending&&y.query&&o.getQueryParameter(y.query,o.QUERY_RESULT_AVAILABLE)&&(y.clear=o.getQueryParameter(y.query,o.QUERY_RESULT)?1:0,y.pending=!1);let[f,T]=p[C];if(y.mesh.position.copy(t).addScaledVector(n,-1.02*h).addScaledVector(l,f*d).addScaledVector(c,T*d),y.mesh.scale.setScalar(u),y.mesh.updateMatrixWorld(),this._pNdc.copy(y.mesh.position).project(e),!(this._pNdc.z<1&&Math.abs(this._pNdc.x)<.98&&Math.abs(this._pNdc.y)<.98)){y.clear=1;continue}if(!(y.pending||!y.query)){for(let w of this.probes)w.mesh.visible=!1;y.mesh.visible=!0,o.beginQuery(o.ANY_SAMPLES_PASSED,y.query),v.render(this.probeScene,e),o.endQuery(o.ANY_SAMPLES_PASSED),y.mesh.visible=!1,y.pending=!0}}v.setRenderTarget(g),v.autoClear=m;let x=0;for(let C of this.probes)x+=C.clear;this.depthClear=x/this.probes.length}update({ndcX:e,ndcY:t,intensity:a,size:o,color:s,time:n}){let r=this.material.uniforms;this.renderer.getDrawingBufferSize(this._size);let l=this._size.x/Math.max(1,this._size.y);r.uAspect.value=l,r.uSun.value.set(e*l,t),r.uRot.value=.2+e*.12,r.uSize.value=Math.min(.6,Math.max(0,o)),r.uColor.value.copy(s),r.uTime.value=n,this.intensity=a,r.uIntensity.value=a}render(){if(this.intensity<.003)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(t),e.autoClear=a}dispose(){if(this.gl)for(let e of this.probes)e.query&&this.gl.deleteQuery(e.query);this.probeMat.dispose(),this.probeGeo.dispose(),this.material.dispose(),this.quad.geometry.dispose()}};var be=globalThis.THREE,Go=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new be.Group,this.group.rotation.z=.16;let t=new be.SphereGeometry(e.radius,64,48),a=new be.MeshBasicMaterial({color:0,toneMapped:!1}),o=new be.Mesh(t,a);o.renderOrder=2,this.group.add(o);let s=new be.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=Ui(e),this.diskMesh=new be.Mesh(s,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new be.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new be.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new be.PlaneGeometry(r,r);this.lensMat=qi(e),this.lensBillboard=new be.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Ps("#66c8ff");let c=e.radius*10.5,h=new be.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new be.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new be.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},_o=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new be.Group,this.coreMat=To(e);let t=new be.Mesh(new be.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=Po(e,9),this.coronaMesh=new be.Mesh(new be.PlaneGeometry(e.radius*18,e.radius*18),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new be.Group;let a=new be.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Ps("#4ae4ff");let o=e.radius*18,s=new be.CylinderGeometry(e.radius*1.9,e.radius*.22,o,24,1,!0);s.translate(0,e.radius*.95+o*.5,0);let n=s.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new be.Mesh(s,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new be.Mesh(s.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.lookAt(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}},Do=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new be.Vector3(0,1,0);antiSun=new be.Vector3;constructor(e,t){this.group=new be.Group,this.tailPivot=new be.Group,this.group.add(this.tailPivot),this.comaMat=Wi(t.ionColorHex);let a=new be.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new be.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let o=t.tailLengthKm,s=new be.CylinderGeometry(e*4.6,e*1.15,o,24,1,!0);s.translate(0,o*.5,0);let n=s.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=As(t.ionColorHex,.92),this.ionMesh=new be.Mesh(s,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new be.CylinderGeometry(e*1.9,e*.6,o*.68,18,1,!0);r.translate(0,o*.34,0);let l=r.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new be.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=o*.82,h=new be.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=As(t.dustColorHex,.76),this.dustMesh=new be.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(o=>o.dispose()):a&&a.dispose()})}};function zr(i){i.computeVertexNormals();let e=i.attributes.position,t=i.attributes.normal,a=s=>`${e.getX(s).toFixed(5)},${e.getY(s).toFixed(5)},${e.getZ(s).toFixed(5)}`,o=new Map;for(let s=0;s<e.count;s++){let n=a(s),r=o.get(n);r||(r=[0,0,0],o.set(n,r)),r[0]+=t.getX(s),r[1]+=t.getY(s),r[2]+=t.getZ(s)}for(let s=0;s<e.count;s++){let n=o.get(a(s)),r=Math.hypot(n[0],n[1],n[2])||1;t.setXYZ(s,n[0]/r,n[1]/r,n[2]/r)}t.needsUpdate=!0}var Vo=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new be.Group;let o=it(e.seed),s=new be.IcosahedronGeometry(1,2),n=s.attributes.position;for(let m=0;m<n.count;m++){let g=n.getX(m),x=n.getY(m),C=n.getZ(m),y=.72+.44*Math.abs(Math.sin(g*4.3+x*3.1)*Math.cos(C*5.2));n.setXYZ(m,g*y,x*y*.78,C*y)}let r=s.attributes.uv;for(let m=0;m<r.count;m++)r.setXY(m,r.getX(m)*2.5,r.getY(m)*2.5);zr(s);let l=e.composition==="metallic",c=new be.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new be.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),h=t?Math.min(200,e.count):e.count;this.instanced=new be.InstancedMesh(s,c,h),this.instanced.frustumCulled=!1;let u=new be.Object3D,d=new be.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let m=0;m<h;m++){let g=o()*Math.PI*2,x=e.innerRadiusKm+o()*p,C=(o()-.5)*e.thicknessKm;u.position.set(Math.cos(g)*x,C,Math.sin(g)*x),u.rotation.set(o()*Math.PI*2,o()*Math.PI*2,o()*Math.PI*2);let y=260+Math.pow(o(),2.6)*850;u.scale.set(y*(.75+o()*.55),y*(.55+o()*.45),y*(.75+o()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(m,u.matrix);let f=.55+o()*.45;e.composition==="icy"?d.setRGB(.68*f,.82*f,.96*f):e.composition==="metallic"?d.setRGB(.64*f,.62*f,.58*f):d.setRGB(.56*f,.48*f,.42*f),this.instanced.setColorAt(m,d)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let v=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,v)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Oo=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),o=new Float32Array(a.length*3),s=new Float32Array(a.length*3),n=new be.Color,r=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],v=u.galacticPosLy[2]-e.galacticPosLy[2],m=Math.sqrt(d*d+p*p+v*v)||1;o[h*3]=d/m*r,o[h*3+1]=p/m*r,o[h*3+2]=v/m*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),s[h*3]=n.r,s[h*3+1]=n.g,s[h*3+2]=n.b}let l=new be.BufferGeometry;if(l.setAttribute("position",new be.BufferAttribute(o,3)),l.setAttribute("color",new be.BufferAttribute(s,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new be.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new be.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:be.AdditiveBlending});this.points=new be.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var $=globalThis.THREE;function me(i,e,t,a){let o=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return o=(o^o>>>13)>>>0,o=Math.imul(o,1274126177)>>>0,((o^o>>>16)>>>0)/4294967296}function Gr(i){let e=Math.abs(i.x),t=Math.abs(i.y),a=Math.abs(i.z);if(e>=t&&e>=a){let s=i.x>=0?1:-1;return{face:s>0?0:1,normal:new $.Vector3(s,0,0),uAxis:new $.Vector3(0,0,-s),vAxis:new $.Vector3(0,1,0),u:-s*i.z/e,v:i.y/e}}if(t>=e&&t>=a){let s=i.y>=0?1:-1;return{face:s>0?2:3,normal:new $.Vector3(0,s,0),uAxis:new $.Vector3(1,0,0),vAxis:new $.Vector3(0,0,-s),u:i.x/t,v:-s*i.z/t}}let o=i.z>=0?1:-1;return{face:o>0?4:5,normal:new $.Vector3(0,0,o),uAxis:new $.Vector3(o,0,0),vAxis:new $.Vector3(0,1,0),u:o*i.x/a,v:i.y/a}}function*tn(i,e){let t=i.category==="asteroid",a=!e&&i.category==="planet",o=a?i.landable?288:128:t&&!e?320:96,s=a?i.landable?192:88:t&&!e?160:64,n=new $.SphereGeometry(i.radius,o,s);yield;let r=n.attributes.position,l=new Float32Array(r.count),c=new Float32Array(r.count);for(let d=0;d<r.count;d++){let p=r.getX(d),v=r.getY(d),m=r.getZ(d),g=Math.sqrt(p*p+v*v+m*m)||1,x=p/g,C=v/g,y=m/g,f=Da([x,C,y],i.terrain,5),T=i.radius+f.elevationKm;r.setXYZ(d,x*T,C*T,y*T),l[d]=f.rawNormalized,c[d]=f.features,(d&255)===255&&(yield)}n.setAttribute("aRawElev",new $.BufferAttribute(l,1)),n.setAttribute("aFeatures",new $.BufferAttribute(c,1)),yield,n.computeVertexNormals();let h=n.attributes.normal,u=o+1;for(let d=0;d<=s;d++){let p=d*u,v=p+o,m=h.getX(p)+h.getX(v),g=h.getY(p)+h.getY(v),x=h.getZ(p)+h.getZ(v),C=Math.sqrt(m*m+g*g+x*x)||1;h.setXYZ(p,m/C,g/C,x/C),h.setXYZ(v,m/C,g/C,x/C)}return h.needsUpdate=!0,n}function an(i,e=1/0){do{let t=i.next();if(t.done)return t.value}while(performance.now()<e);return null}var on=.042,sn=.054,nn=.0048;function Gs(i,e){let t=i.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function za(i,e,t,a,o,s,n,r){let l=a.getX(o),c=a.getY(o),h=a.getZ(o),u=a.getX(s)-l,d=a.getY(s)-c,p=a.getZ(s)-h,v=a.getX(n)-l,m=a.getY(n)-c,g=a.getZ(n)-h,x=e*g-t*m,C=t*v-i*g,y=i*m-e*v,f=u*x+d*C+p*y;if(Math.abs(f)<1e-12)return!1;let T=1/f,P=-l,w=-c,S=-h,M=(P*x+w*C+S*y)*T,R=w*p-S*d,k=S*u-P*p,F=P*d-w*u,G=(i*R+e*k+t*F)*T,E=1-M-G,O=(v*R+m*k+g*F)*T;if(O<=0)return!1;let z=Math.min(E,M,G);return z>r.minB&&(r.minB=z,r.t=O,r.i0=o,r.i1=s,r.i2=n,r.w0=E,r.w1=M,r.w2=G),z>=-1e-4}function un(i,e,t){let a=i.attributes.aRawElev,o=i.attributes.normal,s=i.attributes.aFeatures,{i0:n,i1:r,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=i.attributes.aParent;p&&(t.parentOffset=p.getW(n)*c+p.getW(r)*h+p.getW(l)*u),t.rawElev=a.getX(n)*c+a.getX(r)*h+a.getX(l)*u,t.features=s.getX(n)*c+s.getX(r)*h+s.getX(l)*u;let v=o.getX(n)*c+o.getX(r)*h+o.getX(l)*u,m=o.getY(n)*c+o.getY(r)*h+o.getY(l)*u,g=o.getZ(n)*c+o.getZ(r)*h+o.getZ(l)*u,x=Math.sqrt(v*v+m*m+g*g)||1;t.nx=v/x,t.ny=m/x,t.nz=g/x}function _r(i,e,t,a,o){let{widthSegments:s,heightSegments:n}=i.parameters,r=i.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*s)%s+s)%s,u=Math.max(0,Math.min(n-1,Math.floor(l/Math.PI*n))),d=s+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},v=!1;if(u<=1||u>=n-2){let m=Math.max(0,u-1),g=Math.min(n-1,u+1);for(let x=m;x<=g&&!v;x++)for(let C=0;C<s;C++){let y=x*d+C,f=y+1,T=y+d,P=T+1;if(za(e,t,a,r,f,y,P,p)||za(e,t,a,r,y,T,P,p)){v=!0;break}}}else{let m=[0,-1,1];for(let g=0;g<3&&!v;g++){let x=u+m[g];if(!(x<0||x>=n))for(let C=0;C<3;C++){let y=(h+m[C]+s)%s,f=x*d+y,T=f+1,P=f+d,w=P+1;if(za(e,t,a,r,T,f,w,p)||za(e,t,a,r,f,P,w,p)){v=!0;break}}}}return isFinite(p.minB)?(un(i,p,o),!0):!1}function rn(i,e,t,a,o,s){let n=t*e.normal.x+a*e.normal.y+o*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+o*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+o*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),v=i.attributes.position,m=u+1,g={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},x=!1,C=[0,-1,1];for(let y=0;y<3&&!x;y++){let f=p+C[y];if(!(f<0||f>=u))for(let T=0;T<3;T++){let P=d+C[T];if(P<0||P>=u)continue;let w=f*m+P,S=w+1,M=w+m,R=M+1;if((P+f&1)===0?za(t,a,o,v,w,S,M,g)||za(t,a,o,v,S,R,M,g):za(t,a,o,v,w,S,R,g)||za(t,a,o,v,w,R,M,g)){x=!0;break}}}return isFinite(g.minB)?(un(i,g,s),!0):!1}function po(i){let e=i.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),o=new Float32Array(t*3),s=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let v=0;v<h.count;v++){let m=(r+v)*3,g=(r+v)*2;a[m]=h.getX(v),a[m+1]=h.getY(v),a[m+2]=h.getZ(v),o[m]=u.getX(v),o[m+1]=u.getY(v),o[m+2]=u.getZ(v),d?(s[g]=d.getX(v),s[g+1]=d.getY(v)):(s[g]=.5,s[g+1]=.5),p?(n[m]=p.getX(v),n[m+1]=p.getY(v),n[m+2]=p.getZ(v)):(n[m]=1,n[m+1]=1,n[m+2]=1)}r+=h.count,c.dispose()}let l=new $.BufferGeometry;return l.setAttribute("position",new $.BufferAttribute(a,3)),l.setAttribute("normal",new $.BufferAttribute(o,3)),l.setAttribute("uv",new $.BufferAttribute(s,2)),l.setAttribute("color",new $.BufferAttribute(n,3)),l}function ln(i,e,t,a,o){let s=new $.PlaneGeometry(i,e,1,2);s.translate(0,e*.5,0);let n=s.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let h=n.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(n.getX(l))*.14;n.setZ(l,u+d);let p=a+(o-a)*h;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return s.setAttribute("color",new $.BufferAttribute(r,3)),s}function cn(i,e,t=.38){let a=i.attributes.position,o=i.attributes.normal,s=new $.Vector3;for(let n=0;n<a.count;n++)s.set(a.getX(n),a.getY(n)-e,a.getZ(n)),s.lengthSq()<1e-6?s.set(0,1,0):s.normalize(),s.y+=t,s.normalize(),o.setXYZ(n,s.x,s.y,s.z);o.needsUpdate=!0}function Dr(i){if(i==="cryogenic"||i==="volcanic"||i==="arid_canyon"){let o=new $.ConeGeometry(.3,1.05,6);o.translate(0,.52,0);let s=new $.ConeGeometry(.2,.68,5);s.rotateZ(.26),s.translate(.16,.32,.08);let n=new $.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),po([o,s,n])}let e=[];if(i==="emerald_jungle"){let o=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],s=0;for(let r of o){for(let l=0;l<r.count;l++){let c=s+l/r.count*Math.PI*2,h=ln(r.w,r.len,r.droop,r.aoB,r.aoT);h.rotateX(r.tilt),h.rotateY(c),h.translate(0,r.y,0),e.push(h)}s+=.52}let n=po(e);return cn(n,.66,.45),n}let t=it(378);for(let o=0;o<36;o++){let s=o/36,n=(1-s*.82)*(.52+t()*.18),r=ln(n*.88,n,.018,.68+s*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-s*.78+t()*.2),r.rotateY(o*2.39996),r.translate(0,.29+s*.63,0),e.push(r)}let a=po(e);return cn(a,.24,.85),a}var Vr=4;function Or(i,e){let t=it(i+4e3+e*97),a=[],o=1+Math.floor(t()*3),s=0;for(let c=0;c<o;c++){let h=.5+t()*.95,u=.11+t()*.2,d=4+Math.floor(t()*4),p=new $.ConeGeometry(u,h,d,1+Math.floor(t()*2));p.translate(0,h*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),s=Math.max(s,h),a.push(p)}let n=po(a),r=n.attributes.position,l=n.attributes.color;for(let c=0;c<r.count;c++){let h=Math.max(.45,Math.min(1,.55+.45*r.getY(c)/Math.max(.001,s)));l.setXYZ(c,h,h,h)}return l.needsUpdate=!0,n}function hn(i){return i==="emerald_jungle"?.75:i==="terrestrial"?.46:i==="ocean_archipelago"?.36:.14}function No(i,e,t,a,o){i.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+o*.26))}function Nr(){let i=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new $.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let o=a.attributes.position,s=a.attributes.normal,n=new Float32Array(o.count*3);for(let r=0;r<o.count;r++){let l=o.getY(r),c=Math.max(0,Math.min(1,l));o.setZ(r,c*c*.16),s.setXYZ(r,0,1,0);let h=.46+.58*c;n[r*3]=h,n[r*3+1]=h,n[r*3+2]=h*.94}a.setAttribute("color",new $.BufferAttribute(n,3)),a.rotateY(t),i.push(a)}return po(i)}function _s(i){let e=new $.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(i*2);return e.setAttribute("aBillboardScale",new $.InstancedBufferAttribute(t,2)),e}function Ds(i,e,t,a,o,s){let n={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:o},uFadeOutEndKm:{value:s}};return i.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`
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
        `)},o}function dn(i,e,t,a,o,s){let n={...a,uTime:{value:0},uSunDir:{value:new $.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:o},uFadeOuterKm:{value:s}},r={value:e},l={value:new $.Color(t)};return i.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},n}function Hr(i){let e=new $.IcosahedronGeometry(1,1),t=e.attributes.position,a=it(i+88),o=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;o.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let s=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let d of o){let p=r*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let v=(p-d.cut)*.62;r-=d.nx*v,l-=d.ny*v,c-=d.nz*v}}let h=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));s[n*3]=u,s[n*3+1]=u,s[n*3+2]=u}return e.setAttribute("color",new $.BufferAttribute(s,3)),e.computeVertexNormals(),e}var $r=4;function Ur(i,e){let t=new $.IcosahedronGeometry(1,2),a=t.attributes.position,o=it(i+700+e*53),s=o()*Math.PI*2,n=o()*Math.PI*2,r=o()*Math.PI*2,l=1.4+o()*1.2,c=1.8+o()*1.4,h=2.6+o()*1.6,u=.5+o()*.25,d=.85+o()*.3,p=new Float32Array(a.count*3);for(let v=0;v<a.count;v++){let m=a.getX(v),g=a.getY(v),x=a.getZ(v),C=Math.sqrt(m*m+g*g+x*x)||1,y=m/C,f=g/C,T=x/C,P=.55*Math.sin(l*y+s)*Math.cos(c*T+n)+.35*Math.sin(h*f+r+y*2.1),w=1+.14*Math.max(-1,Math.min(1,P));a.setXYZ(v,y*w*d,f*w*u,T*w);let S=Math.max(.5,Math.min(1,.7+f*.3));p[v*3]=S,p[v*3+1]=S,p[v*3+2]=S}return t.setAttribute("color",new $.BufferAttribute(p,3)),t.computeVertexNormals(),t}var $o=class{planet;group;surfaceGroup;propGroup=new $.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;ringBackMesh=null;ringBackMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new $.Vector3,uAxis:new $.Vector3,vAxis:new $.Vector3};lastMesoSpec={normal:new $.Vector3(0,1,0),uAxis:new $.Vector3(1,0,0),vAxis:new $.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new $.Vector3(0,1,0),uAxis:new $.Vector3(1,0,0),vAxis:new $.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new $.Vector3;_camLocalTmp=new $.Vector3;_bodyQuat=new $.Quaternion;_invBodyQuat=new $.Quaternion;_bodyMat4=new $.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new $.Group,this.surfaceGroup=new $.Group,this.group.add(this.surfaceGroup),this.surfaceMat=Li(e,t);let o=an(tn(e,this.lowRes));this.globalMesh=new $.Mesh(o,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let s=m=>{let g=this.surfaceMat.clone();return g.defines.TERRAIN_PATCH=1,g.polygonOffset=!0,g.polygonOffsetFactor=g.polygonOffsetUnits=m,g.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new $.Vector3(0,1,0)},uDiscardUAxis:{value:new $.Vector3(1,0,0)},uDiscardVAxis:{value:new $.Vector3(0,0,1)},uDiscardCenterUV:{value:new $.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},g};this.mesoMat=s(-1),this.microMat=s(-3),this.nearMaterial=()=>{let m=s(-5);return m.defines.NEAR_TERRAIN=1,m.lights=!0,Object.assign(m.uniforms,$.UniformsUtils.clone($.UniformsLib.lights)),m},this.mesoPatch=new $.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new $.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let n={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:$r},(m,g)=>Ur(e.terrain.seed,g)):[Hr(e.terrain.seed)],c=new $.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new $.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=Ho(c,n,.18,.25);let h=new $.Color(1,1,1);this.rockMeshes=l.map(m=>{let g=new $.InstancedMesh(m,c,this.rockCount);return g.setColorAt(0,h),g.visible=!1,g.frustumCulled=!1,g.castShadow=!1,g.receiveShadow=!0,this.propGroup.add(g),g}),this.rockInstanced=this.rockMeshes[0];let u=_s(this.rockFarCount),d=new $.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:$.DoubleSide});this.rockFarFadeUniforms=Ds(d,n,.18,.25,.57,.74),this.rockFarInstanced=new $.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",v=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||v)){if(p){let y=new $.CylinderGeometry(.009,.036,.91,6);y.translate(0,.435,0);let f=new $.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new $.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(Ho(f,n,.3,.42)),this.treeTrunkInstanced=new $.InstancedMesh(y,f,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let T=new $.CircleGeometry(.42,10);T.rotateX(-Math.PI*.5);let P=new $.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=Ho(P,n,.3,.42),this.treeShadowInstanced=new $.InstancedMesh(T,P,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let m=p?[Dr(e.biome)]:Array.from({length:Vr},(y,f)=>Or(e.terrain.seed,f)),g=p?new $.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:$.DoubleSide}):new $.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let y=dn(g,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",n,.3,.42);this.foliageUniforms.push(y),this.treeFadeUniforms.push(y)}else this.treeFadeUniforms.push(Ho(g,n,.3,.42));this.canopyMeshes=m.map(y=>{let f=new $.InstancedMesh(y,g,this.treeCount);return f.setColorAt(0,h),f.visible=!1,f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0,this.propGroup.add(f),f}),this.treeCanopyInstanced=this.canopyMeshes[0];let x=_s(this.treeFarCount),C=new $.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:$.DoubleSide});if(this.treeFarFadeUniforms=Ds(C,n,.3,.42,.92,1.25),this.treeFarInstanced=new $.InstancedMesh(x,C,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let y=Nr(),f=new $.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:$.DoubleSide}),T=dn(f,.085,"#b8df68",n,.032,.05);this.foliageUniforms.push(T),this.grassFadeUniforms=T,this.grassInstanced=new $.InstancedMesh(y,f,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let P=_s(this.grassFarCount),w=new $.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:$.DoubleSide});this.grassFarFadeUniforms=Ds(w,n,.032,.05,.078,.098),this.grassFarInstanced=new $.InstancedMesh(P,w,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=co(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let m=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=m;let g=new $.SphereGeometry(m,112,72);this.cloudMat=Fi(e,t),this.cloudMesh=new $.Mesh(g,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let m=e.radius+e.atmosphere.height,g=new $.SphereGeometry(m,112,72);this.atmosphereMat=Ei(e),this.atmosphereMesh=new $.Mesh(g,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let m=e.radius*e.rings.innerRadius,g=e.radius*e.rings.outerRadius,x=new $.RingGeometry(m,g,144,4);this.ringMat=Ts(e),this.ringMesh=new $.Mesh(x,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh),this.ringMat.uniforms.uPass.value=1,this.ringBackMat=Ts(e),this.ringBackMat.uniforms.uPass.value=0,this.ringBackMesh=new $.Mesh(x,this.ringBackMat),this.ringBackMesh.rotation.copy(this.ringMesh.rotation),this.ringBackMesh.renderOrder=1,this.ringBackMesh.frustumCulled=!1,this.group.add(this.ringBackMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Do(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=tn(this.planet,!1);let e=an(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new $.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new $.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,o=new Float32Array(a*3),s=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?n.push(h,u,d,u,p,d):n.push(h,u,p,h,p,d)}let r=new $.BufferGeometry;return r.setAttribute("position",new $.BufferAttribute(o,3)),r.setAttribute("normal",new $.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("aRawElev",new $.BufferAttribute(s,1)),r.setAttribute("aFeatures",new $.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new $.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new $.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,o,s,n,r,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,v=this.planet.radius,m=new $.Vector3,x=new $.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,C=c.normal.equals(a.normal)?c.samples:null,y=Math.round((o-c.centerU)*t/n),f=Math.round((s-c.centerV)*t*x/n),T=new Array(d.count);c.samples=T,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=o,c.centerV=s,c.spanUv=n,c.gridSize=t,c.flipV=x;let P=d.count;this._morphConformT.length<P&&(this._morphConformT=new Float32Array(P));let w=this._morphConformT,S=this._parentSampleTmp,{aParent:M,aParentElev:R,aFeatures:k,aRegional:F}=u.attributes,G=0;for(let O=0;O<=t;O++){let z=O/t-.5,L=z*x,H=s+L*n;for(let j=0;j<=t;j++){let ae=j/t-.5,oe=o+ae*n;m.copy(a.normal).addScaledVector(a.uAxis,oe).addScaledVector(a.vAxis,H).normalize();let q=j+y,ve=O+f,I=C&&q>=0&&q<=t&&ve>=0&&ve<=t?C[ve*(t+1)+q]:Da([m.x,m.y,m.z],this.planet.terrain,l?7:5);T[G]=I,F&&F.setXY(G,I.regionalHeight,I.relief);let J=v+I.elevationKm,se=I.rawNormalized;if(!(l?rn(r.geometry,l,m.x,m.y,m.z,S):_r(r.geometry,m.x,m.y,m.z,S)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let de=1-Pi(ae,z);w[G]=de,J+=(S.r-J)*de,se+=(S.rawElev-se)*de,M.setXYZW(G,S.nx,S.ny,S.nz,S.r-J),R.setXY(G,S.rawElev,S.features),k.setX(G,I.features+(S.features-I.features)*de),d.setXYZ(G,m.x*J,m.y*J,m.z*J),p.setX(G,se),G++}}d.needsUpdate=!0,p.needsUpdate=!0,M.needsUpdate=R.needsUpdate=k.needsUpdate=!0,F&&(F.needsUpdate=!0),u.computeVertexNormals();let E=u.attributes.normal;for(let O=0;O<G;O++){let z=w[O];if(z>0){let L=E.getX(O)*(1-z)+M.getX(O)*z,H=E.getY(O)*(1-z)+M.getY(O)*z,j=E.getZ(O)*(1-z)+M.getZ(O)*z,ae=Math.sqrt(L*L+H*H+j*j)||1;E.setXYZ(O,L/ae,H/ae,j/ae)}}if(E.needsUpdate=!0,h>0){let O=0;for(let z=0;z<=t;z++){let L=z===0||z===t;for(let H=0;H<=t;H++){if(L||H===0||H===t){let j=d.getX(O),ae=d.getY(O),oe=d.getZ(O),q=Math.sqrt(j*j+ae*ae+oe*oe)||1,ve=(q-h)/q;d.setXYZ(O,j*ve,ae*ve,oe*ve)}O++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let o=e.dot(a.normal);if(o<=.05)return null;let s=e.dot(a.uAxis)/o,n=e.dot(a.vAxis)/o;if(Math.max(Math.abs(s-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,s,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let o=this.lastNearSpec,s=this.nearPatch?.visible&&Math.max(Math.abs(t-o.centerU),Math.abs(a-o.centerV))<.48*o.spanUv,n=this._parentSampleTmp;if(!rn(s?this.nearPatch.geometry:this.microPatch.geometry,s?o:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=s?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-l.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let T of this.rockMeshes)T.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let T of this.canopyMeshes)T.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,n=this.planet.biome,r=new $.Object3D,l=new $.Object3D,c=new $.Vector3,h=new $.Vector3(0,1,0),u=new $.Color,d=on,p=d/o,v=Math.round(t*o/d),m=Math.round(a*o/d),g=this.rockMeshes.length,x=g>1,C=x?.42:.7,y=this.rockMeshes.map(()=>0),f=0;for(let T=-10;T<=10&&f<this.rockCount;T++)for(let P=-10;P<=10&&f<this.rockCount;P++){if(P*P+T*T>100)continue;let w=v+P,S=m+T;if(me(w,S,e.face,s+101)>C)continue;let R=(me(w,S,e.face,s+103)-.5)*.85,k=(me(w,S,e.face,s+107)-.5)*.85,F=(w+R)*p,G=(S+k)*p;c.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,G).normalize();let E=this.propSurface(c,F,G);if(this.planet.terrain.hasOcean&&E.rawElev<this.planet.terrain.oceanLevel)continue;let O=me(w,S,e.face,s+109),z=32e-5+Math.pow(O,3)*.0035,L=E.r-z*.14;r.position.copy(c).multiplyScalar(L).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(me(w,S,e.face,s+113)*Math.PI*2);let H=z*(.9+me(w,S,e.face,s+127)*.7),j=z*(.48+me(w,S,e.face,s+131)*.52),ae=z*(.9+me(w,S,e.face,s+137)*.7);r.scale.set(H,j,ae),r.updateMatrix();let oe=x?Math.min(g-1,Math.floor(me(w,S,e.face,s+149)*g)):0,q=this.rockMeshes[oe],ve=y[oe]++;q.setMatrixAt(ve,r.matrix);let I=.58+me(w,S,e.face,s+139)*.34;x?No(u,this.planet.terrain.midColor,me(w,S,e.face,s+139),me(w,S,e.face,s+143),me(w,S,e.face,s+145)):u.setRGB(.72*I,.69*I,.63*I),q.setColorAt(ve,u),f++}if(this.rockMeshes.forEach((T,P)=>{T.count=y[P],T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),T.visible=y[P]>0}),this.canopyMeshes.length){let T=sn,P=T/o,w=Math.round(t*o/T),S=Math.round(a*o/T),M=this.canopyMeshes.map(()=>0),R=this.canopyMeshes.length,k=0;for(let F=-12;F<=12&&k<this.treeCount;F++)for(let G=-12;G<=12&&k<this.treeCount;G++){if(G*G+F*F>144)continue;let E=w+G,O=S+F,z=me(E,O,e.face,s+211),L=Math.sin(E*.34+s)*Math.cos(O*.32-s*.5)+.45*Math.sin((E+O)*.22),H=hn(n);if(z>H+L*.68)continue;let j=(me(E,O,e.face,s+223)-.5)*.9,ae=(me(E,O,e.face,s+227)-.5)*.9,oe=(E+j)*P,q=(O+ae)*P;c.copy(e.normal).addScaledVector(e.uAxis,oe).addScaledVector(e.vAxis,q).normalize();let ve=this.propSurface(c,oe,q);if(this.planet.terrain.hasOcean&&ve.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(ve.rawElev>.62||Math.abs(c.y)>.8))continue;let J=(.007+me(E,O,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),se=J*(this.canopyMeshes.length>1?.9+me(E,O,e.face,s+233)*.5:.32+me(E,O,e.face,s+233)*.21),ie=ve.r-45e-5;r.position.copy(c).multiplyScalar(ie).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(me(E,O,e.face,s+239)*Math.PI*2),r.rotateX((me(E,O,e.face,s+251)-.5)*.07),r.rotateZ((me(E,O,e.face,s+257)-.5)*.07),r.scale.set(se,J,se),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(k,r.matrix);let de=R>1?Math.min(R-1,Math.floor(me(E,O,e.face,s+263)*R)):0,Se=this.canopyMeshes[de],ke=M[de]++;Se.setMatrixAt(ke,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(ve.r+25e-5).sub(this.propGroup.position),c.set(ve.nx,ve.ny,ve.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(se*1.1,se*1.1,se*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(k,l.matrix));let fe=me(E,O,e.face,s+241);n==="terrestrial"?u.setRGB(.52+fe*.22,.6+fe*.18,.44+fe*.16):n==="ocean_archipelago"?u.setRGB(.62+fe*.2,.72+fe*.16,.5+fe*.16):n==="emerald_jungle"?u.setRGB(.46+fe*.22,.74+fe*.16,.62+fe*.18):No(u,this.planet.terrain.midColor,fe,me(E,O,e.face,s+243),me(E,O,e.face,s+245)),Se.setColorAt(ke,u),k++}this.canopyMeshes.forEach((F,G)=>{F.count=M[G],F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),F.visible=M[G]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=k),this.treeShadowInstanced&&(this.treeShadowInstanced.count=k),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=k>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=k>0)}if(this.grassInstanced){let T=nn,P=T/o,w=Math.round(t*o/T),S=Math.round(a*o/T),M=0;for(let R=-19;R<=19&&M<this.grassCount;R++)for(let k=-19;k<=19&&M<this.grassCount;k++){if(k*k+R*R>361)continue;let F=w+k,G=S+R;if(me(F,G,e.face,s+307)>.84)continue;let O=(me(F,G,e.face,s+311)-.5)*.92,z=(me(F,G,e.face,s+313)-.5)*.92,L=(F+O)*P,H=(G+z)*P;c.copy(e.normal).addScaledVector(e.uAxis,L).addScaledVector(e.vAxis,H).normalize();let j=this.propSurface(c,L,H);if(j.rawElev<this.planet.terrain.oceanLevel+.01||j.rawElev>.58)continue;let ae=me(F,G,e.face,s+317),oe=65e-5+ae*.00145,q=3e-4+ae*55e-5,ve=j.r-8e-5;r.position.copy(c).multiplyScalar(ve).sub(this.propGroup.position),c.set(j.nx,j.ny,j.nz),r.quaternion.setFromUnitVectors(h,c),r.rotateY(me(F,G,e.face,s+331)*Math.PI*2),r.scale.set(oe,q,oe),r.updateMatrix(),this.grassInstanced.setMatrixAt(M,r.matrix);let I=me(F,G,e.face,s+337);n==="emerald_jungle"?u.setRGB(.54+I*.24,.84+I*.18,.62+I*.2):u.setRGB(.64+I*.26,.74+I*.2,.46+I*.16),this.grassInstanced.setColorAt(M,u),M++}this.grassInstanced.count=M,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=M>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let o=this.planet.radius,s=this.planet.terrain.seed,n=this.planet.biome,r=new $.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new $.Vector3,c=new $.Color,h=on,u=h/o,d=Math.round(t*o/h),p=Math.round(a*o/h),v=this.rockFarInstanced.geometry.attributes.aBillboardScale,m=this.rockMeshes.length>1,g=m?.42:.7,x=0;for(let C=-24;C<=24&&x<this.rockFarCount;C++)for(let y=-24;y<=24&&x<this.rockFarCount;y++){if(y*y+C*C>576)continue;let f=d+y,T=p+C;if(me(f,T,e.face,s+101)>g)continue;let w=(me(f,T,e.face,s+103)-.5)*.85,S=(me(f,T,e.face,s+107)-.5)*.85,M=(f+w)*u,R=(T+S)*u;l.copy(e.normal).addScaledVector(e.uAxis,M).addScaledVector(e.vAxis,R).normalize();let k=this.propSurface(l,M,R);if(this.planet.terrain.hasOcean&&k.rawElev<this.planet.terrain.oceanLevel)continue;let F=me(f,T,e.face,s+109),G=32e-5+Math.pow(F,3)*.0035,E=k.r-G*.14;r.position.copy(l).multiplyScalar(E).sub(this.propGroup.position),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(x,r.matrix);let O=G*(1.25+me(f,T,e.face,s+127)*.75),z=G*(.5+me(f,T,e.face,s+131)*.48);if(v.setXY(x,O,z),m)No(c,this.planet.terrain.midColor,me(f,T,e.face,s+139),me(f,T,e.face,s+143),me(f,T,e.face,s+145));else{let L=.52+me(f,T,e.face,s+139)*.3;c.setRGB(.72*L,.69*L,.63*L)}this.rockFarInstanced.setColorAt(x,c),x++}if(this.rockFarInstanced.count=x,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,v.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=x>0,this.treeFarInstanced){let C=sn,y=C/o,f=Math.round(t*o/C),T=Math.round(a*o/C),P=this.treeFarInstanced.geometry.attributes.aBillboardScale,w=0;for(let S=-32;S<=32&&w<this.treeFarCount;S++)for(let M=-32;M<=32&&w<this.treeFarCount;M++){if(M*M+S*S>1024)continue;let R=f+M,k=T+S,F=me(R,k,e.face,s+211),G=Math.sin(R*.34+s)*Math.cos(k*.32-s*.5)+.45*Math.sin((R+k)*.22),E=hn(n);if(F>E+G*.68)continue;let O=(me(R,k,e.face,s+223)-.5)*.9,z=(me(R,k,e.face,s+227)-.5)*.9,L=(R+O)*y,H=(k+z)*y;l.copy(e.normal).addScaledVector(e.uAxis,L).addScaledVector(e.vAxis,H).normalize();let j=this.propSurface(l,L,H);if(this.planet.terrain.hasOcean&&j.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(j.rawElev>.62||Math.abs(l.y)>.8))continue;let oe=(.007+me(R,k,e.face,s+229)*.016)*(this.canopyMeshes.length>1?.55:1),q=oe*(this.canopyMeshes.length>1?.9+me(R,k,e.face,s+233)*.5:.32+me(R,k,e.face,s+233)*.21),ve=j.r-45e-5;r.position.copy(l).multiplyScalar(ve).sub(this.propGroup.position),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(w,r.matrix),P.setXY(w,q*(this.treeTrunkInstanced?1.35:1),oe);let I=me(R,k,e.face,s+241);n==="terrestrial"?c.setRGB(.44+I*.18,.52+I*.15,.38+I*.12):n==="ocean_archipelago"?c.setRGB(.54+I*.18,.64+I*.16,.44+I*.14):n==="emerald_jungle"?c.setRGB(.46+I*.2,.7+I*.16,.56+I*.16):No(c,this.planet.terrain.midColor,I,me(R,k,e.face,s+243),me(R,k,e.face,s+245)),this.treeFarInstanced.setColorAt(w,c),w++}this.treeFarInstanced.count=w,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,P.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=w>0}if(this.grassFarInstanced){let C=nn,y=C/o,f=Math.round(t*o/C),T=Math.round(a*o/C),P=this.grassFarInstanced.geometry.attributes.aBillboardScale,w=0;for(let S=-24;S<=24&&w<this.grassFarCount;S++)for(let M=-24;M<=24&&w<this.grassFarCount;M++){if(M*M+S*S>576)continue;let R=f+M,k=T+S;if(me(R,k,e.face,s+307)>.84)continue;let G=(me(R,k,e.face,s+311)-.5)*.92,E=(me(R,k,e.face,s+313)-.5)*.92,O=(R+G)*y,z=(k+E)*y;l.copy(e.normal).addScaledVector(e.uAxis,O).addScaledVector(e.vAxis,z).normalize();let L=this.propSurface(l,O,z);if(L.rawElev<this.planet.terrain.oceanLevel+.01||L.rawElev>.58)continue;let H=me(R,k,e.face,s+317),j=65e-5+H*.00145,ae=3e-4+H*55e-5,oe=L.r-8e-5;r.position.copy(l).multiplyScalar(oe).sub(this.propGroup.position),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(w,r.matrix),P.setXY(w,j,ae);let q=me(R,k,e.face,s+337);n==="emerald_jungle"?c.setRGB(.54+q*.24,.84+q*.18,.62+q*.2):c.setRGB(.64+q*.26,.74+q*.2,.46+q*.16),this.grassFarInstanced.setColorAt(w,c),w++}this.grassFarInstanced.count=w,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,P.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=w>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+5,this.ringBackMesh.renderOrder=e+.5),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,o,s,n,r,l=null){this.group.position.copy(e);let c=Va(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(o).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,s);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),v=ki(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);v.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(v.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=v.frontSide?$.FrontSide:$.BackSide}for(let p of[this.ringMat,this.ringBackMat])p&&(p.uniforms.uSunDir.value.copy(t),p.uniforms.uPlanetCenter.value.copy(e));this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,d=Ti(s,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:v}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),v.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let m=Gr(h),g=Math.min(115,u*.62),C=g*4/this.mesoGridSize/u,y=Math.round(m.u/C)*C,f=Math.round(m.v/C)*C,T=`${m.face}:${Math.round(m.u/C)}:${Math.round(m.v/C)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let P=!1;if(T!==this.lastMesoKey&&(this.lastMesoKey=T,this.lastMicroKey="",P=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,m,y,f,g/u,this.globalMesh,null,this.lastMesoSpec,.08)),Gs(this.globalMesh,this.lastMesoSpec),d.microActive){let R=Math.min(8.4,u*.12),F=R*4/this.microGridSize/u,G=Math.round(m.u/F)*F,E=Math.round(m.v/F)*F,O=`${m.face}:${Math.round(m.u/F)}:${Math.round(m.v/F)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,P||O!==this.lastMicroKey){this.lastMicroKey=O,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,m,G,E,R/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let z=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(z,(z.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(Gs(this.mesoPatch,this.lastMicroSpec),s<1.4){let z=this.nearGridSize,L=Math.min(.48,R*.4)/u,H=L*8/z,j=Math.round(m.u/H),ae=Math.round(m.v/H),oe=`${m.face}:${j}:${ae}`;this.ensureNearPatch(),oe!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,z,m,j*H,ae*H,L,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=oe),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-$t(.18,1.4,s),Gs(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let w=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,S=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,M=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(w){let R=(d.grassFade>0?.028:.12)/u,k=Math.round(m.u/R)*R,F=Math.round(m.v/R)*R,G=`${M}:${k}:${F}`;G!==this.lastPropKey&&(this.lastPropKey=G,this.rebuildSurfaceProps(m,k,F)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let E of this.treeFadeUniforms)E.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade);for(let E of this.rockMeshes)E.visible=d.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005);for(let E of this.canopyMeshes)E.visible=d.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else{for(let R of this.rockMeshes)R.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let R of this.canopyMeshes)R.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(S){let R=(d.farGrassFade>0?.028:.24)/u,k=Math.round(m.u/R)*R,F=Math.round(m.v/R)*R,G=`${M}:${k}:${F}`;G!==this.lastFarPropKey&&(this.lastFarPropKey=G,this.rebuildFarSurfaceProps(m,k,F)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var Wt=globalThis.THREE;function Re(i){let e=document.createElement("canvas");e.width=i,e.height=i;let t=e.getContext("2d");return[e,t]}function ot(i,e,t,a=1,o=!1){let s=new Wt.CanvasTexture(i);return s.wrapS=o?Wt.ClampToEdgeWrapping:Wt.RepeatWrapping,s.wrapT=o?Wt.ClampToEdgeWrapping:Wt.RepeatWrapping,s.repeat.set(a,a),s.colorSpace=e?Wt.SRGBColorSpace:Wt.NoColorSpace,s.anisotropy=t,s.generateMipmaps=!0,s.minFilter=Wt.LinearMipmapLinearFilter,s.magFilter=Wt.LinearFilter,s.needsUpdate=!0,s}function fa(i,e){let t=i.width,a=i.height,s=i.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Re(t),l=r.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,v=(d%a+a)%a;return s[(v*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),v=h(d,u-1),m=h(d+1,u-1),g=h(d-1,u),x=h(d+1,u),C=h(d-1,u+1),y=h(d,u+1),f=h(d+1,u+1),T=(m+2*x+f-(p+2*g+C))*e,P=(C+2*y+f-(p+2*v+m))*e,w=1,S=1/Math.sqrt(T*T+P*P+w*w),M=(u*t+d)*4;c[M]=Math.round((-T*S*.5+.5)*255),c[M+1]=Math.round((P*S*.5+.5)*255),c[M+2]=Math.round((w*S*.5+.5)*255),c[M+3]=255}return r.putImageData(l,0,0),n}function pn(){let[e,t]=Re(256),[a,o]=Re(256),s=t.createImageData(256,256),n=o.createImageData(256,256),r=it(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,v=Math.cos(32*d)*Math.cos(32*p),m=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),g=h%64<3||c%128<3,x=h%64===5&&c%6<4,C=235+8*v+7*m+r()*10-(g?45:0);s.data.set([C,C,C+2,255],u),n.data[u]=125+10*v+36*m+(x?40:g?-46:0),n.data[u+3]=255}return t.putImageData(s,0,0),o.putImageData(n,0,0),{map:ot(e,!0,4),normalMap:ot(fa(a,1.8),!1,4)}}function Uo(i){let t=i.getContext("2d").getImageData(0,0,i.width,i.height).data,a=0,o=0,s=0,n=i.width*i.height,r=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=r[t[l]],o+=r[t[l+1]],s+=r[t[l+2]];return[Math.max(.01,a/n),Math.max(.01,o/n),Math.max(.01,s/n)]}function Et(i,e){let t=it(e),a=new Float32Array(i*i);for(let s=0;s<a.length;s++)a[s]=t();let o=(s,n)=>{let r=(s%i+i)%i,l=(n%i+i)%i;return a[l*i+r]};return(s,n)=>{let r=s*i,l=n*i,c=Math.floor(r),h=Math.floor(l),u=r-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),v=d*d*d*(d*(d*6-15)+10),m=o(c,h),g=o(c+1,h),x=o(c,h+1),C=o(c+1,h+1);return m+(g-m)*p+(x-m)*v+(m-g-x+C)*p*v}}function Vs(i,e){let t=it(e),a=new Float32Array(i*i),o=new Float32Array(i*i),s=new Float32Array(i*i);for(let r=0;r<i*i;r++)a[r]=t(),o[r]=t(),s[r]=t();let n={f1:0,f2:0,id:0};return(r,l)=>{let c=r*i,h=l*i,u=Math.floor(c),d=Math.floor(h),p=1e9,v=1e9,m=0;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let C=u+x,y=d+g,f=(C%i+i)%i,P=(y%i+i)%i*i+f,w=C+a[P]-c,S=y+o[P]-h,M=Math.sqrt(w*w+S*S);M<p?(v=p,p=M,m=s[P]):M<v&&(v=M)}return n.f1=p,n.f2=v,n.id=m,n}}function Ya(i,e,t){let a=0,o=.5,s=0;for(let n of t)a+=n(i,e)*o,s+=o,o*=.5;return a/s}function mn(i){let e=new Wt.PMREMGenerator(i);e.compileEquirectangularShader();let t=256,a=128,[o,s]=Re(t);o.width=t,o.height=a;let n=s.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),s.fillStyle=n,s.fillRect(0,0,t,a);let r=s.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),s.fillStyle=r,s.fillRect(0,0,t,a);let l=s.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),s.fillStyle=l,s.fillRect(0,0,t,a);let c=new Wt.CanvasTexture(o);c.mapping=Wt.EquirectangularReflectionMapping,c.colorSpace=Wt.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function qr(){let e=it(6173),t=new Uint8Array(64**3*4),a=8,o=new Float32Array(a**3*3);for(let u=0;u<o.length;++u)o[u]=e();let s=a-1,n=(u,d,p)=>(((p&s)*a+(d&s))*a+(u&s))*3,r=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let v=1;for(let m=0;m<3;m++){let g=(a<<m)/64,x=p*g,C=d*g,y=u*g,f=Math.floor(x),T=Math.floor(C),P=Math.floor(y),w=r(x-f),S=r(C-T),M=r(y-P),R=m===0?-1:0;for(let k=R;k<=1;k++)for(let F=R;F<=1;F++)for(let G=R;G<=1;G++){let E=n(f+G,T+F,P+k);if(m===0){let z=f+G+o[E]-x,L=T+F+o[E+1]-C,H=P+k+o[E+2]-y;if(v=Math.min(v,z*z+L*L+H*H),G<0||F<0||k<0)continue}let O=(G?w:1-w)*(F?S:1-S)*(k?M:1-M)/(1<<m);for(let z=0;z<3;z++)l[z]+=(o[E+z]-.5)*O}}for(let m=0;m<3;m++)t[c++]=Math.max(0,Math.min(255,128+l[m]*252));t[c++]=255*(1-Math.sqrt(v))}let h=new Wt.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=Wt.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=Wt.LinearMipmapLinearFilter,h.magFilter=Wt.LinearFilter,h.needsUpdate=!0,h}function fn(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),t=it(1337),[a,o]=Re(512),[s,n]=Re(512),[r,l]=Re(512);o.fillStyle="#dcdcdc",o.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let U=0;U<4;U++)for(let Z=0;Z<4;Z++){let le=204+Math.floor(t()*34),ne=Math.floor(t()*8);o.fillStyle=`rgb(${le-ne*.4},${le},${le+ne*.5})`,o.fillRect(U*128+2,Z*128+2,124,124);let ge=128+Math.floor(t()*20);n.fillStyle=`rgb(${ge},${ge},${ge})`,n.fillRect(U*128+3,Z*128+3,122,122);let Le=72+Math.floor(t()*68);l.fillStyle=`rgb(${Le},${Le},${Le})`,l.fillRect(U*128+2,Z*128+2,124,124);let Ee=o.createLinearGradient(U*128,Z*128,U*128,Z*128+42);Ee.addColorStop(0,"rgba(42, 48, 56, 0.22)"),Ee.addColorStop(1,"rgba(42, 48, 56, 0)"),o.fillStyle=Ee,o.fillRect(U*128+2,Z*128+2,124,42),(U+Z)%3===0&&(o.strokeStyle="rgba(55, 62, 72, 0.65)",o.lineWidth=2,o.strokeRect(U*128+22,Z*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect(U*128+22,Z*128+26,44,34));for(let Fe of[10,64,118])for(let Ce of[10,118])o.fillStyle="rgba(65, 72, 82, 0.55)",o.beginPath(),o.arc(U*128+Fe,Z*128+Ce,2,0,Math.PI*2),o.fill(),n.fillStyle="#363636",n.beginPath(),n.arc(U*128+Fe,Z*128+Ce,2.4,0,Math.PI*2),n.fill()}for(let U=0;U<2200;U++){let Z=Math.floor(t()*512),le=Math.floor(t()*512),ne=18+t()*90,ge=114+Math.floor(t()*28);n.fillStyle=`rgba(${ge},${ge},${ge},0.35)`,n.fillRect(le,Z,ne,1),o.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",o.fillRect(le,Z,ne,1);let Le=70+Math.floor(t()*55);l.fillStyle=`rgba(${Le},${Le},${Le},0.32)`,l.fillRect(le,Z,ne,1)}o.strokeStyle="rgba(34, 40, 48, 0.78)",o.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let U of c)for(let Z of[o,n,l])Z.beginPath(),Z.moveTo(U,0),Z.lineTo(U,512),Z.stroke(),Z.beginPath(),Z.moveTo(0,U),Z.lineTo(512,U),Z.stroke();let h=fa(s,2.4),[u,d]=Re(512),[p,v]=Re(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),v.fillStyle="#202020",v.fillRect(0,0,512,512);let m=22,g=m*1.5,x=m*Math.sqrt(3);for(let U=-1;U<512/x+2;U++)for(let Z=-1;Z<512/g+2;Z++){let le=Z*g,ne=U*x+(Z%2===0?0:x*.5),ge=24+Math.floor(t()*20),Le=Math.floor(t()*7);d.fillStyle=`rgb(${ge+Le},${ge+2},${ge+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let Ee=155+Math.floor(t()*45);v.fillStyle=`rgb(${Ee},${Ee},${Ee})`,v.strokeStyle="#141414",v.lineWidth=2.8;let Fe=Ce=>{Ce.beginPath();for(let tt=0;tt<6;tt++){let Qe=tt*Math.PI/3,De=le+Math.cos(Qe)*(m-1.2),Ue=ne+Math.sin(Qe)*(m-1.2);tt===0?Ce.moveTo(De,Ue):Ce.lineTo(De,Ue)}Ce.closePath(),Ce.fill(),Ce.stroke()};Fe(d),Fe(v)}let[C,y]=Re(256);y.fillStyle="#808080",y.fillRect(0,0,256,256);for(let U=0;U<480;U++){let Z=t()*256,le=t()*256,ne=8+t()*24,ge=45+Math.floor(t()*175);y.fillStyle=`rgba(${ge},${ge},${ge},0.48)`,y.beginPath(),y.moveTo(Z,le),y.lineTo(Z+(t()-.5)*ne,le+(t()-.5)*ne),y.lineTo(Z+(t()-.5)*ne,le+(t()-.5)*ne),y.closePath(),y.fill()}let[f,T]=Re(512);T.fillStyle="#071226",T.fillRect(0,0,512,512);let P=24,w=8,S=512/P,M=512/w;for(let U=0;U<w;U++)for(let Z=0;Z<P;Z++){let le=16+Math.floor(t()*16);T.fillStyle=`rgb(${17+le},${31+le},${60+le*1.25})`,T.fillRect(Z*S+1,U*M+2,S-2,M-4),T.fillStyle="rgba(195, 211, 230, 0.65)",T.fillRect(Z*S,U*M,1.35,M),T.fillRect(Z*S,U*M,S,3)}T.fillStyle="#c8c5b8";for(let U=128;U<512;U+=128)T.fillRect(U-2,0,4,512);T.fillRect(0,252,512,8),T.strokeStyle="#bebfbd",T.lineWidth=5,T.strokeRect(2.5,2.5,507,507),T.fillRect(0,0,512,12),T.fillRect(0,500,512,12);let[R,k]=Re(512),[F,G]=Re(512);k.fillStyle="#181e28",k.fillRect(0,0,512,512),G.fillStyle="#484848",G.fillRect(0,0,512,512);let E=28,O=512/E;for(let U=0;U<E;U++){let Z=U*O,le=34+Math.floor(t()*14);k.fillStyle=`rgb(${le},${le+6},${le+14})`,k.fillRect(Z+2,0,O-4,512),k.fillStyle="rgba(175, 192, 214, 0.38)",k.fillRect(Z+2,0,2,512),k.fillStyle="rgba(6, 9, 14, 0.92)",k.fillRect(Z,0,2,512),G.fillStyle="#c8c8c8",G.fillRect(Z+2.5,0,O-5,512),G.fillStyle="#121212",G.fillRect(Z,0,2.5,512)}for(let U=0;U<512;U+=32)k.fillStyle="rgba(180, 196, 216, 0.26)",k.fillRect(0,U,512,2),G.fillStyle="#282828",G.fillRect(0,U,512,2.5);for(let U of[128,256,384])k.fillStyle="#566070",k.fillRect(0,U-5,512,10),k.fillStyle="#a8b4c4",k.fillRect(0,U-5,512,2),G.fillStyle="#f0f0f0",G.fillRect(0,U-5,512,10);let z=fa(F,3.8),L=512,[H,j]=Re(L),[ae,oe]=Re(L);{let U=Et(8,2101),Z=Et(16,2102),le=Et(32,2103),ne=Et(64,2104),ge=Et(160,2105),Le=j.createImageData(L,L),Ee=oe.createImageData(L,L),Fe=Le.data,Ce=Ee.data;for(let Qe=0;Qe<L;Qe++){let De=Qe/L;for(let Ue=0;Ue<L;Ue++){let st=Ue/L,ht=Ya(st,De,[U,Z,le]),ft=ne(st,De)*.6+ge(st,De)*.4,At=Math.max(0,Math.min(1,(ht-.3)*2.4)),qe=Math.max(0,Math.min(1,(.48-ht)*2.8)),Mt=34+At*96-qe*24+(ft-.5)*44,Yt=62+ht*84-qe*32+(ft-.5)*48,wt=22+At*32-qe*12+(ft-.5)*24,ct=(Qe*L+Ue)*4;Fe[ct]=Math.max(0,Math.min(255,Math.round(Mt))),Fe[ct+1]=Math.max(0,Math.min(255,Math.round(Yt))),Fe[ct+2]=Math.max(0,Math.min(255,Math.round(wt))),Fe[ct+3]=255;let xt=Math.max(0,Math.min(1,At*.58+ft*.42)),Xt=Math.round(xt*255);Ce[ct]=Xt,Ce[ct+1]=Xt,Ce[ct+2]=Xt,Ce[ct+3]=255}}j.putImageData(Le,0,0),oe.putImageData(Ee,0,0);let tt=it(3031);for(let Qe=0;Qe<16e3;Qe++){let De=tt()*L,Ue=tt()*L,st=5+tt()*14,ht=(tt()-.5)*1.65-Math.PI*.5,ft=De+Math.cos(ht)*st,At=Ue+Math.sin(ht)*st,qe=tt(),Mt=qe<.34?`rgba(${28+Math.floor(qe*36)}, ${52+Math.floor(qe*48)}, ${20+Math.floor(qe*20)}, 0.78)`:qe<.76?`rgba(${72+Math.floor(qe*52)}, ${122+Math.floor(qe*48)}, ${38+Math.floor(qe*24)}, 0.72)`:`rgba(${148+Math.floor(qe*42)}, ${156+Math.floor(qe*36)}, ${64+Math.floor(qe*24)}, 0.65)`,Yt=qe>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",wt=De<20?[0,L]:De>L-20?[0,-L]:[0],ct=Ue<20?[0,L]:Ue>L-20?[0,-L]:[0];j.lineWidth=1.2+tt()*1.1,oe.lineWidth=1.4,j.strokeStyle=Mt,oe.strokeStyle=Yt;for(let xt of wt)for(let Xt of ct)j.beginPath(),j.moveTo(De+xt,Ue+Xt),j.lineTo(ft+xt,At+Xt),j.stroke(),oe.beginPath(),oe.moveTo(De+xt,Ue+Xt),oe.lineTo(ft+xt,At+Xt),oe.stroke()}}let q=fa(ae,4.8),[ve,I]=Re(L),[J,se]=Re(L),[ie,de]=Re(L);{let U=Et(6,4101),Z=Et(12,4102),le=Et(24,4103),ne=Et(48,4104),ge=Et(96,4105),Le=Et(192,4106),Ee=Vs(9,4107),Fe=Vs(31,4108),Ce=I.createImageData(L,L),tt=se.createImageData(L,L),Qe=de.createImageData(L,L),De=Ce.data,Ue=tt.data,st=Qe.data;for(let ht=0;ht<L;ht++){let ft=ht/L;for(let At=0;At<L;At++){let qe=At/L,Mt=Ya(qe,ft,[U,Z])*.14,Yt=Ya(qe+Mt,ft*1+Mt*.5,[U,Z,le,ne]),wt=le(qe+Mt,ft+Mt)*2-1,ct=ne(qe,ft)*2-1,xt=Math.max(0,1-Math.sqrt(wt*wt+.025)),Xt=Math.max(0,1-Math.sqrt(ct*ct+.025)),so=Math.pow(xt*.65+Xt*.35,2.2),si=ge(qe,ft)*.6+Le(qe,ft)*.4,is=Ee(qe,ft),ns=Math.max(0,Math.min(1,(is.f2-is.f1)/.09)),rs=ns*ns*(3-2*ns),Zn=Fe(qe,ft),ls=Math.max(0,Math.min(1,Zn.f1/.16)),cs=Math.max(0,Math.min(1,Yt*.42+so*.26+si*.15+rs*.12-(1-rs)*.1-(1-ls)*.05+.02)),Jn=so<.22?.55+so*2:1,er=(is.id-.5)*30,hs=(88+cs*100+(si-.5)*38+er)*Jn*(.6+.4*rs)*(.74+.26*ls),ua=(ht*L+At)*4;De[ua]=Math.max(0,Math.min(255,Math.round(hs*1.02))),De[ua+1]=Math.max(0,Math.min(255,Math.round(hs*.99))),De[ua+2]=Math.max(0,Math.min(255,Math.round(hs*.94))),De[ua+3]=255;let ds=Math.round(cs*255);Ue[ua]=ds,Ue[ua+1]=ds,Ue[ua+2]=ds,Ue[ua+3]=255;let us=Math.max(120,Math.min(250,Math.round((.66+(1-cs)*.28+(1-ls)*.06)*255)));st[ua]=us,st[ua+1]=us,st[ua+2]=us,st[ua+3]=255}}I.putImageData(Ce,0,0),se.putImageData(tt,0,0),de.putImageData(Qe,0,0)}let Se=fa(J,5.2),[ke,fe]=Re(L),[Pe,et]=Re(L);{let U=Et(8,5101),Z=Et(20,5102),le=Et(48,5103),ne=Et(96,5104),ge=Et(192,5105),Le=Vs(22,5106),Ee=fe.createImageData(L,L),Fe=et.createImageData(L,L),Ce=Ee.data,tt=Fe.data;for(let De=0;De<L;De++){let Ue=De/L;for(let st=0;st<L;st++){let ht=st/L,ft=Ya(ht,Ue,[U,Z,le]),At=ne(ht,Ue)*.65+ge(ht,Ue)*.35,qe=Le(ht,Ue),Mt=Math.max(0,Math.min(1,(qe.f2-qe.f1)/.12)),Yt=Mt*Mt*(3-2*Mt),wt=Math.max(0,Math.min(1,ft*.56+At*.24+Yt*.2)),ct=106+wt*88+(At-.5)*34+(qe.id-.5)*22-(1-Yt)*16,xt=(De*L+st)*4;Ce[xt]=Math.max(0,Math.min(255,Math.round(ct*1.08))),Ce[xt+1]=Math.max(0,Math.min(255,Math.round(ct*.96))),Ce[xt+2]=Math.max(0,Math.min(255,Math.round(ct*.8))),Ce[xt+3]=255;let Xt=Math.round(Math.max(0,Math.min(1,wt))*255);tt[xt]=Xt,tt[xt+1]=Xt,tt[xt+2]=Xt,tt[xt+3]=255}}fe.putImageData(Ee,0,0),et.putImageData(Fe,0,0);let Qe=it(5501);for(let De=0;De<2400;De++){let Ue=Qe()*L,st=Qe()*L,ht=1+Qe()*2.9,ft=86+Math.floor(Qe()*124),At=ht*(.58+Qe()*.5),qe=Qe()*Math.PI,Mt=168+Math.floor(Qe()*82);fe.fillStyle=`rgba(${ft},${Math.round(ft*.94)},${Math.round(ft*.86)},0.66)`,et.fillStyle=`rgba(${Mt},${Mt},${Mt},0.75)`;let Yt=Ue<10?[0,L]:Ue>L-10?[0,-L]:[0],wt=st<10?[0,L]:st>L-10?[0,-L]:[0];for(let ct of Yt)for(let xt of wt)fe.beginPath(),fe.ellipse(Ue+ct,st+xt,ht,At,qe,0,Math.PI*2),fe.fill(),et.beginPath(),et.arc(Ue+ct,st+xt,ht,0,Math.PI*2),et.fill()}}let Ct=fa(Pe,4.4),[nt,_e]=Re(L),[gt,je]=Re(L);{let U=Et(6,6101),Z=Et(16,6102),le=Et(40,6103),ne=Et(112,6104),ge=_e.createImageData(L,L),Le=je.createImageData(L,L),Ee=ge.data,Fe=Le.data;for(let Ce=0;Ce<L;Ce++){let tt=Ce/L;for(let Qe=0;Qe<L;Qe++){let De=Qe/L,Ue=Ya(De,tt,[U,Z])*.11,st=(De*18+tt*3+Ue*9.5)*Math.PI*2,ht=Math.pow(.5+.5*Math.sin(st+.35*Math.sin(st)),1.25),ft=.5+.5*Math.sin((De*9-tt*6+Ue*5)*Math.PI*2),At=Ya(De,tt,[U,Z,le]),qe=ne(De,tt),Mt=Math.max(0,Math.min(1,ht*.52+ft*.14+At*.24+qe*.1)),Yt=148+Mt*68+(qe-.5)*26,wt=(Ce*L+Qe)*4;Ee[wt]=Math.max(0,Math.min(255,Math.round(Yt*1.08))),Ee[wt+1]=Math.max(0,Math.min(255,Math.round(Yt*.98))),Ee[wt+2]=Math.max(0,Math.min(255,Math.round(Yt*.8))),Ee[wt+3]=255;let ct=Math.round(Mt*255);Fe[wt]=ct,Fe[wt+1]=ct,Fe[wt+2]=ct,Fe[wt+3]=255}}_e.putImageData(ge,0,0),je.putImageData(Le,0,0)}let Kt=fa(gt,4.2),Vt={grass:Uo(H),rock:Uo(ve),soil:Uo(ke),sand:Uo(nt)},[jt,Ke]=Re(512);Ke.clearRect(0,0,512,512);{let U=it(7001),Z=(le,ne,ge,Le,Ee)=>{let Fe=le+Math.cos(ge)*Le,Ce=ne+Math.sin(ge)*Le;Ke.strokeStyle=Ee===0?"#423524":"#3a3320",Ke.lineWidth=Ee===0?7:3.5,Ke.lineCap="round",Ke.beginPath(),Ke.moveTo(le,ne),Ke.lineTo(Fe,Ce),Ke.stroke();let tt=Math.max(14,Math.floor(Le*.26));for(let Qe=1;Qe<=tt;Qe++){let De=Qe/tt,Ue=le+(Fe-le)*De,st=ne+(Ce-ne)*De,ht=Math.sin(Math.min(1,De*.92+.08)*Math.PI*.78)*(Ee===0?1.15:.92);for(let ft of[-1,1])for(let At=0;At<3;At++){let qe=ge+ft*(.42+U()*.78)+(U()-.5)*.28,Mt=(8+U()*18)*(.55+ht*.65),Yt=Ue+Math.cos(qe)*Mt,wt=st+Math.sin(qe)*Mt,ct=.42+De*.34+U()*.24,xt=Math.min(255,Math.round(40*ct+18)),Xt=Math.min(255,Math.round(74*ct+28)),so=Math.min(255,Math.round(38*ct+16));Ke.strokeStyle=`rgb(${xt},${Xt},${so})`,Ke.lineWidth=1.4+U()*1.6,Ke.beginPath(),Ke.moveTo(Ue,st),Ke.lineTo(Yt,wt),Ke.stroke()}}if(Ee===0)for(let Qe=0;Qe<9;Qe++){let De=.08+Qe/8*.8,Ue=le+(Fe-le)*De,st=ne+(Ce-ne)*De,ht=Le*(.54-De*.46);Z(Ue,st,ge-1.1-U()*.42,ht,1),Z(Ue,st,ge+1.1+U()*.42,ht,1)}};Z(256,492,-Math.PI*.5,448,0),Z(256,476,-Math.PI*.5-.42,290,1),Z(256,476,-Math.PI*.5+.42,290,1)}let[Zt,Ye]=Re(512);Ye.clearRect(0,0,512,512);{let U=it(7209);Ye.strokeStyle="#3d2d1d",Ye.lineWidth=6,Ye.lineCap="round";for(let Z=0;Z<5;Z++){let le=-Math.PI*.5+(Z-2)*.36;Ye.beginPath(),Ye.moveTo(256,485),Ye.lineTo(256+Math.cos(le)*320,485+Math.sin(le)*320),Ye.stroke()}for(let Z=0;Z<280;Z++){let le=Math.pow(U(),.65)*205,ne=U()*Math.PI*2,ge=256+Math.cos(ne)*le,Le=250+Math.sin(ne)*le*.92,Ee=14+U()*18,Fe=26+U()*34,Ce=ne+(U()-.5)*.8,tt=.45+(1-le/240)*.25+U()*.42;Ye.save(),Ye.translate(ge,Le),Ye.rotate(Ce),Ye.fillStyle=`rgb(${Math.min(255,Math.round(46*tt+18))},${Math.min(255,Math.round(145*tt+34))},${Math.min(255,Math.round(78*tt+20))})`,Ye.beginPath(),Ye.moveTo(0,-Fe*.5),Ye.quadraticCurveTo(Ee*.65,0,0,Fe*.5),Ye.quadraticCurveTo(-Ee*.65,0,0,-Fe*.5),Ye.fill(),Ye.restore()}}let[Tt,lt]=Re(512);lt.clearRect(0,0,512,512);{let U=it(8123);for(let Z=0;Z<95;Z++){let le=56+U()*400,ne=508,ge=150+U()*310,Le=(U()-.5)*220,Ee=6+U()*11,Fe=lt.createLinearGradient(le,ne,le+Le,ne-ge),Ce=U();Fe.addColorStop(0,"rgb(34, 48, 22)"),Fe.addColorStop(.45,`rgb(${68+Math.floor(Ce*28)}, ${108+Math.floor(Ce*28)}, ${34+Math.floor(Ce*16)})`),Fe.addColorStop(1,`rgb(${128+Math.floor(Ce*46)}, ${154+Math.floor(Ce*36)}, ${56+Math.floor(Ce*24)})`),lt.fillStyle=Fe,lt.beginPath(),lt.moveTo(le-Ee*.5,ne),lt.quadraticCurveTo(le+Le*.35-Ee*.35,ne-ge*.55,le+Le,ne-ge),lt.quadraticCurveTo(le+Le*.35+Ee*.35,ne-ge*.55,le+Ee*.5,ne),lt.closePath(),lt.fill()}}let[ee,re]=Re(256),[Ve,Ze]=Re(256);{let U=it(9101);re.fillStyle="#3d2d20",re.fillRect(0,0,256,256),Ze.fillStyle="#707070",Ze.fillRect(0,0,256,256);for(let Z=0;Z<420;Z++){let le=U()*256,ne=U()*256,ge=2+U()*6,Le=24+U()*88,Ee=U()<.48;re.fillStyle=Ee?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",re.fillRect(le,ne,ge,Le),Ze.fillStyle=Ee?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",Ze.fillRect(le,ne,ge,Le)}}let pt=fa(Ve,3.8),[mt,It]=Re(128),Pt=It.createRadialGradient(64,64,4,64,64,62);Pt.addColorStop(0,"rgba(10, 18, 13, 0.46)"),Pt.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),Pt.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),Pt.addColorStop(1,"rgba(10, 18, 13, 0.0)"),It.fillStyle=Pt,It.fillRect(0,0,128,128);let[ia,Bt]=Re(256);Bt.clearRect(0,0,256,256);{let U=it(6411);Bt.fillStyle="#261a10",Bt.fillRect(123,28,10,228);for(let Z=0;Z<34;Z++){let le=Z/34,ne=(112-86*le)*(.62+U()*.48);for(let ge of[-1,1])Bt.save(),Bt.translate(128,194-170*le),Bt.rotate(ge*(1.93-.92*le+(U()-.5)*.48)),Bt.drawImage(jt,-ne*.29,-ne,ne*.58,ne),Bt.restore()}}let[la,B]=Re(256);B.clearRect(0,0,256,256);{let U=it(7417);B.fillStyle="#412e1d",B.fillRect(119,138,18,114);for(let Z=0;Z<95;Z++){let le=U()*Math.PI*2,ne=Math.pow(U(),.55)*86,ge=128+Math.cos(le)*ne,Le=96+Math.sin(le)*ne*.68,Ee=18+U()*20,Fe=.48+(1-Le/180)*.4+U()*.22;B.fillStyle=`rgb(${Math.min(255,Math.round(44*Fe+16))},${Math.min(255,Math.round(138*Fe+30))},${Math.min(255,Math.round(74*Fe+18))})`,B.beginPath(),B.arc(ge,Le,Ee,0,Math.PI*2),B.fill()}}let[_,D]=Re(256);D.clearRect(0,0,256,256);{let U=it(4421),Z=4+Math.floor(U()*3),le=[];for(let ne=0;ne<Z;ne++){let ge=20+U()*216,Le=22+U()*36,Ee=ge+(U()-.5)*60,Fe=14+U()*110,Ce=.7+U()*.3;le.push({bx:ge,w:Le,tipX:Ee,tipY:Fe,mid:Ee+(U()-.5)*10,c1:`rgb(${Math.round(190*Ce)},${Math.round(184*Ce)},${Math.round(176*Ce)})`,c2:`rgb(${Math.round(130*Ce)},${Math.round(124*Ce)},${Math.round(118*Ce)})`})}le.sort((ne,ge)=>ne.tipY-ge.tipY);for(let ne of le)D.fillStyle=ne.c1,D.beginPath(),D.moveTo(ne.tipX,ne.tipY),D.lineTo(ne.mid,ne.tipY+(254-ne.tipY)*.45),D.lineTo(ne.bx-ne.w,254),D.lineTo(ne.bx,254),D.closePath(),D.fill(),D.fillStyle=ne.c2,D.beginPath(),D.moveTo(ne.tipX,ne.tipY),D.lineTo(ne.bx,254),D.lineTo(ne.bx+ne.w,254),D.closePath(),D.fill()}let[Y,N]=Re(128);N.clearRect(0,0,128,128);{let U=it(5279),Z=2+Math.floor(U()*3);for(let le=0;le<Z;le++){let ne=34+U()*60,ge=116-U()*6,Le=16+U()*20,Ee=10+U()*12,Fe=.72+U()*.28;N.fillStyle=`rgb(${Math.round(176*Fe)},${Math.round(172*Fe)},${Math.round(166*Fe)})`,N.beginPath(),N.ellipse(ne,ge,Le,Ee,0,Math.PI,2*Math.PI),N.lineTo(ne+Le,ge+4),N.lineTo(ne-Le,ge+4),N.closePath(),N.fill()}N.fillStyle="rgba(40, 38, 35, 0.35)",N.fillRect(10,118,108,8)}let X=ot(a,!0,e,2),W=ot(h,!1,e,2),Q=ot(r,!1,e,2),pe=ot(u,!0,e,2),ce=ot(p,!1,e,2),Me=ot(C,!1,e,3),we=ot(f,!0,e,1),Ae=ot(R,!0,e,1),Oe=ot(z,!1,e,1),at=ot(H,!0,e,1),$e=ot(q,!1,e,1),Lt=ot(ve,!0,e,1),Be=ot(Se,!1,e,1),ue=ot(ke,!0,e,1),Ne=ot(Ct,!1,e,1),rt=ot(nt,!0,e,1),ba=ot(Kt,!1,e,1),da=ot(jt,!0,e,1,!0),ze=ot(Zt,!0,e,1,!0),yt=ot(ia,!0,e,1,!0),bt=ot(la,!0,e,1,!0),Jt=ot(_,!0,e,1,!0),Ia=ot(Y,!0,e,1,!0),eo=ot(Tt,!0,e,1,!0),to=ot(ee,!0,e,1),Wa=ot(pt,!1,e,1),ao=ot(mt,!0,e,1,!0),oo=ot(J,!1,e,4),Ka=ot(ie,!1,e,4),oi=qr();return{cloudNoise:oi,hullPanelMap:X,hullPanelNormal:W,hullPanelRoughness:Q,heatshieldMap:pe,heatshieldBump:ce,goldFoilBump:Me,solarCellMap:we,fighterSolarMap:Ae,fighterSolarNormal:Oe,grassAlbedo:at,grassNormal:$e,rockAlbedo:Lt,rockNormal:Be,soilAlbedo:ue,soilNormal:Ne,sandAlbedo:rt,sandNormal:ba,detailMeans:Vt,pineBoughMap:da,jungleLeafMap:ze,pineBillboardMap:yt,jungleBillboardMap:bt,spireBillboardMap:Jt,rockBillboardMap:Ia,grassBladeMap:eo,barkMap:to,barkNormal:Wa,softShadowDisc:ao,terrainDetailBump:oo,terrainDetailRoughness:Ka,dispose:()=>{oi.dispose(),X.dispose(),W.dispose(),Q.dispose(),pe.dispose(),ce.dispose(),Me.dispose(),we.dispose(),Ae.dispose(),Oe.dispose(),at.dispose(),$e.dispose(),Lt.dispose(),Be.dispose(),ue.dispose(),Ne.dispose(),rt.dispose(),ba.dispose(),da.dispose(),ze.dispose(),yt.dispose(),bt.dispose(),Jt.dispose(),Ia.dispose(),eo.dispose(),to.dispose(),Wa.dispose(),ao.dispose(),oo.dispose(),Ka.dispose()}}}var St=globalThis.THREE,Xa=.49,Wr=new St.Vector3(0,Math.cos(Xa),Math.sin(Xa)),Os=36e5,Kr=42e5,Ha=2,vn=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function jr(i,e){for(let t=0;t<500;t++){let a=2*i()-1,o=i()*Math.PI*2,s=Math.sqrt(1-a*a),n=new St.Vector3(s*Math.cos(o),a,s*Math.sin(o));if(Math.abs(n.dot(Wr))>=e)return n}return new St.Vector3(.6,.6,.5).normalize()}function Yr(i){let e=it(i+4201),t=13e3,a=2400,s=t+a+120,n=new Float32Array(s*3),r=new Float32Array(s*3),l=new Float32Array(s),c=new Float32Array(s);for(let p=0;p<s;p++){let v=p>=t+a,m=!v&&p>=t,g=e()<(v?.5:.62),x=e()*Math.PI*2,C=g?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),y=Math.sin(C),f=y*Math.cos(x),T=Math.cos(C),P=y*Math.sin(x),w=T*Math.cos(Xa)-P*Math.sin(Xa),S=T*Math.sin(Xa)+P*Math.cos(Xa);T=w,P=S,n[p*3]=f*Os,n[p*3+1]=T*Os,n[p*3+2]=P*Os;let M=vn[Math.floor(e()*vn.length)],R;v?R=.9+e()*.35:m?R=.35+Math.pow(e(),1.6)*.55:R=Math.pow(e(),2.6)*.7+.1,r[p*3]=M[0]*R,r[p*3+1]=M[1]*R,r[p*3+2]=M[2]*R,v?(l[p]=2.2+e()*1.2,c[p]=1):m?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new St.BufferGeometry;h.setAttribute("position",new St.BufferAttribute(n,3)),h.setAttribute("color",new St.BufferAttribute(r,3)),h.setAttribute("aSize",new St.BufferAttribute(l,1)),h.setAttribute("aBright",new St.BufferAttribute(c,1));let u=new St.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:St.AdditiveBlending}),d=new St.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function mo(i,e){let t=new Float32Array(i.length*e);return i.forEach((a,o)=>{t[o*e]=a.x,t[o*e+1]=a.y,t[o*e+2]=a.z,e===4&&(t[o*e+3]=a.w)}),t}function Xr(i){let e=it(i+9173),t=[],a=[],o=[],s=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<Ha;l++){let c=jr(e,.45),h=Math.abs(c.y)<.9?new St.Vector3(0,1,0):new St.Vector3(1,0,0),u=new St.Vector3().crossVectors(h,c).normalize(),d=new St.Vector3().crossVectors(c,u).normalize(),p=r[l%r.length],v=m=>m[0]+(m[1]-m[0])*e();t.push(c),a.push(u),o.push(d),s.push(new St.Vector4(v(p.radius),v(p.ratio),e()*Math.PI,v(p.bright))),n.push(new St.Vector3(...p.color))}return{dirs:t,us:a,vs:o,params:s,colors:n}}function qo(i){let e=new St.Group,t=Yr(i),a=Xr(i);e.add(t.points);let o=new St.SphereGeometry(Kr,48,32),s=new St.ShaderMaterial({side:St.BackSide,depthWrite:!1,uniforms:{uSeed:{value:i%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:mo(a.dirs,3)},uGalU:{value:mo(a.us,3)},uGalV:{value:mo(a.vs,3)},uGalP:{value:mo(a.params,4)},uGalCol:{value:mo(a.colors,3)}},vertexShader:`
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
    `}),n=new St.Mesh(o,s);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let l=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=l,s.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),o.dispose(),s.dispose()}}}var $a=2.2,Ns=5,$s=1.52,Qa=.43,Us=.12,Wo=.121;function Hs(i,e){return Je(i,ye(e,-na(i,e)))}function gn(i){return Math.atan2(Math.sin(i),Math.cos(i))}function yn(i,e){return{localDir:i,forward:Te(Hs(e,i)),facingYaw:0,pelvisYaw:0,armed:!0,velocity:[0,0,0],speed:0,phase:0,time:0,running:!1,runBlend:0,moveForward:1,moveRight:0,height:0,verticalSpeed:0,landing:0,pitch:.08,distance:3.4}}function bn(i,e,t){let a=Rt(i.forward,i.localDir);i.forward=Te(Je(ye(i.forward,Math.cos(e)),ye(a,Math.sin(e))));let o=gn(i.facingYaw-e);i.facingYaw=i.armed!==!1?Math.max(-.75,Math.min(.75,o)):o,i.pitch=Math.max(-.85,Math.min(1.24,i.pitch+t))}function qs(i,e){i.height===0&&i.verticalSpeed===0&&(i.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),i.landing=0)}function Mn(i,e,t,a,o,s,n=!1){if(e===0)return;i.time+=e;let r=Rt(i.forward,i.localDir),l=Je(ye(i.forward,t),ye(r,a)),c=t!==0||a!==0;i.running=!!n&&c;let h=i.running?Ns:$a,u=ye(l,h/Math.max(1,Math.hypot(t,a))),d=i.height>0||i.verticalSpeed>0,p=Math.exp(-(d?2.6:15)*e);i.velocity=Je(ye(i.velocity,p),ye(u,1-p)),i.speed=He(i.velocity);let v=i.speed>$a?Math.min(1,(i.speed-$a)/(Ns-$a)):0;i.runBlend+=(v-(i.runBlend??0))*(1-Math.exp(-12*e));let m=i.armed!==!1;if(m){let x=i.speed>.01?16:12;i.facingYaw*=Math.exp(-x*e)}let g=0;if(i.speed>.01){let x=na(i.velocity,i.forward)/i.speed,C=na(i.velocity,r)/i.speed,y=1-Math.exp(-14*e);i.moveForward=(i.moveForward??1)+(x-(i.moveForward??1))*y,i.moveRight=(i.moveRight??0)+(C-(i.moveRight??0))*y;let f=1;if(m)f=x<-.15?-1:1,g=x<-.15?Math.atan2(C,Math.max(.25,-x)):Math.atan2(-C,Math.max(0,x));else{let P=Math.atan2(C,x)-i.facingYaw;i.facingYaw=gn(i.facingYaw+Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-16*e)))}i.localDir=Te(Je(i.localDir,ye(i.velocity,e/(o*1e3)))),i.forward=Te(Hs(i.forward,i.localDir)),i.velocity=Hs(i.velocity,i.localDir),d||(i.phase=(i.phase+f*i.speed*e/$s+1)%1)}else{let x=1-Math.exp(-10*e);i.moveForward=(i.moveForward??1)+(1-(i.moveForward??1))*x,i.moveRight=(i.moveRight??0)*Math.exp(-10*e)}i.pelvisYaw=(i.pelvisYaw??0)+(g-(i.pelvisYaw??0))*(1-Math.exp(-12*e)),i.landing*=Math.exp(-10*e),d&&(i.height+=(i.verticalSpeed-s*e*.5)*e,i.verticalSpeed-=s*e,i.height<=0&&(i.height=0,i.verticalSpeed=0,i.landing=1))}function wn(i,e=0,t=0){let a=Math.min(1,i.height/.28),o=Math.min(1,i.speed/$a)*(1-a),s=Math.max(0,Math.min(1,(i.speed-$a)/(Ns-$a)))*(1-a),n=i.phase*2*Math.PI,r=Math.sin(n)*o,l=Math.cos(n)*o,c=Math.abs(Wo*t-$s*.25*l*e);return{hips:.96-(.052+.04*Math.cos(2*n))*o-.025*s-.085*i.landing-c,walk:o,run:s,air:a,sway:r,swing:l,slopeForward:e,slopeRight:t,moveForward:i.moveForward??1,moveRight:i.moveRight??0}}function xn(i,e,{hips:t,walk:a,air:o,slopeForward:s,slopeRight:n}){let r=(i+(e===1?.5:0))%1,l=Math.max(0,2*r-1),c=Math.sin(Math.PI*l),u=(.25-r+l*l*(3-2*l))*$s*a-e*.18*o,d=u*s+e*Wo*n,p=t-Us-d-.16*c*c*a-(.17-e*.07)*o,v=Math.acos(Math.min(1,Math.hypot(p,u)/(2*Qa))),m=Math.atan2(u,p)+v,g=-2*v,x=Math.atan(s)-m-g-.34*c*c*a-.3*o;return{hip:m,knee:g,ankle:x,hipRoll:0}}var Ge=globalThis.THREE;function Qr(i,e,t,a){let o=new Ge.BoxGeometry(1,1,1,5,5,5),{position:s,normal:n}=o.attributes,r=new Ge.Vector3(i/2-a,e/2-a,t/2-a),l=new Ge.Vector3;for(let c=0;c<s.count;c++){l.fromBufferAttribute(s,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),n.setXYZ(c,l.x,l.y,l.z),s.setXYZ(c,r.x*h+a*l.x,r.y*u+a*l.y,r.z*d+a*l.z)}return o}function Zr(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new Ge.CanvasTexture(i);return t.colorSpace=Ge.SRGBColorSpace,t}function Sn(i){let e=new Ge.Group;e.scale.setScalar(.001),e.name="astronaut";let t=pn(),a=Zr(),o=(I,J,se,ie)=>new Ge.MeshStandardMaterial({color:I,roughness:J,metalness:se,...ie}),s=o(16776434,.84,0,{...t,normalScale:new Ge.Vector2(.68,.68)}),n=o(16119802,.32,.22),r=o(16736798,.42,.16),l=o(2634564,.76,.06,t),c=o(7767704,.34,.68),h=o(1383465,.64,.04),u=new Ge.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=o(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6}),p=o(12582143,.15,.1,{emissive:2282478,emissiveIntensity:2.4});function v(I,J,se,ie,de){return J.position.set(se,ie,de),I.add(J),J}let m=(I,J,se,ie)=>v(I,new Ge.Group,J,se,ie);function g(I,J,se,ie,de,Se){let ke=new Ge.Mesh(se,J);return ke.castShadow=!0,ke.receiveShadow=!0,v(I,ke,ie,de,Se)}let x=(I,J,se,ie,de,Se,ke,fe,Pe)=>g(I,J,Qr(Se,ke,fe,Pe),se,ie,de);function C(I,J,se,ie,de,Se,ke,fe){let Pe=g(I,J,new Ge.SphereGeometry(1,24,16),se,ie,de);return Pe.scale.set(Se,ke,fe),Pe}let y=(I,J,se,ie,de)=>g(I,J,new Ge.CylinderGeometry(ie,ie,de,24),0,se,0);function f(I,J,se){let ie=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([de,Se])=>new Ge.Vector2(de*se,-Se*J));g(I,s,new Ge.LatheGeometry(ie,20),0,0,0)}let T=v(e,new Ge.Mesh(new Ge.PlaneGeometry(1.18,.9),new Ge.MeshBasicMaterial({map:i.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);T.rotation.x=-Math.PI/2;let P=m(e,0,0,0);x(P,l,0,.015,0,.43,.25,.32,.11);let w=m(P,0,.055,0);x(w,s,0,.25,0,.466,.55,.36,.134),x(w,h,0,.033,0,.47,.09,.37,.04),x(w,c,0,.033,-.181,.14,.074,.04,.016),x(w,n,0,.387,-.014,.51,.264,.37,.102),x(w,l,0,.32,-.202,.287,.19,.081,.032),x(w,r,0,.357,-.244,.237,.065,.02,.009),x(w,d,.05,.29,-.244,.117,.021,.014,.006),y(w,l,.523,.184,.067),y(w,c,.561,.193,.033);let S=m(w,0,.716,-.015);C(S,n,0,0,0,.203,.206,.21);for(let[I,J,se,ie]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])g(S,I,new Ge.SphereGeometry(J,36,22,1.5*Math.PI-se,2*se,Math.PI/2-ie,2*ie),0,0,0);x(S,c,0,-.024,.198,.14,.065,.028,.012),x(S,d,0,-.024,.214,.091,.016,.008,.003);let M=m(w,0,.284,.237);x(M,l,0,0,-.03,.42,.55,.17,.057),x(M,n,0,.013,.054,.36,.51,.181,.048),x(M,c,0,.056,.145,.302,.325,.021,.01),g(M,o(16777215,.49,.13,{map:a}),new Ge.PlaneGeometry(.28,.3),0,.056,.157),x(M,h,0,-.163,.144,.29,.07,.028,.012),x(M,d,.055,-.163,.16,.124,.018,.008,.003);let R=[];for(let I of[-1,1]){let J=m(S,I*.192,-.012,0);J.rotation.z=-I*Math.PI/2,y(J,h,0,.082,.045),y(J,n,.027,.066,.032),y(J,r,.045,.039,.009);let se=m(M,I*.198,0,.014);g(se,c,new Ge.CapsuleGeometry(.053,.302,6,16),0,0,0),y(se,r,.088,.055,.065),y(se,h,-.103,.056,.037);let ie=new Ge.CatmullRomCurve3([new Ge.Vector3(I*.193,.14,.25),new Ge.Vector3(I*.245,.015,.21),new Ge.Vector3(I*.244,.003,-.054),new Ge.Vector3(I*.133,.18,-.173)]);g(w,c,new Ge.TubeGeometry(ie,18,.022,8),0,0,0),C(w,r,I*.133,.18,-.173,.041,.041,.036);let de=m(P,I*Wo,0,0);f(de,Qa,.12),x(de,n,I*.101,-.21,.008,.058,.167,.153,.024),y(de,r,-.3,.11,.044);let Se=m(de,0,-Qa,0);C(Se,l,0,0,0,.104,.124,.106),x(Se,c,0,0,-.086,.172,.161,.084,.04),f(Se,Qa,.108),y(Se,c,-.294,.101,.049);let ke=m(Se,0,-Qa,0);y(ke,l,.035,.098,.16),x(ke,h,0,-Us+.032,-.046,.213,.064,.343,.025),x(ke,n,0,-.014,-.042,.205,.132,.31,.061),x(ke,c,0,-.034,-.165,.204,.077,.104,.035);let fe=m(w,I*.288,.424,0);I===1&&(fe.rotation.order="YXZ"),f(fe,.312,.095),C(fe,n,0,0,0,.109,.112,.12),y(fe,r,-.097,.099,.055);let Pe=m(fe,0,-.312,0);C(Pe,l,0,0,0,.081,.091,.084),f(Pe,.25,.089),y(Pe,c,-.21,.082,.054),y(Pe,r,-.25,.076,.033);let et=m(Pe,0,-.272,0);C(et,h,0,-.069,0,.065,.102,.077),C(et,n,I*.027,-.04,0,.052,.073,.071),C(et,l,-I*.042,-.058,-.057,.031,.056,.033),R.push({side:I,hip:de,knee:Se,ankle:ke,shoulder:fe,elbow:Pe,wrist:et})}let k=R.find(I=>I.side===1).wrist,F=m(k,0,-.075,-.01);F.name="plasma-pistol";let G=m(F,0,.008,.046);G.rotation.x=.2,x(G,h,0,0,0,.042,.056,.125,.014),x(G,c,0,0,.066,.046,.062,.02,.008),x(F,c,0,-.046,.024,.022,.046,.034,.007),x(F,l,0,-.078,-.024,.05,.215,.054,.015),x(F,n,0,-.095,-.056,.054,.228,.044,.013),x(F,r,0,-.026,-.064,.058,.066,.024,.008),x(F,p,0,-.145,-.052,.06,.115,.018,.006),x(F,p,0,-.138,-.074,.02,.118,.014,.005),g(F,c,new Ge.CylinderGeometry(.023,.027,.048,16),0,-.224,-.048),g(F,p,new Ge.CylinderGeometry(.014,.014,.016,14),0,-.248,-.048);let E=m(F,0,-.26,-.048);E.name="plasma-pistol-muzzle";let O=new Ge.Vector3,z=new Ge.Vector3,L=new Ge.Quaternion,H=new Ge.Quaternion,j=new Ge.Vector3,ae=new Ge.Vector3,oe=new Ge.Vector3(0,0,1);function q(I,J,se){let ie=se?.armed??I.armed!==!1;F.visible=ie;let de=I.pelvisYaw??0;ae.copy(J).applyAxisAngle(oe.set(0,1,0),-de),oe.set(0,0,1);let ke=(1-Math.min(1,I.height/.28))/Math.max(.94,ae.y),fe=wn(I,Ge.MathUtils.clamp(ae.z*ke,-.35,.35),Ge.MathUtils.clamp(-ae.x*ke,-.35,.35)),{hips:Pe,walk:et,run:Ct,air:nt,sway:_e,swing:gt}=fe,je=Math.sin(I.time*2.3)*(1-et),Kt=ie?se?.recoil??0:0;T.material.opacity=1/(1+2*I.height),T.quaternion.setFromUnitVectors(oe,J),P.position.set(.027*_e*Math.cos(de),Pe+I.height,-.027*_e*Math.sin(de)),P.rotation.set(0,de,0),w.position.y=.055+.006*je;let Vt=0,jt=0;if(ie){se?.targetLocal?O.copy(se.targetLocal).sub(j.set(0,1.44+I.height,0)):se?.dirLocal?O.copy(se.dirLocal):O.set(0,-Math.sin(I.pitch),-Math.cos(I.pitch)),O.lengthSq()<1e-8&&O.set(0,0,-1),O.normalize();let Ke=Math.atan2(-O.x,-O.z),Zt=Math.asin(Ge.MathUtils.clamp(O.y,-.95,.95)),Ye=de*.45+Ge.MathUtils.clamp(Ke,-.75,.75)*.55,Tt=Ye-de;w.rotation.set(-.045-.08*et-.12*Ct-.15*I.landing,Tt+.05*gt*(1-.4*Ct),.035*_e),S.rotation.set(-w.rotation.x*.74+Zt*.58+.02*je,Ge.MathUtils.clamp(Ke-Ye,-.75,.75)*.9-.03*gt,-.03*_e),H.multiplyQuaternions(P.quaternion,w.quaternion),se?.targetLocal&&(j.set(.288,.424,0).applyQuaternion(w.quaternion).add(w.position),j.applyQuaternion(P.quaternion).add(P.position),O.copy(se.targetLocal).sub(j),O.lengthSq()<1e-8&&O.set(0,0,-1),O.normalize()),z.copy(O).applyQuaternion(L.copy(H).invert()).normalize(),Vt=Math.asin(Ge.MathUtils.clamp(z.y,-.95,.95)),jt=Math.atan2(-z.x,-z.z),p.emissiveIntensity=2.4+3.6*Kt}else w.rotation.set(-.045-.104*et-.12*Ct-.15*I.landing,.14*gt,.047*_e),S.rotation.set(-w.rotation.x*.74+.023*je,-.1*gt,-.035*_e);for(let{side:Ke,hip:Zt,knee:Ye,ankle:Tt,shoulder:lt,elbow:ee,wrist:re}of R){let Ve=xn(I.phase,Ke,fe);if(Zt.rotation.x=Ve.hip,Zt.rotation.z=Ve.hipRoll??0,Ye.rotation.x=Ve.knee,Tt.rotation.x=Ve.ankle,Tt.rotation.z=Math.atan(fe.slopeRight),ie&&Ke===1){let Ze=.018*Math.sin(I.phase*2*Math.PI)*Ct;lt.rotation.set(Math.PI/2+Vt+Ze-.06*Kt,jt,0),ee.rotation.set(.2+.14*Kt,0,0),re.rotation.set(-.2+.22*Kt,0,0)}else lt.rotation.set(-.14+Ke*(.47*gt*(1+.55*Ct)+.38*nt),0,Ke*(.1+.4*nt+.065*et+.05*Ct+.015*je)),ee.rotation.x=.33+.28*et+.42*Ct+.17*Ke*gt+.32*nt,re.rotation.x=-.14+.09*Ke*_e}}function ve(){let I=new Set;e.traverse(J=>{J.isMesh&&(J.geometry.dispose(),I.add(J.material))});for(let J of I)J.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,muzzle:E,animate:q,dispose:ve}}var ut=globalThis.THREE;function Ko(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function xa(i,e,{repeat:t=!0,anisotropy:a=8}={}){let o=new ut.CanvasTexture(i);return o.wrapS=o.wrapT=t?ut.RepeatWrapping:ut.ClampToEdgeWrapping,o.colorSpace=e?ut.SRGBColorSpace:ut.NoColorSpace,o.anisotropy=a,o.generateMipmaps=!0,o.minFilter=ut.LinearMipmapLinearFilter,o.magFilter=ut.LinearFilter,o.needsUpdate=!0,o}function fo(i,e,t,a,o=!0){let s=Math.floor(e*.9);for(let n=0;n<s;n++){let r=t()*e,l=t()*e,c=24+t()*(e*.28),h=t()>.5?255:0;i.fillStyle=`rgba(${h},${h},${h},${a*t()})`,o?(i.fillRect(r,l,c,1),r+c>e&&i.fillRect(r-e,l,c,1)):(i.fillRect(l,r,1,c),r+c>e&&i.fillRect(l,r-e,1,c))}}function Ua(i,e,t,a,o){for(let s=0;s<a;s++){let n=t()>.5?255:0;i.fillStyle=`rgba(${n},${n},${n},${o*t()})`,i.fillRect(t()*e,t()*e,1+t()*1.5,1+t()*1.5)}}function Cn(i,e,t,a,o,s,n,{seamW:r=3,chamfer:l=7,shade:c=.48,roughGroove:h="#c8c8c8"}={}){e.fillStyle="#b0b0b0",e.fillRect(a+r,o+r,s-r*2,n-r*2),e.fillStyle="#cfcfcf",e.fillRect(a+l,o+l,s-l*2,n-l*2),e.fillStyle="#181818",e.fillRect(a,o,s,r),e.fillRect(a,o,r,n),e.fillRect(a+s-r,o,r,n),e.fillRect(a,o+n-r,s,r),i.fillStyle=`rgba(8,12,18,${c})`,i.fillRect(a,o,s,r),i.fillRect(a,o,r,n),i.fillRect(a+s-r,o,r,n),i.fillRect(a,o+n-r,s,r),i.fillStyle="rgba(255,255,255,0.12)",i.fillRect(a+r,o+r,s-r*2,2),i.fillRect(a+r,o+r,2,n-r*2),i.fillStyle="rgba(0,0,0,0.12)",i.fillRect(a+r,o+n-r-2,s-r*2,2),i.fillRect(a+s-r-2,o+r,2,n-r*2),t.fillStyle=h,t.fillRect(a,o,s,r+2),t.fillRect(a,o,r+2,n),t.fillRect(a+s-r-2,o,r+2,n),t.fillRect(a,o+n-r-2,s,r+2)}function Tn(i,e,t,a,o){i.fillStyle="rgba(18,22,28,0.55)",i.beginPath(),i.arc(a,o,3.6,0,Math.PI*2),i.fill(),i.fillStyle="rgba(205,214,224,0.55)",i.beginPath(),i.arc(a-.5,o-.5,2.2,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(20,26,32,0.55)",i.lineWidth=1,i.beginPath(),i.moveTo(a-1.6,o),i.lineTo(a+1.6,o),i.stroke(),e.fillStyle="#555555",e.beginPath(),e.arc(a,o,4,0,Math.PI*2),e.fill(),e.fillStyle="#dfdfdf",e.beginPath(),e.arc(a,o,2.2,0,Math.PI*2),e.fill(),t.fillStyle="#505050",t.beginPath(),t.arc(a,o,3.2,0,Math.PI*2),t.fill()}function Ws({seed:i,base:e,roughBase:t="#8a8a8a",accent:a="#4aa8d8",vents:o=!0,acoustic:s=!1,wear:n=.35,normalStrength:r=2.2}){let h=Ko(i),[u,d]=Re(512),[p,v]=Re(512),[m,g]=Re(512);d.fillStyle=e,d.fillRect(0,0,512,512),v.fillStyle="#a0a0a0",v.fillRect(0,0,512,512),g.fillStyle=t,g.fillRect(0,0,512,512);for(let x=0;x<2;x++)for(let C=0;C<2;C++){let y=C*256,f=x*256,T=(h()-.5)*.08;d.fillStyle=T>0?`rgba(255,255,255,${T})`:`rgba(0,0,0,${-T})`,d.fillRect(y,f,256,256);let P=Math.round(125+(h()-.5)*26);if(g.fillStyle=`rgb(${P},${P},${P})`,g.fillRect(y+4,f+4,248,248),Cn(d,v,g,y,f,256,256,{seamW:3,chamfer:8,shade:.52}),(C+x)%2===1){let M=f+Math.round(158.72);v.fillStyle="#3a3a3a",v.fillRect(y+10,M,236,2),d.fillStyle="rgba(0,0,0,0.28)",d.fillRect(y+10,M,236,2),d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(y+10,M+2,236,1)}let w=18;for(let[M,R]of[[w,w],[256-w,w],[w,256-w],[256-w,256-w]])Tn(d,v,g,y+M,f+R);let S=(C*2+x+i%4)%4;if(o&&S===0){let M=y+48,R=160;d.fillStyle="rgba(10,14,20,0.25)",d.fillRect(M-6,f+74,R+12,108),v.fillStyle="#888888",v.fillRect(M-6,f+74,R+12,108);for(let k=0;k<8;k++){let F=f+82+k*12;v.fillStyle="#181818",v.fillRect(M,F,R,5),v.fillStyle="#d8d8d8",v.fillRect(M,F+5,R,3),d.fillStyle="rgba(6,9,14,0.82)",d.fillRect(M,F,R,5),d.fillStyle="rgba(255,255,255,0.09)",d.fillRect(M,F+5,R,2)}}else if(s&&S===1){let M=y+36,R=f+44,k=184,F=168;d.strokeStyle="rgba(0,0,0,0.22)",d.lineWidth=1.5,d.strokeRect(M,R,k,F),d.fillStyle="rgba(12,18,24,0.28)",v.fillStyle="#686868";for(let G=R+8;G<R+F-4;G+=8)for(let E=M+8;E<M+k-4;E+=8)d.fillRect(E,G,2,2),v.fillRect(E,G,2,2)}else if(S===2){let M=y+81.92,R=f+256*.44,k=256*.36;v.fillStyle="#484848",v.fillRect(M,R,k,14),v.fillStyle="#e0e0e0",v.fillRect(M+4,R+4,k-8,6),d.fillStyle="rgba(12,16,22,0.55)",d.fillRect(M,R,k,14),d.fillStyle="rgba(180,192,204,0.38)",d.fillRect(M+4,R+4,k-8,5),d.fillStyle=a,d.globalAlpha=.72,d.fillRect(M,R+24,34,4),d.fillStyle="rgba(210,220,232,0.4)",d.fillRect(M+40,R+24,18,4),d.globalAlpha=1}else S===3&&n>.4&&(d.fillStyle="rgba(225,170,65,0.48)",d.fillRect(y+22,f+256-32,28,5),d.fillStyle="rgba(200,210,220,0.28)",d.fillRect(y+56,f+256-32,14,5),d.fillRect(y+74,f+256-32,8,5))}fo(d,512,h,.032),fo(v,512,h,.04),fo(g,512,h,.06),Ua(d,512,h,700*n,.08),Ua(g,512,h,1200*n,.18);for(let x=0;x<18;x++){let C=h()*512,y=(h()>.5?1:0)*256,f=24+h()*34,T=d.createLinearGradient(0,y,0,y+f);T.addColorStop(0,`rgba(0,0,0,${.08*n*h()})`),T.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=T,d.fillRect(C,y,6+h()*18,f)}return{map:xa(u,!0),normal:xa(fa(p,r),!1),rough:xa(m,!1)}}function Jr(){let t=Ko(99),[a,o]=Re(512),[s,n]=Re(512),[r,l]=Re(512);o.fillStyle="#2b323c",o.fillRect(0,0,512,512),n.fillStyle="#8a8a8a",n.fillRect(0,0,512,512),l.fillStyle="#888888",l.fillRect(0,0,512,512);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=h*256,d=c*256;Cn(o,n,l,u,d,256,256,{seamW:4,chamfer:10,shade:.72,roughGroove:"#dcdcdc"});let p=22;o.fillStyle="rgba(18,22,28,0.42)",o.fillRect(u+p,d+p,256-p*2,256-p*2),n.fillStyle="#767676",n.fillRect(u+p,d+p,256-p*2,256-p*2),l.fillStyle="#9c9c9c",l.fillRect(u+p,d+p,256-p*2,256-p*2);let v=(h+c)%2===0,m=12;for(let g=d+p+6;g<d+256-p-6;g+=m)for(let x=u+p+6;x<u+256-p-6;x+=m){let C=v?8:3,y=v?3:8;n.fillStyle="#d4d4d4",n.fillRect(x,g,C,y),o.fillStyle="rgba(128,142,158,0.22)",o.fillRect(x,g,C,y),l.fillStyle="#626262",l.fillRect(x,g,C,y)}for(let[g,x]of[[14,14],[242,14],[14,242],[242,242]])Tn(o,n,l,u+g,d+x)}return fo(o,512,t,.035),fo(l,512,t,.08,!1),Ua(o,512,t,1400,.07),Ua(l,512,t,1800,.16),{map:xa(a,!0),normal:xa(fa(s,2),!1),rough:xa(r,!1)}}function el(){let e=Ko(404),[t,a]=Re(256),[o,s]=Re(256),[n,r]=Re(256);a.fillStyle="#323c4a",a.fillRect(0,0,256,256),s.fillStyle="#989898",s.fillRect(0,0,256,256),r.fillStyle="#909090",r.fillRect(0,0,256,256);let l=32;for(let c=0;c<256;c+=l){let h=s.createLinearGradient(0,c,0,c+l);h.addColorStop(0,"#383838"),h.addColorStop(.18,"#c2c2c2"),h.addColorStop(.5,"#e0e0e0"),h.addColorStop(.82,"#c2c2c2"),h.addColorStop(1,"#383838"),s.fillStyle=h,s.fillRect(0,c,256,l);let u=a.createLinearGradient(0,c,0,c+l);u.addColorStop(0,"rgba(0,0,0,0.34)"),u.addColorStop(.22,"rgba(255,255,255,0.05)"),u.addColorStop(.5,"rgba(255,255,255,0.08)"),u.addColorStop(.85,"rgba(0,0,0,0.08)"),u.addColorStop(1,"rgba(0,0,0,0.34)"),a.fillStyle=u,a.fillRect(0,c,256,l),a.fillStyle="rgba(180,195,212,0.28)";for(let d=2;d<256;d+=8)a.fillRect(d,c+2,4,1)}return Ua(a,256,e,2200,.06),Ua(s,256,e,2600,.12),Ua(r,256,e,2e3,.15),{map:xa(t,!0,{anisotropy:4}),normal:xa(fa(o,1.8),!1,{anisotropy:4}),rough:xa(n,!1,{anisotropy:4})}}function tl(){let[t,a]=Re(512);t.height=128;let o=Ko(712);a.fillStyle="#262d36",a.fillRect(0,0,512,128),a.save(),a.beginPath(),a.rect(14,18,484,92),a.clip(),a.fillStyle="#1b2027",a.fillRect(14,18,484,92),a.fillStyle="#c88d32";for(let s=-4;s<24;s++)a.beginPath(),a.moveTo(s*34,128),a.lineTo(s*34+17,128),a.lineTo(s*34+54,0),a.lineTo(s*34+37,0),a.closePath(),a.fill();a.restore(),a.strokeStyle="#5c6876",a.lineWidth=4,a.strokeRect(4,4,504,120);for(let s=0;s<350;s++)a.fillStyle=`rgba(38,45,54,${.15+o()*.35})`,a.fillRect(o()*512,o()*128,2+o()*14,1+o()*3);return xa(t,!0,{repeat:!1,anisotropy:4})}var Ga={vessel:0,nav:1,engineering:2,quarters:3,hydro:4,airlock:5,bridge:6,caution:7};function al(){let[n,r]=Re(1024);return n.height=512,[{title:"USV APHELION-01",sub:"DEEP SPACE EXPLORATION VESSEL \xB7 DECK A",accent:"#62c8eb",code:"01"},{title:"ASTROMETRICS",sub:"STAR NAVIGATION \xB7 ORBITAL TELEMETRY",accent:"#62c8eb",code:"02"},{title:"ENGINEERING BAY",sub:"FUSION CORE \xB7 SHIP CONFIGURATION",accent:"#e5a04d",code:"03"},{title:"CREW BERTHING",sub:"HABITATION PODS \xB7 DECK A PORT",accent:"#9fb8cf",code:"04"},{title:"HYDROPONICS",sub:"CLOSED-LOOP LIFE SUPPORT \xB7 O2",accent:"#6ad18c",code:"05"},{title:"AFT AIRLOCK",sub:"PRESSURE BULKHEAD \xB7 EVA ACCESS",accent:"#e5a04d",code:"06"},{title:"FLIGHT DECK",sub:"COMMAND & HELM OPERATIONS",accent:"#62c8eb",code:"00"},{title:"AIRLOCK CHAMBER",sub:"VERIFY EXTERIOR PRESSURE BEFORE EVA",accent:"#e5a04d",code:"!"}].forEach((c,h)=>{let u=h%2,d=Math.floor(h/2),p=u*512,v=d*128,m=8,g=512-m*2,x=128-m*2,C=r.createLinearGradient(p,v,p,v+128);C.addColorStop(0,"#1c232d"),C.addColorStop(.5,"#151b23"),C.addColorStop(1,"#10151c"),r.fillStyle=C,r.fillRect(p+m,v+m,g,x),r.strokeStyle="rgba(180,198,218,0.34)",r.lineWidth=2,r.strokeRect(p+m+2,v+m+2,g-4,x-4),r.fillStyle=c.accent,r.fillRect(p+m+14,v+m+18,6,x-36),r.fillStyle="rgba(255,255,255,0.06)",r.fillRect(p+m+28,v+m+18,52,x-36),r.fillStyle=c.accent,r.font='700 26px Oxanium, "JetBrains Mono", monospace',r.textAlign="center",r.textBaseline="middle",r.fillText(c.code,p+m+54,v+128*.5),r.textAlign="left",r.fillStyle="#e6eef6",r.font='700 32px Oxanium, "JetBrains Mono", monospace',r.fillText(c.title,p+m+98,v+128*.39),r.fillStyle="rgba(176,196,216,0.78)",r.font='500 15px "JetBrains Mono", monospace',r.fillText(c.sub,p+m+98,v+128*.69),r.fillStyle="rgba(190,206,222,0.45)";for(let[y,f]of[[10,10],[g-10,10],[10,x-10],[g-10,x-10]])r.beginPath(),r.arc(p+m+y,v+m+f,2.5,0,Math.PI*2),r.fill()}),xa(n,!0,{repeat:!1,anisotropy:8})}function ol(){let[i,e]=Re(256);i.height=8,e.fillStyle="#7a7a7a",e.fillRect(0,0,256,8);let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(.88,"rgba(255,255,255,0.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,8);let a=new ut.CanvasTexture(i);return a.wrapS=a.wrapT=ut.RepeatWrapping,a.colorSpace=ut.SRGBColorSpace,a.generateMipmaps=!1,a.minFilter=ut.LinearFilter,a.magFilter=ut.LinearFilter,a}function sl(i){let e=new ut.Scene,t=new ut.Mesh(new ut.BoxGeometry(16,7,30),new ut.MeshBasicMaterial({color:2502201,side:ut.BackSide}));e.add(t);let a=new ut.Mesh(new ut.PlaneGeometry(16,30),new ut.MeshBasicMaterial({color:1053723,side:ut.DoubleSide}));a.rotation.x=-Math.PI/2,a.position.y=-3.45,e.add(a);let o=(r,l,c,h,u,d,p,v=0,m=0)=>{let g=new ut.Mesh(new ut.PlaneGeometry(r,l),new ut.MeshBasicMaterial({color:new ut.Color(c).multiplyScalar(h),side:ut.DoubleSide,toneMapped:!1}));g.position.set(u,d,p),g.rotation.set(v,m,0),e.add(g)};for(let r=-2;r<=2;r++)o(4.2,1.3,16773856,5.2,0,3.42,r*5.2,Math.PI/2);o(7.5,2.8,12115199,2.8,0,.5,-14.8,0,0),o(5.5,2,11064568,2.2,7.9,.7,-3.5,0,Math.PI/2),o(5.5,2,11064568,1.8,-7.9,.7,-3.5,0,Math.PI/2),o(4,1.6,16765604,2.4,0,1.4,14.8,0,0),o(2.6,2.6,5691647,2.6,0,-1.6,-4,Math.PI/2);let s=new ut.PMREMGenerator(i),n=s.fromScene(e,.035);return s.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),n}function Pn(i){let e=Ws({seed:7,base:"#c8cfd8",roughBase:"#969696",accent:"#4aa8d8",vents:!1,acoustic:!0,wear:.28,normalStrength:1.9}),t=Ws({seed:21,base:"#404a56",roughBase:"#7a7a7a",accent:"#e29a42",vents:!0,acoustic:!1,wear:.52,normalStrength:2.3}),a=Ws({seed:33,base:"#bcc4ce",roughBase:"#9a9a9a",accent:"#62b4d8",vents:!1,acoustic:!0,wear:.2,normalStrength:1.6}),o=Jr(),s=el(),n=tl(),r=al(),l=ol(),c=sl(i),h=[e,t,a,o,s];return{wallLight:e,wallDark:t,ceiling:a,floor:o,upholstery:s,hazardPlate:n,plaqueAtlas:r,flowCyan:l,env:c.texture,dispose(){for(let u of h)for(let d of Object.keys(u))u[d].dispose();n.dispose(),r.dispose(),l.dispose(),c.dispose()}}}var A=globalThis.THREE,te=-1.5,Ie=1.8,il=1.68,nl=.34,Ks=2.7,Za=-9,ha=8,jo=-5.5,oa=3.8,Yo=2.6,Ln=[[-Yo,Za],[Yo,Za],[oa,jo],[oa,ha],[-oa,ha],[-oa,jo]],va={x:0,z:-3},An=te+1.24,rl=new A.Vector3(0,te+1.44,-.52),Rn=-.12,Aa=.36,js=te+1.02,kn=0,vo=1,Xs={terrestrial:4891647,volcanic:16738874,gas_giant:15254666,ringed_ice_giant:9427199,emerald_jungle:5693583,cryogenic:12577023,barren_crater:12103069},ll=[{type:"circle",x:va.x,z:va.z,r:1.62},{type:"circle",x:0,z:-.35,r:.44},{type:"box",x0:-2.55,x1:2.55,z0:-9,z1:-7.95},{type:"circle",x:-1.45,z:-7.25,r:.44},{type:"circle",x:1.45,z:-7.25,r:.44},{type:"circle",x:-3.08,z:1,r:.8},{type:"box",x0:-3.8,x1:-2.85,z0:2.05,z1:3.55},{type:"box",x0:2.75,x1:3.8,z0:-.45,z1:2.3},{type:"box",x0:-3.8,x1:-2.62,z0:4.2,z1:7.45},{type:"box",x0:2.6,x1:3.8,z0:4.2,z1:7.45},{type:"box",x0:-3.8,x1:-1.25,z0:7.35,z1:8},{type:"box",x0:1.25,x1:3.8,z0:7.35,z1:8}],cl=[{id:"helm",x:0,z:-.9,range:2.15,label:"Take the helm"},{id:"map",x:2.35,z:.9,range:1.95,label:"Open the star map"},{id:"hangar",x:-2.1,z:2.75,range:1.85,label:"Ship configuration"},{id:"airlock",x:0,z:6.7,range:1.95,label:"Airlock"}];function In(i,e=0,t=0,a=0){let o=i.attributes.position,s=i.attributes.normal,n=i.attributes.uv;if(!o||!s||!n)return i;for(let r=0;r<o.count;r++){let l=Math.abs(s.getX(r)),c=Math.abs(s.getY(r)),h=Math.abs(s.getZ(r)),u=o.getX(r)+e,d=o.getY(r)+t,p=o.getZ(r)+a;l>=c&&l>=h?n.setXY(r,p*.5,d*.5):c>=h?n.setXY(r,u*.5,p*.5):n.setXY(r,u*.5,d*.5)}return i}function hl(i=[]){let e=new A.Shape;Ln.forEach(([t,a],o)=>o?e.lineTo(t,-a):e.moveTo(t,-a));for(let[t,a,o,s]of i){let n=new A.Path;n.moveTo(t,-o),n.lineTo(t,-s),n.lineTo(a,-s),n.lineTo(a,-o),n.closePath(),e.holes.push(n)}return e}function Bn(i,e,t){let a=new A.ExtrudeGeometry(hl(i),{depth:e,bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,t,0);let o=a.attributes.uv;for(let s=0;s<o.count;s++)o.setXY(s,o.getX(s)*.5,o.getY(s)*.5);return a}function dl(i,e,t){let a=Math.min(t,i*.48,e*.48),o=new A.Shape,s=-i/2,n=-e/2;return o.moveTo(s+a,n),o.lineTo(s+i-a,n),o.quadraticCurveTo(s+i,n,s+i,n+a),o.lineTo(s+i,n+e-a),o.quadraticCurveTo(s+i,n+e,s+i-a,n+e),o.lineTo(s+a,n+e),o.quadraticCurveTo(s,n+e,s,n+e-a),o.lineTo(s,n+a),o.quadraticCurveTo(s,n,s+a,n),o}function aa(i,e,t,a,o=.018){let s=new A.ExtrudeGeometry(dl(i,e,a),{depth:Math.max(.002,t-o*2),bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:1,curveSegments:4});return s.translate(0,0,-(t-o*2)/2),s}function ul(){let e=[],t=[],a=[];for(let s=0;s<=5;s++){let n=s/5,r=Math.sin(n*Math.PI)*.055*(1-n*.25),l=n*.34-n*n*.09,c=n*n*.22,h=Math.sin(n*Math.PI)*.012;if(e.push(-r,l,c,0,l+h,c-.006,r,l,c),t.push(0,n,.5,n,1,n),s<5){let u=s*3,d=u+3;a.push(u,u+1,d,u+1,d+1,d,u+1,u+2,d+1,u+2,d+2,d+1)}}let o=new A.BufferGeometry;return o.setAttribute("position",new A.Float32BufferAttribute(e,3)),o.setAttribute("uv",new A.Float32BufferAttribute(t,2)),o.setIndex(a),o.computeVertexNormals(),o}function pl(i,e,t){let a=new A.PlaneGeometry(i,e),o=2,s=4,n=t%o,r=Math.floor(t/o),l=n/o+.004,c=(n+1)/o-.004,h=1-r/s-.004,u=1-(r+1)/s+.004,d=a.attributes.uv;return d.setXY(0,l,h),d.setXY(1,c,h),d.setXY(2,l,u),d.setXY(3,c,u),a}function go(i,e=.6,t={}){return new A.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new A.Color(i)},uOpacity:{value:e}},vertexShader:`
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
      }`,transparent:!0,blending:A.AdditiveBlending,depthWrite:!1,side:A.DoubleSide,...t})}function ml(){return new A.ShaderMaterial({uniforms:{uTime:{value:0},uA:{value:new A.Color(.28,.95,1.45)},uB:{value:new A.Color(1.4,.72,.24)}},vertexShader:`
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
      }`,transparent:!0,blending:A.AdditiveBlending,depthWrite:!1})}var En=i=>i>=1e4?`${(i/1e3).toFixed(1)} km/s`:`${Math.round(i)} m/s`,Ys=i=>i>=1e6?`${(i/1e6).toFixed(2)} Mkm`:i>=1e3?`${(i/1e3).toFixed(1)} Mm`:`${i.toFixed(i<10?1:0)} km`,sa='"JetBrains Mono", monospace';function yo(i,e,t,a){let o=document.createElement("canvas");o.width=i,o.height=e,t&&t(o.getContext("2d"),i,e);let s=document.createElement("canvas");s.width=i,s.height=e;let n=s.getContext("2d"),r=new A.CanvasTexture(s);return r.colorSpace=A.SRGBColorSpace,r.generateMipmaps=!1,r.minFilter=A.LinearFilter,r.magFilter=A.LinearFilter,r.anisotropy=1,{material:new A.MeshBasicMaterial({map:r,toneMapped:!0}),texture:r,w:i,h:e,redraw(c,h){n.drawImage(o,0,0),a(n,i,e,c,h),r.needsUpdate=!0}}}function fl(i,e,t){let a=e/2,o=t/2;i.fillStyle="#061019",i.fillRect(0,0,e,t);let s=i.createRadialGradient(a,o,18,a,o,e*.5);s.addColorStop(0,"rgba(38,118,152,0.32)"),s.addColorStop(.65,"rgba(14,42,60,0.22)"),s.addColorStop(1,"rgba(4,12,20,0)"),i.fillStyle=s,i.fillRect(0,0,e,t),i.strokeStyle="rgba(110,210,240,0.48)",i.lineWidth=1.5;for(let n of[240,214,152,92])i.beginPath(),i.arc(a,o,n,0,Math.PI*2),i.stroke();i.strokeStyle="rgba(110,210,240,0.2)",i.beginPath(),i.moveTo(a-240,o),i.lineTo(a+240,o),i.moveTo(a,o-240),i.lineTo(a,o+240),i.stroke(),i.strokeStyle="rgba(130,220,245,0.6)";for(let n=0;n<72;n++){let r=n/72*Math.PI*2,l=n%6===0?15:7;i.beginPath(),i.moveTo(a+Math.cos(r)*240,o+Math.sin(r)*240),i.lineTo(a+Math.cos(r)*(240-l),o+Math.sin(r)*(240-l)),i.stroke()}}function vl(i,e,t,a,o){let s=e/2,n=t/2,r=(l,c,h,u,d)=>{i.lineWidth=12,i.strokeStyle="rgba(50,90,112,0.4)",i.beginPath(),i.arc(s,n,190,l,c),i.stroke(),i.strokeStyle=u,i.beginPath(),i.arc(s,n,190,l,l+(c-l)*Math.max(.01,Math.min(1,h))),i.stroke();let p=(l+c)/2;i.save(),i.translate(s+Math.cos(p)*168,n+Math.sin(p)*168),i.rotate(p+Math.PI/2),i.fillStyle=u,i.font=`600 14px ${sa}`,i.textAlign="center",i.fillText(d,0,0),i.restore()};r(Math.PI*1.08,Math.PI*1.42,a.throttle,"#64dcff","THROTTLE"),r(Math.PI*1.58,Math.PI*1.92,a.fuelPct/100,"#7ae59f","FUEL"),r(Math.PI*.58,Math.PI*.92,Math.min(1,a.hullTempC/400),"#f2a64d","HULL TEMP"),i.textAlign="center",i.fillStyle="#dcf6ff",i.font=`700 28px ${sa}`,i.fillText(En(a.speedMs),s,t-106),i.font=`500 14px ${sa}`,i.fillStyle="rgba(160,218,236,0.85)",i.fillText(`ALT ${Ys(a.altitudeKm)}  \xB7  ${a.phase}`,s,t-82),i.fillText(`TGT ${a.targetName}  ${Ys(a.targetDistanceKm)}`,s,t-62),i.fillStyle=a.hyper?"#66e8ff":`rgba(242,188,108,${.65+.35*Math.sin(o*2.5)})`,i.fillText(a.hyper?"HYPERDRIVE ENGAGED":a.gear?"LANDING GEAR DEPLOYED":"FLIGHT SYSTEMS NOMINAL",s,64)}function gl(i,e,t){i.fillStyle="#07111a",i.fillRect(0,0,e,t),i.fillStyle="rgba(100,196,232,0.08)",i.fillRect(0,0,e,68),i.strokeStyle="rgba(110,198,230,0.42)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.strokeStyle="rgba(110,198,230,0.22)",i.beginPath(),i.moveTo(20,78),i.lineTo(e-20,78),i.moveTo(20,t-46),i.lineTo(e-20,t-46),i.stroke(),i.fillStyle="#86dcf7",i.font=`700 26px Oxanium, ${sa}`,i.textAlign="left",i.fillText("ASTROMETRICS \xB7 SYSTEM CHART",22,42)}function yl(i,e,t,a,o){i.textAlign="left",i.font=`500 14px ${sa}`,i.fillStyle="rgba(176,222,238,0.82)",i.fillText(`${a.systemName}  \xB7  SPECTRAL CLASS ${a.starClass}`,22,64),(a.bodies||[]).slice(0,6).forEach((n,r)=>{let l=108+r*32,c=n.id===a.targetId;c&&(i.fillStyle="rgba(74,186,224,0.2)",i.fillRect(18,l-20,e-36,27),i.fillStyle="#62d8ff",i.fillRect(18,l-20,4,27)),i.fillStyle=`#${n.color.toString(16).padStart(6,"0")}`,i.beginPath(),i.arc(36,l-6,6.5,0,Math.PI*2),i.fill(),i.fillStyle=c?"#ffffff":"#b8dfec",i.font=`${c?700:500} 17px ${sa}`,i.fillText(n.name,54,l),c&&(i.textAlign="right",i.fillStyle="#f2b86d",i.font=`600 14px ${sa}`,i.fillText("LOCKED TGT",e-26,l),i.textAlign="left")}),i.fillStyle=`rgba(244,194,116,${.65+.35*Math.sin(o*2.5)})`,i.font=`600 15px ${sa}`,i.fillText("PRESS [F]  \xB7  OPEN INTERACTIVE STAR MAP",22,t-20)}function bl(i,e,t){i.fillStyle="#0b1116",i.fillRect(0,0,e,t),i.fillStyle="rgba(235,164,74,0.1)",i.fillRect(0,0,e,50),i.strokeStyle="rgba(235,164,74,0.45)",i.lineWidth=2,i.strokeRect(8,8,e-16,t-16),i.fillStyle="#f2b86d",i.font=`700 22px Oxanium, ${sa}`,i.textAlign="left",i.fillText("ENGINEERING \xB7 PROPULSION",22,36)}function Ml(i,e,t,a,o){let s=(r,l,c,h,u)=>{i.textAlign="left",i.font=`500 13px ${sa}`,i.fillStyle="rgba(220,230,238,0.85)",i.fillText(l,22,r),i.textAlign="right",i.fillStyle=h,i.fillText(u,e-22,r),i.fillStyle="rgba(255,255,255,0.09)",i.fillRect(22,r+6,e-44,12),i.fillStyle=h,i.fillRect(22,r+6,(e-44)*Math.max(0,Math.min(1,c)),12)},n=.85+.04*Math.sin(o*1.5)+.02*Math.sin(o*4.3);s(76,"FUSION REACTOR OUTPUT",n,"#f2b155",`${Math.round(n*100)}%`),s(118,"PROPELLANT RESERVE",a.fuelPct/100,"#6de096",`${Math.round(a.fuelPct)}%`),s(160,"THERMAL SHIELD LOAD",Math.min(1,a.hullTempC/400),"#eb7b5c",`${Math.round(a.hullTempC)}\xB0C`),i.textAlign="left",i.fillStyle="rgba(130,218,244,0.9)",i.font=`600 14px ${sa}`,i.fillText("PRESS [F]  \xB7  OPEN SHIP CONFIGURATION",22,t-20)}function wl(i,e,t){let a=e/2,o=t/2,s=t*.42;i.fillStyle="#061218",i.fillRect(0,0,e,t),i.strokeStyle="rgba(92,216,196,0.34)",i.lineWidth=1.5;for(let n of[.25,.5,.75,1])i.beginPath(),i.arc(a,o,n*s,0,Math.PI*2),i.stroke();i.beginPath(),i.moveTo(a-s,o),i.lineTo(a+s,o),i.moveTo(a,o-s),i.lineTo(a,o+s),i.stroke(),i.fillStyle="rgba(120,224,206,0.75)",i.font=`600 13px ${sa}`,i.textAlign="left",i.fillText("PROXIMITY LIDAR",16,26)}function xl(i,e,t,a,o){let s=e/2,n=t/2,r=t*.42,l=o*1.4;for(let c=0;c<6;c++){let h=l-c*.11,u=h-.12;i.fillStyle=`rgba(92,235,204,${.26*(1-c/6)})`,i.beginPath(),i.moveTo(s,n),i.arc(s,n,r,u,h),i.closePath(),i.fill()}i.strokeStyle="rgba(140,255,228,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(s,n),i.lineTo(s+Math.cos(l)*r,n+Math.sin(l)*r),i.stroke(),i.fillStyle="#c8fff2";for(let c=0;c<5;c++){let h=c*1.37+.4,u=(.28+.52*(c*.37%1))*r;i.beginPath(),i.arc(s+Math.cos(h)*u,n+Math.sin(h)*u,3,0,Math.PI*2),i.fill()}}function Sl(i,e,t){i.fillStyle="#071019",i.fillRect(0,0,e,t),i.strokeStyle="rgba(100,192,226,0.16)",i.lineWidth=1;for(let a=24;a<e;a+=32)i.beginPath(),i.moveTo(a,12),i.lineTo(a,t-60),i.stroke();for(let a=24;a<t-60;a+=28)i.beginPath(),i.moveTo(12,a),i.lineTo(e-12,a),i.stroke();i.fillStyle="rgba(130,214,240,0.75)",i.font=`600 13px ${sa}`,i.textAlign="left",i.fillText("ORBITAL TELEMETRY",16,24)}function Cl(i,e,t,a,o){i.strokeStyle="rgba(242,180,86,0.92)",i.lineWidth=2.2,i.beginPath();for(let s=14;s<e-14;s+=6){let n=t*.42+Math.sin(s*.045+o*2.2)*20+Math.sin(s*.14-o*4.5)*7;s===14?i.moveTo(s,n):i.lineTo(s,n)}i.stroke(),i.strokeStyle="rgba(104,218,248,0.92)",i.beginPath();for(let s=14;s<e-14;s+=6){let n=t*.42+Math.sin(s*.07-o*1.7)*13+Math.cos(s*.2+o*2.8)*5;s===14?i.moveTo(s,n):i.lineTo(s,n)}i.stroke(),i.fillStyle="#dcf6ff",i.font=`700 22px ${sa}`,i.textAlign="left",i.fillText(En(a.speedMs),16,t-34),i.font=`500 13px ${sa}`,i.fillStyle="rgba(154,216,236,0.82)",i.fillText(`ALT ${Ys(a.altitudeKm)}  \xB7  THR ${Math.round(a.throttle*100)}%`,16,t-14)}var Xo=class{constructor(e,{shadows:t=!0}={}){this.renderer=e,this.scene=new A.Scene,this.camera=new A.PerspectiveCamera(70,16/9,.05,80),this._camFov=70,this._camAspect=16/9,this.visible=!1,this.time=0,this.pos=new A.Vector2(0,1.2),this.vel=new A.Vector2,this.yaw=0,this.pitch=0,this.bobPhase=0,this.helm=!1,this.helmT=0,this.speed=0,this.screenClock=0,this.screenCursor=0,this.status={speedMs:0,altitudeKm:0,throttle:.5,fuelPct:100,hullTempC:22,phase:"ORBIT",targetName:"\u2014",targetDistanceKm:0,systemName:"\u2014",starClass:"G",gear:!1,hyper:!1,bodies:[],targetId:""},this.tex=Pn(e),this.flow=this.tex.flowCyan,this.staticHoloMats=[],this.dynamicHoloMats=[],this.spinners=[],this.screens=[],this.disposables=[],this.flowMats={},this.shadows=!1,this.holoDots=new Map,this.holoSystemKey=null,this.scene.environment=this.tex.env,this.scene.environmentIntensity=.72,this.scene.fog=new A.FogExp2(725016,.008),this.buildMaterials(),this.buildLights(),this.buildShell(),this.buildBridge(),this.buildHoloTable(),this.buildReactor(),this.buildNavTerminal(),this.buildQuarters(),this.buildGarden(),this.buildRear(),this.buildDecor(),this.mergeStatic(),this.assignLayers(),this.freezeStatic(),this.buildDepthResetPass();for(let a of this.screens)a.redraw(this.status,0)}buildDepthResetPass(){this._depthResetScene=new A.Scene,this._depthResetCam=new A.OrthographicCamera(-1,1,1,-1,0,1);let e=new A.BufferGeometry;e.setAttribute("position",new A.Float32BufferAttribute([-1,-1,1,3,-1,1,-1,3,1],3));let t=new A.ShaderMaterial({vertexShader:"void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }",colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:A.AlwaysDepth}),a=new A.Mesh(e,t);a.frustumCulled=!1,this._depthResetScene.add(a),this.disposables.push(e,t)}mergeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set([...Object.values(this.m),...Object.values(this.flowMats)]);e.delete(this.m.redGlow),e.delete(this.m.greenGlow);let t=new Set(this.spinners.map(s=>s.obj));t.add(this.holo),this.airlockLamp&&t.add(this.airlockLamp);let a=s=>{for(let n=s;n;n=n.parent)if(t.has(n))return!0;return!1},o=new Map;this.scene.traverse(s=>{!s.isMesh||!e.has(s.material)||s.material.transparent||a(s)||(o.has(s.material)||o.set(s.material,[]),o.get(s.material).push(s))});for(let[s,n]of o){if(n.length<2)continue;let r=0,l=0,c=[];for(let C of n){let y=C.geometry.clone();y.applyMatrix4(C.matrixWorld);let f=y.attributes.position;if(!f){y.dispose();continue}y.attributes.normal||y.computeVertexNormals();let T=f.count,P=y.index,w=P?P.count:T;c.push({g:y,vCount:T,iCount:w,idxAttr:P}),r+=T,l+=w}let h=new Float32Array(r*3),u=new Float32Array(r*3),d=new Float32Array(r*2),p=r>65535?new Uint32Array(l):new Uint16Array(l),v=0,m=0;for(let{g:C,vCount:y,iCount:f,idxAttr:T}of c){if(h.set(C.attributes.position.array,v*3),u.set(C.attributes.normal.array,v*3),C.attributes.uv&&d.set(C.attributes.uv.array,v*2),T){let P=T.array;for(let w=0;w<f;w++)p[m+w]=P[w]+v}else for(let P=0;P<f;P++)p[m+P]=v+P;v+=y,m+=f,C.dispose()}let g=new A.BufferGeometry;g.setAttribute("position",new A.BufferAttribute(h,3)),g.setAttribute("normal",new A.BufferAttribute(u,3)),g.setAttribute("uv",new A.BufferAttribute(d,2)),g.setIndex(new A.BufferAttribute(p,1));let x=new A.Mesh(g,s);this.scene.add(x),this.disposables.push(g);for(let C of n){if(C.children.length)for(let y of[...C.children])this.scene.attach(y);C.parent?.remove(C)}}}assignLayers(){this.scene.traverse(e=>{if(e.isLight){e.layers.enableAll();return}if(!e.isMesh&&!e.isLine)return;let t=e.material,a=!!(t&&(t.transparent||t.blending===A.AdditiveBlending));e.layers.set(a?vo:kn)})}freezeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set(this.spinners.map(t=>t.obj));e.add(this.holo),this.scene.traverse(t=>{if(!(t===this.scene||e.has(t)||t.isLight)){for(let a=t.parent;a;a=a.parent)if(a===this.holo)return;t.matrixAutoUpdate=!1}})}buildMaterials(){let e=this.tex,t=(a,o)=>new A.MeshStandardMaterial({map:a.map,normalMap:a.normal,roughnessMap:a.rough,normalScale:new A.Vector2(.85,.85),...o});this.m={wallLight:t(e.wallLight,{color:14476010,metalness:.16,roughness:.82,envMapIntensity:.78}),wallDark:t(e.wallDark,{color:10135220,metalness:.48,roughness:.78,envMapIntensity:.92}),ceiling:t(e.ceiling,{color:13620959,metalness:.18,roughness:.84,envMapIntensity:.72}),floor:t(e.floor,{color:12502736,metalness:.62,roughness:.72,envMapIntensity:.9,normalScale:new A.Vector2(.75,.75)}),titanium:new A.MeshStandardMaterial({color:11976907,metalness:.86,roughness:.28,envMapIntensity:1.15}),graphite:new A.MeshStandardMaterial({color:2765373,metalness:.56,roughness:.44,envMapIntensity:.85}),copper:new A.MeshStandardMaterial({color:11961943,metalness:.82,roughness:.32,envMapIntensity:1.05}),ceramic:new A.MeshStandardMaterial({color:14476008,metalness:.08,roughness:.34,envMapIntensity:.85}),berthPad:new A.MeshStandardMaterial({color:14078148,metalness:0,roughness:.88,envMapIntensity:.45}),podGlass:new A.MeshStandardMaterial({color:1055784,metalness:.35,roughness:.14,transparent:!0,opacity:.36,envMapIntensity:1.2}),leather:t(e.upholstery,{color:12108494,metalness:.06,roughness:.74,envMapIntensity:.6,normalScale:new A.Vector2(.95,.95)}),glass:new A.MeshStandardMaterial({color:11195116,metalness:.15,roughness:.08,transparent:!0,opacity:.075,envMapIntensity:1.3,side:A.DoubleSide,depthWrite:!1}),floorGlass:new A.MeshStandardMaterial({color:10276072,metalness:.18,roughness:.07,transparent:!0,opacity:.11,envMapIntensity:1.4,side:A.DoubleSide,depthWrite:!1}),tubeGlass:new A.MeshStandardMaterial({color:11853042,metalness:.12,roughness:.1,transparent:!0,opacity:.14,envMapIntensity:1.1,side:A.DoubleSide,depthWrite:!1}),hazardPlate:new A.MeshStandardMaterial({map:e.hazardPlate,metalness:.45,roughness:.58,envMapIntensity:.7}),plaque:new A.MeshStandardMaterial({map:e.plaqueAtlas,metalness:.42,roughness:.36,emissiveMap:e.plaqueAtlas,emissive:new A.Color(5269624),emissiveIntensity:.32,envMapIntensity:.85}),soil:new A.MeshStandardMaterial({color:2826778,roughness:.96,metalness:0}),leaf:new A.MeshStandardMaterial({color:3897924,roughness:.58,metalness:.02,side:A.DoubleSide}),leaf2:new A.MeshStandardMaterial({color:6067782,roughness:.52,metalness:.02,side:A.DoubleSide}),warmDiffuser:new A.MeshBasicMaterial({color:new A.Color(1.05,.95,.82)}),coolDiffuser:new A.MeshBasicMaterial({color:new A.Color(.86,.93,1.02)}),growDiffuser:new A.MeshBasicMaterial({color:new A.Color(1.05,.82,.94)}),amberGlow:new A.MeshBasicMaterial({color:new A.Color(1.05,.65,.24)}),cyanGlow:new A.MeshBasicMaterial({color:new A.Color(.28,.86,1.05)}),greenGlow:new A.MeshBasicMaterial({color:new A.Color(.26,.98,.48)}),redGlow:new A.MeshBasicMaterial({color:new A.Color(1.15,.2,.16)})};for(let a of Object.values(this.m))this.disposables.push(a)}flowMat(e){let t={cyan:[.24,.78,.96],amber:[.95,.62,.24],warm:[.95,.88,.76],green:[.3,.85,.5]};return this.flowMats[e]||(this.flowMats[e]=new A.MeshBasicMaterial({map:this.flow,color:new A.Color(...t[e]),side:A.DoubleSide}),this.disposables.push(this.flowMats[e])),this.flowMats[e]}add(e,t,a=0,o=0,s=0,{parent:n=this.scene,ry:r=0,rx:l=0,rz:c=0,uv:h=!0}={}){h&&e.attributes.normal&&e.attributes.uv&&e.type==="BoxGeometry"&&In(e,a,o,s);let u=new A.Mesh(e,t);return u.position.set(a,o,s),u.rotation.set(l,r,c),n.add(u),this.disposables.push(e),u}box(e,t,a,o,s,n,r,l){return this.add(new A.BoxGeometry(e,t,a),o,s,n,r,l)}strip(e,t,a,o,s,n,{ry:r=0,rx:l=0,rz:c=0,parent:h=this.scene,density:u=.35}={}){let d=new A.PlaneGeometry(e,t),p=d.attributes.uv;for(let m=0;m<p.count;m++)p.setX(m,p.getX(m)*e*u);let v=this.add(d,this.flowMat(a),o,s,n,{ry:r,rx:l,rz:c,parent:h,uv:!1});return v.rotation.order="YXZ",v}plaque(e,t,a,o,s,n,{ry:r=0,rx:l=0,parent:c=this.scene}={}){let h=new A.Group;return h.position.set(o,s,n),h.rotation.set(l,r,0),c.add(h),this.box(t+.04,a+.04,.018,this.m.graphite,0,0,-.01,{parent:h,uv:!1}),this.add(pl(t,a,e),this.m.plaque,0,0,.002,{parent:h,uv:!1}),h}buildLights(){this.scene.add(new A.HemisphereLight(13951730,2501944,.88)),this.overheadKey=new A.DirectionalLight(15922943,.92),this.overheadKey.position.set(.5,4.8,1.5),this.overheadKey.target.position.set(0,-1.5,-2),this.scene.add(this.overheadKey,this.overheadKey.target),this.sunLight=new A.DirectionalLight(16774368,0),this.sunLight.position.set(0,2,-10),this.scene.add(this.sunLight);let e=(t,a,o,s,n,r)=>{let l=new A.PointLight(t,a,o,1.7);return l.position.set(s,n,r),this.scene.add(l),l};this.holoLight=e(5428479,2,5.6,va.x,An+.12,va.z),this.reactorLight=e(8050943,1.8,5.2,-2.5,te+1.55,1),this.aftWarmLight=e(16769732,3.4,9.2,0,Ie-.38,4.8)}buildShell(){let{m:e}=this,t=[[-3.52,-1.94,-5.3,-.7],[1.94,3.52,-5.3,-.7],[-2.34,-1.04,3.65,5.95],[1.04,2.34,3.65,5.95]];this.add(Bn(t,.4,te-.4),e.floor,0,0,0,{uv:!1}),this.add(Bn([[-2.15,2.15,-5.35,-.8]],.35,Ie),e.ceiling,0,0,0,{uv:!1});let a=(g,x,C,y,f)=>{let T=x-g,P=y-C,w=(g+x)*.5,S=(C+y)*.5,M=.38,R=te-M*.5;this.box(T+.08,M,.06,e.graphite,w,R,C-.02,{uv:!1}),this.box(T+.08,M,.06,e.graphite,w,R,y+.02,{uv:!1}),this.box(.06,M,P-.02,e.graphite,g-.02,R,S,{uv:!1}),this.box(.06,M,P-.02,e.graphite,x+.02,R,S,{uv:!1}),this.box(T+.11,.024,.07,e.titanium,w,te+.006,C-.02,{uv:!1}),this.box(T+.11,.024,.07,e.titanium,w,te+.006,y+.02,{uv:!1}),this.box(.07,.024,P-.03,e.titanium,g-.02,te+.006,S,{uv:!1}),this.box(.07,.024,P-.03,e.titanium,x+.02,te+.006,S,{uv:!1});for(let F=1;F<=f;F++){let G=C+P*F/(f+1);this.box(T,.065,.075,e.graphite,w,te-.058,G,{uv:!1}),this.box(T,.022,.042,e.titanium,w,te-.022,G,{uv:!1})}this.box(T-.04,.012,.016,e.warmDiffuser,w,te-.04,C+.02,{uv:!1}),this.box(T-.04,.012,.016,e.warmDiffuser,w,te-.04,y-.02,{uv:!1});let k=new A.Mesh(new A.PlaneGeometry(T,P),e.floorGlass);k.rotation.x=-Math.PI/2,k.position.set(w,te-.008,S),this.scene.add(k),this.disposables.push(k.geometry)};a(-3.52,-1.94,-5.3,-.7,2),a(1.94,3.52,-5.3,-.7,2),a(-2.34,-1.04,3.65,5.95,1),a(1.04,2.34,3.65,5.95,1),this.box(1.48,.014,8.2,e.graphite,0,te+.007,3.25);for(let g of[-1,1])this.box(.06,.022,8.2,e.titanium,g*.76,te+.011,3.25),this.strip(8,.018,"warm",g*.71,te+.016,3.25,{rx:-Math.PI/2,ry:Math.PI/2});for(let g=-.3;g<=6.9;g+=.9)this.box(1.36,.008,.06,e.wallDark,0,te+.016,g);let o=4.3,s=4.55,n=-3.075;this.box(o+.24,.242,.14,e.graphite,0,Ie+.119,-5.4,{uv:!1}),this.box(o+.24,.242,.14,e.graphite,0,Ie+.119,-.75,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,-2.2,Ie+.119,n,{uv:!1}),this.box(.14,.242,s-.04,e.graphite,2.2,Ie+.119,n,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Ie-.0215,-5.35,{uv:!1}),this.box(o+.12,.047,.06,e.titanium,0,Ie-.0215,-.8,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,-2.15,Ie-.0215,n,{uv:!1}),this.box(.06,.047,s-.06,e.titanium,2.15,Ie-.0215,n,{uv:!1}),this.box(o-.04,.07,.075,e.graphite,0,Ie+.12,n,{uv:!1}),this.box(o-.04,.026,.04,e.titanium,0,Ie+.078,n,{uv:!1}),this.box(.075,.064,s-.04,e.graphite,0,Ie+.12,n,{uv:!1}),this.box(.04,.022,s-.04,e.titanium,0,Ie+.078,n,{uv:!1});let r=new A.Mesh(new A.PlaneGeometry(o,s),e.glass);r.rotation.x=Math.PI/2,r.position.set(0,Ie+.18,n),this.scene.add(r),this.disposables.push(r.geometry);let[l,c,h,u,d,p]=Ln;this.wallSegment(p,l,[{s0:.18,s1:3.52,y0:te+.28,y1:Ie-.16,mull:1}],[]),this.wallSegment(l,c,[{s0:.14,s1:5.06,y0:te+.88,y1:Ie-.14,mull:2}],[]),this.wallSegment(c,h,[{s0:.18,s1:3.52,y0:te+.28,y1:Ie-.16,mull:1}],[]),this.wallSegment(h,u,[{s0:.22,s1:4.65,y0:te+.22,y1:Ie-.28,mull:1},{s0:9,s1:12.85,y0:te+.45,y1:Ie-.28,mull:1}],[.12,4.82,8.85,13.02]),this.wallSegment(u,d,[],[.28,7.32]),this.wallSegment(d,p,[{s0:8.85,s1:13.28,y0:te+.22,y1:Ie-.28,mull:1}],[.48,4.5,8.68,13.38]);for(let g of[-1,1])this.box(.46,.42,13.5,e.wallLight,g*(oa-.14),Ie-.14,1.25,{rz:g*Math.PI*.25}),this.box(.06,.05,13.5,e.titanium,g*(oa-.36),Ie-.03,1.25),this.add(new A.CylinderGeometry(.036,.036,13.4,12),e.titanium,g*(oa-.28),Ie-.28,1.25,{rx:Math.PI/2}),this.box(.18,.18,13.5,e.graphite,g*(oa-.04),te+.04,1.25,{rz:-g*Math.PI*.25});for(let g of[-6.95,-5.52,-.62,.55,3.1,5.95]){let x=g<-5.55?6.1:7.52;if(this.box(x,.2,.3,e.wallDark,0,Ie-.1,g),this.box(x-.2,.04,.14,e.titanium,0,Ie-.21,g),g>=-5.55)for(let C of[-1,1])this.box(.46,.13,.32,e.wallDark,C*(oa-.2),Ie-.2,g,{rz:C*Math.PI*.25}),this.box(.44,.032,.14,e.titanium,C*(oa-.24),Ie-.24,g,{rz:C*Math.PI*.25})}let v=(g,x,C,y)=>{this.box(x+.2,.055,C+.2,e.graphite,0,Ie-.025,g),this.box(x,.018,C,y,0,Ie-.058,g,{uv:!1});let f=Math.max(2,Math.round(C/.42));for(let T=1;T<f;T++){let P=g-C/2+C*T/f;this.box(x+.04,.028,.026,e.titanium,0,Ie-.072,P,{uv:!1})}};v(-6.24,2,.88,e.coolDiffuser),v(1.82,2.6,1.75,e.warmDiffuser),v(4.52,2.6,1.85,e.warmDiffuser),v(6.92,2.2,1.05,e.warmDiffuser),this.add(new A.TorusGeometry(1.86,.035,8,48),e.titanium,va.x,te+.015,va.z,{rx:Math.PI/2});let m=new A.Mesh(new A.TorusGeometry(1.78,.014,6,48),this.flowMat("cyan"));m.rotation.x=Math.PI/2,m.position.set(va.x,te+.018,va.z),m.geometry.attributes.uv.array.forEach((g,x,C)=>{x%2===0&&(C[x]*=10)}),this.scene.add(m),this.disposables.push(m.geometry)}wallSegment(e,t,a,o){let{m:s}=this,n=t[0]-e[0],r=t[1]-e[1],l=Math.hypot(n,r),c=Math.atan2(-r,n),h=[(e[0]+t[0])/2,(e[1]+t[1])/2],u=Math.sign(Math.sin(c)*(0-h[0])+Math.cos(c)*(-.5-h[1]))||1,d=new A.Group;d.position.set(h[0],0,h[1]),d.rotation.y=c,this.scene.add(d);let p=te-.4,v=Ie+.35,m=(y,f,T,P)=>{if(f-y<.01||P-T<.01)return;let w=(S,M,R)=>{if(M-S<.01)return;let k=this.add(new A.BoxGeometry(f-y,M-S,Aa),R,(y+f)/2-l/2,(S+M)/2,-u*Aa*.5,{parent:d,uv:!1});In(k.geometry,(y+f)/2,(S+M)/2,0)};w(T,Math.min(P,js),s.wallDark),w(Math.max(T,js),P,s.wallLight)},g=(y,f)=>{f-y<.05||this.box(f-y,.055,.05,s.titanium,(y+f)/2-l/2,js,u*.02,{parent:d,uv:!1})},x=[...a].sort((y,f)=>y.s0-f.s0),C=0;for(let y of x){m(C,y.s0,p,v),g(C,y.s0),m(y.s0,y.s1,p,y.y0),m(y.s0,y.s1,y.y1,v),C=y.s1;let f=y.s1-y.s0,T=y.y1-y.y0,P=(y.s0+y.s1)/2-l/2,w=(y.y0+y.y1)/2,S=(k,F,G,E,O,z,L)=>this.box(k,F,O,L,G,E,z,{parent:d,uv:!1});S(f+.18,.09,P,y.y0-.03,.14,u*.03,s.titanium),S(f+.18,.09,P,y.y1+.03,.14,u*.03,s.titanium),S(.09,T+.04,P-f/2-.03,w,.14,u*.03,s.titanium),S(.09,T+.04,P+f/2+.03,w,.14,u*.03,s.titanium),S(f+.02,.04,P,y.y0+.015,Aa,-u*Aa*.5,s.graphite),S(f+.02,.04,P,y.y1-.015,Aa,-u*Aa*.5,s.graphite),S(.04,T,P-f/2+.015,w,Aa,-u*Aa*.5,s.graphite),S(.04,T,P+f/2-.015,w,Aa,-u*Aa*.5,s.graphite),y.y0>te+.4&&S(f+.2,.045,P,y.y0-.075,.16,u*.06,s.wallDark);let M=y.mull??Math.max(0,Math.round(f/2.2)-1);for(let k=1;k<=M;k++){let F=P-f/2+f*k/(M+1);S(.085,T,F,w,.2,-u*.06,s.graphite),S(.04,T,F,w,.05,u*.04,s.titanium)}let R=new A.Mesh(new A.PlaneGeometry(f,T),s.glass);R.position.set(P,w,-u*.14),d.add(R),this.disposables.push(R.geometry)}m(C,l,p,v),g(C,l);for(let y of o){let f=y-l/2,T=(Ie+te)/2,P=Ie-te;this.box(.32,P,.16,s.wallDark,f,T,u*.08,{parent:d}),this.box(.1,P-.2,.04,s.titanium,f,T,u*.17,{parent:d,uv:!1}),this.box(.022,.26,.02,s.warmDiffuser,f,Ie-.55,u*.19,{parent:d,uv:!1})}return d}chair(e,t,a=0){let{m:o}=this,s=new A.Group;s.position.set(e,te,t),s.rotation.y=a,this.scene.add(s),this.add(new A.CylinderGeometry(.36,.4,.055,24),o.graphite,0,.028,0,{parent:s}),this.add(new A.CylinderGeometry(.24,.28,.04,20),o.titanium,0,.072,0,{parent:s}),this.add(new A.CylinderGeometry(.068,.082,.36,14),o.titanium,0,.26,0,{parent:s}),this.box(.34,.07,.36,o.graphite,0,.44,.02,{parent:s,uv:!1}),this.add(aa(.56,.52,.11,.1,.035),o.leather,0,.52,-.02,{parent:s,rx:-Math.PI/2,uv:!1});for(let n of[-1,1])this.add(aa(.1,.48,.13,.04,.025),o.leather,n*.29,.56,0,{parent:s,rx:-Math.PI/2,rz:-n*.18,uv:!1});this.add(aa(.58,.88,.08,.12,.03),o.graphite,0,1.02,.31,{parent:s,rx:-.14,uv:!1}),this.box(.11,.78,.055,o.titanium,0,1.01,.355,{parent:s,rx:-.14,uv:!1}),this.box(.32,.14,.025,o.wallDark,0,.82,.345,{parent:s,rx:-.14,uv:!1});for(let n of[-1,1])this.box(.11,.06,.09,o.titanium,n*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.box(.07,.03,.1,o.graphite,n*.14,1.32,.27,{parent:s,rx:-.14,uv:!1}),this.add(aa(.11,.72,.11,.04,.02),o.leather,n*.28,1.02,.22,{parent:s,rx:-.14,ry:-n*.32,uv:!1});this.add(aa(.46,.8,.09,.09,.03),o.leather,0,1.02,.25,{parent:s,rx:-.14,uv:!1});for(let n of[-1,1])this.add(new A.CylinderGeometry(.016,.016,.2,8),o.titanium,n*.09,1.48,.36,{parent:s,rx:-.12});this.add(aa(.34,.22,.08,.06,.025),o.graphite,0,1.6,.38,{parent:s,rx:-.1,uv:!1}),this.add(aa(.3,.19,.07,.05,.022),o.leather,0,1.6,.35,{parent:s,rx:-.1,uv:!1});for(let n of[-1,1])this.box(.065,.26,.06,o.titanium,n*.35,.62,.15,{parent:s,uv:!1}),this.add(aa(.095,.065,.48,.025,.012),o.graphite,n*.36,.74,0,{parent:s,uv:!1}),this.box(.07,.025,.32,o.leather,n*.36,.78,.05,{parent:s,uv:!1}),n>0?this.add(new A.CylinderGeometry(.015,.02,.1,10),o.graphite,n*.36,.82,-.18,{parent:s,rx:.18}):this.box(.075,.032,.04,o.titanium,n*.36,.8,-.17,{parent:s,uv:!1}),this.box(.024,.008,.06,o.cyanGlow,n*.36,.778,-.12,{parent:s,uv:!1});return s}buildBridge(){let{m:e}=this,t=-8.42;this.box(5.04,.52,.72,e.graphite,0,te+.26,t-.1,{uv:!1}),this.add(aa(5.16,.38,.94,.08,.03),e.wallDark,0,te+.68,t,{uv:!1}),this.add(new A.CylinderGeometry(.024,.024,5,12),e.titanium,0,te+.86,t+.48,{rz:Math.PI/2}),this.box(4.85,.04,.74,e.graphite,0,te+.89,t+.02,{uv:!1}),this.strip(4.6,.022,"amber",0,te+.46,t+.468,{ry:0}),this.box(4.96,.048,.42,e.graphite,0,te+1.44,t-.15,{rx:.14,uv:!1}),this.box(4.96,.022,.042,e.titanium,0,te+1.468,t+.05,{uv:!1});for(let s of[-2.42,-.78,.78,2.42])this.box(.06,.56,.26,e.graphite,s,te+1.17,t-.16,{uv:!1}),this.box(.022,.52,.04,e.titanium,s,te+1.17,t-.02,{uv:!1});let a=yo(384,384,wl,xl),o=yo(448,256,Sl,Cl);this.screens.push(a,o);for(let[s,n,r,l]of[[-1.5,a,.64,.56],[1.5,o,1.12,.56]]){let c=new A.Group;c.position.set(s,te+1.15,t-.04),c.rotation.x=-.38,this.scene.add(c),this.add(aa(r+.1,l+.09,.11,.04,.018),e.graphite,0,0,-.04,{parent:c,uv:!1}),this.box(r+.05,.022,.07,e.titanium,0,l/2+.036,.02,{parent:c,uv:!1});let h=new A.Mesh(new A.PlaneGeometry(r,l),n.material);h.position.set(0,0,.025),c.add(h),this.disposables.push(h.geometry)}this.box(1.18,.1,.48,e.wallDark,0,te+.96,t+.06,{rx:.22,uv:!1});for(let s=0;s<6;s++){let n=-.44+s%3*.18,r=t-.04+Math.floor(s/3)*.14;this.box(.09,.022,.06,e.graphite,n,te+1.02,r,{uv:!1}),this.box(.065,.01,.016,s%3===0?e.amberGlow:e.cyanGlow,n,te+1.033,r,{uv:!1})}for(let s of[.22,.36])this.box(.022,.18,.032,e.titanium,s,te+1.09,t+.05,{rx:-.25,uv:!1}),this.add(new A.CylinderGeometry(.02,.02,.08,10),e.graphite,s,te+1.18,t+.02,{rz:Math.PI/2});this.chair(-1.45,-7.25,0),this.chair(1.45,-7.25,0),this.plaque(Ga.bridge,1.04,.19,0,Ie-.075,Za+.04)}buildHoloTable(){let{m:e}=this,t=new A.Group;t.position.set(va.x,te,va.z),this.scene.add(t);let a=[[.001,0],[1.06,0],[1.06,.06],[.74,.12],[.52,.24],[.44,.52],[.58,.74],[1.24,.85],[1.52,.9],[1.56,.945],[1.49,.972],[1.44,.955],[.001,.955]];this.add(new A.LatheGeometry(a.map(([y,f])=>new A.Vector2(y,f)),48),e.wallDark,0,0,0,{parent:t});for(let y=0;y<6;y++){let f=y/6*Math.PI*2,T=new A.Group;T.rotation.y=f,t.add(T),this.box(.08,.62,.24,e.titanium,0,.44,.62,{parent:T,rx:.45,uv:!1}),this.box(.04,.12,.16,e.copper,0,.14,.88,{parent:T,uv:!1})}this.add(new A.TorusGeometry(1.52,.036,10,64),e.titanium,0,.96,0,{parent:t,rx:Math.PI/2});let o=new A.Mesh(new A.TorusGeometry(1.45,.015,6,64),this.flowMat("cyan"));o.rotation.x=Math.PI/2,o.position.y=.976,o.geometry.attributes.uv.array.forEach((y,f,T)=>{f%2===0&&(T[f]*=12)}),t.add(o),this.disposables.push(o.geometry);let s=yo(512,512,fl,vl);this.screens.push(s);let n=new A.Mesh(new A.CircleGeometry(1.42,48),s.material);n.rotation.x=-Math.PI/2,n.position.y=.974,t.add(n),this.disposables.push(n.geometry),this.add(new A.CylinderGeometry(.24,.3,.05,28),e.graphite,0,.995,0,{parent:t}),this.add(new A.CylinderGeometry(.18,.2,.02,24),e.titanium,0,1.022,0,{parent:t}),this.add(new A.TorusGeometry(.2,.01,6,36),e.cyanGlow,0,1.032,0,{parent:t,rx:Math.PI/2});let r=go(4577023,.055);this.staticHoloMats.push(r);let l=new A.Mesh(new A.CylinderGeometry(1.3,.22,.26,40,1,!0),r);l.position.y=1.13,t.add(l),this.disposables.push(l.geometry),this.holo=new A.Group,this.holo.position.set(va.x,An,va.z),this.holo.rotation.x=.26,this.holo.scale.setScalar(1.06),this.scene.add(this.holo),this.holoRings=new A.Group,this.holoBodies=new A.Group,this.holo.add(this.holoRings,this.holoBodies);let c=new A.MeshBasicMaterial({color:new A.Color(2.2,1.65,.72)});this.holoStar=new A.Mesh(new A.SphereGeometry(.068,20,14),c),this.holo.add(this.holoStar),this.disposables.push(this.holoStar.geometry,c);let h=go(16763248,.32),u=new A.Mesh(new A.SphereGeometry(.12,20,14),h);this.staticHoloMats.push(h),this.holo.add(u),this.disposables.push(u.geometry),this.holoShip=new A.Mesh(new A.ConeGeometry(.032,.1,4),new A.MeshBasicMaterial({color:new A.Color(.48,1.85,2.2)})),this.holoShip.rotation.x=Math.PI/2,this.holo.add(this.holoShip),this.disposables.push(this.holoShip.geometry,this.holoShip.material);let d=new A.MeshBasicMaterial({color:new A.Color(.32,1.15,1.45),transparent:!0,opacity:.65,blending:A.AdditiveBlending,depthWrite:!1}),p=new A.Mesh(new A.TorusGeometry(1.28,.005,4,72),d);p.rotation.x=Math.PI/2,this.holo.add(p),this.disposables.push(p.geometry,d);let v=[];for(let y=0;y<36;y++){let f=y/36*Math.PI*2,T=y%3===0?1.16:1.21;v.push(Math.cos(f)*T,0,Math.sin(f)*T,Math.cos(f)*1.27,0,Math.sin(f)*1.27)}let m=new A.BufferGeometry;m.setAttribute("position",new A.Float32BufferAttribute(v,3));let g=new A.LineBasicMaterial({color:new A.Color(.36,1.25,1.55),transparent:!0,opacity:.62,blending:A.AdditiveBlending,depthWrite:!1}),x=new A.LineSegments(m,g);this.holo.add(x),this.spinners.push({obj:x,axis:"y",rate:.18}),this.disposables.push(m,g);let C=new A.MeshBasicMaterial({color:new A.Color(.45,1.55,1.95),transparent:!0,opacity:.45,blending:A.AdditiveBlending,depthWrite:!1});this.holoSweep=new A.Mesh(new A.TorusGeometry(1.08,.007,4,64),C),this.holoSweep.rotation.x=Math.PI/2,this.holo.add(this.holoSweep),this.disposables.push(this.holoSweep.geometry,C),this.chair(0,-.35,0)}rebuildHolo(e){for(let t of[this.holoRings,this.holoBodies])for(let a of[...t.children])t.remove(a),a.traverse(o=>{o.geometry?.dispose?.(),o.material?.dispose?.()});this.dynamicHoloMats.length=0,this.holoDots.clear();for(let t of e.bodies){let a=new A.Color(t.color).multiplyScalar(1.35),o=[];for(let c=0;c<=64;c++)o.push(new A.Vector3(Math.cos(c/64*Math.PI*2),0,Math.sin(c/64*Math.PI*2)));let s=new A.LineLoop(new A.BufferGeometry().setFromPoints(o),new A.LineBasicMaterial({color:new A.Color(.24,.88,1.15),transparent:!0,opacity:.34,blending:A.AdditiveBlending,depthWrite:!1}));s.layers.set(vo),this.holoRings.add(s);let n=t.category==="dwarf_planet"?.022:.03+Math.min(.028,t.radius/6e5),r=go(t.color,.88),l=new A.Mesh(new A.SphereGeometry(n,14,10),r);if(l.layers.set(vo),this.dynamicHoloMats.push(r),this.holoBodies.add(l),t.rings){let c=new A.Mesh(new A.TorusGeometry(n*1.8,.003,4,24),new A.MeshBasicMaterial({color:a,transparent:!0,opacity:.78,blending:A.AdditiveBlending,depthWrite:!1}));c.rotation.x=Math.PI/2+.4,c.layers.set(vo),l.add(c)}this.holoDots.set(t.id,{ring:s,dot:l})}this.holoSystemKey=e.key}updateHolo(e){if(!e)return;e.key!==this.holoSystemKey&&this.rebuildHolo(e);let t=s=>{let n=Math.max(1.01,e.maxDist/e.minDist),r=Math.log(Math.max(s,e.minDist*.3)/e.minDist)/Math.log(n);return A.MathUtils.clamp(.24+1*r,.1,1.28)};for(let s of e.bodies){let n=this.holoDots.get(s.id);if(!n)continue;let r=t(Math.hypot(s.x,s.z)),l=Math.atan2(s.z,s.x);n.dot.position.set(Math.cos(l)*r,0,Math.sin(l)*r),n.ring.scale.set(r,1,r),n.ring.material.opacity=s.id===e.targetId?.9:.28,n.dot.scale.setScalar(s.id===e.targetId?1.42:1)}let a=t(Math.hypot(e.ship.x,e.ship.z)),o=Math.atan2(e.ship.z,e.ship.x);this.holoShip.position.set(Math.cos(o)*a,.03,Math.sin(o)*a),this.holoShip.rotation.z=-o+Math.PI/2}buildReactor(){let{m:e}=this,t=new A.Group;t.position.set(-3.08,te,1),this.scene.add(t);let a=Ie-te;this.add(new A.CylinderGeometry(.76,.84,.36,32),e.wallDark,0,.18,0,{parent:t}),this.add(new A.CylinderGeometry(.62,.76,.12,32),e.titanium,0,.42,0,{parent:t}),this.add(new A.CylinderGeometry(.56,.6,.08,28),e.copper,0,.5,0,{parent:t}),this.add(new A.CylinderGeometry(.82,.76,.34,32),e.wallDark,0,a-.17,0,{parent:t}),this.add(new A.CylinderGeometry(.76,.62,.12,32),e.titanium,0,a-.4,0,{parent:t}),this.add(new A.CylinderGeometry(.6,.56,.08,28),e.copper,0,a-.48,0,{parent:t});for(let p=0;p<4;p++){let v=p/4*Math.PI*2+Math.PI*.25,m=Math.cos(v)*.58,g=Math.sin(v)*.58;this.add(new A.CylinderGeometry(.038,.038,a-.88,10),e.titanium,m,a*.5,g,{parent:t}),this.add(new A.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.34,g,{parent:t}),this.add(new A.CylinderGeometry(.056,.056,.09,10),e.copper,m,a*.66,g,{parent:t})}for(let p of[-.22,.22])this.add(new A.CylinderGeometry(.055,.055,.75,10),e.titanium,-.45,a-.22,p,{parent:t,rz:Math.PI/2}),this.add(new A.CylinderGeometry(.072,.072,.06,10),e.copper,-.52,a-.22,p,{parent:t,rz:Math.PI/2});let o=new A.Mesh(new A.CylinderGeometry(.5,.5,a-.96,32,1,!0),e.tubeGlass);o.position.y=a*.5,t.add(o),this.disposables.push(o.geometry);let s=ml(),n=new A.Mesh(new A.CylinderGeometry(.18,.18,a-1,20,8,!0),s);n.position.y=a*.5,t.add(n),this.staticHoloMats.push(s),this.disposables.push(n.geometry);let r=go(3847896,.05),l=new A.Mesh(new A.CylinderGeometry(.32,.32,a-1,20,1,!0),r);l.position.y=a*.5,t.add(l),this.staticHoloMats.push(r),this.disposables.push(l.geometry);for(let p=0;p<4;p++){let v=new A.Group;v.position.y=.85+p*.48,t.add(v);let m=new A.Mesh(new A.TorusGeometry(.41,.024,8,32),e.graphite);m.rotation.x=Math.PI/2;let g=new A.Mesh(new A.TorusGeometry(.385,.01,6,32),p%2?e.amberGlow:e.cyanGlow);g.rotation.x=Math.PI/2,v.add(m,g),this.spinners.push({obj:v,axis:"bob",rate:.55+p*.2,base:.85+p*.48,phase:p*1.4}),this.disposables.push(m.geometry,g.geometry)}let c=new A.Group;c.position.set(-3.36,te,2.8),this.scene.add(c),this.add(aa(1.4,.88,.7,.08,.03),e.wallDark,0,.44,0,{parent:c,ry:Math.PI/2,uv:!1}),this.box(.74,.05,1.38,e.titanium,.04,.9,0,{parent:c,uv:!1});let h=yo(448,256,bl,Ml);this.screens.push(h);let u=new A.Group;u.position.set(-.1,1.54,0),u.rotation.y=Math.PI/2,c.add(u),this.add(aa(1.56,.92,.12,.05,.02),e.graphite,0,0,-.04,{parent:u,uv:!1}),this.box(1.56,.04,.22,e.wallDark,0,.48,.06,{parent:u,uv:!1});let d=new A.Mesh(new A.PlaneGeometry(1.44,.8),h.material);d.position.z=.025,u.add(d),this.disposables.push(d.geometry);for(let p=0;p<6;p++){let v=-.46+p*.18;this.box(.11,.025,.08,e.graphite,.08,.94,v,{parent:c,uv:!1}),this.box(.03,.012,.05,p%2?e.amberGlow:e.cyanGlow,.09,.956,v,{parent:c,uv:!1})}this.strip(1.18,.024,"amber",.365,.56,0,{parent:c,ry:Math.PI/2}),this.plaque(Ga.engineering,1.24,.28,-oa+.03,Ie-.62,2.8,{ry:Math.PI/2})}buildNavTerminal(){let{m:e}=this,t=new A.Group;t.position.set(3.28,te,.92),this.scene.add(t),this.add(aa(2,.94,.78,.08,.03),e.wallDark,.08,.47,0,{parent:t,ry:-Math.PI/2,uv:!1}),this.box(.84,.05,1.94,e.titanium,.04,.96,0,{parent:t,uv:!1}),this.add(new A.CylinderGeometry(.02,.02,1.88,10),e.titanium,-.39,.96,0,{parent:t,rx:Math.PI/2}),this.strip(1.72,.022,"cyan",-.34,.62,0,{parent:t,ry:-Math.PI/2});let a=yo(448,352,gl,yl);this.screens.push(a);let o=new A.Group;o.position.set(.36,1.86,0),o.rotation.y=-Math.PI/2,t.add(o),this.add(aa(2.16,1.48,.12,.06,.02),e.graphite,0,0,-.04,{parent:o,uv:!1}),this.box(2.18,.05,.24,e.wallDark,0,.76,.08,{parent:o,uv:!1});let s=new A.Mesh(new A.PlaneGeometry(2.02,1.34),a.material);s.position.z=.025,o.add(s),this.disposables.push(s.geometry);for(let l of[-.52,.52])this.box(.06,.42,.06,e.titanium,.36,1.15,l,{parent:t,uv:!1});this.box(.32,.04,.68,e.graphite,-.04,1,-.34,{parent:t,rz:.16,uv:!1}),this.add(new A.CylinderGeometry(.11,.14,.045,20),e.graphite,0,1.01,.48,{parent:t}),this.add(new A.TorusGeometry(.095,.008,6,24),e.cyanGlow,0,1.036,.48,{parent:t,rx:Math.PI/2});let n=go(6211327,.65),r=new A.Mesh(new A.SphereGeometry(.16,18,12),n);r.position.set(0,1.24,.48),t.add(r),this.staticHoloMats.push(n),this.spinners.push({obj:r,axis:"y",rate:.45}),this.disposables.push(r.geometry),this.plaque(Ga.nav,1.18,.25,3.55,te+2.78,.92,{ry:-Math.PI/2})}buildQuarters(){let{m:e}=this;this.box(1.06,2.38,3.04,e.wallDark,-3.26,te+1.19,5.75),this.box(1.1,.12,3.1,e.titanium,-3.25,te+2.42,5.75,{uv:!1}),this.box(1.08,.1,3.08,e.graphite,-3.25,te+.05,5.75,{uv:!1});for(let o=0;o<2;o++)for(let s of[0,1]){let n=5+o*1.5,r=te+.66+s*1.1,l=new A.Group;l.position.set(-2.73,r,n),this.scene.add(l),this.box(.018,.72,1.16,e.berthPad,.012,0,0,{parent:l,uv:!1}),this.box(.024,.028,.88,e.warmDiffuser,.024,.32,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,.4,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,-.4,0,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,-.62,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,.62,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,.4,0,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,-.4,0,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,-.62,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,.62,{parent:l,uv:!1}),this.box(.025,.22,.025,e.titanium,.06,-.04,.44,{parent:l,uv:!1}),this.box(.016,.026,.05,s?e.cyanGlow:e.greenGlow,.06,.32,.52,{parent:l,uv:!1});let c=new A.Mesh(new A.PlaneGeometry(1.16,.72),e.podGlass);c.position.set(.042,0,0),c.rotation.y=Math.PI/2,l.add(c),this.disposables.push(c.geometry)}let t=-2.64,a=5.75;for(let o of[-.14,.14])this.add(new A.CylinderGeometry(.016,.016,2.24,8),e.titanium,t,te+1.18,a+o);for(let o=0;o<6;o++)this.add(new A.CylinderGeometry(.012,.012,.28,8),e.titanium,t,te+.34+o*.34,a,{rx:Math.PI/2});this.plaque(Ga.quarters,1.24,.26,-2.69,te+2.48,5.75,{ry:Math.PI/2})}buildGarden(){let{m:e}=this,t=17,a=()=>(t=t*16807%2147483647)/2147483647,o=ul();this.disposables.push(o);let s=3.24,n=5.75,r=Ie-te-.18;this.box(1.06,.16,2.94,e.wallDark,s,te+.08,n),this.box(1.02,.18,2.94,e.ceramic,s,te+r-.09,n);for(let l of[4.32,5.75,7.18])this.box(.08,r,.08,e.titanium,s-.48,te+r*.5,l,{uv:!1}),this.box(.08,r,.08,e.graphite,s+.46,te+r*.5,l,{uv:!1});this.add(new A.CylinderGeometry(.022,.022,r-.3,8),e.copper,s-.42,te+r*.5,n-.06),this.add(new A.CylinderGeometry(.022,.022,r-.3,8),e.titanium,s-.42,te+r*.5,n+.06);for(let l=0;l<2;l++){let c=5.04+l*1.43,h=new A.Group;h.position.set(s,te,c),this.scene.add(h);for(let d of[.58,1.62]){this.add(aa(1.26,.22,.88,.04,.015),e.ceramic,0,d,0,{parent:h,ry:Math.PI/2,uv:!1}),this.box(.76,.04,1.16,e.soil,0,d+.122,0,{parent:h,uv:!1});let p=d+.88;this.box(.46,.05,1.22,e.graphite,0,p,0,{parent:h,uv:!1}),this.box(.28,.016,1.14,e.growDiffuser,0,p-.028,0,{parent:h,uv:!1});for(let v=0;v<4;v++){let m=new A.Group;m.position.set((a()-.5)*.34,d+.135,-.44+v*.29+(a()-.5)*.05);let g=.88+a()*.52,x=(v+l)%2===0?e.leaf:e.leaf2;for(let C=0;C<8;C++){let y=new A.Mesh(o,x),f=C/8*Math.PI*2+a()*.45;y.rotation.set(.22+a()*.45,f,0,"YXZ"),y.scale.setScalar(g*(.76+a()*.46)),m.add(y)}h.add(m)}}let u=new A.Mesh(new A.PlaneGeometry(1.32,r-.42),e.glass);u.position.set(-.48,r*.5,0),u.rotation.y=-Math.PI/2,h.add(u),this.disposables.push(u.geometry),this.box(.022,.34,.022,e.titanium,-.51,1.32,l===0?.54:-.54,{parent:h,uv:!1})}this.plaque(Ga.hydro,1.2,.27,oa-.03,Ie-.56,3.62,{ry:-Math.PI/2})}buildRear(){let{m:e}=this,t=ha-.06,a=new A.Group;a.position.set(0,te+1.18,t),this.scene.add(a),this.add(new A.CylinderGeometry(1.12,1.16,.24,36),e.wallDark,0,0,-.02,{parent:a,rx:Math.PI/2}),this.add(new A.TorusGeometry(1,.12,12,40),e.titanium,0,0,-.1,{parent:a}),this.add(new A.CylinderGeometry(.92,.92,.14,32),e.graphite,0,0,-.04,{parent:a,rx:Math.PI/2}),this.add(new A.CylinderGeometry(.84,.84,.08,32),e.wallDark,0,0,-.08,{parent:a,rx:Math.PI/2});for(let o=0;o<8;o++){let s=o/8*Math.PI*2,n=new A.Group;n.rotation.z=s,a.add(n),this.box(.11,.24,.1,e.titanium,0,.88,-.12,{parent:n,uv:!1}),this.box(.06,.12,.08,e.copper,0,.72,-.12,{parent:n,uv:!1})}this.add(new A.TorusGeometry(.34,.032,8,28),e.titanium,0,0,-.16,{parent:a});for(let o=0;o<3;o++){let s=this.box(.045,.66,.03,e.titanium,0,0,-.15,{parent:a,uv:!1});s.rotation.z=o*Math.PI/3}this.add(new A.CylinderGeometry(.14,.16,.08,20),e.graphite,0,0,-.15,{parent:a,rx:Math.PI/2}),this.add(new A.CylinderGeometry(.11,.11,.03,18),e.podGlass,0,0,-.185,{parent:a,rx:Math.PI/2}),this.add(new A.TorusGeometry(.84,.012,6,40),e.cyanGlow,0,0,-.11,{parent:a});for(let o of[-1,1]){this.add(new A.CylinderGeometry(.02,.02,.92,10),e.copper,o*1.18,.02,-.18,{parent:a});for(let s of[-.42,.46])this.box(.06,.05,.14,e.graphite,o*1.18,s,-.11,{parent:a,uv:!1})}this.box(.24,.44,.08,e.graphite,1.02,.92,-.06,{parent:a,uv:!1}),this.box(.18,.08,.04,e.titanium,1.02,.78,-.09,{parent:a,uv:!1}),this.airlockLamp=new A.Mesh(new A.BoxGeometry(.14,.09,.035),e.redGlow),this.airlockLamp.position.set(1.02,.98,-.095),a.add(this.airlockLamp),this.disposables.push(this.airlockLamp.geometry),this.plaque(Ga.airlock,1.32,.3,0,Ie-.36,ha-.04,{ry:Math.PI}),this.box(2.1,.028,.42,e.hazardPlate,0,te+.012,6.45,{uv:!1});for(let o of[-1,1]){let s=o*2.26;this.box(2.18,.14,.56,e.graphite,s,te+.07,ha-.3,{uv:!1}),this.box(2.18,.18,.56,e.wallDark,s,te+2.58,ha-.3,{uv:!1});for(let n=0;n<4;n++){let r=o*(1.48+n*.52);this.box(.49,2.34,.52,e.wallDark,r,te+1.31,ha-.3),this.box(.44,2.22,.03,e.wallLight,r,te+1.31,ha-.565,{uv:!1});for(let l of[te+2.24,te+2.18,te+.42,te+.36])this.box(.32,.022,.02,e.graphite,r,l,ha-.582,{uv:!1});this.box(.024,.28,.04,e.titanium,r+o*.14,te+1.32,ha-.59,{uv:!1}),this.box(.08,.032,.015,e.copper,r-o*.08,te+1.98,ha-.584,{uv:!1}),this.box(.028,.014,.015,n===0?e.amberGlow:e.cyanGlow,r+o*.14,te+1.54,ha-.584,{uv:!1})}}}buildDecor(){let{m:e}=this;this.plaque(Ga.vessel,1.12,.26,-oa+.03,Ie-.62,-.05,{ry:Math.PI/2});for(let t of[-1,1])this.box(.14,.1,13.4,e.graphite,t*3.22,Ie-.05,1.25,{uv:!1}),this.strip(13,.02,"warm",t*3.14,Ie-.105,1.25,{rx:Math.PI/2,ry:Math.PI/2})}setStatus(e){Object.assign(this.status,e)}look(e,t){this.helm||this.helmT>.001||(this.yaw-=e,this.pitch=A.MathUtils.clamp(this.pitch-t,-1.35,1.35))}placeAtStart(){this.pos.set(0,3.2),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}placeAtAirlock(){this.pos.set(0,5.6),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}enterHelm(){this.helm||(this.helm=!0,this.yaw=A.MathUtils.euclideanModulo(this.yaw+Math.PI,Math.PI*2)-Math.PI,this.vel.set(0,0))}leaveHelm(){this.helm&&(this.helm=!1,this.pos.set(0,.55),this.yaw=0,this.pitch=Rn)}resolveCollisions(){let e=nl,{x:t,y:a}=this.pos;a=Math.max(Za+e,Math.min(ha-e,a));let o=a>jo?oa:Yo+(oa-Yo)*((a-Za)/(jo-Za));t=Math.max(-o+e,Math.min(o-e,t));for(let s of ll)if(s.type==="circle"){let n=t-s.x,r=a-s.z,l=Math.hypot(n,r),c=s.r+e;if(l<c){let h=l>1e-5?c/l:1;t=l>1e-5?s.x+n*h:s.x+c,a=l>1e-5?s.z+r*h:s.z}}else{let n=Math.max(s.x0,Math.min(s.x1,t)),r=Math.max(s.z0,Math.min(s.z1,a)),l=t-n,c=a-r,h=Math.hypot(l,c);if(h<e)if(h>1e-5)t=n+l/h*e,a=r+c/h*e;else{let u=[t-s.x0,s.x1-t,a-s.z0,s.z1-a],d=u.indexOf(Math.min(...u));d===0?t=s.x0-e:d===1?t=s.x1+e:d===2?a=s.z0-e:a=s.z1+e}}this.pos.set(t,a)}getInteraction(e={}){if(this.helmT>.001&&this.helm)return{id:"stand",label:"Leave the helm",key:"F"};if(this.helmT>.001)return null;let t=-Math.sin(this.yaw),a=-Math.cos(this.yaw),o=null,s=1/0;for(let r of cl){let l=r.x-this.pos.x,c=r.z-this.pos.y,h=Math.hypot(l,c);if(h>r.range)continue;let u=h<.9?1:(l*t+c*a)/h;if(u<.25)continue;let d=h-u*.8;d<s&&(s=d,o=r)}if(!o)return null;let n=o.label;return o.id==="airlock"&&(n=e.landed?"Exit ship (EVA)":"Airlock sealed \u2014 land on a world to go outside"),{id:o.id,label:n,key:o.id==="airlock"&&!e.landed?"":"F"}}update(e,t,a,o={}){if(!o.active)return;this.time+=e;let s=this.helm?1:0;if(this.helmT=A.MathUtils.clamp(this.helmT+(s?1:-1)*e*1.25,0,1),this.helm||this.helmT>0)this.speed=0;else{let l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=l*t+h*a,p=c*t+u*a,v=Math.hypot(d,p);v>1&&(d/=v,p/=v);let m=1-Math.exp(-11*e);this.vel.x+=(d*Ks-this.vel.x)*m,this.vel.y+=(p*Ks-this.vel.y)*m,this.pos.x+=this.vel.x*e,this.pos.y+=this.vel.y*e,this.resolveCollisions(),this.speed=this.vel.length(),this.bobPhase+=this.speed*e*2.3}let r=this.time;this.flow.offset.x=-r*.24;for(let l of this.staticHoloMats)l.uniforms.uTime.value=r;for(let l of this.dynamicHoloMats)l.uniforms.uTime.value=r;for(let l of this.spinners)l.axis==="y"?l.obj.rotation.y=r*l.rate:l.axis==="z"?l.obj.rotation.z=r*l.rate:l.axis==="bob"&&(l.obj.position.y=l.base+Math.sin(r*l.rate+l.phase)*.14);if(this.holoSweep){let l=r*.2%1;this.holoSweep.position.y=Math.sin(l*Math.PI)*.28-.02,this.holoSweep.scale.setScalar(.42+Math.sin(l*Math.PI)*.58)}this.holoStar&&this.holoStar.scale.setScalar(1+Math.sin(r*2.2)*.05),this.airlockLamp&&(this.airlockLamp.material=o.landed?this.m.greenGlow:this.m.redGlow),this.screenClock+=e,this.screenClock>.14&&this.screens.length&&(this.screenClock=0,this.screens[this.screenCursor].redraw(this.status,r),this.screenCursor=(this.screenCursor+1)%this.screens.length)}setSun(e,t,a=1){if(!e||!this.sunLight)return;this.sunLight.position.copy(e).multiplyScalar(12),t&&this.sunLight.color.copy(t);let o=Math.max(0,-e.z),s=Math.abs(e.x),n=Math.max(0,e.y),r=Math.max(0,-e.y),l=A.MathUtils.clamp(o*.98+s*.72+n*.85+r*.45,.08,1);this.sunLight.intensity=A.MathUtils.clamp(a*.52,0,1.85)*l}getEye(e){let t=Math.sin(this.bobPhase)*.028*Math.min(1,this.speed/Ks);e.set(this.pos.x,te+il+t,this.pos.y);let a=A.MathUtils.smootherstep(this.helmT,0,1);return a>0&&e.lerp(rl,a),e}getQuat(e){let t=A.MathUtils.smootherstep(this.helmT,0,1),a=this.yaw*(1-t),o=A.MathUtils.lerp(this.pitch,Rn,t);return e.setFromEuler(Tl.set(o,a,0,"YXZ"))}get seated(){return this.helm&&this.helmT>.98}syncCamera(e,t,a,o){let s=this.camera;(Math.abs(this._camFov-e)>1e-4||Math.abs(this._camAspect-t)>1e-4)&&(this._camFov=e,this._camAspect=t,s.fov=e,s.aspect=t,s.updateProjectionMatrix()),s.position.copy(a),s.quaternion.copy(o)}renderOpaque(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,n=s.getContext(),r=s.state.buffers.stencil,l=s.autoClear;s.autoClear=!1,r.setLocked(!1),r.setMask(255),s.clear(!0,!0,!0),r.setTest(!0),r.setFunc(n.ALWAYS,1,255),r.setOp(n.KEEP,n.KEEP,n.REPLACE),r.setMask(255),r.setLocked(!0),this.camera.layers.set(kn),s.render(this.scene,this.camera),r.setLocked(!1),s.autoClear=l}renderTransparent(){let e=this.renderer,t=e.getContext(),a=e.state.buffers.stencil,o=e.autoClear;e.autoClear=!1,a.setLocked(!1),a.setTest(!0),a.setFunc(t.EQUAL,0,255),a.setOp(t.KEEP,t.KEEP,t.KEEP),a.setMask(0),a.setLocked(!0),e.render(this._depthResetScene,this._depthResetCam),a.setLocked(!1),a.setTest(!1),this.camera.layers.set(vo),e.render(this.scene,this.camera),e.autoClear=o}render(e,t,a,o){this.syncCamera(e,t,a,o);let s=this.renderer,n=s.autoClear;s.autoClear=!1,s.clearDepth(),this.camera.layers.enableAll(),s.render(this.scene,this.camera),s.autoClear=n}dispose(){this.tex.dispose();for(let t of this.screens)t.texture.dispose(),t.material.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());let a=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let o of a)o.map&&o.map.isCanvasTexture&&o.map.dispose(),o.dispose()});for(let t of this.disposables)t.dispose?.()}},Tl=new A.Euler;var b=globalThis.THREE;function Ra(i){let e=i.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}var Qs=null;function Pl(){if(Qs)return Qs;let i=document.createElement("canvas");i.width=256,i.height=128;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#344a5e"),t.addColorStop(.28,"#7ab8d8"),t.addColorStop(.55,"#1f3446"),t.addColorStop(.82,"#4689a8"),t.addColorStop(1,"#16222d"),e.fillStyle=t,e.fillRect(0,0,256,128);let a=e.createRadialGradient(128,22,6,128,22,118);a.addColorStop(0,"rgba(255,232,196,0.75)"),a.addColorStop(.5,"rgba(210,224,240,0.22)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,80);let o=e.createRadialGradient(128,96,4,128,96,86);o.addColorStop(0,"rgba(92,226,255,0.68)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,48,256,80),e.fillStyle="rgba(8,14,22,0.34)";for(let n=32;n<256;n+=64)e.fillRect(n-3,0,6,128);let s=new b.CanvasTexture(i);return s.colorSpace=b.SRGBColorSpace,s.wrapS=s.wrapT=b.ClampToEdgeWrapping,s.needsUpdate=!0,Qs=s,s}function Al(){let i=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new b.LatheGeometry(i.map(([o,s])=>new b.Vector2(o,s)),32),t=new b.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=i.map(([,,o])=>new b.Color(o));for(let o=0;o<t.count;o++){let s=a[o%i.length];t.setXYZ(o,s.r,s.g,s.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function Rl({width:i,height:e,depth:t=.14,frameW:a=.12,mullionsX:o=0,mullionsY:s=0,frameMat:n,trimMat:r,glassMat:l}){let c=new b.Group,h=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),n);h.position.set(0,e*.5+a*.5,0);let u=new b.Mesh(new b.BoxGeometry(i+a*2,a,t),n);u.position.set(0,-e*.5-a*.5,0);let d=new b.Mesh(new b.BoxGeometry(a,e,t),n);d.position.set(-i*.5-a*.5,0,0);let p=new b.Mesh(new b.BoxGeometry(a,e,t),n);p.position.set(i*.5+a*.5,0,0),c.add(h,u,d,p);let v=t*.4,m=t*.34,g=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,v),r);g.position.set(0,e*.5+a*.28,m);let x=new b.Mesh(new b.BoxGeometry(i+a*1.4,a*.42,v),r);x.position.set(0,-e*.5-a*.28,m);let C=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,v),r);C.position.set(-i*.5-a*.28,0,m);let y=new b.Mesh(new b.BoxGeometry(a*.42,e+a*.4,v),r);y.position.set(i*.5+a*.28,0,m),c.add(g,x,C,y);let f=new b.Mesh(new b.BoxGeometry(i,e,t*.42),l);f.position.z=-t*.08,c.add(f);let T=Math.max(.055,a*.62);for(let P=1;P<=o;P++){let w=-i*.5+i*P/(o+1),S=new b.Mesh(new b.BoxGeometry(T,e+a*.3,t*.92),n);S.position.set(w,0,t*.08);let M=new b.Mesh(new b.BoxGeometry(T*.48,e,v*.9),r);M.position.set(w,0,m),c.add(S,M)}for(let P=1;P<=s;P++){let w=-e*.5+e*P/(s+1),S=new b.Mesh(new b.BoxGeometry(i+a*.3,T,t*.92),n);S.position.set(0,w,t*.08);let M=new b.Mesh(new b.BoxGeometry(i,T*.48,v*.9),r);M.position.set(0,w,m),c.add(S,M)}return c}function Fn(i,e){let t=new b.Group,a={interceptor:2.45,vanguard:2.45,meridian:2.25,atlas:2.05}[i.hull]??2.4,o=.001*a;t.scale.setScalar(o);let s=lo[i.finish]??lo.gunmetal_interceptor,n=Na(i),r=i.hull==="interceptor",l=i.utility==="solar_wings",c=i.wings==="swept"?1.18:.28,h=[],u=[],d=[],p=[],v=[],m=9607065,g=2698805,x=13289147;function C(_,D,Y,N,X,W,Q,pe=0){let ce=new b.Matrix4().makeRotationZ(pe);ce.scale(new b.Vector3(X,W,Q)).setPosition(D,Y,N),h.push({matrix:ce,color:_})}let y=new b.Color(s.primaryHex);y.r>.75&&y.g>.75&&y.b>.75&&y.multiplyScalar(.84);let f=new b.MeshPhysicalMaterial({color:y,map:i.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:i.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new b.Vector2(.92,.92),bumpMap:i.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:i.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:r?1.48:.65}),T=new b.MeshStandardMaterial({color:new b.Color(s.secondaryHex).multiplyScalar(.96),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.7,.7),roughnessMap:e.hullPanelRoughness,metalness:.66,roughness:.42,envMapIntensity:r?1.25:.75}),P=new b.MeshStandardMaterial({color:2501686,map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new b.Vector2(.55,.55),metalness:.68,roughness:.38,envMapIntensity:1.15}),w=new b.MeshStandardMaterial({color:10924222,metalness:.82,roughness:.25,envMapIntensity:1.75}),S=new b.MeshPhysicalMaterial({color:16777215,map:e.fighterSolarMap??e.solarCellMap,normalMap:e.fighterSolarNormal??null,normalScale:new b.Vector2(1.55,1.55),metalness:.44,roughness:.3,clearcoat:.42,clearcoatRoughness:.24,emissive:new b.Color(1054498),emissiveMap:e.fighterSolarMap??e.solarCellMap,emissiveIntensity:.65,envMapIntensity:1.4}),M=new b.MeshPhysicalMaterial({color:594718,metalness:.32,roughness:.04,clearcoat:1,clearcoatRoughness:.03,reflectivity:1,emissive:new b.Color(1989762),emissiveIntensity:.28,envMapIntensity:2}),R=new b.MeshStandardMaterial({color:16745006,emissive:new b.Color(16734738),emissiveIntensity:2.6,roughness:.25,metalness:.1,toneMapped:!1}),k=new b.MeshStandardMaterial({color:9237759,emissive:new b.Color(2675455),emissiveIntensity:2.8,roughness:.2,metalness:.1,toneMapped:!1}),F=new b.MeshStandardMaterial({color:16734789,emissive:new b.Color(16720408),emissiveIntensity:1.9,roughness:.25,metalness:.2,toneMapped:!1}),G=new b.MeshStandardMaterial({color:7400703,emissive:new b.Color(1886463),emissiveIntensity:2.1,roughness:.2,metalness:.2,toneMapped:!1}),E=new b.MeshStandardMaterial({color:new b.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),O=new b.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),z=new b.MeshStandardMaterial({color:m,metalness:.72,roughness:.31,envMapIntensity:1.3}),L=z.clone();L.color.setHex(16777215),L.vertexColors=!0,L.metalness=.58,L.envMapIntensity=1.85;let H=new b.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),j=Pl(),ae=new b.MeshPhysicalMaterial({color:792870,metalness:.25,roughness:.04,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new b.Color(5948652),emissiveMap:j,emissiveIntensity:.48,envMapIntensity:1.75}),oe=new b.MeshStandardMaterial({color:2107184,metalness:.62,roughness:.42,envMapIntensity:.9}),q=new b.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),ve=new b.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new b.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65}),I=(_,D,Y,N,X=0,W=0,Q=0)=>{let pe=Rl({frameMat:oe,trimMat:z,glassMat:ae,..._});return pe.position.set(D,Y,N),pe.rotation.set(X,W,Q,"YXZ"),t.add(pe),pe},J=(_,D,Y,N,X=2.6,W=.14)=>{let Q=new b.Group;Q.position.set(D,Y,N);let pe=new b.Mesh(new b.BoxGeometry(W*3.1,W*2.5,X*.44),P);pe.position.z=-X*.12,Q.add(pe);let ce=new b.Mesh(new b.BoxGeometry(W*2.2,W*.6,X*.48),w);ce.position.set(0,W*1.15,-X*.14),Q.add(ce);let Me=new b.Group,we=new b.Mesh(new b.CylinderGeometry(W*.64,W*.86,X,10).rotateX(Math.PI/2),w);we.position.z=-X*.5,Me.add(we);for(let at of[.38,.62,.84]){let $e=new b.Mesh(new b.CylinderGeometry(W*.96,W*.96,X*.08,10).rotateX(Math.PI/2),P);$e.position.z=-X*at,Me.add($e)}let Ae=new b.Mesh(new b.TorusGeometry(W*.62,W*.18,6,12),F);Ae.position.z=-X,Me.add(Ae),Q.add(Me),_.add(Q),_.updateMatrixWorld(!0);let Oe=new b.Vector3(D,Y,N-X-.15);if(_!==t){t.updateMatrixWorld(!0),Oe.applyMatrix4(_.matrixWorld);let at=new b.Matrix4().copy(t.matrixWorld).invert();Oe.applyMatrix4(at)}return u.push(Oe),p.push({mesh:Me,restZ:0}),Q},se=(_,D,Y,N,X=3.2,W=.2)=>{let Q=new b.Group;Q.position.set(D,Y,N);let pe=new b.Mesh(new b.BoxGeometry(W*3.4,W*2.9,X*.48),f);pe.position.z=-X*.1,Q.add(pe);let ce=new b.Mesh(new b.BoxGeometry(W*3.8,W*2,X*.18),P);ce.position.z=-X*.35,Q.add(ce);let Me=new b.Group;for(let at of[-1,1]){let $e=new b.Mesh(new b.BoxGeometry(W*1.1,W*.58,X*.92),w);$e.position.set(0,at*W*.72,-X*.54),Me.add($e)}let we=new b.Mesh(new b.CylinderGeometry(W*.42,W*.48,X*.86,10).rotateX(Math.PI/2),G);we.position.z=-X*.52,Me.add(we);let Ae=new b.Mesh(new b.TorusGeometry(W*.92,W*.2,8,16),P);Ae.position.z=-X*.96,Me.add(Ae),Q.add(Me),_.add(Q),_.updateMatrixWorld(!0);let Oe=new b.Vector3(D,Y,N-X-.18);if(_!==t){t.updateMatrixWorld(!0),Oe.applyMatrix4(_.matrixWorld);let at=new b.Matrix4().copy(t.matrixWorld).invert();Oe.applyMatrix4(at)}return d.push(Oe),v.push({mesh:Me,restZ:0}),Q};if(i.hull==="interceptor"){let _=new b.Shape;_.moveTo(-2.05,-.82),_.lineTo(2.05,-.82),_.lineTo(2.45,-.18),_.lineTo(1.75,.78),_.lineTo(1.05,1.05),_.lineTo(-1.05,1.05),_.lineTo(-1.75,.78),_.lineTo(-2.45,-.18),_.closePath();let D=new b.ExtrudeGeometry(_,{depth:7.4,bevelEnabled:!0,bevelThickness:.42,bevelSize:.22,bevelSegments:2});D.translate(0,0,-3.1),Ra(D);let Y=new b.Mesh(D,f);Y.castShadow=!0,Y.receiveShadow=!0,t.add(Y);let N=new b.Shape;N.moveTo(-1.82,0),N.lineTo(1.82,0),N.lineTo(1.12,2.35),N.lineTo(.52,4.45),N.lineTo(-.52,4.45),N.lineTo(-1.12,2.35),N.closePath();let X=new b.ExtrudeGeometry(N,{depth:.92,bevelEnabled:!0,bevelThickness:.24,bevelSize:.2,bevelSegments:2});X.rotateX(-Math.PI/2),Ra(X);let W=new b.Mesh(X,f);W.position.set(0,-.64,-3),t.add(W);let Q=new b.Shape;Q.moveTo(-1.18,0),Q.lineTo(1.18,0),Q.lineTo(.62,3.65),Q.lineTo(-.62,3.65),Q.closePath();let pe=new b.ExtrudeGeometry(Q,{depth:.34,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});pe.rotateX(-Math.PI/2),Ra(pe);let ce=new b.Mesh(pe,f);ce.position.set(0,.56,-3.55),ce.rotation.x=.17,t.add(ce);let Me=new b.Mesh(new b.BoxGeometry(.95,.28,.45),P);Me.position.set(0,-.08,-7.45),t.add(Me);let we=new b.Mesh(new b.BoxGeometry(1.42,.24,4.2),O);we.position.set(0,-.82,-5.1),we.rotation.x=-.06,t.add(we);let Ae=new b.Shape;Ae.moveTo(-1.02,0),Ae.lineTo(1.02,0),Ae.lineTo(.74,3.85),Ae.lineTo(-.74,3.85),Ae.closePath();let Oe=new b.ExtrudeGeometry(Ae,{depth:.56,bevelEnabled:!0,bevelThickness:.16,bevelSize:.16,bevelSegments:2});Oe.rotateX(-Math.PI/2),Ra(Oe);let at=new b.Mesh(Oe,f);at.position.set(0,.92,-.75),t.add(at);let $e=new b.Group;$e.position.set(0,1.48,-3.35);let Lt=new b.Mesh(new b.BoxGeometry(1.22,.62,2.38),M);Lt.position.set(0,.14,0),Lt.rotation.x=.16,$e.add(Lt);let Be=new b.Mesh(new b.BoxGeometry(1.08,.14,1.38),M);Be.position.set(0,.14,-1.52),Be.rotation.x=.48,$e.add(Be);let ue=[-1.05,-.22,.62,1.18];for(let ze of ue){let yt=ze<-.5?1.16:1.34,bt=new b.Mesh(new b.BoxGeometry(yt,.09,.12),P);bt.position.set(0,.44-Math.max(0,-ze)*.12,ze),$e.add(bt);let Jt=new b.Mesh(new b.BoxGeometry(yt*.94,.04,.05),w);Jt.position.set(0,.48-Math.max(0,-ze)*.12,ze),$e.add(Jt)}for(let ze of[-1,1]){let yt=new b.Mesh(new b.BoxGeometry(.11,.14,2.95),P);yt.position.set(ze*.64,.34,-.35),yt.rotation.x=.14,$e.add(yt);let bt=new b.Mesh(new b.BoxGeometry(.08,.44,2.15),M);bt.position.set(ze*.66,.1,-.15),bt.rotation.z=ze*-.28,$e.add(bt)}let Ne=new b.Mesh(new b.BoxGeometry(.08,.12,1.45),P);Ne.position.set(0,.2,-1.52),Ne.rotation.x=.48,$e.add(Ne),t.add($e);let rt=new b.Mesh(new b.BoxGeometry(1.52,.68,2.25),f);rt.position.set(0,1.38,-.65),rt.rotation.x=-.18,t.add(rt);for(let ze of[-1,1]){let yt=new b.Mesh(new b.BoxGeometry(.1,.05,.62),E);yt.position.set(ze*.42,1.66,-.62),yt.rotation.x=-.18,t.add(yt);let bt=new b.Mesh(new b.BoxGeometry(.14,.06,.45),E);bt.position.set(ze*1.32,1.06,-1.85),t.add(bt)}let ba=new b.Mesh(new b.BoxGeometry(.76,.34,4.6),P);ba.position.set(0,1.06,2.25),t.add(ba);for(let ze=0;ze<7;ze++){let yt=.45+ze*.64,bt=new b.Mesh(new b.BoxGeometry(.68,.14,.32),f);bt.position.set(0,1.24-ze*.02,yt),t.add(bt);let Jt=new b.Mesh(new b.BoxGeometry(.72,.045,.09),w);Jt.position.set(0,1.31-ze*.02,yt+.12),t.add(Jt)}for(let ze of[-1,1]){let yt=new b.Mesh(new b.BoxGeometry(1.38,1.18,4.15),f);yt.position.set(ze*1.16,.56,2.15),yt.rotation.z=ze*-.14,t.add(yt);let bt=new b.Mesh(new b.BoxGeometry(1.06,.24,3.65),T);bt.position.set(ze*1.18,1.2,2.05),bt.rotation.z=ze*-.14,t.add(bt);let Jt=new b.Mesh(new b.CylinderGeometry(.98,1.14,1.1,16,1,!1).rotateX(Math.PI/2),P);Jt.position.set(ze*1.12,-.05,4.32),t.add(Jt);let Ia=new b.Mesh(new b.TorusGeometry(1.02,.075,8,24),w);Ia.position.set(ze*1.12,-.05,4.78),t.add(Ia);let eo=new b.Mesh(new b.CylinderGeometry(.54,.64,2.75,12).rotateX(Math.PI/2),P);eo.position.set(ze*2.42,-.34,3.65),t.add(eo);let to=new b.Mesh(new b.TorusGeometry(.56,.06,6,18),w);to.position.set(ze*2.42,-.34,5),t.add(to);let Wa=new b.Mesh(new b.BoxGeometry(1.25,.58,5.2),f);Wa.position.set(ze*1.92,.14,-.35),Wa.rotation.z=ze*-.34,t.add(Wa);for(let Ka=0;Ka<4;Ka++)C(g,ze*1.92,.72,-1.6+Ka*1.1,.42,.08,.62,ze*-.34);let ao=new b.Mesh(new b.BoxGeometry(.36,.44,.85),P);ao.position.set(ze*.24,-.58,4.95),t.add(ao);let oo=new b.Mesh(new b.BoxGeometry(.24,.3,.1),k);oo.position.set(ze*.24,-.58,5.4),t.add(oo)}let da=new b.Mesh(new b.BoxGeometry(3.2,.24,7.2),O);da.position.set(0,-.96,.6),t.add(da);for(let ze of[-1,1])J(t,ze*1.78,.22,-3.25,2.85,.15)}else if(i.hull==="vanguard"){let _=new b.Shape;_.moveTo(-2.1,-1),_.lineTo(2.1,-1),_.lineTo(1.5,1.05),_.lineTo(-1.5,1.05),_.closePath();let D=new b.ExtrudeGeometry(_,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});D.translate(0,0,-5.25),Ra(D);let Y=new b.Mesh(D,f);Y.castShadow=!0,Y.receiveShadow=!0,t.add(Y);let N=[new b.Vector2(.01,5.2),new b.Vector2(.45,4.55),new b.Vector2(1.12,2.95),new b.Vector2(1.62,1.15),new b.Vector2(1.88,0)],X=new b.LatheGeometry(N.reverse(),24);X.rotateX(-Math.PI/2),X.scale(1.12,.72,1);let W=new b.Mesh(X,f);W.position.set(0,.02,-5.65),W.castShadow=!0,t.add(W);let Q=new b.Shape;Q.moveTo(-1.52,0),Q.lineTo(1.52,0),Q.lineTo(1.18,1.45),Q.lineTo(-1.18,1.45),Q.closePath();let pe=new b.ExtrudeGeometry(Q,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});pe.rotateX(-Math.PI/2),Ra(pe);let ce=new b.Mesh(pe,f);ce.position.set(0,1.3,-4.6),ce.rotation.x=.12,t.add(ce),I({width:2.34,height:.96,depth:.16,frameW:.1,mullionsX:2},0,1.04,-6.42,-.54,Math.PI,0);for(let ue of[-1,1])I({width:1.86,height:.92,depth:.14,frameW:.1,mullionsX:1},ue*1.76,.88,-5.52,-.36,ue*(Math.PI*.5+.36),0);let Me=new b.Mesh(new b.BoxGeometry(.42,.07,2.3),E);Me.position.set(0,.52,-7.85),Me.rotation.x=.26,t.add(Me),I({width:2.36,height:2.86,depth:.14,frameW:.13,mullionsX:1,mullionsY:1},0,1.44,-2.2,-Math.PI/2,0,0);let we=.285;for(let ue of[-1,1])I({width:3.16,height:1.06,depth:.14,frameW:.11,mullionsX:1},ue*2.02,.54,-2.05,-we,ue*Math.PI*.5,0),I({width:1.78,height:.94,depth:.14,frameW:.1,mullionsX:1},ue*2.02,.58,2.35,-we,ue*Math.PI*.5,0);let Ae=-1.34,Oe=(ue,Ne,rt,ba)=>{let da=new b.Mesh(new b.BoxGeometry(ue,.24,Ne),O);da.position.set(rt,Ae,ba),t.add(da)};Oe(1.16,12.1,0,-.35),Oe(4.1,2.75,0,-5.08),Oe(4.1,1.85,0,.52),Oe(4.1,2.25,0,4.48);for(let ue of[-1,1])Oe(.32,8.6,ue*1.98,.15),I({width:1.12,height:3.12,depth:.16,frameW:.1,mullionsY:2},ue*1.22,Ae-.04,-2.06,Math.PI/2,0,0),I({width:1.02,height:1.78,depth:.16,frameW:.09,mullionsY:1},ue*1.18,Ae-.04,2.38,Math.PI/2,0,0);let at=new b.Mesh(new b.BoxGeometry(1.15,.44,4.8),T);at.position.set(0,1.54,2.65),t.add(at);let $e=new b.Mesh(new b.TorusGeometry(.66,.09,8,32),z);$e.rotation.x=Math.PI/2,$e.position.set(0,1.82,1.85),t.add($e);let Lt=new b.Mesh(new b.CylinderGeometry(.57,.76,.3,24),T);Lt.position.set(0,1.68,1.85),t.add(Lt),C(g,0,0,5.81,3.32,2.14,.12),C(m,0,1.79,4.05,1.08,.095,1.75);let Be=new b.TorusGeometry(.23,.052,6,16);for(let ue of[-1,1]){C(m,ue*1.81,0,5.86,.14,2.68,.16,ue*.29),C(x,ue*1.52,1.15,5.86,.38,.12,.18),C(g,ue*1.05,1.47,2.55,.76,.12,4.6),C(m,ue*1.47,1.52,.65,.08,.15,8.25);for(let rt=0;rt<3;rt++)C(rt===1?g:m,ue*1.03,1.55,rt*1.62+.85,.72,.08,1.48),C(x,ue*.64,1.64,rt*1.62+.85,.07,.11,1.44);for(let rt of[3.2,4.65])C(g,ue*.45,1.85,rt,.1,.06,.15),C(x,ue*.45,1.89,rt,.055,.035,.065);C(m,ue*.85,1.07,5.93,1.54,.065,.18),C(10318664,ue*1.54,.33,5.92,.045,1.28,.09),C(m,ue*1.46,.33,5.92,.045,1.28,.09);let Ne=new b.Mesh(Be,z);Ne.position.set(ue*1.06,.64,5.99),t.add(Ne),C(1053207,ue*1.06,.64,5.93,.42,.42,.105),C(x,ue*.36,1.88,1.85,.065,.085,.74),C(m,0,1.88,1.85+ue*.34,.7,.085,.07)}}else if(i.hull==="meridian"){let _=new b.CylinderGeometry(1.85,2.05,8.8,24);_.rotateX(Math.PI/2);let D=new b.Mesh(_,f);D.position.set(0,0,-1.6),D.castShadow=!0,t.add(D);let Y=new b.CylinderGeometry(.65,1.85,3.6,24);Y.rotateX(-Math.PI/2);let N=new b.Mesh(Y,f);N.position.set(0,0,-7.8),t.add(N);let X=new b.Mesh(new b.CylinderGeometry(1.65,1.65,4,16),H);X.rotation.x=Math.PI/2,X.position.set(0,0,4.6),t.add(X);for(let Q of[-1,1]){let pe=new b.Mesh(new b.CapsuleGeometry(.78,5.2,8,16),T);pe.rotation.x=Math.PI/2,pe.position.set(Q*2.55,-.2,1.2),t.add(pe)}I({width:2.15,height:.92,depth:.16,frameW:.1,mullionsX:2},0,1.15,-6.78,-.42,Math.PI,0);for(let Q of[-1,1])I({width:1.72,height:.88,depth:.14,frameW:.09,mullionsX:1},Q*1.38,1,-5.82,-.24,Q*(Math.PI*.5+.4),0),I({width:3.1,height:1,depth:.14,frameW:.1,mullionsX:1},Q*1.72,.82,-2.9,-.42,Q*Math.PI*.5,0),I({width:1.65,height:.88,depth:.14,frameW:.09,mullionsX:1},Q*1.78,.82,.85,-.42,Q*Math.PI*.5,0);I({width:2.15,height:2.95,depth:.14,frameW:.12,mullionsX:1,mullionsY:1},0,1.94,-2.95,-Math.PI/2,0,0);let W=(Q,pe,ce,Me)=>{let we=new b.Mesh(new b.BoxGeometry(Q,.24,pe),O);we.position.set(ce,-1.94,Me),t.add(we)};W(.92,10.6,0,-1),W(3.4,2,0,-5.3),W(3.4,1.4,0,-.5),W(3.4,2.1,0,3.25);for(let Q of[-1,1])I({width:.98,height:2.85,depth:.16,frameW:.09,mullionsY:2},Q*1.02,-1.98,-2.85,Math.PI/2,0,0),I({width:.88,height:1.65,depth:.16,frameW:.08,mullionsY:1},Q*.98,-1.98,1.15,Math.PI/2,0,0)}else{let _=new b.CylinderGeometry(2.8,3.25,9.6,8);_.rotateX(Math.PI/2);let D=new b.Mesh(_,f);D.castShadow=!0,t.add(D);let Y=new b.Mesh(new b.CylinderGeometry(1.65,2.8,3.2,8),T);Y.rotation.x=-Math.PI/2,Y.position.set(0,.1,-6.3),t.add(Y);for(let W of[-1,1]){let Q=new b.Mesh(new b.BoxGeometry(1.5,2.2,7.6),f);Q.position.set(W*3.35,-.35,.6),t.add(Q);let pe=new b.Mesh(new b.BoxGeometry(1.56,.34,4.2),E);pe.position.set(W*3.35,.45,.2),t.add(pe)}I({width:2.65,height:1.08,depth:.18,frameW:.12,mullionsX:2},0,1.68,-5.85,-.38,Math.PI,0);for(let W of[-1,1])I({width:1.95,height:1,depth:.15,frameW:.1,mullionsX:1},W*1.72,1.48,-4.9,-.2,W*(Math.PI*.5+.38),0),I({width:3.25,height:1.18,depth:.15,frameW:.11,mullionsX:1},W*2.1,1.92,-2,-.72,W*Math.PI*.5,0),I({width:1.8,height:1.02,depth:.15,frameW:.1,mullionsX:1},W*2.22,1.92,2,-.72,W*Math.PI*.5,0);let N=new b.Mesh(new b.BoxGeometry(2.74,.24,3.38),T);N.position.set(0,2.94,-1.9),t.add(N),I({width:2.45,height:3.1,depth:.15,frameW:.13,mullionsX:1,mullionsY:1},0,3.07,-1.9,-Math.PI/2,0,0);let X=(W,Q,pe,ce)=>{let Me=new b.Mesh(new b.BoxGeometry(W,.3,Q),O);Me.position.set(pe,-2.74,ce),t.add(Me)};X(1.3,8.8,0,.1),X(4.8,1.6,0,-3.9),X(4.8,1.4,0,.55),X(4.8,1.8,0,3.8);for(let W of[-1,1])I({width:1.28,height:2.85,depth:.18,frameW:.11,mullionsY:2},W*1.38,-2.82,-1.7,Math.PI/2,0,0),I({width:1.15,height:1.68,depth:.18,frameW:.1,mullionsY:1},W*1.32,-2.82,2.1,Math.PI/2,0,0)}let ie=i.hull==="atlas"?3.8:i.hull==="meridian"?2.3:i.hull==="interceptor"?2.15:2.05,de=ie+(i.hull==="meridian"?1.28:.55);if(i.wings==="bent_foils"){let D=new b.Shape;D.moveTo(0,-1.85),D.lineTo(2.85,-.85),D.lineTo(2.85,1.95),D.lineTo(0,2.95),D.closePath();let Y=new b.ExtrudeGeometry(D,{depth:.44,bevelEnabled:!0,bevelThickness:.1,bevelSize:.1,bevelSegments:2});Y.rotateX(Math.PI/2),Ra(Y);let N=ce=>{let Me=[[-2.35,.05],[-4.25,1.65],[-5.65,4.35],[-4.75,4.52],[1.15,3.65],[2.75,1.75],[2.15,.05]],we=[[-1.88,.36],[-3.68,1.72],[-4.96,4.02],[-4.46,4.14],[.82,3.32],[2.28,1.68],[1.72,.36]],Ae=Ne=>{let rt=Ne.map(([ba,da])=>new b.Vector2(ba,da*ce));return ce<0?rt.reverse():rt},Oe=new b.Shape(Ae(Me)),at=new b.Path(Ae(we).reverse());Oe.holes.push(at);let $e=new b.ExtrudeGeometry(Oe,{depth:.24,bevelEnabled:!0,bevelThickness:.06,bevelSize:.055,bevelSegments:2});$e.translate(0,0,-.12),$e.rotateY(-Math.PI/2),Ra($e);let Lt=new b.Shape(Ae(we)),Be=new b.ExtrudeGeometry(Lt,{depth:.1,bevelEnabled:!1});Be.translate(0,0,-.05),Be.rotateY(-Math.PI/2);let ue=Be.attributes.uv;for(let Ne=0;Ne<ue.count;Ne++)ue.setXY(Ne,ue.getX(Ne)/4.2,ue.getY(Ne)/4.2);return{frameGeo:$e,solarGeo:Be}},X=N(1),W=N(-1),Q=.46,pe=.24;for(let ce of[-1,1]){let Me=ce*(ie-.15),we=Me+ce*2.85,Ae=new b.Mesh(Y,f);Ae.scale.x=ce,Ae.position.set(Me,.22,.35),t.add(Ae);let Oe=new b.Mesh(new b.BoxGeometry(2.85*.92,.62,.56),T);Oe.position.set(Me+ce*2.85*.5,0,.72),t.add(Oe);let at=new b.Mesh(new b.BoxGeometry(2.85*.96,.12,.16),w);at.position.set(Me+ce*2.85*.5,.34,.28),t.add(at);let $e=new b.Mesh(new b.BoxGeometry(1.38,.38,.32),P);$e.position.set(Me+ce*1.18,-.02,3.12),$e.rotation.y=ce*.32,t.add($e);for(let Be=-2;Be<=2;Be++){let ue=new b.Mesh(new b.BoxGeometry(.13,.24,.12),R);ue.position.set(Be*.23,0,.14),$e.add(ue)}let Lt=new b.Mesh(new b.CylinderGeometry(.56,.58,3.25,12).rotateX(Math.PI/2),P);Lt.position.set(we,0,.85),t.add(Lt);for(let Be of[-.55,.85,2.25]){let ue=new b.Mesh(new b.TorusGeometry(.6,.075,6,16),w);ue.position.set(we,0,Be),t.add(ue)}se(t,we+ce*.12,0,-.82,3.35,.21);for(let Be of[1,-1]){let ue=new b.Group;ue.position.set(we+ce*.06,Be*.14,.65),ue.rotation.order="YZX",ue.rotation.y=ce*pe,ue.rotation.z=ce*Be*Q;let{frameGeo:Ne,solarGeo:rt}=Be>0?X:W,ba=new b.Mesh(Ne,w),da=new b.Mesh(rt,S);ue.add(ba,da);let ze=new b.Mesh(new b.BoxGeometry(.28,4.45,.22),P);ze.position.set(0,Be*2.1,-1.65),ze.rotation.x=Be*.72,ue.add(ze);let yt=new b.Mesh(new b.BoxGeometry(.26,3.7,.2),P);yt.position.set(0,Be*1.95,.55),yt.rotation.x=Be*-.44,ue.add(yt);let bt=new b.Mesh(new b.BoxGeometry(.3,.22,5.2),w);bt.position.set(0,Be*1.75,-.95),ue.add(bt);let Jt=new b.Mesh(new b.BoxGeometry(.26,.42,4.15),f);if(Jt.position.set(ce*.24,Be*2.55,-2.55),Jt.rotation.x=Be*.54,ue.add(Jt),t.add(ue),Be>0)J(ue,0,Be*3.92,-4.45,1.85,.11);else{let Ia=new b.Mesh(new b.CylinderGeometry(.055,.11,1.85,8).rotateX(Math.PI/2),w);Ia.position.set(0,Be*3.92,-5.3),ue.add(Ia)}}}}else if(i.wings==="delta"){let _=l?.78:5.4,D=new b.Shape;D.moveTo(0,-4.4),D.lineTo(_,1.8),D.lineTo(_,3.8),D.lineTo(0,4.1),D.closePath();let Y=new b.ExtrudeGeometry(D,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});Y.rotateX(Math.PI/2),Ra(Y);for(let N of[-1,1]){let X=N*(ie-.35),W=new b.Mesh(Y,f);W.scale.x=N,W.position.set(X,-.32,.35),W.castShadow=!0,t.add(W);let Q=l?N*(ie-.48):X+N*(_-.08),pe=new b.Mesh(new b.BoxGeometry(.2,2.15,2.35),T);if(pe.position.set(Q+N*.2,l?1.32:.62,3.15),pe.rotation.z=N*(l?-.42:-.22),t.add(pe),l){C(x,Q+N*.64,2.31,3.15,.21,.07,2.36,pe.rotation.z),C(m,pe.position.x,1.32,4.35,.22,2.15,.08,pe.rotation.z);continue}let ce=new b.Mesh(new b.BoxGeometry(.24,.36,2.2),E);ce.position.set(Q+N*.36,1.38,3.15),ce.rotation.z=N*-.22,t.add(ce)}}else if(i.wings==="swept"){let D=new b.Shape;D.moveTo(0,-2),D.lineTo(6.4,1.6),D.lineTo(6.4-.2,2.9),D.lineTo(0,1.2),D.closePath();let Y=new b.ExtrudeGeometry(D,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});Y.rotateX(Math.PI/2),Ra(Y);for(let N of[-1,1]){let X=new b.Mesh(Y,f);X.scale.x=N,X.position.set(N*(ie-.25),-.24,.6),t.add(X);let W=new b.Mesh(new b.BoxGeometry(2.1,.14,.9),E);W.position.set(N*(ie+.5),-.1,-4.1),W.rotation.y=N*-.35,t.add(W)}for(let N of[-1,1]){let X=new b.Mesh(new b.BoxGeometry(.18,2.8,2.4),T);X.position.set(N*1.45,1.65,3.8),X.rotation.z=N*-.45,t.add(X)}}else for(let _ of[-1,1]){let D=new b.Mesh(new b.BoxGeometry(1.1,.42,7.2),T);D.position.set(_*(ie+.35),-.5,1),t.add(D);let Y=new b.Mesh(new b.CylinderGeometry(.32,.42,4.4,12),E);Y.rotation.x=Math.PI/2,Y.position.set(_*(ie+.95),-.5,1.4),t.add(Y)}if(u.length===0)for(let _ of[-1,1])J(t,_*(ie+.2),-.1,-3.1,2.5,.14);if(d.length===0)for(let _ of[-1,1])se(t,_*(ie+1.05),-.35,-1.8,2.8,.19);let Se=[],ke=[],fe=Al(),Pe=i.hull==="meridian"?6.4:i.hull==="atlas"?4.7:r?3.65:5.65,et=r?[{pos:[-1.12,-.05,Pe],scale:1.06},{pos:[1.12,-.05,Pe],scale:1.06},{pos:[-2.42,-.34,Pe+.55],scale:.54},{pos:[2.42,-.34,Pe+.55],scale:.54}]:(i.engine==="methalox"?[[0,.52,Pe],[-1.25,-.45,Pe],[1.25,-.45,Pe]]:i.engine==="nerva"?[[0,0,Pe]]:[[-1.35,0,Pe],[1.35,0,Pe]]).map(_=>({pos:_,scale:i.engine==="nerva"?1.45:i.engine==="vasimr"?1.05:.92})),Ct=new b.BoxGeometry(1,1,1);Ct.translate(0,0,.5);let nt=[];for(let{pos:[_,D,Y],scale:N}of et){let X=2.15*N;nt.push([_,D,Y+X]);let W=new b.Group;W.position.set(_,D,Y);let Q=new b.Mesh(fe,L);Q.scale.setScalar(N),Q.castShadow=!0,Q.receiveShadow=!0,W.add(Q);let pe=new b.Mesh(new b.TorusGeometry(.54*N,.046*Math.max(.7,N),6,24),z);pe.position.z=.94*N,W.add(pe);let ce=new b.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new b.Color(n.plumeColorCore),emissiveIntensity:r?1.35:0,toneMapped:!1});ke.push(ce);let Me=new b.Mesh(new b.CircleGeometry(.52*N,20),ce);if(Me.position.z=r?1.55*N:.55*N,W.add(Me),r){let Oe=new b.Mesh(new b.TorusGeometry(.66*N,.065*N,6,20),k);Oe.position.z=1.92*N,W.add(Oe)}let we=zi(n.plumeColorCore,n.plumeColorOuter,Se.length);Se.push(we);let Ae=new b.Mesh(Ct,we);Ae.position.z=X,Ae.scale.setScalar(N),Ae.frustumCulled=!1,Ae.renderOrder=800,W.add(Ae),t.add(W)}let _e=new b.PointLight(new b.Color(n.plumeColorOuter),0,.036*a,0);if(_e.position.set(0,-.4,Pe+6.5),t.add(_e),i.utility==="weapons_array")for(let _ of[-1,1]){let D=new b.Mesh(new b.BoxGeometry(.36,.32,2.35),P);D.position.set(_*1.48,1.18,.85),t.add(D);let Y=new b.Mesh(new b.BoxGeometry(.14,.1,1.65),G);Y.position.set(_*1.48,1.35,.85),t.add(Y)}else if(l){let _=new b.BoxGeometry(5.35,.068,2.35);for(let D of[-1,1]){C(g,D*(de-.2),c,1.52,.16,.18,3.72);for(let Y of[-.12,3.16]){C(m,D*(de-.8),c,Y,1.8,.14,.14),C(g,D*(de-.42),c,Y,.25,.3,.37);let N=new b.Mesh(_,q);N.position.set(D*(de+2.675),c,Y),N.rotation.z=Y>0?-D*.064:0,Y>0&&(N.position.y-=.17),t.add(N)}}}else if(i.utility==="deep_dish"){let _=new b.Mesh(new b.CylinderGeometry(.14,.2,1.8,10),z);_.position.set(0,2.15,2.6),t.add(_);let D=[new b.Vector2(.01,0),new b.Vector2(.5,.1),new b.Vector2(1.15,.35),new b.Vector2(1.65,.78)],Y=new b.LatheGeometry(D,24),N=new b.Mesh(Y,H);N.position.set(0,2.85,2.6),N.rotation.x=-.55,t.add(N)}else if(i.utility==="radiators")for(let _ of[-1,1]){let D=new b.Mesh(new b.BoxGeometry(3.4,.12,4.6),ve);D.position.set(_*(ie+1.4),1.35,2.6),D.rotation.z=_*.42,t.add(D)}else if(i.utility==="aux_tanks")for(let _ of[-1,1]){let D=new b.Mesh(new b.CapsuleGeometry(.72,4.6,8,16),H);D.rotation.x=Math.PI/2,D.position.set(_*(ie+.55),.65,1.8),t.add(D)}if(h.length){let _=new b.InstancedMesh(new b.BoxGeometry,new b.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),h.length);h.forEach(({matrix:D,color:Y},N)=>{_.setMatrixAt(N,D),_.setColorAt(N,new b.Color(Y))}),t.add(_)}let gt=[],je={interceptor:{bellyY:-.98,frontX:.76,frontZ:-3.35,frontFold:-1,rearX:1.18,rearZ:2.95},vanguard:{bellyY:-1.38,frontX:.76,frontZ:-5.1,frontFold:1,rearX:1.35,rearZ:3.65},meridian:{bellyY:-1.85,frontX:.76,frontZ:-4.7,frontFold:1,rearX:1.35,rearZ:3.35},atlas:{bellyY:-2.75,frontX:1.45,frontZ:-3.9,frontFold:-1,rearX:1.95,rearZ:3.7}}[i.hull]??{bellyY:-1.38,frontX:.76,frontZ:-5.1,frontFold:1,rearX:1.35,rearZ:3.65},Kt=i.gear==="crater_legs"?3.2:i.gear==="hydraulic_skids"?2.5:2.8,Vt=i.wings==="bent_foils"?Math.max(Kt,4.92+je.bellyY):Kt,jt=[[-je.frontX,je.bellyY,je.frontZ,0,je.frontFold],[je.frontX,je.bellyY,je.frontZ,0,je.frontFold],[-je.rearX,je.bellyY,je.rearZ,-.22,1],[je.rearX,je.bellyY,je.rearZ,.22,1]],Ke=i.gear==="hydraulic_skids"?.09:.11;for(let[_,D,Y,N,X]of jt){let W=Vt/Math.cos(Math.abs(N)),Q=new b.Group;Q.position.set(_,D,Y);let pe=new b.Mesh(new b.CylinderGeometry(.14,.11,W,10),z);pe.position.y=-W*.5,Q.add(pe);let ce=new b.Mesh(new b.CylinderGeometry(.19,.19,W*.45,10),T);if(ce.position.y=-W*.25,Q.add(ce),i.gear==="hydraulic_skids"){let we=new b.Mesh(new b.BoxGeometry(.45,.18,2.2),T);we.position.y=-W,we.rotation.z=-N,Q.add(we)}else{let we=i.gear==="crater_legs"?.72:.48,Ae=new b.Mesh(new b.CylinderGeometry(we*.65,we,.22,12),T);Ae.position.y=-W,Ae.rotation.z=-N,Q.add(Ae)}t.add(Q);let Me=new b.Vector3(Math.sign(_),0,Math.sign(Y)*.3).normalize();gt.push({group:Q,side:Me,baseAngle:N,foldAngle:X*.55})}let Zt=new b.SphereGeometry(.14,8,8),Ye=new b.Mesh(Zt,new b.MeshBasicMaterial({color:16726832,toneMapped:!1}));i.wings==="bent_foils"?Ye.position.set(-(ie+2.75),.56,.55):l?Ye.position.set(-de-.14,c,-1.26):Ye.position.set(-(ie+1.2),.2,-1.2),t.add(Ye);let Tt=new b.Mesh(Zt,new b.MeshBasicMaterial({color:3458905,toneMapped:!1}));Tt.position.copy(Ye.position),Tt.position.x*=-1,t.add(Tt);let lt=[],ee=new b.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:b.AdditiveBlending,depthWrite:!1,toneMapped:!1}),re=new b.ConeGeometry(.24,1.8,8,1,!0);re.translate(0,.9,0);let Ve=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[ie+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(ie+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let _ of Ve){let D=new b.Mesh(re,ee);D.position.set(..._.pos),D.rotation.set(..._.rot),D.visible=!1,t.add(D),lt.push({mesh:D,axis:_.axis})}let Ze=_i(),pt=new b.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);pt.rotateX(-Math.PI/2),pt.scale(1.38,.62,1.78);let mt=new b.Mesh(pt,Ze);mt.position.set(0,-.15,-1.2),mt.renderOrder=801,t.add(mt);let It=document.createElement("canvas");It.width=128,It.height=128;let Pt=It.getContext("2d"),ia=Pt.createRadialGradient(64,64,8,64,64,62);ia.addColorStop(0,"rgba(0,0,0,0.68)"),ia.addColorStop(.55,"rgba(0,0,0,0.32)"),ia.addColorStop(1,"rgba(0,0,0,0)"),Pt.fillStyle=ia,Pt.fillRect(0,0,128,128);let Bt=new b.CanvasTexture(It),la=new b.Mesh(new b.CircleGeometry(7.5,24),new b.MeshBasicMaterial({map:Bt,transparent:!0,depthWrite:!1,opacity:0}));la.rotation.x=-Math.PI/2,la.position.y=-4.2,t.add(la),t.traverse(_=>{let D=_;D.isMesh&&!D.material.transparent&&(D.castShadow=!0,D.receiveShadow=!0)});let B=(-je.bellyY+Vt+Ke)*o;return{root:t,plumeMaterials:Se,engineAftZ:Pe,nozzleOffsets:nt,throatMaterials:ke,entryPlasmaMaterial:Ze,gearPivots:gt,rcsCones:lt,engineLight:_e,contactShadow:la,shipScaleKm:o,hullScale:a,gearFootOffsetKm:B,isInterceptor:r,weaponMounts:{laserMuzzles:u,plasmaMuzzles:d,laserBarrels:p,plasmaBarrels:v},dispose:()=>{Bt.dispose(),t.traverse(_=>{_.isInstancedMesh&&_.dispose(),_.geometry&&_.geometry.dispose();let D=_.material;Array.isArray(D)?D.forEach(Y=>Y.dispose()):D&&D.dispose()})}}}function kl(i,e){let t=Math.floor(i.sampleRate*e),a=i.createBuffer(2,t,i.sampleRate);for(let o=0;o<2;o++){let s=a.getChannelData(o),n=0;for(let r=0;r<t;r++){let l=r/t;n+=(Math.random()*2-1-n)*(.9-.7*l),s[r]=n*Math.pow(1-l,3)}}return a}var Qo=class{ctx=null;masterGain=null;noiseBuffer=null;hyperBus=null;hyperSub=null;hyperAirFilter=null;hyperAirGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let o=t.sampleRate*2,s=t.createBuffer(1,o,t.sampleRate),n=s.getChannelData(0),r=0,l=0,c=0;for(let j=0;j<o;j++){let ae=Math.random()*2-1;r=.997*r+ae*.029,l=.985*l+ae*.032,c=.95*c+ae*.048,n[j]=(r+l+c+ae*.06)*1.4}let h=t.createBufferSource();h.buffer=s,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let v=t.createGain();v.gain.value=.16,h.connect(u),p.connect(v),v.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let m=t.createBufferSource();m.buffer=s,m.loop=!0;let g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=320,g.Q.value=1.2;let x=t.createGain();x.gain.value=0,m.connect(g),g.connect(x),x.connect(a),m.start(),this.noiseBuffer=s;let C=t.createGain();C.gain.value=.9;let y=t.createDynamicsCompressor();y.threshold.value=-20,y.knee.value=12,y.ratio.value=4,y.attack.value=.01,y.release.value=.4,C.connect(y),y.connect(a);let f=t.createConvolver();f.buffer=kl(t,2.6);let T=t.createGain();T.gain.value=.3;let P=t.createGain();P.gain.value=.7,y.connect(T),T.connect(f),f.connect(P),P.connect(a),this.hyperBus=C;let w=t.createGain();w.gain.value=0,w.connect(C);let S=t.createBiquadFilter();S.type="lowpass",S.frequency.value=220,S.Q.value=1.1,S.connect(w);let M=t.createOscillator();M.type="sine",M.frequency.value=.31;let R=t.createGain();R.gain.value=60,M.connect(R),R.connect(S.frequency);let k=t.createOscillator();k.type="sawtooth",k.frequency.value=112,k.detune.value=-6;let F=t.createOscillator();F.type="sawtooth",F.frequency.value=168,F.detune.value=6;let G=t.createGain();G.gain.value=.45,k.connect(G),F.connect(G),G.connect(S);let E=t.createOscillator();E.type="sine",E.frequency.value=56;let O=t.createGain();O.gain.value=.5,E.connect(O),O.connect(w);let z=t.createBufferSource();z.buffer=s,z.loop=!0;let L=t.createBiquadFilter();L.type="bandpass",L.frequency.value=700,L.Q.value=.9;let H=t.createGain();H.gain.value=0,z.connect(L),L.connect(H),H.connect(w),k.start(),F.start(),E.start(),M.start(),z.start(),this.hyperAirFilter=L,this.hyperAirGain=H,this.hyperSub=E,this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=x,this.aeroFilter=g,this.hyperGain=w,this.hyperOscA=k,this.hyperOscB=F,this.hyperFilter=S,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,o,s=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&o&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!o||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter&&this.hyperAirFilter&&this.hyperAirGain){let d=Math.max(0,Math.min(1,s));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.22:0,n,.09);let p=84+d*124;this.hyperOscA.frequency.setTargetAtTime(p,n,.12),this.hyperOscB.frequency.setTargetAtTime(p*1.5,n,.12),this.hyperSub&&this.hyperSub.frequency.setTargetAtTime(p*.5,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12),this.hyperAirFilter.frequency.setTargetAtTime(700+d*2600,n,.15),this.hyperAirGain.gain.setTargetAtTime(d*.5,n,.15)}}playHyperJump(e,{jump:t=!1,factor:a=1}={}){!this.initialized||!this.ctx||!this.hyperBus||this.muted||(e?this.scheduleHyperSpoolUp(t):this.scheduleHyperDropOut(a))}scheduleHyperSpoolUp(e){let t=this.ctx.currentTime+.01,a=e?2.2:1.5;if(this.scheduleToneSweep(t,{type:"sawtooth",from:58,to:300,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.16,attack:.25,detune:-8}),this.scheduleToneSweep(t,{type:"sawtooth",from:87,to:450,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.12,attack:.3,detune:8}),this.scheduleNoiseSweep(t,{type:"bandpass",from:300,to:4200,dur:a,q:1.1,peak:.2,attack:a*.8}),this.scheduleToneSweep(t,{type:"sine",from:96,to:36,dur:.9,lpFrom:400,lpTo:200,q:.7,peak:.42,attack:.03}),e){let o=t+a-.05;this.scheduleToneSweep(o,{type:"sine",from:52,to:26,dur:1.8,lpFrom:300,lpTo:120,q:.7,peak:.55,attack:.02}),this.scheduleNoiseSweep(o,{type:"lowpass",from:2200,to:300,dur:.9,q:.7,peak:.3,attack:.02})}}scheduleHyperDropOut(e=1){let t=this.ctx.currentTime+.01,a=Math.max(.25,Math.min(1,e)),o=.8+a*.65,s=84+a*124,n=42;this.scheduleToneSweep(t,{type:"sawtooth",from:s,to:n,dur:o,lpFrom:320+a*1100,lpTo:110,q:2.2,peak:.16,attack:.08,sustain:.62,sustainLevel:.58,detune:-6}),this.scheduleToneSweep(t,{type:"sawtooth",from:s*1.5,to:n*1.5,dur:o*.96,lpFrom:400+a*1300,lpTo:130,q:2.2,peak:.11,attack:.08,sustain:.62,sustainLevel:.55,detune:6}),this.scheduleToneSweep(t,{type:"triangle",from:s*2,to:n*2,dur:o*.91,lpFrom:500+a*1600,lpTo:160,q:2.6,peak:.085,attack:.09,sustain:.58,sustainLevel:.5}),this.scheduleToneSweep(t,{type:"sine",from:s*.5,to:32,dur:o,lpFrom:280,lpTo:75,q:.7,peak:.17,attack:.12,sustain:.62,sustainLevel:.5}),this.scheduleNoiseSweep(t,{type:"bandpass",from:700+a*2600,to:210,dur:o*.93,q:.9,peak:.11,attack:.08,sustain:.55,sustainLevel:.45})}createSweepGain(e,t,{peak:a,attack:o,sustain:s=0,sustainLevel:n=.55}){let r=this.ctx.createGain();return r.gain.setValueAtTime(1e-4,e),s>0&&t*s>o?(r.gain.linearRampToValueAtTime(a,e+o),r.gain.linearRampToValueAtTime(a*n,e+t*s)):r.gain.exponentialRampToValueAtTime(a,e+o),r.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(this.hyperBus),r}scheduleToneSweep(e,{type:t,from:a,to:o,dur:s,lpFrom:n,lpTo:r,q:l,peak:c,attack:h,sustain:u=0,sustainLevel:d=.55,detune:p=0}){let v=this.ctx,m=v.createOscillator();m.type=t,m.frequency.setValueAtTime(a,e),m.frequency.exponentialRampToValueAtTime(o,e+s),m.detune.value=p;let g=v.createBiquadFilter();g.type="lowpass",g.Q.value=l,g.frequency.setValueAtTime(n,e),g.frequency.exponentialRampToValueAtTime(r,e+s);let x=this.createSweepGain(e,s,{peak:c,attack:h,sustain:u,sustainLevel:d});m.connect(g),g.connect(x),m.start(e),m.stop(e+s+.05)}scheduleNoiseSweep(e,{type:t,from:a,to:o,dur:s,q:n,peak:r,attack:l,sustain:c=0,sustainLevel:h=.55}){let u=this.ctx,d=u.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;let p=u.createBiquadFilter();p.type=t,p.Q.value=n,p.frequency.setValueAtTime(a,e),p.frequency.exponentialRampToValueAtTime(o,e+s);let v=this.createSweepGain(e,s,{peak:r,attack:l,sustain:c,sustainLevel:h});d.connect(p),p.connect(v),d.start(e,Math.random()),d.stop(e+s+.05)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playLaserShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.94+Math.random()*.12,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(2250*a,t),o.frequency.exponentialRampToValueAtTime(185*a,t+.16);let s=e.createOscillator();s.type="triangle",s.frequency.setValueAtTime(1480*a,t),s.frequency.exponentialRampToValueAtTime(130*a,t+.15);let n=e.createBiquadFilter();n.type="bandpass",n.Q.value=4.8,n.frequency.setValueAtTime(3100*a,t),n.frequency.exponentialRampToValueAtTime(340*a,t+.16);let r=e.createGain();if(r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.28,t+.006),r.gain.exponentialRampToValueAtTime(.001,t+.18),o.connect(n),s.connect(n),n.connect(r),r.connect(this.masterGain),o.start(t),s.start(t),o.stop(t+.19),s.stop(t+.19),this.noiseBuffer){let l=e.createBufferSource();l.buffer=this.noiseBuffer;let c=e.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let h=e.createGain();h.gain.setValueAtTime(.18,t),h.gain.exponentialRampToValueAtTime(.001,t+.032),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(t,Math.random()),l.stop(t+.04)}}playPlasmaShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.96+Math.random()*.08,o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(180*a,t),o.frequency.exponentialRampToValueAtTime(38,t+.42);let s=e.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.42,t+.012),s.gain.exponentialRampToValueAtTime(.001,t+.44),o.connect(s),s.connect(this.masterGain),o.start(t),o.stop(t+.46);let n=e.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(680*a,t),n.frequency.exponentialRampToValueAtTime(115*a,t+.34);let r=e.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(680*a*1.015,t),r.frequency.exponentialRampToValueAtTime(112*a,t+.34);let l=e.createBiquadFilter();l.type="bandpass",l.Q.value=3.8,l.frequency.setValueAtTime(1600*a,t),l.frequency.exponentialRampToValueAtTime(220,t+.36);let c=e.createGain();if(c.gain.setValueAtTime(.001,t),c.gain.linearRampToValueAtTime(.24,t+.015),c.gain.exponentialRampToValueAtTime(.001,t+.38),n.connect(l),r.connect(l),l.connect(c),c.connect(this.masterGain),n.start(t),r.start(t),n.stop(t+.4),r.stop(t+.4),this.noiseBuffer){let h=e.createBufferSource();h.buffer=this.noiseBuffer;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.setValueAtTime(2200,t),u.frequency.exponentialRampToValueAtTime(320,t+.34);let d=e.createGain();d.gain.setValueAtTime(.22,t),d.gain.exponentialRampToValueAtTime(.001,t+.36),h.connect(u),u.connect(d),d.connect(this.masterGain),h.start(t,Math.random()),h.stop(t+.38)}}playPlasmaPistolShot(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx,t=e.currentTime,a=.95+Math.random()*.1,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(1180*a,t),o.frequency.exponentialRampToValueAtTime(175*a,t+.14);let s=e.createBiquadFilter();s.type="bandpass",s.Q.value=2.6,s.frequency.setValueAtTime(2100*a,t),s.frequency.exponentialRampToValueAtTime(360,t+.14);let n=e.createGain();n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.24,t+.008),n.gain.exponentialRampToValueAtTime(.001,t+.16),o.connect(s),s.connect(n),n.connect(this.masterGain),o.start(t),o.stop(t+.17);let r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(240*a,t),r.frequency.exponentialRampToValueAtTime(62,t+.12);let l=e.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.22,t+.006),l.gain.exponentialRampToValueAtTime(.001,t+.13),r.connect(l),l.connect(this.masterGain),r.start(t),r.stop(t+.14)}playWeaponImpact(e,t=.2){if(!this.initialized||!this.ctx||!this.masterGain||this.muted||!this.noiseBuffer)return;let a=Math.max(.06,Math.min(1,1/(1+t*1.4))),o=this.ctx,s=o.currentTime,n=e==="plasma",r=n?.55:.28,l=o.createBufferSource();l.buffer=this.noiseBuffer;let c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(n?980:1400,s),c.frequency.exponentialRampToValueAtTime(110,s+r);let h=o.createGain();h.gain.setValueAtTime((n?.34:.2)*a,s),h.gain.exponentialRampToValueAtTime(.001,s+r),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(s,Math.random()),l.stop(s+r+.02)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),o.gain.setValueAtTime(.09,t),o.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(o),o.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var V=globalThis.THREE,zn=.03,_a="star-prime",Il=24;function Bl(i){return{id:_a,name:i.name,category:"star",biome:"star",landable:!0,radius:i.radius,mu:i.mu,soiRadius:i.safeOrbitRadius*1.75,surfaceGravity:i.mu/(i.radius*i.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var Ll=.8,El=10,Fl=.05,Zo=new V.Vector3,We=new V.Vector3,Jo=new V.Vector3,Sa=new V.Vector3,ga=new V.Vector3,kt=new V.Vector3,vt=new V.Vector3,ka=new V.Vector3,ra=new V.Vector3,Ca=new V.Vector3,es=new V.Vector3,ya=new V.Vector3,Ta=new V.Vector3,ts=new V.Vector3,zl=new V.Color(1,1,1),ti=new V.Raycaster;ti.firstHitOnly=!0;var Gn=new V.Vector2,ai=[[0,0]];for(let i=0;i<8;i++)ai.push([Math.cos(i/8*Math.PI*2),Math.sin(i/8*Math.PI*2)]);var bo=new V.Raycaster;bo.firstHitOnly=!0;var Gl=new V.Vector3(1,0,0),_l=new V.Vector3(0,1,0),Dl=new V.Vector3(0,0,1),as=new V.Vector3,_n=new V.Vector3,Zs=new V.Quaternion,qa=new V.Quaternion,Ja=new V.Quaternion,Dn=new V.Quaternion,Vn=new V.Quaternion,os=new V.Quaternion,On=new V.Quaternion,Nn=new V.Quaternion,Js=new V.Matrix4,w0=new V.Quaternion;function ei(i,e,t,a=1){let o=Va(i,e),s=Va(i,t);return Dn.set(o[0],o[1],o[2],o[3]),Vn.set(s[0],s[1],s[2],s[3]),os.copy(Vn).multiply(Dn.invert()),a<1&&(On.identity(),os.copy(On).slerp(os,Math.max(0,Math.min(1,a)))),os}function Vl(){try{let i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,o=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(o)}catch{return!0}}var ss=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;hyperTrails=[];trailFrameShift=[0,0,0];weapons;selectedWeapon="laser";fireLaserHold=!1;firePlasmaHold=!1;fireEvaPlasmaHold=!1;evaAimZoom=!1;evaAimZoomFactor=0;evaArmedFactor=1;evaPistolRecoil=0;evaAimTargetScene=new V.Vector3;pointerDragDist=0;weaponFlashKind=null;weaponFlashUntilS=0;afterburnAmount=0;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new V.Quaternion;targetQuat=new V.Quaternion;hyperLockedQuat=new V.Quaternion;currentTurnRate=0;angularVel=new V.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;interiorMode="walk";holoClock=1;_holoKey=0;_holoSys=null;_intEye=new V.Vector3;_intQuat=new V.Quaternion;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new V.Vector3(.025,.012,.035);currentCamUp=new V.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;touchPointers=new Map;lastPinchDist=0;touchMoveFwd=0;touchMoveRight=0;touchEvaRun=!1;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,o){this.container=e,this.callbacks=o,this.isSoftwareGl=Vl(),this.shipConfig={...a},this.shipSpecs=Na(this.shipConfig),this.audio=new Qo,this.renderer=new V.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!0}),this.renderer.outputColorSpace=V.SRGBColorSpace,this.renderer.toneMapping=V.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=V.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new Fo(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.lensFlare=this.isSoftwareGl?null:new zo(this.renderer),this.flareOccluders=[],this.flareShipMeshes=[],this.flareVisibility=0,this.flareColor=new V.Color(1,.95,.85),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new V.Scene,this.scene.environment=mn(this.renderer),this.scene.environmentIntensity=.48;let s=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new V.PerspectiveCamera(56,s,5e-4,15e6),this.sunLight=new V.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new V.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new V.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new V.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=fn(this.renderer),this.backdrop=qo(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new V.Group,this.scene.add(this.starGroup);let r=new V.BufferGeometry,l=new V.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new V.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let g=0;g<this.dustCount;g++)this.dustPositions[g*3]=(Math.random()-.5)*.14,this.dustPositions[g*3+1]=(Math.random()-.5)*.14,this.dustPositions[g*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new V.CanvasTexture(c),p=new V.BufferGeometry;p.setAttribute("position",new V.BufferAttribute(this.dustPositions,3));let v=new V.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:V.AdditiveBlending});this.dustPoints=new V.Points(p,v),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Ao,this.scene.add(this.hyperdriveVisual.group),this.weapons=new Eo(this.scene),this.buildShipVisuals(),this.orbitDist=.036*this.camScale,this.interior=new Xo(this.renderer,{shadows:!this.isSoftwareGl}),this.interior.placeAtStart(),this.currentStarNode=wo(),this.system=ja(t===this.currentStarNode.seed?this.currentStarNode:t);let m=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,m),this.spawnAtPlanet(m,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let o of this.hyperTrails)o.clear();this.weapons?.clearAll();for(let o of this.planetVisuals.values())this.scene.remove(o.group),o.dispose();this.planetVisuals.clear();for(let o of this.asteroidBeltVisuals)this.scene.remove(o.group),o.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let o=this.starGroup.children[0];this.starGroup.remove(o),o.geometry&&o.geometry.dispose();let s=o.material;s&&!Array.isArray(s)&&s.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new Go(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new _o(e.star),this.starGroup.add(this.pulsarVisual.group);else{let o=new V.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=To(e.star);let s=new V.Mesh(o,this.starSurfaceMat);this.starGroup.add(s);let n=18,r=e.star.radius*n,l=new V.PlaneGeometry(r,r);this.starCoronaMat=Po(e.star,n/2),this.starCoronaMesh=new V.Mesh(l,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let o of e.planets){let s=new $o(o,this.textures,o.id!==t);this.planetVisuals.set(o.id,s),this.scene.add(s.group)}for(let o of e.asteroidBelts){let s=new Vo(o,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(s),this.scene.add(s.group)}let a=Ba(e.sector);this.neighborStarsVisual=new Oo(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(u=>u.treeTrunkInstanced),a=e.find(u=>u.treeCanopyInstanced&&!u.treeTrunkInstanced),o=t??a??e.find(u=>u.planet.landable),s=o?.ensureNearPatch(),n=this.sunLight.castShadow,r=this.builtShip.root.visible,l=this.builtShip.contactShadow.visible;if(this.sunLight.castShadow=!this.isSoftwareGl,this.builtShip.root.visible=!0,this.builtShip.contactShadow.visible=!0,this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!o){this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l;return}let c=[...o.propGroup.children];t&&a&&c.push(a.treeCanopyInstanced,a.treeFarInstanced);let h=this.renderer.getViewport(new V.Vector4);try{for(let u of c)u.visible=!0,u.count=1;o.mesoPatch.visible=s.visible=!0,s.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(h),s.frustumCulled=!0,o.mesoPatch.visible=s.visible=!1;for(let u of c)u.visible=!1,u.count=u.instanceMatrix.count;this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l}}regenerateSystem(e){if(this.system=ja(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qo(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=ja(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=qo(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(o=>o.biome==="terrestrial")||this.system.planets.find(o=>o.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0,{jump:!0}),this.flushTelemetryNow()}spawnAtCentralStar(){let e=Ci(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new V.Vector3(...e.forward).normalize(),a=new V.Vector3(...e.up).normalize(),o=new V.Vector3().crossVectors(t,a).normalize(),s=new V.Vector3().crossVectors(o,t).normalize(),n=new V.Matrix4().makeBasis(o,s,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),vt.set(0,0,-1).applyQuaternion(this.shipQuat),kt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(vt).multiplyScalar(-.029*this.camScale).addScaledVector(kt,.0095*this.camScale),this.currentCamUp.copy(kt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let o=this.system.planets.find(p=>p.id===e)||this.system.planets[0],s=Gt(o,this.system.planets,this.simTimeS),n,r,l,c=null;if(o.category==="comet"){let p=Te(ye(s.position,-1)),v=ye(p,-1),m=Te(Rt([0,1,0],p)),g=Te([m[0]*.88+p[0]*.34,.26,m[2]*.88+p[2]*.34]),x=o.radius*5.4;n=Je(s.position,ye(g,x));let C=Je(s.position,ye(v,o.radius*1.4)),y=Te(dt(C,n));r=new V.Vector3(...y).normalize(),l=new V.Vector3(0,1,0)}else if(a&&o.category==="planet"){let p=Si(o,this.system.planets,this.simTimeS);n=p.position,r=new V.Vector3(...p.forward).normalize(),l=new V.Vector3(...p.up).normalize(),c=p.velocity}else{let p=o.category==="asteroid"?Math.max(t,1.55):o.category==="dwarf_planet"?Math.max(t,.62):t,v=xi(o,this.system.planets,this.simTimeS,p);n=v.position,r=o.category==="asteroid"?new V.Vector3(...Te(dt(s.position,v.position))).normalize():new V.Vector3(...v.forward).normalize(),l=new V.Vector3(...v.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...s.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=o.id;let h=new V.Vector3().crossVectors(r,l).normalize(),u=new V.Vector3().crossVectors(h,r).normalize(),d=new V.Matrix4().makeBasis(h,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),vt.set(0,0,-1).applyQuaternion(this.shipQuat),kt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(vt).multiplyScalar(-.029*this.camScale).addScaledVector(kt,.0115*this.camScale),this.currentCamUp.copy(kt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}buildShipVisuals(){this.builtShip=Fn(this.shipConfig,this.textures),this.hullScale=this.builtShip.hullScale,this.camScale=this.hullScale*.82,this.hullClearKm=.0018*this.hullScale,this.scene.add(this.builtShip.root),this.engineLightOffset=this.builtShip.engineLight.position.clone(),this.scene.add(this.builtShip.engineLight),this.hyperTrails=this.builtShip.nozzleOffsets.map((e,t)=>new Io(t));for(let e of this.hyperTrails)this.scene.add(e.group)}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Na(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.engineLight),this.scene.remove(this.builtShip.root),this.builtShip.dispose();for(let a of this.hyperTrails)this.scene.remove(a.group),a.dispose();this.buildShipVisuals()}setGameState(e){e==="playing"&&this.gameState==="title"&&!this.eva&&this.interiorMode==="walk"&&this.interior.placeAtStart(),this.gameState=e,e!=="playing"&&(this.keys.clear(),this.touchMoveFwd=0,this.touchMoveRight=0,this.touchEvaRun=!1,this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.touchMoveFwd=0,this.touchMoveRight=0,this.touchEvaRun=!1,this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036*this.camScale,vt.set(0,0,-1).applyQuaternion(this.shipQuat),kt.set(0,1,0).applyQuaternion(this.shipQuat),ka.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,o=Math.sin(this.orbitPitch)*t+.003*this.camScale,s=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(ka).multiplyScalar(a).addScaledVector(kt,o).addScaledVector(vt,-s),this.currentCamUp.copy(kt)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setMoveInput(e,t){this.touchMoveFwd=Math.max(-1,Math.min(1,Number(e)||0)),this.touchMoveRight=Math.max(-1,Math.min(1,Number(t)||0))}setEvaRun(e){this.touchEvaRun=!!e}jumpEvaAction(){this.controllingEva&&(this.audio.unlock(),qs(this.eva,this.eva.frame.body.surfaceGravity))}setEvaAimZoom(e){if(!this.controllingEva||!this.eva?.armed){this.evaAimZoom=!1;return}this.audio.unlock(),this.evaAimZoom=!!e}setEvaFireHold(e){if(this.audio.unlock(),!this.controllingEva||!this.eva?.armed){this.fireEvaPlasmaHold=!1;return}this.fireEvaPlasmaHold=!!e,e&&this.fireEvaPlasma()}interactAction(){this.gameState!=="playing"||this.overlayView!=="none"||(this.audio.unlock(),this.eva?this.toggleEva():this.interiorMode==="helm"?this.leaveHelm():this.interactInterior())}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}updateAutoGear(e,t,a=!0){let o=this.gearDeployed;this.isLanded?this.gearDeployed=!0:t?e<=4.5?this.gearDeployed=!0:e>=5.5&&(this.gearDeployed=!1):this.gearDeployed=!1,a&&this.gearDeployed!==o&&this.audio.playChime(this.gearDeployed?520:620)}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}get canFireWeapons(){return this.gameState==="playing"&&this.overlayView==="none"&&!this.eva&&this.interiorMode==="helm"&&!this.hyperSpeedActive&&!this.hyperStopping}setSelectedWeapon(e){this.selectedWeapon=e==="plasma"?"plasma":"laser",this.weapons?.setSelectedWeapon(this.selectedWeapon),this.audio.playChime(this.selectedWeapon==="plasma"?480:720),this.flushTelemetryNow()}setWeaponHold(e,t){this.audio.unlock(),e==="plasma"?(this.firePlasmaHold=!!t,t&&this.firePlasma()):(this.fireLaserHold=!!t,t&&this.fireLaser())}fireLaser(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.fireLaser({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playLaserShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.018),this.weaponFlashKind="laser",this.weaponFlashUntilS=this.elapsedRealS+.12),e}firePlasma(){if(!this.canFireWeapons||!this.weapons)return!1;this.audio.unlock();let e=this.weapons.firePlasma({shipPos:this.shipPos,shipVel:this.relVel,shipQuat:this.shipQuat,builtShip:this.builtShip});return e&&(this.audio.playPlasmaShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.065),this.weaponFlashKind="plasma",this.weaponFlashUntilS=this.elapsedRealS+.2),e}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=Ea(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,o=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(o,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=Ea(this.shipPos,this.system,this.simTimeS),a=dt(this.shipPos,t.bodyPos),o=He(a),s=Qt(t.body,this.simTimeS,Te(a)),{surfaceRadiusKm:n}=ca(t.body,s),r=o-n;if(!Mi(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=He(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1,{factor:this.hyperSpeedFactor}))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=ea(e,this.simTimeS,this.landedLocalDir),o=(e.terrain?.maxElevation??0)+6;this.shipPos=Je(t.position,ye(a,e.radius+o)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Ea(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(x=>x.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let o=Gt(a,this.system.planets,this.simTimeS),s=Te(ye(o.position,-1)),n=Te(Rt([0,1,0],s)),r=Te([s[0]*.78+n[0]*.52,.24,s[2]*.78+n[2]*.52]),l=-999;for(let x=0;x<42;x++){let C=(x-18)*.085,y=.06+x%7*.065,f=Te([s[0]*Math.cos(C)+n[0]*Math.sin(C),y,s[2]*Math.cos(C)+n[2]*Math.sin(C)]),T=Qt(a,this.simTimeS,f),P=Da(T,a.terrain,6),{slopeDeg:w}=ca(a,T),S=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,M=0;P.normalized>S?M+=20:M-=50,P.normalized>S&&P.normalized<.44&&(M+=16),w<14&&(M+=10),M+=na(f,s)*12,M>l&&(l=M,r=f)}let c=Qt(a,this.simTimeS,r),{surfaceRadiusKm:h}=ca(a,c),u=.24;this.shipPos=Je(o.position,ye(r,h+u));let d=Te(Rt([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...o.velocity];let p=new V.Vector3(...r).normalize(),v=new V.Vector3(...d).normalize(),m=new V.Vector3().crossVectors(v,p).normalize(),g=new V.Vector3().crossVectors(m,v).normalize();this.shipQuat.setFromRotationMatrix(new V.Matrix4().makeBasis(m,g,v.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,vt.set(0,0,-1).applyQuaternion(this.shipQuat),kt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(vt).multiplyScalar(-.028*this.camScale).addScaledVector(kt,.0068*this.camScale),this.currentCamUp.copy(kt),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("contextmenu",this.onContextMenu),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextMenu=e=>{this.gameState==="playing"&&this.overlayView==="none"&&(this.interiorMode==="helm"||this.eva)&&e.preventDefault()};onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.touchPointers.clear(),this.lastPinchDist=0,this.touchMoveFwd=0,this.touchMoveRight=0,this.touchEvaRun=!1,this.rollInput=0,this.fireLaserHold=!1,this.firePlasmaHold=!1,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.eva?this.toggleEva():this.interiorMode==="helm"?this.leaveHelm():this.interactInterior();else if(this.eva)a==="Space"?qs(this.eva,this.eva.frame.body.surfaceGravity):a==="Digit1"?this.toggleEvaWeapon():(a==="KeyJ"||a==="KeyK")&&this.eva.armed&&this.fireEvaPlasma();else if(this.interiorMode!=="walk"){if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyJ"||a==="ShiftLeft"||a==="ShiftRight")this.fireLaser();else if(a==="KeyK")this.firePlasma();else if(a==="Digit1")this.setSelectedWeapon("laser");else if(a==="Digit2")this.setSelectedWeapon("plasma");else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyV"){let o=["chase","cockpit","orbit"],s=o[(o.indexOf(this.cameraMode)+1)%o.length];this.setCameraMode(s)}else if(a==="Period"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.min(o.length-1,s+1)])}else if(a==="Comma"){let o=[1,10,100,1e3],s=o.indexOf(this.timeWarp);this.setTimeWarp(o[Math.max(0,s-1)])}}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}get walkingInside(){return!this.eva&&this.interiorMode==="walk"&&this.gameState==="playing"&&this.overlayView==="none"}get controllingOnFoot(){return this.controllingEva||this.walkingInside}get interiorActive(){return this.gameState!=="title"&&this.overlayView!=="hangar"&&!this.eva&&(this.interiorMode==="walk"||this.cameraMode==="cockpit")}onFootLook(e,t){this.eva?bn(this.eva,e,t):this.interior.look(e,t)}interactInterior(){if(!this.walkingInside)return;let e=this.interior.getInteraction(this.interiorContext());e&&(this.audio.playChime(560),e.id==="helm"?this.enterHelm():e.id==="map"||e.id==="hangar"?this.callbacks.onRequestOverlay?.(e.id):e.id==="airlock"&&this.isLanded&&this.toggleEva())}interiorContext(){return{landed:this.isLanded&&!!this.landedBodyId&&this.landedBodyId!==_a,active:this.interiorActive}}enterHelm(){this.interiorMode="helm",this.interior.enterHelm(),this.cameraMode="cockpit",this.releaseEvaMouse(),this.keys.clear(),this.flushTelemetryNow()}leaveHelm(){this.interiorMode="walk",this.interior.leaveHelm(),this.keys.clear(),this.lockEvaMouse(),this.audio.playChime(440),this.flushTelemetryNow()}lockEvaMouse(){if(window.matchMedia?.("(pointer: coarse)")?.matches||document.documentElement.classList.contains("touch-device"))return;let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingOnFoot?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingOnFoot&&document.pointerLockElement===this.renderer.domElement&&this.onFootLook(e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.pointerType==="touch"){this.audio.unlock(),this.touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}if(this.touchPointers.size===1)this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist=0,this.lastPinchDist=0;else if(this.touchPointers.size>=2){let a=[...this.touchPointers.values()];this.lastPinchDist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),this.isDragging=!1}return}if(e.isPrimary===!1)return;if(e.pointerType==="mouse"&&e.button===2){this.controllingEva&&this.eva.armed?(e.preventDefault(),this.audio.unlock(),this.evaAimZoom=!0):this.canFireWeapons&&(e.preventDefault(),this.audio.unlock(),this.firePlasmaHold=!0,this.firePlasma());return}if(e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingOnFoot&&e.pointerType==="mouse";if(t&&document.pointerLockElement===this.renderer.domElement){this.controllingEva&&this.eva.armed&&(this.fireEvaPlasmaHold=!0,this.fireEvaPlasma());return}this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist=0,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId)};onPointerMove=e=>{if(e.pointerType==="touch"&&this.touchPointers.has(e.pointerId)&&(this.touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.touchPointers.size>=2)){let o=[...this.touchPointers.values()],s=Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y);if(this.lastPinchDist>0){let n=s-this.lastPinchDist;this.controllingEva?this.eva.distance=V.MathUtils.clamp(this.eva.distance-n*.015,2.2,8):(this.overlayView==="hangar"||this.cameraMode==="orbit")&&(this.orbitDist=Math.max(.016*this.camScale,Math.min(.11*this.camScale,this.orbitDist*(1-n*.0035))))}this.lastPinchDist=s;return}if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.pointerDragDist+=Math.hypot(t,a),this.controllingOnFoot){if(document.pointerLockElement!==this.renderer.domElement){let o=e.pointerType==="touch"?.0055:.005;this.onFootLook(t*o,a*o)}}else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&this.interiorMode==="helm"&&(t!==0||a!==0)){let o=e.pointerType==="touch"?.005:.003;qa.setFromAxisAngle(_l,-t*o),Ja.setFromAxisAngle(Gl,-a*o),this.targetQuat.multiply(qa).multiply(Ja).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{if(e.pointerType==="touch"){let a=this.touchPointers.size>=2;if(this.touchPointers.delete(e.pointerId),this.touchPointers.size<2&&(this.lastPinchDist=0),this.touchPointers.size===1){let[s,n]=this.touchPointers.entries().next().value;this.activePointerId=s,this.lastPointerX=n.x,this.lastPointerY=n.y,this.isDragging=!0;return}if(e.pointerId!==this.activePointerId)return;let o=!a&&this.pointerDragDist<8;this.isDragging=!1,this.activePointerId=null,o&&this.controllingEva&&this.eva.armed?this.fireEvaPlasma():o&&this.canFireWeapons&&(this.selectedWeapon==="plasma"?this.firePlasma():this.fireLaser());return}if(e.pointerType==="mouse"&&e.button===2){this.firePlasmaHold=!1,this.evaAimZoom=!1;return}if(e.pointerType==="mouse"&&e.button===0&&(this.fireEvaPlasmaHold=!1),e.pointerId!==this.activePointerId)return;let t=this.pointerDragDist<6;this.isDragging=!1,this.activePointerId=null,t&&this.controllingEva&&this.eva.armed?this.fireEvaPlasma():t&&this.canFireWeapons&&(this.selectedWeapon==="plasma"?this.firePlasma():this.fireLaser())};onWheel=e=>{this.controllingEva?this.eva.distance=V.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.2,8):this.walkingInside||(this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016*this.camScale,Math.min(.11*this.camScale,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05)))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new V.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,o=4.2){let s=e.clone().normalize(),n=t.clone().normalize();Math.abs(s.dot(n))>.96&&n.set(1,0,0);let r=new V.Vector3().crossVectors(s,n).normalize(),l=new V.Vector3().crossVectors(r,s).normalize();Js.makeBasis(r,l,s.clone().negate()),Ja.setFromRotationMatrix(Js),this.targetQuat.copy(Ja),this.shipQuat.slerp(Ja,1-Math.exp(-o*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",o=a?t*this.timeWarp:t*.4,s=this.simTimeS,n=Ea(this.shipPos,this.system,s);this.simTimeS+=o;let r=Ea(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:Gt(r.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:Gt(r.body,this.system.planets,s).position,u=dt(c.position,h);this.trailFrameShift=this.hyperSpeedActive?[0,0,0]:u;let d=dt(this.shipPos,h),p=He(d),v=Te(d),m=Qt(r.body,s,v),{normal:g,surfaceRadiusKm:x}=ca(r.body,m),C=ea(r.body,s,g),y=p-x,f=l?Math.max(0,p-this.system.star.radius):y,T=(l||r.body.landable)&&!this.hyperSpeedActive&&!this.hyperStopping;this.updateAutoGear(f,T,a);let P=xo(r.body,p-r.body.radius),w=this.mousePitchInput,S=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let M=0,R=0,k=0,F=0,G=0;if(a){!this.eva&&this.interiorMode==="helm"&&(this.keys.has("KeyQ")&&(M+=1),this.keys.has("KeyE")&&(M-=1),M=Math.max(-1,Math.min(1,M+this.rollInput)));let ee=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),re=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0);R=Math.max(-1,Math.min(1,ee+this.touchMoveFwd)),k=Math.max(-1,Math.min(1,re+this.touchMoveRight)),!this.eva&&this.interiorMode==="walk"&&(F=R,G=k,R=0,k=0),(R!==0||k!==0||M!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),M!==0&&this.sasMode!=="off"&&(this.sasMode="off")}let E=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(R!==0||k!==0)&&E>0){let ee=this.findBody(this.landedBodyId)||r.body,re=ea(ee,s,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=Je(this.shipPos,ye(re,.003*this.hullScale))}if(!this.isLanded)if(this.autopilotMode==="descent"){let ee=new V.Vector3(...v).lerp(We.set(...C),1-V.MathUtils.smoothstep(y,.012,.35)).normalize(),re=new V.Vector3().crossVectors(new V.Vector3(0,1,0),ee);re.lengthSq()<.01&&re.set(1,0,0),this.alignShipToward(re.normalize(),ee,t,4.5)}else if(this.sasMode==="surface_level"){let ee=new V.Vector3(...C).normalize();vt.set(0,0,-1).applyQuaternion(this.targetQuat);let re=vt.clone().addScaledVector(ee,-vt.dot(ee));re.lengthSq()<.01&&re.set(1,0,0),this.alignShipToward(re.normalize(),ee,t,4.2)}else{M!==0&&(qa.setFromAxisAngle(Dl,M*1.75*t),this.targetQuat.multiply(qa).normalize());let ee=this.shipQuat.angleTo(this.targetQuat);if(ee>1e-5){let re=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),Ve=Math.min(re,ee*6.5);this.currentTurnRate=V.MathUtils.damp(this.currentTurnRate,Ve,11,t);let Ze=Math.min(ee,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,Ze)}else this.currentTurnRate=V.MathUtils.damp(this.currentTurnRate,0,12,t)}}let O=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let ee of this.builtShip.rcsCones)ee.mesh.visible=!this.isLanded&&(ee.axis==="pitch+"&&w>.1||ee.axis==="pitch-"&&w<-.1||ee.axis==="yaw+"&&S>.1||ee.axis==="yaw-"&&S<-.1||ee.axis==="roll+"&&M>.1||ee.axis==="roll-"&&M<-.1||O>.08&&(ee.axis==="yaw+"||ee.axis==="yaw-"));let z=!1,L=null,H=c.position;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let ee=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+o/3),ee<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let re=Number.POSITIVE_INFINITY;for(let Pt of this.system.planets){let ia=Gt(Pt,this.system.planets,this.simTimeS),Bt=He(dt(ia.position,this.shipPos));re=Math.min(re,Math.max(0,Bt-Pt.radius))}vt.set(0,0,-1).applyQuaternion(this.shipQuat);let Ve=[vt.x,vt.y,vt.z],Ze=wi(this.hyperSpeedFactor,re),pt=Ze*o,mt=!1,It=1;for(let Pt of this.system.planets){let ia=Gt(Pt,this.system.planets,this.simTimeS),Bt=dt(ia.position,this.shipPos),la=He(Bt),B=Pt.radius+(Pt.terrain?.maxElevation??0)+4,_=na(Bt,Ve);if(_>0&&la<B)mt=!0;else if(pt>.001&&_>0&&_<pt+B){let D=Math.max(0,la*la-_*_);if(D<B*B){let N=Math.max(0,_-Math.sqrt(B*B-D))/pt;N<It&&(It=N,mt=N<=.02)}}}this.relVel=[Ve[0]*Ze,Ve[1]*Ze,Ve[2]*Ze],this.shipVel=Je(c.velocity,this.relVel),this.shipPos=Je(this.shipPos,ye(this.relVel,o*It)),this.gForce=V.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=V.MathUtils.damp(this.hullTempC,22,2,t),(mt||It<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-o/.22);let ee=Math.max(this.hyperStopSpeedKmS/.2,15)*o,re=He(this.relVel);re<=ee?this.relVel=[0,0,0]:this.relVel=ye(this.relVel,(re-ee)/re),this.shipPos=Je(this.shipPos,Je(u,ye(this.relVel,o))),this.shipVel=Je(c.velocity,this.relVel),this.gForce=V.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=V.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&He(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let ee=this.findBody(this.landedBodyId)||r.body,re=this.stateOfBody(ee,this.simTimeS),{surfaceRadiusKm:Ve}=ca(ee,this.landedLocalDir),Ze=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,pt=ea(ee,this.simTimeS,this.landedLocalDir);this.shipPos=Je(re.position,ye(pt,Ve+Ze));let mt=ei(ee,s,this.simTimeS,1);this.shipQuat.premultiply(mt).normalize(),this.targetQuat.premultiply(mt).normalize(),this.currentCamPos.applyQuaternion(mt),this.currentCamUp.applyQuaternion(mt).normalize(),this.landedBodyId!==_a&&(L=Nn.copy(mt),H=re.position),this.relVel=[0,0,0],this.shipVel=[...re.velocity],this.gForce=0,this.hullTempC=V.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let ee=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let _=Math.max(1,r.body.atmosphere.height);ee=Math.max(0,Math.min(1,1-(y-_*.45)/(_*.55)))}else{let _=Math.max(12,r.body.radius*.12);ee=Math.max(0,Math.min(1,1-(y-_*.35)/(_*.65)))}let re=[0,0,0],Ve=Math.max(E,He(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){z=!0,l||(ee=1);let _=l?p-this.system.star.radius:y,D=_>8?_*.08:_>1.2?.14:_>.25?.032:_>.04?.01:.004;re=ye(v,-D),Ve=Math.max(D*2.5,.08)}else if(a&&this.autopilotMode==="brake")re=[0,0,0],Ve=Math.max(E,He(this.relVel)*2.5,.25)/.32,He(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880));else if(a&&(R!==0||k!==0)&&E>0){z=!0;let _=Math.min(1,Math.hypot(R,k));vt.set(0,0,-1).applyQuaternion(this.shipQuat),ka.set(1,0,0).applyQuaternion(this.shipQuat),We.copy(vt).multiplyScalar(R).addScaledVector(ka,k),We.lengthSq()>1e-6&&We.normalize();let D=E*_;re=[We.x*D,We.y*D,We.z*D],Ve=Math.max(E,.04)/1.5}!l&&ee>1e-4&&(L=Nn.copy(ei(r.body,s,this.simTimeS,ee)),H=c.position);let Ze=He(this.relVel),pt=this.timeWarp>10?8:this.timeWarp>1?4:1,mt=o/pt,It=ye(u,1/pt);for(let _=0;_<pt;_++){let D=s+mt*_,Y=s+mt*(_+1),N=Je(h,ye(u,_/pt)),X=Je(h,ye(u,(_+1)/pt));if(ee>1e-4){let ce=ei(r.body,D,Y,ee);We.set(this.shipPos[0]-N[0],this.shipPos[1]-N[1],this.shipPos[2]-N[2]).applyQuaternion(ce),this.shipPos=[N[0]+We.x,N[1]+We.y,N[2]+We.z],We.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(ce),this.relVel=[We.x,We.y,We.z],We.set(re[0],re[1],re[2]).applyQuaternion(ce),re=[We.x,We.y,We.z],this.shipQuat.premultiply(ce).normalize(),this.targetQuat.premultiply(ce).normalize(),this.currentCamPos.applyQuaternion(ce),this.currentCamUp.applyQuaternion(ce).normalize()}let W=dt(re,this.relVel),Q=He(W),pe=Ve*mt;if(Q<=pe?this.relVel=re:this.relVel=Je(this.relVel,ye(W,pe/Q)),this.shipPos=Je(this.shipPos,Je(It,ye(this.relVel,mt))),this.shipVel=Je(c.velocity,this.relVel),!l&&r.body.landable){let ce=dt(this.shipPos,X),Me=He(ce),we=Te(ce),Ae=Qt(r.body,Y,we),{normal:Oe,surfaceRadiusKm:at}=ca(r.body,Ae),$e=ea(r.body,Y,Oe),Lt=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm;if(Me<=at+Lt){let Be=na(this.relVel,we),ue=z&&na(re,we)>.01;if(this.shipPos=Je(X,ye(we,at+Lt)),!ue&&(this.autopilotMode==="descent"||Be<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=Ae,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let Ne=new V.Vector3(...$e).normalize();vt.set(0,0,-1).applyQuaternion(this.shipQuat);let rt=vt.clone().addScaledVector(Ne,-vt.dot(Ne));rt.lengthSq()<.01&&rt.set(1,0,0),this.alignShipToward(rt.normalize(),Ne,1,20),this.audio.playTouchdown();break}else Be<0&&(this.relVel=dt(this.relVel,ye(we,Be)),this.shipVel=Je(c.velocity,this.relVel))}}}let Pt=He(this.relVel),ia=Math.abs(Pt-Ze)/Math.max(1e-4,o)*1e3/9.81;this.gForce=V.MathUtils.damp(this.gForce,ia,6,t);let Bt=Pt*1e3,B=22+P*Math.pow(Math.max(0,Bt-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=V.MathUtils.damp(this.hullTempC,Math.min(950,B),2.8,t)}let j=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchEvaRun;if(this.eva&&this.updateEva(a?t:0,R,k,j),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let ee=this.system.star.radius,re=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,Ve=He(this.shipPos);if(Ve>0&&Ve<=ee+re){let Ze=Te(this.shipPos),pt=na(this.relVel,Ze);this.shipPos=ye(Ze,ee+re),(pt<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=_a,this.landedLocalDir=Qt(this.starBody,this.simTimeS,Ze),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===_a&&(this.hullTempC=V.MathUtils.damp(this.hullTempC,950,2.8,t));let ae=this.isLanded&&this.landedBodyId?(()=>{let ee=this.findBody(this.landedBodyId)||r.body,re=this.stateOfBody(ee,this.simTimeS);return{body:ee,bodyPos:re.position,bodyVel:re.velocity,distanceKm:He(dt(this.shipPos,re.position))}})():Ea(this.shipPos,this.system,this.simTimeS),oe=dt(this.shipPos,ae.bodyPos),q=this.orbitingStarMode||ae.distanceKm>ae.body.soiRadius,ve=q?[...this.relVel]:dt(this.shipVel,ae.bodyVel),I=He(oe),J=this.isLanded&&this.landedBodyId?ea(ae.body,this.simTimeS,this.landedLocalDir):Te(oe),se=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Qt(ae.body,this.simTimeS,J),{slopeDeg:ie,surfaceRadiusKm:de}=ca(ae.body,se),Se=Math.max(0,I-de),ke=xo(ae.body,I-ae.body.radius),fe=q?Math.max(0,I-this.system.star.radius):Se,Pe=(q||ae.body.landable)&&!this.hyperSpeedActive&&!this.hyperStopping;this.updateAutoGear(fe,Pe,a);let et=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=V.MathUtils.damp(this.gearDeployAnim,et,5.5,t);for(let ee of this.builtShip.gearPivots){let re=1-this.gearDeployAnim;ee.group.rotation.z=ee.baseAngle*this.gearDeployAnim,ee.group.rotation.x=(ee.foldAngle??0)*re,ee.group.scale.y=.05+.95*this.gearDeployAnim,ee.group.visible=this.gearDeployAnim>.04}let Ct=E>1e-4?Math.min(1,He(this.relVel)/E):0,nt=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,Ct*.72+(z?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=V.MathUtils.damp(this.moveVisualFactor,nt,8,t);let _e=this.moveVisualFactor,gt=a&&R>.25&&this.throttle>=Ll&&!this.eva&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping,je=this.hyperSpeedActive?this.hyperSpeedFactor:gt?1:0;this.afterburnAmount=V.MathUtils.damp(this.afterburnAmount,je,je>this.afterburnAmount?14:6,t);let Kt=He(this.relVel),Vt=this.builtShip.isInterceptor&&!this.isLanded?Math.max(_e,.28):_e;for(let ee of this.builtShip.plumeMaterials){let re=ee.uniforms;re.uTime.value=this.elapsedRealS,re.uThrottle.value=Vt,re.uPressure.value=ke*(1-this.hyperSpeedFactor),re.uHyper.value=this.hyperSpeedFactor,re.uAmount.value=this.afterburnAmount,re.uLength.value=2+4*Vt+El*this.afterburnAmount+4*this.hyperSpeedFactor,Gi(ee,Kt)}for(let ee of this.builtShip.throatMaterials)this.builtShip.isInterceptor?ee.emissiveIntensity=this.isLanded?.45:1.35+Vt*1.45:ee.emissiveIntensity=_e>.01?.35+_e*1.45:0;let jt=this.hyperdriveVisual.getJumpBurst(),Ke=Math.max(this.hyperSpeedFactor,jt*.85);this.builtShip.engineLight.intensity=this.interiorActive?0:_e*(.42+Ke*1.45)+jt*.85+this.afterburnAmount*1.6,Ke>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900),this.afterburnAmount>.02&&this.builtShip.plumeMaterials.length&&this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value,this.afterburnAmount);let Zt=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Zt,this.elapsedRealS,this.overlayView==="none");let Ye=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Ye;let Tt=Math.max(0,Se*1e3);if(Tt<110&&ae.body.landable){let ee=Math.max(0,1-Tt/110)*.68;this.builtShip.contactShadow.material.opacity=ee,this.builtShip.contactShadow.position.y=-Math.max(3.6,(Tt+1.2)/this.hullScale),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.builtShip.root.visible=!this.interiorActive,this.builtShip.engineLight.position.copy(this.engineLightOffset).applyQuaternion(this.shipQuat),this.weapons?.update({dt:t,simDt:o,elapsedS:this.elapsedRealS,shipPos:this.shipPos,shipQuat:this.shipQuat,builtShip:this.builtShip,frameShiftKm:this.trailFrameShift,coRotQuat:L,coRotCenterKm:H,dominantBody:ae.body,dominantBodyPos:ae.bodyPos,dominantBodyVisual:q?null:this.planetVisuals.get(ae.body.id)??null,simTimeS:this.simTimeS,interiorActive:this.interiorActive,visible:this.overlayView==="none",onImpact:(ee,re)=>{this.audio.playWeaponImpact(ee,re),re<.25&&(this.cameraTrauma=Math.min(1,this.cameraTrauma+(ee==="plasma"?.14:.06)))}}),this.canFireWeapons?((this.fireLaserHold||this.keys.has("KeyJ")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"))&&this.fireLaser(),(this.firePlasmaHold||this.keys.has("KeyK"))&&this.firePlasma()):this.controllingEva&&this.eva.armed&&(this.fireEvaPlasmaHold||this.keys.has("KeyJ")||this.keys.has("KeyK"))&&this.fireEvaPlasma(),this.updateInterior(t,F,G),this.updateCamera(t,J,Se),this.updateHyperTrail(),this.updateWorldVisuals(ae,oe,ve,Se,ke,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:_e,ke,He(ve)*1e3,a,this.hyperSpeedFactor);let lt=performance.now();lt-this.lastTelemetryMs>100&&(this.lastTelemetryMs=lt,this.emitTelemetry(ae,oe,ve,I,Se,ke,ie)),this.emitNavMarkers(ae,ve)}updateHyperTrail(){let e=this.builtShip,t=(this.hyperSpeedActive||this.hyperStopping)&&this.hyperSpeedFactor>Fl,a=this.overlayView==="none"&&!this.eva;e.nozzleOffsets.forEach(([o,s,n],r)=>{Zo.set(o,s,n).multiplyScalar(e.shipScaleKm).applyQuaternion(this.shipQuat),this.hyperTrails[r].update({nowS:this.elapsedRealS,shipPosKm:this.shipPos,emitPosKm:[this.shipPos[0]+Zo.x,this.shipPos[1]+Zo.y,this.shipPos[2]+Zo.z],emitting:t,drive:this.hyperSpeedFactor,frameShiftKm:this.trailFrameShift,cameraPos:this.camera.position,visible:a})})}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Bl(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===_a||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}toggleEvaWeapon(){this.eva&&(this.eva.armed=!this.eva.armed,this.eva.armed||(this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1),this.audio.playChime(this.eva.armed?640:420),this.flushTelemetryNow())}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,o=new V.Vector3(...ea(e,t,this.landedLocalDir)).normalize(),s=new V.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=s.sub(o.clone().multiplyScalar(s.dot(o))).normalize(),r=new V.Vector3(...dt(this.shipPos,a)).addScaledVector(n,.0085*this.hullScale).normalize(),l=new V.Vector3().crossVectors(o,n).normalize();this.eva=yn(Qt(e,t,r.toArray()),Qt(e,t,l.toArray())),this.evaModel||(this.evaModel=Sn(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.evaAimZoomFactor=0,this.evaArmedFactor=1,this.evaPistolRecoil=0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0,!1),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>zn||(this.clearEva(),this.interiorMode="walk",this.interior.placeAtAirlock(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.fireEvaPlasmaHold=!1,this.evaAimZoom=!1,this.evaAimZoomFactor=0,this.evaPistolRecoil=0,this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let o=this.planetVisuals.get(e.id).surfaceRadiusAt(We.fromArray(t),a);if(o!==null)return o;if(!a)return Oa(e,t,7);let s=ca(e,t);return a.fromArray(s.normal),s.surfaceRadiusKm}computeEvaCameraPose(e,t){let{frame:a,height:o,distance:s,pitch:n}=this.eva,r=this.evaArmedFactor,l=this.evaAimZoomFactor*r,c=V.MathUtils.lerp(s,Math.min(s,2.25),l),h=V.MathUtils.lerp(62e-5,54e-5,l),u=V.MathUtils.lerp(0,h,r),d=V.MathUtils.lerp(1.7,1.68,l),p=V.MathUtils.lerp(1.15,d,r)+o*.84;t.copy(this.evaModel.group.position).addScaledVector(a.up,p*.001).addScaledVector(a.right,u),e.copy(t).addScaledVector(a.fwd,-Math.cos(n)*c*.001).addScaledVector(a.up,Math.sin(n)*c*.001);let v=Jo.copy(e).sub(a.center),m=v.length(),g=Qt(a.body,this.simTimeS,v.normalize().toArray()),x=this.evaGroundRadius(a.body,g)+32e-5;return m<x&&e.addScaledVector(v,x-m),c}computeEvaAimTarget(e,t,a,o){let s=this.eva.frame,n=as.copy(t).sub(e).normalize(),r=a*.001+45e-5,c=.25;if(this.builtShip?.root?.visible){bo.set(e,n),bo.near=r,bo.far=c;let m=bo.intersectObject(this.builtShip.root,!0).find(g=>g.object.visible&&!g.object.material?.transparent&&g.object!==this.builtShip.contactShadow);m&&m.distance<c&&(c=m.distance)}let h=[e.x+n.x*r,e.y+n.y*r,e.z+n.z*r],u=[e.x+n.x*c,e.y+n.y*c,e.z+n.z*c],d=[s.center.x,s.center.y,s.center.z],p=Lo(h,u,d,v=>this.evaGroundRadius(s.body,Qt(s.body,this.simTimeS,v)),10);if(p){o.set(p.hitPos[0],p.hitPos[1],p.hitPos[2]);return}o.copy(e).addScaledVector(n,c)}fireEvaPlasma(){if(!this.controllingEva||!this.eva.armed||!this.weapons||!this.evaModel?.muzzle)return!1;this.audio.unlock(),this.evaModel.group.updateMatrixWorld(!0),this.evaModel.muzzle.getWorldPosition(ga);let e=ya.copy(this.evaAimTargetScene).sub(ga);e.lengthSq()<1e-10&&e.copy(this.eva.frame.fwd),e.normalize();let t=this.weapons.firePistolPlasma({shipPos:this.shipPos,muzzleScenePos:ga,aimDir:e});return t&&(this.evaPistolRecoil=1,this.audio.playPlasmaPistolShot(),this.cameraTrauma=Math.min(1,this.cameraTrauma+.015),this.weaponFlashKind="plasma",this.weaponFlashUntilS=this.elapsedRealS+.14),t}updateEva(e,t,a,o=!1){let s=this.eva,n=this.simTimeS,r=this.findBody(this.landedBodyId);Mn(s,e,t,a,s.frame?.radiusKm??r.radius,r.surfaceGravity,o);let l=Sa,c=this.evaGroundRadius(r,s.localDir,l),h=new V.Vector3(...ea(r,n,s.localDir)).normalize(),u=new V.Vector3(...ea(r,n,s.forward)).normalize(),d=new V.Vector3().crossVectors(u,h).normalize(),p=new V.Vector3(...dt(this.stateOfBody(r,n).position,this.shipPos)),v=this.evaModel;v.group.position.copy(p).addScaledVector(h,c);let m=We.copy(v.group.position).addScaledVector(h,s.height*.001).length();s.frame={body:r,center:p,radiusKm:c,up:h,fwd:u,right:d,distanceKm:m},v.group.quaternion.setFromRotationMatrix(Js.makeBasis(d,h,We.copy(u).negate())),v.group.rotateY(-s.facingYaw),l.fromArray(ea(r,n,l.toArray())),l.applyQuaternion(qa.copy(v.group.quaternion).invert()),s.armed||(this.evaAimZoom=!1),this.evaArmedFactor+=((s.armed?1:0)-this.evaArmedFactor)*(1-Math.exp(-12*e)),this.evaAimZoomFactor+=((this.evaAimZoom?1:0)-this.evaAimZoomFactor)*(1-Math.exp(-14*e)),this.evaPistolRecoil=this.evaPistolRecoil>1e-4?this.evaPistolRecoil*Math.exp(-14*e):0;let g=this.computeEvaCameraPose(ra,Ca),x=null;s.armed&&(this.computeEvaAimTarget(ra,Ca,g,this.evaAimTargetScene),x=ya.copy(this.evaAimTargetScene).sub(v.group.position).applyQuaternion(Ja.copy(v.group.quaternion).invert()).multiplyScalar(1e3)),v.animate(s,l,{targetLocal:x,armed:s.armed,recoil:this.evaPistolRecoil}),v.group.updateMatrixWorld(!0)}updateEvaCamera(e=.016){this.computeEvaCameraPose(ra,Ca),this.camera.position.copy(ra),this.camera.up.copy(this.eva.frame.up),this.camera.lookAt(Ca);let t=V.MathUtils.lerp(56+3.5*(this.eva.runBlend??0),44,this.evaAimZoomFactor*this.evaArmedFactor);Math.abs(this.camera.fov-t)>.05&&(this.camera.fov=V.MathUtils.damp(this.camera.fov,t,12,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(ra),this.currentCamUp.copy(this.eva.frame.up)}updateInterior(e,t,a){let o=this.interior;o.update(this.gameState==="playing"?e:0,this.walkingInside?t:0,this.walkingInside?a:0,this.interiorContext()),this.holoClock+=e,this.holoClock>.25&&this.interiorActive&&(this.holoClock=0,o.updateHolo(this.buildHoloData()))}buildHoloData(){this._holoSys!==this.system&&(this._holoSys=this.system,this._holoKey++);let t=this.system.planets.filter(n=>n.category==="planet"||n.category==="dwarf_planet").map(n=>{let r=Gt(n,this.system.planets,this.simTimeS).position;return{id:n.id,name:n.name,category:n.category,radius:n.radius,x:r[0],y:r[1],z:r[2],color:Xs[n.biome]??13624319,rings:!!n.rings?.enabled}}),a=t.map(n=>Math.hypot(n.x,n.z)).filter(n=>n>0),o=Math.max(1,Math.min(...a,Math.hypot(this.shipPos[0],this.shipPos[2])||1/0)),s=Math.max(o*1.5,...a);return{key:this._holoKey,bodies:t,minDist:o,maxDist:s,targetId:this.targetBodyId,starColor:this.system.star.colorHex,ship:{x:this.shipPos[0],z:this.shipPos[2]}}}updateInteriorCamera(e){let t=this.interior;t.getEye(this._intEye),t.getQuat(this._intQuat),this.camera.position.copy(this._intEye).multiplyScalar(.001).applyQuaternion(this.shipQuat),this.camera.quaternion.copy(this.shipQuat).multiply(this._intQuat),this.camera.up.set(0,1,0).applyQuaternion(this.shipQuat);let a=72+this.hyperSpeedFactor*6;Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=V.MathUtils.damp(this.camera.fov,a,7.5,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(this.camera.position),this.currentCamUp.copy(this.camera.up)}findBody(e){return e===_a?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===_a?{position:[0,0,0],velocity:[0,0,0]}:Gt(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let o=this.cameraTrauma*this.cameraTrauma*9e-4;if(vt.set(0,0,-1).applyQuaternion(this.shipQuat),kt.set(0,1,0).applyQuaternion(this.shipQuat),ka.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(kt).addScaledVector(ka,-.85).addScaledVector(vt,-.48),this.hangarFillLight.intensity=.74*V.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera(e);return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let s=Math.sin(this.titleOrbitAngle)*.0055*this.camScale,n=(.0155+Math.cos(this.titleOrbitAngle*.7)*.002)*this.camScale;ra.copy(vt).multiplyScalar(-.024*this.camScale).addScaledVector(kt,n).addScaledVector(ka,.014*this.camScale+s),this.camera.position.copy(ra),this.camera.up.copy(kt),Ca.copy(ka).multiplyScalar(-.0045*this.camScale).addScaledVector(kt,-.0045*this.camScale).addScaledVector(vt,.006*this.camScale),this.camera.lookAt(Ca),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let s=this.container.clientWidth||window.innerWidth,n=this.container.clientHeight||window.innerHeight,r=s<768&&n>s,l=Math.max((r?.032:.026)*this.camScale,this.orbitDist),c=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*l,h=Math.sin(this.orbitPitch)*l+.003*this.camScale,u=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*l;ra.copy(ka).multiplyScalar(c).addScaledVector(kt,h).addScaledVector(vt,-u),this.currentCamPos.lerp(ra,1-Math.exp(-9*e)),this.currentCamUp.lerp(kt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),r?Ca.copy(this.currentCamUp).multiplyScalar(-.0058*this.camScale):(We.crossVectors(ra,this.currentCamUp).normalize(),Ca.copy(We).multiplyScalar(-.0052*this.camScale)),this.camera.lookAt(Ca),this.hangarFillLight.intensity=1.25;return}if(this.interiorActive)this.updateInteriorCamera(e);else if(this.cameraMode==="orbit"){let s=Math.max(.022*this.camScale,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*s,r=Math.sin(this.orbitPitch)*s,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*s;ra.copy(ka).multiplyScalar(n).addScaledVector(kt,r).addScaledVector(vt,-l),this.currentCamPos.lerp(ra,1-Math.exp(-9*e)),this.currentCamUp.lerp(kt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let s=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;Zs.copy(this.shipQuat).slerp(this.targetQuat,s),as.set(0,0,-1).applyQuaternion(Zs),_n.set(0,1,0).applyQuaternion(Zs),We.copy(_n),(this.isLanded||a<4)&&(Jo.set(...t).normalize(),We.lerp(Jo,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=So(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=(.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005)*this.camScale,h=(.0115-l*.0046-this.hyperSpeedFactor*.0024)*this.camScale;ra.copy(as).multiplyScalar(-c).addScaledVector(We,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(ra,u),this.currentCamUp.lerp(We,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=o+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=(-.003+l*.0042+this.hyperSpeedFactor*.0024)*this.camScale;Ca.copy(as).multiplyScalar(.018*this.camScale).addScaledVector(We,p),this.camera.lookAt(Ca);let v=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-v)>.05&&(this.camera.fov=V.MathUtils.damp(this.camera.fov,v,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,o,s,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),es.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(We.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(We.set(0,0,0),this.camera.position,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.lookAt(this.camera.position)),We.set(r,l,c);for(let H of this.asteroidBeltVisuals)H.update(We,this.simTimeS);let h=Jo.set(t[0],t[1],t[2]).normalize(),u=h.dot(es),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-o/(d*1.05))):0,v=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(es).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let m=2.65+this.system.star.luminosity*.35,g=Math.max(0,Math.min(1,(u+.06)/.22)),x=m*(1-p*(1-g*.92));if(this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.intensity=this.overlayView==="hangar"?2.4:x,this.sunLight.color.set(this.system.star.colorHex),p>.02){let H=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=V.MathUtils.lerp(this.sunLight.color.r,1,H*.65),this.sunLight.color.g=V.MathUtils.lerp(this.sunLight.color.g,.58,H*.65),this.sunLight.color.b=V.MathUtils.lerp(this.sunLight.color.b,.26,H*.72)}this.interiorActive&&(qa.copy(this.shipQuat).invert(),We.copy(es).applyQuaternion(qa),this.interior.setSun(We,this.sunLight.color,x));let C=Co(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let H=C.midSkyColor,j=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+H[0]*.95),Math.min(1,.2+H[1]*.95),Math.min(1,.24+H[2]*.95)),this.hemiLight.groundColor.setRGB(j[0]*.42+.04,j[1]*.42+.04,j[2]*.42+.03);let ae=Math.max(.45,Math.min(1.25,.48+C.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*v*ae)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*v*Math.min(.36,.14+C.opticalDepth*.14),We.copy(h).negate();let y=Math.max(0,1-o/(e.body.radius*1.4)),f=Math.max(0,u);this.bounceLight.position.copy(We),this.bounceLight.intensity=this.overlayView==="hangar"?.35:y*f*V.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,C.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[2]*.95):.5);let T=Ai(u,He(t)-e.body.radius,e.body.radius,d,C.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(T),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=T*.94);let P=this.camera.position,w=r-P.x,S=l-P.y,M=c-P.z,R=[{kind:"star",pv:null,distSq:w*w+S*S+M*M,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],k=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),F=k?.lowRes?k:null;this.flareOccluders.length=0;for(let H of this.system.planets){let j=this.planetVisuals.get(H.id);if(!j)continue;let ae=Gt(H,this.system.planets,this.simTimeS);Sa.set(ae.position[0]-this.shipPos[0],ae.position[1]-this.shipPos[1],ae.position[2]-this.shipPos[2]),this.flareOccluders.push({x:Sa.x,y:Sa.y,z:Sa.z,r:H.radius+(H.atmosphere.enabled?H.atmosphere.height*.12:0)});let oe=!this.orbitingStarMode&&H.id===e.body.id;!F&&j.lowRes&&Sa.length()<H.radius*Il&&(F=j),j===F&&j.advanceDetailUpgrade();let q=oe?o:Sa.length()-H.radius,ve=ga.fromArray(ae.position).negate().normalize();j.update(Sa,ve,this.system.star.colorHex,h,q,oe,this.simTimeS,P);let I=Sa.x-P.x,J=Sa.y-P.y,se=Sa.z-P.z,ie=I*I+J*J+se*se,de=H.atmosphere.enabled?H.radius+H.atmosphere.height:0,Se=H.atmosphere.enabled&&ie<de*de;R.push({kind:"planet",pv:j,distSq:ie,insideAtmo:Se,baseOrder:10,localSkyOrder:500})}Ri(R);for(let H of R)H.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(H.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(H.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=H.baseOrder+1):H.pv&&H.pv.setRenderOrder(H.baseOrder,H.insideAtmo,H.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let G=He(a),E=Math.min(.18,G*.08)*Math.min(12,Math.max(1,this.timeWarp)),O=G>.002?Te(a):[0,0,-1],z=.07;for(let H=0;H<this.dustCount;H++){let j=this.dustPositions[H*3]-O[0]*E*n,ae=this.dustPositions[H*3+1]-O[1]*E*n,oe=this.dustPositions[H*3+2]-O[2]*E*n;j>z&&(j-=z*2),j<-z&&(j+=z*2),ae>z&&(ae-=z*2),ae<-z&&(ae+=z*2),oe>z&&(oe-=z*2),oe<-z&&(oe+=z*2),this.dustPositions[H*3]=j,this.dustPositions[H*3+1]=ae,this.dustPositions[H*3+2]=oe}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let L=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||L<.02?0:L*Math.min(.32,Math.max(0,G-.06)*.09)}projectDirection(e){return ya.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:ya.z>=-1&&ya.z<=1&&Math.abs(ya.x)<=.96&&Math.abs(ya.y)<=.94,x:(ya.x+1)*.5,y:(1-ya.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=He(t),o={visible:!1,x:.5,y:.5},s={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(ga.set(t[0],t[1],t[2]).normalize(),o=this.projectDirection(ga),ga.negate(),s=this.projectDirection(ga)),this.targetBodyId==="star-prime")ga.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=Gt(r,this.system.planets,this.simTimeS);ga.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=ga.lengthSq()>1?this.projectDirection(ga):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:o,retrograde:s,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Ea(this.shipPos,this.system,this.simTimeS),t=dt(this.shipPos,e.bodyPos),o=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:dt(this.shipVel,e.bodyVel),s=He(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:Qt(e.body,this.simTimeS,Te(t)),{slopeDeg:r,surfaceRadiusKm:l}=ca(e.body,n),c=s-l,h=xo(e.body,s-e.body.radius);this.emitTelemetry(e,t,o,s,c,h,r)}emitTelemetry(e,t,a,o,s,n,r){let l=He(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,v=c?l:o,m=yi(h,u,d,p),g=Te(h),x=na(u,g),C=He(dt(u,ye(g,x))),y=e.body.id,f=e.body.name,T=o;if(this.targetBodyId==="star-prime")y="star-prime",f=this.system.star.name,T=l;else{let M=this.system.planets.find(k=>k.id===this.targetBodyId)||e.body,R=Gt(M,this.system.planets,this.simTimeS);y=M.id,f=M.name,T=He(dt(R.position,this.shipPos))}let P=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":bi(this.isLanded,s,e.body,m,o,this.hyperSpeedActive||this.hyperStopping),w=c?"star":e.body.category,S={interior:{mode:this.eva?"eva":this.interiorMode,prompt:this.walkingInside?this.interior.getInteraction(this.interiorContext()):null},eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,armed:!!this.eva.armed,running:!!this.eva.running,runBlend:this.eva.runBlend??0,aimZoom:!!this.evaAimZoom,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=zn,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,v-p),terrainAltitudeM:c?Math.max(0,(v-p)*1e3):Math.max(0,s*1e3),speedMs:He(u)*1e3,verticalSpeedMs:x*1e3,horizontalSpeedMs:C*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:P,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:w,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:y,targetBodyName:f,targetDistanceKm:T,orbital:m,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r,selectedWeapon:this.selectedWeapon,weaponFlashKind:this.elapsedRealS<this.weaponFlashUntilS?this.weaponFlashKind:null};this.interior.setStatus({speedMs:S.speedMs,altitudeKm:S.altitudeKm,throttle:S.throttle,fuelPct:S.fuelPct,hullTempC:S.hullTempC,phase:(P||"").toUpperCase().replace("_"," "),targetName:S.targetBodyName,targetDistanceKm:S.targetDistanceKm,systemName:S.systemName,starClass:S.starClass,gear:S.gearDeployed,hyper:S.hyperSpeedActive,targetId:S.targetBodyId,bodies:this.system.planets.filter(M=>M.category==="planet"||M.category==="dwarf_planet").map(M=>({id:M.id,name:M.name,category:M.category,color:Xs[M.biome]??13624319}))}),this.callbacks.onTelemetry(S)}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let o=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(o,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(o,5)}else this.frameId=window.setTimeout(e,90)}sampleShipClearance(e,t,a){let o=this.flareShipMeshes;o.length=0;let s=c=>{if(c.visible){c.isMesh&&!c.material?.transparent&&!c.material?.isShaderMaterial&&o.push(c);for(let h of c.children)s(h)}};if(this.builtShip?.root&&s(this.builtShip.root),this.evaModel?.group?.parent&&s(this.evaModel.group),o.length===0)return 1;let n=this.camera.aspect||1,r=Math.max(a,.02),l=0;for(let[c,h]of ai)Gn.set(e+c*r*.8/n,t+h*r*.8),ti.setFromCamera(Gn,this.camera),ti.intersectObjects(o,!1).length===0&&l++;return l/ai.length}probeSunOcclusion(){let e=this.lensFlare,t=this.system?.star;if(!e||!t||!this.starSurfaceMat||t.isBlackHole||t.isPulsar||this.overlayView==="hangar"){e&&(e.depthClear=1);return}let a=this.camera.position;Ta.copy(this.starGroup.position).sub(a);let o=Ta.length();if(this.camera.updateMatrixWorld(),this.camera.getWorldDirection(ts),o<=t.radius*1.05||Ta.dot(ts)/o<=.02){e.depthClear=1;return}e.sampleOcclusion(this.camera,this.starGroup.position,t.radius)}updateLensFlare(e){let t=this.lensFlare,a=this.system?.star,o=a&&this.starSurfaceMat&&!a.isBlackHole&&!a.isPulsar&&this.overlayView!=="hangar",s=0,n=0,r=0,l=.1;if(o){let c=this.camera.position;Ta.copy(this.starGroup.position).sub(c);let h=Ta.length();if(h>a.radius*1.05&&(Ta.multiplyScalar(1/h),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(ts),Ta.dot(ts)>.02)){ya.copy(c).addScaledVector(Ta,1).project(this.camera),n=ya.x,r=ya.y;let u=Math.asin(Math.min(1,a.radius/h)),d=V.MathUtils.degToRad(this.camera.fov)*.5;l=Math.tan(u)/Math.tan(d);let p=1;for(let x of this.flareOccluders){let C=x.x-c.x,y=x.y-c.y,f=x.z-c.z,T=Math.hypot(C,y,f);if(T>=h)continue;if(T<=x.r){p=0;break}let P=Math.asin(x.r/T),w=(C*Ta.x+y*Ta.y+f*Ta.z)/T,S=Math.acos(Math.min(1,Math.max(-1,w)));if(S>=P+u)continue;let M=V.MathUtils.smoothstep(S,P-u,P+u);P<u&&(M=Math.max(M,1-(P/u)**2)),p=Math.min(p,M)}p>0&&(p*=this.sampleShipClearance(n,r,l)),p>0&&(p*=t.depthClear);let v=Math.max(Math.abs(n),Math.abs(r)),m=1-V.MathUtils.smoothstep(v,1,1.7),g=V.MathUtils.clamp(.55+.45*(a.luminosity??1),.5,1.3);s=p*m*g}}this.flareVisibility=s>0?V.MathUtils.damp(this.flareVisibility,s,s>this.flareVisibility?10:14,e):0,o&&this.flareColor.set(a.colorHex).lerp(zl,.4),t.update({ndcX:n,ndcY:r,intensity:this.flareVisibility,size:l,color:this.flareColor,time:this.elapsedRealS})}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t);let a=this.isSoftwareGl?1:Math.min(window.devicePixelRatio,this.interiorActive?1.5:2);if(this._pixelRatio!==a&&(this._pixelRatio=a,this.renderer.setPixelRatio(a),this.handleResize()),this.interiorActive){this.interior.renderOpaque(this.camera.fov,this.camera.aspect,this._intEye,this._intQuat);let o=this.renderer.getContext(),s=this.renderer.state.buffers.stencil,n=this.renderer.autoClear;this.renderer.autoClear=!1,s.setLocked(!1),s.setTest(!0),s.setFunc(o.EQUAL,0,255),s.setOp(o.KEEP,o.KEEP,o.KEEP),s.setMask(0),s.setLocked(!0),this.renderer.render(this.scene,this.camera),s.setLocked(!1),s.setTest(!1),this.renderer.autoClear=n,this.probeSunOcclusion(),this.interior.renderTransparent()}else this.renderer.render(this.scene,this.camera),this.probeSunOcclusion();this.bloom?.render(),this.lensFlare&&(this.updateLensFlare(t),this.lensFlare.render()),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),e.removeEventListener("contextmenu",this.onContextMenu),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose(),this.lensFlare?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.weapons?.dispose(),this.interior.dispose();for(let t of this.hyperTrails)t.dispose();this.clearEva(),this.evaModel?.dispose(),this.scene.remove(this.builtShip.engineLight),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Ol={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function xe(i,e=16,t=""){let a=Ol[i]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Xe(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Nl(i,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:i<100?{value:i.toFixed(1),unit:"km"}:{value:Math.round(i).toLocaleString(),unit:"km"}}function Hl(i){let e=i/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(i).toLocaleString(),unit:"m/s"}}function Hn(i){return Number.isFinite(i)?i<0?"SUB":`${Math.round(i)} km`:"ESC"}var $l={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},Ul=[["surface_level","Level"]],ql=[1,10,100,1e3];function $n(i){let e=!0,t=!1,a=!1,o=!1,s=null,n=document.createElement("div");n.className="flight-hud hidden dock-collapsed",n.dataset.flightPhase="orbit",n.innerHTML=`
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
        <div class="telemetry-title-wrap">
          <div class="telemetry-body-name" data-role="dom-name">Veridia</div>
          <div class="telemetry-body-meta" data-role="dom-meta">Eridani-122 \xB7 PLANET</div>
        </div>
        <div class="telemetry-header-right">
          <span class="telemetry-phase phase-orbit" data-role="phase-label">ORBITAL</span>
          <button type="button" tabindex="-1" data-action="toggle-telemetry" class="telemetry-collapse-btn" aria-label="Toggle Telemetry Details" title="Compact / Expand Telemetry" data-role="telemetry-toggle">
            ${xe("chevronUp",13)}
          </button>
        </div>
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
        ${xe("globe",16,"color:#38bdf8;")}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${xe("wrench",16,"color:#fbbf24;")}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${xe("volume2",16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${xe("pause",16)}
      </button>
    </div>

    <!-- Left-Hand Touch Virtual Joystick & EVA Sprint -->
    <div class="mobile-stick-zone" data-role="stick-zone">
      <button type="button" tabindex="-1" data-action="eva-run" class="mobile-pill-btn mobile-run-btn hidden" data-role="eva-run-btn" aria-pressed="false">
        RUN
      </button>
      <div class="mobile-stick-base" data-role="stick-base" role="application" aria-label="Movement and Thrust Virtual Joystick">
        <span class="mobile-stick-label" data-role="stick-label">MOVE</span>
        <div class="mobile-stick-knob" data-role="stick-knob"></div>
      </div>
    </div>

    <!-- Right-Hand Action Cluster (Desktop Weapons + Mobile Helm/EVA Touch Controls) -->
    <div class="right-hud-controls" data-role="right-hud-controls">
      <div class="mobile-helm-bar" role="group" aria-label="Mobile flight actions">
        <button type="button" tabindex="-1" data-action="interact" class="mobile-pill-btn mobile-stand-btn" aria-label="Stand up from helm" title="Leave Helm (F)">
          Cabin
        </button>
        <button type="button" tabindex="-1" data-action="hyper" class="mobile-pill-btn mobile-hyper-btn" data-role="mobile-hyper-btn" aria-label="Toggle Hyper Speed">
          ${xe("zap",13)}
          <span>Hyper</span>
        </button>
        <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
          <button type="button" tabindex="-1" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
          <button type="button" tabindex="-1" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
        </div>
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

      <div class="mobile-eva-actions hidden" data-role="mobile-eva-actions" role="group" aria-label="EVA Touch Controls">
        <div class="mobile-eva-row">
          <button type="button" tabindex="-1" data-action="eva-jump" class="mobile-pill-btn mobile-jump-btn" aria-label="Jump">
            JUMP
          </button>
          <button type="button" tabindex="-1" data-action="eva-aim" class="mobile-pill-btn mobile-aim-btn" data-role="eva-aim-btn" aria-pressed="false" aria-label="Aim Zoom">
            AIM
          </button>
        </div>
        <button type="button" tabindex="-1" data-eva-fire="true" class="mobile-fire-btn" data-role="eva-fire-btn" aria-label="Fire Plasma Pistol">
          <span class="weapon-dot"></span>
          <span>FIRE</span>
        </button>
      </div>

      <div class="eva-weapon-hud hidden" data-role="eva-weapon-hud" role="group" aria-label="EVA Weapon Slot">
        <button type="button" tabindex="-1" data-action="eva-weapon" class="weapon-trigger-btn is-plasma" title="Equip / Unarm Plasma Pistol (1)">
          <span class="weapon-dot"></span>
          <span class="weapon-name" data-role="eva-weapon-name">PLASMA PISTOL</span>
          <kbd>1</kbd>
        </button>
      </div>
    </div>

    <div class="walk-dot" aria-hidden="true"></div>
    <button type="button" tabindex="-1" data-action="interact" class="interact-prompt hidden" data-role="interact-prompt" aria-live="polite"></button>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <div class="surface-controls hidden" data-role="surface-controls"></div>
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${xe("chevronUp",14)}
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
          ${xe("compass",14,"color:#94a3b8;margin-right:4px;")}
          ${Ul.map(([B,_])=>`
            <button type="button" tabindex="-1" data-sas="${B}" class="sas-btn" title="Align ship level with horizon">${_}</button>
          `).join("")}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${xe("zap",14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${xe("planeLanding",14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${xe("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${ql.map(B=>`
              <button type="button" tabindex="-1" data-warp="${B}" class="warp-btn tabular-nums">${B}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let r=n.querySelector('[data-role="hyper-vignette"]'),l=n.querySelector('[data-reticle="wings"]'),c=n.querySelector('[data-reticle="top"]'),h=n.querySelector('[data-reticle="dot"]'),u=n.querySelector('[data-reticle="chevron"]'),d=n.querySelector('[data-marker="prograde"]'),p=n.querySelector('[data-marker="retrograde"]'),v=n.querySelector('[data-marker="target"]'),m=n.querySelector('[data-role="target-label"]'),g=n.querySelector('[data-role="dom-name"]'),x=n.querySelector('[data-role="dom-meta"]'),C=n.querySelector('[data-role="phase-label"]'),y=n.querySelector('[data-role="vel-wrap"]'),f=n.querySelector('[data-role="vel-val"]'),T=n.querySelector('[data-role="vel-unit"]'),P=n.querySelector('[data-role="alt-val"]'),w=n.querySelector('[data-role="alt-unit"]'),S=n.querySelector('[data-role="apoapsis"]'),M=n.querySelector('[data-role="periapsis"]'),R=n.querySelector('[data-role="vspeed"]'),k=n.querySelector('[data-role="atm-bar"]'),F=n.querySelector('[data-role="hull-temp"]'),G=n.querySelector('[data-role="mute-btn"]'),E=n.querySelector('[data-role="telemetry-toggle"]'),O=n.querySelector('[data-role="stick-base"]'),z=n.querySelector('[data-role="stick-knob"]'),L=n.querySelector('[data-role="stick-label"]'),H=n.querySelector('[data-role="eva-run-btn"]'),j=n.querySelector('[data-role="mobile-hyper-btn"]'),ae=n.querySelector('[data-role="mobile-eva-actions"]'),oe=n.querySelector('[data-role="eva-aim-btn"]'),q=n.querySelector('[data-role="eva-fire-btn"]'),ve=n.querySelector('[data-role="weapons-hud"]'),I=n.querySelector('[data-role="eva-weapon-hud"]'),J=n.querySelector('button[data-action="eva-weapon"]'),se=n.querySelector('[data-role="eva-weapon-name"]'),ie=n.querySelector('button[data-fire="laser"]'),de=n.querySelector('button[data-fire="plasma"]'),Se=n.querySelector('[data-role="surface-controls"]'),ke=n.querySelector('[data-role="interact-prompt"]'),fe=n.querySelector('[data-role="dock-toggle"]'),Pe=n.querySelector('[data-role="flight-dock"]'),et=n.querySelector("#hud-throttle"),Ct=n.querySelector('[data-role="thr-pct"]'),nt=n.querySelector('[data-role="thr-toggle"]'),_e=n.querySelector('[data-role="hyper-btn"]'),gt=n.querySelector('[data-role="hyper-label"]'),je=n.querySelector('[data-role="circ-btn"]'),Kt=n.querySelector('[data-role="brake-btn"]'),Vt=n.querySelector('[data-role="land-btn"]'),jt=n.querySelector('[data-role="land-label"]'),Ke=n.querySelector('[data-role="antigrav-btn"]'),Zt=n.querySelector('[data-role="cam-label"]'),Ye=[...n.querySelectorAll("[data-sas]")],Tt=[...n.querySelectorAll("[data-warp]")],lt=null,ee=null,re=null,Ve=null,Ze=null;function pt(){Ze=null,O?.classList.remove("is-active"),z&&(z.style.transform="translate3d(0px, 0px, 0px)"),i.onMoveInput?.(0,0)}function mt(B){if(!O||!z)return;let _=O.getBoundingClientRect(),D=_.left+_.width*.5,Y=_.top+_.height*.5,N=Math.max(20,_.width*.38),X=B.clientX-D,W=B.clientY-Y,Q=Math.hypot(X,W);if(Q>N){let at=N/Q;X*=at,W*=at}z.style.transform=`translate3d(${X.toFixed(1)}px, ${W.toFixed(1)}px, 0px)`;let pe=X/N,ce=W/N,Me=Math.hypot(pe,ce);if(Me<.12){i.onMoveInput?.(0,0);return}let we=(Me-.12)/.88,Ae=-ce/Me*Math.min(1,we),Oe=pe/Me*Math.min(1,we);i.onMoveInput?.(Ae,Oe)}et.addEventListener("input",()=>{i.onThrottleChange(Number(et.value)/100)}),n.addEventListener("pointerdown",B=>{if(O&&B.target.closest('[data-role="stick-base"]')&&Ze===null){B.preventDefault(),Ze=B.pointerId;try{O.setPointerCapture(B.pointerId)}catch{}O.classList.add("is-active"),mt(B);return}let _=B.target.closest("button[data-eva-fire]");if(_&&Ve===null){B.preventDefault(),Ve=B.pointerId;try{_.setPointerCapture(B.pointerId)}catch{}_.classList.add("is-firing"),i.onEvaFireHold?.(!0);return}let D=B.target.closest("button[data-fire]");if(D&&ee===null){B.preventDefault(),ee=B.pointerId,re=D.dataset.fire,D.setPointerCapture(B.pointerId),D.classList.add("is-firing"),i.onWeaponHold?.(re,!0);return}let Y=B.target.closest("button[data-roll]");!Y||lt!==null||(B.preventDefault(),lt=B.pointerId,Y.setPointerCapture(B.pointerId),i.onRollChange(Number(Y.dataset.roll)))}),n.addEventListener("pointermove",B=>{B.pointerId===Ze&&(B.preventDefault(),mt(B))});let It=B=>{if(B.pointerId===Ze&&pt(),B.pointerId===Ve&&(Ve=null,q?.classList.remove("is-firing"),i.onEvaFireHold?.(!1)),B.pointerId===ee){ee=null;let _=re;re=null,ie?.classList.remove("is-firing"),de?.classList.remove("is-firing"),_&&i.onWeaponHold?.(_,!1)}B.pointerId===lt&&(lt=null,i.onRollChange(0))};n.addEventListener("pointerup",It),n.addEventListener("pointercancel",It),n.addEventListener("click",B=>{let _=B.target.closest("button[data-sas]");if(_){_.blur();let X=_.dataset.sas,W=s?.sasMode;i.onSASChange(W===X?"off":X);return}let D=B.target.closest("button[data-warp]");if(D){D.blur(),i.onTimeWarpChange(Number(D.dataset.warp));return}let Y=B.target.closest("button[data-action]");if(!Y)return;Y.blur();let N=Y.dataset.action;if(N==="map")i.onOpenMap();else if(N==="hangar")i.onOpenHangar();else if(N==="mute")i.onToggleMute();else if(N==="pause")i.onPause();else if(N==="toggle-telemetry")t=!t,n.classList.toggle("telemetry-collapsed",t),E&&(E.innerHTML=t?xe("chevronDown",13):xe("chevronUp",13));else if(N==="interact")i.onInteract?.();else if(N==="eva-run")a=!a,H?.classList.toggle("is-active",a),H?.setAttribute("aria-pressed",String(a)),i.onEvaRunToggle?.(a);else if(N==="eva-jump")i.onEvaJump?.();else if(N==="eva-aim")o=!o,oe?.classList.toggle("is-active",o),oe?.setAttribute("aria-pressed",String(o)),i.onEvaAimZoom?.(o);else if(N==="toggle-dock")e=!e,e||pt(),n.classList.toggle("dock-collapsed",e),Pe.classList.toggle("hidden",e),fe.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),fe.innerHTML=e?`${xe("chevronUp",14)}<span>Show Controls</span>`:`${xe("chevronDown",14)}<span>Hide Controls</span>`;else if(N==="thr-toggle"){let X=s?.throttle??0;i.onThrottleChange(X>.05?0:1)}else if(N==="hyper")i.onToggleHyperSpeed();else if(N==="circularize")i.onAutopilot("circularize");else if(N==="brake")i.onBrake();else if(N==="land")s?.flightPhase==="deep_space"&&s.autopilotMode!=="descent"?i.onLowApproach():i.onAutopilot("descent");else if(N==="antigrav")i.onToggleAntiGravity();else if(N==="eva-weapon")i.onToggleEvaWeapon?.();else if(N==="camera"){let X=["chase","cockpit","orbit"],W=s?.cameraMode||"chase",Q=X[(X.indexOf(W)+1)%X.length];i.onCameraChange(Q)}});function Pt(B,_,D){let Y=(N,X)=>{X.visible?(N.style.opacity="1",N.style.transform=`translate3d(${(X.x*_).toFixed(1)}px, ${(X.y*D).toFixed(1)}px, 0)`):N.style.opacity="0"};Y(d,B.prograde),Y(p,B.retrograde),Y(v,B.target)}function ia(B){G.setAttribute("aria-label",B?"Unmute Audio":"Mute Audio"),G.innerHTML=B?xe("volumeX",16,"color:#94a3b8;"):xe("volume2",16)}function Bt(B){s=B,n.dataset.flightPhase=B.flightPhase;let _=B.interior?.mode,D=_==="walk",Y=_==="helm";n.classList.toggle("on-foot",!!B.eva||D),n.classList.toggle("walking",D),n.classList.toggle("eva",!!B.eva),n.classList.toggle("eva-unarmed",!!B.eva&&!B.eva.armed),n.classList.toggle("eva-aim",!!B.eva?.armed&&!!B.eva?.aimZoom),n.classList.toggle("eva-run",!!B.eva?.running);let N=D?B.interior.prompt:B.eva?.canBoard?{id:"board",label:"Board Ship",key:"F"}:null;if(ke.classList.toggle("hidden",!N),ke.classList.toggle("is-passive",!!N&&!N.key),N){let Ne=`${N.key?`<kbd class="key-badge">${N.key}</kbd><span class="tap-badge">TAP</span>`:""}<span>${Xe(N.label)}</span>`;ke.dataset.text!==Ne&&(ke.dataset.text=Ne,ke.innerHTML=Ne)}if(L&&(L.textContent=Y?"THRUST":"MOVE"),!B.eva&&(a||o)?(a=!1,o=!1,H?.classList.remove("is-active"),H?.setAttribute("aria-pressed","false"),oe?.classList.remove("is-active"),oe?.setAttribute("aria-pressed","false")):B.eva&&!B.eva.armed&&o&&(o=!1,oe?.classList.remove("is-active"),oe?.setAttribute("aria-pressed","false")),H?.classList.toggle("hidden",!B.eva),ae?.classList.toggle("hidden",!B.eva),oe?.classList.toggle("hidden",!B.eva?.armed),q?.classList.toggle("hidden",!B.eva?.armed),ve.classList.toggle("hidden",!Y||!!B.hyperSpeedActive),I.classList.toggle("hidden",!B.eva),B.eva&&(J?.classList.toggle("is-selected",!!B.eva.armed),J?.classList.toggle("is-unarmed",!B.eva.armed),se&&(se.textContent=B.eva.armed?"PLASMA PISTOL":"UNARMED")),ie?.classList.toggle("is-selected",B.selectedWeapon!=="plasma"),de?.classList.toggle("is-selected",B.selectedWeapon==="plasma"),Se.classList.toggle("hidden",!B.eva&&!D&&!Y),D)Se.textContent="WASD Move \xB7 Mouse Look \xB7 F Use station \xB7 Walk to the glowing console to take the helm";else if(Y)Se.textContent="V Change view \xB7 Mouse steer \xB7 W/S Thrust \xB7 Q/E Roll \xB7 Click/J Laser \xB7 RMB/K Plasma \xB7 F Stand up";else if(B.eva){let Ne=B.eva.mouseLocked?B.eva.armed?"Mouse aim \xB7 Esc release":"Mouse orbit \xB7 Esc release":B.eva.armed?"Click/drag aim":"Drag orbit view",rt=B.eva.canBoard?"F Board":"Return to ship";Se.textContent=B.eva.armed?`1 Unarm \xB7 WASD Walk \xB7 Shift Run \xB7 Space Jump \xB7 Click/J Fire \xB7 RMB Zoom \xB7 ${Ne} \xB7 ${rt} (${Math.round(B.eva.distanceM)} m)`:`1 Plasma Pistol \xB7 WASD Walk \xB7 Shift Run \xB7 Space Jump \xB7 ${Ne} \xB7 Wheel Zoom \xB7 ${rt} (${Math.round(B.eva.distanceM)} m)`}let X=Math.max(0,Math.min(1,B.hyperSpeedFactor));r.style.opacity=X>.02?String(X*.72):"0";let W=B.weaponFlashKind==="laser",Q=B.weaponFlashKind==="plasma",pe=B.eva?"#38e8ff":"#e2e8f0",ce=B.eva?"#67e8f9":"#f59e0b";l.setAttribute("stroke",W?"#ff4d4d":Q?"#a5f3fc":B.hyperSpeedActive?"#67e8f9":pe),l.setAttribute("stroke-opacity",W||Q?"0.98":B.hyperSpeedActive||B.eva?"0.88":"0.6"),c.setAttribute("stroke",W?"#ff4d4d":Q?"#a5f3fc":B.hyperSpeedActive?"#67e8f9":pe),h.setAttribute("fill",W?"#ff3333":Q?"#a5f3fc":B.hyperSpeedActive?"#38bdf8":ce),u.setAttribute("stroke",W?"#ff4d4d":Q?"#a5f3fc":B.hyperSpeedActive?"#38bdf8":ce),n.classList.toggle("reticle-flash",!!(W||Q)),m.textContent=B.targetBodyName,g.textContent=B.dominantBodyName;let Me=B.dominantBodyCategory==="star"?B.starClass==="BH"?"BLACK HOLE":B.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${B.starClass} STAR`:B.dominantBodyCategory.replace("_"," ").toUpperCase();x.textContent=`${B.systemName} \xB7 ${Me}`,C.textContent=B.eva?"ON FOOT":D?"ABOARD":$l[B.flightPhase]||B.flightPhase.toUpperCase(),C.className="telemetry-phase "+(B.flightPhase==="hyperdrive"?"phase-hyperdrive":B.flightPhase==="landed"?"phase-landed":B.flightPhase==="descent"||B.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let we=B.eva?{value:B.eva.speed.toFixed(1),unit:"m/s"}:Hl(B.speedMs);f.textContent=we.value,T.textContent=we.unit,y.classList.toggle("is-hyper",B.hyperSpeedActive);let Ae=B.eva?{value:B.eva.height.toFixed(1),unit:"m AGL"}:Nl(B.altitudeKm,B.terrainAltitudeM);P.textContent=Ae.value,w.textContent=Ae.unit,S.textContent=Hn(B.orbital.apoapsisKm),M.textContent=Hn(B.orbital.periapsisKm);let Oe=Math.round(B.verticalSpeedMs);R.textContent=`${Oe>=0?`+${Oe}`:Oe} m/s`,R.style.color=Oe<-25&&B.terrainAltitudeM<1e3?"#fbbf24":"",k.textContent=`ATM ${B.atmPressureAtm.toFixed(2)} bar`;let at=Math.round(B.hullTempC),$e=at>340;F.className=$e?"telemetry-heat-warn":"",F.innerHTML=$e?`${xe("flame",12)}HULL ${at}\xB0C`:`HULL ${at}\xB0C`;let Lt=Math.round(B.throttle*100);Ct.textContent=`${Lt}%`,document.activeElement!==et&&(et.value=String(Lt)),nt.textContent=B.throttle>.05?"Cut":"Full",Ye.forEach(Ne=>{Ne.classList.toggle("is-active",B.sasMode===Ne.dataset.sas)});let Be=B.hyperSpeedActive||B.flightPhase!=="landed"&&B.terrainAltitudeM>=8e3;_e.disabled=!Be,_e.title=Be?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",_e.classList.toggle("is-active",B.hyperSpeedActive),_e.classList.toggle("is-ready",!B.hyperSpeedActive&&Be),gt.textContent=B.hyperSpeedActive?"Hyper Active":"Hyper Speed",j&&(j.disabled=!Be,j.classList.toggle("is-active",B.hyperSpeedActive),j.classList.toggle("is-ready",!B.hyperSpeedActive&&Be)),je&&je.classList.toggle("is-active",B.autopilotMode==="circularize"),Kt.classList.toggle("is-active",B.autopilotMode==="brake"),Kt.disabled=B.flightPhase==="landed"||B.speedMs<.5;let ue=B.dominantBodyLandable&&B.flightPhase!=="landed";Vt.classList.toggle("hidden",!ue),Vt.classList.toggle("is-active",B.autopilotMode==="descent"),jt.textContent=B.autopilotMode==="descent"?"Landing Active":B.altitudeKm>28?"Descend & Land":"Auto-Land",Ke&&(Ke.setAttribute("aria-checked",String(B.antiGravityEnabled)),Ke.classList.toggle("is-active",B.antiGravityEnabled)),Zt.textContent=B.cameraMode==="chase"?"Chase":B.cameraMode==="cockpit"?"Interior":"Orbit Cam",Tt.forEach(Ne=>{Ne.classList.toggle("is-active",Number(Ne.dataset.warp)===B.timeWarp)})}function la(B){if(n.classList.toggle("hidden",!B),!B){if(pt(),Ve!==null&&(Ve=null,q?.classList.remove("is-firing"),i.onEvaFireHold?.(!1)),ee!==null){let _=re;ee=null,re=null,ie?.classList.remove("is-firing"),de?.classList.remove("is-firing"),_&&i.onWeaponHold?.(_,!1)}lt!==null&&(lt=null,i.onRollChange(0))}}return{element:n,updateTelemetry:Bt,updateNavMarkers:Pt,updateMute:ia,setVisible:la}}function Un(i){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
          ${xe("play",16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${xe("wrench",16,"color:#fbbf24;")}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${xe("globe",16,"color:#38bdf8;")}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${xe("refreshCw",16,"color:#94a3b8;")}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${xe("home",16)}
          Return to Title
        </button>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),o=e.querySelector('[data-role="speed"]'),s=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?i.onResume():h==="hangar"?i.onOpenHangar():h==="map"?i.onOpenMap():h==="new-system"?i.onNewSystem():h==="title"&&i.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,o.textContent=`${Math.round(l.speedMs)} m/s`,s.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var Wl=[{id:"interceptor",label:"Sirocco Interceptor",note:"Starfighter \xB7 Quad blasters"},{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Kl=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],jl=[{id:"bent_foils",label:"Bent Solar Foils",note:"Interceptor \xB7 Twin plasma"},{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],Yl=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Xl=[{id:"weapons_array",label:"Heavy Plasma Core",note:"+40 s Isp \xB7 Overcharge"},{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],Ql=Object.entries(lo);function qn(i){let e={...La},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
    <div class="hangar-caption">
      <div class="hangar-caption-title" data-role="caption-name"></div>
      <div class="hangar-caption-sub">
        <span class="desktop-only-hint">Drag viewport to inspect spacecraft \xB7 Scroll to zoom</span>
        <span class="touch-only-hint">Drag to rotate \xB7 Pinch to zoom</span>
      </div>
    </div>

    <aside aria-label="Ship Customization Hangar" class="hangar-drawer">
      <div class="hangar-header">
        <div>
          <h2 class="hangar-title">Spacecraft Hangar</h2>
          <p class="hangar-subtitle">Hardware changes update 3D airframe and flight physics live</p>
        </div>
        <div class="hangar-header-actions">
          <button type="button" data-action="reset" aria-label="Reset Ship to Default" title="Reset Default" class="icon-square-btn">
            ${xe("rotateCcw",16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${xe("x",16)}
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
  `;let a=t.querySelector('[data-role="caption-name"]'),o=t.querySelector("#ship-name-input"),s=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),v=t.querySelector('[data-group="utility"]');c.innerHTML=Ql.map(([y,f])=>`
    <button type="button" data-key="finish" data-val="${y}" aria-label="Select ${Xe(f.label)} Finish" title="${Xe(f.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${f.primaryHex};" data-swatch-check="${y}"></span>
      <span class="swatch-label">${Xe(f.label.split(" ")[0])}</span>
    </button>
  `).join("");let m=(y,f,T)=>{y.innerHTML=T.map(P=>`
      <button type="button" data-key="${f}" data-val="${P.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Xe(P.label)}</span>
        <span class="hangar-list-note">${Xe(P.note)}</span>
      </button>
    `).join("")},g=(y,f,T,P=!1)=>{y.innerHTML=T.map(w=>`
      <button type="button" data-key="${f}" data-val="${w.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Xe(w.label)}</div>
        <div class="hangar-tile-note ${P?"font-mono":""}">${Xe(w.note)}</div>
      </button>
    `).join("")};m(h,"hull",Wl),m(u,"engine",Kl),g(d,"wings",jl),g(p,"gear",Yl),g(v,"utility",Xl,!0),o.addEventListener("input",()=>{i.onChange({...e,name:o.value})}),t.addEventListener("click",y=>{let f=y.target.closest("button[data-action]");if(f){f.blur(),f.dataset.action==="reset"?i.onChange({...La}):f.dataset.action==="close"&&i.onClose();return}let T=y.target.closest("button[data-key][data-val]");if(T){let P=T.dataset.key,w=T.dataset.val;i.onChange({...e,[P]:w})}});function x(y){e={...y};let f=Na(y);a.textContent=y.name,document.activeElement!==o&&o.value!==y.name&&(o.value=y.name),s.textContent="\u221E",n.textContent=f.surfaceTWR.toFixed(2),r.textContent=`${f.dryMassTons} t`,l.textContent=`${f.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(T=>{let P=y[T.dataset.key]===T.dataset.val;T.classList.toggle("is-active",P)}),t.querySelectorAll("[data-swatch-check]").forEach(T=>{let P=y.finish===T.dataset.swatchCheck;T.innerHTML=P?xe("check",14):""})}function C(y){t.classList.toggle("hidden",!y)}return x(e),{element:t,update:x,setVisible:C}}var Zl={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Jl={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},Wn={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function Kn(i){let e="system",t="planet-1",a="all",o="4219",s={x:0,y:0,z:0},n="all",r=Ba(s),l=(r.find(f=>f.isBlackHole)||r[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function v(){return n==="exotic"?r.filter(f=>f.isBlackHole||f.isPulsar||f.spectralClass==="WD"||f.spectralClass==="RG"||f.spectralClass==="O"):n==="habitable"?r.filter(f=>f.hasHabitableWorld):r}function m(f,T,P){s={x:s.x+f,y:s.y+T,z:s.z+P},r=Ba(s),l=(r.find(S=>S.isBlackHole)||r[0]).id,g()}function g(){if(!c||!u)return;let f=c,T=h,P=r.find(z=>z.id===l)||r[0],w=v(),S=t==="star-prime",M=S?null:f.planets.find(z=>z.id===t)||f.planets[0],R=f.planets.filter(z=>z.parentId===null),k=Math.max(...R.map(z=>z.orbitRadius*(1+z.orbitEccentricity*.45)),735e3),F=a==="all"?f.planets:a==="planet"?f.planets.filter(z=>z.category==="planet"||z.category==="moon"):f.planets.filter(z=>z.category===a),G=e==="system"?`${Xe(f.star.classificationLabel)} \xB7 ${f.star.solarMasses} M\u2609 \xB7 ${f.planets.length} Bodies \xB7 ${f.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Xe(f.name)}`,E=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Xe(o)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${xe("refreshCw",14)}
            Random
          </button>
        `:`
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${xe("disc",14)}
            Jump to Black Hole
          </button>
        `,O="";if(e==="system"){let z=f.asteroidBelts.map(I=>{let J=34+I.innerRadiusKm/k*204,se=34+I.outerRadiusKm/k*204,ie=(J+se)*.5,de=Math.max(4,se-J);return`<circle cx="270" cy="270" r="${ie}" fill="none" stroke="${I.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${I.composition==="icy"?.14:.16}" stroke-width="${de}" stroke-dasharray="2 5" />`}).join(""),L="";f.star.isBlackHole?L=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:f.star.isPulsar?L=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:L=`
          <circle cx="270" cy="270" r="20" fill="${f.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${f.star.colorHex}" />
        `;let H=R.map((I,J)=>{let se=34+I.orbitRadius/k*204,ie=I.orbitEccentricity,de=se*Math.sqrt(Math.max(.15,1-ie*ie)),Se=se*ie,ke=I.category==="comet"?J*53%360:0,fe=ke*Math.PI/180,Pe=I.orbitPhase0+(I.category==="comet"?0:J*.62),et=Math.cos(Pe)*se-Se,Ct=Math.sin(Pe)*de,nt=270+et*Math.cos(fe)-Ct*Math.sin(fe),_e=270+et*Math.sin(fe)+Ct*Math.cos(fe),gt=t===I.id,je=T===I.id,Kt=f.planets.filter(Ve=>Ve.parentId===I.id),Vt=nt-270,jt=_e-270,Ke=Math.sqrt(Vt*Vt+jt*jt)||1,Zt=nt+Vt/Ke*22,Ye=_e+jt/Ke*22,Tt=I.biome==="gas_giant"||I.biome==="ringed_ice_giant"?8:I.category==="planet"?5.6:I.category==="dwarf_planet"?4.4:3.8,lt=270-Se*Math.cos(fe),ee=270-Se*Math.sin(fe),re=Kt.map((Ve,Ze)=>{let pt=nt+Math.cos(Ve.orbitPhase0+Ze)*16,mt=_e+Math.sin(Ve.orbitPhase0+Ze)*16,It=t===Ve.id;return`
                <g data-select-body="${Ve.id}" style="cursor:pointer;">
                  <circle cx="${nt}" cy="${_e}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${It?`<circle cx="${pt}" cy="${mt}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${pt}" cy="${mt}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${lt}" cy="${ee}" rx="${se}" ry="${de}" ${ke?`transform="rotate(${ke} ${lt} ${ee})"`:""} fill="none" stroke="${gt?"#f59e0b":I.category==="comet"?"#22d3ee":I.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${gt?.95:I.category==="comet"?.42:.65}" stroke-width="${gt?1.5:.9}" ${gt?"":`stroke-dasharray="${I.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${I.id}" style="cursor:pointer;">
                ${I.category==="comet"?`<line x1="${nt}" y1="${_e}" x2="${Zt}" y2="${Ye}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${I.rings.enabled?`<ellipse cx="${nt}" cy="${_e}" rx="12.5" ry="4.2" transform="rotate(-22 ${nt} ${_e})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${gt?`<circle cx="${nt}" cy="${_e}" r="${Tt+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${je?`<circle cx="${nt}" cy="${_e}" r="${Tt+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${nt}" cy="${_e}" r="${Tt}" fill="${Wn[I.biome]}" />
                <text x="${nt+Tt+5}" y="${_e+3.5}" fill="${gt?"#f8fafc":I.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Xe(I.name)}</text>
              </g>
              ${re}
            </g>
          `}).join(""),j=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([I,J])=>`
            <button type="button" data-body-filter="${I}" class="filter-pill-btn ${a===I?"is-active":""}">${J}</button>
          `).join(""),ae=F.map(I=>{let J=t===I.id,ie=T===I.id?'<span style="color:#38bdf8;">HERE</span>':I.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':I.category==="dwarf_planet"?"DWARF":I.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${I.id}" class="body-item-btn ${J?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${Wn[I.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${I.parentId?`\u21B3 ${Xe(I.name)}`:Xe(I.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ie}</span>
            </button>
          `}).join(""),oe="";S?oe=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Xe(f.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${f.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Xe(f.star.classificationLabel)}</div>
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
        `:M&&(oe=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Xe(M.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Jl[M.category]} \xB7 ${M.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Zl[M.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(M.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${M.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${M.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${M.cometTail?.enabled?`${Math.round(M.cometTail.tailLengthKm)} km Ion/Dust`:M.atmosphere.enabled?`${M.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${M.orbitEccentricity.toFixed(2)} \xB7 ${(M.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let q=S?"star-prime":M.id,ve=S?f.star.name:M.name;O=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${z}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${S?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${T==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${L}
              </g>
              ${H}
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
              <div class="map-filter-bar">${j}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${S?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${f.star.coronaColorHex};background-color:${f.star.isBlackHole?"#000000":f.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(f.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${f.star.isBlackHole?"BLACK HOLE":f.star.isPulsar?"PULSAR":`CLASS ${f.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${ae}</div>

              ${oe}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Xe(q)}" class="btn-primary-full">
                ${xe("orbit",16)}
                Transfer to ${Xe(ve)} Orbit
              </button>

              ${!S&&M?.landable?`<button type="button" data-action="approach" data-target="${Xe(M.id)}" class="btn-map-secondary">
                      ${xe("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Xe(q)}" class="btn-map-ghost">
                ${xe("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let z=r.find(q=>q.id===f.id||q.seed===f.seed),L="";if(z&&P&&z.id!==P.id){let ve=270+(z.galacticPosLy[0]-s.x*pa)*3.55,I=230+(z.galacticPosLy[2]-s.z*pa)*3.55,J=270+(P.galacticPosLy[0]-s.x*pa)*3.55,se=230+(P.galacticPosLy[2]-s.z*pa)*3.55;L=`<line x1="${ve}" y1="${I}" x2="${J}" y2="${se}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let H=r.map(q=>{let I=q.galacticPosLy[0]-s.x*pa,J=q.galacticPosLy[2]-s.z*pa,se=270+I*3.55,ie=230+J*3.55,de=P.id===q.id,Se=f.id===q.id||f.seed===q.seed,ke=!w.some(Pe=>Pe.id===q.id),fe="";if(q.isBlackHole)fe=`
              <ellipse cx="${se}" cy="${ie}" rx="12" ry="4.2" transform="rotate(-20 ${se} ${ie})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${se}" cy="${ie}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(q.isPulsar)fe=`
              <line x1="${se-8}" y1="${ie-10}" x2="${se+8}" y2="${ie+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${se}" cy="${ie}" r="4.8" fill="#d8f4ff" />
            `;else{let Pe=q.spectralClass==="RG"||q.spectralClass==="O"?6.2:4.6;fe=`
              <circle cx="${se}" cy="${ie}" r="9" fill="${q.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${se}" cy="${ie}" r="${Pe}" fill="${q.colorHex}" />
            `}return`
            <g data-select-star="${q.id}" style="cursor:pointer;" opacity="${ke?.22:1}">
              ${Se?`<circle cx="${se}" cy="${ie}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${de?`<circle cx="${se}" cy="${ie}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${fe}
              ${de||Se||q.isBlackHole||q.isPulsar?`<text x="${se+12}" y="${ie+3.5}" fill="${de?"#f8fafc":q.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Xe(q.name)}</text>`:""}
            </g>
          `}).join(""),j=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([q,ve])=>`
            <button type="button" data-galaxy-filter="${q}" class="filter-pill-btn ${n===q?"is-active":""}" style="font-size:10px;padding:2px 8px;">${ve}</button>
          `).join(""),ae=w.map(q=>{let ve=P.id===q.id,I=f.id===q.id||f.seed===q.seed,J=ys(f.galacticPosLy,q.galacticPosLy);return`
            <button type="button" data-select-star="${q.id}" class="star-list-btn ${ve?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${q.coronaColorHex};background-color:${q.isBlackHole?"#000000":q.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(q.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Xe(q.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${I?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${J.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),oe=ys(f.galacticPosLy,P.galacticPosLy);O=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(q=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${q}</span>
                    <button type="button" data-sector-axis="${q}" data-sector-delta="-1" aria-label="Decrease Sector ${q.toUpperCase()}" class="sector-step-btn">
                      ${xe("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${s[q]}</span>
                    <button type="button" data-sector-axis="${q}" data-sector-delta="1" aria-label="Increase Sector ${q.toUpperCase()}" class="sector-step-btn">
                      ${xe("chevronRight",14)}
                    </button>
                  </div>
                `).join("")}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${xe("compass",12,"color:#38bdf8;")}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${L}
              ${H}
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
                <div style="display:flex;align-items:center;gap:4px;">${j}</div>
              </div>

              <div class="star-list">${ae}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Xe(P.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${P.isBlackHole?"BLACK HOLE":P.isPulsar?"PULSAR":`CLASS ${P.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Xe(P.classificationLabel)} \xB7 Sector (${P.sector.x}, ${P.sector.y}, ${P.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${oe.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${P.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${P.planetCount} Planets \xB7 ${P.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${P.cometCount} Comets \xB7 ${P.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${xe("zap",16)}
                Engage Interstellar Hyperjump to ${Xe(P.name)}
              </button>

              ${P.isBlackHole||P.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${xe("globe",14,"color:#38bdf8;")}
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
              ${xe("orbit",14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${e==="galaxy"?"is-active":""}">
              ${xe("sparkles",14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${e==="system"?`${Xe(f.name)} System`:`Galactic Sector (${s.x}, ${s.y}, ${s.z})`}
            </h2>
            <div class="map-subheading">${G}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${E}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${xe("x",16)}
          </button>
        </div>
      </div>

      ${O}
    `}p.addEventListener("submit",f=>{let T=f.target.closest('[data-role="seed-form"]');if(!T)return;f.preventDefault();let P=T.querySelector("#system-seed-input"),w=parseInt(P?.value||"",10),S=Number.isFinite(w)&&w>0?w:Math.floor(1e3+Math.random()*89999);o=String(S),i.onGenerateSeed(S)}),p.addEventListener("input",f=>{f.target&&f.target.id==="system-seed-input"&&(o=f.target.value)}),p.addEventListener("click",f=>{let T=f.target.closest("button[data-tab]");if(T){e=T.dataset.tab,g();return}let P=f.target.closest("[data-select-body]");if(P){t=P.dataset.selectBody,i.onSelectTarget(t),g();return}let w=f.target.closest("button[data-body-filter]");if(w){if(a=w.dataset.bodyFilter,a!=="all"&&c){let G=a==="planet"?c.planets.filter(E=>E.category==="planet"||E.category==="moon"):c.planets.filter(E=>E.category===a);G.length>0&&!G.some(E=>E.id===t)&&(t=G[0].id,i.onSelectTarget(t))}g();return}let S=f.target.closest("[data-select-star]");if(S){l=S.dataset.selectStar,g();return}let M=f.target.closest("button[data-galaxy-filter]");if(M){n=M.dataset.galaxyFilter,g();return}let R=f.target.closest("button[data-sector-axis]");if(R){let G=R.dataset.sectorAxis,E=Number(R.dataset.sectorDelta);m(G==="x"?E:0,G==="y"?E:0,G==="z"?E:0);return}let k=f.target.closest("button[data-action]");if(!k)return;let F=k.dataset.action;if(F==="close")i.onClose();else if(F==="random-seed"){let G=Math.floor(1e3+Math.random()*89999);o=String(G),i.onGenerateSeed(G)}else if(F==="jump-bh"){let G=r.find(E=>E.isBlackHole)||Ba({x:0,y:0,z:0}).find(E=>E.isBlackHole);i.onJumpToStarSystem(G,!0),i.onClose()}else if(F==="home-sector")s={x:0,y:0,z:0},r=Ba(s),l=(r[1]||r[0]).id,g();else if(F==="transfer")i.onTransferToOrbit(k.dataset.target),i.onClose();else if(F==="approach")i.onApproachSurface(k.dataset.target),i.onClose();else if(F==="target-only")i.onSelectTarget(k.dataset.target),i.onClose();else if(F==="hyperjump-central"){let G=r.find(E=>E.id===l)||r[0];i.onJumpToStarSystem(G,G.isBlackHole||G.isPulsar),i.onClose()}else if(F==="hyperjump-exo"){let G=r.find(E=>E.id===l)||r[0];i.onJumpToStarSystem(G,!1),i.onClose()}});function x(f){c=f,o=String(f.seed),t!=="star-prime"&&!f.planets.some(T=>T.id===t)&&(t=f.planets[0]?.id||"star-prime"),u&&g()}function C(f){h=f}function y(f,T,P,w){u=f,d.classList.toggle("hidden",!f),f&&(T&&(c=T,o=String(T.seed)),P&&(h=P),t=w||h||"planet-1",g())}return{element:d,setSystem:x,setDominantBody:C,setVisible:y}}function jn(i){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
          ${xe("rocket",16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${xe("wrench",16,"color:#cbd5e1;")}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${xe("refreshCw",16,"color:#94a3b8;")}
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
      <div class="title-hints-touch">
        <span>Left Stick Move / Thrust</span>
        <span aria-hidden="true">\xB7</span>
        <span>Drag Screen Look / Steer</span>
        <span aria-hidden="true">\xB7</span>
        <span>Pinch Zoom</span>
        <span aria-hidden="true">\xB7</span>
        <span>Tap Prompts &amp; Action Buttons</span>
      </div>
      <div class="title-hints-cta">
        ${xe("compass",14,"color:#fbbf24;")}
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
    `}function o(s){e.classList.toggle("hidden",!s)}return{element:e,update:a,setVisible:o}}var Qn="aphelion_ship_config_v2",Yn=Math.floor(1+Math.random()*2147483646),ec={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function tc(){try{let i=window.localStorage.getItem(Qn);if(!i)return{...La};let e=JSON.parse(i);return{...La,...e}}catch{return{...La}}}function Xn(){let i=()=>{window.matchMedia?.("(pointer: coarse)")?.matches&&document.documentElement.classList.add("touch-device")};i(),window.matchMedia?.("(pointer: coarse)")?.addEventListener?.("change",i),window.addEventListener("pointerdown",S=>{S.pointerType==="touch"&&document.documentElement.classList.add("touch-device")},{passive:!0});let e=document.getElementById("app");if(!e)return;let t=document.createElement("div");t.className="space-canvas-container",t.dataset.testid="space-canvas-container",e.appendChild(t);let a="title",o="none",s=!1,n=ja(Yn),r=tc(),l={...ec},c=null;function h(){x.setVisible(a==="title"&&o==="none"),C.setVisible(a==="playing"&&o==="none"),y.setVisible(o==="hangar"),f.setVisible(o==="map",n,l.dominantBodyId,l.targetBodyId),T.setVisible(a==="paused"&&o==="none"),a==="paused"&&o==="none"&&T.update(l,n.name)}function u(S){a=S,document.body.dataset.state=S,c?.setGameState(S),h()}function d(S){o=S,c?.setOverlayView(S),h()}function p(S){r=S,y.update(S),c?.updateShipConfig(S);try{window.localStorage.setItem(Qn,JSON.stringify(S))}catch{}}function v(){let S=Math.floor(1e3+Math.random()*89999);c?.regenerateSystem(S)}function m(S){c?.regenerateSystem(S)}function g(){s=!s,c?.audio.setMuted(s),C.updateMute(s)}let x=jn({onStart:()=>u("playing"),onOpenHangar:()=>{u("playing"),d("hangar")},onNewSystem:v}),C=$n({onThrottleChange:S=>c?.setThrottle(S),onMoveInput:(S,M)=>c?.setMoveInput(S,M),onRollChange:S=>c?.setRollInput(S),onInteract:()=>c?.interactAction(),onEvaJump:()=>c?.jumpEvaAction(),onEvaRunToggle:S=>c?.setEvaRun(S),onEvaAimZoom:S=>c?.setEvaAimZoom(S),onEvaFireHold:S=>c?.setEvaFireHold(S),onSASChange:S=>c?.setSASMode(S),onCameraChange:S=>c?.setCameraMode(S),onTimeWarpChange:S=>c?.setTimeWarp(S),onAutopilot:S=>c?.engageAutopilot(S),onBrake:()=>c?.engageAutopilot("brake"),onLowApproach:()=>c?.initiateLowApproach(l.dominantBodyId),onToggleHyperSpeed:()=>c?.toggleHyperSpeed(),onToggleAntiGravity:()=>c?.toggleAntiGravity(),onToggleMute:g,onWeaponHold:(S,M)=>c?.setWeaponHold(S,M),onSelectWeapon:S=>c?.setSelectedWeapon(S),onToggleEvaWeapon:()=>c?.toggleEvaWeapon(),onOpenMap:()=>d("map"),onOpenHangar:()=>d("hangar"),onPause:()=>u("paused")}),y=qn({onChange:p,onClose:()=>d("none")}),f=Kn({onSelectTarget:S=>c?.setTargetBody(S),onTransferToOrbit:S=>c?.spawnAtPlanet(S,.34),onApproachSurface:S=>c?.initiateLowApproach(S),onJumpToStarSystem:(S,M)=>c?.jumpToStarSystem(S,M),onGenerateSeed:m,onClose:()=>d("none")}),T=Un({onResume:()=>u("playing"),onOpenHangar:()=>{u("playing"),d("hangar")},onOpenMap:()=>{u("playing"),d("map")},onNewSystem:()=>{v(),u("playing")},onReturnTitle:()=>u("title")});e.appendChild(x.element),e.appendChild(C.element),e.appendChild(y.element),e.appendChild(f.element),e.appendChild(T.element),x.update(n),y.update(r),f.setSystem(n),C.updateTelemetry(l),C.updateMute(s);let P=new URLSearchParams(window.location.search),w=P.get("autostart")==="1";c=new ss(t,Yn,r,{onTelemetry:S=>{l=S,C.updateTelemetry(S),f.setDominantBody(S.dominantBodyId),a==="paused"&&o==="none"&&T.update(S,n.name)},onNavMarkers:S=>{let M=t.clientWidth||window.innerWidth,R=t.clientHeight||window.innerHeight;C.updateNavMarkers(S,M,R)},onRequestOverlay:S=>d(S),onSystemChanged:S=>{n=S,x.update(S),f.setSystem(S)}}),P.get("debug")==="1"&&(window.__sj=c),w?(a="playing",document.body.dataset.state="playing",c.setGameState("playing")):document.body.dataset.state="title",h(),window.addEventListener("keydown",S=>{let M=S.target?.tagName;if(!(M==="INPUT"||M==="TEXTAREA")){if(a==="title"&&o==="none"){(S.code==="Enter"||S.code==="Space")&&(S.preventDefault(),u("playing"));return}if(S.code==="Escape"){S.preventDefault(),o!=="none"?d("none"):a==="playing"?u("paused"):a==="paused"&&u("playing");return}S.code==="KeyP"&&o==="none"?a==="playing"?u("paused"):a==="paused"&&u("playing"):S.code==="KeyH"&&a==="playing"?d(o==="hangar"?"none":"hangar"):S.code==="KeyN"&&a==="playing"?d(o==="map"?"none":"map"):S.code==="KeyM"&&a==="playing"&&g()}}),window.addEventListener("beforeunload",()=>{c?.dispose(),c=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Xn):Xn();})();
