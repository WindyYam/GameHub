(()=>{function He(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function dt(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function Eo(o){return o*o*o*(o*(o*6-15)+10)}function ht(o,e,t){return o+(e-o)*t}function Ha(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),n=Math.floor(t),r=o-s,l=e-i,c=t-n,h=Eo(r),u=Eo(l),d=Eo(c),p=dt(s,i,n,a),g=dt(s+1,i,n,a),f=dt(s,i+1,n,a),v=dt(s+1,i+1,n,a),T=dt(s,i,n+1,a),w=dt(s+1,i,n+1,a),y=dt(s,i+1,n+1,a),m=dt(s+1,i+1,n+1,a),M=ht(p,g,h),C=ht(f,v,h),b=ht(T,w,h),k=ht(y,m,h),S=ht(M,C,u),x=ht(b,k,u);return ht(S,x,d)*2-1}function ka(o,e,t,a,s,i=2.08,n=.5){let r=0,l=.5,c=1,h=0;for(let u=0;u<s;u++)r+=l*Ha(o*c,e*c,t*c,a+u*31),h+=l,c*=i,l*=n;return r/h}function Go(o,e,t,a,s){let i=0,n=.5,r=1,l=1,c=0;for(let h=0;h<s;h++){let u=Ha(o*r,e*r,t*r,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*l,l=Math.min(1,Math.max(0,d*1.8)),i+=d*n,c+=n,r*=2.12,n*=.48}return i/c*2-1}function yr(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,l=n===0?.32:.12,c=o*r,h=e*r,u=t*r,d=Math.floor(c),p=Math.floor(h),g=Math.floor(u);if(dt(d,p,g,a+911+n*137)<s*.65){let v=d+.36+.28*dt(d+3,p,g,a+17),T=p+.36+.28*dt(d,p+5,g,a+29),w=g+.36+.28*dt(d,p,g+7,a+43),y=c-v,m=h-T,M=u-w,C=Math.sqrt(y*y+m*m+M*M),b=.15+.09*dt(d,p,g,a+71);if(C<b*1.45){let k=C/b;if(k<1){let S=(k*k-1)*.9;i+=S*l}else{let S=(k-1)/.45,x=Math.sin((1-S)*Math.PI*.5);i+=x*x*.22*l}}}}return i}function br(o,e,t,a,s){let i=ka(o*1.3,e*1.3,t*1.3,a+611,2),n=ka(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=Go(o*2.6+i*.9,e*2.6+n*.9,t*2.6-i*.6,a+601,3),l=Math.max(0,(r-.05)/.95);return Math.pow(l,2+1.6*s)}function Mr(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,n=o*i,r=e*i,l=t*i,c=Math.floor(n),h=Math.floor(r),u=Math.floor(l),d=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)for(let f=-1;f<=1;f++){let v=c+f,T=h+g,w=u+p;if(dt(v,T,w,a+1301)>=s)continue;let y=v+.25+.5*dt(v+3,T,w,a+1307),m=T+.25+.5*dt(v,T+5,w,a+1311),M=w+.25+.5*dt(v,T,w+7,a+1313),C=Math.sqrt(y*y+m*m+M*M),b=Math.max(-1,Math.min(1,(o*y+e*m+t*M)/C)),k=Math.acos(b),S=.035+.02*dt(v,T,w,a+1319),x=k/S;if(x>=1)continue;let I=.35+.25*dt(v,T,w,a+1327),A=Math.pow(1-x,2.2)*I;x<.22&&(A-=I*.3*(1-x/.22)),d+=A}return d}var Do=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function xr(o,e,t,a){let s=ka(o*37,e*37,t*37,a+433,3)*.018,i=e*.8-t*.6+s,n=o*.8+e*.36+t*.48-s*.7,r=o*.6-e*.48-t*.64+s*.4,l=0;for(let c=0;c<Do.length;c++){let h=Do[c],u=h[0],d=Ha(i*u,n*u,r*u,a+577+c*31);l+=(.32-Math.sqrt(d*d+.001))*h[1]}return l}function la(o,e,t=6,a,s){let[i,n,r]=o,l=e.seed,c=ka(i*1.9,n*1.9,r*1.9,l+11,4),h=Go(i*4.8,n*4.8,r*4.8,l+101,5),u=Go(i*26,n*26,r*26,l+307,2)*.11,d=a??1,p=s??(t>5?1:0),g=yr(i,n,r,l,e.craterDensity),f=Math.max(0,Math.min(1,(c+.18)*1.3)),v=e.ridgeSharpness??.5,T=Math.max(0,Math.min(1,(c+.05)*2.2)),w=br(i,n,r,l,v)*T*(.34+.3*v),y=Mr(i,n,r,l,e.volcanoDensity??.15*v),m=c*.58+h*(.34+.28*v)*f+g+u*(.45+.55*f)+w+y,M=Math.min(1,Math.max(0,(m-(e.hasOcean?e.oceanLevel:-.25))*5)),C=d>0?xr(i,n,r,l)*d:0,b=C*(.6+.4*M),k=m+b,S=p>0?ka(i*21500,n*21500,r*21500,l+709,3)*13e-5*p:0,x=k+S,I=x,A=!1;e.hasOcean&&x<e.oceanLevel&&(A=!0,x=e.oceanLevel);let L=Math.abs(n),B=Math.max(0,Math.min(1,(L-.72+c*.08)*5)),F,E,V;if(A){let _=Math.max(0,e.oceanLevel-(c*.58+h*.34*f)),H=Math.exp(-_*8);F=e.oceanColor[0]+H*.06,E=e.oceanColor[1]+H*.19,V=e.oceanColor[2]+H*.18}else{let _=e.hasOcean?(x-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(x+.62)/1.4,H=Math.max(0,Math.min(1,_));if(H<.32){let $=H/.32;F=ht(e.lowColor[0],e.midColor[0],$),E=ht(e.lowColor[1],e.midColor[1],$),V=ht(e.lowColor[2],e.midColor[2],$)}else if(H<.7){let $=(H-.32)/.38;F=ht(e.midColor[0],e.highColor[0],$),E=ht(e.midColor[1],e.highColor[1],$),V=ht(e.midColor[2],e.highColor[2],$)}else{let $=(H-.7)/.3;F=ht(e.highColor[0],e.peakColor[0],$),E=ht(e.highColor[1],e.peakColor[1],$),V=ht(e.highColor[2],e.peakColor[2],$)}let ae=.78+.36*Math.max(0,Math.min(1,.5+b*3.8))+.14*Ha(i*110,n*165,r*110,l+521);F*=ae,E*=ae,V*=ae}return B>.01&&e.hasOcean&&(F=ht(F,.86,B*.85),E=ht(E,.91,B*.85),V=ht(V,.96,B*.85)),{features:g+y,relief:C,regionalHeight:k,elevationKm:x*e.maxElevation,normalized:x,rawNormalized:I,color:[Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,E)),Math.max(0,Math.min(1,V))],isOcean:A}}var Ls=`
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
    ${Do.map(([o,e],t)=>`{
      float n = terrainNoise(p * ${o}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var Ft=120,_o=4219,Fs=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],Es=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],Gs=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],zo={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function Ds(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function Vo(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function Jt(o){let e=Ds(o.x,o.y,o.z,901),t=He(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let n=0;n<i;n++){let r,l,c;if(a&&n===0)l=_o,r="G",c="Eridani-122";else if(a&&n===1)l=88401,r="BH",c="Gargantua-X1";else if(a&&n===2)l=77319,r="NS",c="Vela Pulsar-7";else if(a&&n===3)l=55210,r="O",c="Rigel Hyperion";else if(a&&n===4)l=66104,r="WD",c="Sirius-B Remnant";else if(a&&n===5)l=33928,r="RG",c="Antares-904";else{l=Ds(o.x,o.y,o.z,n*31+101);let b=t();b<.08?r="BH":b<.14?r="NS":b<.21?r="WD":b<.28?r="RG":b<.36?r="O":b<.45?r="B":b<.55?r="A":b<.67?r="F":b<.8?r="G":b<.91?r="K":r="M";let k=Math.floor(100+t()*899);r==="BH"?c=`${Es[Math.floor(t()*Es.length)]}-${k%99}`:r==="NS"?c=`${Gs[Math.floor(t()*Gs.length)]}-${k%99}`:c=`${Fs[Math.floor(t()*Fs.length)]}-${k}`}let h=n/i*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(Ft*.44),d=Math.cos(h)*u,p=Math.sin(h)*u,g=a&&n===0?0:(t()-.5)*(Ft*.28),f=[o.x*Ft+d,o.y*Ft+g,o.z*Ft+p],v=zo[r],T=v.massRange[0]+t()*(v.massRange[1]-v.massRange[0]),w=r==="BH"?5:r==="NS"?4:6+n%3,y=2+n%2,m=2,M=r==="WD"?1:2,C=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${n}`,seed:l,name:c,sector:{...o},galacticPosLy:f,spectralClass:r,classificationLabel:v.label,colorHex:v.colorHex,coronaColorHex:v.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:w,dwarfCount:y,cometCount:m,asteroidBeltCount:M,hasHabitableWorld:C,solarMasses:Number(T.toFixed(2))})}return s}function $a(){return Jt({x:0,y:0,z:0})[0]}var _s=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],No=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],Oo=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],Ho=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],$o=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function Aa(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function wr(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function Ra(o){return o*2.399963229728653%(Math.PI*2)}function zs(o,e){let t=Math.cos(e),a=Math.sin(e);return[o[0]*t+o[2]*a,o[1],-o[0]*a+o[2]*t]}function ba(o){let e=null,t;typeof o=="number"?(t=o,t===_o&&(e=$a())):(e=o,t=o.seed);let a=He(t),s,i,n,r,l;if(e)s=e.spectralClass,i=e.name,n={...e.sector},r=[...e.galacticPosLy],l=e.id;else{let S=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=S[Math.floor(a()*S.length)];let x=_s[Math.floor(a()*_s.length)],I=Math.floor(100+a()*899);i=`${x}-${I}`,n={x:0,y:0,z:0},r=[0,0,0],l=`sys-seed-${t}`}let c=zo[s],h=s==="BH",u=s==="NS",d=c.radiusRange[0]+a()*(c.radiusRange[1]-c.radiusRange[0]),p=126e5*c.muMult,g=e?.solarMasses??Number((c.massRange[0]+a()*(c.massRange[1]-c.massRange[0])).toFixed(2)),f=h?d*9.8:u?d*9.5:d*3.6,v={name:h?`${i} Singularity`:u?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:c.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:f,mu:p,colorHex:c.colorHex,coronaColorHex:c.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(c.tempRange[0]+a()*(c.tempRange[1]-c.tempRange[0])),solarMasses:g,luminosity:c.luminosity},T=wr(s),w=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],y=[.22,.55,.69,.41,.64,.85,.34,1.12],m=[];for(let S=0;S<T.length;S++){let x=T[S],I=No[S%No.length],A=I[Math.floor(a()*I.length)],L=`planet-${S}`,B=975+a()*325,F=8.6+a()*2.4;x==="volcanic"?(B=775+a()*188,F=7.4+a()*1.8):x==="terrestrial"?(B=1350+a()*275,F=9.81):x==="ocean_archipelago"?(B=1200+a()*238,F=9.2):x==="emerald_jungle"?(B=1450+a()*275,F=10.6):x==="arid_canyon"?(B=1025+a()*225,F=6.4+a()*1.4):x==="gas_giant"?(B=3200+a()*600,F=22.5):x==="ringed_ice_giant"?(B=2650+a()*475,F=16.4):x==="cryogenic"?(B=1050+a()*262,F=7.8+a()*1.5):x==="barren_crater"&&(B=850+a()*200,F=4.6+a()*1.1);let E=F/1e3*B*B,V=w[S]*(.96+a()*.08),_=S===1?.012:.018+a()*.045,H=(a()-.5)*.5,X=Ra(m.length),ae=S===1?.55:y[S]+(a()-.5)*.08,$=Math.sqrt(v.mu/V),ue=2*Math.PI*V/$,N=Math.max(B*9.5,V*.068),de=Aa(x,a,B,t+(S+1)*7919),Te={enabled:x==="gas_giant"||x==="ringed_ice_giant"||x==="emerald_jungle"&&a()>.3||x==="cryogenic"&&a()>.4,innerRadius:x==="ringed_ice_giant"?1.35:1.44,outerRadius:x==="gas_giant"?2.65:x==="ringed_ice_giant"?2.45:2.05,tiltRad:x==="gas_giant"?.36:x==="ringed_ice_giant"?.48:.24,colorInner:x==="gas_giant"?"#e2caa3":x==="ringed_ice_giant"?"#92dcff":x==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:x==="gas_giant"?"#8c7254":x==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:x==="gas_giant"?.82:x==="ringed_ice_giant"?.76:.48};if(m.push({id:L,name:A,category:"planet",biome:x,landable:de.landable,radius:B,mu:E,surfaceGravity:F,soiRadius:N,orbitRadius:V,orbitEccentricity:_,orbitInclination:H,orbitNodeAngle:X,orbitPhase0:ae,orbitalSpeed:$,orbitalPeriod:ue,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:de.atmosphere,rings:Te,terrain:de.terrain}),S===1||x==="gas_giant"||x==="ringed_ice_giant"){let Ie=m.length,Ge=No[5],Je=Ge[Ie%Ge.length],Be=S===1?"barren_crater":x==="gas_giant"?"volcanic":"cryogenic",nt=S===1?385+a()*80:525+a()*120,Tt=Be==="barren_crater"?2.2:4.1,wt=Tt/1e3*nt*nt,G=S===1?B*4.2:B*3.9,Ae=Math.sqrt(E/G),fe=2*Math.PI*G/Ae,Ze=Aa(Be,a,nt,t+Ie*13001);m.push({id:`moon-${L}`,name:Je,category:"moon",biome:Be,landable:!0,radius:nt,mu:wt,surfaceGravity:Tt,soiRadius:nt*4.8,orbitRadius:G,orbitEccentricity:.015,orbitInclination:(Ie%2===0?1:-1)*(.12+a()*.08),orbitNodeAngle:Ra(Ie),orbitPhase0:S===1?2.05:1.15,orbitalSpeed:Ae,orbitalPeriod:fe,rotationPeriod:fe,axialTilt:.05,parentId:L,atmosphere:Ze.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:Ze.terrain})}}let M=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&M.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let C=2;for(let S=0;S<C;S++){let x=$o[(Math.floor(a()*$o.length)+S*3)%$o.length],I=70+a()*55,A=.85+a()*.7,L=A/1e3*I*I,B=226500+S*14400+(a()-.5)*5400,F=Math.sqrt(v.mu/B),E=2*Math.PI*B/F,V=Aa("metallic_asteroid",a,I,t+(S+1)*31337);m.push({id:`asteroid-${S}`,name:x,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:I,mu:L,surfaceGravity:A,soiRadius:Math.max(I*14,1800),orbitRadius:B,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.36,orbitNodeAngle:Ra(m.length),orbitPhase0:.45+S*2.4+a()*.4,orbitalSpeed:F,orbitalPeriod:E,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:V.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:V.terrain})}let b=e?.dwarfCount??2;for(let S=0;S<b;S++){let x=Oo[(Math.floor(a()*Oo.length)+S*2)%Oo.length],I=240+a()*120,A=1.4+a()*.9,L=A/1e3*I*I,B=624e3+S*72e3+a()*24e3,F=Math.sqrt(v.mu/B),E=2*Math.PI*B/F,V=Aa("dwarf_ice",a,I,t+(S+1)*44221);m.push({id:`dwarf-${S}`,name:x,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:I,mu:L,surfaceGravity:A,soiRadius:Math.max(I*11,3750),orbitRadius:B,orbitEccentricity:.13+a()*.12,orbitInclination:(S%2===0?1:-1)*(.2+a()*.14),orbitNodeAngle:Ra(m.length),orbitPhase0:.8+S*2.1+a()*.4,orbitalSpeed:F,orbitalPeriod:E,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:V.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:V.terrain})}let k=e?.cometCount??2;for(let S=0;S<k;S++){let x=Ho[(Math.floor(a()*Ho.length)+S*3)%Ho.length],I=80+a()*35,A=.72+a()*.35,L=A/1e3*I*I,B=312e3+S*126e3+a()*36e3,F=.52+a()*.14,E=Math.sqrt(v.mu/B),V=2*Math.PI*B/E,_=Aa("comet_nucleus",a,I,t+(S+1)*65537);m.push({id:`comet-${S}`,name:x,category:"comet",biome:"comet_nucleus",landable:!0,radius:I,mu:L,surfaceGravity:A,soiRadius:Math.max(I*16,2200),orbitRadius:B,orbitEccentricity:F,orbitInclination:(S%2===0?1:-1)*(.18+a()*.14),orbitNodeAngle:Ra(m.length),orbitPhase0:S===0?.38:2.35+a()*.6,orbitalSpeed:E,orbitalPeriod:V,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:_.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:_.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:S===0?"#4be0ff":"#74c6ff",dustColorHex:S===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:l,name:i,sector:n,galacticPosLy:r,star:v,planets:m,asteroidBelts:M}}function ut(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),n=o.orbitEccentricity,r=i+n*Math.sin(i);for(let C=0;C<8;C++){let b=r-n*Math.sin(r)-i,k=1-n*Math.cos(r);r-=b/Math.max(1e-6,k)}let l=Math.cos(r),c=Math.sin(r),h=o.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-n*n)),d=h*(l-n),p=u*c,g=Math.cos(o.orbitInclination),f=Math.sin(o.orbitInclination),v=o.orbitNodeAngle??0,T=a/Math.max(1e-6,1-n*l),w=-h*c*T,y=u*l*T,m=zs([d,p*f,p*g],v),M=zs([w,y*f,y*g],v);if(o.parentId){let C=e.find(b=>b.id===o.parentId);if(C){let b=ut(C,e,t);for(let k=0;k<3;k++)m[k]+=b.position[k],M[k]+=b.velocity[k]}}return{position:m,velocity:M}}function ca(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),n=Math.cos(s*.5),r=Math.sin(a*.5),l=Math.cos(a*.5);return[-i*r,n*r,i*l,n*l]}function Vs(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],n=e[0],r=e[1],l=e[2],c=2*(a*l-s*r),h=2*(s*n-t*l),u=2*(t*r-a*n);return[n+i*c+(a*u-s*h),r+i*h+(s*c-t*u),l+i*u+(t*h-a*c)]}function _t(o,e,t){return Vs(ca(o,e),t)}function Et(o,e,t){let a=ca(o,e);return Vs([-a[0],-a[1],-a[2],a[3]],t)}var ea={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},Sr={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},Cr={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},Pr={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},Tr={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},kr={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},Ua={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function ha(o){let e=Sr[o.hull],t=Cr[o.engine],a=Pr[o.wings],s=Tr[o.gear],i=kr[o.utility],n=e.dryMass+t.mass+a.mass+s.mass+i.mass,r=e.fuelCap+i.fuelBonus,l=n+r,c=t.isp+i.ispBonus,h=9.80665,u=c*h*Math.log(l/n),d=t.thrustKN/(l*h);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:c,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Re(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function je(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function ze(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function pe(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function It(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function it(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function ve(o){let e=Re(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function ta(o,e,t){let a=null,s=null,i=null;for(let n of e.planets){let r=ut(n,e.planets,t),l=Re(je(o,r.position)),c={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:l};(!i||l<i.distanceKm)&&(i=c),l<=n.soiRadius&&(n.parentId?(!a||l<a.distanceKm)&&(a=c):(!s||l<s.distanceKm)&&(s=c))}return a||s||i}function Ns(o,e,t,a){let s=Math.max(1e-6,Re(o)),i=Re(e),r=.5*(i*i)-t/s,l=it(o,e),c=Re(l),h=it(e,l),u=[h[0]/t-o[0]/s,h[1]/t-o[1]/s,h[2]/t-o[2]/s],d=Re(u),p=r>=0||d>=.999,g=Math.abs(r)>1e-9?-t/(2*r):1e9,f=c*c/t,v=f/(1+d),T=p?1/0:f/Math.max(1e-5,1-d),w=v-a,y=p?1/0:T-a,m=!p&&g>0?2*Math.PI*Math.sqrt(g*g*g/t):1/0,M=Math.sqrt(2*t/s)*1e3,C=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:g,eccentricity:d,apoapsisKm:y,periapsisKm:w,orbitalPeriodS:m,speedMs:i*1e3,escapeSpeedMs:M,circularSpeedMs:C,isEscaping:p}}function qa(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function Ia(o,e,t=6){let a=la(e,o.terrain,t);return o.radius+a.elevationKm}function Ut(o,e){let t=ve(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=ve(it(a,t)),i=it(t,s),n=Math.min(18e-5,.008/o.radius),r=Ia(o,t,7),l=ve(ze(t,pe(s,n))),c=ve(ze(t,pe(i,n))),h=Ia(o,l,7),u=Ia(o,c,7),d=pe(t,r),p=pe(l,h),g=pe(c,u),f=je(p,d),v=je(g,d),T=ve(it(f,v));It(T,t)<0&&(T=pe(T,-1));let w=Math.max(-1,Math.min(1,It(T,t))),y=Math.acos(w)*180/Math.PI;return{normal:T,slopeDeg:y,surfaceRadiusKm:r}}function Os(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function Hs(o,e){return!o&&e>=4}function $s(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function Wa(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,n=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,n*.75)}}function Us(o,e,t,a=.36){let s=ut(o,e,t),i=o.radius*(1+a),n=ve(pe(s.position,-1)),l=ve(it([0,1,0],n)),c=ve([n[0]*.62+l[0]*.72+0,.26,n[2]*.62+l[2]*.72]),h=ve(it([0,1,0],c)),u=Math.sqrt(o.mu/i),d=ze(s.position,pe(c,i)),p=ze(s.velocity,pe(h,u));return{position:d,velocity:p,forward:h,up:c}}function qs(o,e,t){let a=ut(o,e,t),s=ve(pe(a.position,-1)),i=ve(it([0,1,0],s)),n=ve([s[0]*.15+i[0]*.99,s[1]*.15+i[1]*.99,s[2]*.15+i[2]*.99]),r=o.radius*4,l=ze(a.position,pe(n,r)),c=null,h=1/0;for(let w of e){if(w.id===o.id||w.category!=="planet")continue;let y=Re(je(ut(w,e,t).position,a.position));y<h&&(h=y,c=w)}let u=ve(je(a.position,l)),d=u;if(c){let w=ut(c,e,t).position,y=ve(je(w,l));d=ve(ze(pe(u,.72),pe(y,.28)))}let p=ve(it([0,1,0],n)),g=Math.sqrt(o.mu/r),f=ze(a.velocity,pe(p,g)),v=[0,1,0],T=ve(je(v,pe(d,It(v,d))));return{position:l,velocity:f,forward:d,up:T,secondaryId:c?c.id:null}}function Ws(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=ve([a*.85,s,a*.52]),n=ve(it([0,1,0],i)),r=Math.sqrt(o.mu/e),l=ve(pe(i,-1)),c=ve(it(l,it([0,1,0],l))),h=ve([l[0]+c[0]*.08,l[1]+c[1]*.08,l[2]+c[2]*.08]),u=ve(it(h,it([0,1,0],h)));return{position:pe(i,e),velocity:pe(n,r),forward:h,up:u}}function bt(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function Ks(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),n=Math.min(i,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),l=Math.min(700,s*3.4),c=a<l,h=1-bt(s,l,a),u=a<s,d=a<n,p=1-bt(i,s,a),g=1-bt(r,n,a),f=1-bt(2.6,7.5,a),v=1-bt(2.2,6.5,a),T=1-bt(1,3.2,a),w=1-bt(.06,.18,a),y=1-bt(5.5,14,a),m=1-bt(4,10.5,a),M=1-bt(.08,.22,a);return{macroActive:c,macroWeight:h,mesoActive:u,microActive:d,mesoWeight:p,microWeight:g,rockFade:v,treeFade:f,shadowFade:T,grassFade:w,farTreeFade:y,farRockFade:m,farGrassFade:M}}function js(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-bt(.29,.48,t)}function zt(o){return Math.max(0,Math.min(1,o))}function pt(o,e,t){return o+(e-o)*t}function Ka(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),l=Math.max(.06,Math.min(3.8,r)),c=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-bt(.18,.92,l),u=bt(1.15,2.85,l),[d,p,g]=s,[f,v,T]=i,w=pt(.56,.14,h)*pt(1,1.24,u),y=[zt(pt(d*.42,d*.54+f*.18,u)*w),zt(pt(p*.58,p*.76+v*.14,u)*w),zt(pt(g*.92,g*.82+T*.16,u)*w)],m=pt(.86,.42,h)*pt(1,1.18,u),M=[zt(pt(d*.62,d*.55+f*.34,u)*m),zt(pt(p*.82,p*.78+v*.24,u)*m),zt(pt(g*.98,g*.72+T*.22,u)*m)],C=pt(.16,.54,u)+h*.18,b=pt(.95,.68,h)*pt(1,1.15,u),k=[zt(pt(d*.86+.12,f*1.05,C)*b),zt(pt(p*.92+.14,v*.98,C)*b),zt(pt(g*.98+.16,T*.86,C)*b)],S=pt(pt(4.6,7.6,h),2.1,u),x=zt(pt(.98,.44,h)+u*.02),I=zt(h*.62),A=Math.max(.28,Math.min(2.6,.45+l*.72)),L=Math.max(.14,Math.min(2.4,.24+l*.68)),B=Math.max(.25,Math.min(1.65,.52+l*.36));return{opticalDepth:l,thicknessClass:c,zenithColor:y,midSkyColor:M,horizonColor:k,horizonPower:S,zenithSkyOpacity:x,dayStarVisibilityMax:I,limbDensity:A,aerialHazeScale:L,sunsetStrength:B}}function Ys(o,e,t,a,s){if(a<=0||e>=a)return 1;let i=Math.max(0,e),n=Math.sqrt(1-(t/(t+i))**2),r=bt(-.21,-.025,o+n*.68);return 1-(1-bt(.15,1,i/a))*r*(1-s)}var Ar=500;function Qs(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(Ar,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function Ba(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),n=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,n-Math.max(3.4,(n-s)*.34)),topAlt:n}}function Xs(o,e,t,a,s){let i=s?s.baseAlt:5.2,n=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var O=globalThis.THREE,Gt=`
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
`;function Uo(o){let e=o.atmosphere,t=Ka(e.enabled,e.surfacePressureAtm,e.height,o.radius,e.rayleighColor,e.mieColor);return{uPlanetRadius:{value:o.radius},uAtmoHeight:{value:e.enabled?e.height:0},uScaleHeight:{value:e.scaleHeight},uOpticalDepth:{value:t.opticalDepth},uSunsetStrength:{value:t.sunsetStrength},uAtmoZenithCol:{value:new O.Vector3(...t.zenithColor)},uAtmoHorizonCol:{value:new O.Vector3(...t.horizonColor)},uRayleighColor:{value:new O.Vector3(...e.rayleighColor)},uMieColor:{value:new O.Vector3(...e.mieColor)}}}var qo=`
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
`,Zs=`
  const vec3 swellA = vec3(21.0, 9.0, -7.0);
  const vec3 swellB = vec3(17.0, -12.0, -24.0);
  vec2 swellPhase(vec3 p) {
    return 6.283185 * vec2(dot(p, swellA), dot(p, swellB)) - uTime * vec2(1.21, 1.39) + uSeed;
  }
  float seaIce(float latitude, float elevation) {
    if (uBiome == 6 || uBiome == 1) return 0.0;
    return smoothstep(0.76, 0.91, abs(latitude) + (elevation - 0.15) * 0.14);
  }
`;function ei(o,e){let t=Ba(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel),a=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:o.biome==="metallic_asteroid"?12:11;return new O.ShaderMaterial({uniforms:{uSunDir:{value:new O.Vector3(1,0,0)},uSunColor:{value:new O.Color(16774370)},uPlanetCenter:{value:new O.Vector3},uPatchOrigin:{value:new O.Vector3},uPatchWorldOrigin:{value:new O.Vector3},...Uo(o),uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uTerrainSeed:{value:o.terrain.seed>>>0},uRidgeSharpness:{value:o.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new O.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new O.Vector3(...o.terrain.lowColor)},uMidColor:{value:new O.Vector3(...o.terrain.midColor)},uHighColor:{value:new O.Vector3(...o.terrain.highColor)},uPeakColor:{value:new O.Vector3(...o.terrain.peakColor)},uRoughnessBase:{value:o.terrain.roughnessBase},uCoreColor:{value:new O.Vector3(...o.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:o.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new O.Vector3(0,1,0)},uDiscardUAxis:{value:new O.Vector3(1,0,0)},uDiscardVAxis:{value:new O.Vector3(0,0,1)},uDiscardCenterUV:{value:new O.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new O.Vector3(...e.detailMeans.grass)},uRockMean:{value:new O.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new O.Vector3(...e.detailMeans.soil)},uSandMean:{value:new O.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new O.Matrix3},uInvBodyMat:{value:new O.Matrix3}},vertexShader:`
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
        ${Zs}
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${Gt}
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
      ${qo}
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

      ${Gt}
      ${Ls}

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

      ${Zs}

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
    `,toneMapped:!1})}function ti(o){return new O.ShaderMaterial({uniforms:{uPlanetCenter:{value:new O.Vector3},uSunDir:{value:new O.Vector3(1,0,0)},...Uo(o)},vertexShader:`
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

      ${Gt}
      ${qo}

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
    `,transparent:!0,depthWrite:!1,side:O.BackSide,blending:O.CustomBlending,blendEquation:O.AddEquation,blendSrc:O.OneFactor,blendDst:O.OneMinusSrcAlphaFactor,toneMapped:!1})}function ai(o,e){let t=Ba(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new O.ShaderMaterial({uniforms:{uSunDir:{value:new O.Vector3(1,0,0)},uPlanetCenter:{value:new O.Vector3},...Uo(o),uCloudNoise:{value:e.cloudNoise},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new O.Vector3(...o.atmosphere.cloudTint)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uCloudBaseAlt:{value:t.baseAlt},uCloudTopAlt:{value:t.topAlt},uInvBodyMat:{value:new O.Matrix3}},vertexShader:`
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

      ${Gt}

      ${qo}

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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,toneMapped:!1})}function Wo(o){return new O.ShaderMaterial({uniforms:{uSunDir:{value:new O.Vector3(1,0,0)},uPlanetCenter:{value:new O.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new O.Color(o.rings.colorInner)},uColorOuter:{value:new O.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity},uPass:{value:0}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,toneMapped:!1})}function ja(o){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new O.Color(o.colorHex)},uCoronaColor:{value:new O.Color(o.coronaColorHex)}},vertexShader:`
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

      ${Gt}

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
    `,toneMapped:!1})}function Ya(o,e=4.75){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uHalfSize:{value:e},uCoreColor:{value:new O.Color(o.colorHex)},uCoronaColor:{value:new O.Color(o.coronaColorHex)}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,blending:O.AdditiveBlending,toneMapped:!1})}function oi(o,e,t){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:t*2.4},uThrottle:{value:0},uPressure:{value:0},uHyper:{value:0},uAmount:{value:0},uLength:{value:1},uEngineCore:{value:new O.Color(o)},uEngineOuter:{value:new O.Color(e)},uCoreColor:{value:new O.Color(o)},uOuterColor:{value:new O.Color(e)}},vertexShader:`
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
      ${Gt}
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
    `,transparent:!0,depthWrite:!1,blending:O.AdditiveBlending,toneMapped:!1})}function Js(o){let e=Math.max(1e3,Math.min(4e4,o))/100,t=n=>Math.max(0,Math.min(255,n)),a,s,i;return e<=66?(a=255,s=99.4708025861*Math.log(e)-161.1195681661,i=e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307):(a=329.698727446*Math.pow(e-60,-.1332047592),s=288.1221695283*Math.pow(e-60,-.0755148492),i=255),[t(a)/255,t(s)/255,t(i)/255]}var Rr=26e3;function Ir(o){let e=Math.max(0,Math.min(1,Math.log10(1+Math.max(0,o))/Math.log10(1+Rr)));return 1800+18e3*Math.pow(e,.9)}function si(o,e){let t=Ir(e),a=Math.max(1200,t*.55);return o.uniforms.uCoreColor.value.setRGB(...Js(t),O.SRGBColorSpace),o.uniforms.uOuterColor.value.setRGB(...Js(a),O.SRGBColorSpace),t}function ii(){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function ri(){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function ni(){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,side:O.BackSide,blending:O.AdditiveBlending,toneMapped:!1})}function li(){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function ci(){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:O.AdditiveBlending,toneMapped:!1})}function hi(){return new O.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function di(){return new O.ShaderMaterial({uniforms:{uTravel:{value:0},uLength:{value:0},uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function ui(o){let e=o.radius*1.48,t=o.radius*5.8;return new O.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new O.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new O.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function pi(o){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new O.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new O.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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

      ${Gt}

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
    `,transparent:!0,depthWrite:!1,blending:O.AdditiveBlending,toneMapped:!1})}function Ko(o){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new O.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}function mi(o){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new O.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.FrontSide,blending:O.AdditiveBlending,toneMapped:!1})}function jo(o,e=.78){return new O.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new O.Color(o)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:O.DoubleSide,blending:O.AdditiveBlending,toneMapped:!1})}var mt=globalThis.THREE;function Br(o){let e=new mt.InstancedBufferGeometry,t=new mt.PlaneGeometry;e.setIndex(t.index),e.setAttribute("position",t.attributes.position),e.instanceCount=o;let a=new mt.InstancedBufferAttribute(new Float32Array(o*4),4),s=new mt.InstancedBufferAttribute(new Float32Array(o*3),3),i=new mt.InstancedBufferAttribute(new Float32Array(o*3),3),n=["#65eeff","#52bdff","#7a92ff","#ac80ff","#ffc481","#defaff"].map(r=>new mt.Color(r));for(let r=0;r<o;r++){let l=Math.random()**3,c=.014+.105*Math.random()**1.35,h=.65+.65*Math.random()+.38*l;a.setXYZW(r,r*2.399963,c,Math.random(),h),s.setXYZ(r,42e-5+81e-5*l,(.42+.85*Math.random())*h,.38+.62*l);let u=Math.random(),d=n[u<.28?0:u<.52?1:u<.7?2:u<.82?3:u<.87?4:5];i.setXYZ(r,d.r,d.g,d.b)}return e.setAttribute("aPath",a),e.setAttribute("aStyle",s),e.setAttribute("aTint",i),e}function Lr(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,n=-.0135+s*.0255;o.push(new mt.Vector2(i,n))}let t=new mt.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Qa=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;travel=0;jumpBurst=0;constructor(){this.group=new mt.Group,this.group.visible=!1;let e=new mt.CylinderGeometry(.036,.125,.46,64,12,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=ni(),this.outerTunnelMesh=new mt.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new mt.CylinderGeometry(.017,.056,.38,64,12,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=ri(),this.innerTunnelMesh=new mt.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=Lr();this.bowShockMat=li(),this.bowShockMesh=new mt.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new mt.PlaneGeometry(.145,.145);this.apertureMat=ci(),this.apertureMesh=new mt.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new mt.PlaneGeometry(.088,.088);this.shockwaveMat=hi(),this.shockwaveMesh=new mt.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=Br(420);this.spearMat=di(),this.spearsMesh=new mt.Mesh(n,this.spearMat),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!i||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=Wa(t,this.jumpBurst);this.travel+=a*(.18+1.24*t**1.4+.85*this.jumpBurst),this.outerTunnelMat.uniforms.uTime.value=this.travel,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=this.travel,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let l=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(l),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let c=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(c),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let h=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(h)}else this.shockwaveMesh.visible=!1;this.spearMat.uniforms.uTravel.value=this.travel,this.spearMat.uniforms.uLength.value=.004+r.spearLengthScale*.128,this.spearMat.uniforms.uOpacity.value=Math.min(1,t**.85*.9+this.jumpBurst*.62),this.spearMat.uniforms.uBurst.value=this.jumpBurst}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var vt=globalThis.THREE,Vt=640,Fr=1/120,Yo=4.5,Za=[.004,.008,.012,.018,.026,.04,.065,.1,.2],fi=Vt+1+Za.length,Er=`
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
`,Gr=`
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
`,aa=new vt.Vector3,Qo=new vt.Vector3,La=new vt.Vector3,gi=new vt.Vector3,Dr=new vt.Vector3,Xo=new vt.Vector3,vi=new vt.Vector3,Xa=new vt.Vector3,Ja=class{group=new vt.Group;geometry=new vt.BufferGeometry;samplesKm=new Float64Array(Vt*3);sampleTimeS=new Float64Array(Vt);sampleDrive=new Float32Array(Vt);start=0;count=0;lastEmitS=-1/0;wasEmitting=!1;constructor(e){for(let[s,i]of[["position",3],["aData",4],["aDrive",1]]){let n=new vt.BufferAttribute(new Float32Array(fi*2*i),i);this.geometry.setAttribute(s,n.setUsage(vt.DynamicDrawUsage))}let t=[];for(let s=0;s<(fi-1)*2;s+=2)t.push(s,s+1,s+2,s+1,s+3,s+2);this.geometry.setIndex(t),this.material=new vt.ShaderMaterial({uniforms:{uTime:{value:0},uPhase:{value:e*2.4}},vertexShader:Er,fragmentShader:Gr,transparent:!0,depthWrite:!1,side:vt.DoubleSide,forceSinglePass:!0,blending:vt.AdditiveBlending,toneMapped:!1});let a=new vt.Mesh(this.geometry,this.material);a.frustumCulled=!1,a.renderOrder=805,this.group.add(a),this.clear()}clear(){this.start=0,this.count=0,this.lastEmitS=-1/0,this.wasEmitting=!1,this.geometry.setDrawRange(0,0),this.group.visible=!1}shift(e,t,a){if(!(e===0&&t===0&&a===0))for(let s=0;s<this.count;s++){let i=(this.start+s)%Vt*3;this.samplesKm[i]+=e,this.samplesKm[i+1]+=t,this.samplesKm[i+2]+=a}}emit(e,t,a){let s=(this.start+this.count)%Vt;this.count<Vt?this.count++:this.start=(this.start+1)%Vt,this.samplesKm.set(e,s*3),this.sampleTimeS[s]=t,this.sampleDrive[s]=a,this.lastEmitS=t}putPair(e,t,a,s,i,n){let r=Math.max(.0022,t.distanceTo(n)*.026)*(1+.7*(1-s)),{position:l,aData:c,aDrive:h}=this.geometry.attributes;for(let u=0;u<2;u++){let d=e*2+u,p=u===0?r:-r;Xa.copy(t).addScaledVector(gi,p),l.setXYZ(d,Xa.x,Xa.y,Xa.z),c.setXYZW(d,p,r,a,s),h.setX(d,i)}}update({nowS:e,shipPosKm:t,emitPosKm:a,emitting:s,drive:i,cameraPos:n,visible:r,frameShiftKm:l}){for(s&&!this.wasEmitting&&this.clear(),this.wasEmitting=s,l&&this.shift(...l),s&&e-this.lastEmitS>=Fr&&this.emit(a,e,i);this.count&&e-this.sampleTimeS[this.start]>Yo;)this.start=(this.start+1)%Vt,this.count--;if(this.group.visible=!1,!r||!this.count)return;let c=(this.start+this.count-1)%Vt;if(s?aa.fromArray(a):aa.fromArray(this.samplesKm,c*3),La.fromArray(this.samplesKm,this.start*3).sub(aa),La.lengthSq()<1e-20)return;La.normalize(),Xo.fromArray(t),aa.sub(Xo),gi.crossVectors(La,Dr.subVectors(n,aa)).normalize();let h=s?1:1-(e-this.lastEmitS)/Yo,u=s?i:this.sampleDrive[c];this.putPair(0,aa,0,h,u,n);let d=1,p=0,g=0;for(let f=this.count-1;f>=0;f--){let v=(this.start+f)%Vt;Qo.fromArray(this.samplesKm,v*3).sub(Xo);let T=Qo.distanceTo(aa);if(T<=g)continue;let w=1-(e-this.sampleTimeS[v])/Yo;for(;p<Za.length&&Za[p]<T;){let y=Za[p++];y<=g||(vi.copy(aa).addScaledVector(La,y),this.putPair(d++,vi,y,vt.MathUtils.lerp(h,w,y/T),vt.MathUtils.lerp(u,this.sampleDrive[v],y/T),n))}this.putPair(d++,Qo,T,w,this.sampleDrive[v],n),g=T}this.material.uniforms.uTime.value=e,this.geometry.setDrawRange(0,(d-1)*6);for(let f of Object.values(this.geometry.attributes))f.needsUpdate=!0;this.group.visible=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};var Mt=globalThis.THREE,Zo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,_r=`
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
`,zr=`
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
`,Vr=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,eo=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new Mt.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new Mt.Mesh(new Mt.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new Mt.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new Mt.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new Mt.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:Zo,fragmentShader:_r}),this.blurMat=new Mt.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new Mt.Vector2}},vertexShader:Zo,fragmentShader:zr}),this.compMat=new Mt.ShaderMaterial({...i,blending:Mt.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:Zo,fragmentShader:Vr})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:Mt.LinearFilter,magFilter:Mt.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new Mt.FramebufferTexture(this.width,this.height),this.halfA=new Mt.WebGLRenderTarget(s,i,a),this.halfB=new Mt.WebGLRenderTarget(s,i,a),this.quarterA=new Mt.WebGLRenderTarget(n,r,a),this.quarterB=new Mt.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var yt=globalThis.THREE,Nr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Or=`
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
`,to=class{constructor(e){this.renderer=e,this.camera=new yt.OrthographicCamera(-1,1,1,-1,0,1),this.material=new yt.ShaderMaterial({uniforms:{uSun:{value:new yt.Vector2},uAspect:{value:1},uIntensity:{value:0},uTime:{value:0},uRot:{value:.2},uSize:{value:.1},uColor:{value:new yt.Color(1,.95,.85)}},vertexShader:Nr,fragmentShader:Or,depthTest:!1,depthWrite:!1,transparent:!0,blending:yt.AdditiveBlending,toneMapped:!1}),this.quad=new yt.Mesh(new yt.PlaneGeometry(2,2),this.material),this.quad.frustumCulled=!1,this.scene=new yt.Scene,this.scene.add(this.quad),this.intensity=0,this._size=new yt.Vector2,this._initProbes()}_initProbes(){let e=this.renderer.getContext();this.gl=e&&typeof e.createQuery=="function"?e:null,this.depthClear=1,this.probeScene=new yt.Scene,this.probeMat=new yt.MeshBasicMaterial({colorWrite:!1,depthWrite:!1,depthTest:!0}),this.probeGeo=new yt.SphereGeometry(1,8,6),this.probes=[];for(let t=0;t<5;t++){let a=new yt.Mesh(this.probeGeo,this.probeMat);a.frustumCulled=!1,a.visible=!1,this.probeScene.add(a),this.probes.push({mesh:a,query:this.gl?this.gl.createQuery():null,pending:!1,clear:1})}this._pDir=new yt.Vector3,this._pRight=new yt.Vector3,this._pUp=new yt.Vector3,this._pTmp=new yt.Vector3,this._pNdc=new yt.Vector3}sampleOcclusion(e,t,a){let s=this.gl;if(!s)return;let i=e.position,n=this._pDir.copy(t).sub(i),r=n.length();if(r<1e-6)return;n.multiplyScalar(1/r),e.updateMatrixWorld();let l=this._pRight.setFromMatrixColumn(e.matrixWorld,0),c=this._pUp.setFromMatrixColumn(e.matrixWorld,1),h=a,u=Math.max(h*.12,r*.004),d=h*.7,p=[[0,0],[1,0],[-1,0],[0,1],[0,-1]],g=this.renderer,f=g.autoClear,v=g.getRenderTarget();g.autoClear=!1,g.setRenderTarget(null);for(let w=0;w<this.probes.length;w++){let y=this.probes[w];y.pending&&y.query&&s.getQueryParameter(y.query,s.QUERY_RESULT_AVAILABLE)&&(y.clear=s.getQueryParameter(y.query,s.QUERY_RESULT)?1:0,y.pending=!1);let[m,M]=p[w];if(y.mesh.position.copy(t).addScaledVector(n,-1.02*h).addScaledVector(l,m*d).addScaledVector(c,M*d),y.mesh.scale.setScalar(u),y.mesh.updateMatrixWorld(),this._pNdc.copy(y.mesh.position).project(e),!(this._pNdc.z<1&&Math.abs(this._pNdc.x)<.98&&Math.abs(this._pNdc.y)<.98)){y.clear=1;continue}if(!(y.pending||!y.query)){for(let b of this.probes)b.mesh.visible=!1;y.mesh.visible=!0,s.beginQuery(s.ANY_SAMPLES_PASSED,y.query),g.render(this.probeScene,e),s.endQuery(s.ANY_SAMPLES_PASSED),y.mesh.visible=!1,y.pending=!0}}g.setRenderTarget(v),g.autoClear=f;let T=0;for(let w of this.probes)T+=w.clear;this.depthClear=T/this.probes.length}update({ndcX:e,ndcY:t,intensity:a,size:s,color:i,time:n}){let r=this.material.uniforms;this.renderer.getDrawingBufferSize(this._size);let l=this._size.x/Math.max(1,this._size.y);r.uAspect.value=l,r.uSun.value.set(e*l,t),r.uRot.value=.2+e*.12,r.uSize.value=Math.min(.6,Math.max(0,s)),r.uColor.value.copy(i),r.uTime.value=n,this.intensity=a,r.uIntensity.value=a}render(){if(this.intensity<.003)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!1,e.setRenderTarget(null),e.render(this.scene,this.camera),e.setRenderTarget(t),e.autoClear=a}dispose(){if(this.gl)for(let e of this.probes)e.query&&this.gl.deleteQuery(e.query);this.probeMat.dispose(),this.probeGeo.dispose(),this.material.dispose(),this.quad.geometry.dispose()}};var me=globalThis.THREE,ao=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new me.Group,this.group.rotation.z=.16;let t=new me.SphereGeometry(e.radius,64,48),a=new me.MeshBasicMaterial({color:0,toneMapped:!1}),s=new me.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new me.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=ui(e),this.diskMesh=new me.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new me.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new me.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,l=new me.PlaneGeometry(r,r);this.lensMat=pi(e),this.lensBillboard=new me.Mesh(l,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=Ko("#66c8ff");let c=e.radius*10.5,h=new me.CylinderGeometry(e.radius*1.15,e.radius*.16,c,28,1,!0);h.translate(0,e.radius*1.05+c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new me.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new me.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},oo=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new me.Group,this.coreMat=ja(e);let t=new me.Mesh(new me.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=Ya(e,9),this.coronaMesh=new me.Mesh(new me.PlaneGeometry(e.radius*18,e.radius*18),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new me.Group;let a=new me.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=Ko("#4ae4ff");let s=e.radius*18,i=new me.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new me.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new me.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.lookAt(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},so=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new me.Vector3(0,1,0);antiSun=new me.Vector3;constructor(e,t){this.group=new me.Group,this.tailPivot=new me.Group,this.group.add(this.tailPivot),this.comaMat=mi(t.ionColorHex);let a=new me.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new me.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new me.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let n=i.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=jo(t.ionColorHex,.92),this.ionMesh=new me.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new me.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);r.translate(0,s*.34,0);let l=r.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,1-l.getY(d));this.ionCoreMesh=new me.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let c=s*.82,h=new me.CylinderGeometry(e*8.2,e*1.5,c,24,1,!0);h.translate(0,c*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=jo(t.dustColorHex,.76),this.dustMesh=new me.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};function Hr(o){o.computeVertexNormals();let e=o.attributes.position,t=o.attributes.normal,a=i=>`${e.getX(i).toFixed(5)},${e.getY(i).toFixed(5)},${e.getZ(i).toFixed(5)}`,s=new Map;for(let i=0;i<e.count;i++){let n=a(i),r=s.get(n);r||(r=[0,0,0],s.set(n,r)),r[0]+=t.getX(i),r[1]+=t.getY(i),r[2]+=t.getZ(i)}for(let i=0;i<e.count;i++){let n=s.get(a(i)),r=Math.hypot(n[0],n[1],n[2])||1;t.setXYZ(i,n[0]/r,n[1]/r,n[2]/r)}t.needsUpdate=!0}var io=class{group;instanced;angularRate;constructor(e,t=!1,a=null){this.group=new me.Group;let s=He(e.seed),i=new me.IcosahedronGeometry(1,2),n=i.attributes.position;for(let f=0;f<n.count;f++){let v=n.getX(f),T=n.getY(f),w=n.getZ(f),y=.72+.44*Math.abs(Math.sin(v*4.3+T*3.1)*Math.cos(w*5.2));n.setXYZ(f,v*y,T*y*.78,w*y)}let r=i.attributes.uv;for(let f=0;f<r.count;f++)r.setXY(f,r.getX(f)*2.5,r.getY(f)*2.5);Hr(i);let l=e.composition==="metallic",c=new me.MeshStandardMaterial({color:16777215,map:a?.rockAlbedo??null,normalMap:a?.rockNormal??null,normalScale:new me.Vector2(1.3,1.3),roughnessMap:a?.terrainDetailRoughness??null,roughness:e.composition==="icy"?.46:l?.5:.88,metalness:l?.3:e.composition==="icy"?.08:.12,envMapIntensity:.45}),h=t?Math.min(200,e.count):e.count;this.instanced=new me.InstancedMesh(i,c,h),this.instanced.frustumCulled=!1;let u=new me.Object3D,d=new me.Color,p=e.outerRadiusKm-e.innerRadiusKm;for(let f=0;f<h;f++){let v=s()*Math.PI*2,T=e.innerRadiusKm+s()*p,w=(s()-.5)*e.thicknessKm;u.position.set(Math.cos(v)*T,w,Math.sin(v)*T),u.rotation.set(s()*Math.PI*2,s()*Math.PI*2,s()*Math.PI*2);let y=260+Math.pow(s(),2.6)*850;u.scale.set(y*(.75+s()*.55),y*(.55+s()*.45),y*(.75+s()*.55)),u.updateMatrix(),this.instanced.setMatrixAt(f,u.matrix);let m=.55+s()*.45;e.composition==="icy"?d.setRGB(.68*m,.82*m,.96*m):e.composition==="metallic"?d.setRGB(.64*m,.62*m,.58*m):d.setRGB(.56*m,.48*m,.42*m),this.instanced.setColorAt(f,d)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let g=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,g)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},ro=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),n=new me.Color,r=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],p=u.galacticPosLy[1]-e.galacticPosLy[1],g=u.galacticPosLy[2]-e.galacticPosLy[2],f=Math.sqrt(d*d+p*p+g*g)||1;s[h*3]=d/f*r,s[h*3+1]=p/f*r,s[h*3+2]=g/f*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),i[h*3]=n.r,i[h*3+1]=n.g,i[h*3+2]=n.b}let l=new me.BufferGeometry;if(l.setAttribute("position",new me.BufferAttribute(s,3)),l.setAttribute("color",new me.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new me.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let c=new me.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:me.AdditiveBlending});this.points=new me.Points(l,c),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var z=globalThis.THREE;function ie(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function $r(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new z.Vector3(i,0,0),uAxis:new z.Vector3(0,0,-i),vAxis:new z.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new z.Vector3(0,i,0),uAxis:new z.Vector3(1,0,0),vAxis:new z.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new z.Vector3(0,0,s),uAxis:new z.Vector3(s,0,0),vAxis:new z.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function*yi(o,e){let t=o.category==="asteroid",a=!e&&o.category==="planet",s=a?o.landable?288:128:t&&!e?320:96,i=a?o.landable?192:88:t&&!e?160:64,n=new z.SphereGeometry(o.radius,s,i);yield;let r=n.attributes.position,l=new Float32Array(r.count),c=new Float32Array(r.count);for(let d=0;d<r.count;d++){let p=r.getX(d),g=r.getY(d),f=r.getZ(d),v=Math.sqrt(p*p+g*g+f*f)||1,T=p/v,w=g/v,y=f/v,m=la([T,w,y],o.terrain,5),M=o.radius+m.elevationKm;r.setXYZ(d,T*M,w*M,y*M),l[d]=m.rawNormalized,c[d]=m.features,(d&255)===255&&(yield)}n.setAttribute("aRawElev",new z.BufferAttribute(l,1)),n.setAttribute("aFeatures",new z.BufferAttribute(c,1)),yield,n.computeVertexNormals();let h=n.attributes.normal,u=s+1;for(let d=0;d<=i;d++){let p=d*u,g=p+s,f=h.getX(p)+h.getX(g),v=h.getY(p)+h.getY(g),T=h.getZ(p)+h.getZ(g),w=Math.sqrt(f*f+v*v+T*T)||1;h.setXYZ(p,f/w,v/w,T/w),h.setXYZ(g,f/w,v/w,T/w)}return h.needsUpdate=!0,n}function bi(o,e=1/0){do{let t=o.next();if(t.done)return t.value}while(performance.now()<e);return null}var Mi=.042,xi=.054,wi=.0048;function Jo(o,e){let t=o.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function oa(o,e,t,a,s,i,n,r){let l=a.getX(s),c=a.getY(s),h=a.getZ(s),u=a.getX(i)-l,d=a.getY(i)-c,p=a.getZ(i)-h,g=a.getX(n)-l,f=a.getY(n)-c,v=a.getZ(n)-h,T=e*v-t*f,w=t*g-o*v,y=o*f-e*g,m=u*T+d*w+p*y;if(Math.abs(m)<1e-12)return!1;let M=1/m,C=-l,b=-c,k=-h,S=(C*T+b*w+k*y)*M,x=b*p-k*d,I=k*u-C*p,A=C*d-b*u,L=(o*x+e*I+t*A)*M,B=1-S-L,F=(g*x+f*I+v*A)*M;if(F<=0)return!1;let E=Math.min(B,S,L);return E>r.minB&&(r.minB=E,r.t=F,r.i0=s,r.i1=i,r.i2=n,r.w0=B,r.w1=S,r.w2=L),E>=-1e-4}function Ai(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,i=o.attributes.aFeatures,{i0:n,i1:r,i2:l,w0:c,w1:h,w2:u,t:d}=e;t.r=d;let p=o.attributes.aParent;p&&(t.parentOffset=p.getW(n)*c+p.getW(r)*h+p.getW(l)*u),t.rawElev=a.getX(n)*c+a.getX(r)*h+a.getX(l)*u,t.features=i.getX(n)*c+i.getX(r)*h+i.getX(l)*u;let g=s.getX(n)*c+s.getX(r)*h+s.getX(l)*u,f=s.getY(n)*c+s.getY(r)*h+s.getY(l)*u,v=s.getZ(n)*c+s.getZ(r)*h+s.getZ(l)*u,T=Math.sqrt(g*g+f*f+v*v)||1;t.nx=g/T,t.ny=f/T,t.nz=v/T}function Ur(o,e,t,a,s){let{widthSegments:i,heightSegments:n}=o.parameters,r=o.attributes.position,l=Math.acos(Math.max(-1,Math.min(1,t))),c=Math.atan2(a,-e);c<0&&(c+=Math.PI*2);let h=(Math.floor(c/(Math.PI*2)*i)%i+i)%i,u=Math.max(0,Math.min(n-1,Math.floor(l/Math.PI*n))),d=i+1,p={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},g=!1;if(u<=1||u>=n-2){let f=Math.max(0,u-1),v=Math.min(n-1,u+1);for(let T=f;T<=v&&!g;T++)for(let w=0;w<i;w++){let y=T*d+w,m=y+1,M=y+d,C=M+1;if(oa(e,t,a,r,m,y,C,p)||oa(e,t,a,r,y,M,C,p)){g=!0;break}}}else{let f=[0,-1,1];for(let v=0;v<3&&!g;v++){let T=u+f[v];if(!(T<0||T>=n))for(let w=0;w<3;w++){let y=(h+f[w]+i)%i,m=T*d+y,M=m+1,C=m+d,b=C+1;if(oa(e,t,a,r,M,m,b,p)||oa(e,t,a,r,m,C,b,p)){g=!0;break}}}}return isFinite(p.minB)?(Ai(o,p,s),!0):!1}function Si(o,e,t,a,s,i){let n=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/n,l=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/n,c=((r-e.centerU)/e.spanUv+.5)*e.gridSize,h=((l-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(c))),p=Math.max(0,Math.min(u-1,Math.floor(h))),g=o.attributes.position,f=u+1,v={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},T=!1,w=[0,-1,1];for(let y=0;y<3&&!T;y++){let m=p+w[y];if(!(m<0||m>=u))for(let M=0;M<3;M++){let C=d+w[M];if(C<0||C>=u)continue;let b=m*f+C,k=b+1,S=b+f,x=S+1;if((C+m&1)===0?oa(t,a,s,g,b,k,S,v)||oa(t,a,s,g,k,x,S,v):oa(t,a,s,g,b,k,x,v)||oa(t,a,s,g,b,x,S,v)){T=!0;break}}}return isFinite(v.minB)?(Ai(o,v,i),!0):!1}function Fa(o){let e=o.map(c=>c.index?c.toNonIndexed():c),t=0;for(let c of e)t+=c.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let c of e){c.attributes.normal||c.computeVertexNormals();let h=c.attributes.position,u=c.attributes.normal,d=c.attributes.uv,p=c.attributes.color;for(let g=0;g<h.count;g++){let f=(r+g)*3,v=(r+g)*2;a[f]=h.getX(g),a[f+1]=h.getY(g),a[f+2]=h.getZ(g),s[f]=u.getX(g),s[f+1]=u.getY(g),s[f+2]=u.getZ(g),d?(i[v]=d.getX(g),i[v+1]=d.getY(g)):(i[v]=.5,i[v+1]=.5),p?(n[f]=p.getX(g),n[f+1]=p.getY(g),n[f+2]=p.getZ(g)):(n[f]=1,n[f+1]=1,n[f+2]=1)}r+=h.count,c.dispose()}let l=new z.BufferGeometry;return l.setAttribute("position",new z.BufferAttribute(a,3)),l.setAttribute("normal",new z.BufferAttribute(s,3)),l.setAttribute("uv",new z.BufferAttribute(i,2)),l.setAttribute("color",new z.BufferAttribute(n,3)),l}function Ci(o,e,t,a,s){let i=new z.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let l=0;l<n.count;l++){let h=n.getY(l)/Math.max(.001,e),u=-t*h*h,d=Math.abs(n.getX(l))*.14;n.setZ(l,u+d);let p=a+(s-a)*h;r[l*3]=p,r[l*3+1]=p,r[l*3+2]=p}return i.setAttribute("color",new z.BufferAttribute(r,3)),i}function Pi(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new z.Vector3;for(let n=0;n<a.count;n++)i.set(a.getX(n),a.getY(n)-e,a.getZ(n)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0}function qr(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let s=new z.ConeGeometry(.3,1.05,6);s.translate(0,.52,0);let i=new z.ConeGeometry(.2,.68,5);i.rotateZ(.26),i.translate(.16,.32,.08);let n=new z.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),Fa([s,i,n])}let e=[];if(o==="emerald_jungle"){let s=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],i=0;for(let r of s){for(let l=0;l<r.count;l++){let c=i+l/r.count*Math.PI*2,h=Ci(r.w,r.len,r.droop,r.aoB,r.aoT);h.rotateX(r.tilt),h.rotateY(c),h.translate(0,r.y,0),e.push(h)}i+=.52}let n=Fa(e);return Pi(n,.66,.45),n}let t=He(378);for(let s=0;s<36;s++){let i=s/36,n=(1-i*.82)*(.52+t()*.18),r=Ci(n*.88,n,.018,.68+i*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-i*.78+t()*.2),r.rotateY(s*2.39996),r.translate(0,.29+i*.63,0),e.push(r)}let a=Fa(e);return Pi(a,.24,.85),a}var Wr=4;function Kr(o,e){let t=He(o+4e3+e*97),a=[],s=1+Math.floor(t()*3),i=0;for(let c=0;c<s;c++){let h=.5+t()*.95,u=.11+t()*.2,d=4+Math.floor(t()*4),p=new z.ConeGeometry(u,h,d,1+Math.floor(t()*2));p.translate(0,h*.5,0),p.scale(.7+t()*.6,1,.7+t()*.6),p.rotateZ((t()-.5)*.5),p.rotateX((t()-.5)*.5),p.rotateY(t()*Math.PI*2),p.translate((t()-.5)*.5,0,(t()-.5)*.5),i=Math.max(i,h),a.push(p)}let n=Fa(a),r=n.attributes.position,l=n.attributes.color;for(let c=0;c<r.count;c++){let h=Math.max(.45,Math.min(1,.55+.45*r.getY(c)/Math.max(.001,i)));l.setXYZ(c,h,h,h)}return l.needsUpdate=!0,n}function Ti(o){return o==="emerald_jungle"?.75:o==="terrestrial"?.46:o==="ocean_archipelago"?.36:.14}function no(o,e,t,a,s){o.setRGB(e[0]*(.82+t*.26),e[1]*(.82+a*.26),e[2]*(.82+s*.26))}function jr(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new z.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,n=new Float32Array(s.count*3);for(let r=0;r<s.count;r++){let l=s.getY(r),c=Math.max(0,Math.min(1,l));s.setZ(r,c*c*.16),i.setXYZ(r,0,1,0);let h=.46+.58*c;n[r*3]=h,n[r*3+1]=h,n[r*3+2]=h*.94}a.setAttribute("color",new z.BufferAttribute(n,3)),a.rotateY(t),o.push(a)}return Fa(o)}function es(o){let e=new z.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new z.InstancedBufferAttribute(t,2)),e}function ts(o,e,t,a,s,i){let n={...e,uPropFade:{value:0},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=`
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
        `)},n}function lo(o,e,t,a){let s={...e,uPropFade:{value:0},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=`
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
        `)},s}function ki(o,e,t,a,s,i){let n={...a,uTime:{value:0},uSunDir:{value:new z.Vector3(0,1,0)},uPropFade:{value:0},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},r={value:e},l={value:new z.Color(t)};return o.onBeforeCompile=c=>{Object.assign(c.uniforms,n),c.uniforms.uSwayAmp=r,c.uniforms.uTransCol=l,c.vertexShader=`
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
          `)},n}function Yr(o){let e=new z.IcosahedronGeometry(1,1),t=e.attributes.position,a=He(o+88),s=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,l=(a()-.5)*Math.PI;s.push({nx:Math.cos(r)*Math.cos(l),ny:Math.sin(l),nz:Math.sin(r)*Math.cos(l),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),l=t.getY(n),c=t.getZ(n);for(let d of s){let p=r*d.nx+l*d.ny+c*d.nz;if(p>d.cut){let g=(p-d.cut)*.62;r-=d.nx*g,l-=d.ny*g,c-=d.nz*g}}let h=1+.08*Math.sin(l*9+r*3);l*=.68,t.setXYZ(n,r*h,l,c*h);let u=Math.max(.45,Math.min(1,.72+l*.42));i[n*3]=u,i[n*3+1]=u,i[n*3+2]=u}return e.setAttribute("color",new z.BufferAttribute(i,3)),e.computeVertexNormals(),e}var Qr=4;function Xr(o,e){let t=new z.IcosahedronGeometry(1,2),a=t.attributes.position,s=He(o+700+e*53),i=s()*Math.PI*2,n=s()*Math.PI*2,r=s()*Math.PI*2,l=1.4+s()*1.2,c=1.8+s()*1.4,h=2.6+s()*1.6,u=.5+s()*.25,d=.85+s()*.3,p=new Float32Array(a.count*3);for(let g=0;g<a.count;g++){let f=a.getX(g),v=a.getY(g),T=a.getZ(g),w=Math.sqrt(f*f+v*v+T*T)||1,y=f/w,m=v/w,M=T/w,C=.55*Math.sin(l*y+i)*Math.cos(c*M+n)+.35*Math.sin(h*m+r+y*2.1),b=1+.14*Math.max(-1,Math.min(1,C));a.setXYZ(g,y*b*d,m*b*u,M*b);let k=Math.max(.5,Math.min(1,.7+m*.3));p[g*3]=k,p[g*3+1]=k,p[g*3+2]=k}return t.setAttribute("color",new z.BufferAttribute(p,3)),t.computeVertexNormals(),t}var co=class{planet;group;surfaceGroup;propGroup=new z.Group;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;ringBackMesh=null;ringBackMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;nearGridSize=64;detailBuild=null;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new z.Vector3,uAxis:new z.Vector3,vAxis:new z.Vector3};lastMesoSpec={normal:new z.Vector3(0,1,0),uAxis:new z.Vector3(1,0,0),vAxis:new z.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new z.Vector3(0,1,0),uAxis:new z.Vector3(1,0,0),vAxis:new z.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalDirTmp=new z.Vector3;_camLocalTmp=new z.Vector3;_bodyQuat=new z.Quaternion;_invBodyQuat=new z.Quaternion;_bodyMat4=new z.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockMeshes=[];rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;canopyMeshes=[];treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a&&e.category==="planet",this.group=new z.Group,this.surfaceGroup=new z.Group,this.group.add(this.surfaceGroup),this.surfaceMat=ei(e,t);let s=bi(yi(e,this.lowRes));this.globalMesh=new z.Mesh(s,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let i=f=>{let v=this.surfaceMat.clone();return v.defines.TERRAIN_PATCH=1,v.polygonOffset=!0,v.polygonOffsetFactor=v.polygonOffsetUnits=f,v.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new z.Vector3(0,1,0)},uDiscardUAxis:{value:new z.Vector3(1,0,0)},uDiscardVAxis:{value:new z.Vector3(0,0,1)},uDiscardCenterUV:{value:new z.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},v};this.mesoMat=i(-1),this.microMat=i(-3),this.nearMaterial=()=>{let f=i(-5);return f.defines.NEAR_TERRAIN=1,f.lights=!0,Object.assign(f.uniforms,z.UniformsUtils.clone(z.UniformsLib.lights)),f},this.mesoPatch=new z.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new z.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch),this.surfaceGroup.add(this.propGroup);let n={uPropOrigin:{value:this.propGroup.position},uShipLocalDir:{value:this._shipLocalDirTmp},uPlanetRadius:this.surfaceMat.uniforms.uPlanetRadius},l=!(e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle")?Array.from({length:Qr},(f,v)=>Xr(e.terrain.seed,v)):[Yr(e.terrain.seed)],c=new z.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new z.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=lo(c,n,.18,.25);let h=new z.Color(1,1,1);this.rockMeshes=l.map(f=>{let v=new z.InstancedMesh(f,c,this.rockCount);return v.setColorAt(0,h),v.visible=!1,v.frustumCulled=!1,v.castShadow=!1,v.receiveShadow=!0,this.propGroup.add(v),v}),this.rockInstanced=this.rockMeshes[0];let u=es(this.rockFarCount),d=new z.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:z.DoubleSide});this.rockFarFadeUniforms=ts(d,n,.18,.25,.57,.74),this.rockFarInstanced=new z.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.propGroup.add(this.rockFarInstanced);let p=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",g=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(p||g)){if(p){let y=new z.CylinderGeometry(.009,.036,.91,6);y.translate(0,.435,0);let m=new z.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new z.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(lo(m,n,.3,.42)),this.treeTrunkInstanced=new z.InstancedMesh(y,m,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.propGroup.add(this.treeTrunkInstanced);let M=new z.CircleGeometry(.42,10);M.rotateX(-Math.PI*.5);let C=new z.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=lo(C,n,.3,.42),this.treeShadowInstanced=new z.InstancedMesh(M,C,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.propGroup.add(this.treeShadowInstanced)}let f=p?[qr(e.biome)]:Array.from({length:Wr},(y,m)=>Kr(e.terrain.seed,m)),v=p?new z.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:z.DoubleSide}):new z.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(p){let y=ki(v,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",n,.3,.42);this.foliageUniforms.push(y),this.treeFadeUniforms.push(y)}else this.treeFadeUniforms.push(lo(v,n,.3,.42));this.canopyMeshes=f.map(y=>{let m=new z.InstancedMesh(y,v,this.treeCount);return m.setColorAt(0,h),m.visible=!1,m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,this.propGroup.add(m),m}),this.treeCanopyInstanced=this.canopyMeshes[0];let T=es(this.treeFarCount),w=new z.MeshStandardMaterial({color:16777215,map:p?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:p?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:p?.16:.35,side:z.DoubleSide});if(this.treeFarFadeUniforms=ts(w,n,.3,.42,.92,1.25),this.treeFarInstanced=new z.InstancedMesh(T,w,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.propGroup.add(this.treeFarInstanced),p){let y=jr(),m=new z.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:z.DoubleSide}),M=ki(m,.085,"#b8df68",n,.032,.05);this.foliageUniforms.push(M),this.grassFadeUniforms=M,this.grassInstanced=new z.InstancedMesh(y,m,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.propGroup.add(this.grassInstanced);let C=es(this.grassFarCount),b=new z.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:z.DoubleSide});this.grassFarFadeUniforms=ts(b,n,.032,.05,.078,.098),this.grassFarInstanced=new z.InstancedMesh(C,b,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.propGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=Ba(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let f=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=f;let v=new z.SphereGeometry(f,112,72);this.cloudMat=ai(e,t),this.cloudMesh=new z.Mesh(v,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let f=e.radius+e.atmosphere.height,v=new z.SphereGeometry(f,112,72);this.atmosphereMat=ti(e),this.atmosphereMesh=new z.Mesh(v,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let f=e.radius*e.rings.innerRadius,v=e.radius*e.rings.outerRadius,T=new z.RingGeometry(f,v,144,4);this.ringMat=Wo(e),this.ringMesh=new z.Mesh(T,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.ringMesh.frustumCulled=!1,this.group.add(this.ringMesh),this.ringMat.uniforms.uPass.value=1,this.ringBackMat=Wo(e),this.ringBackMat.uniforms.uPass.value=0,this.ringBackMesh=new z.Mesh(T,this.ringBackMat),this.ringBackMesh.rotation.copy(this.ringMesh.rotation),this.ringBackMesh.renderOrder=1,this.ringBackMesh.frustumCulled=!1,this.group.add(this.ringBackMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new so(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}advanceDetailUpgrade(){this.detailBuild??=yi(this.planet,!1);let e=bi(this.detailBuild,performance.now()+2);if(!e)return;let t=this.globalMesh.geometry;this.globalMesh.geometry=e,t.dispose(),this.detailBuild=null,this.lowRes=!1,this.lastMesoKey=""}ensureNearPatch(){if(!this.nearPatch){let e=this.createPatchGeometry(this.nearGridSize);e.setAttribute("aRegional",new z.BufferAttribute(new Float32Array(e.attributes.position.count*2),2)),this.nearPatch=new z.Mesh(e,this.nearMaterial()),this.nearPatch.receiveShadow=!0,this.nearPatch.visible=!1,this.surfaceGroup.add(this.nearPatch)}return this.nearPatch}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),n=[];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=l*t+c,u=h+1,d=h+t,p=d+1;(c+l&1)===0?n.push(h,u,d,u,p,d):n.push(h,u,p,h,p,d)}let r=new z.BufferGeometry;return r.setAttribute("position",new z.BufferAttribute(s,3)),r.setAttribute("normal",new z.BufferAttribute(new Float32Array(a*3),3)),r.setAttribute("aRawElev",new z.BufferAttribute(i,1)),r.setAttribute("aFeatures",new z.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new z.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new z.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,s,i,n,r,l,c,h){let u=e.geometry,d=u.attributes.position,p=u.attributes.aRawElev,g=this.planet.radius,f=new z.Vector3,T=new z.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,w=c.normal.equals(a.normal)?c.samples:null,y=Math.round((s-c.centerU)*t/n),m=Math.round((i-c.centerV)*t*T/n),M=new Array(d.count);c.samples=M,c.normal.copy(a.normal),c.uAxis.copy(a.uAxis),c.vAxis.copy(a.vAxis),c.centerU=s,c.centerV=i,c.spanUv=n,c.gridSize=t,c.flipV=T;let C=d.count;this._morphConformT.length<C&&(this._morphConformT=new Float32Array(C));let b=this._morphConformT,k=this._parentSampleTmp,{aParent:S,aParentElev:x,aFeatures:I,aRegional:A}=u.attributes,L=0;for(let F=0;F<=t;F++){let E=F/t-.5,V=E*T,_=i+V*n;for(let H=0;H<=t;H++){let X=H/t-.5,ae=s+X*n;f.copy(a.normal).addScaledVector(a.uAxis,ae).addScaledVector(a.vAxis,_).normalize();let $=H+y,ue=F+m,N=w&&$>=0&&$<=t&&ue>=0&&ue<=t?w[ue*(t+1)+$]:la([f.x,f.y,f.z],this.planet.terrain,l?7:5);M[L]=N,A&&A.setXY(L,N.regionalHeight,N.relief);let de=g+N.elevationKm,le=N.rawNormalized;if(!(l?Si(r.geometry,l,f.x,f.y,f.z,k):Ur(r.geometry,f.x,f.y,f.z,k)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let Ie=1-js(X,E);b[L]=Ie,de+=(k.r-de)*Ie,le+=(k.rawElev-le)*Ie,S.setXYZW(L,k.nx,k.ny,k.nz,k.r-de),x.setXY(L,k.rawElev,k.features),I.setX(L,N.features+(k.features-N.features)*Ie),d.setXYZ(L,f.x*de,f.y*de,f.z*de),p.setX(L,le),L++}}d.needsUpdate=!0,p.needsUpdate=!0,S.needsUpdate=x.needsUpdate=I.needsUpdate=!0,A&&(A.needsUpdate=!0),u.computeVertexNormals();let B=u.attributes.normal;for(let F=0;F<L;F++){let E=b[F];if(E>0){let V=B.getX(F)*(1-E)+S.getX(F)*E,_=B.getY(F)*(1-E)+S.getY(F)*E,H=B.getZ(F)*(1-E)+S.getZ(F)*E,X=Math.sqrt(V*V+_*_+H*H)||1;B.setXYZ(F,V/X,_/X,H/X)}}if(B.needsUpdate=!0,h>0){let F=0;for(let E=0;E<=t;E++){let V=E===0||E===t;for(let _=0;_<=t;_++){if(V||_===0||_===t){let H=d.getX(F),X=d.getY(F),ae=d.getZ(F),$=Math.sqrt(H*H+X*X+ae*ae)||1,ue=($-h)/$;d.setXYZ(F,H*ue,X*ue,ae*ue)}F++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let s=e.dot(a.normal);if(s<=.05)return null;let i=e.dot(a.uAxis)/s,n=e.dot(a.vAxis)/s;if(Math.max(Math.abs(i-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,i,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let s=this.lastNearSpec,i=this.nearPatch?.visible&&Math.max(Math.abs(t-s.centerU),Math.abs(a-s.centerV))<.48*s.spanUv,n=this._parentSampleTmp;if(!Si(i?this.nearPatch.geometry:this.microPatch.geometry,i?s:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let l=i?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-l.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){for(let M of this.rockMeshes)M.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let M of this.canopyMeshes)M.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new z.Object3D,l=new z.Object3D,c=new z.Vector3,h=new z.Vector3(0,1,0),u=new z.Color,d=Mi,p=d/s,g=Math.round(t*s/d),f=Math.round(a*s/d),v=this.rockMeshes.length,T=v>1,w=T?.42:.7,y=this.rockMeshes.map(()=>0),m=0;for(let M=-10;M<=10&&m<this.rockCount;M++)for(let C=-10;C<=10&&m<this.rockCount;C++){if(C*C+M*M>100)continue;let b=g+C,k=f+M;if(ie(b,k,e.face,i+101)>w)continue;let x=(ie(b,k,e.face,i+103)-.5)*.85,I=(ie(b,k,e.face,i+107)-.5)*.85,A=(b+x)*p,L=(k+I)*p;c.copy(e.normal).addScaledVector(e.uAxis,A).addScaledVector(e.vAxis,L).normalize();let B=this.propSurface(c,A,L);if(this.planet.terrain.hasOcean&&B.rawElev<this.planet.terrain.oceanLevel)continue;let F=ie(b,k,e.face,i+109),E=32e-5+Math.pow(F,3)*.0035,V=B.r-E*.14;r.position.copy(c).multiplyScalar(V).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(ie(b,k,e.face,i+113)*Math.PI*2);let _=E*(.9+ie(b,k,e.face,i+127)*.7),H=E*(.48+ie(b,k,e.face,i+131)*.52),X=E*(.9+ie(b,k,e.face,i+137)*.7);r.scale.set(_,H,X),r.updateMatrix();let ae=T?Math.min(v-1,Math.floor(ie(b,k,e.face,i+149)*v)):0,$=this.rockMeshes[ae],ue=y[ae]++;$.setMatrixAt(ue,r.matrix);let N=.58+ie(b,k,e.face,i+139)*.34;T?no(u,this.planet.terrain.midColor,ie(b,k,e.face,i+139),ie(b,k,e.face,i+143),ie(b,k,e.face,i+145)):u.setRGB(.72*N,.69*N,.63*N),$.setColorAt(ue,u),m++}if(this.rockMeshes.forEach((M,C)=>{M.count=y[C],M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),M.visible=y[C]>0}),this.canopyMeshes.length){let M=xi,C=M/s,b=Math.round(t*s/M),k=Math.round(a*s/M),S=this.canopyMeshes.map(()=>0),x=this.canopyMeshes.length,I=0;for(let A=-12;A<=12&&I<this.treeCount;A++)for(let L=-12;L<=12&&I<this.treeCount;L++){if(L*L+A*A>144)continue;let B=b+L,F=k+A,E=ie(B,F,e.face,i+211),V=Math.sin(B*.34+i)*Math.cos(F*.32-i*.5)+.45*Math.sin((B+F)*.22),_=Ti(n);if(E>_+V*.68)continue;let H=(ie(B,F,e.face,i+223)-.5)*.9,X=(ie(B,F,e.face,i+227)-.5)*.9,ae=(B+H)*C,$=(F+X)*C;c.copy(e.normal).addScaledVector(e.uAxis,ae).addScaledVector(e.vAxis,$).normalize();let ue=this.propSurface(c,ae,$);if(this.planet.terrain.hasOcean&&ue.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(ue.rawElev>.62||Math.abs(c.y)>.8))continue;let de=(.007+ie(B,F,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),le=de*(this.canopyMeshes.length>1?.9+ie(B,F,e.face,i+233)*.5:.32+ie(B,F,e.face,i+233)*.21),Te=ue.r-45e-5;r.position.copy(c).multiplyScalar(Te).sub(this.propGroup.position),r.quaternion.setFromUnitVectors(h,c),r.rotateY(ie(B,F,e.face,i+239)*Math.PI*2),r.rotateX((ie(B,F,e.face,i+251)-.5)*.07),r.rotateZ((ie(B,F,e.face,i+257)-.5)*.07),r.scale.set(le,de,le),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(I,r.matrix);let Ie=x>1?Math.min(x-1,Math.floor(ie(B,F,e.face,i+263)*x)):0,Ge=this.canopyMeshes[Ie],Je=S[Ie]++;Ge.setMatrixAt(Je,r.matrix),this.treeShadowInstanced&&(l.position.copy(c).multiplyScalar(ue.r+25e-5).sub(this.propGroup.position),c.set(ue.nx,ue.ny,ue.nz),l.quaternion.setFromUnitVectors(h,c),l.scale.set(le*1.1,le*1.1,le*1.1),l.updateMatrix(),this.treeShadowInstanced.setMatrixAt(I,l.matrix));let Be=ie(B,F,e.face,i+241);n==="terrestrial"?u.setRGB(.52+Be*.22,.6+Be*.18,.44+Be*.16):n==="ocean_archipelago"?u.setRGB(.62+Be*.2,.72+Be*.16,.5+Be*.16):n==="emerald_jungle"?u.setRGB(.46+Be*.22,.74+Be*.16,.62+Be*.18):no(u,this.planet.terrain.midColor,Be,ie(B,F,e.face,i+243),ie(B,F,e.face,i+245)),Ge.setColorAt(Je,u),I++}this.canopyMeshes.forEach((A,L)=>{A.count=S[L],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.visible=S[L]>0}),this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=I),this.treeShadowInstanced&&(this.treeShadowInstanced.count=I),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=I>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=I>0)}if(this.grassInstanced){let M=wi,C=M/s,b=Math.round(t*s/M),k=Math.round(a*s/M),S=0;for(let x=-19;x<=19&&S<this.grassCount;x++)for(let I=-19;I<=19&&S<this.grassCount;I++){if(I*I+x*x>361)continue;let A=b+I,L=k+x;if(ie(A,L,e.face,i+307)>.84)continue;let F=(ie(A,L,e.face,i+311)-.5)*.92,E=(ie(A,L,e.face,i+313)-.5)*.92,V=(A+F)*C,_=(L+E)*C;c.copy(e.normal).addScaledVector(e.uAxis,V).addScaledVector(e.vAxis,_).normalize();let H=this.propSurface(c,V,_);if(H.rawElev<this.planet.terrain.oceanLevel+.01||H.rawElev>.58)continue;let X=ie(A,L,e.face,i+317),ae=65e-5+X*.00145,$=3e-4+X*55e-5,ue=H.r-8e-5;r.position.copy(c).multiplyScalar(ue).sub(this.propGroup.position),c.set(H.nx,H.ny,H.nz),r.quaternion.setFromUnitVectors(h,c),r.rotateY(ie(A,L,e.face,i+331)*Math.PI*2),r.scale.set(ae,$,ae),r.updateMatrix(),this.grassInstanced.setMatrixAt(S,r.matrix);let N=ie(A,L,e.face,i+337);n==="emerald_jungle"?u.setRGB(.54+N*.24,.84+N*.18,.62+N*.2):u.setRGB(.64+N*.26,.74+N*.2,.46+N*.16),this.grassInstanced.setColorAt(S,u),S++}this.grassInstanced.count=S,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=S>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new z.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let l=new z.Vector3,c=new z.Color,h=Mi,u=h/s,d=Math.round(t*s/h),p=Math.round(a*s/h),g=this.rockFarInstanced.geometry.attributes.aBillboardScale,f=this.rockMeshes.length>1,v=f?.42:.7,T=0;for(let w=-24;w<=24&&T<this.rockFarCount;w++)for(let y=-24;y<=24&&T<this.rockFarCount;y++){if(y*y+w*w>576)continue;let m=d+y,M=p+w;if(ie(m,M,e.face,i+101)>v)continue;let b=(ie(m,M,e.face,i+103)-.5)*.85,k=(ie(m,M,e.face,i+107)-.5)*.85,S=(m+b)*u,x=(M+k)*u;l.copy(e.normal).addScaledVector(e.uAxis,S).addScaledVector(e.vAxis,x).normalize();let I=this.propSurface(l,S,x);if(this.planet.terrain.hasOcean&&I.rawElev<this.planet.terrain.oceanLevel)continue;let A=ie(m,M,e.face,i+109),L=32e-5+Math.pow(A,3)*.0035,B=I.r-L*.14;r.position.copy(l).multiplyScalar(B).sub(this.propGroup.position),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(T,r.matrix);let F=L*(1.25+ie(m,M,e.face,i+127)*.75),E=L*(.5+ie(m,M,e.face,i+131)*.48);if(g.setXY(T,F,E),f)no(c,this.planet.terrain.midColor,ie(m,M,e.face,i+139),ie(m,M,e.face,i+143),ie(m,M,e.face,i+145));else{let V=.52+ie(m,M,e.face,i+139)*.3;c.setRGB(.72*V,.69*V,.63*V)}this.rockFarInstanced.setColorAt(T,c),T++}if(this.rockFarInstanced.count=T,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=T>0,this.treeFarInstanced){let w=xi,y=w/s,m=Math.round(t*s/w),M=Math.round(a*s/w),C=this.treeFarInstanced.geometry.attributes.aBillboardScale,b=0;for(let k=-32;k<=32&&b<this.treeFarCount;k++)for(let S=-32;S<=32&&b<this.treeFarCount;S++){if(S*S+k*k>1024)continue;let x=m+S,I=M+k,A=ie(x,I,e.face,i+211),L=Math.sin(x*.34+i)*Math.cos(I*.32-i*.5)+.45*Math.sin((x+I)*.22),B=Ti(n);if(A>B+L*.68)continue;let F=(ie(x,I,e.face,i+223)-.5)*.9,E=(ie(x,I,e.face,i+227)-.5)*.9,V=(x+F)*y,_=(I+E)*y;l.copy(e.normal).addScaledVector(e.uAxis,V).addScaledVector(e.vAxis,_).normalize();let H=this.propSurface(l,V,_);if(this.planet.terrain.hasOcean&&H.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(H.rawElev>.62||Math.abs(l.y)>.8))continue;let ae=(.007+ie(x,I,e.face,i+229)*.016)*(this.canopyMeshes.length>1?.55:1),$=ae*(this.canopyMeshes.length>1?.9+ie(x,I,e.face,i+233)*.5:.32+ie(x,I,e.face,i+233)*.21),ue=H.r-45e-5;r.position.copy(l).multiplyScalar(ue).sub(this.propGroup.position),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(b,r.matrix),C.setXY(b,$*(this.treeTrunkInstanced?1.35:1),ae);let N=ie(x,I,e.face,i+241);n==="terrestrial"?c.setRGB(.44+N*.18,.52+N*.15,.38+N*.12):n==="ocean_archipelago"?c.setRGB(.54+N*.18,.64+N*.16,.44+N*.14):n==="emerald_jungle"?c.setRGB(.46+N*.2,.7+N*.16,.56+N*.16):no(c,this.planet.terrain.midColor,N,ie(x,I,e.face,i+243),ie(x,I,e.face,i+245)),this.treeFarInstanced.setColorAt(b,c),b++}this.treeFarInstanced.count=b,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,C.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=b>0}if(this.grassFarInstanced){let w=wi,y=w/s,m=Math.round(t*s/w),M=Math.round(a*s/w),C=this.grassFarInstanced.geometry.attributes.aBillboardScale,b=0;for(let k=-24;k<=24&&b<this.grassFarCount;k++)for(let S=-24;S<=24&&b<this.grassFarCount;S++){if(S*S+k*k>576)continue;let x=m+S,I=M+k;if(ie(x,I,e.face,i+307)>.84)continue;let L=(ie(x,I,e.face,i+311)-.5)*.92,B=(ie(x,I,e.face,i+313)-.5)*.92,F=(x+L)*y,E=(I+B)*y;l.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,E).normalize();let V=this.propSurface(l,F,E);if(V.rawElev<this.planet.terrain.oceanLevel+.01||V.rawElev>.58)continue;let _=ie(x,I,e.face,i+317),H=65e-5+_*.00145,X=3e-4+_*55e-5,ae=V.r-8e-5;r.position.copy(l).multiplyScalar(ae).sub(this.propGroup.position),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(b,r.matrix),C.setXY(b,H,X);let $=ie(x,I,e.face,i+337);n==="emerald_jungle"?c.setRGB(.54+$*.24,.84+$*.18,.62+$*.2):c.setRGB(.64+$*.26,.74+$*.2,.46+$*.16),this.grassFarInstanced.setColorAt(b,c),b++}this.grassFarInstanced.count=b,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,C.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=b>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+5,this.ringBackMesh.renderOrder=e+.5),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,n,r,l=null){this.group.position.copy(e);let c=ca(this.planet,r);this._bodyQuat.set(c[0],c[1],c[2],c[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let p of this.foliageUniforms)p.uTime.value=r,p.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),l?this._camLocalTmp.copy(l).sub(e):this._camLocalTmp.copy(e).negate();let p=Math.max(0,this._camLocalTmp.length()-this.planet.radius),g=Xs(p,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);g.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(g.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=g.frontSide?z.FrontSide:z.BackSide}for(let p of[this.ringMat,this.ringBackMat])p&&(p.uniforms.uSunDir.value.copy(t),p.uniforms.uPlanetCenter.value.copy(e));this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,d=Ks(i,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:p,uPatchWorldOrigin:g}=this.surfaceMat.uniforms;p.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),g.value.copy(p.value).applyQuaternion(this._bodyQuat).add(e);let f=$r(h),v=Math.min(115,u*.62),w=v*4/this.mesoGridSize/u,y=Math.round(f.u/w)*w,m=Math.round(f.v/w)*w,M=`${f.face}:${Math.round(f.u/w)}:${Math.round(f.v/w)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let C=!1;if(M!==this.lastMesoKey&&(this.lastMesoKey=M,this.lastMicroKey="",C=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,f,y,m,v/u,this.globalMesh,null,this.lastMesoSpec,.08)),Jo(this.globalMesh,this.lastMesoSpec),d.microActive){let x=Math.min(8.4,u*.12),A=x*4/this.microGridSize/u,L=Math.round(f.u/A)*A,B=Math.round(f.v/A)*A,F=`${f.face}:${Math.round(f.u/A)}:${Math.round(f.v/A)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,C||F!==this.lastMicroKey){this.lastMicroKey=F,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,f,L,B,x/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015);let E=this.microPatch.geometry.attributes.position;this.propGroup.position.fromBufferAttribute(E,(E.count-1)/2),this.lastPropKey=this.lastFarPropKey=""}if(Jo(this.mesoPatch,this.lastMicroSpec),i<1.4){let E=this.nearGridSize,V=Math.min(.48,x*.4)/u,_=V*8/E,H=Math.round(f.u/_),X=Math.round(f.v/_),ae=`${f.face}:${H}:${X}`;this.ensureNearPatch(),ae!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,E,f,H*_,X*_,V,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=ae),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-bt(.18,1.4,i),Jo(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let b=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,k=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,S=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(b){let x=(d.grassFade>0?.028:.12)/u,I=Math.round(f.u/x)*x,A=Math.round(f.v/x)*x,L=`${S}:${I}:${A}`;L!==this.lastPropKey&&(this.lastPropKey=L,this.rebuildSurfaceProps(f,I,A)),this.rockFadeUniforms.uPropFade.value=d.rockFade;for(let B of this.treeFadeUniforms)B.uPropFade.value=d.treeFade;this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade);for(let B of this.rockMeshes)B.visible=d.rockFade>.005;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005);for(let B of this.canopyMeshes)B.visible=d.treeFade>.005;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else{for(let x of this.rockMeshes)x.visible=!1;this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let x of this.canopyMeshes)x.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1)}if(k){let x=(d.farGrassFade>0?.028:.24)/u,I=Math.round(f.u/x)*x,A=Math.round(f.v/x)*x,L=`${S}:${I}:${A}`;L!==this.lastFarPropKey&&(this.lastFarPropKey=L,this.rebuildFarSurfaceProps(f,I,A)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else{this.mesoPatch.visible=!1,this.microPatch.visible=!1;for(let p of this.rockMeshes)p.visible=!1;this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1);for(let p of this.canopyMeshes)p.visible=!1;this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var xt=globalThis.THREE;function Pe(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function Ue(o,e,t,a=1,s=!1){let i=new xt.CanvasTexture(o);return i.wrapS=s?xt.ClampToEdgeWrapping:xt.RepeatWrapping,i.wrapT=s?xt.ClampToEdgeWrapping:xt.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?xt.SRGBColorSpace:xt.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=xt.LinearMipmapLinearFilter,i.magFilter=xt.LinearFilter,i.needsUpdate=!0,i}function Nt(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Pe(t),l=r.createImageData(t,a),c=l.data,h=(u,d)=>{let p=(u%t+t)%t,g=(d%a+a)%a;return i[(g*t+p)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let p=h(d-1,u-1),g=h(d,u-1),f=h(d+1,u-1),v=h(d-1,u),T=h(d+1,u),w=h(d-1,u+1),y=h(d,u+1),m=h(d+1,u+1),M=(f+2*T+m-(p+2*v+w))*e,C=(w+2*y+m-(p+2*g+f))*e,b=1,k=1/Math.sqrt(M*M+C*C+b*b),S=(u*t+d)*4;c[S]=Math.round((-M*k*.5+.5)*255),c[S+1]=Math.round((C*k*.5+.5)*255),c[S+2]=Math.round((b*k*.5+.5)*255),c[S+3]=255}return r.putImageData(l,0,0),n}function Ri(){let[e,t]=Pe(256),[a,s]=Pe(256),i=t.createImageData(256,256),n=s.createImageData(256,256),r=He(731),l=Math.PI*2;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=l*h/256,p=l*c/256,g=Math.cos(32*d)*Math.cos(32*p),f=Math.sin(6*p+2*Math.sin(3*d))+.5*Math.cos(11*p-4*d),v=h%64<3||c%128<3,T=h%64===5&&c%6<4,w=235+8*g+7*f+r()*10-(v?45:0);i.data.set([w,w,w+2,255],u),n.data[u]=125+10*g+36*f+(T?40:v?-46:0),n.data[u+3]=255}return t.putImageData(i,0,0),s.putImageData(n,0,0),{map:Ue(e,!0,4),normalMap:Ue(Nt(a,1.8),!1,4)}}function ho(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,n=o.width*o.height,r=Array.from({length:256},(l,c)=>{let h=c/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let l=0;l<t.length;l+=4)a+=r[t[l]],s+=r[t[l+1]],i+=r[t[l+2]];return[Math.max(.01,a/n),Math.max(.01,s/n),Math.max(.01,i/n)]}function lt(o,e){let t=He(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,n)=>{let r=(i%o+o)%o,l=(n%o+o)%o;return a[l*o+r]};return(i,n)=>{let r=i*o,l=n*o,c=Math.floor(r),h=Math.floor(l),u=r-c,d=l-h,p=u*u*u*(u*(u*6-15)+10),g=d*d*d*(d*(d*6-15)+10),f=s(c,h),v=s(c+1,h),T=s(c,h+1),w=s(c+1,h+1);return f+(v-f)*p+(T-f)*g+(f-v-T+w)*p*g}}function as(o,e){let t=He(e),a=new Float32Array(o*o),s=new Float32Array(o*o),i=new Float32Array(o*o);for(let r=0;r<o*o;r++)a[r]=t(),s[r]=t(),i[r]=t();let n={f1:0,f2:0,id:0};return(r,l)=>{let c=r*o,h=l*o,u=Math.floor(c),d=Math.floor(h),p=1e9,g=1e9,f=0;for(let v=-1;v<=1;v++)for(let T=-1;T<=1;T++){let w=u+T,y=d+v,m=(w%o+o)%o,C=(y%o+o)%o*o+m,b=w+a[C]-c,k=y+s[C]-h,S=Math.sqrt(b*b+k*k);S<p?(g=p,p=S,f=i[C]):S<g&&(g=S)}return n.f1=p,n.f2=g,n.id=f,n}}function Ma(o,e,t){let a=0,s=.5,i=0;for(let n of t)a+=n(o,e)*s,i+=s,s*=.5;return a/i}function Ii(o){let e=new xt.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=Pe(t);s.width=t,s.height=a;let n=i.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),i.fillStyle=n,i.fillRect(0,0,t,a);let r=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,t,a);let l=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);l.addColorStop(0,"rgba(95, 148, 214, 0.42)"),l.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=l,i.fillRect(0,0,t,a);let c=new xt.CanvasTexture(s);c.mapping=xt.EquirectangularReflectionMapping,c.colorSpace=xt.SRGBColorSpace,c.needsUpdate=!0;let h=e.fromEquirectangular(c);return c.dispose(),e.dispose(),h.texture}function Zr(){let e=He(6173),t=new Uint8Array(64**3*4),a=8,s=new Float32Array(a**3*3);for(let u=0;u<s.length;++u)s[u]=e();let i=a-1,n=(u,d,p)=>(((p&i)*a+(d&i))*a+(u&i))*3,r=u=>u*u*(3-2*u),l=new Float32Array(3),c=0;for(let u=0;u<64;u++)for(let d=0;d<64;d++)for(let p=0;p<64;p++){l.fill(0);let g=1;for(let f=0;f<3;f++){let v=(a<<f)/64,T=p*v,w=d*v,y=u*v,m=Math.floor(T),M=Math.floor(w),C=Math.floor(y),b=r(T-m),k=r(w-M),S=r(y-C),x=f===0?-1:0;for(let I=x;I<=1;I++)for(let A=x;A<=1;A++)for(let L=x;L<=1;L++){let B=n(m+L,M+A,C+I);if(f===0){let E=m+L+s[B]-T,V=M+A+s[B+1]-w,_=C+I+s[B+2]-y;if(g=Math.min(g,E*E+V*V+_*_),L<0||A<0||I<0)continue}let F=(L?b:1-b)*(A?k:1-k)*(I?S:1-S)/(1<<f);for(let E=0;E<3;E++)l[E]+=(s[B+E]-.5)*F}}for(let f=0;f<3;f++)t[c++]=Math.max(0,Math.min(255,128+l[f]*252));t[c++]=255*(1-Math.sqrt(g))}let h=new xt.Data3DTexture(t,64,64,64);return h.wrapS=h.wrapT=h.wrapR=xt.RepeatWrapping,h.generateMipmaps=!0,h.minFilter=xt.LinearMipmapLinearFilter,h.magFilter=xt.LinearFilter,h.needsUpdate=!0,h}function Bi(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=He(1337),[a,s]=Pe(512),[i,n]=Pe(512),[r,l]=Pe(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),l.fillStyle="#707070",l.fillRect(0,0,512,512);let c=[0,128,256,384,512];for(let U=0;U<4;U++)for(let Y=0;Y<4;Y++){let te=204+Math.floor(t()*34),Q=Math.floor(t()*8);s.fillStyle=`rgb(${te-Q*.4},${te},${te+Q*.5})`,s.fillRect(U*128+2,Y*128+2,124,124);let he=128+Math.floor(t()*20);n.fillStyle=`rgb(${he},${he},${he})`,n.fillRect(U*128+3,Y*128+3,122,122);let we=72+Math.floor(t()*68);l.fillStyle=`rgb(${we},${we},${we})`,l.fillRect(U*128+2,Y*128+2,124,124);let Se=s.createLinearGradient(U*128,Y*128,U*128,Y*128+42);Se.addColorStop(0,"rgba(42, 48, 56, 0.22)"),Se.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=Se,s.fillRect(U*128+2,Y*128+2,124,42),(U+Y)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect(U*128+22,Y*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect(U*128+22,Y*128+26,44,34));for(let Ce of[10,64,118])for(let ge of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc(U*128+Ce,Y*128+ge,2,0,Math.PI*2),s.fill(),n.fillStyle="#363636",n.beginPath(),n.arc(U*128+Ce,Y*128+ge,2.4,0,Math.PI*2),n.fill()}for(let U=0;U<2200;U++){let Y=Math.floor(t()*512),te=Math.floor(t()*512),Q=18+t()*90,he=114+Math.floor(t()*28);n.fillStyle=`rgba(${he},${he},${he},0.35)`,n.fillRect(te,Y,Q,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(te,Y,Q,1);let we=70+Math.floor(t()*55);l.fillStyle=`rgba(${we},${we},${we},0.32)`,l.fillRect(te,Y,Q,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,l.strokeStyle="#e0e0e0",l.lineWidth=3.6;for(let U of c)for(let Y of[s,n,l])Y.beginPath(),Y.moveTo(U,0),Y.lineTo(U,512),Y.stroke(),Y.beginPath(),Y.moveTo(0,U),Y.lineTo(512,U),Y.stroke();let h=Nt(i,2.4),[u,d]=Pe(512),[p,g]=Pe(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),g.fillStyle="#202020",g.fillRect(0,0,512,512);let f=22,v=f*1.5,T=f*Math.sqrt(3);for(let U=-1;U<512/T+2;U++)for(let Y=-1;Y<512/v+2;Y++){let te=Y*v,Q=U*T+(Y%2===0?0:T*.5),he=24+Math.floor(t()*20),we=Math.floor(t()*7);d.fillStyle=`rgb(${he+we},${he+2},${he+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let Se=155+Math.floor(t()*45);g.fillStyle=`rgb(${Se},${Se},${Se})`,g.strokeStyle="#141414",g.lineWidth=2.8;let Ce=ge=>{ge.beginPath();for(let Ne=0;Ne<6;Ne++){let De=Ne*Math.PI/3,ke=te+Math.cos(De)*(f-1.2),Le=Q+Math.sin(De)*(f-1.2);Ne===0?ge.moveTo(ke,Le):ge.lineTo(ke,Le)}ge.closePath(),ge.fill(),ge.stroke()};Ce(d),Ce(g)}let[w,y]=Pe(256);y.fillStyle="#808080",y.fillRect(0,0,256,256);for(let U=0;U<480;U++){let Y=t()*256,te=t()*256,Q=8+t()*24,he=45+Math.floor(t()*175);y.fillStyle=`rgba(${he},${he},${he},0.48)`,y.beginPath(),y.moveTo(Y,te),y.lineTo(Y+(t()-.5)*Q,te+(t()-.5)*Q),y.lineTo(Y+(t()-.5)*Q,te+(t()-.5)*Q),y.closePath(),y.fill()}let[m,M]=Pe(512);M.fillStyle="#071226",M.fillRect(0,0,512,512);let C=24,b=8,k=512/C,S=512/b;for(let U=0;U<b;U++)for(let Y=0;Y<C;Y++){let te=16+Math.floor(t()*16);M.fillStyle=`rgb(${17+te},${31+te},${60+te*1.25})`,M.fillRect(Y*k+1,U*S+2,k-2,S-4),M.fillStyle="rgba(195, 211, 230, 0.65)",M.fillRect(Y*k,U*S,1.35,S),M.fillRect(Y*k,U*S,k,3)}M.fillStyle="#c8c5b8";for(let U=128;U<512;U+=128)M.fillRect(U-2,0,4,512);M.fillRect(0,252,512,8),M.strokeStyle="#bebfbd",M.lineWidth=5,M.strokeRect(2.5,2.5,507,507),M.fillRect(0,0,512,12),M.fillRect(0,500,512,12);let x=512,[I,A]=Pe(x),[L,B]=Pe(x);{let U=lt(8,2101),Y=lt(16,2102),te=lt(32,2103),Q=lt(64,2104),he=lt(160,2105),we=A.createImageData(x,x),Se=B.createImageData(x,x),Ce=we.data,ge=Se.data;for(let De=0;De<x;De++){let ke=De/x;for(let Le=0;Le<x;Le++){let Oe=Le/x,Ke=Ma(Oe,ke,[U,Y,te]),Qe=Q(Oe,ke)*.6+he(Oe,ke)*.4,st=Math.max(0,Math.min(1,(Ke-.3)*2.4)),Fe=Math.max(0,Math.min(1,(.48-Ke)*2.8)),et=34+st*96-Fe*24+(Qe-.5)*44,Ct=62+Ke*84-Fe*32+(Qe-.5)*48,tt=22+st*32-Fe*12+(Qe-.5)*24,qe=(De*x+Le)*4;Ce[qe]=Math.max(0,Math.min(255,Math.round(et))),Ce[qe+1]=Math.max(0,Math.min(255,Math.round(Ct))),Ce[qe+2]=Math.max(0,Math.min(255,Math.round(tt))),Ce[qe+3]=255;let at=Math.max(0,Math.min(1,st*.58+Qe*.42)),Pt=Math.round(at*255);ge[qe]=Pt,ge[qe+1]=Pt,ge[qe+2]=Pt,ge[qe+3]=255}}A.putImageData(we,0,0),B.putImageData(Se,0,0);let Ne=He(3031);for(let De=0;De<16e3;De++){let ke=Ne()*x,Le=Ne()*x,Oe=5+Ne()*14,Ke=(Ne()-.5)*1.65-Math.PI*.5,Qe=ke+Math.cos(Ke)*Oe,st=Le+Math.sin(Ke)*Oe,Fe=Ne(),et=Fe<.34?`rgba(${28+Math.floor(Fe*36)}, ${52+Math.floor(Fe*48)}, ${20+Math.floor(Fe*20)}, 0.78)`:Fe<.76?`rgba(${72+Math.floor(Fe*52)}, ${122+Math.floor(Fe*48)}, ${38+Math.floor(Fe*24)}, 0.72)`:`rgba(${148+Math.floor(Fe*42)}, ${156+Math.floor(Fe*36)}, ${64+Math.floor(Fe*24)}, 0.65)`,Ct=Fe>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",tt=ke<20?[0,x]:ke>x-20?[0,-x]:[0],qe=Le<20?[0,x]:Le>x-20?[0,-x]:[0];A.lineWidth=1.2+Ne()*1.1,B.lineWidth=1.4,A.strokeStyle=et,B.strokeStyle=Ct;for(let at of tt)for(let Pt of qe)A.beginPath(),A.moveTo(ke+at,Le+Pt),A.lineTo(Qe+at,st+Pt),A.stroke(),B.beginPath(),B.moveTo(ke+at,Le+Pt),B.lineTo(Qe+at,st+Pt),B.stroke()}}let F=Nt(L,4.8),[E,V]=Pe(x),[_,H]=Pe(x),[X,ae]=Pe(x);{let U=lt(6,4101),Y=lt(12,4102),te=lt(24,4103),Q=lt(48,4104),he=lt(96,4105),we=lt(192,4106),Se=as(9,4107),Ce=as(31,4108),ge=V.createImageData(x,x),Ne=H.createImageData(x,x),De=ae.createImageData(x,x),ke=ge.data,Le=Ne.data,Oe=De.data;for(let Ke=0;Ke<x;Ke++){let Qe=Ke/x;for(let st=0;st<x;st++){let Fe=st/x,et=Ma(Fe,Qe,[U,Y])*.14,Ct=Ma(Fe+et,Qe*1+et*.5,[U,Y,te,Q]),tt=te(Fe+et,Qe+et)*2-1,qe=Q(Fe,Qe)*2-1,at=Math.max(0,1-Math.sqrt(tt*tt+.025)),Pt=Math.max(0,1-Math.sqrt(qe*qe+.025)),Ta=Math.pow(at*.65+Pt*.35,2.2),Bs=he(Fe,Qe)*.6+we(Fe,Qe)*.4,To=Se(Fe,Qe),ko=Math.max(0,Math.min(1,(To.f2-To.f1)/.09)),Ao=ko*ko*(3-2*ko),fr=Ce(Fe,Qe),Ro=Math.max(0,Math.min(1,fr.f1/.16)),Io=Math.max(0,Math.min(1,Ct*.42+Ta*.26+Bs*.15+Ao*.12-(1-Ao)*.1-(1-Ro)*.05+.02)),gr=Ta<.22?.55+Ta*2:1,vr=(To.id-.5)*30,Bo=(88+Io*100+(Bs-.5)*38+vr)*gr*(.6+.4*Ao)*(.74+.26*Ro),Lt=(Ke*x+st)*4;ke[Lt]=Math.max(0,Math.min(255,Math.round(Bo*1.02))),ke[Lt+1]=Math.max(0,Math.min(255,Math.round(Bo*.99))),ke[Lt+2]=Math.max(0,Math.min(255,Math.round(Bo*.94))),ke[Lt+3]=255;let Lo=Math.round(Io*255);Le[Lt]=Lo,Le[Lt+1]=Lo,Le[Lt+2]=Lo,Le[Lt+3]=255;let Fo=Math.max(120,Math.min(250,Math.round((.66+(1-Io)*.28+(1-Ro)*.06)*255)));Oe[Lt]=Fo,Oe[Lt+1]=Fo,Oe[Lt+2]=Fo,Oe[Lt+3]=255}}V.putImageData(ge,0,0),H.putImageData(Ne,0,0),ae.putImageData(De,0,0)}let $=Nt(_,5.2),[ue,N]=Pe(x),[de,le]=Pe(x);{let U=lt(8,5101),Y=lt(20,5102),te=lt(48,5103),Q=lt(96,5104),he=lt(192,5105),we=as(22,5106),Se=N.createImageData(x,x),Ce=le.createImageData(x,x),ge=Se.data,Ne=Ce.data;for(let ke=0;ke<x;ke++){let Le=ke/x;for(let Oe=0;Oe<x;Oe++){let Ke=Oe/x,Qe=Ma(Ke,Le,[U,Y,te]),st=Q(Ke,Le)*.65+he(Ke,Le)*.35,Fe=we(Ke,Le),et=Math.max(0,Math.min(1,(Fe.f2-Fe.f1)/.12)),Ct=et*et*(3-2*et),tt=Math.max(0,Math.min(1,Qe*.56+st*.24+Ct*.2)),qe=106+tt*88+(st-.5)*34+(Fe.id-.5)*22-(1-Ct)*16,at=(ke*x+Oe)*4;ge[at]=Math.max(0,Math.min(255,Math.round(qe*1.08))),ge[at+1]=Math.max(0,Math.min(255,Math.round(qe*.96))),ge[at+2]=Math.max(0,Math.min(255,Math.round(qe*.8))),ge[at+3]=255;let Pt=Math.round(Math.max(0,Math.min(1,tt))*255);Ne[at]=Pt,Ne[at+1]=Pt,Ne[at+2]=Pt,Ne[at+3]=255}}N.putImageData(Se,0,0),le.putImageData(Ce,0,0);let De=He(5501);for(let ke=0;ke<2400;ke++){let Le=De()*x,Oe=De()*x,Ke=1+De()*2.9,Qe=86+Math.floor(De()*124),st=Ke*(.58+De()*.5),Fe=De()*Math.PI,et=168+Math.floor(De()*82);N.fillStyle=`rgba(${Qe},${Math.round(Qe*.94)},${Math.round(Qe*.86)},0.66)`,le.fillStyle=`rgba(${et},${et},${et},0.75)`;let Ct=Le<10?[0,x]:Le>x-10?[0,-x]:[0],tt=Oe<10?[0,x]:Oe>x-10?[0,-x]:[0];for(let qe of Ct)for(let at of tt)N.beginPath(),N.ellipse(Le+qe,Oe+at,Ke,st,Fe,0,Math.PI*2),N.fill(),le.beginPath(),le.arc(Le+qe,Oe+at,Ke,0,Math.PI*2),le.fill()}}let Te=Nt(de,4.4),[Ie,Ge]=Pe(x),[Je,Be]=Pe(x);{let U=lt(6,6101),Y=lt(16,6102),te=lt(40,6103),Q=lt(112,6104),he=Ge.createImageData(x,x),we=Be.createImageData(x,x),Se=he.data,Ce=we.data;for(let ge=0;ge<x;ge++){let Ne=ge/x;for(let De=0;De<x;De++){let ke=De/x,Le=Ma(ke,Ne,[U,Y])*.11,Oe=(ke*18+Ne*3+Le*9.5)*Math.PI*2,Ke=Math.pow(.5+.5*Math.sin(Oe+.35*Math.sin(Oe)),1.25),Qe=.5+.5*Math.sin((ke*9-Ne*6+Le*5)*Math.PI*2),st=Ma(ke,Ne,[U,Y,te]),Fe=Q(ke,Ne),et=Math.max(0,Math.min(1,Ke*.52+Qe*.14+st*.24+Fe*.1)),Ct=148+et*68+(Fe-.5)*26,tt=(ge*x+De)*4;Se[tt]=Math.max(0,Math.min(255,Math.round(Ct*1.08))),Se[tt+1]=Math.max(0,Math.min(255,Math.round(Ct*.98))),Se[tt+2]=Math.max(0,Math.min(255,Math.round(Ct*.8))),Se[tt+3]=255;let qe=Math.round(et*255);Ce[tt]=qe,Ce[tt+1]=qe,Ce[tt+2]=qe,Ce[tt+3]=255}}Ge.putImageData(he,0,0),Be.putImageData(we,0,0)}let nt=Nt(Je,4.2),Tt={grass:ho(I),rock:ho(E),soil:ho(ue),sand:ho(Ie)},[wt,G]=Pe(512);G.clearRect(0,0,512,512);{let U=He(7001),Y=(te,Q,he,we,Se)=>{let Ce=te+Math.cos(he)*we,ge=Q+Math.sin(he)*we;G.strokeStyle=Se===0?"#423524":"#3a3320",G.lineWidth=Se===0?7:3.5,G.lineCap="round",G.beginPath(),G.moveTo(te,Q),G.lineTo(Ce,ge),G.stroke();let Ne=Math.max(14,Math.floor(we*.26));for(let De=1;De<=Ne;De++){let ke=De/Ne,Le=te+(Ce-te)*ke,Oe=Q+(ge-Q)*ke,Ke=Math.sin(Math.min(1,ke*.92+.08)*Math.PI*.78)*(Se===0?1.15:.92);for(let Qe of[-1,1])for(let st=0;st<3;st++){let Fe=he+Qe*(.42+U()*.78)+(U()-.5)*.28,et=(8+U()*18)*(.55+Ke*.65),Ct=Le+Math.cos(Fe)*et,tt=Oe+Math.sin(Fe)*et,qe=.42+ke*.34+U()*.24,at=Math.min(255,Math.round(40*qe+18)),Pt=Math.min(255,Math.round(74*qe+28)),Ta=Math.min(255,Math.round(38*qe+16));G.strokeStyle=`rgb(${at},${Pt},${Ta})`,G.lineWidth=1.4+U()*1.6,G.beginPath(),G.moveTo(Le,Oe),G.lineTo(Ct,tt),G.stroke()}}if(Se===0)for(let De=0;De<9;De++){let ke=.08+De/8*.8,Le=te+(Ce-te)*ke,Oe=Q+(ge-Q)*ke,Ke=we*(.54-ke*.46);Y(Le,Oe,he-1.1-U()*.42,Ke,1),Y(Le,Oe,he+1.1+U()*.42,Ke,1)}};Y(256,492,-Math.PI*.5,448,0),Y(256,476,-Math.PI*.5-.42,290,1),Y(256,476,-Math.PI*.5+.42,290,1)}let[Ae,fe]=Pe(512);fe.clearRect(0,0,512,512);{let U=He(7209);fe.strokeStyle="#3d2d1d",fe.lineWidth=6,fe.lineCap="round";for(let Y=0;Y<5;Y++){let te=-Math.PI*.5+(Y-2)*.36;fe.beginPath(),fe.moveTo(256,485),fe.lineTo(256+Math.cos(te)*320,485+Math.sin(te)*320),fe.stroke()}for(let Y=0;Y<280;Y++){let te=Math.pow(U(),.65)*205,Q=U()*Math.PI*2,he=256+Math.cos(Q)*te,we=250+Math.sin(Q)*te*.92,Se=14+U()*18,Ce=26+U()*34,ge=Q+(U()-.5)*.8,Ne=.45+(1-te/240)*.25+U()*.42;fe.save(),fe.translate(he,we),fe.rotate(ge),fe.fillStyle=`rgb(${Math.min(255,Math.round(46*Ne+18))},${Math.min(255,Math.round(145*Ne+34))},${Math.min(255,Math.round(78*Ne+20))})`,fe.beginPath(),fe.moveTo(0,-Ce*.5),fe.quadraticCurveTo(Se*.65,0,0,Ce*.5),fe.quadraticCurveTo(-Se*.65,0,0,-Ce*.5),fe.fill(),fe.restore()}}let[Ze,q]=Pe(512);q.clearRect(0,0,512,512);{let U=He(8123);for(let Y=0;Y<95;Y++){let te=56+U()*400,Q=508,he=150+U()*310,we=(U()-.5)*220,Se=6+U()*11,Ce=q.createLinearGradient(te,Q,te+we,Q-he),ge=U();Ce.addColorStop(0,"rgb(34, 48, 22)"),Ce.addColorStop(.45,`rgb(${68+Math.floor(ge*28)}, ${108+Math.floor(ge*28)}, ${34+Math.floor(ge*16)})`),Ce.addColorStop(1,`rgb(${128+Math.floor(ge*46)}, ${154+Math.floor(ge*36)}, ${56+Math.floor(ge*24)})`),q.fillStyle=Ce,q.beginPath(),q.moveTo(te-Se*.5,Q),q.quadraticCurveTo(te+we*.35-Se*.35,Q-he*.55,te+we,Q-he),q.quadraticCurveTo(te+we*.35+Se*.35,Q-he*.55,te+Se*.5,Q),q.closePath(),q.fill()}}let[Z,_e]=Pe(256),[K,W]=Pe(256);{let U=He(9101);_e.fillStyle="#3d2d20",_e.fillRect(0,0,256,256),W.fillStyle="#707070",W.fillRect(0,0,256,256);for(let Y=0;Y<420;Y++){let te=U()*256,Q=U()*256,he=2+U()*6,we=24+U()*88,Se=U()<.48;_e.fillStyle=Se?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",_e.fillRect(te,Q,he,we),W.fillStyle=Se?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",W.fillRect(te,Q,he,we)}}let ee=Nt(K,3.8),[J,re]=Pe(128),oe=re.createRadialGradient(64,64,4,64,64,62);oe.addColorStop(0,"rgba(10, 18, 13, 0.46)"),oe.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),oe.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),oe.addColorStop(1,"rgba(10, 18, 13, 0.0)"),re.fillStyle=oe,re.fillRect(0,0,128,128);let[ce,se]=Pe(256);se.clearRect(0,0,256,256);{let U=He(6411);se.fillStyle="#261a10",se.fillRect(123,28,10,228);for(let Y=0;Y<34;Y++){let te=Y/34,Q=(112-86*te)*(.62+U()*.48);for(let he of[-1,1])se.save(),se.translate(128,194-170*te),se.rotate(he*(1.93-.92*te+(U()-.5)*.48)),se.drawImage(wt,-Q*.29,-Q,Q*.58,Q),se.restore()}}let[ye,ne]=Pe(256);ne.clearRect(0,0,256,256);{let U=He(7417);ne.fillStyle="#412e1d",ne.fillRect(119,138,18,114);for(let Y=0;Y<95;Y++){let te=U()*Math.PI*2,Q=Math.pow(U(),.55)*86,he=128+Math.cos(te)*Q,we=96+Math.sin(te)*Q*.68,Se=18+U()*20,Ce=.48+(1-we/180)*.4+U()*.22;ne.fillStyle=`rgb(${Math.min(255,Math.round(44*Ce+16))},${Math.min(255,Math.round(138*Ce+30))},${Math.min(255,Math.round(74*Ce+18))})`,ne.beginPath(),ne.arc(he,we,Se,0,Math.PI*2),ne.fill()}}let[ft,We]=Pe(256);We.clearRect(0,0,256,256);{let U=He(4421),Y=4+Math.floor(U()*3),te=[];for(let Q=0;Q<Y;Q++){let he=20+U()*216,we=22+U()*36,Se=he+(U()-.5)*60,Ce=14+U()*110,ge=.7+U()*.3;te.push({bx:he,w:we,tipX:Se,tipY:Ce,mid:Se+(U()-.5)*10,c1:`rgb(${Math.round(190*ge)},${Math.round(184*ge)},${Math.round(176*ge)})`,c2:`rgb(${Math.round(130*ge)},${Math.round(124*ge)},${Math.round(118*ge)})`})}te.sort((Q,he)=>Q.tipY-he.tipY);for(let Q of te)We.fillStyle=Q.c1,We.beginPath(),We.moveTo(Q.tipX,Q.tipY),We.lineTo(Q.mid,Q.tipY+(254-Q.tipY)*.45),We.lineTo(Q.bx-Q.w,254),We.lineTo(Q.bx,254),We.closePath(),We.fill(),We.fillStyle=Q.c2,We.beginPath(),We.moveTo(Q.tipX,Q.tipY),We.lineTo(Q.bx,254),We.lineTo(Q.bx+Q.w,254),We.closePath(),We.fill()}let[gt,St]=Pe(128);St.clearRect(0,0,128,128);{let U=He(5279),Y=2+Math.floor(U()*3);for(let te=0;te<Y;te++){let Q=34+U()*60,he=116-U()*6,we=16+U()*20,Se=10+U()*12,Ce=.72+U()*.28;St.fillStyle=`rgb(${Math.round(176*Ce)},${Math.round(172*Ce)},${Math.round(166*Ce)})`,St.beginPath(),St.ellipse(Q,he,we,Se,0,Math.PI,2*Math.PI),St.lineTo(Q+we,he+4),St.lineTo(Q-we,he+4),St.closePath(),St.fill()}St.fillStyle="rgba(40, 38, 35, 0.35)",St.fillRect(10,118,108,8)}let jt=Ue(a,!0,e,2),Zt=Ue(h,!1,e,2),ia=Ue(r,!1,e,2),be=Ue(u,!0,e,2),Yt=Ue(p,!1,e,2),ct=Ue(w,!1,e,3),ra=Ue(m,!0,e,1),na=Ue(I,!0,e,1),Ca=Ue(F,!1,e,1),Na=Ue(E,!0,e,1),Pa=Ue($,!1,e,1),ga=Ue(ue,!0,e,1),Oa=Ue(Te,!1,e,1),va=Ue(Ie,!0,e,1),ya=Ue(nt,!1,e,1),ys=Ue(wt,!0,e,1,!0),bs=Ue(Ae,!0,e,1,!0),Ms=Ue(ce,!0,e,1,!0),xs=Ue(ye,!0,e,1,!0),ws=Ue(ft,!0,e,1,!0),Ss=Ue(gt,!0,e,1,!0),Cs=Ue(Ze,!0,e,1,!0),Ps=Ue(Z,!0,e,1),Ts=Ue(ee,!1,e,1),ks=Ue(J,!0,e,1,!0),As=Ue(_,!1,e,4),Rs=Ue(X,!1,e,4),Is=Zr();return{cloudNoise:Is,hullPanelMap:jt,hullPanelNormal:Zt,hullPanelRoughness:ia,heatshieldMap:be,heatshieldBump:Yt,goldFoilBump:ct,solarCellMap:ra,grassAlbedo:na,grassNormal:Ca,rockAlbedo:Na,rockNormal:Pa,soilAlbedo:ga,soilNormal:Oa,sandAlbedo:va,sandNormal:ya,detailMeans:Tt,pineBoughMap:ys,jungleLeafMap:bs,pineBillboardMap:Ms,jungleBillboardMap:xs,spireBillboardMap:ws,rockBillboardMap:Ss,grassBladeMap:Cs,barkMap:Ps,barkNormal:Ts,softShadowDisc:ks,terrainDetailBump:As,terrainDetailRoughness:Rs,dispose:()=>{Is.dispose(),jt.dispose(),Zt.dispose(),ia.dispose(),be.dispose(),Yt.dispose(),ct.dispose(),ra.dispose(),na.dispose(),Ca.dispose(),Na.dispose(),Pa.dispose(),ga.dispose(),Oa.dispose(),va.dispose(),ya.dispose(),ys.dispose(),bs.dispose(),Ms.dispose(),xs.dispose(),ws.dispose(),Ss.dispose(),Cs.dispose(),Ps.dispose(),Ts.dispose(),ks.dispose(),As.dispose(),Rs.dispose()}}}var ot=globalThis.THREE,xa=.49,Jr=new ot.Vector3(0,Math.cos(xa),Math.sin(xa)),os=36e5,en=42e5,da=2,Li=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function tn(o,e){for(let t=0;t<500;t++){let a=2*o()-1,s=o()*Math.PI*2,i=Math.sqrt(1-a*a),n=new ot.Vector3(i*Math.cos(s),a,i*Math.sin(s));if(Math.abs(n.dot(Jr))>=e)return n}return new ot.Vector3(.6,.6,.5).normalize()}function an(o){let e=He(o+4201),t=13e3,a=2400,i=t+a+120,n=new Float32Array(i*3),r=new Float32Array(i*3),l=new Float32Array(i),c=new Float32Array(i);for(let p=0;p<i;p++){let g=p>=t+a,f=!g&&p>=t,v=e()<(g?.5:.62),T=e()*Math.PI*2,w=v?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),y=Math.sin(w),m=y*Math.cos(T),M=Math.cos(w),C=y*Math.sin(T),b=M*Math.cos(xa)-C*Math.sin(xa),k=M*Math.sin(xa)+C*Math.cos(xa);M=b,C=k,n[p*3]=m*os,n[p*3+1]=M*os,n[p*3+2]=C*os;let S=Li[Math.floor(e()*Li.length)],x;g?x=.9+e()*.35:f?x=.35+Math.pow(e(),1.6)*.55:x=Math.pow(e(),2.6)*.7+.1,r[p*3]=S[0]*x,r[p*3+1]=S[1]*x,r[p*3+2]=S[2]*x,g?(l[p]=2.2+e()*1.2,c[p]=1):f?l[p]=1.4+Math.pow(e(),3)*1.2:l[p]=.9+Math.pow(e(),4)*1.1}let h=new ot.BufferGeometry;h.setAttribute("position",new ot.BufferAttribute(n,3)),h.setAttribute("color",new ot.BufferAttribute(r,3)),h.setAttribute("aSize",new ot.BufferAttribute(l,1)),h.setAttribute("aBright",new ot.BufferAttribute(c,1));let u=new ot.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:ot.AdditiveBlending}),d=new ot.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function Ea(o,e){let t=new Float32Array(o.length*e);return o.forEach((a,s)=>{t[s*e]=a.x,t[s*e+1]=a.y,t[s*e+2]=a.z,e===4&&(t[s*e+3]=a.w)}),t}function on(o){let e=He(o+9173),t=[],a=[],s=[],i=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let l=0;l<da;l++){let c=tn(e,.45),h=Math.abs(c.y)<.9?new ot.Vector3(0,1,0):new ot.Vector3(1,0,0),u=new ot.Vector3().crossVectors(h,c).normalize(),d=new ot.Vector3().crossVectors(c,u).normalize(),p=r[l%r.length],g=f=>f[0]+(f[1]-f[0])*e();t.push(c),a.push(u),s.push(d),i.push(new ot.Vector4(g(p.radius),g(p.ratio),e()*Math.PI,g(p.bright))),n.push(new ot.Vector3(...p.color))}return{dirs:t,us:a,vs:s,params:i,colors:n}}function uo(o){let e=new ot.Group,t=an(o),a=on(o);e.add(t.points);let s=new ot.SphereGeometry(en,48,32),i=new ot.ShaderMaterial({side:ot.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:Ea(a.dirs,3)},uGalU:{value:Ea(a.us,3)},uGalV:{value:Ea(a.vs,3)},uGalP:{value:Ea(a.params,4)},uGalCol:{value:Ea(a.colors,3)}},vertexShader:`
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
      uniform vec3 uGalDir[${da}];
      uniform vec3 uGalU[${da}];
      uniform vec3 uGalV[${da}];
      uniform vec4 uGalP[${da}];
      uniform vec3 uGalCol[${da}];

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
        for (int i = 0; i < ${da}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `}),n=new ot.Mesh(s,i);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let l=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=l,i.uniforms.uStarVisibility.value=l,t.points.visible=l>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),s.dispose(),i.dispose()}}}var Fi=2.2,is=1.52,wa=.43,rs=.12,po=.121;function ss(o,e){return ze(o,pe(e,-It(o,e)))}function Ei(o,e){return{localDir:o,forward:ve(ss(e,o)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function Gi(o,e,t){let a=it(o.forward,o.localDir);o.forward=ve(ze(pe(o.forward,Math.cos(e)),pe(a,Math.sin(e)))),o.facingYaw-=e,o.pitch=Math.max(-.65,Math.min(1.24,o.pitch+t))}function Di(o,e){o.height===0&&o.verticalSpeed===0&&(o.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),o.landing=0)}function _i(o,e,t,a,s,i){if(e===0)return;o.time+=e;let n=it(o.forward,o.localDir),r=ze(pe(o.forward,t),pe(n,a)),l=pe(r,Fi/Math.max(1,Math.hypot(t,a))),c=o.height>0||o.verticalSpeed>0,h=Math.exp(-(c?2.6:15)*e);if(o.velocity=ze(pe(o.velocity,h),pe(l,1-h)),o.speed=Re(o.velocity),o.speed>.01){let d=Math.atan2(It(o.velocity,n),It(o.velocity,o.forward))-o.facingYaw;o.facingYaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-16*e)),o.localDir=ve(ze(o.localDir,pe(o.velocity,e/(s*1e3)))),o.forward=ve(ss(o.forward,o.localDir)),o.velocity=ss(o.velocity,o.localDir),c||(o.phase=(o.phase+o.speed*e/is)%1)}o.landing*=Math.exp(-10*e),c&&(o.height+=(o.verticalSpeed-i*e*.5)*e,o.verticalSpeed-=i*e,o.height<=0&&(o.height=0,o.verticalSpeed=0,o.landing=1))}function zi(o,e=0,t=0){let a=Math.min(1,o.height/.28),s=Math.min(1,o.speed/Fi)*(1-a),i=o.phase*2*Math.PI,n=Math.sin(i)*s,r=Math.cos(i)*s,l=Math.abs(po*t-is*.25*r*e);return{hips:.96-(.052+.04*Math.cos(2*i))*s-.085*o.landing-l,walk:s,air:a,sway:n,swing:r,slopeForward:e,slopeRight:t}}function Vi(o,e,{hips:t,walk:a,air:s,slopeForward:i,slopeRight:n}){let r=(o+(e===1?.5:0))%1,l=Math.max(0,2*r-1),c=Math.sin(Math.PI*l),u=(.25-r+l*l*(3-2*l))*is*a-e*.18*s,d=u*i+e*po*n,p=t-rs-d-.16*c*c*a-(.17-e*.07)*s,g=Math.acos(Math.min(1,Math.hypot(p,u)/(2*wa))),f=Math.atan2(u,p)+g,v=-2*g,T=Math.atan(i)-f-v-.34*c*c*a-.3*s;return{hip:f,knee:v,ankle:T}}var $e=globalThis.THREE;function sn(o,e,t,a){let s=new $e.BoxGeometry(1,1,1,5,5,5),{position:i,normal:n}=s.attributes,r=new $e.Vector3(o/2-a,e/2-a,t/2-a),l=new $e.Vector3;for(let c=0;c<i.count;c++){l.fromBufferAttribute(i,c);let h=Math.sign(l.x),u=Math.sign(l.y),d=Math.sign(l.z);l.set(l.x-h*.1,l.y-u*.1,l.z-d*.1).normalize(),n.setXYZ(c,l.x,l.y,l.z),i.setXYZ(c,r.x*h+a*l.x,r.y*u+a*l.y,r.z*d+a*l.z)}return s}function rn(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new $e.CanvasTexture(o);return t.colorSpace=$e.SRGBColorSpace,t}function Ni(o){let e=new $e.Group;e.scale.setScalar(.001),e.name="astronaut";let t=Ri(),a=rn(),s=(A,L,B,F)=>new $e.MeshStandardMaterial({color:A,roughness:L,metalness:B,...F}),i=s(16776434,.84,0,{...t,normalScale:new $e.Vector2(.68,.68)}),n=s(16119802,.32,.22),r=s(16736798,.42,.16),l=s(2634564,.76,.06,t),c=s(7767704,.34,.68),h=s(1383465,.64,.04),u=new $e.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=s(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function p(A,L,B,F,E){return L.position.set(B,F,E),A.add(L),L}let g=(A,L,B,F)=>p(A,new $e.Group,L,B,F);function f(A,L,B,F,E,V){let _=new $e.Mesh(B,L);return _.castShadow=!0,_.receiveShadow=!0,p(A,_,F,E,V)}let v=(A,L,B,F,E,V,_,H,X)=>f(A,L,sn(V,_,H,X),B,F,E);function T(A,L,B,F,E,V,_,H){let X=f(A,L,new $e.SphereGeometry(1,24,16),B,F,E);return X.scale.set(V,_,H),X}let w=(A,L,B,F,E)=>f(A,L,new $e.CylinderGeometry(F,F,E,24),0,B,0);function y(A,L,B){let F=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([E,V])=>new $e.Vector2(E*B,-V*L));f(A,i,new $e.LatheGeometry(F,20),0,0,0)}let m=p(e,new $e.Mesh(new $e.PlaneGeometry(1.18,.9),new $e.MeshBasicMaterial({map:o.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);m.rotation.x=-Math.PI/2;let M=g(e,0,0,0);v(M,l,0,.015,0,.43,.25,.32,.11);let C=g(M,0,.055,0);v(C,i,0,.25,0,.466,.55,.36,.134),v(C,h,0,.033,0,.47,.09,.37,.04),v(C,c,0,.033,-.181,.14,.074,.04,.016),v(C,n,0,.387,-.014,.51,.264,.37,.102),v(C,l,0,.32,-.202,.287,.19,.081,.032),v(C,r,0,.357,-.244,.237,.065,.02,.009),v(C,d,.05,.29,-.244,.117,.021,.014,.006),w(C,l,.523,.184,.067),w(C,c,.561,.193,.033);let b=g(C,0,.716,-.015);T(b,n,0,0,0,.203,.206,.21);for(let[A,L,B,F]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])f(b,A,new $e.SphereGeometry(L,36,22,1.5*Math.PI-B,2*B,Math.PI/2-F,2*F),0,0,0);v(b,c,0,-.024,.198,.14,.065,.028,.012),v(b,d,0,-.024,.214,.091,.016,.008,.003);let k=g(C,0,.284,.237);v(k,l,0,0,-.03,.42,.55,.17,.057),v(k,n,0,.013,.054,.36,.51,.181,.048),v(k,c,0,.056,.145,.302,.325,.021,.01),f(k,s(16777215,.49,.13,{map:a}),new $e.PlaneGeometry(.28,.3),0,.056,.157),v(k,h,0,-.163,.144,.29,.07,.028,.012),v(k,d,.055,-.163,.16,.124,.018,.008,.003);let S=[];for(let A of[-1,1]){let L=g(b,A*.192,-.012,0);L.rotation.z=-A*Math.PI/2,w(L,h,0,.082,.045),w(L,n,.027,.066,.032),w(L,r,.045,.039,.009);let B=g(k,A*.198,0,.014);f(B,c,new $e.CapsuleGeometry(.053,.302,6,16),0,0,0),w(B,r,.088,.055,.065),w(B,h,-.103,.056,.037);let F=new $e.CatmullRomCurve3([new $e.Vector3(A*.193,.14,.25),new $e.Vector3(A*.245,.015,.21),new $e.Vector3(A*.244,.003,-.054),new $e.Vector3(A*.133,.18,-.173)]);f(C,c,new $e.TubeGeometry(F,18,.022,8),0,0,0),T(C,r,A*.133,.18,-.173,.041,.041,.036);let E=g(M,A*po,0,0);y(E,wa,.12),v(E,n,A*.101,-.21,.008,.058,.167,.153,.024),w(E,r,-.3,.11,.044);let V=g(E,0,-wa,0);T(V,l,0,0,0,.104,.124,.106),v(V,c,0,0,-.086,.172,.161,.084,.04),y(V,wa,.108),w(V,c,-.294,.101,.049);let _=g(V,0,-wa,0);w(_,l,.035,.098,.16),v(_,h,0,-rs+.032,-.046,.213,.064,.343,.025),v(_,n,0,-.014,-.042,.205,.132,.31,.061),v(_,c,0,-.034,-.165,.204,.077,.104,.035);let H=g(C,A*.288,.424,0);y(H,.312,.095),T(H,n,0,0,0,.109,.112,.12),w(H,r,-.097,.099,.055);let X=g(H,0,-.312,0);T(X,l,0,0,0,.081,.091,.084),y(X,.25,.089),w(X,c,-.21,.082,.054),w(X,r,-.25,.076,.033);let ae=g(X,0,-.272,0);T(ae,h,0,-.069,0,.065,.102,.077),T(ae,n,A*.027,-.04,0,.052,.073,.071),T(ae,l,-A*.042,-.058,-.057,.031,.056,.033),S.push({side:A,hip:E,knee:V,ankle:_,shoulder:H,elbow:X,wrist:ae})}function x(A,L){let F=(1-Math.min(1,A.height/.28))/Math.max(.94,L.y),E=zi(A,$e.MathUtils.clamp(L.z*F,-.35,.35),$e.MathUtils.clamp(-L.x*F,-.35,.35)),{hips:V,walk:_,air:H,sway:X,swing:ae}=E,$=Math.sin(A.time*2.3)*(1-_);m.material.opacity=1/(1+2*A.height),m.quaternion.setFromUnitVectors(new $e.Vector3(0,0,1),L),M.position.set(.027*X,V+A.height,0),C.position.y=.055+.006*$,C.rotation.set(-.045-.104*_-.15*A.landing,.14*ae,.047*X),b.rotation.set(-C.rotation.x*.74+.023*$,-.1*ae,-.035*X);for(let{side:ue,hip:N,knee:de,ankle:le,shoulder:Te,elbow:Ie,wrist:Ge}of S){let Je=Vi(A.phase,ue,E);N.rotation.x=Je.hip,de.rotation.x=Je.knee,le.rotation.x=Je.ankle,le.rotation.z=Math.atan(E.slopeRight),Te.rotation.set(-.14+ue*(.47*ae+.38*H),0,ue*(.1+.4*H+.065*_+.015*$)),Ie.rotation.x=.33+.28*_+.17*ue*ae+.32*H,Ge.rotation.x=-.14+.09*ue*X}}function I(){let A=new Set;e.traverse(L=>{L.isMesh&&(L.geometry.dispose(),A.add(L.material))});for(let L of A)L.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:x,dispose:I}}var Ye=globalThis.THREE;function mo(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ot(o,e,{repeat:t=!0,anisotropy:a=8}={}){let s=new Ye.CanvasTexture(o);return s.wrapS=s.wrapT=t?Ye.RepeatWrapping:Ye.ClampToEdgeWrapping,s.colorSpace=e?Ye.SRGBColorSpace:Ye.NoColorSpace,s.anisotropy=a,s.generateMipmaps=!0,s.minFilter=Ye.LinearMipmapLinearFilter,s.magFilter=Ye.LinearFilter,s.needsUpdate=!0,s}function Ga(o,e,t,a,s=!0){let i=Math.floor(e*.9);for(let n=0;n<i;n++){let r=t()*e,l=t()*e,c=24+t()*(e*.28),h=t()>.5?255:0;o.fillStyle=`rgba(${h},${h},${h},${a*t()})`,s?(o.fillRect(r,l,c,1),r+c>e&&o.fillRect(r-e,l,c,1)):(o.fillRect(l,r,1,c),r+c>e&&o.fillRect(l,r-e,1,c))}}function ua(o,e,t,a,s){for(let i=0;i<a;i++){let n=t()>.5?255:0;o.fillStyle=`rgba(${n},${n},${n},${s*t()})`,o.fillRect(t()*e,t()*e,1+t()*1.5,1+t()*1.5)}}function Oi(o,e,t,a,s,i,n,{seamW:r=3,chamfer:l=7,shade:c=.48,roughGroove:h="#c8c8c8"}={}){e.fillStyle="#b0b0b0",e.fillRect(a+r,s+r,i-r*2,n-r*2),e.fillStyle="#cfcfcf",e.fillRect(a+l,s+l,i-l*2,n-l*2),e.fillStyle="#181818",e.fillRect(a,s,i,r),e.fillRect(a,s,r,n),e.fillRect(a+i-r,s,r,n),e.fillRect(a,s+n-r,i,r),o.fillStyle=`rgba(8,12,18,${c})`,o.fillRect(a,s,i,r),o.fillRect(a,s,r,n),o.fillRect(a+i-r,s,r,n),o.fillRect(a,s+n-r,i,r),o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(a+r,s+r,i-r*2,2),o.fillRect(a+r,s+r,2,n-r*2),o.fillStyle="rgba(0,0,0,0.12)",o.fillRect(a+r,s+n-r-2,i-r*2,2),o.fillRect(a+i-r-2,s+r,2,n-r*2),t.fillStyle=h,t.fillRect(a,s,i,r+2),t.fillRect(a,s,r+2,n),t.fillRect(a+i-r-2,s,r+2,n),t.fillRect(a,s+n-r-2,i,r+2)}function Hi(o,e,t,a,s){o.fillStyle="rgba(18,22,28,0.55)",o.beginPath(),o.arc(a,s,3.6,0,Math.PI*2),o.fill(),o.fillStyle="rgba(205,214,224,0.55)",o.beginPath(),o.arc(a-.5,s-.5,2.2,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(20,26,32,0.55)",o.lineWidth=1,o.beginPath(),o.moveTo(a-1.6,s),o.lineTo(a+1.6,s),o.stroke(),e.fillStyle="#555555",e.beginPath(),e.arc(a,s,4,0,Math.PI*2),e.fill(),e.fillStyle="#dfdfdf",e.beginPath(),e.arc(a,s,2.2,0,Math.PI*2),e.fill(),t.fillStyle="#505050",t.beginPath(),t.arc(a,s,3.2,0,Math.PI*2),t.fill()}function ns({seed:o,base:e,roughBase:t="#8a8a8a",accent:a="#4aa8d8",vents:s=!0,acoustic:i=!1,wear:n=.35,normalStrength:r=2.2}){let h=mo(o),[u,d]=Pe(512),[p,g]=Pe(512),[f,v]=Pe(512);d.fillStyle=e,d.fillRect(0,0,512,512),g.fillStyle="#a0a0a0",g.fillRect(0,0,512,512),v.fillStyle=t,v.fillRect(0,0,512,512);for(let T=0;T<2;T++)for(let w=0;w<2;w++){let y=w*256,m=T*256,M=(h()-.5)*.08;d.fillStyle=M>0?`rgba(255,255,255,${M})`:`rgba(0,0,0,${-M})`,d.fillRect(y,m,256,256);let C=Math.round(125+(h()-.5)*26);if(v.fillStyle=`rgb(${C},${C},${C})`,v.fillRect(y+4,m+4,248,248),Oi(d,g,v,y,m,256,256,{seamW:3,chamfer:8,shade:.52}),(w+T)%2===1){let S=m+Math.round(158.72);g.fillStyle="#3a3a3a",g.fillRect(y+10,S,236,2),d.fillStyle="rgba(0,0,0,0.28)",d.fillRect(y+10,S,236,2),d.fillStyle="rgba(255,255,255,0.08)",d.fillRect(y+10,S+2,236,1)}let b=18;for(let[S,x]of[[b,b],[256-b,b],[b,256-b],[256-b,256-b]])Hi(d,g,v,y+S,m+x);let k=(w*2+T+o%4)%4;if(s&&k===0){let S=y+48,x=160;d.fillStyle="rgba(10,14,20,0.25)",d.fillRect(S-6,m+74,x+12,108),g.fillStyle="#888888",g.fillRect(S-6,m+74,x+12,108);for(let I=0;I<8;I++){let A=m+82+I*12;g.fillStyle="#181818",g.fillRect(S,A,x,5),g.fillStyle="#d8d8d8",g.fillRect(S,A+5,x,3),d.fillStyle="rgba(6,9,14,0.82)",d.fillRect(S,A,x,5),d.fillStyle="rgba(255,255,255,0.09)",d.fillRect(S,A+5,x,2)}}else if(i&&k===1){let S=y+36,x=m+44,I=184,A=168;d.strokeStyle="rgba(0,0,0,0.22)",d.lineWidth=1.5,d.strokeRect(S,x,I,A),d.fillStyle="rgba(12,18,24,0.28)",g.fillStyle="#686868";for(let L=x+8;L<x+A-4;L+=8)for(let B=S+8;B<S+I-4;B+=8)d.fillRect(B,L,2,2),g.fillRect(B,L,2,2)}else if(k===2){let S=y+81.92,x=m+256*.44,I=256*.36;g.fillStyle="#484848",g.fillRect(S,x,I,14),g.fillStyle="#e0e0e0",g.fillRect(S+4,x+4,I-8,6),d.fillStyle="rgba(12,16,22,0.55)",d.fillRect(S,x,I,14),d.fillStyle="rgba(180,192,204,0.38)",d.fillRect(S+4,x+4,I-8,5),d.fillStyle=a,d.globalAlpha=.72,d.fillRect(S,x+24,34,4),d.fillStyle="rgba(210,220,232,0.4)",d.fillRect(S+40,x+24,18,4),d.globalAlpha=1}else k===3&&n>.4&&(d.fillStyle="rgba(225,170,65,0.48)",d.fillRect(y+22,m+256-32,28,5),d.fillStyle="rgba(200,210,220,0.28)",d.fillRect(y+56,m+256-32,14,5),d.fillRect(y+74,m+256-32,8,5))}Ga(d,512,h,.032),Ga(g,512,h,.04),Ga(v,512,h,.06),ua(d,512,h,700*n,.08),ua(v,512,h,1200*n,.18);for(let T=0;T<18;T++){let w=h()*512,y=(h()>.5?1:0)*256,m=24+h()*34,M=d.createLinearGradient(0,y,0,y+m);M.addColorStop(0,`rgba(0,0,0,${.08*n*h()})`),M.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=M,d.fillRect(w,y,6+h()*18,m)}return{map:Ot(u,!0),normal:Ot(Nt(p,r),!1),rough:Ot(f,!1)}}function nn(){let t=mo(99),[a,s]=Pe(512),[i,n]=Pe(512),[r,l]=Pe(512);s.fillStyle="#2b323c",s.fillRect(0,0,512,512),n.fillStyle="#8a8a8a",n.fillRect(0,0,512,512),l.fillStyle="#888888",l.fillRect(0,0,512,512);for(let c=0;c<2;c++)for(let h=0;h<2;h++){let u=h*256,d=c*256;Oi(s,n,l,u,d,256,256,{seamW:4,chamfer:10,shade:.72,roughGroove:"#dcdcdc"});let p=22;s.fillStyle="rgba(18,22,28,0.42)",s.fillRect(u+p,d+p,256-p*2,256-p*2),n.fillStyle="#767676",n.fillRect(u+p,d+p,256-p*2,256-p*2),l.fillStyle="#9c9c9c",l.fillRect(u+p,d+p,256-p*2,256-p*2);let g=(h+c)%2===0,f=12;for(let v=d+p+6;v<d+256-p-6;v+=f)for(let T=u+p+6;T<u+256-p-6;T+=f){let w=g?8:3,y=g?3:8;n.fillStyle="#d4d4d4",n.fillRect(T,v,w,y),s.fillStyle="rgba(128,142,158,0.22)",s.fillRect(T,v,w,y),l.fillStyle="#626262",l.fillRect(T,v,w,y)}for(let[v,T]of[[14,14],[242,14],[14,242],[242,242]])Hi(s,n,l,u+v,d+T)}return Ga(s,512,t,.035),Ga(l,512,t,.08,!1),ua(s,512,t,1400,.07),ua(l,512,t,1800,.16),{map:Ot(a,!0),normal:Ot(Nt(i,2),!1),rough:Ot(r,!1)}}function ln(){let e=mo(404),[t,a]=Pe(256),[s,i]=Pe(256),[n,r]=Pe(256);a.fillStyle="#323c4a",a.fillRect(0,0,256,256),i.fillStyle="#989898",i.fillRect(0,0,256,256),r.fillStyle="#909090",r.fillRect(0,0,256,256);let l=32;for(let c=0;c<256;c+=l){let h=i.createLinearGradient(0,c,0,c+l);h.addColorStop(0,"#383838"),h.addColorStop(.18,"#c2c2c2"),h.addColorStop(.5,"#e0e0e0"),h.addColorStop(.82,"#c2c2c2"),h.addColorStop(1,"#383838"),i.fillStyle=h,i.fillRect(0,c,256,l);let u=a.createLinearGradient(0,c,0,c+l);u.addColorStop(0,"rgba(0,0,0,0.34)"),u.addColorStop(.22,"rgba(255,255,255,0.05)"),u.addColorStop(.5,"rgba(255,255,255,0.08)"),u.addColorStop(.85,"rgba(0,0,0,0.08)"),u.addColorStop(1,"rgba(0,0,0,0.34)"),a.fillStyle=u,a.fillRect(0,c,256,l),a.fillStyle="rgba(180,195,212,0.28)";for(let d=2;d<256;d+=8)a.fillRect(d,c+2,4,1)}return ua(a,256,e,2200,.06),ua(i,256,e,2600,.12),ua(r,256,e,2e3,.15),{map:Ot(t,!0,{anisotropy:4}),normal:Ot(Nt(s,1.8),!1,{anisotropy:4}),rough:Ot(n,!1,{anisotropy:4})}}function cn(){let[t,a]=Pe(512);t.height=128;let s=mo(712);a.fillStyle="#262d36",a.fillRect(0,0,512,128),a.save(),a.beginPath(),a.rect(14,18,484,92),a.clip(),a.fillStyle="#1b2027",a.fillRect(14,18,484,92),a.fillStyle="#c88d32";for(let i=-4;i<24;i++)a.beginPath(),a.moveTo(i*34,128),a.lineTo(i*34+17,128),a.lineTo(i*34+54,0),a.lineTo(i*34+37,0),a.closePath(),a.fill();a.restore(),a.strokeStyle="#5c6876",a.lineWidth=4,a.strokeRect(4,4,504,120);for(let i=0;i<350;i++)a.fillStyle=`rgba(38,45,54,${.15+s()*.35})`,a.fillRect(s()*512,s()*128,2+s()*14,1+s()*3);return Ot(t,!0,{repeat:!1,anisotropy:4})}var sa={vessel:0,nav:1,engineering:2,quarters:3,hydro:4,airlock:5,bridge:6,caution:7};function hn(){let[n,r]=Pe(1024);return n.height=512,[{title:"USV APHELION-01",sub:"DEEP SPACE EXPLORATION VESSEL \xB7 DECK A",accent:"#62c8eb",code:"01"},{title:"ASTROMETRICS",sub:"STAR NAVIGATION \xB7 ORBITAL TELEMETRY",accent:"#62c8eb",code:"02"},{title:"ENGINEERING BAY",sub:"FUSION CORE \xB7 SHIP CONFIGURATION",accent:"#e5a04d",code:"03"},{title:"CREW BERTHING",sub:"HABITATION PODS \xB7 DECK A PORT",accent:"#9fb8cf",code:"04"},{title:"HYDROPONICS",sub:"CLOSED-LOOP LIFE SUPPORT \xB7 O2",accent:"#6ad18c",code:"05"},{title:"AFT AIRLOCK",sub:"PRESSURE BULKHEAD \xB7 EVA ACCESS",accent:"#e5a04d",code:"06"},{title:"FLIGHT DECK",sub:"COMMAND & HELM OPERATIONS",accent:"#62c8eb",code:"00"},{title:"AIRLOCK CHAMBER",sub:"VERIFY EXTERIOR PRESSURE BEFORE EVA",accent:"#e5a04d",code:"!"}].forEach((c,h)=>{let u=h%2,d=Math.floor(h/2),p=u*512,g=d*128,f=8,v=512-f*2,T=128-f*2,w=r.createLinearGradient(p,g,p,g+128);w.addColorStop(0,"#1c232d"),w.addColorStop(.5,"#151b23"),w.addColorStop(1,"#10151c"),r.fillStyle=w,r.fillRect(p+f,g+f,v,T),r.strokeStyle="rgba(180,198,218,0.34)",r.lineWidth=2,r.strokeRect(p+f+2,g+f+2,v-4,T-4),r.fillStyle=c.accent,r.fillRect(p+f+14,g+f+18,6,T-36),r.fillStyle="rgba(255,255,255,0.06)",r.fillRect(p+f+28,g+f+18,52,T-36),r.fillStyle=c.accent,r.font='700 26px Oxanium, "JetBrains Mono", monospace',r.textAlign="center",r.textBaseline="middle",r.fillText(c.code,p+f+54,g+128*.5),r.textAlign="left",r.fillStyle="#e6eef6",r.font='700 32px Oxanium, "JetBrains Mono", monospace',r.fillText(c.title,p+f+98,g+128*.39),r.fillStyle="rgba(176,196,216,0.78)",r.font='500 15px "JetBrains Mono", monospace',r.fillText(c.sub,p+f+98,g+128*.69),r.fillStyle="rgba(190,206,222,0.45)";for(let[y,m]of[[10,10],[v-10,10],[10,T-10],[v-10,T-10]])r.beginPath(),r.arc(p+f+y,g+f+m,2.5,0,Math.PI*2),r.fill()}),Ot(n,!0,{repeat:!1,anisotropy:8})}function dn(){let[o,e]=Pe(256);o.height=8,e.fillStyle="#7a7a7a",e.fillRect(0,0,256,8);let t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,0.32)"),t.addColorStop(.88,"rgba(255,255,255,0.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,8);let a=new Ye.CanvasTexture(o);return a.wrapS=a.wrapT=Ye.RepeatWrapping,a.colorSpace=Ye.SRGBColorSpace,a.generateMipmaps=!1,a.minFilter=Ye.LinearFilter,a.magFilter=Ye.LinearFilter,a}function un(o){let e=new Ye.Scene,t=new Ye.Mesh(new Ye.BoxGeometry(16,7,30),new Ye.MeshBasicMaterial({color:2502201,side:Ye.BackSide}));e.add(t);let a=new Ye.Mesh(new Ye.PlaneGeometry(16,30),new Ye.MeshBasicMaterial({color:1053723,side:Ye.DoubleSide}));a.rotation.x=-Math.PI/2,a.position.y=-3.45,e.add(a);let s=(r,l,c,h,u,d,p,g=0,f=0)=>{let v=new Ye.Mesh(new Ye.PlaneGeometry(r,l),new Ye.MeshBasicMaterial({color:new Ye.Color(c).multiplyScalar(h),side:Ye.DoubleSide,toneMapped:!1}));v.position.set(u,d,p),v.rotation.set(g,f,0),e.add(v)};for(let r=-2;r<=2;r++)s(4.2,1.3,16773856,5.2,0,3.42,r*5.2,Math.PI/2);s(7.5,2.8,12115199,2.8,0,.5,-14.8,0,0),s(5.5,2,11064568,2.2,7.9,.7,-3.5,0,Math.PI/2),s(5.5,2,11064568,1.8,-7.9,.7,-3.5,0,Math.PI/2),s(4,1.6,16765604,2.4,0,1.4,14.8,0,0),s(2.6,2.6,5691647,2.6,0,-1.6,-4,Math.PI/2);let i=new Ye.PMREMGenerator(o),n=i.fromScene(e,.035);return i.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),n}function $i(o){let e=ns({seed:7,base:"#c8cfd8",roughBase:"#969696",accent:"#4aa8d8",vents:!1,acoustic:!0,wear:.28,normalStrength:1.9}),t=ns({seed:21,base:"#404a56",roughBase:"#7a7a7a",accent:"#e29a42",vents:!0,acoustic:!1,wear:.52,normalStrength:2.3}),a=ns({seed:33,base:"#bcc4ce",roughBase:"#9a9a9a",accent:"#62b4d8",vents:!1,acoustic:!0,wear:.2,normalStrength:1.6}),s=nn(),i=ln(),n=cn(),r=hn(),l=dn(),c=un(o),h=[e,t,a,s,i];return{wallLight:e,wallDark:t,ceiling:a,floor:s,upholstery:i,hazardPlate:n,plaqueAtlas:r,flowCyan:l,env:c.texture,dispose(){for(let u of h)for(let d of Object.keys(u))u[d].dispose();n.dispose(),r.dispose(),l.dispose(),c.dispose()}}}var P=globalThis.THREE,j=-1.5,Me=1.8,pn=1.68,mn=.34,ls=2.7,Sa=-9,Bt=8,fo=-5.5,At=3.8,go=2.6,Yi=[[-go,Sa],[go,Sa],[At,fo],[At,Bt],[-At,Bt],[-At,fo]],Dt={x:0,z:-3},Ui=j+1.24,fn=new P.Vector3(0,j+1.44,-.52),qi=-.12,qt=.36,cs=j+1.02,Wi=0,Da=1,ds={terrestrial:4891647,volcanic:16738874,gas_giant:15254666,ringed_ice_giant:9427199,emerald_jungle:5693583,cryogenic:12577023,barren_crater:12103069},gn=[{type:"circle",x:Dt.x,z:Dt.z,r:1.62},{type:"circle",x:0,z:-.35,r:.44},{type:"box",x0:-2.55,x1:2.55,z0:-9,z1:-7.95},{type:"circle",x:-1.45,z:-7.25,r:.44},{type:"circle",x:1.45,z:-7.25,r:.44},{type:"circle",x:-3.08,z:1,r:.8},{type:"box",x0:-3.8,x1:-2.85,z0:2.05,z1:3.55},{type:"box",x0:2.75,x1:3.8,z0:-.45,z1:2.3},{type:"box",x0:-3.8,x1:-2.62,z0:4.2,z1:7.45},{type:"box",x0:2.6,x1:3.8,z0:4.2,z1:7.45},{type:"box",x0:-3.8,x1:-1.25,z0:7.35,z1:8},{type:"box",x0:1.25,x1:3.8,z0:7.35,z1:8}],vn=[{id:"helm",x:0,z:-.9,range:2.15,label:"Take the helm"},{id:"map",x:2.35,z:.9,range:1.95,label:"Open the star map"},{id:"hangar",x:-2.1,z:2.75,range:1.85,label:"Ship configuration"},{id:"airlock",x:0,z:6.7,range:1.95,label:"Airlock"}];function Ki(o,e=0,t=0,a=0){let s=o.attributes.position,i=o.attributes.normal,n=o.attributes.uv;if(!s||!i||!n)return o;for(let r=0;r<s.count;r++){let l=Math.abs(i.getX(r)),c=Math.abs(i.getY(r)),h=Math.abs(i.getZ(r)),u=s.getX(r)+e,d=s.getY(r)+t,p=s.getZ(r)+a;l>=c&&l>=h?n.setXY(r,p*.5,d*.5):c>=h?n.setXY(r,u*.5,p*.5):n.setXY(r,u*.5,d*.5)}return o}function yn(o=[]){let e=new P.Shape;Yi.forEach(([t,a],s)=>s?e.lineTo(t,-a):e.moveTo(t,-a));for(let[t,a,s,i]of o){let n=new P.Path;n.moveTo(t,-s),n.lineTo(t,-i),n.lineTo(a,-i),n.lineTo(a,-s),n.closePath(),e.holes.push(n)}return e}function ji(o,e,t){let a=new P.ExtrudeGeometry(yn(o),{depth:e,bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,t,0);let s=a.attributes.uv;for(let i=0;i<s.count;i++)s.setXY(i,s.getX(i)*.5,s.getY(i)*.5);return a}function bn(o,e,t){let a=Math.min(t,o*.48,e*.48),s=new P.Shape,i=-o/2,n=-e/2;return s.moveTo(i+a,n),s.lineTo(i+o-a,n),s.quadraticCurveTo(i+o,n,i+o,n+a),s.lineTo(i+o,n+e-a),s.quadraticCurveTo(i+o,n+e,i+o-a,n+e),s.lineTo(i+a,n+e),s.quadraticCurveTo(i,n+e,i,n+e-a),s.lineTo(i,n+a),s.quadraticCurveTo(i,n,i+a,n),s}function kt(o,e,t,a,s=.018){let i=new P.ExtrudeGeometry(bn(o,e,a),{depth:Math.max(.002,t-s*2),bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,curveSegments:4});return i.translate(0,0,-(t-s*2)/2),i}function Mn(){let e=[],t=[],a=[];for(let i=0;i<=5;i++){let n=i/5,r=Math.sin(n*Math.PI)*.055*(1-n*.25),l=n*.34-n*n*.09,c=n*n*.22,h=Math.sin(n*Math.PI)*.012;if(e.push(-r,l,c,0,l+h,c-.006,r,l,c),t.push(0,n,.5,n,1,n),i<5){let u=i*3,d=u+3;a.push(u,u+1,d,u+1,d+1,d,u+1,u+2,d+1,u+2,d+2,d+1)}}let s=new P.BufferGeometry;return s.setAttribute("position",new P.Float32BufferAttribute(e,3)),s.setAttribute("uv",new P.Float32BufferAttribute(t,2)),s.setIndex(a),s.computeVertexNormals(),s}function xn(o,e,t){let a=new P.PlaneGeometry(o,e),s=2,i=4,n=t%s,r=Math.floor(t/s),l=n/s+.004,c=(n+1)/s-.004,h=1-r/i-.004,u=1-(r+1)/i+.004,d=a.attributes.uv;return d.setXY(0,l,h),d.setXY(1,c,h),d.setXY(2,l,u),d.setXY(3,c,u),a}function _a(o,e=.6,t={}){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new P.Color(o)},uOpacity:{value:e}},vertexShader:`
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
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1,side:P.DoubleSide,...t})}function wn(){return new P.ShaderMaterial({uniforms:{uTime:{value:0},uA:{value:new P.Color(.28,.95,1.45)},uB:{value:new P.Color(1.4,.72,.24)}},vertexShader:`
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
      }`,transparent:!0,blending:P.AdditiveBlending,depthWrite:!1})}var Qi=o=>o>=1e4?`${(o/1e3).toFixed(1)} km/s`:`${Math.round(o)} m/s`,hs=o=>o>=1e6?`${(o/1e6).toFixed(2)} Mkm`:o>=1e3?`${(o/1e3).toFixed(1)} Mm`:`${o.toFixed(o<10?1:0)} km`,Rt='"JetBrains Mono", monospace';function za(o,e,t,a){let s=document.createElement("canvas");s.width=o,s.height=e,t&&t(s.getContext("2d"),o,e);let i=document.createElement("canvas");i.width=o,i.height=e;let n=i.getContext("2d"),r=new P.CanvasTexture(i);return r.colorSpace=P.SRGBColorSpace,r.generateMipmaps=!1,r.minFilter=P.LinearFilter,r.magFilter=P.LinearFilter,r.anisotropy=1,{material:new P.MeshBasicMaterial({map:r,toneMapped:!0}),texture:r,w:o,h:e,redraw(c,h){n.drawImage(s,0,0),a(n,o,e,c,h),r.needsUpdate=!0}}}function Sn(o,e,t){let a=e/2,s=t/2;o.fillStyle="#061019",o.fillRect(0,0,e,t);let i=o.createRadialGradient(a,s,18,a,s,e*.5);i.addColorStop(0,"rgba(38,118,152,0.32)"),i.addColorStop(.65,"rgba(14,42,60,0.22)"),i.addColorStop(1,"rgba(4,12,20,0)"),o.fillStyle=i,o.fillRect(0,0,e,t),o.strokeStyle="rgba(110,210,240,0.48)",o.lineWidth=1.5;for(let n of[240,214,152,92])o.beginPath(),o.arc(a,s,n,0,Math.PI*2),o.stroke();o.strokeStyle="rgba(110,210,240,0.2)",o.beginPath(),o.moveTo(a-240,s),o.lineTo(a+240,s),o.moveTo(a,s-240),o.lineTo(a,s+240),o.stroke(),o.strokeStyle="rgba(130,220,245,0.6)";for(let n=0;n<72;n++){let r=n/72*Math.PI*2,l=n%6===0?15:7;o.beginPath(),o.moveTo(a+Math.cos(r)*240,s+Math.sin(r)*240),o.lineTo(a+Math.cos(r)*(240-l),s+Math.sin(r)*(240-l)),o.stroke()}}function Cn(o,e,t,a,s){let i=e/2,n=t/2,r=(l,c,h,u,d)=>{o.lineWidth=12,o.strokeStyle="rgba(50,90,112,0.4)",o.beginPath(),o.arc(i,n,190,l,c),o.stroke(),o.strokeStyle=u,o.beginPath(),o.arc(i,n,190,l,l+(c-l)*Math.max(.01,Math.min(1,h))),o.stroke();let p=(l+c)/2;o.save(),o.translate(i+Math.cos(p)*168,n+Math.sin(p)*168),o.rotate(p+Math.PI/2),o.fillStyle=u,o.font=`600 14px ${Rt}`,o.textAlign="center",o.fillText(d,0,0),o.restore()};r(Math.PI*1.08,Math.PI*1.42,a.throttle,"#64dcff","THROTTLE"),r(Math.PI*1.58,Math.PI*1.92,a.fuelPct/100,"#7ae59f","FUEL"),r(Math.PI*.58,Math.PI*.92,Math.min(1,a.hullTempC/400),"#f2a64d","HULL TEMP"),o.textAlign="center",o.fillStyle="#dcf6ff",o.font=`700 28px ${Rt}`,o.fillText(Qi(a.speedMs),i,t-106),o.font=`500 14px ${Rt}`,o.fillStyle="rgba(160,218,236,0.85)",o.fillText(`ALT ${hs(a.altitudeKm)}  \xB7  ${a.phase}`,i,t-82),o.fillText(`TGT ${a.targetName}  ${hs(a.targetDistanceKm)}`,i,t-62),o.fillStyle=a.hyper?"#66e8ff":`rgba(242,188,108,${.65+.35*Math.sin(s*2.5)})`,o.fillText(a.hyper?"HYPERDRIVE ENGAGED":a.gear?"LANDING GEAR DEPLOYED":"FLIGHT SYSTEMS NOMINAL",i,64)}function Pn(o,e,t){o.fillStyle="#07111a",o.fillRect(0,0,e,t),o.fillStyle="rgba(100,196,232,0.08)",o.fillRect(0,0,e,68),o.strokeStyle="rgba(110,198,230,0.42)",o.lineWidth=2,o.strokeRect(8,8,e-16,t-16),o.strokeStyle="rgba(110,198,230,0.22)",o.beginPath(),o.moveTo(20,78),o.lineTo(e-20,78),o.moveTo(20,t-46),o.lineTo(e-20,t-46),o.stroke(),o.fillStyle="#86dcf7",o.font=`700 26px Oxanium, ${Rt}`,o.textAlign="left",o.fillText("ASTROMETRICS \xB7 SYSTEM CHART",22,42)}function Tn(o,e,t,a,s){o.textAlign="left",o.font=`500 14px ${Rt}`,o.fillStyle="rgba(176,222,238,0.82)",o.fillText(`${a.systemName}  \xB7  SPECTRAL CLASS ${a.starClass}`,22,64),(a.bodies||[]).slice(0,6).forEach((n,r)=>{let l=108+r*32,c=n.id===a.targetId;c&&(o.fillStyle="rgba(74,186,224,0.2)",o.fillRect(18,l-20,e-36,27),o.fillStyle="#62d8ff",o.fillRect(18,l-20,4,27)),o.fillStyle=`#${n.color.toString(16).padStart(6,"0")}`,o.beginPath(),o.arc(36,l-6,6.5,0,Math.PI*2),o.fill(),o.fillStyle=c?"#ffffff":"#b8dfec",o.font=`${c?700:500} 17px ${Rt}`,o.fillText(n.name,54,l),c&&(o.textAlign="right",o.fillStyle="#f2b86d",o.font=`600 14px ${Rt}`,o.fillText("LOCKED TGT",e-26,l),o.textAlign="left")}),o.fillStyle=`rgba(244,194,116,${.65+.35*Math.sin(s*2.5)})`,o.font=`600 15px ${Rt}`,o.fillText("PRESS [F]  \xB7  OPEN INTERACTIVE STAR MAP",22,t-20)}function kn(o,e,t){o.fillStyle="#0b1116",o.fillRect(0,0,e,t),o.fillStyle="rgba(235,164,74,0.1)",o.fillRect(0,0,e,50),o.strokeStyle="rgba(235,164,74,0.45)",o.lineWidth=2,o.strokeRect(8,8,e-16,t-16),o.fillStyle="#f2b86d",o.font=`700 22px Oxanium, ${Rt}`,o.textAlign="left",o.fillText("ENGINEERING \xB7 PROPULSION",22,36)}function An(o,e,t,a,s){let i=(r,l,c,h,u)=>{o.textAlign="left",o.font=`500 13px ${Rt}`,o.fillStyle="rgba(220,230,238,0.85)",o.fillText(l,22,r),o.textAlign="right",o.fillStyle=h,o.fillText(u,e-22,r),o.fillStyle="rgba(255,255,255,0.09)",o.fillRect(22,r+6,e-44,12),o.fillStyle=h,o.fillRect(22,r+6,(e-44)*Math.max(0,Math.min(1,c)),12)},n=.85+.04*Math.sin(s*1.5)+.02*Math.sin(s*4.3);i(76,"FUSION REACTOR OUTPUT",n,"#f2b155",`${Math.round(n*100)}%`),i(118,"PROPELLANT RESERVE",a.fuelPct/100,"#6de096",`${Math.round(a.fuelPct)}%`),i(160,"THERMAL SHIELD LOAD",Math.min(1,a.hullTempC/400),"#eb7b5c",`${Math.round(a.hullTempC)}\xB0C`),o.textAlign="left",o.fillStyle="rgba(130,218,244,0.9)",o.font=`600 14px ${Rt}`,o.fillText("PRESS [F]  \xB7  OPEN SHIP CONFIGURATION",22,t-20)}function Rn(o,e,t){let a=e/2,s=t/2,i=t*.42;o.fillStyle="#061218",o.fillRect(0,0,e,t),o.strokeStyle="rgba(92,216,196,0.34)",o.lineWidth=1.5;for(let n of[.25,.5,.75,1])o.beginPath(),o.arc(a,s,n*i,0,Math.PI*2),o.stroke();o.beginPath(),o.moveTo(a-i,s),o.lineTo(a+i,s),o.moveTo(a,s-i),o.lineTo(a,s+i),o.stroke(),o.fillStyle="rgba(120,224,206,0.75)",o.font=`600 13px ${Rt}`,o.textAlign="left",o.fillText("PROXIMITY LIDAR",16,26)}function In(o,e,t,a,s){let i=e/2,n=t/2,r=t*.42,l=s*1.4;for(let c=0;c<6;c++){let h=l-c*.11,u=h-.12;o.fillStyle=`rgba(92,235,204,${.26*(1-c/6)})`,o.beginPath(),o.moveTo(i,n),o.arc(i,n,r,u,h),o.closePath(),o.fill()}o.strokeStyle="rgba(140,255,228,0.85)",o.lineWidth=2,o.beginPath(),o.moveTo(i,n),o.lineTo(i+Math.cos(l)*r,n+Math.sin(l)*r),o.stroke(),o.fillStyle="#c8fff2";for(let c=0;c<5;c++){let h=c*1.37+.4,u=(.28+.52*(c*.37%1))*r;o.beginPath(),o.arc(i+Math.cos(h)*u,n+Math.sin(h)*u,3,0,Math.PI*2),o.fill()}}function Bn(o,e,t){o.fillStyle="#071019",o.fillRect(0,0,e,t),o.strokeStyle="rgba(100,192,226,0.16)",o.lineWidth=1;for(let a=24;a<e;a+=32)o.beginPath(),o.moveTo(a,12),o.lineTo(a,t-60),o.stroke();for(let a=24;a<t-60;a+=28)o.beginPath(),o.moveTo(12,a),o.lineTo(e-12,a),o.stroke();o.fillStyle="rgba(130,214,240,0.75)",o.font=`600 13px ${Rt}`,o.textAlign="left",o.fillText("ORBITAL TELEMETRY",16,24)}function Ln(o,e,t,a,s){o.strokeStyle="rgba(242,180,86,0.92)",o.lineWidth=2.2,o.beginPath();for(let i=14;i<e-14;i+=6){let n=t*.42+Math.sin(i*.045+s*2.2)*20+Math.sin(i*.14-s*4.5)*7;i===14?o.moveTo(i,n):o.lineTo(i,n)}o.stroke(),o.strokeStyle="rgba(104,218,248,0.92)",o.beginPath();for(let i=14;i<e-14;i+=6){let n=t*.42+Math.sin(i*.07-s*1.7)*13+Math.cos(i*.2+s*2.8)*5;i===14?o.moveTo(i,n):o.lineTo(i,n)}o.stroke(),o.fillStyle="#dcf6ff",o.font=`700 22px ${Rt}`,o.textAlign="left",o.fillText(Qi(a.speedMs),16,t-34),o.font=`500 13px ${Rt}`,o.fillStyle="rgba(154,216,236,0.82)",o.fillText(`ALT ${hs(a.altitudeKm)}  \xB7  THR ${Math.round(a.throttle*100)}%`,16,t-14)}var vo=class{constructor(e,{shadows:t=!0}={}){this.renderer=e,this.scene=new P.Scene,this.camera=new P.PerspectiveCamera(70,16/9,.05,80),this._camFov=70,this._camAspect=16/9,this.visible=!1,this.time=0,this.pos=new P.Vector2(0,1.2),this.vel=new P.Vector2,this.yaw=0,this.pitch=0,this.bobPhase=0,this.helm=!1,this.helmT=0,this.speed=0,this.screenClock=0,this.screenCursor=0,this.status={speedMs:0,altitudeKm:0,throttle:.5,fuelPct:100,hullTempC:22,phase:"ORBIT",targetName:"\u2014",targetDistanceKm:0,systemName:"\u2014",starClass:"G",gear:!1,hyper:!1,bodies:[],targetId:""},this.tex=$i(e),this.flow=this.tex.flowCyan,this.staticHoloMats=[],this.dynamicHoloMats=[],this.spinners=[],this.screens=[],this.disposables=[],this.flowMats={},this.shadows=!1,this.holoDots=new Map,this.holoSystemKey=null,this.scene.environment=this.tex.env,this.scene.environmentIntensity=.72,this.scene.fog=new P.FogExp2(725016,.008),this.buildMaterials(),this.buildLights(),this.buildShell(),this.buildBridge(),this.buildHoloTable(),this.buildReactor(),this.buildNavTerminal(),this.buildQuarters(),this.buildGarden(),this.buildRear(),this.buildDecor(),this.mergeStatic(),this.assignLayers(),this.freezeStatic(),this.buildDepthResetPass();for(let a of this.screens)a.redraw(this.status,0)}buildDepthResetPass(){this._depthResetScene=new P.Scene,this._depthResetCam=new P.OrthographicCamera(-1,1,1,-1,0,1);let e=new P.BufferGeometry;e.setAttribute("position",new P.Float32BufferAttribute([-1,-1,1,3,-1,1,-1,3,1],3));let t=new P.ShaderMaterial({vertexShader:"void main(){ gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }",colorWrite:!1,depthWrite:!0,depthTest:!0,depthFunc:P.AlwaysDepth}),a=new P.Mesh(e,t);a.frustumCulled=!1,this._depthResetScene.add(a),this.disposables.push(e,t)}mergeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set([...Object.values(this.m),...Object.values(this.flowMats)]);e.delete(this.m.redGlow),e.delete(this.m.greenGlow);let t=new Set(this.spinners.map(i=>i.obj));t.add(this.holo),this.airlockLamp&&t.add(this.airlockLamp);let a=i=>{for(let n=i;n;n=n.parent)if(t.has(n))return!0;return!1},s=new Map;this.scene.traverse(i=>{!i.isMesh||!e.has(i.material)||i.material.transparent||a(i)||(s.has(i.material)||s.set(i.material,[]),s.get(i.material).push(i))});for(let[i,n]of s){if(n.length<2)continue;let r=0,l=0,c=[];for(let w of n){let y=w.geometry.clone();y.applyMatrix4(w.matrixWorld);let m=y.attributes.position;if(!m){y.dispose();continue}y.attributes.normal||y.computeVertexNormals();let M=m.count,C=y.index,b=C?C.count:M;c.push({g:y,vCount:M,iCount:b,idxAttr:C}),r+=M,l+=b}let h=new Float32Array(r*3),u=new Float32Array(r*3),d=new Float32Array(r*2),p=r>65535?new Uint32Array(l):new Uint16Array(l),g=0,f=0;for(let{g:w,vCount:y,iCount:m,idxAttr:M}of c){if(h.set(w.attributes.position.array,g*3),u.set(w.attributes.normal.array,g*3),w.attributes.uv&&d.set(w.attributes.uv.array,g*2),M){let C=M.array;for(let b=0;b<m;b++)p[f+b]=C[b]+g}else for(let C=0;C<m;C++)p[f+C]=g+C;g+=y,f+=m,w.dispose()}let v=new P.BufferGeometry;v.setAttribute("position",new P.BufferAttribute(h,3)),v.setAttribute("normal",new P.BufferAttribute(u,3)),v.setAttribute("uv",new P.BufferAttribute(d,2)),v.setIndex(new P.BufferAttribute(p,1));let T=new P.Mesh(v,i);this.scene.add(T),this.disposables.push(v);for(let w of n){if(w.children.length)for(let y of[...w.children])this.scene.attach(y);w.parent?.remove(w)}}}assignLayers(){this.scene.traverse(e=>{if(e.isLight){e.layers.enableAll();return}if(!e.isMesh&&!e.isLine)return;let t=e.material,a=!!(t&&(t.transparent||t.blending===P.AdditiveBlending));e.layers.set(a?Da:Wi)})}freezeStatic(){this.scene.updateMatrixWorld(!0);let e=new Set(this.spinners.map(t=>t.obj));e.add(this.holo),this.scene.traverse(t=>{if(!(t===this.scene||e.has(t)||t.isLight)){for(let a=t.parent;a;a=a.parent)if(a===this.holo)return;t.matrixAutoUpdate=!1}})}buildMaterials(){let e=this.tex,t=(a,s)=>new P.MeshStandardMaterial({map:a.map,normalMap:a.normal,roughnessMap:a.rough,normalScale:new P.Vector2(.85,.85),...s});this.m={wallLight:t(e.wallLight,{color:14476010,metalness:.16,roughness:.82,envMapIntensity:.78}),wallDark:t(e.wallDark,{color:10135220,metalness:.48,roughness:.78,envMapIntensity:.92}),ceiling:t(e.ceiling,{color:13620959,metalness:.18,roughness:.84,envMapIntensity:.72}),floor:t(e.floor,{color:12502736,metalness:.62,roughness:.72,envMapIntensity:.9,normalScale:new P.Vector2(.75,.75)}),titanium:new P.MeshStandardMaterial({color:11976907,metalness:.86,roughness:.28,envMapIntensity:1.15}),graphite:new P.MeshStandardMaterial({color:2765373,metalness:.56,roughness:.44,envMapIntensity:.85}),copper:new P.MeshStandardMaterial({color:11961943,metalness:.82,roughness:.32,envMapIntensity:1.05}),ceramic:new P.MeshStandardMaterial({color:14476008,metalness:.08,roughness:.34,envMapIntensity:.85}),berthPad:new P.MeshStandardMaterial({color:14078148,metalness:0,roughness:.88,envMapIntensity:.45}),podGlass:new P.MeshStandardMaterial({color:1055784,metalness:.35,roughness:.14,transparent:!0,opacity:.36,envMapIntensity:1.2}),leather:t(e.upholstery,{color:12108494,metalness:.06,roughness:.74,envMapIntensity:.6,normalScale:new P.Vector2(.95,.95)}),glass:new P.MeshStandardMaterial({color:11195116,metalness:.15,roughness:.08,transparent:!0,opacity:.075,envMapIntensity:1.3,side:P.DoubleSide,depthWrite:!1}),floorGlass:new P.MeshStandardMaterial({color:10276072,metalness:.18,roughness:.07,transparent:!0,opacity:.11,envMapIntensity:1.4,side:P.DoubleSide,depthWrite:!1}),tubeGlass:new P.MeshStandardMaterial({color:11853042,metalness:.12,roughness:.1,transparent:!0,opacity:.14,envMapIntensity:1.1,side:P.DoubleSide,depthWrite:!1}),hazardPlate:new P.MeshStandardMaterial({map:e.hazardPlate,metalness:.45,roughness:.58,envMapIntensity:.7}),plaque:new P.MeshStandardMaterial({map:e.plaqueAtlas,metalness:.42,roughness:.36,emissiveMap:e.plaqueAtlas,emissive:new P.Color(5269624),emissiveIntensity:.32,envMapIntensity:.85}),soil:new P.MeshStandardMaterial({color:2826778,roughness:.96,metalness:0}),leaf:new P.MeshStandardMaterial({color:3897924,roughness:.58,metalness:.02,side:P.DoubleSide}),leaf2:new P.MeshStandardMaterial({color:6067782,roughness:.52,metalness:.02,side:P.DoubleSide}),warmDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.95,.82)}),coolDiffuser:new P.MeshBasicMaterial({color:new P.Color(.86,.93,1.02)}),growDiffuser:new P.MeshBasicMaterial({color:new P.Color(1.05,.82,.94)}),amberGlow:new P.MeshBasicMaterial({color:new P.Color(1.05,.65,.24)}),cyanGlow:new P.MeshBasicMaterial({color:new P.Color(.28,.86,1.05)}),greenGlow:new P.MeshBasicMaterial({color:new P.Color(.26,.98,.48)}),redGlow:new P.MeshBasicMaterial({color:new P.Color(1.15,.2,.16)})};for(let a of Object.values(this.m))this.disposables.push(a)}flowMat(e){let t={cyan:[.24,.78,.96],amber:[.95,.62,.24],warm:[.95,.88,.76],green:[.3,.85,.5]};return this.flowMats[e]||(this.flowMats[e]=new P.MeshBasicMaterial({map:this.flow,color:new P.Color(...t[e]),side:P.DoubleSide}),this.disposables.push(this.flowMats[e])),this.flowMats[e]}add(e,t,a=0,s=0,i=0,{parent:n=this.scene,ry:r=0,rx:l=0,rz:c=0,uv:h=!0}={}){h&&e.attributes.normal&&e.attributes.uv&&e.type==="BoxGeometry"&&Ki(e,a,s,i);let u=new P.Mesh(e,t);return u.position.set(a,s,i),u.rotation.set(l,r,c),n.add(u),this.disposables.push(e),u}box(e,t,a,s,i,n,r,l){return this.add(new P.BoxGeometry(e,t,a),s,i,n,r,l)}strip(e,t,a,s,i,n,{ry:r=0,rx:l=0,rz:c=0,parent:h=this.scene,density:u=.35}={}){let d=new P.PlaneGeometry(e,t),p=d.attributes.uv;for(let f=0;f<p.count;f++)p.setX(f,p.getX(f)*e*u);let g=this.add(d,this.flowMat(a),s,i,n,{ry:r,rx:l,rz:c,parent:h,uv:!1});return g.rotation.order="YXZ",g}plaque(e,t,a,s,i,n,{ry:r=0,rx:l=0,parent:c=this.scene}={}){let h=new P.Group;return h.position.set(s,i,n),h.rotation.set(l,r,0),c.add(h),this.box(t+.04,a+.04,.018,this.m.graphite,0,0,-.01,{parent:h,uv:!1}),this.add(xn(t,a,e),this.m.plaque,0,0,.002,{parent:h,uv:!1}),h}buildLights(){this.scene.add(new P.HemisphereLight(13951730,2501944,.88)),this.overheadKey=new P.DirectionalLight(15922943,.92),this.overheadKey.position.set(.5,4.8,1.5),this.overheadKey.target.position.set(0,-1.5,-2),this.scene.add(this.overheadKey,this.overheadKey.target),this.sunLight=new P.DirectionalLight(16774368,0),this.sunLight.position.set(0,2,-10),this.scene.add(this.sunLight);let e=(t,a,s,i,n,r)=>{let l=new P.PointLight(t,a,s,1.7);return l.position.set(i,n,r),this.scene.add(l),l};this.holoLight=e(5428479,2,5.6,Dt.x,Ui+.12,Dt.z),this.reactorLight=e(8050943,1.8,5.2,-2.5,j+1.55,1),this.aftWarmLight=e(16769732,3.4,9.2,0,Me-.38,4.8)}buildShell(){let{m:e}=this,t=[[-3.52,-1.94,-5.3,-.7],[1.94,3.52,-5.3,-.7],[-2.34,-1.04,3.65,5.95],[1.04,2.34,3.65,5.95]];this.add(ji(t,.4,j-.4),e.floor,0,0,0,{uv:!1}),this.add(ji([[-2.15,2.15,-5.35,-.8]],.35,Me),e.ceiling,0,0,0,{uv:!1});let a=(v,T,w,y,m)=>{let M=T-v,C=y-w,b=(v+T)*.5,k=(w+y)*.5,S=.38,x=j-S*.5;this.box(M+.08,S,.06,e.graphite,b,x,w-.02,{uv:!1}),this.box(M+.08,S,.06,e.graphite,b,x,y+.02,{uv:!1}),this.box(.06,S,C-.02,e.graphite,v-.02,x,k,{uv:!1}),this.box(.06,S,C-.02,e.graphite,T+.02,x,k,{uv:!1}),this.box(M+.11,.024,.07,e.titanium,b,j+.006,w-.02,{uv:!1}),this.box(M+.11,.024,.07,e.titanium,b,j+.006,y+.02,{uv:!1}),this.box(.07,.024,C-.03,e.titanium,v-.02,j+.006,k,{uv:!1}),this.box(.07,.024,C-.03,e.titanium,T+.02,j+.006,k,{uv:!1});for(let A=1;A<=m;A++){let L=w+C*A/(m+1);this.box(M,.065,.075,e.graphite,b,j-.058,L,{uv:!1}),this.box(M,.022,.042,e.titanium,b,j-.022,L,{uv:!1})}this.box(M-.04,.012,.016,e.warmDiffuser,b,j-.04,w+.02,{uv:!1}),this.box(M-.04,.012,.016,e.warmDiffuser,b,j-.04,y-.02,{uv:!1});let I=new P.Mesh(new P.PlaneGeometry(M,C),e.floorGlass);I.rotation.x=-Math.PI/2,I.position.set(b,j-.008,k),this.scene.add(I),this.disposables.push(I.geometry)};a(-3.52,-1.94,-5.3,-.7,2),a(1.94,3.52,-5.3,-.7,2),a(-2.34,-1.04,3.65,5.95,1),a(1.04,2.34,3.65,5.95,1),this.box(1.48,.014,8.2,e.graphite,0,j+.007,3.25);for(let v of[-1,1])this.box(.06,.022,8.2,e.titanium,v*.76,j+.011,3.25),this.strip(8,.018,"warm",v*.71,j+.016,3.25,{rx:-Math.PI/2,ry:Math.PI/2});for(let v=-.3;v<=6.9;v+=.9)this.box(1.36,.008,.06,e.wallDark,0,j+.016,v);let s=4.3,i=4.55,n=-3.075;this.box(s+.24,.242,.14,e.graphite,0,Me+.119,-5.4,{uv:!1}),this.box(s+.24,.242,.14,e.graphite,0,Me+.119,-.75,{uv:!1}),this.box(.14,.242,i-.04,e.graphite,-2.2,Me+.119,n,{uv:!1}),this.box(.14,.242,i-.04,e.graphite,2.2,Me+.119,n,{uv:!1}),this.box(s+.12,.047,.06,e.titanium,0,Me-.0215,-5.35,{uv:!1}),this.box(s+.12,.047,.06,e.titanium,0,Me-.0215,-.8,{uv:!1}),this.box(.06,.047,i-.06,e.titanium,-2.15,Me-.0215,n,{uv:!1}),this.box(.06,.047,i-.06,e.titanium,2.15,Me-.0215,n,{uv:!1}),this.box(s-.04,.07,.075,e.graphite,0,Me+.12,n,{uv:!1}),this.box(s-.04,.026,.04,e.titanium,0,Me+.078,n,{uv:!1}),this.box(.075,.064,i-.04,e.graphite,0,Me+.12,n,{uv:!1}),this.box(.04,.022,i-.04,e.titanium,0,Me+.078,n,{uv:!1});let r=new P.Mesh(new P.PlaneGeometry(s,i),e.glass);r.rotation.x=Math.PI/2,r.position.set(0,Me+.18,n),this.scene.add(r),this.disposables.push(r.geometry);let[l,c,h,u,d,p]=Yi;this.wallSegment(p,l,[{s0:.18,s1:3.52,y0:j+.28,y1:Me-.16,mull:1}],[]),this.wallSegment(l,c,[{s0:.14,s1:5.06,y0:j+.88,y1:Me-.14,mull:2}],[]),this.wallSegment(c,h,[{s0:.18,s1:3.52,y0:j+.28,y1:Me-.16,mull:1}],[]),this.wallSegment(h,u,[{s0:.22,s1:4.65,y0:j+.22,y1:Me-.28,mull:1},{s0:9,s1:12.85,y0:j+.45,y1:Me-.28,mull:1}],[.12,4.82,8.85,13.02]),this.wallSegment(u,d,[],[.28,7.32]),this.wallSegment(d,p,[{s0:8.85,s1:13.28,y0:j+.22,y1:Me-.28,mull:1}],[.48,4.5,8.68,13.38]);for(let v of[-1,1])this.box(.46,.42,13.5,e.wallLight,v*(At-.14),Me-.14,1.25,{rz:v*Math.PI*.25}),this.box(.06,.05,13.5,e.titanium,v*(At-.36),Me-.03,1.25),this.add(new P.CylinderGeometry(.036,.036,13.4,12),e.titanium,v*(At-.28),Me-.28,1.25,{rx:Math.PI/2}),this.box(.18,.18,13.5,e.graphite,v*(At-.04),j+.04,1.25,{rz:-v*Math.PI*.25});for(let v of[-6.95,-5.52,-.62,.55,3.1,5.95]){let T=v<-5.55?6.1:7.52;if(this.box(T,.2,.3,e.wallDark,0,Me-.1,v),this.box(T-.2,.04,.14,e.titanium,0,Me-.21,v),v>=-5.55)for(let w of[-1,1])this.box(.46,.13,.32,e.wallDark,w*(At-.2),Me-.2,v,{rz:w*Math.PI*.25}),this.box(.44,.032,.14,e.titanium,w*(At-.24),Me-.24,v,{rz:w*Math.PI*.25})}let g=(v,T,w,y)=>{this.box(T+.2,.055,w+.2,e.graphite,0,Me-.025,v),this.box(T,.018,w,y,0,Me-.058,v,{uv:!1});let m=Math.max(2,Math.round(w/.42));for(let M=1;M<m;M++){let C=v-w/2+w*M/m;this.box(T+.04,.028,.026,e.titanium,0,Me-.072,C,{uv:!1})}};g(-6.24,2,.88,e.coolDiffuser),g(1.82,2.6,1.75,e.warmDiffuser),g(4.52,2.6,1.85,e.warmDiffuser),g(6.92,2.2,1.05,e.warmDiffuser),this.add(new P.TorusGeometry(1.86,.035,8,48),e.titanium,Dt.x,j+.015,Dt.z,{rx:Math.PI/2});let f=new P.Mesh(new P.TorusGeometry(1.78,.014,6,48),this.flowMat("cyan"));f.rotation.x=Math.PI/2,f.position.set(Dt.x,j+.018,Dt.z),f.geometry.attributes.uv.array.forEach((v,T,w)=>{T%2===0&&(w[T]*=10)}),this.scene.add(f),this.disposables.push(f.geometry)}wallSegment(e,t,a,s){let{m:i}=this,n=t[0]-e[0],r=t[1]-e[1],l=Math.hypot(n,r),c=Math.atan2(-r,n),h=[(e[0]+t[0])/2,(e[1]+t[1])/2],u=Math.sign(Math.sin(c)*(0-h[0])+Math.cos(c)*(-.5-h[1]))||1,d=new P.Group;d.position.set(h[0],0,h[1]),d.rotation.y=c,this.scene.add(d);let p=j-.4,g=Me+.35,f=(y,m,M,C)=>{if(m-y<.01||C-M<.01)return;let b=(k,S,x)=>{if(S-k<.01)return;let I=this.add(new P.BoxGeometry(m-y,S-k,qt),x,(y+m)/2-l/2,(k+S)/2,-u*qt*.5,{parent:d,uv:!1});Ki(I.geometry,(y+m)/2,(k+S)/2,0)};b(M,Math.min(C,cs),i.wallDark),b(Math.max(M,cs),C,i.wallLight)},v=(y,m)=>{m-y<.05||this.box(m-y,.055,.05,i.titanium,(y+m)/2-l/2,cs,u*.02,{parent:d,uv:!1})},T=[...a].sort((y,m)=>y.s0-m.s0),w=0;for(let y of T){f(w,y.s0,p,g),v(w,y.s0),f(y.s0,y.s1,p,y.y0),f(y.s0,y.s1,y.y1,g),w=y.s1;let m=y.s1-y.s0,M=y.y1-y.y0,C=(y.s0+y.s1)/2-l/2,b=(y.y0+y.y1)/2,k=(I,A,L,B,F,E,V)=>this.box(I,A,F,V,L,B,E,{parent:d,uv:!1});k(m+.18,.09,C,y.y0-.03,.14,u*.03,i.titanium),k(m+.18,.09,C,y.y1+.03,.14,u*.03,i.titanium),k(.09,M+.04,C-m/2-.03,b,.14,u*.03,i.titanium),k(.09,M+.04,C+m/2+.03,b,.14,u*.03,i.titanium),k(m+.02,.04,C,y.y0+.015,qt,-u*qt*.5,i.graphite),k(m+.02,.04,C,y.y1-.015,qt,-u*qt*.5,i.graphite),k(.04,M,C-m/2+.015,b,qt,-u*qt*.5,i.graphite),k(.04,M,C+m/2-.015,b,qt,-u*qt*.5,i.graphite),y.y0>j+.4&&k(m+.2,.045,C,y.y0-.075,.16,u*.06,i.wallDark);let S=y.mull??Math.max(0,Math.round(m/2.2)-1);for(let I=1;I<=S;I++){let A=C-m/2+m*I/(S+1);k(.085,M,A,b,.2,-u*.06,i.graphite),k(.04,M,A,b,.05,u*.04,i.titanium)}let x=new P.Mesh(new P.PlaneGeometry(m,M),i.glass);x.position.set(C,b,-u*.14),d.add(x),this.disposables.push(x.geometry)}f(w,l,p,g),v(w,l);for(let y of s){let m=y-l/2,M=(Me+j)/2,C=Me-j;this.box(.32,C,.16,i.wallDark,m,M,u*.08,{parent:d}),this.box(.1,C-.2,.04,i.titanium,m,M,u*.17,{parent:d,uv:!1}),this.box(.022,.26,.02,i.warmDiffuser,m,Me-.55,u*.19,{parent:d,uv:!1})}return d}chair(e,t,a=0){let{m:s}=this,i=new P.Group;i.position.set(e,j,t),i.rotation.y=a,this.scene.add(i),this.add(new P.CylinderGeometry(.36,.4,.055,24),s.graphite,0,.028,0,{parent:i}),this.add(new P.CylinderGeometry(.24,.28,.04,20),s.titanium,0,.072,0,{parent:i}),this.add(new P.CylinderGeometry(.068,.082,.36,14),s.titanium,0,.26,0,{parent:i}),this.box(.34,.07,.36,s.graphite,0,.44,.02,{parent:i,uv:!1}),this.add(kt(.56,.52,.11,.1,.035),s.leather,0,.52,-.02,{parent:i,rx:-Math.PI/2,uv:!1});for(let n of[-1,1])this.add(kt(.1,.48,.13,.04,.025),s.leather,n*.29,.56,0,{parent:i,rx:-Math.PI/2,rz:-n*.18,uv:!1});this.add(kt(.58,.88,.08,.12,.03),s.graphite,0,1.02,.31,{parent:i,rx:-.14,uv:!1}),this.box(.11,.78,.055,s.titanium,0,1.01,.355,{parent:i,rx:-.14,uv:!1}),this.box(.32,.14,.025,s.wallDark,0,.82,.345,{parent:i,rx:-.14,uv:!1});for(let n of[-1,1])this.box(.11,.06,.09,s.titanium,n*.14,1.32,.27,{parent:i,rx:-.14,uv:!1}),this.box(.07,.03,.1,s.graphite,n*.14,1.32,.27,{parent:i,rx:-.14,uv:!1}),this.add(kt(.11,.72,.11,.04,.02),s.leather,n*.28,1.02,.22,{parent:i,rx:-.14,ry:-n*.32,uv:!1});this.add(kt(.46,.8,.09,.09,.03),s.leather,0,1.02,.25,{parent:i,rx:-.14,uv:!1});for(let n of[-1,1])this.add(new P.CylinderGeometry(.016,.016,.2,8),s.titanium,n*.09,1.48,.36,{parent:i,rx:-.12});this.add(kt(.34,.22,.08,.06,.025),s.graphite,0,1.6,.38,{parent:i,rx:-.1,uv:!1}),this.add(kt(.3,.19,.07,.05,.022),s.leather,0,1.6,.35,{parent:i,rx:-.1,uv:!1});for(let n of[-1,1])this.box(.065,.26,.06,s.titanium,n*.35,.62,.15,{parent:i,uv:!1}),this.add(kt(.095,.065,.48,.025,.012),s.graphite,n*.36,.74,0,{parent:i,uv:!1}),this.box(.07,.025,.32,s.leather,n*.36,.78,.05,{parent:i,uv:!1}),n>0?this.add(new P.CylinderGeometry(.015,.02,.1,10),s.graphite,n*.36,.82,-.18,{parent:i,rx:.18}):this.box(.075,.032,.04,s.titanium,n*.36,.8,-.17,{parent:i,uv:!1}),this.box(.024,.008,.06,s.cyanGlow,n*.36,.778,-.12,{parent:i,uv:!1});return i}buildBridge(){let{m:e}=this,t=-8.42;this.box(5.04,.52,.72,e.graphite,0,j+.26,t-.1,{uv:!1}),this.add(kt(5.16,.38,.94,.08,.03),e.wallDark,0,j+.68,t,{uv:!1}),this.add(new P.CylinderGeometry(.024,.024,5,12),e.titanium,0,j+.86,t+.48,{rz:Math.PI/2}),this.box(4.85,.04,.74,e.graphite,0,j+.89,t+.02,{uv:!1}),this.strip(4.6,.022,"amber",0,j+.46,t+.468,{ry:0}),this.box(4.96,.048,.42,e.graphite,0,j+1.44,t-.15,{rx:.14,uv:!1}),this.box(4.96,.022,.042,e.titanium,0,j+1.468,t+.05,{uv:!1});for(let i of[-2.42,-.78,.78,2.42])this.box(.06,.56,.26,e.graphite,i,j+1.17,t-.16,{uv:!1}),this.box(.022,.52,.04,e.titanium,i,j+1.17,t-.02,{uv:!1});let a=za(384,384,Rn,In),s=za(448,256,Bn,Ln);this.screens.push(a,s);for(let[i,n,r,l]of[[-1.5,a,.64,.56],[1.5,s,1.12,.56]]){let c=new P.Group;c.position.set(i,j+1.15,t-.04),c.rotation.x=-.38,this.scene.add(c),this.add(kt(r+.1,l+.09,.11,.04,.018),e.graphite,0,0,-.04,{parent:c,uv:!1}),this.box(r+.05,.022,.07,e.titanium,0,l/2+.036,.02,{parent:c,uv:!1});let h=new P.Mesh(new P.PlaneGeometry(r,l),n.material);h.position.set(0,0,.025),c.add(h),this.disposables.push(h.geometry)}this.box(1.18,.1,.48,e.wallDark,0,j+.96,t+.06,{rx:.22,uv:!1});for(let i=0;i<6;i++){let n=-.44+i%3*.18,r=t-.04+Math.floor(i/3)*.14;this.box(.09,.022,.06,e.graphite,n,j+1.02,r,{uv:!1}),this.box(.065,.01,.016,i%3===0?e.amberGlow:e.cyanGlow,n,j+1.033,r,{uv:!1})}for(let i of[.22,.36])this.box(.022,.18,.032,e.titanium,i,j+1.09,t+.05,{rx:-.25,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,.08,10),e.graphite,i,j+1.18,t+.02,{rz:Math.PI/2});this.chair(-1.45,-7.25,0),this.chair(1.45,-7.25,0),this.plaque(sa.bridge,1.04,.19,0,Me-.075,Sa+.04)}buildHoloTable(){let{m:e}=this,t=new P.Group;t.position.set(Dt.x,j,Dt.z),this.scene.add(t);let a=[[.001,0],[1.06,0],[1.06,.06],[.74,.12],[.52,.24],[.44,.52],[.58,.74],[1.24,.85],[1.52,.9],[1.56,.945],[1.49,.972],[1.44,.955],[.001,.955]];this.add(new P.LatheGeometry(a.map(([y,m])=>new P.Vector2(y,m)),48),e.wallDark,0,0,0,{parent:t});for(let y=0;y<6;y++){let m=y/6*Math.PI*2,M=new P.Group;M.rotation.y=m,t.add(M),this.box(.08,.62,.24,e.titanium,0,.44,.62,{parent:M,rx:.45,uv:!1}),this.box(.04,.12,.16,e.copper,0,.14,.88,{parent:M,uv:!1})}this.add(new P.TorusGeometry(1.52,.036,10,64),e.titanium,0,.96,0,{parent:t,rx:Math.PI/2});let s=new P.Mesh(new P.TorusGeometry(1.45,.015,6,64),this.flowMat("cyan"));s.rotation.x=Math.PI/2,s.position.y=.976,s.geometry.attributes.uv.array.forEach((y,m,M)=>{m%2===0&&(M[m]*=12)}),t.add(s),this.disposables.push(s.geometry);let i=za(512,512,Sn,Cn);this.screens.push(i);let n=new P.Mesh(new P.CircleGeometry(1.42,48),i.material);n.rotation.x=-Math.PI/2,n.position.y=.974,t.add(n),this.disposables.push(n.geometry),this.add(new P.CylinderGeometry(.24,.3,.05,28),e.graphite,0,.995,0,{parent:t}),this.add(new P.CylinderGeometry(.18,.2,.02,24),e.titanium,0,1.022,0,{parent:t}),this.add(new P.TorusGeometry(.2,.01,6,36),e.cyanGlow,0,1.032,0,{parent:t,rx:Math.PI/2});let r=_a(4577023,.055);this.staticHoloMats.push(r);let l=new P.Mesh(new P.CylinderGeometry(1.3,.22,.26,40,1,!0),r);l.position.y=1.13,t.add(l),this.disposables.push(l.geometry),this.holo=new P.Group,this.holo.position.set(Dt.x,Ui,Dt.z),this.holo.rotation.x=.26,this.holo.scale.setScalar(1.06),this.scene.add(this.holo),this.holoRings=new P.Group,this.holoBodies=new P.Group,this.holo.add(this.holoRings,this.holoBodies);let c=new P.MeshBasicMaterial({color:new P.Color(2.2,1.65,.72)});this.holoStar=new P.Mesh(new P.SphereGeometry(.068,20,14),c),this.holo.add(this.holoStar),this.disposables.push(this.holoStar.geometry,c);let h=_a(16763248,.32),u=new P.Mesh(new P.SphereGeometry(.12,20,14),h);this.staticHoloMats.push(h),this.holo.add(u),this.disposables.push(u.geometry),this.holoShip=new P.Mesh(new P.ConeGeometry(.032,.1,4),new P.MeshBasicMaterial({color:new P.Color(.48,1.85,2.2)})),this.holoShip.rotation.x=Math.PI/2,this.holo.add(this.holoShip),this.disposables.push(this.holoShip.geometry,this.holoShip.material);let d=new P.MeshBasicMaterial({color:new P.Color(.32,1.15,1.45),transparent:!0,opacity:.65,blending:P.AdditiveBlending,depthWrite:!1}),p=new P.Mesh(new P.TorusGeometry(1.28,.005,4,72),d);p.rotation.x=Math.PI/2,this.holo.add(p),this.disposables.push(p.geometry,d);let g=[];for(let y=0;y<36;y++){let m=y/36*Math.PI*2,M=y%3===0?1.16:1.21;g.push(Math.cos(m)*M,0,Math.sin(m)*M,Math.cos(m)*1.27,0,Math.sin(m)*1.27)}let f=new P.BufferGeometry;f.setAttribute("position",new P.Float32BufferAttribute(g,3));let v=new P.LineBasicMaterial({color:new P.Color(.36,1.25,1.55),transparent:!0,opacity:.62,blending:P.AdditiveBlending,depthWrite:!1}),T=new P.LineSegments(f,v);this.holo.add(T),this.spinners.push({obj:T,axis:"y",rate:.18}),this.disposables.push(f,v);let w=new P.MeshBasicMaterial({color:new P.Color(.45,1.55,1.95),transparent:!0,opacity:.45,blending:P.AdditiveBlending,depthWrite:!1});this.holoSweep=new P.Mesh(new P.TorusGeometry(1.08,.007,4,64),w),this.holoSweep.rotation.x=Math.PI/2,this.holo.add(this.holoSweep),this.disposables.push(this.holoSweep.geometry,w),this.chair(0,-.35,0)}rebuildHolo(e){for(let t of[this.holoRings,this.holoBodies])for(let a of[...t.children])t.remove(a),a.traverse(s=>{s.geometry?.dispose?.(),s.material?.dispose?.()});this.dynamicHoloMats.length=0,this.holoDots.clear();for(let t of e.bodies){let a=new P.Color(t.color).multiplyScalar(1.35),s=[];for(let c=0;c<=64;c++)s.push(new P.Vector3(Math.cos(c/64*Math.PI*2),0,Math.sin(c/64*Math.PI*2)));let i=new P.LineLoop(new P.BufferGeometry().setFromPoints(s),new P.LineBasicMaterial({color:new P.Color(.24,.88,1.15),transparent:!0,opacity:.34,blending:P.AdditiveBlending,depthWrite:!1}));i.layers.set(Da),this.holoRings.add(i);let n=t.category==="dwarf_planet"?.022:.03+Math.min(.028,t.radius/6e5),r=_a(t.color,.88),l=new P.Mesh(new P.SphereGeometry(n,14,10),r);if(l.layers.set(Da),this.dynamicHoloMats.push(r),this.holoBodies.add(l),t.rings){let c=new P.Mesh(new P.TorusGeometry(n*1.8,.003,4,24),new P.MeshBasicMaterial({color:a,transparent:!0,opacity:.78,blending:P.AdditiveBlending,depthWrite:!1}));c.rotation.x=Math.PI/2+.4,c.layers.set(Da),l.add(c)}this.holoDots.set(t.id,{ring:i,dot:l})}this.holoSystemKey=e.key}updateHolo(e){if(!e)return;e.key!==this.holoSystemKey&&this.rebuildHolo(e);let t=i=>{let n=Math.max(1.01,e.maxDist/e.minDist),r=Math.log(Math.max(i,e.minDist*.3)/e.minDist)/Math.log(n);return P.MathUtils.clamp(.24+1*r,.1,1.28)};for(let i of e.bodies){let n=this.holoDots.get(i.id);if(!n)continue;let r=t(Math.hypot(i.x,i.z)),l=Math.atan2(i.z,i.x);n.dot.position.set(Math.cos(l)*r,0,Math.sin(l)*r),n.ring.scale.set(r,1,r),n.ring.material.opacity=i.id===e.targetId?.9:.28,n.dot.scale.setScalar(i.id===e.targetId?1.42:1)}let a=t(Math.hypot(e.ship.x,e.ship.z)),s=Math.atan2(e.ship.z,e.ship.x);this.holoShip.position.set(Math.cos(s)*a,.03,Math.sin(s)*a),this.holoShip.rotation.z=-s+Math.PI/2}buildReactor(){let{m:e}=this,t=new P.Group;t.position.set(-3.08,j,1),this.scene.add(t);let a=Me-j;this.add(new P.CylinderGeometry(.76,.84,.36,32),e.wallDark,0,.18,0,{parent:t}),this.add(new P.CylinderGeometry(.62,.76,.12,32),e.titanium,0,.42,0,{parent:t}),this.add(new P.CylinderGeometry(.56,.6,.08,28),e.copper,0,.5,0,{parent:t}),this.add(new P.CylinderGeometry(.82,.76,.34,32),e.wallDark,0,a-.17,0,{parent:t}),this.add(new P.CylinderGeometry(.76,.62,.12,32),e.titanium,0,a-.4,0,{parent:t}),this.add(new P.CylinderGeometry(.6,.56,.08,28),e.copper,0,a-.48,0,{parent:t});for(let p=0;p<4;p++){let g=p/4*Math.PI*2+Math.PI*.25,f=Math.cos(g)*.58,v=Math.sin(g)*.58;this.add(new P.CylinderGeometry(.038,.038,a-.88,10),e.titanium,f,a*.5,v,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,f,a*.34,v,{parent:t}),this.add(new P.CylinderGeometry(.056,.056,.09,10),e.copper,f,a*.66,v,{parent:t})}for(let p of[-.22,.22])this.add(new P.CylinderGeometry(.055,.055,.75,10),e.titanium,-.45,a-.22,p,{parent:t,rz:Math.PI/2}),this.add(new P.CylinderGeometry(.072,.072,.06,10),e.copper,-.52,a-.22,p,{parent:t,rz:Math.PI/2});let s=new P.Mesh(new P.CylinderGeometry(.5,.5,a-.96,32,1,!0),e.tubeGlass);s.position.y=a*.5,t.add(s),this.disposables.push(s.geometry);let i=wn(),n=new P.Mesh(new P.CylinderGeometry(.18,.18,a-1,20,8,!0),i);n.position.y=a*.5,t.add(n),this.staticHoloMats.push(i),this.disposables.push(n.geometry);let r=_a(3847896,.05),l=new P.Mesh(new P.CylinderGeometry(.32,.32,a-1,20,1,!0),r);l.position.y=a*.5,t.add(l),this.staticHoloMats.push(r),this.disposables.push(l.geometry);for(let p=0;p<4;p++){let g=new P.Group;g.position.y=.85+p*.48,t.add(g);let f=new P.Mesh(new P.TorusGeometry(.41,.024,8,32),e.graphite);f.rotation.x=Math.PI/2;let v=new P.Mesh(new P.TorusGeometry(.385,.01,6,32),p%2?e.amberGlow:e.cyanGlow);v.rotation.x=Math.PI/2,g.add(f,v),this.spinners.push({obj:g,axis:"bob",rate:.55+p*.2,base:.85+p*.48,phase:p*1.4}),this.disposables.push(f.geometry,v.geometry)}let c=new P.Group;c.position.set(-3.36,j,2.8),this.scene.add(c),this.add(kt(1.4,.88,.7,.08,.03),e.wallDark,0,.44,0,{parent:c,ry:Math.PI/2,uv:!1}),this.box(.74,.05,1.38,e.titanium,.04,.9,0,{parent:c,uv:!1});let h=za(448,256,kn,An);this.screens.push(h);let u=new P.Group;u.position.set(-.1,1.54,0),u.rotation.y=Math.PI/2,c.add(u),this.add(kt(1.56,.92,.12,.05,.02),e.graphite,0,0,-.04,{parent:u,uv:!1}),this.box(1.56,.04,.22,e.wallDark,0,.48,.06,{parent:u,uv:!1});let d=new P.Mesh(new P.PlaneGeometry(1.44,.8),h.material);d.position.z=.025,u.add(d),this.disposables.push(d.geometry);for(let p=0;p<6;p++){let g=-.46+p*.18;this.box(.11,.025,.08,e.graphite,.08,.94,g,{parent:c,uv:!1}),this.box(.03,.012,.05,p%2?e.amberGlow:e.cyanGlow,.09,.956,g,{parent:c,uv:!1})}this.strip(1.18,.024,"amber",.365,.56,0,{parent:c,ry:Math.PI/2}),this.plaque(sa.engineering,1.24,.28,-At+.03,Me-.62,2.8,{ry:Math.PI/2})}buildNavTerminal(){let{m:e}=this,t=new P.Group;t.position.set(3.28,j,.92),this.scene.add(t),this.add(kt(2,.94,.78,.08,.03),e.wallDark,.08,.47,0,{parent:t,ry:-Math.PI/2,uv:!1}),this.box(.84,.05,1.94,e.titanium,.04,.96,0,{parent:t,uv:!1}),this.add(new P.CylinderGeometry(.02,.02,1.88,10),e.titanium,-.39,.96,0,{parent:t,rx:Math.PI/2}),this.strip(1.72,.022,"cyan",-.34,.62,0,{parent:t,ry:-Math.PI/2});let a=za(448,352,Pn,Tn);this.screens.push(a);let s=new P.Group;s.position.set(.36,1.86,0),s.rotation.y=-Math.PI/2,t.add(s),this.add(kt(2.16,1.48,.12,.06,.02),e.graphite,0,0,-.04,{parent:s,uv:!1}),this.box(2.18,.05,.24,e.wallDark,0,.76,.08,{parent:s,uv:!1});let i=new P.Mesh(new P.PlaneGeometry(2.02,1.34),a.material);i.position.z=.025,s.add(i),this.disposables.push(i.geometry);for(let l of[-.52,.52])this.box(.06,.42,.06,e.titanium,.36,1.15,l,{parent:t,uv:!1});this.box(.32,.04,.68,e.graphite,-.04,1,-.34,{parent:t,rz:.16,uv:!1}),this.add(new P.CylinderGeometry(.11,.14,.045,20),e.graphite,0,1.01,.48,{parent:t}),this.add(new P.TorusGeometry(.095,.008,6,24),e.cyanGlow,0,1.036,.48,{parent:t,rx:Math.PI/2});let n=_a(6211327,.65),r=new P.Mesh(new P.SphereGeometry(.16,18,12),n);r.position.set(0,1.24,.48),t.add(r),this.staticHoloMats.push(n),this.spinners.push({obj:r,axis:"y",rate:.45}),this.disposables.push(r.geometry),this.plaque(sa.nav,1.18,.25,3.55,j+2.78,.92,{ry:-Math.PI/2})}buildQuarters(){let{m:e}=this;this.box(1.06,2.38,3.04,e.wallDark,-3.26,j+1.19,5.75),this.box(1.1,.12,3.1,e.titanium,-3.25,j+2.42,5.75,{uv:!1}),this.box(1.08,.1,3.08,e.graphite,-3.25,j+.05,5.75,{uv:!1});for(let s=0;s<2;s++)for(let i of[0,1]){let n=5+s*1.5,r=j+.66+i*1.1,l=new P.Group;l.position.set(-2.73,r,n),this.scene.add(l),this.box(.018,.72,1.16,e.berthPad,.012,0,0,{parent:l,uv:!1}),this.box(.024,.028,.88,e.warmDiffuser,.024,.32,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,.4,0,{parent:l,uv:!1}),this.box(.08,.08,1.32,e.graphite,.01,-.4,0,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,-.62,{parent:l,uv:!1}),this.box(.08,.88,.08,e.graphite,.01,0,.62,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,.4,0,{parent:l,uv:!1}),this.box(.03,.035,1.28,e.titanium,.045,-.4,0,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,-.62,{parent:l,uv:!1}),this.box(.03,.84,.035,e.titanium,.045,0,.62,{parent:l,uv:!1}),this.box(.025,.22,.025,e.titanium,.06,-.04,.44,{parent:l,uv:!1}),this.box(.016,.026,.05,i?e.cyanGlow:e.greenGlow,.06,.32,.52,{parent:l,uv:!1});let c=new P.Mesh(new P.PlaneGeometry(1.16,.72),e.podGlass);c.position.set(.042,0,0),c.rotation.y=Math.PI/2,l.add(c),this.disposables.push(c.geometry)}let t=-2.64,a=5.75;for(let s of[-.14,.14])this.add(new P.CylinderGeometry(.016,.016,2.24,8),e.titanium,t,j+1.18,a+s);for(let s=0;s<6;s++)this.add(new P.CylinderGeometry(.012,.012,.28,8),e.titanium,t,j+.34+s*.34,a,{rx:Math.PI/2});this.plaque(sa.quarters,1.24,.26,-2.69,j+2.48,5.75,{ry:Math.PI/2})}buildGarden(){let{m:e}=this,t=17,a=()=>(t=t*16807%2147483647)/2147483647,s=Mn();this.disposables.push(s);let i=3.24,n=5.75,r=Me-j-.18;this.box(1.06,.16,2.94,e.wallDark,i,j+.08,n),this.box(1.02,.18,2.94,e.ceramic,i,j+r-.09,n);for(let l of[4.32,5.75,7.18])this.box(.08,r,.08,e.titanium,i-.48,j+r*.5,l,{uv:!1}),this.box(.08,r,.08,e.graphite,i+.46,j+r*.5,l,{uv:!1});this.add(new P.CylinderGeometry(.022,.022,r-.3,8),e.copper,i-.42,j+r*.5,n-.06),this.add(new P.CylinderGeometry(.022,.022,r-.3,8),e.titanium,i-.42,j+r*.5,n+.06);for(let l=0;l<2;l++){let c=5.04+l*1.43,h=new P.Group;h.position.set(i,j,c),this.scene.add(h);for(let d of[.58,1.62]){this.add(kt(1.26,.22,.88,.04,.015),e.ceramic,0,d,0,{parent:h,ry:Math.PI/2,uv:!1}),this.box(.76,.04,1.16,e.soil,0,d+.122,0,{parent:h,uv:!1});let p=d+.88;this.box(.46,.05,1.22,e.graphite,0,p,0,{parent:h,uv:!1}),this.box(.28,.016,1.14,e.growDiffuser,0,p-.028,0,{parent:h,uv:!1});for(let g=0;g<4;g++){let f=new P.Group;f.position.set((a()-.5)*.34,d+.135,-.44+g*.29+(a()-.5)*.05);let v=.88+a()*.52,T=(g+l)%2===0?e.leaf:e.leaf2;for(let w=0;w<8;w++){let y=new P.Mesh(s,T),m=w/8*Math.PI*2+a()*.45;y.rotation.set(.22+a()*.45,m,0,"YXZ"),y.scale.setScalar(v*(.76+a()*.46)),f.add(y)}h.add(f)}}let u=new P.Mesh(new P.PlaneGeometry(1.32,r-.42),e.glass);u.position.set(-.48,r*.5,0),u.rotation.y=-Math.PI/2,h.add(u),this.disposables.push(u.geometry),this.box(.022,.34,.022,e.titanium,-.51,1.32,l===0?.54:-.54,{parent:h,uv:!1})}this.plaque(sa.hydro,1.2,.27,At-.03,Me-.56,3.62,{ry:-Math.PI/2})}buildRear(){let{m:e}=this,t=Bt-.06,a=new P.Group;a.position.set(0,j+1.18,t),this.scene.add(a),this.add(new P.CylinderGeometry(1.12,1.16,.24,36),e.wallDark,0,0,-.02,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(1,.12,12,40),e.titanium,0,0,-.1,{parent:a}),this.add(new P.CylinderGeometry(.92,.92,.14,32),e.graphite,0,0,-.04,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.84,.84,.08,32),e.wallDark,0,0,-.08,{parent:a,rx:Math.PI/2});for(let s=0;s<8;s++){let i=s/8*Math.PI*2,n=new P.Group;n.rotation.z=i,a.add(n),this.box(.11,.24,.1,e.titanium,0,.88,-.12,{parent:n,uv:!1}),this.box(.06,.12,.08,e.copper,0,.72,-.12,{parent:n,uv:!1})}this.add(new P.TorusGeometry(.34,.032,8,28),e.titanium,0,0,-.16,{parent:a});for(let s=0;s<3;s++){let i=this.box(.045,.66,.03,e.titanium,0,0,-.15,{parent:a,uv:!1});i.rotation.z=s*Math.PI/3}this.add(new P.CylinderGeometry(.14,.16,.08,20),e.graphite,0,0,-.15,{parent:a,rx:Math.PI/2}),this.add(new P.CylinderGeometry(.11,.11,.03,18),e.podGlass,0,0,-.185,{parent:a,rx:Math.PI/2}),this.add(new P.TorusGeometry(.84,.012,6,40),e.cyanGlow,0,0,-.11,{parent:a});for(let s of[-1,1]){this.add(new P.CylinderGeometry(.02,.02,.92,10),e.copper,s*1.18,.02,-.18,{parent:a});for(let i of[-.42,.46])this.box(.06,.05,.14,e.graphite,s*1.18,i,-.11,{parent:a,uv:!1})}this.box(.24,.44,.08,e.graphite,1.02,.92,-.06,{parent:a,uv:!1}),this.box(.18,.08,.04,e.titanium,1.02,.78,-.09,{parent:a,uv:!1}),this.airlockLamp=new P.Mesh(new P.BoxGeometry(.14,.09,.035),e.redGlow),this.airlockLamp.position.set(1.02,.98,-.095),a.add(this.airlockLamp),this.disposables.push(this.airlockLamp.geometry),this.plaque(sa.airlock,1.32,.3,0,Me-.36,Bt-.04,{ry:Math.PI}),this.box(2.1,.028,.42,e.hazardPlate,0,j+.012,6.45,{uv:!1});for(let s of[-1,1]){let i=s*2.26;this.box(2.18,.14,.56,e.graphite,i,j+.07,Bt-.3,{uv:!1}),this.box(2.18,.18,.56,e.wallDark,i,j+2.58,Bt-.3,{uv:!1});for(let n=0;n<4;n++){let r=s*(1.48+n*.52);this.box(.49,2.34,.52,e.wallDark,r,j+1.31,Bt-.3),this.box(.44,2.22,.03,e.wallLight,r,j+1.31,Bt-.565,{uv:!1});for(let l of[j+2.24,j+2.18,j+.42,j+.36])this.box(.32,.022,.02,e.graphite,r,l,Bt-.582,{uv:!1});this.box(.024,.28,.04,e.titanium,r+s*.14,j+1.32,Bt-.59,{uv:!1}),this.box(.08,.032,.015,e.copper,r-s*.08,j+1.98,Bt-.584,{uv:!1}),this.box(.028,.014,.015,n===0?e.amberGlow:e.cyanGlow,r+s*.14,j+1.54,Bt-.584,{uv:!1})}}}buildDecor(){let{m:e}=this;this.plaque(sa.vessel,1.12,.26,-At+.03,Me-.62,-.05,{ry:Math.PI/2});for(let t of[-1,1])this.box(.14,.1,13.4,e.graphite,t*3.22,Me-.05,1.25,{uv:!1}),this.strip(13,.02,"warm",t*3.14,Me-.105,1.25,{rx:Math.PI/2,ry:Math.PI/2})}setStatus(e){Object.assign(this.status,e)}look(e,t){this.helm||this.helmT>.001||(this.yaw-=e,this.pitch=P.MathUtils.clamp(this.pitch-t,-1.35,1.35))}placeAtStart(){this.pos.set(0,3.2),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}placeAtAirlock(){this.pos.set(0,5.6),this.vel.set(0,0),this.yaw=0,this.pitch=0,this.helm=!1,this.helmT=0}enterHelm(){this.helm||(this.helm=!0,this.yaw=P.MathUtils.euclideanModulo(this.yaw+Math.PI,Math.PI*2)-Math.PI,this.vel.set(0,0))}leaveHelm(){this.helm&&(this.helm=!1,this.pos.set(0,.55),this.yaw=0,this.pitch=qi)}resolveCollisions(){let e=mn,{x:t,y:a}=this.pos;a=Math.max(Sa+e,Math.min(Bt-e,a));let s=a>fo?At:go+(At-go)*((a-Sa)/(fo-Sa));t=Math.max(-s+e,Math.min(s-e,t));for(let i of gn)if(i.type==="circle"){let n=t-i.x,r=a-i.z,l=Math.hypot(n,r),c=i.r+e;if(l<c){let h=l>1e-5?c/l:1;t=l>1e-5?i.x+n*h:i.x+c,a=l>1e-5?i.z+r*h:i.z}}else{let n=Math.max(i.x0,Math.min(i.x1,t)),r=Math.max(i.z0,Math.min(i.z1,a)),l=t-n,c=a-r,h=Math.hypot(l,c);if(h<e)if(h>1e-5)t=n+l/h*e,a=r+c/h*e;else{let u=[t-i.x0,i.x1-t,a-i.z0,i.z1-a],d=u.indexOf(Math.min(...u));d===0?t=i.x0-e:d===1?t=i.x1+e:d===2?a=i.z0-e:a=i.z1+e}}this.pos.set(t,a)}getInteraction(e={}){if(this.helmT>.001&&this.helm)return{id:"stand",label:"Leave the helm",key:"F"};if(this.helmT>.001)return null;let t=-Math.sin(this.yaw),a=-Math.cos(this.yaw),s=null,i=1/0;for(let r of vn){let l=r.x-this.pos.x,c=r.z-this.pos.y,h=Math.hypot(l,c);if(h>r.range)continue;let u=h<.9?1:(l*t+c*a)/h;if(u<.25)continue;let d=h-u*.8;d<i&&(i=d,s=r)}if(!s)return null;let n=s.label;return s.id==="airlock"&&(n=e.landed?"Exit ship (EVA)":"Airlock sealed \u2014 land on a world to go outside"),{id:s.id,label:n,key:s.id==="airlock"&&!e.landed?"":"F"}}update(e,t,a,s={}){if(!s.active)return;this.time+=e;let i=this.helm?1:0;if(this.helmT=P.MathUtils.clamp(this.helmT+(i?1:-1)*e*1.25,0,1),this.helm||this.helmT>0)this.speed=0;else{let l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=l*t+h*a,p=c*t+u*a,g=Math.hypot(d,p);g>1&&(d/=g,p/=g);let f=1-Math.exp(-11*e);this.vel.x+=(d*ls-this.vel.x)*f,this.vel.y+=(p*ls-this.vel.y)*f,this.pos.x+=this.vel.x*e,this.pos.y+=this.vel.y*e,this.resolveCollisions(),this.speed=this.vel.length(),this.bobPhase+=this.speed*e*2.3}let r=this.time;this.flow.offset.x=-r*.24;for(let l of this.staticHoloMats)l.uniforms.uTime.value=r;for(let l of this.dynamicHoloMats)l.uniforms.uTime.value=r;for(let l of this.spinners)l.axis==="y"?l.obj.rotation.y=r*l.rate:l.axis==="z"?l.obj.rotation.z=r*l.rate:l.axis==="bob"&&(l.obj.position.y=l.base+Math.sin(r*l.rate+l.phase)*.14);if(this.holoSweep){let l=r*.2%1;this.holoSweep.position.y=Math.sin(l*Math.PI)*.28-.02,this.holoSweep.scale.setScalar(.42+Math.sin(l*Math.PI)*.58)}this.holoStar&&this.holoStar.scale.setScalar(1+Math.sin(r*2.2)*.05),this.airlockLamp&&(this.airlockLamp.material=s.landed?this.m.greenGlow:this.m.redGlow),this.screenClock+=e,this.screenClock>.14&&this.screens.length&&(this.screenClock=0,this.screens[this.screenCursor].redraw(this.status,r),this.screenCursor=(this.screenCursor+1)%this.screens.length)}setSun(e,t,a=1){if(!e||!this.sunLight)return;this.sunLight.position.copy(e).multiplyScalar(12),t&&this.sunLight.color.copy(t);let s=Math.max(0,-e.z),i=Math.abs(e.x),n=Math.max(0,e.y),r=Math.max(0,-e.y),l=P.MathUtils.clamp(s*.98+i*.72+n*.85+r*.45,.08,1);this.sunLight.intensity=P.MathUtils.clamp(a*.52,0,1.85)*l}getEye(e){let t=Math.sin(this.bobPhase)*.028*Math.min(1,this.speed/ls);e.set(this.pos.x,j+pn+t,this.pos.y);let a=P.MathUtils.smootherstep(this.helmT,0,1);return a>0&&e.lerp(fn,a),e}getQuat(e){let t=P.MathUtils.smootherstep(this.helmT,0,1),a=this.yaw*(1-t),s=P.MathUtils.lerp(this.pitch,qi,t);return e.setFromEuler(Fn.set(s,a,0,"YXZ"))}get seated(){return this.helm&&this.helmT>.98}syncCamera(e,t,a,s){let i=this.camera;(Math.abs(this._camFov-e)>1e-4||Math.abs(this._camAspect-t)>1e-4)&&(this._camFov=e,this._camAspect=t,i.fov=e,i.aspect=t,i.updateProjectionMatrix()),i.position.copy(a),i.quaternion.copy(s)}renderOpaque(e,t,a,s){this.syncCamera(e,t,a,s);let i=this.renderer,n=i.getContext(),r=i.state.buffers.stencil,l=i.autoClear;i.autoClear=!1,r.setLocked(!1),r.setMask(255),i.clear(!0,!0,!0),r.setTest(!0),r.setFunc(n.ALWAYS,1,255),r.setOp(n.KEEP,n.KEEP,n.REPLACE),r.setMask(255),r.setLocked(!0),this.camera.layers.set(Wi),i.render(this.scene,this.camera),r.setLocked(!1),i.autoClear=l}renderTransparent(){let e=this.renderer,t=e.getContext(),a=e.state.buffers.stencil,s=e.autoClear;e.autoClear=!1,a.setLocked(!1),a.setTest(!0),a.setFunc(t.EQUAL,0,255),a.setOp(t.KEEP,t.KEEP,t.KEEP),a.setMask(0),a.setLocked(!0),e.render(this._depthResetScene,this._depthResetCam),a.setLocked(!1),a.setTest(!1),this.camera.layers.set(Da),e.render(this.scene,this.camera),e.autoClear=s}render(e,t,a,s){this.syncCamera(e,t,a,s);let i=this.renderer,n=i.autoClear;i.autoClear=!1,i.clearDepth(),this.camera.layers.enableAll(),i.render(this.scene,this.camera),i.autoClear=n}dispose(){this.tex.dispose();for(let t of this.screens)t.texture.dispose(),t.material.dispose();let e=new Set;this.scene.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose());let a=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(let s of a)s.map&&s.map.isCanvasTexture&&s.map.dispose(),s.dispose()});for(let t of this.disposables)t.dispose?.()}},Fn=new P.Euler;var R=globalThis.THREE;function yo(o){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}var us=null;function En(){if(us)return us;let o=document.createElement("canvas");o.width=256,o.height=128;let e=o.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#344a5e"),t.addColorStop(.28,"#7ab8d8"),t.addColorStop(.55,"#1f3446"),t.addColorStop(.82,"#4689a8"),t.addColorStop(1,"#16222d"),e.fillStyle=t,e.fillRect(0,0,256,128);let a=e.createRadialGradient(128,22,6,128,22,118);a.addColorStop(0,"rgba(255,232,196,0.75)"),a.addColorStop(.5,"rgba(210,224,240,0.22)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,80);let s=e.createRadialGradient(128,96,4,128,96,86);s.addColorStop(0,"rgba(92,226,255,0.68)"),s.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=s,e.fillRect(0,48,256,80),e.fillStyle="rgba(8,14,22,0.34)";for(let n=32;n<256;n+=64)e.fillRect(n-3,0,6,128);let i=new R.CanvasTexture(o);return i.colorSpace=R.SRGBColorSpace,i.wrapS=i.wrapT=R.ClampToEdgeWrapping,i.needsUpdate=!0,us=i,i}function Gn(){let o=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new R.LatheGeometry(o.map(([s,i])=>new R.Vector2(s,i)),32),t=new R.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=o.map(([,,s])=>new R.Color(s));for(let s=0;s<t.count;s++){let i=a[s%o.length];t.setXYZ(s,i.r,i.g,i.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function Dn({width:o,height:e,depth:t=.14,frameW:a=.12,mullionsX:s=0,mullionsY:i=0,frameMat:n,trimMat:r,glassMat:l}){let c=new R.Group,h=new R.Mesh(new R.BoxGeometry(o+a*2,a,t),n);h.position.set(0,e*.5+a*.5,0);let u=new R.Mesh(new R.BoxGeometry(o+a*2,a,t),n);u.position.set(0,-e*.5-a*.5,0);let d=new R.Mesh(new R.BoxGeometry(a,e,t),n);d.position.set(-o*.5-a*.5,0,0);let p=new R.Mesh(new R.BoxGeometry(a,e,t),n);p.position.set(o*.5+a*.5,0,0),c.add(h,u,d,p);let g=t*.4,f=t*.34,v=new R.Mesh(new R.BoxGeometry(o+a*1.4,a*.42,g),r);v.position.set(0,e*.5+a*.28,f);let T=new R.Mesh(new R.BoxGeometry(o+a*1.4,a*.42,g),r);T.position.set(0,-e*.5-a*.28,f);let w=new R.Mesh(new R.BoxGeometry(a*.42,e+a*.4,g),r);w.position.set(-o*.5-a*.28,0,f);let y=new R.Mesh(new R.BoxGeometry(a*.42,e+a*.4,g),r);y.position.set(o*.5+a*.28,0,f),c.add(v,T,w,y);let m=new R.Mesh(new R.BoxGeometry(o,e,t*.42),l);m.position.z=-t*.08,c.add(m);let M=Math.max(.055,a*.62);for(let C=1;C<=s;C++){let b=-o*.5+o*C/(s+1),k=new R.Mesh(new R.BoxGeometry(M,e+a*.3,t*.92),n);k.position.set(b,0,t*.08);let S=new R.Mesh(new R.BoxGeometry(M*.48,e,g*.9),r);S.position.set(b,0,f),c.add(k,S)}for(let C=1;C<=i;C++){let b=-e*.5+e*C/(i+1),k=new R.Mesh(new R.BoxGeometry(o+a*.3,M,t*.92),n);k.position.set(0,b,t*.08);let S=new R.Mesh(new R.BoxGeometry(o,M*.48,g*.9),r);S.position.set(0,b,f),c.add(k,S)}return c}function Xi(o,e){let t=new R.Group,a={vanguard:2.45,meridian:2.25,atlas:2.05}[o.hull]??2.3,s=.001*a;t.scale.setScalar(s);let i=Ua[o.finish],n=ha(o),r=o.utility==="solar_wings",l=o.wings==="swept"?1.18:.28,c=[],h=9607065,u=2698805,d=13289147;function p(K,W,ee,J,re,oe,ce,se=0){let ye=new R.Matrix4().makeRotationZ(se);ye.scale(new R.Vector3(re,oe,ce)).setPosition(W,ee,J),c.push({matrix:ye,color:K})}let g=new R.Color(i.primaryHex);g.r>.75&&g.g>.75&&g.b>.75&&g.multiplyScalar(.84);let f=new R.MeshPhysicalMaterial({color:g,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:i.metalness,roughness:Math.max(.24,i.roughness),clearcoat:i.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new R.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),v=new R.MeshStandardMaterial({color:new R.Color(i.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new R.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),T=new R.MeshStandardMaterial({color:new R.Color(i.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),w=new R.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),y=new R.MeshStandardMaterial({color:h,metalness:.72,roughness:.31,envMapIntensity:1.3}),m=y.clone();m.color.setHex(16777215),m.vertexColors=!0,m.metalness=.58,m.envMapIntensity=1.85;let M=new R.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),C=En(),b=new R.MeshPhysicalMaterial({color:792870,metalness:.25,roughness:.04,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new R.Color(5948652),emissiveMap:C,emissiveIntensity:.48,envMapIntensity:1.75}),k=new R.MeshStandardMaterial({color:2107184,metalness:.62,roughness:.42,envMapIntensity:.9}),S=new R.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),x=new R.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new R.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65}),I=(K,W,ee,J,re=0,oe=0,ce=0)=>{let se=Dn({frameMat:k,trimMat:y,glassMat:b,...K});return se.position.set(W,ee,J),se.rotation.set(re,oe,ce,"YXZ"),t.add(se),se};if(o.hull==="vanguard"){let K=new R.Shape;K.moveTo(-2.1,-1),K.lineTo(2.1,-1),K.lineTo(1.5,1.05),K.lineTo(-1.5,1.05),K.closePath();let W=new R.ExtrudeGeometry(K,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});W.translate(0,0,-5.25),yo(W);let ee=new R.Mesh(W,f);ee.castShadow=!0,ee.receiveShadow=!0,t.add(ee);let J=[new R.Vector2(.01,5.2),new R.Vector2(.45,4.55),new R.Vector2(1.12,2.95),new R.Vector2(1.62,1.15),new R.Vector2(1.88,0)],re=new R.LatheGeometry(J.reverse(),24);re.rotateX(-Math.PI/2),re.scale(1.12,.72,1);let oe=new R.Mesh(re,f);oe.position.set(0,.02,-5.65),oe.castShadow=!0,t.add(oe);let ce=new R.Shape;ce.moveTo(-1.52,0),ce.lineTo(1.52,0),ce.lineTo(1.18,1.45),ce.lineTo(-1.18,1.45),ce.closePath();let se=new R.ExtrudeGeometry(ce,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});se.rotateX(-Math.PI/2),yo(se);let ye=new R.Mesh(se,f);ye.position.set(0,1.3,-4.6),ye.rotation.x=.12,t.add(ye),I({width:2.34,height:.96,depth:.16,frameW:.1,mullionsX:2},0,1.04,-6.42,-.54,Math.PI,0);for(let be of[-1,1])I({width:1.86,height:.92,depth:.14,frameW:.1,mullionsX:1},be*1.76,.88,-5.52,-.36,be*(Math.PI*.5+.36),0);let ne=new R.Mesh(new R.BoxGeometry(.42,.07,2.3),T);ne.position.set(0,.52,-7.85),ne.rotation.x=.26,t.add(ne),I({width:2.36,height:2.86,depth:.14,frameW:.13,mullionsX:1,mullionsY:1},0,1.44,-2.2,-Math.PI/2,0,0);let ft=.285;for(let be of[-1,1])I({width:3.16,height:1.06,depth:.14,frameW:.11,mullionsX:1},be*2.02,.54,-2.05,-ft,be*Math.PI*.5,0),I({width:1.78,height:.94,depth:.14,frameW:.1,mullionsX:1},be*2.02,.58,2.35,-ft,be*Math.PI*.5,0);let We=-1.34,gt=(be,Yt,ct,ra)=>{let na=new R.Mesh(new R.BoxGeometry(be,.24,Yt),w);na.position.set(ct,We,ra),t.add(na)};gt(1.16,12.1,0,-.35),gt(4.1,2.75,0,-5.08),gt(4.1,1.85,0,.52),gt(4.1,2.25,0,4.48);for(let be of[-1,1])gt(.32,8.6,be*1.98,.15),I({width:1.12,height:3.12,depth:.16,frameW:.1,mullionsY:2},be*1.22,We-.04,-2.06,Math.PI/2,0,0),I({width:1.02,height:1.78,depth:.16,frameW:.09,mullionsY:1},be*1.18,We-.04,2.38,Math.PI/2,0,0);let St=new R.Mesh(new R.BoxGeometry(1.15,.44,4.8),v);St.position.set(0,1.54,2.65),t.add(St);let jt=new R.Mesh(new R.TorusGeometry(.66,.09,8,32),y);jt.rotation.x=Math.PI/2,jt.position.set(0,1.82,1.85),t.add(jt);let Zt=new R.Mesh(new R.CylinderGeometry(.57,.76,.3,24),v);Zt.position.set(0,1.68,1.85),t.add(Zt),p(u,0,0,5.81,3.32,2.14,.12),p(h,0,1.79,4.05,1.08,.095,1.75);let ia=new R.TorusGeometry(.23,.052,6,16);for(let be of[-1,1]){p(h,be*1.81,0,5.86,.14,2.68,.16,be*.29),p(d,be*1.52,1.15,5.86,.38,.12,.18),p(u,be*1.05,1.47,2.55,.76,.12,4.6),p(h,be*1.47,1.52,.65,.08,.15,8.25);for(let ct=0;ct<3;ct++)p(ct===1?u:h,be*1.03,1.55,ct*1.62+.85,.72,.08,1.48),p(d,be*.64,1.64,ct*1.62+.85,.07,.11,1.44);for(let ct of[3.2,4.65])p(u,be*.45,1.85,ct,.1,.06,.15),p(d,be*.45,1.89,ct,.055,.035,.065);p(h,be*.85,1.07,5.93,1.54,.065,.18),p(10318664,be*1.54,.33,5.92,.045,1.28,.09),p(h,be*1.46,.33,5.92,.045,1.28,.09);let Yt=new R.Mesh(ia,y);Yt.position.set(be*1.06,.64,5.99),t.add(Yt),p(1053207,be*1.06,.64,5.93,.42,.42,.105),p(d,be*.36,1.88,1.85,.065,.085,.74),p(h,0,1.88,1.85+be*.34,.7,.085,.07)}}else if(o.hull==="meridian"){let K=new R.CylinderGeometry(1.85,2.05,8.8,24);K.rotateX(Math.PI/2);let W=new R.Mesh(K,f);W.position.set(0,0,-1.6),W.castShadow=!0,t.add(W);let ee=new R.CylinderGeometry(.65,1.85,3.6,24);ee.rotateX(-Math.PI/2);let J=new R.Mesh(ee,f);J.position.set(0,0,-7.8),t.add(J);let re=new R.Mesh(new R.CylinderGeometry(1.65,1.65,4,16),M);re.rotation.x=Math.PI/2,re.position.set(0,0,4.6),t.add(re);for(let ce of[-1,1]){let se=new R.Mesh(new R.CapsuleGeometry(.78,5.2,8,16),v);se.rotation.x=Math.PI/2,se.position.set(ce*2.55,-.2,1.2),t.add(se)}I({width:2.15,height:.92,depth:.16,frameW:.1,mullionsX:2},0,1.15,-6.78,-.42,Math.PI,0);for(let ce of[-1,1])I({width:1.72,height:.88,depth:.14,frameW:.09,mullionsX:1},ce*1.38,1,-5.82,-.24,ce*(Math.PI*.5+.4),0),I({width:3.1,height:1,depth:.14,frameW:.1,mullionsX:1},ce*1.72,.82,-2.9,-.42,ce*Math.PI*.5,0),I({width:1.65,height:.88,depth:.14,frameW:.09,mullionsX:1},ce*1.78,.82,.85,-.42,ce*Math.PI*.5,0);I({width:2.15,height:2.95,depth:.14,frameW:.12,mullionsX:1,mullionsY:1},0,1.94,-2.95,-Math.PI/2,0,0);let oe=(ce,se,ye,ne)=>{let ft=new R.Mesh(new R.BoxGeometry(ce,.24,se),w);ft.position.set(ye,-1.94,ne),t.add(ft)};oe(.92,10.6,0,-1),oe(3.4,2,0,-5.3),oe(3.4,1.4,0,-.5),oe(3.4,2.1,0,3.25);for(let ce of[-1,1])I({width:.98,height:2.85,depth:.16,frameW:.09,mullionsY:2},ce*1.02,-1.98,-2.85,Math.PI/2,0,0),I({width:.88,height:1.65,depth:.16,frameW:.08,mullionsY:1},ce*.98,-1.98,1.15,Math.PI/2,0,0)}else{let K=new R.CylinderGeometry(2.8,3.25,9.6,8);K.rotateX(Math.PI/2);let W=new R.Mesh(K,f);W.castShadow=!0,t.add(W);let ee=new R.Mesh(new R.CylinderGeometry(1.65,2.8,3.2,8),v);ee.rotation.x=-Math.PI/2,ee.position.set(0,.1,-6.3),t.add(ee);for(let oe of[-1,1]){let ce=new R.Mesh(new R.BoxGeometry(1.5,2.2,7.6),f);ce.position.set(oe*3.35,-.35,.6),t.add(ce);let se=new R.Mesh(new R.BoxGeometry(1.56,.34,4.2),T);se.position.set(oe*3.35,.45,.2),t.add(se)}I({width:2.65,height:1.08,depth:.18,frameW:.12,mullionsX:2},0,1.68,-5.85,-.38,Math.PI,0);for(let oe of[-1,1])I({width:1.95,height:1,depth:.15,frameW:.1,mullionsX:1},oe*1.72,1.48,-4.9,-.2,oe*(Math.PI*.5+.38),0),I({width:3.25,height:1.18,depth:.15,frameW:.11,mullionsX:1},oe*2.1,1.92,-2,-.72,oe*Math.PI*.5,0),I({width:1.8,height:1.02,depth:.15,frameW:.1,mullionsX:1},oe*2.22,1.92,2,-.72,oe*Math.PI*.5,0);let J=new R.Mesh(new R.BoxGeometry(2.74,.24,3.38),v);J.position.set(0,2.94,-1.9),t.add(J),I({width:2.45,height:3.1,depth:.15,frameW:.13,mullionsX:1,mullionsY:1},0,3.07,-1.9,-Math.PI/2,0,0);let re=(oe,ce,se,ye)=>{let ne=new R.Mesh(new R.BoxGeometry(oe,.3,ce),w);ne.position.set(se,-2.74,ye),t.add(ne)};re(1.3,8.8,0,.1),re(4.8,1.6,0,-3.9),re(4.8,1.4,0,.55),re(4.8,1.8,0,3.8);for(let oe of[-1,1])I({width:1.28,height:2.85,depth:.18,frameW:.11,mullionsY:2},oe*1.38,-2.82,-1.7,Math.PI/2,0,0),I({width:1.15,height:1.68,depth:.18,frameW:.1,mullionsY:1},oe*1.32,-2.82,2.1,Math.PI/2,0,0)}let A=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05,L=A+(o.hull==="meridian"?1.28:.55);if(o.wings==="delta"){let K=r?.78:5.4,W=new R.Shape;W.moveTo(0,-4.4),W.lineTo(K,1.8),W.lineTo(K,3.8),W.lineTo(0,4.1),W.closePath();let ee=new R.ExtrudeGeometry(W,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});ee.rotateX(Math.PI/2),yo(ee);for(let J of[-1,1]){let re=J*(A-.35),oe=new R.Mesh(ee,f);oe.scale.x=J,oe.position.set(re,-.32,.35),oe.castShadow=!0,t.add(oe);let ce=r?J*(A-.48):re+J*(K-.08),se=new R.Mesh(new R.BoxGeometry(.2,2.15,2.35),v);if(se.position.set(ce+J*.2,r?1.32:.62,3.15),se.rotation.z=J*(r?-.42:-.22),t.add(se),r){p(d,ce+J*.64,2.31,3.15,.21,.07,2.36,se.rotation.z),p(h,se.position.x,1.32,4.35,.22,2.15,.08,se.rotation.z);continue}let ye=new R.Mesh(new R.BoxGeometry(.24,.36,2.2),T);ye.position.set(ce+J*.36,1.38,3.15),ye.rotation.z=J*-.22,t.add(ye)}}else if(o.wings==="swept"){let W=new R.Shape;W.moveTo(0,-2),W.lineTo(6.4,1.6),W.lineTo(6.4-.2,2.9),W.lineTo(0,1.2),W.closePath();let ee=new R.ExtrudeGeometry(W,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});ee.rotateX(Math.PI/2),yo(ee);for(let J of[-1,1]){let re=new R.Mesh(ee,f);re.scale.x=J,re.position.set(J*(A-.25),-.24,.6),t.add(re);let oe=new R.Mesh(new R.BoxGeometry(2.1,.14,.9),T);oe.position.set(J*(A+.5),-.1,-4.1),oe.rotation.y=J*-.35,t.add(oe)}for(let J of[-1,1]){let re=new R.Mesh(new R.BoxGeometry(.18,2.8,2.4),v);re.position.set(J*1.45,1.65,3.8),re.rotation.z=J*-.45,t.add(re)}}else for(let K of[-1,1]){let W=new R.Mesh(new R.BoxGeometry(1.1,.42,7.2),v);W.position.set(K*(A+.35),-.5,1),t.add(W);let ee=new R.Mesh(new R.CylinderGeometry(.32,.42,4.4,12),T);ee.rotation.x=Math.PI/2,ee.position.set(K*(A+.95),-.5,1.4),t.add(ee)}let B=[],F=[],E=Gn(),V=o.hull==="meridian"?6.4:o.hull==="atlas"?4.7:5.65,_=o.engine==="methalox"?[[0,.52,V],[-1.25,-.45,V],[1.25,-.45,V]]:o.engine==="nerva"?[[0,0,V]]:[[-1.35,0,V],[1.35,0,V]],H=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,X=2.15*H,ae=new R.BoxGeometry(1,1,1);ae.translate(0,0,.5);for(let[K,W,ee]of _){let J=new R.Group;J.position.set(K,W,ee);let re=new R.Mesh(E,m);re.scale.setScalar(H),re.castShadow=!0,re.receiveShadow=!0,J.add(re);let oe=new R.Mesh(new R.TorusGeometry(.54*H,.046,6,24),y);oe.position.z=.94*H,J.add(oe);let ce=new R.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new R.Color(n.plumeColorCore),emissiveIntensity:0});F.push(ce);let se=new R.Mesh(new R.CircleGeometry(.46*H,16),ce);se.position.z=.55*H,J.add(se);let ye=oi(n.plumeColorCore,n.plumeColorOuter,B.length);B.push(ye);let ne=new R.Mesh(ae,ye);ne.position.z=X,ne.scale.setScalar(H),ne.frustumCulled=!1,ne.renderOrder=800,J.add(ne),t.add(J)}let $=new R.PointLight(new R.Color(n.plumeColorOuter),0,.036*a,0);if($.position.set(0,-.4,V+6.5),t.add($),r){let K=new R.BoxGeometry(5.35,.068,2.35);for(let W of[-1,1]){p(u,W*(L-.2),l,1.52,.16,.18,3.72);for(let ee of[-.12,3.16]){p(h,W*(L-.8),l,ee,1.8,.14,.14),p(u,W*(L-.42),l,ee,.25,.3,.37);let J=new R.Mesh(K,S);J.position.set(W*(L+2.675),l,ee),J.rotation.z=ee>0?-W*.064:0,ee>0&&(J.position.y-=.17),t.add(J)}}}else if(o.utility==="deep_dish"){let K=new R.Mesh(new R.CylinderGeometry(.14,.2,1.8,10),y);K.position.set(0,2.15,2.6),t.add(K);let W=[new R.Vector2(.01,0),new R.Vector2(.5,.1),new R.Vector2(1.15,.35),new R.Vector2(1.65,.78)],ee=new R.LatheGeometry(W,24),J=new R.Mesh(ee,M);J.position.set(0,2.85,2.6),J.rotation.x=-.55,t.add(J)}else if(o.utility==="radiators")for(let K of[-1,1]){let W=new R.Mesh(new R.BoxGeometry(3.4,.12,4.6),x);W.position.set(K*(A+1.4),1.35,2.6),W.rotation.z=K*.42,t.add(W)}else if(o.utility==="aux_tanks")for(let K of[-1,1]){let W=new R.Mesh(new R.CapsuleGeometry(.72,4.6,8,16),M);W.rotation.x=Math.PI/2,W.position.set(K*(A+.55),.65,1.8),t.add(W)}if(c.length){let K=new R.InstancedMesh(new R.BoxGeometry,new R.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),c.length);c.forEach(({matrix:W,color:ee},J)=>{K.setMatrixAt(J,W),K.setColorAt(J,new R.Color(ee))}),t.add(K)}let ue=[],N=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],de=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[K,W,ee]of N){let J=new R.Group;J.position.set(K,W,ee);let re=new R.Mesh(new R.CylinderGeometry(.14,.11,de,10),y);re.position.y=-de*.5,J.add(re);let oe=new R.Mesh(new R.CylinderGeometry(.19,.19,de*.45,10),v);if(oe.position.y=-de*.25,J.add(oe),o.gear==="hydraulic_skids"){let se=new R.Mesh(new R.BoxGeometry(.45,.18,2.2),v);se.position.y=-de,J.add(se)}else{let se=o.gear==="crater_legs"?.72:.48,ye=new R.Mesh(new R.CylinderGeometry(se*.65,se,.22,12),v);ye.position.y=-de,J.add(ye)}t.add(J);let ce=new R.Vector3(Math.sign(K),0,Math.sign(ee)*.3).normalize();ue.push({group:J,side:ce,baseAngle:Math.sign(K)*.34})}let le=new R.SphereGeometry(.14,8,8),Te=new R.Mesh(le,new R.MeshBasicMaterial({color:16726832,toneMapped:!1}));r?Te.position.set(-L-.14,l,-1.26):Te.position.set(-(A+1.2),.2,-1.2),t.add(Te);let Ie=new R.Mesh(le,new R.MeshBasicMaterial({color:3458905,toneMapped:!1}));Ie.position.copy(Te.position),Ie.position.x*=-1,t.add(Ie);let Ge=[],Je=new R.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:R.AdditiveBlending,depthWrite:!1,toneMapped:!1}),Be=new R.ConeGeometry(.24,1.8,8,1,!0);Be.translate(0,.9,0);let nt=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[A+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(A+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let K of nt){let W=new R.Mesh(Be,Je);W.position.set(...K.pos),W.rotation.set(...K.rot),W.visible=!1,t.add(W),Ge.push({mesh:W,axis:K.axis})}let Tt=ii(),wt=new R.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);wt.rotateX(-Math.PI/2),wt.scale(1.38,.62,1.78);let G=new R.Mesh(wt,Tt);G.position.set(0,-.15,-1.2),G.renderOrder=801,t.add(G);let Ae=document.createElement("canvas");Ae.width=128,Ae.height=128;let fe=Ae.getContext("2d"),Ze=fe.createRadialGradient(64,64,8,64,64,62);Ze.addColorStop(0,"rgba(0,0,0,0.68)"),Ze.addColorStop(.55,"rgba(0,0,0,0.32)"),Ze.addColorStop(1,"rgba(0,0,0,0)"),fe.fillStyle=Ze,fe.fillRect(0,0,128,128);let q=new R.CanvasTexture(Ae),Z=new R.Mesh(new R.CircleGeometry(7.5,24),new R.MeshBasicMaterial({map:q,transparent:!0,depthWrite:!1,opacity:0}));Z.rotation.x=-Math.PI/2,Z.position.y=-4.2,t.add(Z),t.traverse(K=>{let W=K;W.isMesh&&!W.material.transparent&&(W.castShadow=!0,W.receiveShadow=!0)});let _e=(1.2+de)*s;return{root:t,plumeMaterials:B,engineAftZ:V,nozzleOffsets:_.map(([K,W,ee])=>[K,W,ee+X]),throatMaterials:F,entryPlasmaMaterial:Tt,gearPivots:ue,rcsCones:Ge,engineLight:$,contactShadow:Z,shipScaleKm:s,hullScale:a,gearFootOffsetKm:_e,dispose:()=>{q.dispose(),t.traverse(K=>{K.isInstancedMesh&&K.dispose(),K.geometry&&K.geometry.dispose();let W=K.material;Array.isArray(W)?W.forEach(ee=>ee.dispose()):W&&W.dispose()})}}}function _n(o,e){let t=Math.floor(o.sampleRate*e),a=o.createBuffer(2,t,o.sampleRate);for(let s=0;s<2;s++){let i=a.getChannelData(s),n=0;for(let r=0;r<t;r++){let l=r/t;n+=(Math.random()*2-1-n)*(.9-.7*l),i[r]=n*Math.pow(1-l,3)}}return a}var bo=class{ctx=null;masterGain=null;noiseBuffer=null;hyperBus=null;hyperSub=null;hyperAirFilter=null;hyperAirGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),n=i.getChannelData(0),r=0,l=0,c=0;for(let H=0;H<s;H++){let X=Math.random()*2-1;r=.997*r+X*.029,l=.985*l+X*.032,c=.95*c+X*.048,n[H]=(r+l+c+X*.06)*1.4}let h=t.createBufferSource();h.buffer=i,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let p=t.createOscillator();p.type="sawtooth",p.frequency.value=46;let g=t.createGain();g.gain.value=.16,h.connect(u),p.connect(g),g.connect(u),u.connect(d),d.connect(a),h.start(),p.start();let f=t.createBufferSource();f.buffer=i,f.loop=!0;let v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=320,v.Q.value=1.2;let T=t.createGain();T.gain.value=0,f.connect(v),v.connect(T),T.connect(a),f.start(),this.noiseBuffer=i;let w=t.createGain();w.gain.value=.9;let y=t.createDynamicsCompressor();y.threshold.value=-20,y.knee.value=12,y.ratio.value=4,y.attack.value=.01,y.release.value=.4,w.connect(y),y.connect(a);let m=t.createConvolver();m.buffer=_n(t,2.6);let M=t.createGain();M.gain.value=.3;let C=t.createGain();C.gain.value=.7,y.connect(M),M.connect(m),m.connect(C),C.connect(a),this.hyperBus=w;let b=t.createGain();b.gain.value=0,b.connect(w);let k=t.createBiquadFilter();k.type="lowpass",k.frequency.value=220,k.Q.value=1.1,k.connect(b);let S=t.createOscillator();S.type="sine",S.frequency.value=.31;let x=t.createGain();x.gain.value=60,S.connect(x),x.connect(k.frequency);let I=t.createOscillator();I.type="sawtooth",I.frequency.value=112,I.detune.value=-6;let A=t.createOscillator();A.type="sawtooth",A.frequency.value=168,A.detune.value=6;let L=t.createGain();L.gain.value=.45,I.connect(L),A.connect(L),L.connect(k);let B=t.createOscillator();B.type="sine",B.frequency.value=56;let F=t.createGain();F.gain.value=.5,B.connect(F),F.connect(b);let E=t.createBufferSource();E.buffer=i,E.loop=!0;let V=t.createBiquadFilter();V.type="bandpass",V.frequency.value=700,V.Q.value=.9;let _=t.createGain();_.gain.value=0,E.connect(V),V.connect(_),_.connect(b),I.start(),A.start(),B.start(),S.start(),E.start(),this.hyperAirFilter=V,this.hyperAirGain=_,this.hyperSub=B,this.engineGain=d,this.engineFilter=u,this.engineOsc=p,this.aeroGain=T,this.aeroFilter=v,this.hyperGain=b,this.hyperOscA=I,this.hyperOscB=A,this.hyperFilter=k,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),l=e>.01?(.14+.34*e)*(.52+.48*r):0,c=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(l,n,.07),this.engineFilter.frequency.setTargetAtTime(c,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter&&this.hyperAirFilter&&this.hyperAirGain){let d=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.22:0,n,.09);let p=84+d*124;this.hyperOscA.frequency.setTargetAtTime(p,n,.12),this.hyperOscB.frequency.setTargetAtTime(p*1.5,n,.12),this.hyperSub&&this.hyperSub.frequency.setTargetAtTime(p*.5,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12),this.hyperAirFilter.frequency.setTargetAtTime(700+d*2600,n,.15),this.hyperAirGain.gain.setTargetAtTime(d*.5,n,.15)}}playHyperJump(e,{jump:t=!1}={}){!this.initialized||!this.ctx||!this.hyperBus||this.muted||(e?this.scheduleHyperSpoolUp(t):this.scheduleHyperDropOut())}scheduleHyperSpoolUp(e){let t=this.ctx.currentTime+.01,a=e?2.2:1.5;if(this.scheduleToneSweep(t,{type:"sawtooth",from:58,to:300,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.16,attack:.25,detune:-8}),this.scheduleToneSweep(t,{type:"sawtooth",from:87,to:450,dur:a,lpFrom:140,lpTo:2600,q:3.5,peak:.12,attack:.3,detune:8}),this.scheduleNoiseSweep(t,{type:"bandpass",from:300,to:4200,dur:a,q:1.1,peak:.2,attack:a*.8}),this.scheduleToneSweep(t,{type:"sine",from:96,to:36,dur:.9,lpFrom:400,lpTo:200,q:.7,peak:.42,attack:.03}),e){let s=t+a-.05;this.scheduleToneSweep(s,{type:"sine",from:52,to:26,dur:1.8,lpFrom:300,lpTo:120,q:.7,peak:.55,attack:.02}),this.scheduleNoiseSweep(s,{type:"lowpass",from:2200,to:300,dur:.9,q:.7,peak:.3,attack:.02})}}scheduleHyperDropOut(){let e=this.ctx.currentTime+.01;this.scheduleToneSweep(e,{type:"sawtooth",from:240,to:48,dur:.6,lpFrom:1800,lpTo:120,q:3,peak:.2,attack:.02,detune:-6}),this.scheduleToneSweep(e,{type:"sawtooth",from:360,to:72,dur:.6,lpFrom:1800,lpTo:120,q:3,peak:.14,attack:.02,detune:6}),this.scheduleNoiseSweep(e,{type:"bandpass",from:3600,to:260,dur:.6,q:1,peak:.16,attack:.04}),this.scheduleToneSweep(e+.14,{type:"sine",from:78,to:34,dur:.42,lpFrom:260,lpTo:120,q:.7,peak:.36,attack:.01})}scheduleToneSweep(e,{type:t,from:a,to:s,dur:i,lpFrom:n,lpTo:r,q:l,peak:c,attack:h,detune:u=0}){let d=this.ctx,p=d.createOscillator();p.type=t,p.frequency.setValueAtTime(a,e),p.frequency.exponentialRampToValueAtTime(s,e+i),p.detune.value=u;let g=d.createBiquadFilter();g.type="lowpass",g.Q.value=l,g.frequency.setValueAtTime(n,e),g.frequency.exponentialRampToValueAtTime(r,e+i);let f=d.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(c,e+h),f.gain.exponentialRampToValueAtTime(1e-4,e+i),p.connect(g),g.connect(f),f.connect(this.hyperBus),p.start(e),p.stop(e+i+.05)}scheduleNoiseSweep(e,{type:t,from:a,to:s,dur:i,q:n,peak:r,attack:l}){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0;let u=c.createBiquadFilter();u.type=t,u.Q.value=n,u.frequency.setValueAtTime(a,e),u.frequency.exponentialRampToValueAtTime(s,e+i);let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(r,e+l),d.gain.exponentialRampToValueAtTime(1e-4,e+i),h.connect(u),u.connect(d),d.connect(this.hyperBus),h.start(e,Math.random()),h.stop(e+i+.05)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var D=globalThis.THREE,Zi=.03,fa="star-prime",zn=24;function Vn(o){return{id:fa,name:o.name,category:"star",biome:"star",landable:!0,radius:o.radius,mu:o.mu,soiRadius:o.safeOrbitRadius*1.75,surfaceGravity:o.mu/(o.radius*o.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var Nn=.8,On=10,Hn=.05,Mo=new D.Vector3,Ee=new D.Vector3,xo=new D.Vector3,Ht=new D.Vector3,Qt=new D.Vector3,rt=new D.Vector3,Xe=new D.Vector3,Wt=new D.Vector3,Xt=new D.Vector3,pa=new D.Vector3,wo=new D.Vector3,Kt=new D.Vector3,$t=new D.Vector3,So=new D.Vector3,$n=new D.Color(1,1,1),gs=new D.Raycaster;gs.firstHitOnly=!0;var Ji=new D.Vector2,vs=[[0,0]];for(let o=0;o<8;o++)vs.push([Math.cos(o/8*Math.PI*2),Math.sin(o/8*Math.PI*2)]);var Un=new D.Vector3(1,0,0),qn=new D.Vector3(0,1,0),Wn=new D.Vector3(0,0,1),ps=new D.Vector3,er=new D.Vector3,ms=new D.Quaternion,ma=new D.Quaternion,Va=new D.Quaternion,tr=new D.Quaternion,ar=new D.Quaternion,Co=new D.Quaternion,or=new D.Quaternion,fs=new D.Matrix4,M0=new D.Quaternion;function sr(o,e,t,a=1){let s=ca(o,e),i=ca(o,t);return tr.set(s[0],s[1],s[2],s[3]),ar.set(i[0],i[1],i[2],i[3]),Co.copy(ar).multiply(tr.invert()),a<1&&(or.identity(),Co.copy(or).slerp(Co,Math.max(0,Math.min(1,a)))),Co}function Kn(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var Po=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;hyperTrails=[];trailFrameShift=[0,0,0];afterburnAmount=0;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new D.Quaternion;targetQuat=new D.Quaternion;hyperLockedQuat=new D.Quaternion;currentTurnRate=0;angularVel=new D.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;interiorMode="walk";holoClock=1;_holoKey=0;_holoSys=null;_intEye=new D.Vector3;_intQuat=new D.Quaternion;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new D.Vector3(.025,.012,.035);currentCamUp=new D.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=Kn(),this.shipConfig={...a},this.shipSpecs=ha(this.shipConfig),this.audio=new bo,this.renderer=new D.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0,stencil:!0}),this.renderer.outputColorSpace=D.SRGBColorSpace,this.renderer.toneMapping=D.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=D.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new eo(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.lensFlare=this.isSoftwareGl?null:new to(this.renderer),this.flareOccluders=[],this.flareShipMeshes=[],this.flareVisibility=0,this.flareColor=new D.Color(1,.95,.85),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new D.Scene,this.scene.environment=Ii(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new D.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new D.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new D.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new D.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new D.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=Bi(this.renderer),this.backdrop=uo(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new D.Group,this.scene.add(this.starGroup);let r=new D.BufferGeometry,l=new D.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new D.Line(r,l),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let v=0;v<this.dustCount;v++)this.dustPositions[v*3]=(Math.random()-.5)*.14,this.dustPositions[v*3+1]=(Math.random()-.5)*.14,this.dustPositions[v*3+2]=(Math.random()-.5)*.14;let c=document.createElement("canvas");c.width=32,c.height=32;let h=c.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new D.CanvasTexture(c),p=new D.BufferGeometry;p.setAttribute("position",new D.BufferAttribute(this.dustPositions,3));let g=new D.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:D.AdditiveBlending});this.dustPoints=new D.Points(p,g),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Qa,this.scene.add(this.hyperdriveVisual.group),this.buildShipVisuals(),this.orbitDist=.036*this.camScale,this.interior=new vo(this.renderer,{shadows:!this.isSoftwareGl}),this.interior.placeAtStart(),this.currentStarNode=$a(),this.system=ba(t===this.currentStarNode.seed?this.currentStarNode:t);let f=this.system.planets[1]?.id||this.system.planets[0].id;this.buildSolarSystemScene(this.system,f),this.spawnAtPlanet(f,.24,!0),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e,t){for(let s of this.hyperTrails)s.clear();for(let s of this.planetVisuals.values())this.scene.remove(s.group),s.dispose();this.planetVisuals.clear();for(let s of this.asteroidBeltVisuals)this.scene.remove(s.group),s.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let s=this.starGroup.children[0];this.starGroup.remove(s),s.geometry&&s.geometry.dispose();let i=s.material;i&&!Array.isArray(i)&&i.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new ao(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new oo(e.star),this.starGroup.add(this.pulsarVisual.group);else{let s=new D.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=ja(e.star);let i=new D.Mesh(s,this.starSurfaceMat);this.starGroup.add(i);let n=18,r=e.star.radius*n,l=new D.PlaneGeometry(r,r);this.starCoronaMat=Ya(e.star,n/2),this.starCoronaMesh=new D.Mesh(l,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let s of e.planets){let i=new co(s,this.textures,s.id!==t);this.planetVisuals.set(s.id,i),this.scene.add(i.group)}for(let s of e.asteroidBelts){let i=new io(s,this.isSoftwareGl,this.textures);this.asteroidBeltVisuals.push(i),this.scene.add(i.group)}let a=Jt(e.sector);this.neighborStarsVisual=new ro(this.currentStarNode,a),this.scene.add(this.neighborStarsVisual.points),this.warmTerrainPrograms(),this.callbacks.onSystemChanged(e)}warmTerrainPrograms(){let e=[...this.planetVisuals.values()],t=e.find(u=>u.treeTrunkInstanced),a=e.find(u=>u.treeCanopyInstanced&&!u.treeTrunkInstanced),s=t??a??e.find(u=>u.planet.landable),i=s?.ensureNearPatch(),n=this.sunLight.castShadow,r=this.builtShip.root.visible,l=this.builtShip.contactShadow.visible;if(this.sunLight.castShadow=!this.isSoftwareGl,this.builtShip.root.visible=!0,this.builtShip.contactShadow.visible=!0,this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),!s){this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l;return}let c=[...s.propGroup.children];t&&a&&c.push(a.treeCanopyInstanced,a.treeFarInstanced);let h=this.renderer.getViewport(new D.Vector4);try{for(let u of c)u.visible=!0,u.count=1;s.mesoPatch.visible=i.visible=!0,i.frustumCulled=!1,this.renderer.setViewport(0,0,1,1),this.renderer.render(this.scene,this.camera)}finally{this.renderer.setViewport(h),i.frustumCulled=!0,s.mesoPatch.visible=i.visible=!1;for(let u of c)u.visible=!1,u.count=u.instanceMatrix.count;this.sunLight.castShadow=n,this.builtShip.root.visible=r,this.builtShip.contactShadow.visible=l}}regenerateSystem(e){if(this.system=ba(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=uo(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=ba(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=uo(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0,{jump:!0}),this.flushTelemetryNow()}spawnAtCentralStar(){let e=Ws(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new D.Vector3(...e.forward).normalize(),a=new D.Vector3(...e.up).normalize(),s=new D.Vector3().crossVectors(t,a).normalize(),i=new D.Vector3().crossVectors(s,t).normalize(),n=new D.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),Xe.set(0,0,-1).applyQuaternion(this.shipQuat),rt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Xe).multiplyScalar(-.029*this.camScale).addScaledVector(rt,.0095*this.camScale),this.currentCamUp.copy(rt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let s=this.system.planets.find(p=>p.id===e)||this.system.planets[0],i=ut(s,this.system.planets,this.simTimeS),n,r,l,c=null;if(s.category==="comet"){let p=ve(pe(i.position,-1)),g=pe(p,-1),f=ve(it([0,1,0],p)),v=ve([f[0]*.88+p[0]*.34,.26,f[2]*.88+p[2]*.34]),T=s.radius*5.4;n=ze(i.position,pe(v,T));let w=ze(i.position,pe(g,s.radius*1.4)),y=ve(je(w,n));r=new D.Vector3(...y).normalize(),l=new D.Vector3(0,1,0)}else if(a&&s.category==="planet"){let p=qs(s,this.system.planets,this.simTimeS);n=p.position,r=new D.Vector3(...p.forward).normalize(),l=new D.Vector3(...p.up).normalize(),c=p.velocity}else{let p=s.category==="asteroid"?Math.max(t,1.55):s.category==="dwarf_planet"?Math.max(t,.62):t,g=Us(s,this.system.planets,this.simTimeS,p);n=g.position,r=s.category==="asteroid"?new D.Vector3(...ve(je(i.position,g.position))).normalize():new D.Vector3(...g.forward).normalize(),l=new D.Vector3(...g.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=c?[...c]:[...i.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=s.id;let h=new D.Vector3().crossVectors(r,l).normalize(),u=new D.Vector3().crossVectors(h,r).normalize(),d=new D.Matrix4().makeBasis(h,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),Xe.set(0,0,-1).applyQuaternion(this.shipQuat),rt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Xe).multiplyScalar(-.029*this.camScale).addScaledVector(rt,.0115*this.camScale),this.currentCamUp.copy(rt),this.lastTrajectoryMs=0,this.flushTelemetryNow()}buildShipVisuals(){this.builtShip=Xi(this.shipConfig,this.textures),this.hullScale=this.builtShip.hullScale,this.camScale=this.hullScale*.82,this.hullClearKm=.0018*this.hullScale,this.scene.add(this.builtShip.root),this.engineLightOffset=this.builtShip.engineLight.position.clone(),this.scene.add(this.builtShip.engineLight),this.hyperTrails=this.builtShip.nozzleOffsets.map((e,t)=>new Ja(t));for(let e of this.hyperTrails)this.scene.add(e.group)}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=ha(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.engineLight),this.scene.remove(this.builtShip.root),this.builtShip.dispose();for(let a of this.hyperTrails)this.scene.remove(a.group),a.dispose();this.buildShipVisuals()}setGameState(e){e==="playing"&&this.gameState==="title"&&!this.eva&&this.interiorMode==="walk"&&this.interior.placeAtStart(),this.gameState=e,e!=="playing"&&(this.keys.clear(),this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036*this.camScale,Xe.set(0,0,-1).applyQuaternion(this.shipQuat),rt.set(0,1,0).applyQuaternion(this.shipQuat),Wt.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003*this.camScale,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Wt).multiplyScalar(a).addScaledVector(rt,s).addScaledVector(Xe,-i),this.currentCamUp.copy(rt)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){if(this.hyperSpeedActive)return;let t=ta(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;this.isLanded&&this.landedBodyId&&this.liftOffForHyperdrive();let t=ta(this.shipPos,this.system,this.simTimeS),a=je(this.shipPos,t.bodyPos),s=Re(a),i=Et(t.body,this.simTimeS,ve(a)),{surfaceRadiusKm:n}=Ut(t.body,i),r=s-n;if(!Hs(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Re(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}liftOffForHyperdrive(){let e=this.findBody(this.landedBodyId);if(e){let t=this.stateOfBody(e,this.simTimeS),a=_t(e,this.simTimeS,this.landedLocalDir),s=(e.terrain?.maxElevation??0)+6;this.shipPos=ze(t.position,pe(a,e.radius+s)),this.shipVel=[...t.velocity]}this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!1}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=ta(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(T=>T.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=ut(a,this.system.planets,this.simTimeS),i=ve(pe(s.position,-1)),n=ve(it([0,1,0],i)),r=ve([i[0]*.78+n[0]*.52,.24,i[2]*.78+n[2]*.52]),l=-999;for(let T=0;T<42;T++){let w=(T-18)*.085,y=.06+T%7*.065,m=ve([i[0]*Math.cos(w)+n[0]*Math.sin(w),y,i[2]*Math.cos(w)+n[2]*Math.sin(w)]),M=Et(a,this.simTimeS,m),C=la(M,a.terrain,6),{slopeDeg:b}=Ut(a,M),k=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,S=0;C.normalized>k?S+=20:S-=50,C.normalized>k&&C.normalized<.44&&(S+=16),b<14&&(S+=10),S+=It(m,i)*12,S>l&&(l=S,r=m)}let c=Et(a,this.simTimeS,r),{surfaceRadiusKm:h}=Ut(a,c),u=.24;this.shipPos=ze(s.position,pe(r,h+u));let d=ve(it([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let p=new D.Vector3(...r).normalize(),g=new D.Vector3(...d).normalize(),f=new D.Vector3().crossVectors(g,p).normalize(),v=new D.Vector3().crossVectors(f,g).normalize();this.shipQuat.setFromRotationMatrix(new D.Matrix4().makeBasis(f,v,g.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Xe.set(0,0,-1).applyQuaternion(this.shipQuat),rt.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Xe).multiplyScalar(-.028*this.camScale).addScaledVector(rt,.0068*this.camScale),this.currentCamUp.copy(rt),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.eva?this.toggleEva():this.interiorMode==="helm"?this.leaveHelm():this.interactInterior();else if(this.eva)a==="Space"&&Di(this.eva,this.eva.frame.body.surfaceGravity);else if(this.interiorMode!=="walk"){if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}get walkingInside(){return!this.eva&&this.interiorMode==="walk"&&this.gameState==="playing"&&this.overlayView==="none"}get controllingOnFoot(){return this.controllingEva||this.walkingInside}get interiorActive(){return this.gameState!=="title"&&this.overlayView!=="hangar"&&!this.eva&&(this.interiorMode==="walk"||this.cameraMode==="cockpit")}onFootLook(e,t){this.eva?Gi(this.eva,e,t):this.interior.look(e,t)}interactInterior(){if(!this.walkingInside)return;let e=this.interior.getInteraction(this.interiorContext());e&&(this.audio.playChime(560),e.id==="helm"?this.enterHelm():e.id==="map"||e.id==="hangar"?this.callbacks.onRequestOverlay?.(e.id):e.id==="airlock"&&this.isLanded&&this.toggleEva())}interiorContext(){return{landed:this.isLanded&&!!this.landedBodyId&&this.landedBodyId!==fa,active:this.interiorActive}}enterHelm(){this.interiorMode="helm",this.interior.enterHelm(),this.cameraMode="cockpit",this.releaseEvaMouse(),this.keys.clear(),this.flushTelemetryNow()}leaveHelm(){this.interiorMode="walk",this.interior.leaveHelm(),this.keys.clear(),this.lockEvaMouse(),this.audio.playChime(440),this.flushTelemetryNow()}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingOnFoot?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingOnFoot&&document.pointerLockElement===this.renderer.domElement&&this.onFootLook(e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingOnFoot&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.controllingOnFoot)document.pointerLockElement!==this.renderer.domElement&&this.onFootLook(t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&this.interiorMode==="helm"&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;ma.setFromAxisAngle(qn,-t*s),Va.setFromAxisAngle(Un,-a*s),this.targetQuat.multiply(ma).multiply(Va).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.controllingEva?this.eva.distance=D.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.walkingInside||(this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016*this.camScale,Math.min(.11*this.camScale,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05)))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new D.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),n=t.clone().normalize();Math.abs(i.dot(n))>.96&&n.set(1,0,0);let r=new D.Vector3().crossVectors(i,n).normalize(),l=new D.Vector3().crossVectors(r,i).normalize();fs.makeBasis(r,l,i.clone().negate()),Va.setFromRotationMatrix(fs),this.targetQuat.copy(Va),this.shipQuat.slerp(Va,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,n=ta(this.shipPos,this.system,i);this.simTimeS+=s;let r=ta(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let l=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,c=l?{position:[0,0,0],velocity:[0,0,0]}:ut(r.body,this.system.planets,this.simTimeS),h=l?[0,0,0]:n.body.id===r.body.id?n.bodyPos:ut(r.body,this.system.planets,i).position,u=je(c.position,h);this.trailFrameShift=this.hyperSpeedActive?[0,0,0]:u;let d=je(this.shipPos,h),p=Re(d),g=ve(d),f=Et(r.body,i,g),{normal:v,surfaceRadiusKm:T}=Ut(r.body,f),w=_t(r.body,i,v),y=p-T,m=qa(r.body,p-r.body.radius),M=this.mousePitchInput,C=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let b=0,k=0,S=0,x=0,I=0;a&&(!this.eva&&this.interiorMode==="helm"&&(this.keys.has("KeyQ")&&(b+=1),this.keys.has("KeyE")&&(b-=1),b=Math.max(-1,Math.min(1,b+this.rollInput))),k=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),S=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),!this.eva&&this.interiorMode==="walk"&&(x=k,I=S,k=0,S=0),(k!==0||S!==0||b!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),b!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let A=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(k!==0||S!==0)&&A>0){let q=this.findBody(this.landedBodyId)||r.body,Z=_t(q,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=ze(this.shipPos,pe(Z,.003*this.hullScale))}if(!this.isLanded)if(this.autopilotMode==="descent"){let q=new D.Vector3(...g).lerp(Ee.set(...w),1-D.MathUtils.smoothstep(y,.012,.35)).normalize(),Z=new D.Vector3().crossVectors(new D.Vector3(0,1,0),q);Z.lengthSq()<.01&&Z.set(1,0,0),this.alignShipToward(Z.normalize(),q,t,4.5)}else if(this.sasMode==="surface_level"){let q=new D.Vector3(...w).normalize();Xe.set(0,0,-1).applyQuaternion(this.targetQuat);let Z=Xe.clone().addScaledVector(q,-Xe.dot(q));Z.lengthSq()<.01&&Z.set(1,0,0),this.alignShipToward(Z.normalize(),q,t,4.2)}else{b!==0&&(ma.setFromAxisAngle(Wn,b*1.75*t),this.targetQuat.multiply(ma).normalize());let q=this.shipQuat.angleTo(this.targetQuat);if(q>1e-5){let Z=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),_e=Math.min(Z,q*6.5);this.currentTurnRate=D.MathUtils.damp(this.currentTurnRate,_e,11,t);let K=Math.min(q,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,K)}else this.currentTurnRate=D.MathUtils.damp(this.currentTurnRate,0,12,t)}}let L=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let q of this.builtShip.rcsCones)q.mesh.visible=!this.isLanded&&(q.axis==="pitch+"&&M>.1||q.axis==="pitch-"&&M<-.1||q.axis==="yaw+"&&C>.1||q.axis==="yaw-"&&C<-.1||q.axis==="roll+"&&b>.1||q.axis==="roll-"&&b<-.1||L>.08&&(q.axis==="yaw+"||q.axis==="yaw-"));let B=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let q=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),q<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let Z=Number.POSITIVE_INFINITY;for(let re of this.system.planets){let oe=ut(re,this.system.planets,this.simTimeS),ce=Re(je(oe.position,this.shipPos));Z=Math.min(Z,Math.max(0,ce-re.radius))}Xe.set(0,0,-1).applyQuaternion(this.shipQuat);let _e=[Xe.x,Xe.y,Xe.z],K=$s(this.hyperSpeedFactor,Z),W=K*s,ee=!1,J=1;for(let re of this.system.planets){let oe=ut(re,this.system.planets,this.simTimeS),ce=je(oe.position,this.shipPos),se=Re(ce),ye=re.radius+(re.terrain?.maxElevation??0)+4,ne=It(ce,_e);if(ne>0&&se<ye)ee=!0;else if(W>.001&&ne>0&&ne<W+ye){let ft=Math.max(0,se*se-ne*ne);if(ft<ye*ye){let gt=Math.max(0,ne-Math.sqrt(ye*ye-ft))/W;gt<J&&(J=gt,ee=gt<=.02)}}}this.relVel=[_e[0]*K,_e[1]*K,_e[2]*K],this.shipVel=ze(c.velocity,this.relVel),this.shipPos=ze(this.shipPos,pe(this.relVel,s*J)),this.gForce=D.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=D.MathUtils.damp(this.hullTempC,22,2,t),(ee||J<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let q=Math.max(this.hyperStopSpeedKmS/.2,15)*s,Z=Re(this.relVel);Z<=q?this.relVel=[0,0,0]:this.relVel=pe(this.relVel,(Z-q)/Z),this.shipPos=ze(this.shipPos,ze(u,pe(this.relVel,s))),this.shipVel=ze(c.velocity,this.relVel),this.gForce=D.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=D.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Re(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let q=this.findBody(this.landedBodyId)||r.body,Z=this.stateOfBody(q,this.simTimeS),{surfaceRadiusKm:_e}=Ut(q,this.landedLocalDir),K=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,W=_t(q,this.simTimeS,this.landedLocalDir);this.shipPos=ze(Z.position,pe(W,_e+K));let ee=sr(q,i,this.simTimeS,1);this.shipQuat.premultiply(ee).normalize(),this.targetQuat.premultiply(ee).normalize(),this.currentCamPos.applyQuaternion(ee),this.currentCamUp.applyQuaternion(ee).normalize(),this.relVel=[0,0,0],this.shipVel=[...Z.velocity],this.gForce=0,this.hullTempC=D.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let q=0;if(!l&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let ne=Math.max(1,r.body.atmosphere.height);q=Math.max(0,Math.min(1,1-(y-ne*.45)/(ne*.55)))}else{let ne=Math.max(12,r.body.radius*.12);q=Math.max(0,Math.min(1,1-(y-ne*.35)/(ne*.65)))}let Z=[0,0,0],_e=Math.max(A,Re(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){B=!0,l||(q=1);let ne=l?p-this.system.star.radius:y;ne<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let ft=ne>8?ne*.08:ne>1.2?.14:ne>.25?.032:ne>.04?.01:.004;Z=pe(g,-ft),_e=Math.max(ft*2.5,.08)}else a&&this.autopilotMode==="brake"?(Z=[0,0,0],_e=Math.max(A,Re(this.relVel)*2.5,.25)/.32,Re(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(k!==0||S!==0)&&A>0&&(B=!0,Xe.set(0,0,-1).applyQuaternion(this.shipQuat),Wt.set(1,0,0).applyQuaternion(this.shipQuat),Ee.copy(Xe).multiplyScalar(k).addScaledVector(Wt,S),Ee.lengthSq()>1e-6&&Ee.normalize(),Z=[Ee.x*A,Ee.y*A,Ee.z*A],_e=Math.max(A,.04)/1.5);let K=Re(this.relVel),W=this.timeWarp>10?8:this.timeWarp>1?4:1,ee=s/W,J=pe(u,1/W);for(let ne=0;ne<W;ne++){let ft=i+ee*ne,We=i+ee*(ne+1),gt=ze(h,pe(u,ne/W)),St=ze(h,pe(u,(ne+1)/W));if(q>1e-4){let be=sr(r.body,ft,We,q);Ee.set(this.shipPos[0]-gt[0],this.shipPos[1]-gt[1],this.shipPos[2]-gt[2]).applyQuaternion(be),this.shipPos=[gt[0]+Ee.x,gt[1]+Ee.y,gt[2]+Ee.z],Ee.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(be),this.relVel=[Ee.x,Ee.y,Ee.z],Ee.set(Z[0],Z[1],Z[2]).applyQuaternion(be),Z=[Ee.x,Ee.y,Ee.z],this.shipQuat.premultiply(be).normalize(),this.targetQuat.premultiply(be).normalize(),this.currentCamPos.applyQuaternion(be),this.currentCamUp.applyQuaternion(be).normalize()}let jt=je(Z,this.relVel),Zt=Re(jt),ia=_e*ee;if(Zt<=ia?this.relVel=Z:this.relVel=ze(this.relVel,pe(jt,ia/Zt)),this.shipPos=ze(this.shipPos,ze(J,pe(this.relVel,ee))),this.shipVel=ze(c.velocity,this.relVel),!l&&r.body.landable){let be=je(this.shipPos,St),Yt=Re(be),ct=ve(be),ra=Et(r.body,We,ct),{normal:na,surfaceRadiusKm:Ca}=Ut(r.body,ra),Na=_t(r.body,We,na),Pa=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm;if(Yt<=Ca+Pa){let ga=It(this.relVel,ct),Oa=B&&It(Z,ct)>.01;if(this.shipPos=ze(St,pe(ct,Ca+Pa)),!Oa&&(this.autopilotMode==="descent"||ga<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=ra,this.relVel=[0,0,0],this.shipVel=[...c.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let va=new D.Vector3(...Na).normalize();Xe.set(0,0,-1).applyQuaternion(this.shipQuat);let ya=Xe.clone().addScaledVector(va,-Xe.dot(va));ya.lengthSq()<.01&&ya.set(1,0,0),this.alignShipToward(ya.normalize(),va,1,20),this.audio.playTouchdown();break}else ga<0&&(this.relVel=je(this.relVel,pe(ct,ga)),this.shipVel=ze(c.velocity,this.relVel))}}}let re=Re(this.relVel),oe=Math.abs(re-K)/Math.max(1e-4,s)*1e3/9.81;this.gForce=D.MathUtils.damp(this.gForce,oe,6,t);let ce=re*1e3,ye=22+m*Math.pow(Math.max(0,ce-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=D.MathUtils.damp(this.hullTempC,Math.min(950,ye),2.8,t)}if(this.eva&&this.updateEva(a?t:0,k,S),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let q=this.system.star.radius,Z=this.gearDeployed?this.builtShip.gearFootOffsetKm:this.hullClearKm,_e=Re(this.shipPos);if(_e>0&&_e<=q+Z){let K=ve(this.shipPos),W=It(this.relVel,K);this.shipPos=pe(K,q+Z),(W<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=fa,this.landedLocalDir=Et(this.starBody,this.simTimeS,K),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===fa&&(this.hullTempC=D.MathUtils.damp(this.hullTempC,950,2.8,t));let F=this.isLanded&&this.landedBodyId?(()=>{let q=this.findBody(this.landedBodyId)||r.body,Z=this.stateOfBody(q,this.simTimeS);return{body:q,bodyPos:Z.position,bodyVel:Z.velocity,distanceKm:Re(je(this.shipPos,Z.position))}})():ta(this.shipPos,this.system,this.simTimeS),E=je(this.shipPos,F.bodyPos),_=this.orbitingStarMode||F.distanceKm>F.body.soiRadius?[...this.relVel]:je(this.shipVel,F.bodyVel),H=Re(E),X=this.isLanded&&this.landedBodyId?_t(F.body,this.simTimeS,this.landedLocalDir):ve(E),ae=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:Et(F.body,this.simTimeS,X),{slopeDeg:$,surfaceRadiusKm:ue}=Ut(F.body,ae),N=Math.max(0,H-ue),de=qa(F.body,H-F.body.radius),le=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=D.MathUtils.damp(this.gearDeployAnim,le,5.5,t);for(let q of this.builtShip.gearPivots){let Z=1-this.gearDeployAnim;q.group.rotation.z=q.baseAngle*this.gearDeployAnim+Math.sign(q.baseAngle)*Z*1.45,q.group.scale.y=.05+.95*this.gearDeployAnim,q.group.visible=this.gearDeployAnim>.04}let Te=A>1e-4?Math.min(1,Re(this.relVel)/A):0,Ie=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,Te*.72+(B?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=D.MathUtils.damp(this.moveVisualFactor,Ie,8,t);let Ge=this.moveVisualFactor,Je=a&&k>0&&this.throttle>=Nn&&!this.eva&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping,Be=this.hyperSpeedActive?this.hyperSpeedFactor:Je?1:0;this.afterburnAmount=D.MathUtils.damp(this.afterburnAmount,Be,Be>this.afterburnAmount?14:6,t);let nt=Re(this.relVel);for(let q of this.builtShip.plumeMaterials){let Z=q.uniforms;Z.uTime.value=this.elapsedRealS,Z.uThrottle.value=Ge,Z.uPressure.value=de*(1-this.hyperSpeedFactor),Z.uHyper.value=this.hyperSpeedFactor,Z.uAmount.value=this.afterburnAmount,Z.uLength.value=2+4*Ge+On*this.afterburnAmount+4*this.hyperSpeedFactor,si(q,nt)}for(let q of this.builtShip.throatMaterials)q.emissiveIntensity=Ge>.01?.35+Ge*1.45:0;let Tt=this.hyperdriveVisual.getJumpBurst(),wt=Math.max(this.hyperSpeedFactor,Tt*.85);this.builtShip.engineLight.intensity=this.interiorActive?0:Ge*(.42+wt*1.45)+Tt*.85+this.afterburnAmount*1.6,wt>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900),this.afterburnAmount>.02&&this.builtShip.plumeMaterials.length&&this.builtShip.engineLight.color.lerp(this.builtShip.plumeMaterials[0].uniforms.uCoreColor.value,this.afterburnAmount);let G=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,G,this.elapsedRealS,this.overlayView==="none");let Ae=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Ae;let fe=Math.max(0,N*1e3);if(fe<110&&F.body.landable){let q=Math.max(0,1-fe/110)*.68;this.builtShip.contactShadow.material.opacity=q,this.builtShip.contactShadow.position.y=-Math.max(3.6,(fe+1.2)/this.hullScale),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.builtShip.root.visible=!this.interiorActive,this.builtShip.engineLight.position.copy(this.engineLightOffset).applyQuaternion(this.shipQuat),this.updateInterior(t,x,I),this.updateCamera(t,X,N),this.updateHyperTrail(),this.updateWorldVisuals(F,E,_,N,de,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:Ge,de,Re(_)*1e3,a,this.hyperSpeedFactor);let Ze=performance.now();Ze-this.lastTelemetryMs>100&&(this.lastTelemetryMs=Ze,this.emitTelemetry(F,E,_,H,N,de,$)),this.emitNavMarkers(F,_)}updateHyperTrail(){let e=this.builtShip,t=(this.hyperSpeedActive||this.hyperStopping)&&this.hyperSpeedFactor>Hn,a=this.overlayView==="none"&&!this.eva;e.nozzleOffsets.forEach(([s,i,n],r)=>{Mo.set(s,i,n).multiplyScalar(e.shipScaleKm).applyQuaternion(this.shipQuat),this.hyperTrails[r].update({nowS:this.elapsedRealS,shipPosKm:this.shipPos,emitPosKm:[this.shipPos[0]+Mo.x,this.shipPos[1]+Mo.y,this.shipPos[2]+Mo.z],emitting:t,drive:this.hyperSpeedFactor,frameShiftKm:this.trailFrameShift,cameraPos:this.camera.position,visible:a})})}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Vn(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===fa||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,s=new D.Vector3(..._t(e,t,this.landedLocalDir)).normalize(),i=new D.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=i.sub(s.clone().multiplyScalar(i.dot(s))).normalize(),r=new D.Vector3(...je(this.shipPos,a)).addScaledVector(n,.0085*this.hullScale).normalize(),l=new D.Vector3().crossVectors(s,n).normalize();this.eva=Ei(Et(e,t,r.toArray()),Et(e,t,l.toArray())),this.evaModel||(this.evaModel=Ni(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>Zi||(this.clearEva(),this.interiorMode="walk",this.interior.placeAtAirlock(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let s=this.planetVisuals.get(e.id).surfaceRadiusAt(Ee.fromArray(t),a);if(s!==null)return s;if(!a)return Ia(e,t,7);let i=Ut(e,t);return a.fromArray(i.normal),i.surfaceRadiusKm}updateEva(e,t,a){let s=this.eva,i=this.simTimeS,n=this.findBody(this.landedBodyId);_i(s,e,t,a,s.frame?.radiusKm??n.radius,n.surfaceGravity);let r=Ht,l=this.evaGroundRadius(n,s.localDir,r),c=new D.Vector3(..._t(n,i,s.localDir)).normalize(),h=new D.Vector3(..._t(n,i,s.forward)).normalize(),u=new D.Vector3().crossVectors(h,c).normalize(),d=new D.Vector3(...je(this.stateOfBody(n,i).position,this.shipPos)),p=this.evaModel;p.group.position.copy(d).addScaledVector(c,l);let g=Ee.copy(p.group.position).addScaledVector(c,s.height*.001).length();s.frame={body:n,center:d,radiusKm:l,up:c,fwd:h,right:u,distanceKm:g},p.group.quaternion.setFromRotationMatrix(fs.makeBasis(u,c,Ee.copy(h).negate())),p.group.rotateY(-s.facingYaw),r.fromArray(_t(n,i,r.toArray())),r.applyQuaternion(ma.copy(p.group.quaternion).invert()),p.animate(s,r)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:s}=this.eva,i=pa.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),n=this.camera.position.copy(i).addScaledVector(e.fwd,-Math.cos(s)*a*.001).addScaledVector(e.up,Math.sin(s)*a*.001),r=xo.copy(n).sub(e.center),l=r.length(),c=Et(e.body,this.simTimeS,r.normalize().toArray()),h=this.evaGroundRadius(e.body,c)+32e-5;l<h&&n.addScaledVector(r,h-l),this.camera.up.copy(e.up),this.camera.lookAt(i),this.currentCamPos.copy(n),this.currentCamUp.copy(e.up)}updateInterior(e,t,a){let s=this.interior;s.update(this.gameState==="playing"?e:0,this.walkingInside?t:0,this.walkingInside?a:0,this.interiorContext()),this.holoClock+=e,this.holoClock>.25&&this.interiorActive&&(this.holoClock=0,s.updateHolo(this.buildHoloData()))}buildHoloData(){this._holoSys!==this.system&&(this._holoSys=this.system,this._holoKey++);let t=this.system.planets.filter(n=>n.category==="planet"||n.category==="dwarf_planet").map(n=>{let r=ut(n,this.system.planets,this.simTimeS).position;return{id:n.id,name:n.name,category:n.category,radius:n.radius,x:r[0],y:r[1],z:r[2],color:ds[n.biome]??13624319,rings:!!n.rings?.enabled}}),a=t.map(n=>Math.hypot(n.x,n.z)).filter(n=>n>0),s=Math.max(1,Math.min(...a,Math.hypot(this.shipPos[0],this.shipPos[2])||1/0)),i=Math.max(s*1.5,...a);return{key:this._holoKey,bodies:t,minDist:s,maxDist:i,targetId:this.targetBodyId,starColor:this.system.star.colorHex,ship:{x:this.shipPos[0],z:this.shipPos[2]}}}updateInteriorCamera(e){let t=this.interior;t.getEye(this._intEye),t.getQuat(this._intQuat),this.camera.position.copy(this._intEye).multiplyScalar(.001).applyQuaternion(this.shipQuat),this.camera.quaternion.copy(this.shipQuat).multiply(this._intQuat),this.camera.up.set(0,1,0).applyQuaternion(this.shipQuat);let a=72+this.hyperSpeedFactor*6;Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=D.MathUtils.damp(this.camera.fov,a,7.5,e),this.camera.updateProjectionMatrix()),this.currentCamPos.copy(this.camera.position),this.currentCamUp.copy(this.camera.up)}findBody(e){return e===fa?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===fa?{position:[0,0,0],velocity:[0,0,0]}:ut(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Xe.set(0,0,-1).applyQuaternion(this.shipQuat),rt.set(0,1,0).applyQuaternion(this.shipQuat),Wt.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(rt).addScaledVector(Wt,-.85).addScaledVector(Xe,-.48),this.hangarFillLight.intensity=.74*D.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055*this.camScale,n=(.0155+Math.cos(this.titleOrbitAngle*.7)*.002)*this.camScale;Xt.copy(Xe).multiplyScalar(-.024*this.camScale).addScaledVector(rt,n).addScaledVector(Wt,.014*this.camScale+i),this.camera.position.copy(Xt),this.camera.up.copy(rt),pa.copy(Wt).multiplyScalar(-.0045*this.camScale).addScaledVector(rt,-.0045*this.camScale).addScaledVector(Xe,.006*this.camScale),this.camera.lookAt(pa),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026*this.camScale,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i+.003*this.camScale,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Xt.copy(Wt).multiplyScalar(n).addScaledVector(rt,r).addScaledVector(Xe,-l),this.currentCamPos.lerp(Xt,1-Math.exp(-9*e)),this.currentCamUp.lerp(rt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),Ee.crossVectors(Xt,this.currentCamUp).normalize(),pa.copy(Ee).multiplyScalar(-.0052*this.camScale),this.camera.lookAt(pa),this.hangarFillLight.intensity=1.25;return}if(this.interiorActive)this.updateInteriorCamera(e);else if(this.cameraMode==="orbit"){let i=Math.max(.022*this.camScale,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i,l=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Xt.copy(Wt).multiplyScalar(n).addScaledVector(rt,r).addScaledVector(Xe,-l),this.currentCamPos.lerp(Xt,1-Math.exp(-9*e)),this.currentCamUp.lerp(rt,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;ms.copy(this.shipQuat).slerp(this.targetQuat,i),ps.set(0,0,-1).applyQuaternion(ms),er.set(0,1,0).applyQuaternion(ms),Ee.copy(er),(this.isLanded||a<4)&&(xo.set(...t).normalize(),Ee.lerp(xo,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=Wa(this.hyperSpeedFactor,n),l=1-Math.min(1,Math.max(0,(a-.35)/4.5)),c=(.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005)*this.camScale,h=(.0115-l*.0046-this.hyperSpeedFactor*.0024)*this.camScale;Xt.copy(ps).multiplyScalar(-c).addScaledVector(Ee,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(Xt,u),this.currentCamUp.lerp(Ee,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=s+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let p=(-.003+l*.0042+this.hyperSpeedFactor*.0024)*this.camScale;pa.copy(ps).multiplyScalar(.018*this.camScale).addScaledVector(Ee,p),this.camera.lookAt(pa);let g=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-g)>.05&&(this.camera.fov=D.MathUtils.damp(this.camera.fov,g,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,n){let r=-this.shipPos[0],l=-this.shipPos[1],c=-this.shipPos[2];this.starGroup.position.set(r,l,c),wo.set(r,l,c).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(Ee.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(Ee.set(0,0,0),this.camera.position,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.lookAt(this.camera.position)),Ee.set(r,l,c);for(let _ of this.asteroidBeltVisuals)_.update(Ee,this.simTimeS);let h=xo.set(t[0],t[1],t[2]).normalize(),u=h.dot(wo),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,p=d>0?Math.max(0,Math.min(1,1-s/(d*1.05))):0,g=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(wo).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let f=2.65+this.system.star.luminosity*.35,v=Math.max(0,Math.min(1,(u+.06)/.22)),T=f*(1-p*(1-v*.92));if(this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.intensity=this.overlayView==="hangar"?2.4:T,this.sunLight.color.set(this.system.star.colorHex),p>.02){let _=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*p;this.sunLight.color.r=D.MathUtils.lerp(this.sunLight.color.r,1,_*.65),this.sunLight.color.g=D.MathUtils.lerp(this.sunLight.color.g,.58,_*.65),this.sunLight.color.b=D.MathUtils.lerp(this.sunLight.color.b,.26,_*.72)}this.interiorActive&&(ma.copy(this.shipQuat).invert(),Ee.copy(wo).applyQuaternion(ma),this.interior.setSun(Ee,this.sunLight.color,T));let w=Ka(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&p>.02){let _=w.midSkyColor,H=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+_[0]*.95),Math.min(1,.2+_[1]*.95),Math.min(1,.24+_[2]*.95)),this.hemiLight.groundColor.setRGB(H[0]*.42+.04,H[1]*.42+.04,H[2]*.42+.03);let X=Math.max(.45,Math.min(1.25,.48+w.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*g*X)*p+.08*(1-p)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+p*g*Math.min(.36,.14+w.opticalDepth*.14),Ee.copy(h).negate();let y=Math.max(0,1-s/(e.body.radius*1.4)),m=Math.max(0,u);this.bounceLight.position.copy(Ee),this.bounceLight.intensity=this.overlayView==="hangar"?.35:y*m*D.MathUtils.lerp(.36,.08,p),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,w.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,w.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,w.horizonColor[2]*.95):.5);let M=Ys(u,Re(t)-e.body.radius,e.body.radius,d,w.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(M),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=M*.94);let C=this.camera.position,b=r-C.x,k=l-C.y,S=c-C.z,x=[{kind:"star",pv:null,distSq:b*b+k*k+S*S,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],I=!this.orbitingStarMode&&this.planetVisuals.get(e.body.id),A=I?.lowRes?I:null;this.flareOccluders.length=0;for(let _ of this.system.planets){let H=this.planetVisuals.get(_.id);if(!H)continue;let X=ut(_,this.system.planets,this.simTimeS);Ht.set(X.position[0]-this.shipPos[0],X.position[1]-this.shipPos[1],X.position[2]-this.shipPos[2]),this.flareOccluders.push({x:Ht.x,y:Ht.y,z:Ht.z,r:_.radius+(_.atmosphere.enabled?_.atmosphere.height*.12:0)});let ae=!this.orbitingStarMode&&_.id===e.body.id;!A&&H.lowRes&&Ht.length()<_.radius*zn&&(A=H),H===A&&H.advanceDetailUpgrade();let $=ae?s:Ht.length()-_.radius,ue=Qt.fromArray(X.position).negate().normalize();H.update(Ht,ue,this.system.star.colorHex,h,$,ae,this.simTimeS,C);let N=Ht.x-C.x,de=Ht.y-C.y,le=Ht.z-C.z,Te=N*N+de*de+le*le,Ie=_.atmosphere.enabled?_.radius+_.atmosphere.height:0,Ge=_.atmosphere.enabled&&Te<Ie*Ie;x.push({kind:"planet",pv:H,distSq:Te,insideAtmo:Ge,baseOrder:10,localSkyOrder:500})}Qs(x);for(let _ of x)_.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(_.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(_.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=_.baseOrder+1):_.pv&&_.pv.setRenderOrder(_.baseOrder,_.insideAtmo,_.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let L=Re(a),B=Math.min(.18,L*.08)*Math.min(12,Math.max(1,this.timeWarp)),F=L>.002?ve(a):[0,0,-1],E=.07;for(let _=0;_<this.dustCount;_++){let H=this.dustPositions[_*3]-F[0]*B*n,X=this.dustPositions[_*3+1]-F[1]*B*n,ae=this.dustPositions[_*3+2]-F[2]*B*n;H>E&&(H-=E*2),H<-E&&(H+=E*2),X>E&&(X-=E*2),X<-E&&(X+=E*2),ae>E&&(ae-=E*2),ae<-E&&(ae+=E*2),this.dustPositions[_*3]=H,this.dustPositions[_*3+1]=X,this.dustPositions[_*3+2]=ae}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let V=Math.max(0,1-p*1.15);this.dustPoints.material.opacity=this.isLanded||V<.02?0:V*Math.min(.32,Math.max(0,L-.06)*.09)}projectDirection(e){return Kt.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:Kt.z>=-1&&Kt.z<=1&&Math.abs(Kt.x)<=.96&&Math.abs(Kt.y)<=.94,x:(Kt.x+1)*.5,y:(1-Kt.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Re(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Qt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Qt),Qt.negate(),i=this.projectDirection(Qt)),this.targetBodyId==="star-prime")Qt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(c=>c.id===this.targetBodyId)||e.body,l=ut(r,this.system.planets,this.simTimeS);Qt.set(l.position[0]-this.shipPos[0],l.position[1]-this.shipPos[1],l.position[2]-this.shipPos[2])}let n=Qt.lengthSq()>1?this.projectDirection(Qt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=ta(this.shipPos,this.system,this.simTimeS),t=je(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:je(this.shipVel,e.bodyVel),i=Re(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:Et(e.body,this.simTimeS,ve(t)),{slopeDeg:r,surfaceRadiusKm:l}=Ut(e.body,n),c=i-l,h=qa(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,c,h,r)}emitTelemetry(e,t,a,s,i,n,r){let l=Re(this.shipPos),c=this.orbitingStarMode||l<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=c?this.shipPos:t,u=c?this.shipVel:a,d=c?this.system.star.mu:e.body.mu,p=c?this.system.star.radius:e.body.radius,g=c?l:s,f=Ns(h,u,d,p),v=ve(h),T=It(u,v),w=Re(je(u,pe(v,T))),y=e.body.id,m=e.body.name,M=s;if(this.targetBodyId==="star-prime")y="star-prime",m=this.system.star.name,M=l;else{let S=this.system.planets.find(I=>I.id===this.targetBodyId)||e.body,x=ut(S,this.system.planets,this.simTimeS);y=S.id,m=S.name,M=Re(je(x.position,this.shipPos))}let C=c?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":Os(this.isLanded,i,e.body,f,s,this.hyperSpeedActive||this.hyperStopping),b=c?"star":e.body.category,k={interior:{mode:this.eva?"eva":this.interiorMode,prompt:this.walkingInside?this.interior.getInteraction(this.interiorContext()):null},eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=Zi,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,g-p),terrainAltitudeM:c?Math.max(0,(g-p)*1e3):Math.max(0,i*1e3),speedMs:Re(u)*1e3,verticalSpeedMs:T*1e3,horizontalSpeedMs:w*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:c?0:n,flightPhase:C,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:c?"star-prime":e.body.id,dominantBodyName:c?this.system.star.name:e.body.name,dominantBodyCategory:b,dominantBodyBiome:e.body.biome,dominantBodyLandable:c?!0:e.body.landable,targetBodyId:y,targetBodyName:m,targetDistanceKm:M,orbital:f,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:c?0:r};this.interior.setStatus({speedMs:k.speedMs,altitudeKm:k.altitudeKm,throttle:k.throttle,fuelPct:k.fuelPct,hullTempC:k.hullTempC,phase:(C||"").toUpperCase().replace("_"," "),targetName:k.targetBodyName,targetDistanceKm:k.targetDistanceKm,systemName:k.systemName,starClass:k.starClass,gear:k.gearDeployed,hyper:k.hyperSpeedActive,targetId:k.targetBodyId,bodies:this.system.planets.filter(S=>S.category==="planet"||S.category==="dwarf_planet").map(S=>({id:S.id,name:S.name,category:S.category,color:ds[S.biome]??13624319}))}),this.callbacks.onTelemetry(k)}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}sampleShipClearance(e,t,a){let s=this.flareShipMeshes;s.length=0;let i=c=>{if(c.visible){c.isMesh&&!c.material?.transparent&&!c.material?.isShaderMaterial&&s.push(c);for(let h of c.children)i(h)}};if(this.builtShip?.root&&i(this.builtShip.root),this.evaModel?.group?.parent&&i(this.evaModel.group),s.length===0)return 1;let n=this.camera.aspect||1,r=Math.max(a,.02),l=0;for(let[c,h]of vs)Ji.set(e+c*r*.8/n,t+h*r*.8),gs.setFromCamera(Ji,this.camera),gs.intersectObjects(s,!1).length===0&&l++;return l/vs.length}probeSunOcclusion(){let e=this.lensFlare,t=this.system?.star;if(!e||!t||!this.starSurfaceMat||t.isBlackHole||t.isPulsar||this.overlayView==="hangar"){e&&(e.depthClear=1);return}let a=this.camera.position;$t.copy(this.starGroup.position).sub(a);let s=$t.length();if(this.camera.updateMatrixWorld(),this.camera.getWorldDirection(So),s<=t.radius*1.05||$t.dot(So)/s<=.02){e.depthClear=1;return}e.sampleOcclusion(this.camera,this.starGroup.position,t.radius)}updateLensFlare(e){let t=this.lensFlare,a=this.system?.star,s=a&&this.starSurfaceMat&&!a.isBlackHole&&!a.isPulsar&&this.overlayView!=="hangar",i=0,n=0,r=0,l=.1;if(s){let c=this.camera.position;$t.copy(this.starGroup.position).sub(c);let h=$t.length();if(h>a.radius*1.05&&($t.multiplyScalar(1/h),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(So),$t.dot(So)>.02)){Kt.copy(c).addScaledVector($t,1).project(this.camera),n=Kt.x,r=Kt.y;let u=Math.asin(Math.min(1,a.radius/h)),d=D.MathUtils.degToRad(this.camera.fov)*.5;l=Math.tan(u)/Math.tan(d);let p=1;for(let T of this.flareOccluders){let w=T.x-c.x,y=T.y-c.y,m=T.z-c.z,M=Math.hypot(w,y,m);if(M>=h)continue;if(M<=T.r){p=0;break}let C=Math.asin(T.r/M),b=(w*$t.x+y*$t.y+m*$t.z)/M,k=Math.acos(Math.min(1,Math.max(-1,b)));if(k>=C+u)continue;let S=D.MathUtils.smoothstep(k,C-u,C+u);C<u&&(S=Math.max(S,1-(C/u)**2)),p=Math.min(p,S)}p>0&&(p*=this.sampleShipClearance(n,r,l)),p>0&&(p*=t.depthClear);let g=Math.max(Math.abs(n),Math.abs(r)),f=1-D.MathUtils.smoothstep(g,1,1.7),v=D.MathUtils.clamp(.55+.45*(a.luminosity??1),.5,1.3);i=p*f*v}}this.flareVisibility=i>0?D.MathUtils.damp(this.flareVisibility,i,i>this.flareVisibility?10:14,e):0,s&&this.flareColor.set(a.colorHex).lerp($n,.4),t.update({ndcX:n,ndcY:r,intensity:this.flareVisibility,size:l,color:this.flareColor,time:this.elapsedRealS})}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t);let a=this.isSoftwareGl?1:Math.min(window.devicePixelRatio,this.interiorActive?1.5:2);if(this._pixelRatio!==a&&(this._pixelRatio=a,this.renderer.setPixelRatio(a),this.handleResize()),this.interiorActive){this.interior.renderOpaque(this.camera.fov,this.camera.aspect,this._intEye,this._intQuat);let s=this.renderer.getContext(),i=this.renderer.state.buffers.stencil,n=this.renderer.autoClear;this.renderer.autoClear=!1,i.setLocked(!1),i.setTest(!0),i.setFunc(s.EQUAL,0,255),i.setOp(s.KEEP,s.KEEP,s.KEEP),i.setMask(0),i.setLocked(!0),this.renderer.render(this.scene,this.camera),i.setLocked(!1),i.setTest(!1),this.renderer.autoClear=n,this.probeSunOcclusion(),this.interior.renderTransparent()}else this.renderer.render(this.scene,this.camera),this.probeSunOcclusion();this.bloom?.render(),this.lensFlare&&(this.updateLensFlare(t),this.lensFlare.render()),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose(),this.lensFlare?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.interior.dispose();for(let t of this.hyperTrails)t.dispose();this.clearEva(),this.evaModel?.dispose(),this.scene.remove(this.builtShip.engineLight),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var jn={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function xe(o,e=16,t=""){let a=jn[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Ve(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Yn(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function Qn(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function ir(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var Xn={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},Zn=[["surface_level","Level"]],Jn=[1,10,100,1e3];function rr(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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

    <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
      <span class="mobile-roll-label">ROLL</span>
      <button type="button" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
      <button type="button" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
    </div>

    <div class="walk-dot" aria-hidden="true"></div>
    <div class="interact-prompt hidden" data-role="interact-prompt" aria-live="polite"></div>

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
          ${Zn.map(([G,Ae])=>`
            <button type="button" tabindex="-1" data-sas="${G}" class="sas-btn" title="Align ship level with horizon">${Ae}</button>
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

          <button type="button" tabindex="-1" data-action="gear" class="dock-action-btn btn-gear" data-role="gear-btn">
            Gear Up
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${xe("eye",14,"color:#94a3b8;")}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${Jn.map(G=>`
              <button type="button" tabindex="-1" data-warp="${G}" class="warp-btn tabular-nums">${G}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),l=a.querySelector('[data-reticle="chevron"]'),c=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),p=a.querySelector('[data-role="dom-name"]'),g=a.querySelector('[data-role="dom-meta"]'),f=a.querySelector('[data-role="phase-label"]'),v=a.querySelector('[data-role="vel-wrap"]'),T=a.querySelector('[data-role="vel-val"]'),w=a.querySelector('[data-role="vel-unit"]'),y=a.querySelector('[data-role="alt-val"]'),m=a.querySelector('[data-role="alt-unit"]'),M=a.querySelector('[data-role="apoapsis"]'),C=a.querySelector('[data-role="periapsis"]'),b=a.querySelector('[data-role="vspeed"]'),k=a.querySelector('[data-role="atm-bar"]'),S=a.querySelector('[data-role="hull-temp"]'),x=a.querySelector('[data-role="mute-btn"]'),I=a.querySelector('[data-role="surface-controls"]'),A=a.querySelector('[data-role="interact-prompt"]'),L=a.querySelector('[data-role="dock-toggle"]'),B=a.querySelector('[data-role="flight-dock"]'),F=a.querySelector("#hud-throttle"),E=a.querySelector('[data-role="thr-pct"]'),V=a.querySelector('[data-role="thr-toggle"]'),_=a.querySelector('[data-role="hyper-btn"]'),H=a.querySelector('[data-role="hyper-label"]'),X=a.querySelector('[data-role="circ-btn"]'),ae=a.querySelector('[data-role="brake-btn"]'),$=a.querySelector('[data-role="land-btn"]'),ue=a.querySelector('[data-role="land-label"]'),N=a.querySelector('[data-role="antigrav-btn"]'),de=a.querySelector('[data-role="gear-btn"]'),le=a.querySelector('[data-role="cam-label"]'),Te=[...a.querySelectorAll("[data-sas]")],Ie=[...a.querySelectorAll("[data-warp]")],Ge=null;F.addEventListener("input",()=>{o.onThrottleChange(Number(F.value)/100)}),a.addEventListener("pointerdown",G=>{let Ae=G.target.closest("button[data-roll]");!Ae||Ge!==null||(G.preventDefault(),Ge=G.pointerId,Ae.setPointerCapture(G.pointerId),o.onRollChange(Number(Ae.dataset.roll)))});let Je=G=>{G.pointerId===Ge&&(Ge=null,o.onRollChange(0))};a.addEventListener("pointerup",Je),a.addEventListener("pointercancel",Je),a.addEventListener("click",G=>{let Ae=G.target.closest("button[data-sas]");if(Ae){Ae.blur();let Z=Ae.dataset.sas,_e=t?.sasMode;o.onSASChange(_e===Z?"off":Z);return}let fe=G.target.closest("button[data-warp]");if(fe){fe.blur(),o.onTimeWarpChange(Number(fe.dataset.warp));return}let Ze=G.target.closest("button[data-action]");if(!Ze)return;Ze.blur();let q=Ze.dataset.action;if(q==="map")o.onOpenMap();else if(q==="hangar")o.onOpenHangar();else if(q==="mute")o.onToggleMute();else if(q==="pause")o.onPause();else if(q==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),B.classList.toggle("hidden",e),L.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),L.innerHTML=e?`${xe("chevronUp",14)}<span>Show Controls</span>`:`${xe("chevronDown",14)}<span>Hide Controls</span>`;else if(q==="thr-toggle"){let Z=t?.throttle??0;o.onThrottleChange(Z>.05?0:1)}else if(q==="hyper")o.onToggleHyperSpeed();else if(q==="circularize")o.onAutopilot("circularize");else if(q==="brake")o.onBrake();else if(q==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?o.onLowApproach():o.onAutopilot("descent");else if(q==="antigrav")o.onToggleAntiGravity();else if(q==="gear")o.onToggleGear();else if(q==="camera"){let Z=["chase","cockpit","orbit"],_e=t?.cameraMode||"chase",K=Z[(Z.indexOf(_e)+1)%Z.length];o.onCameraChange(K)}});function Be(G,Ae,fe){let Ze=(q,Z)=>{Z.visible?(q.style.opacity="1",q.style.transform=`translate3d(${(Z.x*Ae).toFixed(1)}px, ${(Z.y*fe).toFixed(1)}px, 0)`):q.style.opacity="0"};Ze(c,G.prograde),Ze(h,G.retrograde),Ze(u,G.target)}function nt(G){x.setAttribute("aria-label",G?"Unmute Audio":"Mute Audio"),x.innerHTML=G?xe("volumeX",16,"color:#94a3b8;"):xe("volume2",16)}function Tt(G){t=G,a.dataset.flightPhase=G.flightPhase;let Ae=G.interior?.mode,fe=Ae==="walk",Ze=Ae==="helm";a.classList.toggle("on-foot",!!G.eva||fe),a.classList.toggle("walking",fe);let q=fe?G.interior.prompt:null;if(A.classList.toggle("hidden",!q),q){let ye=`${q.key?`<kbd>${q.key}</kbd>`:""}${q.label}`;A.dataset.text!==ye&&(A.dataset.text=ye,A.innerHTML=ye)}if(I.classList.toggle("hidden",!G.eva&&!fe&&!Ze),fe)I.textContent="WASD Move \xB7 Mouse Look \xB7 F Use station \xB7 Walk to the glowing console to take the helm";else if(Ze)I.textContent="V Change view \xB7 Mouse steer \xB7 W/S Thrust \xB7 Q/E Roll \xB7 F Stand up";else if(G.eva){let ye=G.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",ne=G.eva.canBoard?"F Board":"Return to ship";I.textContent=`WASD Move \xB7 Space Jump \xB7 ${ye} \xB7 Wheel Zoom \xB7 ${ne} (${Math.round(G.eva.distanceM)} m)`}let Z=Math.max(0,Math.min(1,G.hyperSpeedFactor));s.style.opacity=Z>.02?String(Z*.72):"0",i.setAttribute("stroke",G.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",G.hyperSpeedActive?"0.85":"0.6"),n.setAttribute("stroke",G.hyperSpeedActive?"#67e8f9":"#e2e8f0"),r.setAttribute("fill",G.hyperSpeedActive?"#38bdf8":"#f59e0b"),l.setAttribute("stroke",G.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=G.targetBodyName,p.textContent=G.dominantBodyName;let _e=G.dominantBodyCategory==="star"?G.starClass==="BH"?"BLACK HOLE":G.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${G.starClass} STAR`:G.dominantBodyCategory.replace("_"," ").toUpperCase();g.textContent=`${G.systemName} \xB7 ${_e}`,f.textContent=G.eva?"ON FOOT":fe?"ABOARD":Xn[G.flightPhase]||G.flightPhase.toUpperCase(),f.className="telemetry-phase "+(G.flightPhase==="hyperdrive"?"phase-hyperdrive":G.flightPhase==="landed"?"phase-landed":G.flightPhase==="descent"||G.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let K=G.eva?{value:G.eva.speed.toFixed(1),unit:"m/s"}:Qn(G.speedMs);T.textContent=K.value,w.textContent=K.unit,v.classList.toggle("is-hyper",G.hyperSpeedActive);let W=G.eva?{value:G.eva.height.toFixed(1),unit:"m AGL"}:Yn(G.altitudeKm,G.terrainAltitudeM);y.textContent=W.value,m.textContent=W.unit,M.textContent=ir(G.orbital.apoapsisKm),C.textContent=ir(G.orbital.periapsisKm);let ee=Math.round(G.verticalSpeedMs);b.textContent=`${ee>=0?`+${ee}`:ee} m/s`,b.style.color=ee<-25&&G.terrainAltitudeM<1e3?"#fbbf24":"",k.textContent=`ATM ${G.atmPressureAtm.toFixed(2)} bar`;let J=Math.round(G.hullTempC),re=J>340;S.className=re?"telemetry-heat-warn":"",S.innerHTML=re?`${xe("flame",12)}HULL ${J}\xB0C`:`HULL ${J}\xB0C`;let oe=Math.round(G.throttle*100);E.textContent=`${oe}%`,document.activeElement!==F&&(F.value=String(oe)),V.textContent=G.throttle>.05?"Cut":"Full",Te.forEach(ye=>{ye.classList.toggle("is-active",G.sasMode===ye.dataset.sas)});let ce=G.hyperSpeedActive||G.flightPhase!=="landed"&&G.terrainAltitudeM>=8e3;_.disabled=!ce,_.title=ce?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",_.classList.toggle("is-active",G.hyperSpeedActive),_.classList.toggle("is-ready",!G.hyperSpeedActive&&ce),H.textContent=G.hyperSpeedActive?"Hyper Active":"Hyper Speed",X&&X.classList.toggle("is-active",G.autopilotMode==="circularize"),ae.classList.toggle("is-active",G.autopilotMode==="brake"),ae.disabled=G.flightPhase==="landed"||G.speedMs<.5;let se=G.dominantBodyLandable&&G.flightPhase!=="landed";$.classList.toggle("hidden",!se),$.classList.toggle("is-active",G.autopilotMode==="descent"),ue.textContent=G.autopilotMode==="descent"?"Landing Active":G.altitudeKm>28?"Descend & Land":"Auto-Land",N&&(N.setAttribute("aria-checked",String(G.antiGravityEnabled)),N.classList.toggle("is-active",G.antiGravityEnabled)),de.classList.toggle("is-active",G.gearDeployed),de.textContent=`Gear ${G.gearDeployed?"Down":"Up"}`,le.textContent=G.cameraMode==="chase"?"Chase":G.cameraMode==="cockpit"?"Interior":"Orbit Cam",Ie.forEach(ye=>{ye.classList.toggle("is-active",Number(ye.dataset.warp)===G.timeWarp)})}function wt(G){a.classList.toggle("hidden",!G)}return{element:a,updateTelemetry:Tt,updateNavMarkers:Be,updateMute:nt,setVisible:wt}}function nr(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",l=>{let c=l.target.closest("button[data-action]");if(!c)return;c.blur();let h=c.dataset.action;h==="resume"?o.onResume():h==="hangar"?o.onOpenHangar():h==="map"?o.onOpenMap():h==="new-system"?o.onNewSystem():h==="title"&&o.onReturnTitle()});function n(l,c){t.textContent=c,a.textContent=l.dominantBodyName,s.textContent=`${Math.round(l.speedMs)} m/s`,i.textContent="\u221E"}function r(l){e.classList.toggle("hidden",!l)}return{element:e,update:n,setVisible:r}}var el=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],tl=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],al=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],ol=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],sl=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],il=Object.entries(Ua);function lr(o){let e={...ea},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),l=t.querySelector('[data-spec="heat"]'),c=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),p=t.querySelector('[data-group="gear"]'),g=t.querySelector('[data-group="utility"]');c.innerHTML=il.map(([y,m])=>`
    <button type="button" data-key="finish" data-val="${y}" aria-label="Select ${Ve(m.label)} Finish" title="${Ve(m.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${m.primaryHex};" data-swatch-check="${y}"></span>
      <span class="swatch-label">${Ve(m.label.split(" ")[0])}</span>
    </button>
  `).join("");let f=(y,m,M)=>{y.innerHTML=M.map(C=>`
      <button type="button" data-key="${m}" data-val="${C.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Ve(C.label)}</span>
        <span class="hangar-list-note">${Ve(C.note)}</span>
      </button>
    `).join("")},v=(y,m,M,C=!1)=>{y.innerHTML=M.map(b=>`
      <button type="button" data-key="${m}" data-val="${b.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Ve(b.label)}</div>
        <div class="hangar-tile-note ${C?"font-mono":""}">${Ve(b.note)}</div>
      </button>
    `).join("")};f(h,"hull",el),f(u,"engine",tl),v(d,"wings",al),v(p,"gear",ol),v(g,"utility",sl,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",y=>{let m=y.target.closest("button[data-action]");if(m){m.blur(),m.dataset.action==="reset"?o.onChange({...ea}):m.dataset.action==="close"&&o.onClose();return}let M=y.target.closest("button[data-key][data-val]");if(M){let C=M.dataset.key,b=M.dataset.val;o.onChange({...e,[C]:b})}});function T(y){e={...y};let m=ha(y);a.textContent=y.name,document.activeElement!==s&&s.value!==y.name&&(s.value=y.name),i.textContent="\u221E",n.textContent=m.surfaceTWR.toFixed(2),r.textContent=`${m.dryMassTons} t`,l.textContent=`${m.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(M=>{let C=y[M.dataset.key]===M.dataset.val;M.classList.toggle("is-active",C)}),t.querySelectorAll("[data-swatch-check]").forEach(M=>{let C=y.finish===M.dataset.swatchCheck;M.innerHTML=C?xe("check",14):""})}function w(y){t.classList.toggle("hidden",!y)}return T(e),{element:t,update:T,setVisible:w}}var rl={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},nl={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},cr={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function hr(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},n="all",r=Jt(i),l=(r.find(m=>m.isBlackHole)||r[0]).id,c=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let p=document.createElement("div");p.className="map-modal",d.appendChild(p);function g(){return n==="exotic"?r.filter(m=>m.isBlackHole||m.isPulsar||m.spectralClass==="WD"||m.spectralClass==="RG"||m.spectralClass==="O"):n==="habitable"?r.filter(m=>m.hasHabitableWorld):r}function f(m,M,C){i={x:i.x+m,y:i.y+M,z:i.z+C},r=Jt(i),l=(r.find(k=>k.isBlackHole)||r[0]).id,v()}function v(){if(!c||!u)return;let m=c,M=h,C=r.find(E=>E.id===l)||r[0],b=g(),k=t==="star-prime",S=k?null:m.planets.find(E=>E.id===t)||m.planets[0],x=m.planets.filter(E=>E.parentId===null),I=Math.max(...x.map(E=>E.orbitRadius*(1+E.orbitEccentricity*.45)),735e3),A=a==="all"?m.planets:a==="planet"?m.planets.filter(E=>E.category==="planet"||E.category==="moon"):m.planets.filter(E=>E.category===a),L=e==="system"?`${Ve(m.star.classificationLabel)} \xB7 ${m.star.solarMasses} M\u2609 \xB7 ${m.planets.length} Bodies \xB7 ${m.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Ve(m.name)}`,B=e==="system"?`
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${Ve(s)}" class="map-seed-input tabular-nums" />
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
        `,F="";if(e==="system"){let E=m.asteroidBelts.map(N=>{let de=34+N.innerRadiusKm/I*204,le=34+N.outerRadiusKm/I*204,Te=(de+le)*.5,Ie=Math.max(4,le-de);return`<circle cx="270" cy="270" r="${Te}" fill="none" stroke="${N.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${N.composition==="icy"?.14:.16}" stroke-width="${Ie}" stroke-dasharray="2 5" />`}).join(""),V="";m.star.isBlackHole?V=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:m.star.isPulsar?V=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:V=`
          <circle cx="270" cy="270" r="20" fill="${m.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${m.star.colorHex}" />
        `;let _=x.map((N,de)=>{let le=34+N.orbitRadius/I*204,Te=N.orbitEccentricity,Ie=le*Math.sqrt(Math.max(.15,1-Te*Te)),Ge=le*Te,Je=N.category==="comet"?de*53%360:0,Be=Je*Math.PI/180,nt=N.orbitPhase0+(N.category==="comet"?0:de*.62),Tt=Math.cos(nt)*le-Ge,wt=Math.sin(nt)*Ie,G=270+Tt*Math.cos(Be)-wt*Math.sin(Be),Ae=270+Tt*Math.sin(Be)+wt*Math.cos(Be),fe=t===N.id,Ze=M===N.id,q=m.planets.filter(se=>se.parentId===N.id),Z=G-270,_e=Ae-270,K=Math.sqrt(Z*Z+_e*_e)||1,W=G+Z/K*22,ee=Ae+_e/K*22,J=N.biome==="gas_giant"||N.biome==="ringed_ice_giant"?8:N.category==="planet"?5.6:N.category==="dwarf_planet"?4.4:3.8,re=270-Ge*Math.cos(Be),oe=270-Ge*Math.sin(Be),ce=q.map((se,ye)=>{let ne=G+Math.cos(se.orbitPhase0+ye)*16,ft=Ae+Math.sin(se.orbitPhase0+ye)*16,We=t===se.id;return`
                <g data-select-body="${se.id}" style="cursor:pointer;">
                  <circle cx="${G}" cy="${Ae}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${We?`<circle cx="${ne}" cy="${ft}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${ne}" cy="${ft}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${re}" cy="${oe}" rx="${le}" ry="${Ie}" ${Je?`transform="rotate(${Je} ${re} ${oe})"`:""} fill="none" stroke="${fe?"#f59e0b":N.category==="comet"?"#22d3ee":N.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${fe?.95:N.category==="comet"?.42:.65}" stroke-width="${fe?1.5:.9}" ${fe?"":`stroke-dasharray="${N.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${N.id}" style="cursor:pointer;">
                ${N.category==="comet"?`<line x1="${G}" y1="${Ae}" x2="${W}" y2="${ee}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${N.rings.enabled?`<ellipse cx="${G}" cy="${Ae}" rx="12.5" ry="4.2" transform="rotate(-22 ${G} ${Ae})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${fe?`<circle cx="${G}" cy="${Ae}" r="${J+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${Ze?`<circle cx="${G}" cy="${Ae}" r="${J+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${G}" cy="${Ae}" r="${J}" fill="${cr[N.biome]}" />
                <text x="${G+J+5}" y="${Ae+3.5}" fill="${fe?"#f8fafc":N.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Ve(N.name)}</text>
              </g>
              ${ce}
            </g>
          `}).join(""),H=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([N,de])=>`
            <button type="button" data-body-filter="${N}" class="filter-pill-btn ${a===N?"is-active":""}">${de}</button>
          `).join(""),X=A.map(N=>{let de=t===N.id,Te=M===N.id?'<span style="color:#38bdf8;">HERE</span>':N.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':N.category==="dwarf_planet"?"DWARF":N.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${N.id}" class="body-item-btn ${de?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${cr[N.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${N.parentId?`\u21B3 ${Ve(N.name)}`:Ve(N.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${Te}</span>
            </button>
          `}).join(""),ae="";k?ae=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Ve(m.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${m.star.isBlackHole?"Singularity":"Stellar Core"}</span>
            </div>
            <div class="dossier-sub">${Ve(m.star.classificationLabel)}</div>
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
        `:S&&(ae=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Ve(S.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${nl[S.category]} \xB7 ${S.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${rl[S.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(S.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${S.surfaceGravity.toFixed(2)} m/s\xB2</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${S.cometTail?.enabled?"COMA & TAIL":"ATMOSPHERE"}</div>
                <div class="dossier-stat-val">${S.cometTail?.enabled?`${Math.round(S.cometTail.tailLengthKm)} km Ion/Dust`:S.atmosphere.enabled?`${S.atmosphere.surfacePressureAtm.toFixed(2)} bar`:"Vacuum"}</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${S.orbitEccentricity.toFixed(2)} \xB7 ${(S.orbitalSpeed*1e3).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `);let $=k?"star-prime":S.id,ue=k?m.star.name:S.name;F=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${E}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${k?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${M==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${V}
              </g>
              ${_}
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
              <div class="map-filter-bar">${H}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${k?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${m.star.coronaColorHex};background-color:${m.star.isBlackHole?"#000000":m.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ve(m.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${m.star.isBlackHole?"BLACK HOLE":m.star.isPulsar?"PULSAR":`CLASS ${m.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${X}</div>

              ${ae}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Ve($)}" class="btn-primary-full">
                ${xe("orbit",16)}
                Transfer to ${Ve(ue)} Orbit
              </button>

              ${!k&&S?.landable?`<button type="button" data-action="approach" data-target="${Ve(S.id)}" class="btn-map-secondary">
                      ${xe("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Ve($)}" class="btn-map-ghost">
                ${xe("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let E=r.find($=>$.id===m.id||$.seed===m.seed),V="";if(E&&C&&E.id!==C.id){let ue=270+(E.galacticPosLy[0]-i.x*Ft)*3.55,N=230+(E.galacticPosLy[2]-i.z*Ft)*3.55,de=270+(C.galacticPosLy[0]-i.x*Ft)*3.55,le=230+(C.galacticPosLy[2]-i.z*Ft)*3.55;V=`<line x1="${ue}" y1="${N}" x2="${de}" y2="${le}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let _=r.map($=>{let N=$.galacticPosLy[0]-i.x*Ft,de=$.galacticPosLy[2]-i.z*Ft,le=270+N*3.55,Te=230+de*3.55,Ie=C.id===$.id,Ge=m.id===$.id||m.seed===$.seed,Je=!b.some(nt=>nt.id===$.id),Be="";if($.isBlackHole)Be=`
              <ellipse cx="${le}" cy="${Te}" rx="12" ry="4.2" transform="rotate(-20 ${le} ${Te})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${le}" cy="${Te}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if($.isPulsar)Be=`
              <line x1="${le-8}" y1="${Te-10}" x2="${le+8}" y2="${Te+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${le}" cy="${Te}" r="4.8" fill="#d8f4ff" />
            `;else{let nt=$.spectralClass==="RG"||$.spectralClass==="O"?6.2:4.6;Be=`
              <circle cx="${le}" cy="${Te}" r="9" fill="${$.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${le}" cy="${Te}" r="${nt}" fill="${$.colorHex}" />
            `}return`
            <g data-select-star="${$.id}" style="cursor:pointer;" opacity="${Je?.22:1}">
              ${Ge?`<circle cx="${le}" cy="${Te}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Ie?`<circle cx="${le}" cy="${Te}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${Be}
              ${Ie||Ge||$.isBlackHole||$.isPulsar?`<text x="${le+12}" y="${Te+3.5}" fill="${Ie?"#f8fafc":$.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Ve($.name)}</text>`:""}
            </g>
          `}).join(""),H=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([$,ue])=>`
            <button type="button" data-galaxy-filter="${$}" class="filter-pill-btn ${n===$?"is-active":""}" style="font-size:10px;padding:2px 8px;">${ue}</button>
          `).join(""),X=b.map($=>{let ue=C.id===$.id,N=m.id===$.id||m.seed===$.seed,de=Vo(m.galacticPosLy,$.galacticPosLy);return`
            <button type="button" data-select-star="${$.id}" class="star-list-btn ${ue?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${$.coronaColorHex};background-color:${$.isBlackHole?"#000000":$.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ve($.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ve($.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${N?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${de.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),ae=Vo(m.galacticPosLy,C.galacticPosLy);F=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map($=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${$}</span>
                    <button type="button" data-sector-axis="${$}" data-sector-delta="-1" aria-label="Decrease Sector ${$.toUpperCase()}" class="sector-step-btn">
                      ${xe("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[$]}</span>
                    <button type="button" data-sector-axis="${$}" data-sector-delta="1" aria-label="Increase Sector ${$.toUpperCase()}" class="sector-step-btn">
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
              ${V}
              ${_}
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
                <div style="display:flex;align-items:center;gap:4px;">${H}</div>
              </div>

              <div class="star-list">${X}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Ve(C.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${C.isBlackHole?"BLACK HOLE":C.isPulsar?"PULSAR":`CLASS ${C.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Ve(C.classificationLabel)} \xB7 Sector (${C.sector.x}, ${C.sector.y}, ${C.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${ae.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${C.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${C.planetCount} Planets \xB7 ${C.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${C.cometCount} Comets \xB7 ${C.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${xe("zap",16)}
                Engage Interstellar Hyperjump to ${Ve(C.name)}
              </button>

              ${C.isBlackHole||C.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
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
              ${e==="system"?`${Ve(m.name)} System`:`Galactic Sector (${i.x}, ${i.y}, ${i.z})`}
            </h2>
            <div class="map-subheading">${L}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${B}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${xe("x",16)}
          </button>
        </div>
      </div>

      ${F}
    `}p.addEventListener("submit",m=>{let M=m.target.closest('[data-role="seed-form"]');if(!M)return;m.preventDefault();let C=M.querySelector("#system-seed-input"),b=parseInt(C?.value||"",10),k=Number.isFinite(b)&&b>0?b:Math.floor(1e3+Math.random()*89999);s=String(k),o.onGenerateSeed(k)}),p.addEventListener("input",m=>{m.target&&m.target.id==="system-seed-input"&&(s=m.target.value)}),p.addEventListener("click",m=>{let M=m.target.closest("button[data-tab]");if(M){e=M.dataset.tab,v();return}let C=m.target.closest("[data-select-body]");if(C){t=C.dataset.selectBody,o.onSelectTarget(t),v();return}let b=m.target.closest("button[data-body-filter]");if(b){if(a=b.dataset.bodyFilter,a!=="all"&&c){let L=a==="planet"?c.planets.filter(B=>B.category==="planet"||B.category==="moon"):c.planets.filter(B=>B.category===a);L.length>0&&!L.some(B=>B.id===t)&&(t=L[0].id,o.onSelectTarget(t))}v();return}let k=m.target.closest("[data-select-star]");if(k){l=k.dataset.selectStar,v();return}let S=m.target.closest("button[data-galaxy-filter]");if(S){n=S.dataset.galaxyFilter,v();return}let x=m.target.closest("button[data-sector-axis]");if(x){let L=x.dataset.sectorAxis,B=Number(x.dataset.sectorDelta);f(L==="x"?B:0,L==="y"?B:0,L==="z"?B:0);return}let I=m.target.closest("button[data-action]");if(!I)return;let A=I.dataset.action;if(A==="close")o.onClose();else if(A==="random-seed"){let L=Math.floor(1e3+Math.random()*89999);s=String(L),o.onGenerateSeed(L)}else if(A==="jump-bh"){let L=r.find(B=>B.isBlackHole)||Jt({x:0,y:0,z:0}).find(B=>B.isBlackHole);o.onJumpToStarSystem(L,!0),o.onClose()}else if(A==="home-sector")i={x:0,y:0,z:0},r=Jt(i),l=(r[1]||r[0]).id,v();else if(A==="transfer")o.onTransferToOrbit(I.dataset.target),o.onClose();else if(A==="approach")o.onApproachSurface(I.dataset.target),o.onClose();else if(A==="target-only")o.onSelectTarget(I.dataset.target),o.onClose();else if(A==="hyperjump-central"){let L=r.find(B=>B.id===l)||r[0];o.onJumpToStarSystem(L,L.isBlackHole||L.isPulsar),o.onClose()}else if(A==="hyperjump-exo"){let L=r.find(B=>B.id===l)||r[0];o.onJumpToStarSystem(L,!1),o.onClose()}});function T(m){c=m,s=String(m.seed),t!=="star-prime"&&!m.planets.some(M=>M.id===t)&&(t=m.planets[0]?.id||"star-prime"),u&&v()}function w(m){h=m}function y(m,M,C,b){u=m,d.classList.toggle("hidden",!m),m&&(M&&(c=M,s=String(M.seed)),C&&(h=C),t=b||h||"planet-1",v())}return{element:d,setSystem:T,setDominantBody:w,setVisible:y}}function dr(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
        <span>G Gear</span>
        <span aria-hidden="true">\xB7</span>
        <span>V Interior / Chase view</span>
        <span aria-hidden="true">\xB7</span>
        <span>Esc Pause</span>
      </div>
      <div class="title-hints-cta">
        ${xe("compass",14,"color:#fbbf24;")}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",i=>{let n=i.target.closest("button[data-action]");if(!n)return;n.blur();let r=n.dataset.action;r==="start"?o.onStart():r==="hangar"?o.onOpenHangar():r==="new-system"&&o.onNewSystem()});function a(i){let n=i.planets.filter(r=>r.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Ve(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Ve(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var mr="aphelion_ship_config_v1",ur=Math.floor(1+Math.random()*2147483646),ll={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function cl(){try{let o=window.localStorage.getItem(mr);if(!o)return{...ea};let e=JSON.parse(o);return{...ea,...e}}catch{return{...ea}}}function pr(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=ba(ur),n=cl(),r={...ll},l=null;function c(){v.setVisible(t==="title"&&a==="none"),T.setVisible(t==="playing"&&a==="none"),w.setVisible(a==="hangar"),y.setVisible(a==="map",i,r.dominantBodyId,r.targetBodyId),m.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&m.update(r,i.name)}function h(b){t=b,document.body.dataset.state=b,l?.setGameState(b),c()}function u(b){a=b,l?.setOverlayView(b),c()}function d(b){n=b,w.update(b),l?.updateShipConfig(b);try{window.localStorage.setItem(mr,JSON.stringify(b))}catch{}}function p(){let b=Math.floor(1e3+Math.random()*89999);l?.regenerateSystem(b)}function g(b){l?.regenerateSystem(b)}function f(){s=!s,l?.audio.setMuted(s),T.updateMute(s)}let v=dr({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:p}),T=rr({onThrottleChange:b=>l?.setThrottle(b),onRollChange:b=>l?.setRollInput(b),onSASChange:b=>l?.setSASMode(b),onToggleGear:()=>l?.toggleGear(),onCameraChange:b=>l?.setCameraMode(b),onTimeWarpChange:b=>l?.setTimeWarp(b),onAutopilot:b=>l?.engageAutopilot(b),onBrake:()=>l?.engageAutopilot("brake"),onLowApproach:()=>l?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>l?.toggleHyperSpeed(),onToggleAntiGravity:()=>l?.toggleAntiGravity(),onToggleMute:f,onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),w=lr({onChange:d,onClose:()=>u("none")}),y=hr({onSelectTarget:b=>l?.setTargetBody(b),onTransferToOrbit:b=>l?.spawnAtPlanet(b,.34),onApproachSurface:b=>l?.initiateLowApproach(b),onJumpToStarSystem:(b,k)=>l?.jumpToStarSystem(b,k),onGenerateSeed:g,onClose:()=>u("none")}),m=nr({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{p(),h("playing")},onReturnTitle:()=>h("title")});o.appendChild(v.element),o.appendChild(T.element),o.appendChild(w.element),o.appendChild(y.element),o.appendChild(m.element),v.update(i),w.update(n),y.setSystem(i),T.updateTelemetry(r),T.updateMute(s);let M=new URLSearchParams(window.location.search),C=M.get("autostart")==="1";l=new Po(e,ur,n,{onTelemetry:b=>{r=b,T.updateTelemetry(b),y.setDominantBody(b.dominantBodyId),t==="paused"&&a==="none"&&m.update(b,i.name)},onNavMarkers:b=>{let k=e.clientWidth||window.innerWidth,S=e.clientHeight||window.innerHeight;T.updateNavMarkers(b,k,S)},onRequestOverlay:b=>u(b),onSystemChanged:b=>{i=b,v.update(b),y.setSystem(b)}}),M.get("debug")==="1"&&(window.__sj=l),C?(t="playing",document.body.dataset.state="playing",l.setGameState("playing")):document.body.dataset.state="title",c(),window.addEventListener("keydown",b=>{let k=b.target?.tagName;if(!(k==="INPUT"||k==="TEXTAREA")){if(t==="title"&&a==="none"){(b.code==="Enter"||b.code==="Space")&&(b.preventDefault(),h("playing"));return}if(b.code==="Escape"){b.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}b.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):b.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):b.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):b.code==="KeyM"&&t==="playing"&&f()}}),window.addEventListener("beforeunload",()=>{l?.dispose(),l=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pr):pr();})();
