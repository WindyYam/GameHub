(()=>{function qe(o){let e=o>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function nt(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function qa(o){return o*o*o*(o*(o*6-15)+10)}function rt(o,e,t){return o+(e-o)*t}function pa(o,e,t,a){let s=Math.floor(o),i=Math.floor(e),n=Math.floor(t),r=o-s,c=e-i,l=t-n,h=qa(r),u=qa(c),d=qa(l),m=nt(s,i,n,a),g=nt(s+1,i,n,a),p=nt(s,i+1,n,a),v=nt(s+1,i+1,n,a),S=nt(s,i,n+1,a),C=nt(s+1,i,n+1,a),P=nt(s,i+1,n+1,a),f=nt(s+1,i+1,n+1,a),w=rt(m,g,h),x=rt(p,v,h),y=rt(S,C,h),A=rt(P,f,h),M=rt(w,x,u),b=rt(y,A,u);return rt(M,b,d)*2-1}function ta(o,e,t,a,s,i=2.08,n=.5){let r=0,c=.5,l=1,h=0;for(let u=0;u<s;u++)r+=c*pa(o*l,e*l,t*l,a+u*31),h+=c,l*=i,c*=n;return r/h}function Ka(o,e,t,a,s){let i=0,n=.5,r=1,c=1,l=0;for(let h=0;h<s;h++){let u=pa(o*r,e*r,t*r,a+h*53),d=Math.max(0,1-Math.sqrt(u*u+.012));d*=d*c,c=Math.min(1,Math.max(0,d*1.8)),i+=d*n,l+=n,r*=2.12,n*=.48}return i/l*2-1}function ti(o,e,t,a,s){if(s<=.01)return 0;let i=0;for(let n=0;n<2;n++){let r=n===0?5.5:18,c=n===0?.32:.12,l=o*r,h=e*r,u=t*r,d=Math.floor(l),m=Math.floor(h),g=Math.floor(u);if(nt(d,m,g,a+911+n*137)<s*.65){let v=d+.36+.28*nt(d+3,m,g,a+17),S=m+.36+.28*nt(d,m+5,g,a+29),C=g+.36+.28*nt(d,m,g+7,a+43),P=l-v,f=h-S,w=u-C,x=Math.sqrt(P*P+f*f+w*w),y=.15+.09*nt(d,m,g,a+71);if(x<y*1.45){let A=x/y;if(A<1){let M=(A*A-1)*.9;i+=M*c}else{let M=(A-1)/.45,b=Math.sin((1-M)*Math.PI*.5);i+=b*b*.22*c}}}}return i}function ai(o,e,t,a,s){let i=ta(o*1.3,e*1.3,t*1.3,a+611,2),n=ta(o*1.3+3.7,e*1.3-1.9,t*1.3+.8,a+613,2),r=Ka(o*2.6+i*.9,e*2.6+n*.9,t*2.6-i*.6,a+601,3),c=Math.max(0,(r-.05)/.95);return Math.pow(c,2+1.6*s)}function oi(o,e,t,a,s){if(s<=.01)return 0;let i=6.5,n=o*i,r=e*i,c=t*i,l=Math.floor(n),h=Math.floor(r),u=Math.floor(c),d=0;for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)for(let p=-1;p<=1;p++){let v=l+p,S=h+g,C=u+m;if(nt(v,S,C,a+1301)>=s)continue;let P=v+.25+.5*nt(v+3,S,C,a+1307),f=S+.25+.5*nt(v,S+5,C,a+1311),w=C+.25+.5*nt(v,S,C+7,a+1313),x=Math.sqrt(P*P+f*f+w*w),y=Math.max(-1,Math.min(1,(o*P+e*f+t*w)/x)),A=Math.acos(y),M=.035+.02*nt(v,S,C,a+1319),b=A/M;if(b>=1)continue;let U=.35+.25*nt(v,S,C,a+1327),I=Math.pow(1-b,2.2)*U;b<.22&&(I-=U*.3*(1-b/.22)),d+=I}return d}var ja=[[48,.091],[103,.047],[219,.024],[467,.012],[983,.0056],[2099,.0026],[4481,.0011],[9511,46e-5]];function si(o,e,t,a){let s=ta(o*37,e*37,t*37,a+433,3)*.018,i=e*.8-t*.6+s,n=o*.8+e*.36+t*.48-s*.7,r=o*.6-e*.48-t*.64+s*.4,c=0;for(let l=0;l<ja.length;l++){let h=ja[l],u=h[0],d=pa(i*u,n*u,r*u,a+577+l*31);c+=(.32-Math.sqrt(d*d+.001))*h[1]}return c}function _t(o,e,t=6,a,s){let[i,n,r]=o,c=e.seed,l=ta(i*1.9,n*1.9,r*1.9,c+11,4),h=Ka(i*4.8,n*4.8,r*4.8,c+101,5),u=Ka(i*26,n*26,r*26,c+307,2)*.11,d=a??1,m=s??(t>5?1:0),g=ti(i,n,r,c,e.craterDensity),p=Math.max(0,Math.min(1,(l+.18)*1.3)),v=e.ridgeSharpness??.5,S=Math.max(0,Math.min(1,(l+.05)*2.2)),C=ai(i,n,r,c,v)*S*(.34+.3*v),P=oi(i,n,r,c,e.volcanoDensity??.15*v),f=l*.58+h*(.34+.28*v)*p+g+u*(.45+.55*p)+C+P,w=Math.min(1,Math.max(0,(f-(e.hasOcean?e.oceanLevel:-.25))*5)),x=d>0?si(i,n,r,c)*d:0,y=x*(.6+.4*w),A=f+y,M=m>0?ta(i*21500,n*21500,r*21500,c+709,3)*13e-5*m:0,b=A+M,U=b,I=!1;e.hasOcean&&b<e.oceanLevel&&(I=!0,b=e.oceanLevel);let B=Math.abs(n),R=Math.max(0,Math.min(1,(B-.72+l*.08)*5)),F,D,z;if(I){let _=Math.max(0,e.oceanLevel-(l*.58+h*.34*p)),q=Math.exp(-_*8);F=e.oceanColor[0]+q*.06,D=e.oceanColor[1]+q*.19,z=e.oceanColor[2]+q*.18}else{let _=e.hasOcean?(b-e.oceanLevel)/Math.max(.15,.88-e.oceanLevel):(b+.62)/1.4,q=Math.max(0,Math.min(1,_));if(q<.32){let L=q/.32;F=rt(e.lowColor[0],e.midColor[0],L),D=rt(e.lowColor[1],e.midColor[1],L),z=rt(e.lowColor[2],e.midColor[2],L)}else if(q<.7){let L=(q-.32)/.38;F=rt(e.midColor[0],e.highColor[0],L),D=rt(e.midColor[1],e.highColor[1],L),z=rt(e.midColor[2],e.highColor[2],L)}else{let L=(q-.7)/.3;F=rt(e.highColor[0],e.peakColor[0],L),D=rt(e.highColor[1],e.peakColor[1],L),z=rt(e.highColor[2],e.peakColor[2],L)}let ee=.78+.36*Math.max(0,Math.min(1,.5+y*3.8))+.14*pa(i*110,n*165,r*110,c+521);F*=ee,D*=ee,z*=ee}return R>.01&&e.hasOcean&&(F=rt(F,.86,R*.85),D=rt(D,.91,R*.85),z=rt(z,.96,R*.85)),{features:g+P,relief:x,regionalHeight:A,elevationKm:b*e.maxElevation,normalized:b,rawNormalized:U,color:[Math.max(0,Math.min(1,F)),Math.max(0,Math.min(1,D)),Math.max(0,Math.min(1,z))],isOcean:I}}var zo=`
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
    ${ja.map(([o,e],t)=>`{
      float n = terrainNoise(p * ${o}.0, s + ${577+t*31}u);
      relief += (0.32 - sqrt(n*n + 0.001)) * ${e};
    }`).join(`
`)}
    return base + relief * (0.6 + 0.4 * clamp((base - sea) * 5.0, 0.0, 1.0));
  }
`;var xt=120,Qa=4219,No=["Cygnus","Vela","Carina","Lyra","Draconis","Eridani","Cetus","Ophiuchus","Perseus","Sagitta","Cassiopeia","Aurelia","Hyperion","Kepler","Centauri","Orionis","Andromeda","Aquila","Pegasus","Scorpii","Tauri","Hydrae","Fornax","Nereid"],Ho=["Gargantua","Cygnus X-1","Sagittarius A*","V404 Cygni","Abaddon","Acheron","Erebus","Singularity","Kerr Prime","Nyx Horizon"],Oo=["Vela Pulsar","Crab PSR","Geminga","J0740 Magnetar","Aether PSR","Calvera"],Ya={O:{label:"Class O Blue Hypergiant",colorHex:"#cfe6ff",coronaColorHex:"#4f9eff",tempRange:[31e3,44e3],radiusRange:[13200,16200],massRange:[18,42],muMult:2.35,luminosity:1.65},B:{label:"Class B Blue-White Giant",colorHex:"#dceeff",coronaColorHex:"#6eb8ff",tempRange:[14e3,26e3],radiusRange:[11100,13200],massRange:[5.5,14],muMult:1.75,luminosity:1.45},A:{label:"Class A White Star",colorHex:"#f5f8ff",coronaColorHex:"#a8d1ff",tempRange:[7600,9800],radiusRange:[9750,11400],massRange:[1.6,2.8],muMult:1.4,luminosity:1.25},F:{label:"Class F Yellow-White Star",colorHex:"#fff9ed",coronaColorHex:"#ffd285",tempRange:[6100,7300],radiusRange:[8850,10200],massRange:[1.1,1.5],muMult:1.2,luminosity:1.15},G:{label:"Class G Solar Star",colorHex:"#fff5e0",coronaColorHex:"#ffae42",tempRange:[5400,5980],radiusRange:[7800,9300],massRange:[.88,1.12],muMult:1,luminosity:1},K:{label:"Class K Orange Dwarf",colorHex:"#ffe0ba",coronaColorHex:"#ff7b29",tempRange:[4e3,5100],radiusRange:[6450,7800],massRange:[.55,.85],muMult:.78,luminosity:.82},M:{label:"Class M Red Dwarf",colorHex:"#ffc09b",coronaColorHex:"#e64222",tempRange:[2800,3750],radiusRange:[4800,6150],massRange:[.18,.52],muMult:.54,luminosity:.65},RG:{label:"Red Supergiant",colorHex:"#ffb082",coronaColorHex:"#df3816",tempRange:[3200,3900],radiusRange:[14700,18300],massRange:[8,19],muMult:1.9,luminosity:1.35},WD:{label:"White Dwarf Remnant",colorHex:"#eaf4ff",coronaColorHex:"#7ad7ff",tempRange:[12e3,28e3],radiusRange:[2175,3150],massRange:[.65,1.35],muMult:.92,luminosity:.9},NS:{label:"Millisecond Neutron Pulsar",colorHex:"#d8f4ff",coronaColorHex:"#38d9ff",tempRange:[65e4,98e4],radiusRange:[1425,1950],massRange:[1.45,2.15],muMult:1.65,luminosity:1.15},BH:{label:"Relativistic Black Hole",colorHex:"#ffd08a",coronaColorHex:"#ff7d26",tempRange:[0,0],radiusRange:[4200,6300],massRange:[14,120],muMult:3.4,luminosity:1.05}};function $o(o,e,t,a=0){let s=Math.imul(o+4096,374761393)^Math.imul(e+4096,668265263)^Math.imul(t+4096,2147483647)^Math.imul(a+17,1597334677);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)%899999+1e4}function Xa(o,e){let t=o[0]-e[0],a=o[1]-e[1],s=o[2]-e[2];return Math.sqrt(t*t+a*a+s*s)}function Ft(o){let e=$o(o.x,o.y,o.z,901),t=qe(e),a=o.x===0&&o.y===0&&o.z===0,s=[],i=24;for(let n=0;n<i;n++){let r,c,l;if(a&&n===0)c=Qa,r="G",l="Eridani-122";else if(a&&n===1)c=88401,r="BH",l="Gargantua-X1";else if(a&&n===2)c=77319,r="NS",l="Vela Pulsar-7";else if(a&&n===3)c=55210,r="O",l="Rigel Hyperion";else if(a&&n===4)c=66104,r="WD",l="Sirius-B Remnant";else if(a&&n===5)c=33928,r="RG",l="Antares-904";else{c=$o(o.x,o.y,o.z,n*31+101);let y=t();y<.08?r="BH":y<.14?r="NS":y<.21?r="WD":y<.28?r="RG":y<.36?r="O":y<.45?r="B":y<.55?r="A":y<.67?r="F":y<.8?r="G":y<.91?r="K":r="M";let A=Math.floor(100+t()*899);r==="BH"?l=`${Ho[Math.floor(t()*Ho.length)]}-${A%99}`:r==="NS"?l=`${Oo[Math.floor(t()*Oo.length)]}-${A%99}`:l=`${No[Math.floor(t()*No.length)]}-${A}`}let h=n/i*Math.PI*2+(t()-.5)*.45,u=a&&n===0?0:12+Math.pow(t(),.72)*(xt*.44),d=Math.cos(h)*u,m=Math.sin(h)*u,g=a&&n===0?0:(t()-.5)*(xt*.28),p=[o.x*xt+d,o.y*xt+g,o.z*xt+m],v=Ya[r],S=v.massRange[0]+t()*(v.massRange[1]-v.massRange[0]),C=r==="BH"?5:r==="NS"?4:6+n%3,P=2+n%2,f=2,w=r==="WD"?1:2,x=r==="G"||r==="F"||r==="K"||r==="BH"&&n%2===1;s.push({id:`sys-${o.x}_${o.y}_${o.z}-${n}`,seed:c,name:l,sector:{...o},galacticPosLy:p,spectralClass:r,classificationLabel:v.label,colorHex:v.colorHex,coronaColorHex:v.coronaColorHex,isBlackHole:r==="BH",isPulsar:r==="NS",planetCount:C,dwarfCount:P,cometCount:f,asteroidBeltCount:w,hasHabitableWorld:x,solarMasses:Number(S.toFixed(2))})}return s}function fa(){return Ft({x:0,y:0,z:0})[0]}var Uo=["Kepler","Cygnus","Vela","Helios","Aurelia","Lyra","Draconis","Cetus","Carina","Hyperion","Eridani","Ophiuchus"],Za=[["Aether","Veridia","Solis","Thalassa","Tierra","Pelagia"],["Khamsin","Dune","Ochre","Cinder","Sirocco","Arakis"],["Borealis","Glacis","Niflheim","Cryos","Vostok","Rime"],["Ignis","Hephaestus","Caldera","Basalt","Pyros","Obsidia"],["Caelum","Aegis","Kronos","Zephyr","Jovian","Aureus"],["Selene","Charon","Phobos","Iapetus","Vesta","Tethys"],["Coralis","Oceana","Nereid","Atoll","Pelagos","Maris"],["Sylva","Verdant","Eden","Canopy","Viridis","Lumen"],["Neptunia","Cerulea","Aurelia","Saphira","Zephyrus","Boreas"]],Ja=["Pluto-V","Eris-X","Sedna-9","Makemake","Haumea","Quaoar","Orcus","Gonggong"],eo=["Halley-K1","Hale-Bopp IV","Neowise-C7","Hyakutake","Churyumov-67P","Encke-R3","Shoemaker-9","Tempel-1"],to=["Psyche-16","Vesta-IX","Ceres-Prime","Pallas-4","Hygiea-8","Eros-7","Juno-B","Davida-3"];function aa(o,e,t,a){switch(o){case"terrestrial":{let s=.96+e()*.05,i=.08+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.015+s*.003),rayleighColor:[.22,.54,1],mieColor:[1,.72,.44],cloudCoverage:.44+e()*.14,cloudAltitude:t*.02,cloudTint:[.96,.98,1]},terrain:{seed:a,maxElevation:t*.018,oceanLevel:-.02,hasOcean:!0,oceanColor:[.02,.12,.3],lowColor:[.1,.24,.11],midColor:[.24,.3,.16],highColor:[.34,.32,.29],peakColor:[.9,.92,.95],craterDensity:.05,ridgeSharpness:.78,roughnessBase:.84}}}case"ocean_archipelago":{let s=1.82+e()*.72,i=.115+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.02+s*.003),rayleighColor:[.14,.74,.94],mieColor:[1,.84,.56],cloudCoverage:.5+e()*.16,cloudAltitude:t*.021,cloudTint:[.95,.99,1]},terrain:{seed:a,maxElevation:t*.016,oceanLevel:.18+e()*.08,hasOcean:!0,oceanColor:[.01,.22,.38],lowColor:[.68,.62,.44],midColor:[.08,.34,.18],highColor:[.22,.24,.22],peakColor:[.76,.78,.82],craterDensity:.02,ridgeSharpness:.84,roughnessBase:.78}}}case"emerald_jungle":{let s=2.55+e()*1.05,i=.135+e()*.028;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*(.022+s*.003),rayleighColor:[.2,.8,.68],mieColor:[.98,.68,.82],cloudCoverage:.48+e()*.16,cloudAltitude:t*.022,cloudTint:[.92,1,.96]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.06,hasOcean:!0,oceanColor:[.02,.24,.28],lowColor:[.04,.24,.16],midColor:[.12,.38,.22],highColor:[.28,.32,.24],peakColor:[.72,.86,.78],craterDensity:.04,ridgeSharpness:.82,roughnessBase:.82}}}case"arid_canyon":{let s=.18+e()*.2,i=.052+e()*.014,n=e()<.48;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.012,rayleighColor:[.84,.48,.3],mieColor:[1,.68,.38],cloudCoverage:.12+e()*.1,cloudAltitude:t*.016,cloudTint:[.95,.82,.7]},terrain:{seed:a,maxElevation:t*.024,oceanLevel:n?-.28:-1,hasOcean:n,oceanColor:[.02,.18,.22],lowColor:[.56,.31,.18],midColor:[.68,.41,.24],highColor:[.48,.26,.16],peakColor:[.79,.65,.52],craterDensity:.42,ridgeSharpness:.86,roughnessBase:.9}}}case"cryogenic":{let s=.38+e()*.48,i=.066+e()*.02;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.014,rayleighColor:[.44,.74,1],mieColor:[.78,.92,1],cloudCoverage:.3+e()*.18,cloudAltitude:t*.018,cloudTint:[.88,.95,1]},terrain:{seed:a,maxElevation:t*.02,oceanLevel:-.14,hasOcean:!0,oceanColor:[.04,.2,.34],lowColor:[.58,.71,.82],midColor:[.74,.83,.91],highColor:[.42,.52,.64],peakColor:[.93,.96,.99],craterDensity:.24,ridgeSharpness:.72,roughnessBase:.48}}}case"volcanic":{let s=1.95+e()*1.15,i=.11+e()*.025;return{landable:!0,atmosphere:{enabled:!0,height:t*i,surfacePressureAtm:Number(s.toFixed(2)),scaleHeight:t*.018,rayleighColor:[.92,.34,.14],mieColor:[1,.56,.2],cloudCoverage:.28,cloudAltitude:t*.018,cloudTint:[.68,.52,.46]},terrain:{seed:a,maxElevation:t*.026,oceanLevel:-.26,hasOcean:!0,oceanColor:[.95,.26,.04],lowColor:[.14,.12,.12],midColor:[.22,.19,.18],highColor:[.36,.28,.24],peakColor:[.64,.38,.22],craterDensity:.35,ridgeSharpness:.94,roughnessBase:.86}}}case"barren_crater":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.042,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.28,.28,.3],midColor:[.44,.44,.46],highColor:[.58,.57,.55],peakColor:[.74,.74,.76],craterDensity:.82,ridgeSharpness:.65,roughnessBase:.94}};case"dwarf_ice":return{landable:!0,atmosphere:{enabled:!0,height:t*.075,surfacePressureAtm:.035,scaleHeight:t*.025,rayleighColor:[.48,.68,.95],mieColor:[.85,.72,.62],cloudCoverage:0,cloudAltitude:0,cloudTint:[.9,.94,1]},terrain:{seed:a,maxElevation:t*.058,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.44,.25,.21],midColor:[.68,.57,.49],highColor:[.82,.85,.89],peakColor:[.94,.96,1],craterDensity:.56,ridgeSharpness:.76,roughnessBase:.68}};case"comet_nucleus":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.85,1],mieColor:[.7,.95,1],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.135,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.16,.19,.24],midColor:[.28,.35,.44],highColor:[.58,.75,.88],peakColor:[.88,.97,1],craterDensity:.66,ridgeSharpness:.94,roughnessBase:.76}};case"metallic_asteroid":return{landable:!0,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1,rayleighColor:[.4,.4,.45],mieColor:[.5,.5,.5],cloudCoverage:0,cloudAltitude:0,cloudTint:[1,1,1]},terrain:{seed:a,maxElevation:t*.145,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.22,.21,.2],midColor:[.39,.37,.34],highColor:[.58,.55,.5],peakColor:[.76,.73,.69],craterDensity:.88,ridgeSharpness:.9,roughnessBase:.62}};case"ringed_ice_giant":return{landable:!0,atmosphere:{enabled:!0,height:t*.14,surfacePressureAtm:18,scaleHeight:t*.034,rayleighColor:[.22,.62,1],mieColor:[.58,.88,1],cloudCoverage:.76,cloudAltitude:t*.016,cloudTint:[.78,.92,1]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.08,.24,.58],midColor:[.16,.44,.78],highColor:[.34,.68,.92],peakColor:[.78,.93,1],craterDensity:0,ridgeSharpness:.1,roughnessBase:.55,coreColor:[.4,.5,.6]}};case"gas_giant":default:return{landable:!0,atmosphere:{enabled:!0,height:t*.13,surfacePressureAtm:20,scaleHeight:t*.032,rayleighColor:[.76,.62,.44],mieColor:[.96,.84,.65],cloudCoverage:.82,cloudAltitude:t*.015,cloudTint:[.94,.86,.72]},terrain:{seed:a,maxElevation:t*.004,oceanLevel:-1,hasOcean:!1,oceanColor:[0,0,0],lowColor:[.58,.44,.31],midColor:[.76,.64,.49],highColor:[.46,.36,.28],peakColor:[.89,.82,.7],craterDensity:0,ridgeSharpness:.1,roughnessBase:.65,coreColor:[.36,.3,.24]}}}}function ii(o){return o==="BH"?["volcanic","ocean_archipelago","cryogenic","arid_canyon","gas_giant","ringed_ice_giant"]:o==="NS"||o==="WD"?["volcanic","arid_canyon","cryogenic","barren_crater","ringed_ice_giant","gas_giant"]:o==="O"||o==="B"||o==="RG"?["volcanic","arid_canyon","ocean_archipelago","emerald_jungle","gas_giant","ringed_ice_giant","cryogenic"]:["volcanic","terrestrial","ocean_archipelago","arid_canyon","gas_giant","emerald_jungle","ringed_ice_giant","cryogenic"]}function Kt(o){let e=null,t;typeof o=="number"?(t=o,t===Qa&&(e=fa())):(e=o,t=o.seed);let a=qe(t),s,i,n,r,c;if(e)s=e.spectralClass,i=e.name,n={...e.sector},r=[...e.galacticPosLy],c=e.id;else{let M=["G","F","K","M","A","B","O","RG","WD","NS","BH"];s=M[Math.floor(a()*M.length)];let b=Uo[Math.floor(a()*Uo.length)],U=Math.floor(100+a()*899);i=`${b}-${U}`,n={x:0,y:0,z:0},r=[0,0,0],c=`sys-seed-${t}`}let l=Ya[s],h=s==="BH",u=s==="NS",d=l.radiusRange[0]+a()*(l.radiusRange[1]-l.radiusRange[0]),m=126e5*l.muMult,g=e?.solarMasses??Number((l.massRange[0]+a()*(l.massRange[1]-l.massRange[0])).toFixed(2)),p=h?d*9.8:u?d*9.5:d*3.6,v={name:h?`${i} Singularity`:u?`${i} Core`:`${i} Prime`,spectralClass:s,classificationLabel:l.label,isBlackHole:h,isPulsar:u,radius:d,safeOrbitRadius:p,mu:m,colorHex:l.colorHex,coronaColorHex:l.coronaColorHex,accretionInnerHex:h?"#fff5dc":u?"#d4f6ff":void 0,accretionOuterHex:h?"#ff5b14":u?"#2d8bff":void 0,hasRelativisticJets:h||u,temperatureK:Math.round(l.tempRange[0]+a()*(l.tempRange[1]-l.tempRange[0])),solarMasses:g,luminosity:l.luminosity},S=ii(s),C=[70500,115500,153e3,199500,276e3,354e3,444e3,54e4],P=[.22,.55,.69,.41,.64,.85,.34,1.12],f=[];for(let M=0;M<S.length;M++){let b=S[M],U=Za[M%Za.length],I=U[Math.floor(a()*U.length)],B=`planet-${M}`,R=975+a()*325,F=8.6+a()*2.4;b==="volcanic"?(R=775+a()*188,F=7.4+a()*1.8):b==="terrestrial"?(R=1350+a()*275,F=9.81):b==="ocean_archipelago"?(R=1200+a()*238,F=9.2):b==="emerald_jungle"?(R=1450+a()*275,F=10.6):b==="arid_canyon"?(R=1025+a()*225,F=6.4+a()*1.4):b==="gas_giant"?(R=3200+a()*600,F=22.5):b==="ringed_ice_giant"?(R=2650+a()*475,F=16.4):b==="cryogenic"?(R=1050+a()*262,F=7.8+a()*1.5):b==="barren_crater"&&(R=850+a()*200,F=4.6+a()*1.1);let D=F/1e3*R*R,z=C[M]*(.96+a()*.08),_=M===1?.012:.018+a()*.045,q=(a()-.5)*.055,W=M===1?.55:P[M]+(a()-.5)*.08,ee=Math.sqrt(v.mu/z),L=2*Math.PI*z/ee,de=Math.max(R*9.5,z*.068),K=aa(b,a,R,t+(M+1)*7919),te={enabled:b==="gas_giant"||b==="ringed_ice_giant"||b==="emerald_jungle"&&a()>.3||b==="cryogenic"&&a()>.4,innerRadius:b==="ringed_ice_giant"?1.35:1.44,outerRadius:b==="gas_giant"?2.65:b==="ringed_ice_giant"?2.45:2.05,tiltRad:b==="gas_giant"?.36:b==="ringed_ice_giant"?.48:.24,colorInner:b==="gas_giant"?"#e2caa3":b==="ringed_ice_giant"?"#92dcff":b==="emerald_jungle"?"#a6e3d0":"#b4d8f2",colorOuter:b==="gas_giant"?"#8c7254":b==="ringed_ice_giant"?"#3b74b8":"#5f87a8",opacity:b==="gas_giant"?.82:b==="ringed_ice_giant"?.76:.48};if(f.push({id:B,name:I,category:"planet",biome:b,landable:K.landable,radius:R,mu:D,surfaceGravity:F,soiRadius:de,orbitRadius:z,orbitEccentricity:_,orbitInclination:q,orbitPhase0:W,orbitalSpeed:ee,orbitalPeriod:L,rotationPeriod:960+a()*960,axialTilt:(a()-.5)*.32,parentId:null,atmosphere:K.atmosphere,rings:te,terrain:K.terrain}),M===1||b==="gas_giant"||b==="ringed_ice_giant"){let ve=f.length,Te=Za[5],Ke=Te[ve%Te.length],Xe=M===1?"barren_crater":b==="gas_giant"?"volcanic":"cryogenic",Oe=M===1?385+a()*80:525+a()*120,st=Xe==="barren_crater"?2.2:4.1,bt=st/1e3*Oe*Oe,T=M===1?R*4.2:R*3.9,H=Math.sqrt(D/T),re=2*Math.PI*T/H,X=aa(Xe,a,Oe,t+ve*13001);f.push({id:`moon-${B}`,name:Ke,category:"moon",biome:Xe,landable:!0,radius:Oe,mu:bt,surfaceGravity:st,soiRadius:Oe*4.8,orbitRadius:T,orbitEccentricity:.015,orbitInclination:.055,orbitPhase0:M===1?2.05:1.15,orbitalSpeed:H,orbitalPeriod:re,rotationPeriod:re,axialTilt:.05,parentId:B,atmosphere:X.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:X.terrain})}}let w=[{id:"belt-main",name:`${i} Main Belt`,innerRadiusKm:217500,outerRadiusKm:250500,thicknessKm:6500,count:340,composition:a()>.42?"rocky":"metallic",seed:t+5101}];s!=="WD"&&w.push({id:"belt-kuiper",name:`${i} Kuiper Belt`,innerRadiusKm:588e3,outerRadiusKm:732e3,thicknessKm:16e3,count:380,composition:"icy",seed:t+9203});let x=2;for(let M=0;M<x;M++){let b=to[(Math.floor(a()*to.length)+M*3)%to.length],U=70+a()*55,I=.85+a()*.7,B=I/1e3*U*U,R=226500+M*14400+(a()-.5)*5400,F=Math.sqrt(v.mu/R),D=2*Math.PI*R/F,z=aa("metallic_asteroid",a,U,t+(M+1)*31337);f.push({id:`asteroid-${M}`,name:b,category:"asteroid",biome:"metallic_asteroid",landable:!0,radius:U,mu:B,surfaceGravity:I,soiRadius:Math.max(U*14,1800),orbitRadius:R,orbitEccentricity:.04+a()*.06,orbitInclination:(a()-.5)*.14,orbitPhase0:.45+M*2.4+a()*.4,orbitalSpeed:F,orbitalPeriod:D,rotationPeriod:420+a()*580,axialTilt:.35+a()*.5,parentId:null,atmosphere:z.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:z.terrain})}let y=e?.dwarfCount??2;for(let M=0;M<y;M++){let b=Ja[(Math.floor(a()*Ja.length)+M*2)%Ja.length],U=240+a()*120,I=1.4+a()*.9,B=I/1e3*U*U,R=624e3+M*72e3+a()*24e3,F=Math.sqrt(v.mu/R),D=2*Math.PI*R/F,z=aa("dwarf_ice",a,U,t+(M+1)*44221);f.push({id:`dwarf-${M}`,name:b,category:"dwarf_planet",biome:"dwarf_ice",landable:!0,radius:U,mu:B,surfaceGravity:I,soiRadius:Math.max(U*11,3750),orbitRadius:R,orbitEccentricity:.13+a()*.12,orbitInclination:(M%2===0?1:-1)*(.14+a()*.1),orbitPhase0:.8+M*2.1+a()*.4,orbitalSpeed:F,orbitalPeriod:D,rotationPeriod:2200+a()*2600,axialTilt:.42+a()*.4,parentId:null,atmosphere:z.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:z.terrain})}let A=e?.cometCount??2;for(let M=0;M<A;M++){let b=eo[(Math.floor(a()*eo.length)+M*3)%eo.length],U=80+a()*35,I=.72+a()*.35,B=I/1e3*U*U,R=312e3+M*126e3+a()*36e3,F=.52+a()*.14,D=Math.sqrt(v.mu/R),z=2*Math.PI*R/D,_=aa("comet_nucleus",a,U,t+(M+1)*65537);f.push({id:`comet-${M}`,name:b,category:"comet",biome:"comet_nucleus",landable:!0,radius:U,mu:B,surfaceGravity:I,soiRadius:Math.max(U*16,2200),orbitRadius:R,orbitEccentricity:F,orbitInclination:(M%2===0?1:-1)*(.18+a()*.14),orbitPhase0:M===0?.38:2.35+a()*.6,orbitalSpeed:D,orbitalPeriod:z,rotationPeriod:520+a()*440,axialTilt:.4+a()*.5,parentId:null,atmosphere:_.atmosphere,rings:{enabled:!1,innerRadius:1.5,outerRadius:2,tiltRad:0,colorInner:"#ffffff",colorOuter:"#888888",opacity:0},terrain:_.terrain,cometTail:{enabled:!0,comaRadius:2.9,tailLengthKm:4800+a()*2e3,ionColorHex:M===0?"#4be0ff":"#74c6ff",dustColorHex:M===0?"#ffe1ad":"#ffd29d"}})}return{seed:t,id:c,name:i,sector:n,galacticPosLy:r,star:v,planets:f,asteroidBelts:w}}function dt(o,e,t){let a=2*Math.PI/o.orbitalPeriod,s=o.orbitPhase0+a*t,i=Math.atan2(Math.sin(s),Math.cos(s)),n=o.orbitEccentricity,r=i+n*Math.sin(i);for(let M=0;M<8;M++){let b=r-n*Math.sin(r)-i,U=1-n*Math.cos(r);r-=b/Math.max(1e-6,U)}let c=Math.cos(r),l=Math.sin(r),h=o.orbitRadius,u=h*Math.sqrt(Math.max(1e-6,1-n*n)),d=h*(c-n),m=u*l,g=Math.cos(o.orbitInclination),p=Math.sin(o.orbitInclination),v=d,S=m*p,C=m*g,P=a/Math.max(1e-6,1-n*c),f=-h*l*P,w=u*c*P,x=f,y=w*p,A=w*g;if(o.parentId){let M=e.find(b=>b.id===o.parentId);if(M){let b=dt(M,e,t);v+=b.position[0],S+=b.position[1],C+=b.position[2],x+=b.velocity[0],y+=b.velocity[1],A+=b.velocity[2]}}return{position:[v,S,C],velocity:[x,y,A]}}function zt(o,e){let t=Math.max(1,o.rotationPeriod||1800),a=e/t*Math.PI*2,s=o.axialTilt||0,i=Math.sin(s*.5),n=Math.cos(s*.5),r=Math.sin(a*.5),c=Math.cos(a*.5);return[-i*r,n*r,i*c,n*c]}function Wo(o,e){let t=o[0],a=o[1],s=o[2],i=o[3],n=e[0],r=e[1],c=e[2],l=2*(a*c-s*r),h=2*(s*n-t*c),u=2*(t*r-a*n);return[n+i*l+(a*u-s*h),r+i*h+(s*l-t*u),c+i*u+(t*h-a*l)]}function Pt(o,e,t){return Wo(zt(o,e),t)}function wt(o,e,t){let a=zt(o,e);return Wo([-a[0],-a[1],-a[2],a[3]],t)}var Dt={name:"APHELION-IV",hull:"vanguard",engine:"methalox",wings:"delta",gear:"quad_struts",utility:"solar_wings",finish:"ceramic_white"},ri={vanguard:{dryMass:24,fuelCap:72,drag:.75,heat:86,rcs:1.25},meridian:{dryMass:32,fuelCap:105,drag:1,heat:78,rcs:1},atlas:{dryMass:46,fuelCap:145,drag:1.28,heat:94,rcs:.85}},ni={methalox:{mass:7.5,thrustKN:12500,isp:720,core:"#e4f0ff",outer:"#5b8cff"},nerva:{mass:11,thrustKN:8800,isp:1620,core:"#fff3d6",outer:"#ff9640"},vasimr:{mass:9,thrustKN:6400,isp:3600,core:"#d9ffff",outer:"#22c8ff"}},li={delta:{mass:4.5,dragMult:.86,heatBonus:10,rcsBonus:.15},shroud:{mass:2.2,dragMult:.68,heatBonus:4,rcsBonus:.05},swept:{mass:5.4,dragMult:.94,heatBonus:6,rcsBonus:.28}},ci={quad_struts:{mass:2.4,rcsPenalty:0},hydraulic_skids:{mass:3.6,rcsPenalty:.04},crater_legs:{mass:4.4,rcsPenalty:.08}},di={solar_wings:{mass:1.8,fuelBonus:0,heatBonus:0,ispBonus:40},deep_dish:{mass:2,fuelBonus:0,heatBonus:2,ispBonus:20},radiators:{mass:2.6,fuelBonus:0,heatBonus:16,ispBonus:55},aux_tanks:{mass:3.4,fuelBonus:48,heatBonus:0,ispBonus:0}},va={ceramic_white:{label:"Ceramic Thermal",primaryHex:"#dde2e8",secondaryHex:"#252a32",accentHex:"#d97724",metalness:.18,roughness:.44,clearcoat:.35},brushed_titanium:{label:"Brushed Titanium",primaryHex:"#9da7b3",secondaryHex:"#3c434d",accentHex:"#5ca9e6",metalness:.86,roughness:.28,clearcoat:.15},gold_foil:{label:"Kapton Gold MLI",primaryHex:"#cfa144",secondaryHex:"#26282e",accentHex:"#e6e8ec",metalness:.92,roughness:.22,clearcoat:.4},obsidian_stealth:{label:"Obsidian Carbon",primaryHex:"#282d36",secondaryHex:"#15181e",accentHex:"#e05a33",metalness:.42,roughness:.52,clearcoat:.25},orbital_orange:{label:"Flight Test Orange",primaryHex:"#c85a27",secondaryHex:"#d8dce2",accentHex:"#1e242c",metalness:.24,roughness:.38,clearcoat:.45}};function Nt(o){let e=ri[o.hull],t=ni[o.engine],a=li[o.wings],s=ci[o.gear],i=di[o.utility],n=e.dryMass+t.mass+a.mass+s.mass+i.mass,r=e.fuelCap+i.fuelBonus,c=n+r,l=t.isp+i.ispBonus,h=9.80665,u=l*h*Math.log(c/n),d=t.thrustKN/(c*h);return{dryMassTons:Number(n.toFixed(1)),fuelCapacityTons:Number(r.toFixed(1)),maxThrustKN:t.thrustKN,ispSeconds:l,totalDeltaVMs:Math.round(u),surfaceTWR:Number(d.toFixed(2)),dragCoefficient:Number((e.drag*a.dragMult).toFixed(2)),heatTolerance:Math.min(100,e.heat+a.heatBonus+i.heatBonus),rcsTorque:Number(Math.max(.5,e.rcs+a.rcsBonus-s.rcsPenalty).toFixed(2)),plumeColorCore:t.core,plumeColorOuter:t.outer}}function Pe(o){return Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2])}function We(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function De(o,e){return[o[0]+e[0],o[1]+e[1],o[2]+e[2]]}function oe(o,e){return[o[0]*e,o[1]*e,o[2]*e]}function gt(o,e){return o[0]*e[0]+o[1]*e[1]+o[2]*e[2]}function ot(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function ie(o){let e=Pe(o);return e<1e-12?[0,1,0]:[o[0]/e,o[1]/e,o[2]/e]}function Lt(o,e,t){let a=null,s=null,i=null;for(let n of e.planets){let r=dt(n,e.planets,t),c=Pe(We(o,r.position)),l={body:n,bodyPos:r.position,bodyVel:r.velocity,distanceKm:c};(!i||c<i.distanceKm)&&(i=l),c<=n.soiRadius&&(n.parentId?(!a||c<a.distanceKm)&&(a=l):(!s||c<s.distanceKm)&&(s=l))}return a||s||i}function qo(o,e,t,a){let s=Math.max(1e-6,Pe(o)),i=Pe(e),r=.5*(i*i)-t/s,c=ot(o,e),l=Pe(c),h=ot(e,c),u=[h[0]/t-o[0]/s,h[1]/t-o[1]/s,h[2]/t-o[2]/s],d=Pe(u),m=r>=0||d>=.999,g=Math.abs(r)>1e-9?-t/(2*r):1e9,p=l*l/t,v=p/(1+d),S=m?1/0:p/Math.max(1e-5,1-d),C=v-a,P=m?1/0:S-a,f=!m&&g>0?2*Math.PI*Math.sqrt(g*g*g/t):1/0,w=Math.sqrt(2*t/s)*1e3,x=Math.sqrt(t/s)*1e3;return{semiMajorAxisKm:g,eccentricity:d,apoapsisKm:P,periapsisKm:C,orbitalPeriodS:f,speedMs:i*1e3,escapeSpeedMs:w,circularSpeedMs:x,isEscaping:m}}function ga(o,e){if(!o.atmosphere.enabled||e>=o.atmosphere.height)return 0;let t=Math.max(0,e),a=o.atmosphere.surfacePressureAtm*Math.exp(-t/Math.max(.5,o.atmosphere.scaleHeight)),s=Math.max(0,Math.min(1,(o.atmosphere.height-t)/(o.atmosphere.height*.18)));return a*s}function oa(o,e,t=6){let a=_t(e,o.terrain,t);return o.radius+a.elevationKm}function At(o,e){let t=ie(e),a=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],s=ie(ot(a,t)),i=ot(t,s),n=Math.min(18e-5,.008/o.radius),r=oa(o,t,7),c=ie(De(t,oe(s,n))),l=ie(De(t,oe(i,n))),h=oa(o,c,7),u=oa(o,l,7),d=oe(t,r),m=oe(c,h),g=oe(l,u),p=We(m,d),v=We(g,d),S=ie(ot(p,v));gt(S,t)<0&&(S=oe(S,-1));let C=Math.max(-1,Math.min(1,gt(S,t))),P=Math.acos(C)*180/Math.PI;return{normal:S,slopeDeg:P,surfaceRadiusKm:r}}function Ko(o,e,t,a,s,i=!1){return i?"hyperdrive":o?"landed":s>t.soiRadius?"deep_space":e<12?"descent":t.atmosphere.enabled&&e<t.atmosphere.height?"atmosphere":(!a.isEscaping&&a.periapsisKm>0,"orbit")}function jo(o,e){return!o&&e>=4}function ao(o,e){let t=Math.max(0,Math.min(1,o));if(t<=.001)return 0;let s=Math.pow(t,2.4)*26e3,i=Math.max(.06,Math.min(1,e/14e3));return s*i}function ya(o,e){let t=Math.max(0,Math.min(1,o)),a=Math.max(0,Math.min(1.2,e)),s=Math.min(1,a),i=1-s,n=s>.02?Math.sin(s*Math.PI)*.92+s*.25:0;return{targetFovDeg:56+Math.pow(t,1.15)*16+s*5,spearLengthScale:Math.pow(t,1.45)*.6+s*.4,tunnelOpacity:Math.min(1,Math.pow(t,1.1)*.55+s*.25),bowShockOpacity:Math.min(1,Math.pow(t,.9)*.5+s*.3),shockwaveProgress:i,shockwaveOpacity:Math.min(.95,n*.75)}}function Qo(o,e,t,a=.36){let s=dt(o,e,t),i=o.radius*(1+a),n=ie(oe(s.position,-1)),c=ie(ot([0,1,0],n)),l=ie([n[0]*.62+c[0]*.72+0,.26,n[2]*.62+c[2]*.72]),h=ie(ot([0,1,0],l)),u=Math.sqrt(o.mu/i),d=De(s.position,oe(l,i)),m=De(s.velocity,oe(h,u));return{position:d,velocity:m,forward:h,up:l}}function Yo(o,e,t){let a=dt(o,e,t),s=ie(oe(a.position,-1)),i=ie(ot([0,1,0],s)),n=ie([s[0]*.15+i[0]*.99,s[1]*.15+i[1]*.99,s[2]*.15+i[2]*.99]),r=o.radius*4,c=De(a.position,oe(n,r)),l=null,h=1/0;for(let C of e){if(C.id===o.id||C.category!=="planet")continue;let P=Pe(We(dt(C,e,t).position,a.position));P<h&&(h=P,l=C)}let u=ie(We(a.position,c)),d=u;if(l){let C=dt(l,e,t).position,P=ie(We(C,c));d=ie(De(oe(u,.72),oe(P,.28)))}let m=ie(ot([0,1,0],n)),g=Math.sqrt(o.mu/r),p=De(a.velocity,oe(m,g)),v=[0,1,0],S=ie(We(v,oe(d,gt(v,d))));return{position:c,velocity:p,forward:d,up:S,secondaryId:l?l.id:null}}function Xo(o){let e=o.safeOrbitRadius,t=o.isBlackHole?.31:o.isPulsar?.28:.2,a=Math.cos(t),s=Math.sin(t),i=ie([a*.85,s,a*.52]),n=ie(ot([0,1,0],i)),r=Math.sqrt(o.mu/e),c=ie(oe(i,-1)),l=ie(ot(c,ot([0,1,0],c))),h=ie([c[0]+l[0]*.08,c[1]+l[1]*.08,c[2]+l[2]*.08]),u=ie(ot(h,ot([0,1,0],h)));return{position:oe(i,e),velocity:oe(n,r),forward:h,up:u}}function yt(o,e,t){if(o===e)return t<o?0:1;let a=Math.max(0,Math.min(1,(t-o)/(e-o)));return a*a*(3-2*a)}function Zo(o,e){let t=Math.max(20,e),a=Math.max(0,o),s=Math.min(185,Math.max(36,t*.92)),i=Math.min(48,s*.34),n=Math.min(i,34,Math.max(10,t*.42)),r=Math.min(8.5,n*.28),c=a<s,l=a<n,h=1-yt(i,s,a),u=1-yt(r,n,a),d=1-yt(2.6,7.5,a),m=1-yt(2.2,6.5,a),g=1-yt(1,3.2,a),p=1-yt(.06,.18,a),v=1-yt(5.5,14,a),S=1-yt(4,10.5,a),C=1-yt(.08,.22,a);return{mesoActive:c,microActive:l,mesoWeight:h,microWeight:u,rockFade:m,treeFade:d,shadowFade:g,grassFade:p,farTreeFade:v,farRockFade:S,farGrassFade:C}}function Jo(o,e){let t=Math.max(Math.abs(o),Math.abs(e));return 1-yt(.29,.48,t)}function Tt(o){return Math.max(0,Math.min(1,o))}function lt(o,e,t){return o+(e-o)*t}function sa(o,e,t,a,s,i){if(!o||e<=.001||t<=.1)return{opticalDepth:0,thicknessClass:"none",zenithColor:[0,0,0],midSkyColor:[0,0,0],horizonColor:[0,0,0],horizonPower:8,zenithSkyOpacity:0,dayStarVisibilityMax:1,limbDensity:0,aerialHazeScale:0,sunsetStrength:0};let n=t/Math.max(20,a),r=Math.pow(Math.max(.02,e),.72)*(.65+n*3.1),c=Math.max(.06,Math.min(3.8,r)),l=e<.12?"tenuous":e<.58?"thin":e<1.48?"earthlike":e<2.6?"thick":"superdense",h=1-yt(.18,.92,c),u=yt(1.15,2.85,c),[d,m,g]=s,[p,v,S]=i,C=lt(.56,.14,h)*lt(1,1.24,u),P=[Tt(lt(d*.42,d*.54+p*.18,u)*C),Tt(lt(m*.58,m*.76+v*.14,u)*C),Tt(lt(g*.92,g*.82+S*.16,u)*C)],f=lt(.86,.42,h)*lt(1,1.18,u),w=[Tt(lt(d*.62,d*.55+p*.34,u)*f),Tt(lt(m*.82,m*.78+v*.24,u)*f),Tt(lt(g*.98,g*.72+S*.22,u)*f)],x=lt(.16,.54,u)+h*.18,y=lt(.95,.68,h)*lt(1,1.15,u),A=[Tt(lt(d*.86+.12,p*1.05,x)*y),Tt(lt(m*.92+.14,v*.98,x)*y),Tt(lt(g*.98+.16,S*.86,x)*y)],M=lt(lt(4.6,7.6,h),2.1,u),b=Tt(lt(.98,.44,h)+u*.02),U=Tt(h*.62),I=Math.max(.28,Math.min(2.6,.45+c*.72)),B=Math.max(.14,Math.min(2.4,.24+c*.68)),R=Math.max(.25,Math.min(1.65,.52+c*.36));return{opticalDepth:c,thicknessClass:l,zenithColor:P,midSkyColor:w,horizonColor:A,horizonPower:M,zenithSkyOpacity:b,dayStarVisibilityMax:U,limbDensity:I,aerialHazeScale:B,sunsetStrength:R}}var hi=500;function es(o){o.sort((t,a)=>a.distSq-t.distSq);let e=Math.max(hi,20+o.length*10);for(let t=0;t<o.length;t++)o[t].baseOrder=10+t*10,o[t].localSkyOrder=e;return o}function ia(o,e,t,a){let s=t?Math.max(0,a*e):0,i=Math.max(s+3.2,e*.48,5.2),n=Math.max(i+3.4,o*.86);return{baseAlt:Math.max(i,n-Math.max(3.4,(n-s)*.34)),topAlt:n}}function ts(o,e,t,a,s){let i=s?s.baseAlt:5.2,n=s?s.topAlt:Math.max(8.6,t*.86);return!a||o>=n+.15?{mode:"planet",radiusKm:e+n,frontSide:!0}:o<i?{mode:"planet",radiusKm:e+n,frontSide:!1}:{mode:"camera",radiusKm:.14,frontSide:!1}}var G=globalThis.THREE,kt=`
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

  // Body-local weather shared by the cloud layer and its projected shadows.
  float sampleCloudDensity(vec3 dir, float timeS, float seedOffset, float coverage, float footprint) {
    float drift = timeS * 0.000018;
    float cd = cos(drift);
    float sd = sin(drift);
    vec3 p = vec3(dir.x * cd - dir.z * sd, dir.y, dir.x * sd + dir.z * cd);

    vec3 q = vec3(p.x * 2.5, p.y * 4.0, p.z * 2.5) + seedOffset;
    float w1 = fbm3(q * 1.15);
    float w2 = fbm3(q * 2.25 + vec3(w1 * 1.4, -w1 * 0.9, w1 * 1.1));
    vec3 warped = q + vec3(w2 * 1.05, w1 * 0.44, -w2 * 0.98);

    float front = fbm5(warped * 1.85);
    float scud = fbm3(warped * 14.0 + vec3(3.1, -2.4, 1.7));
    float wisps = fbm3(warped * vec3(38.0, 118.0, 52.0) + scud * 0.72);
    float cells = vnoise(p * 510.0 + scud * 1.8) * (1.0 - smoothstep(0.001, 0.004, footprint));
    float small = vnoise(p * 1450.0 + wisps) * (1.0 - smoothstep(0.0004, 0.0016, footprint));
    float field = front + scud * 0.51 + wisps * mix(0.31, 0.12, smoothstep(0.002, 0.01, footprint))
      + cells * 0.20 + small * 0.10;
    float threshold = mix(0.25, -0.12, clamp(coverage, 0.0, 1.0));
    return smoothstep(threshold - 0.052, threshold + 0.23, field) * (0.91 + 0.21 * cells + 0.18 * small);
  }

  float cloudTransmission(vec3 d, vec3 localSun, float layer, float time, float seed, float coverage, float footprint) {
    float sunHeight = max(0.0, dot(localSun, d));
    float offset = sqrt(sunHeight * sunHeight + layer * (2.0 + layer)) - sunHeight;
    vec3 shadowDir = normalize(d + localSun * offset);
    return 1.0 - min(1.0, sampleCloudDensity(shadowDir, time, seed * 0.25, coverage, footprint)) * 0.56;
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
`;function as(o,e){let t=ia(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel),a=o.biome==="terrestrial"?0:o.biome==="arid_canyon"?1:o.biome==="cryogenic"?2:o.biome==="volcanic"?3:o.biome==="gas_giant"?4:o.biome==="barren_crater"?5:o.biome==="ocean_archipelago"?6:o.biome==="emerald_jungle"?7:o.biome==="ringed_ice_giant"?8:o.biome==="dwarf_ice"?9:o.biome==="comet_nucleus"?10:11,s=sa(o.atmosphere.enabled,o.atmosphere.surfacePressureAtm,o.atmosphere.height,o.radius,o.atmosphere.rayleighColor,o.atmosphere.mieColor);return new G.ShaderMaterial({uniforms:{uSunDir:{value:new G.Vector3(1,0,0)},uSunColor:{value:new G.Color(16774370)},uPlanetCenter:{value:new G.Vector3},uPatchOrigin:{value:new G.Vector3},uPatchWorldOrigin:{value:new G.Vector3},uPlanetRadius:{value:o.radius},uAtmoHeight:{value:o.atmosphere.enabled?o.atmosphere.height:0},uScaleHeight:{value:o.atmosphere.scaleHeight},uAtmoPressure:{value:o.atmosphere.enabled?o.atmosphere.surfacePressureAtm:0},uOpticalDepth:{value:s.opticalDepth},uAerialScale:{value:s.aerialHazeScale},uSunsetStrength:{value:s.sunsetStrength},uAtmoZenithCol:{value:new G.Vector3(...s.zenithColor)},uAtmoHorizonCol:{value:new G.Vector3(...s.horizonColor)},uRayleighColor:{value:new G.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new G.Vector3(...o.atmosphere.mieColor)},uCloudCoverage:{value:o.atmosphere.enabled?o.atmosphere.cloudCoverage:0},uTime:{value:0},uSeed:{value:o.terrain.seed%1e3*.137},uTerrainSeed:{value:o.terrain.seed>>>0},uRidgeSharpness:{value:o.terrain.ridgeSharpness??.5},uBiome:{value:a},uHasOcean:{value:o.terrain.hasOcean?1:0},uOceanLevel:{value:o.terrain.oceanLevel},uMaxElev:{value:o.terrain.maxElevation},uOceanColor:{value:new G.Vector3(...o.terrain.oceanColor)},uLowColor:{value:new G.Vector3(...o.terrain.lowColor)},uMidColor:{value:new G.Vector3(...o.terrain.midColor)},uHighColor:{value:new G.Vector3(...o.terrain.highColor)},uPeakColor:{value:new G.Vector3(...o.terrain.peakColor)},uRoughnessBase:{value:o.terrain.roughnessBase},uCoreColor:{value:new G.Vector3(...o.terrain.coreColor||[.3,.3,.3])},uCloudAltKm:{value:o.atmosphere.cloudAltitude||1},uWeatherHeight:{value:(t.baseAlt+t.topAlt)*.5},uCamAltitudeKm:{value:200},uDiscardNormal:{value:new G.Vector3(0,1,0)},uDiscardUAxis:{value:new G.Vector3(1,0,0)},uDiscardVAxis:{value:new G.Vector3(0,0,1)},uDiscardCenterUV:{value:new G.Vector2(0,0)},uDiscardHalfSpan:{value:-1},uGrassAlbedo:{value:e.grassAlbedo},uGrassNormal:{value:e.grassNormal},uRockAlbedo:{value:e.rockAlbedo},uRockNormal:{value:e.rockNormal},uSoilAlbedo:{value:e.soilAlbedo},uSoilNormal:{value:e.soilNormal},uSandAlbedo:{value:e.sandAlbedo},uSandNormal:{value:e.sandNormal},uGrassMean:{value:new G.Vector3(...e.detailMeans.grass)},uRockMean:{value:new G.Vector3(...e.detailMeans.rock)},uSoilMean:{value:new G.Vector3(...e.detailMeans.soil)},uSandMean:{value:new G.Vector3(...e.detailMeans.sand)},uBodyMat:{value:new G.Matrix3},uInvBodyMat:{value:new G.Matrix3}},vertexShader:`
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
      uniform float uAtmoHeight;
      uniform float uScaleHeight;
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
      ${zo}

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
        float bandNear = 1.0 - smoothstep(0.15, 1.8, distToCam);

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
          float twilight = exp(-pow((ndl - 0.02) * 6.8, 2.0));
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
        vec3 refAxis = abs(d.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(refAxis, d));
        vec3 B = cross(d, T);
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
        vec3 surfNormal = normalize(mix(baseNormal, regionalN, smoothstep(0.12, 1.5, distToCam)));
        vec3 localSurfN = safeNormalize(uInvBodyMat * surfNormal, d);

        // True terrain slope (0 = level meadow, 1 = vertical cliff)
        float slope = clamp(1.0 - dot(surfNormal, sphereUp), 0.0, 1.0);
        float cliffMask = smoothstep(0.050, 0.20, slope);
        float talusMask = smoothstep(0.020, 0.10, slope) * (1.0 - cliffMask);

        // Polar ice cap latitude
        float absLat = abs(d.y);
        float iceCap = smoothstep(0.76, 0.91, absLat + (elevGeo - 0.15) * 0.14);

        // Coastline & true bathymetry synced to unclamped CPU terrain height
        float oceanCut = uOceanLevel;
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
            if (temperate) {
              float shallows = exp(-depth * (uBiome == 6 ? 22.0 : 32.0));
              vec3 ocean = uOceanColor * vec3(0.32, 0.195, 0.155) + vec3(0.004, 0.004, 0.003);
              vec3 reef = shallowScatter * vec3(0.58, 0.52, 0.42);
              albedo = mix(ocean, reef, shallows) * (1.0 + coastNoise * 0.42);
            }

            // Animated rolling coastal surf foam (attenuates cleanly at orbital altitudes so space view stays natural!)
            float foamDistFade = 1.0 - smoothstep(4.5, 42.0, distToCam);
            float surfWave = 0.5;
            float foamNoise = 0.5;
            if (foamDistFade > 0.0) {
              surfWave += 0.5 * sin(depth * 320.0 - uTime * 2.2 + fbm3(kmPos * 9.5) * 4.0);
              foamNoise += fbm3(kmPos * 32.0 + vec3(uTime * 0.12, 0.0, -uTime * 0.09)) * 0.5;
            }
            float shoreFoam = (1.0 - smoothstep(0.0, 0.009, depth)) * smoothstep(0.32, 0.78, foamNoise * 0.65 + surfWave * 0.55) * mix(0.22, 1.0, foamDistFade);
            float openCap = smoothstep(0.76, 0.94, foamNoise) * bandNear * 0.24 * (1.0 - shelf);
            float totalFoam = clamp(shoreFoam * 0.80 + openCap, 0.0, 0.88);
            // Surf foam fades out on the night side and blends toward the land tone, so the coastline never reads as a white line in the dark
            float foamDay = smoothstep(-0.12, 0.2, dot(sphereUp, sunDir));
            totalFoam *= mix(0.3, 1.0, foamDay);
            vec3 foamCol = mix(vec3(0.86, 0.92, 0.96), vec3(0.52, 0.47, 0.38), 0.5);
            albedo = mix(albedo, foamCol, totalFoam);

            N = evalOceanWaveNormal(sphereUp, normalize(uBodyMat * T), normalize(uBodyMat * B), kmPos, distToCam, uTime, shelf);
            roughness = mix(mix(0.055, 0.12, shelf), 0.58, totalFoam);
            if (temperate) roughness = mix(0.25 + coastNoise * 0.065, 0.58, totalFoam);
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
        float spec = ggxSpecular(N, V, sunDir, roughness) * specStrength * terminator * cloudShadow;
        if (temperate && isOcean) spec *= 0.031;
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
        if (temperate) {
          color *= isOcean ? 0.42 : 0.51;
          color += uRayleighColor * daySkyFactor * smoothstep(0.2, 40.0, distToCam) * (0.009 + 0.034 * oneMinusNdotV);
        }

        // ========================
        // THICKNESS-DEPENDENT AERIAL PERSPECTIVE (Thin = Crystal Clear; Thick = Rich Tinted Horizon Haze!)
        // ========================
        if (uAtmoHeight > 0.5 && uOpticalDepth > 0.03) {
          float viewGrazing = max(1e-4, 1.0 - max(0.0, dot(sphereUp, V)));
          float dayFactor = smoothstep(-0.16, 0.30, ndlSphere);
          float twilight = exp(-pow((ndlSphere - 0.01) * (7.2 / max(0.55, uSunsetStrength)), 2.0));

          float radialAlt = max(0.0, length(cameraPosition - uPlanetCenter) - uPlanetRadius);
          float insideAtmo = (1.0 - smoothstep(0.0, uAtmoHeight * 0.94, radialAlt))
            * exp(-radialAlt / max(1.0, uScaleHeight * 1.45));
          float aerialDist = 1.0 - exp(-distToCam * 0.024 * uAerialScale);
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
          float shoreFeather = 1.0 - smoothstep(0.0, temperate ? 0.002 : 0.008, abs(rawElev - oceanCut));
          if (shoreFeather > 0.01) {
            // Wet-sand shoreline lit with the same terms as the surrounding surface, so it fades with the land at night
            vec3 wetSandAlb = uBiome == 6 ? vec3(0.44, 0.38, 0.26) : vec3(0.28, 0.25, 0.18);
            vec3 wetSandLit = wetSandAlb * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb);
            color = mix(color, wetSandLit, shoreFeather * (temperate ? 0.18 : 0.36));
          }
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
    `,toneMapped:!1})}function os(o){let e=o.radius+o.atmosphere.height,t=o.terrain.hasOcean?o.terrain.oceanLevel*o.terrain.maxElevation:-o.terrain.maxElevation*.65,a=Math.max(o.radius*.92,o.radius+t-o.radius*.003),s=sa(o.atmosphere.enabled,o.atmosphere.surfacePressureAtm,o.atmosphere.height,o.radius,o.atmosphere.rayleighColor,o.atmosphere.mieColor);return new G.ShaderMaterial({uniforms:{uPlanetCenter:{value:new G.Vector3},uSunDir:{value:new G.Vector3(1,0,0)},uPlanetRadius:{value:o.radius},uGroundRadius:{value:a},uAtmoRadius:{value:e},uScaleHeight:{value:o.atmosphere.scaleHeight},uRayleighColor:{value:new G.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new G.Vector3(...o.atmosphere.mieColor)},uOpticalDepth:{value:s.opticalDepth},uDensityScale:{value:s.limbDensity},uZenithColor:{value:new G.Vector3(...s.zenithColor)},uMidSkyColor:{value:new G.Vector3(...s.midSkyColor)},uHorizonColor:{value:new G.Vector3(...s.horizonColor)},uHorizonPower:{value:s.horizonPower},uZenithSkyOpacity:{value:s.zenithSkyOpacity},uSunsetStrength:{value:s.sunsetStrength}},vertexShader:`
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

      ${kt}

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
        float insideAtmo = (1.0 - smoothstep(0.0, atmoThickness * 0.94, camAlt))
          * exp(-camAlt / max(1.0, uScaleHeight * 1.45));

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
        float orbitalAir = (1.0 - insideAtmo) * smoothstep(0.1, 0.7, uOpticalDepth);
        float outerFade = exp(-max(0.0, rayMinR - uPlanetRadius) / (atmoThickness * 0.095));
        alpha *= mix(1.0, 0.35 + 0.65 * outerFade, orbitalAir);
        col *= mix(vec3(1.0), vec3(0.55, 0.65, 0.84) * (0.36 + 0.64 * outerFade), orbitalAir);
        col += vec3(0.52, 0.61, 0.66) * orbitalAir * outerFade * outerFade * alpha;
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
    `,transparent:!0,depthWrite:!1,side:G.BackSide,blending:G.CustomBlending,blendEquation:G.AddEquation,blendSrc:G.OneFactor,blendDst:G.OneMinusSrcAlphaFactor,toneMapped:!1})}function ss(o){let e=ia(o.atmosphere.cloudAltitude,o.terrain.maxElevation,o.terrain.hasOcean,o.terrain.oceanLevel);return new G.ShaderMaterial({uniforms:{uSunDir:{value:new G.Vector3(1,0,0)},uPlanetCenter:{value:new G.Vector3},uPlanetRadius:{value:o.radius},uTime:{value:0},uCoverage:{value:o.atmosphere.cloudCoverage},uCloudTint:{value:new G.Vector3(...o.atmosphere.cloudTint)},uRayleighColor:{value:new G.Vector3(...o.atmosphere.rayleighColor)},uMieColor:{value:new G.Vector3(...o.atmosphere.mieColor)},uSeed:{value:o.terrain.seed%1e3*.137*.25},uOpacityMult:{value:1},uCamAltitudeKm:{value:200},uCloudAltitudeKm:{value:o.atmosphere.cloudAltitude},uCloudBaseAlt:{value:e.baseAlt},uCloudTopAlt:{value:e.topAlt},uAtmoHeight:{value:o.atmosphere.height},uInvBodyMat:{value:new G.Matrix3}},vertexShader:`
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

      varying vec3 vWorldPos;

      ${kt}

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
      float sampleCumulusMacro(vec3 worldPos, float cloudBaseR, float cloudTopR, float localCov, out vec3 pKm, out float hNorm) {
        vec3 rel = worldPos - uPlanetCenter;
        float r = length(rel);
        hNorm = clamp((r - cloudBaseR) / max(0.5, cloudTopR - cloudBaseR), 0.0, 1.0);
        pKm = vec3(0.0);
        if (localCov <= 0.02 || hNorm <= 0.001 || hNorm >= 0.999) return 0.0;

        vec3 dir = normalize(uInvBodyMat * (rel / max(0.001, r)));
        pKm = dir * uPlanetRadius + vec3(uTime * 0.014, uSeed * 4.7, -uTime * 0.009);

        // Flat condensation cloud base + rounded towering cauliflower dome top scaled by local weather intensity
        float topCutoff = clamp(0.48 + localCov * 0.52, 0.48, 1.0);
        float heightProfile = smoothstep(0.0, 0.12, hNorm) * (1.0 - smoothstep(0.18, topCutoff, hNorm));
        if (heightProfile <= 0.001) return 0.0;

        vec3 cell = pKm * 0.24 + dir * (hNorm * 1.8);
        float billow = 0.78 - 0.38 * abs(vnoise(cell)) + 0.18 * vnoise(cell * 2.6);
        return smoothstep(0.025, 0.62, billow * heightProfile * localCov);
      }

      // Full-detail volumetric cumulus density with crisp cauliflower edge carving
      float sampleVolumetricCumulus(vec3 worldPos, float cloudBaseR, float cloudTopR, float macroWeather) {
        vec3 pKm;
        float hNorm;
        float cloud = sampleCumulusMacro(worldPos, cloudBaseR, cloudTopR, macroWeather, pKm, hNorm);
        if (cloud <= 0.002) return 0.0;

        float wFine = vnoise(pKm * 1.15 + vec3(4.1, hNorm * 2.6, 1.7)) * 0.5 + 0.5;
        float erosion = (1.0 - wFine) * 0.26 * (1.0 - cloud * 0.55);
        return clamp((cloud - erosion) * 1.75, 0.0, 1.0);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 sunDir = normalize(uSunDir);
        vec3 camRel = cameraPosition - uPlanetCenter;
        float camRadialAlt = max(0.0, length(camRel) - uPlanetRadius);

        // Resolve distant weather as a single layer, retaining the volume for fly-throughs.
        float orbital = smoothstep(15.0, 95.0, camRadialAlt - uCloudTopAlt);
        vec3 ro = cameraPosition;
        vec3 rd = normalize(vWorldPos - cameraPosition);
        vec4 deck = vec4(0.0);
        if (orbital > 0.0) {
          float radius = uPlanetRadius + 0.5 * (uCloudBaseAlt + uCloudTopAlt);
          vec2 hit = raySphereCloud(ro, rd, uPlanetCenter, radius);
          vec3 up = normalize(camRel + rd * min(hit.x, -dot(camRel, rd)));
          vec3 local = uInvBodyMat * up;
          float density = sampleCloudDensity(local, uTime, uSeed, uCoverage, length(fwidth(local)));
          vec3 gradient = surfaceGradient(local, density);
          vec3 normal = normalize(local - gradient * 0.0011);
          float facing = max(0.0, dot(normal, uInvBodyMat * sunDir));
          float day = smoothstep(-0.10, 0.32, dot(up, sunDir));
          float view = max(0.0, dot(up, -rd));
          vec3 light = vec3(0.12, 0.14, 0.18) + vec3(1.0, 0.98, 0.93) * facing * (0.29 + 0.42 * density);
          light += uRayleighColor * 0.095 * (1.0 - view);
          deck.rgb = pow(acesFilmic(light * uCloudTint * day), vec3(1.0 / 2.2));
          deck.a = min(density, 1.0) * smoothstep(0.12, 0.38, view) * uOpacityMult * (0.12 + 0.84 * day);
          if (orbital >= 1.0) {
            if (deck.a < 0.008) discard;
            gl_FragColor = deck;
            return;
          }
        }

        vec4 volCol = vec4(0.0);
        {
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
            const int MARCH_STEPS = 16;
            float marchLen = tEnd - tStart;
            float stepLen = marchLen / float(MARCH_STEPS);
            // Oblique rays cross several weather cells. Anchor each sample to the
            // same rotating field as the orbital layer, including inside the deck.
            vec3 weatherDir = normalize(camRel + rd * (0.5 * (tStart + tEnd)));
            float mid = sampleCloudDensity(uInvBodyMat * weatherDir, uTime, uSeed, uCoverage, 0.0);
            float edgeWeight = smoothstep(1.0, 6.0, marchLen * length(cross(rd, weatherDir)));
            vec2 edges = vec2(mid);
            if (edgeWeight > 0.0) {
              vec3 a = normalize(camRel + rd * (tStart + marchLen * 0.12));
              vec3 b = normalize(camRel + rd * (tEnd - marchLen * 0.12));
              edges = mix(edges, vec2(sampleCloudDensity(uInvBodyMat * a, uTime, uSeed, uCoverage, 0.0),
                sampleCloudDensity(uInvBodyMat * b, uTime, uSeed, uCoverage, 0.0)), edgeWeight);
            }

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
              if (max(mid, max(edges.x, edges.y)) <= 0.02) break;
              float f = (float(i) + jitter) / float(MARCH_STEPS);
              float macroWeather = mix(mid, f < 0.5 ? edges.x : edges.y, smoothstep(0.0, 0.38, abs(f - 0.5)));
              float t = tStart + f * marchLen;
              vec3 pos = ro + rd * t;
              float dens = sampleVolumetricCumulus(pos, cloudBaseR, cloudTopR, macroWeather);
              if (dens > 0.008) {
                vec3 dummyP;
                float dummyH;
                float sunOD = sampleCumulusMacro(pos + sunDir * 1.45, cloudBaseR, cloudTopR, macroWeather, dummyP, dummyH);

                float hFrac = clamp((length(pos - uPlanetCenter) - cloudBaseR) / (cloudTopR - cloudBaseR), 0.0, 1.0);
                float beer = max(exp(-sunOD * 2.35), 0.16 * exp(-sunOD * 0.42));
                float topSunBoost = 0.32 + 0.85 * smoothstep(0.08, 0.72, hFrac);
                float powder = 1.0 - 0.52 * exp(-dens * 4.5);

                vec3 directScatter = midSunCol * beer * topSunBoost * powder * (0.68 + phase * 1.45);
                vec3 ambScatter = midAmb * (0.85 + 0.55 * hFrac);
                vec3 sampleCol = uCloudTint * (directScatter + ambScatter);

                float stepAlpha = 1.0 - exp(-dens * min(stepLen, 1.45) * 0.64);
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

              float horizEdgeFade = mix(smoothstep(0.008, 0.14, elevAngle), 1.0,
                smoothstep(uCloudBaseAlt - 2.0, uCloudBaseAlt, camRadialAlt));
              vAlpha *= horizEdgeFade * uOpacityMult * 0.96;
              vCol = acesFilmic(vCol * 0.72);
              vCol = pow(vCol, vec3(1.0 / 2.2));
              volCol = vec4(vCol, clamp(vAlpha, 0.0, 0.96));
            }
          }
        }

        float totalAlpha = mix(volCol.a, deck.a, orbital);
        if (totalAlpha < 0.008) discard;
        vec3 finalRgb = mix(volCol.rgb * volCol.a, deck.rgb * deck.a, orbital) / totalAlpha;
        gl_FragColor = vec4(finalRgb, totalAlpha);
      }
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,toneMapped:!1})}function is(o){return new G.ShaderMaterial({uniforms:{uSunDir:{value:new G.Vector3(1,0,0)},uPlanetCenter:{value:new G.Vector3},uPlanetRadius:{value:o.radius},uInnerRadius:{value:o.radius*o.rings.innerRadius},uOuterRadius:{value:o.radius*o.rings.outerRadius},uColorInner:{value:new G.Color(o.rings.colorInner)},uColorOuter:{value:new G.Color(o.rings.colorOuter)},uOpacity:{value:o.rings.opacity}},vertexShader:`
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

      ${kt}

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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,toneMapped:!1})}function ba(o){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new G.Color(o.colorHex)},uCoronaColor:{value:new G.Color(o.coronaColorHex)}},vertexShader:`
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
    `,toneMapped:!1})}function Ma(o){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uCoreColor:{value:new G.Color(o.colorHex)},uCoronaColor:{value:new G.Color(o.coronaColorHex)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,toneMapped:!1})}function rs(o,e){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uThrottle:{value:0},uPressure:{value:0},uCoreColor:{value:new G.Color(o)},uOuterColor:{value:new G.Color(e)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function ns(){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function ls(){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function cs(){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.BackSide,blending:G.AdditiveBlending,toneMapped:!1})}function ds(){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function hs(){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uIntensity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,toneMapped:!1})}function us(){return new G.ShaderMaterial({uniforms:{uProgress:{value:0},uOpacity:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function ms(){return new G.ShaderMaterial({uniforms:{uOpacity:{value:0},uBurst:{value:0}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function ps(o){let e=o.radius*1.48,t=o.radius*5.8;return new G.ShaderMaterial({uniforms:{uTime:{value:0},uInnerRadius:{value:e},uOuterRadius:{value:t},uInnerColor:{value:new G.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new G.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function fs(o){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uInnerColor:{value:new G.Color(o.accretionInnerHex||"#fff5dc")},uOuterColor:{value:new G.Color(o.accretionOuterHex||"#ff5b14")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,toneMapped:!1})}function oo(o){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new G.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}function vs(o){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new G.Color(o)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.FrontSide,blending:G.AdditiveBlending,toneMapped:!1})}function so(o,e=.78){return new G.ShaderMaterial({uniforms:{uTime:{value:0},uColor:{value:new G.Color(o)},uOpacityScale:{value:e}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:G.DoubleSide,blending:G.AdditiveBlending,toneMapped:!1})}var Qe=globalThis.THREE,ra=new Qe.Object3D;function ui(){let e=new Float32Array([-.5,0,0,.5,0,0,.5,0,1,-.5,0,0,.5,0,1,-.5,0,1,0,-.5,0,0,.5,0,0,.5,1,0,-.5,0,0,.5,1,0,-.5,1]),t=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),a=new Qe.BufferGeometry;return a.setAttribute("position",new Qe.BufferAttribute(e,3)),a.setAttribute("uv",new Qe.BufferAttribute(t,2)),a}function mi(){let o=[];for(let a=0;a<=18;a++){let s=a/18,i=4e-4+Math.pow(s,.56)*.0112,n=-.0135+s*.0255;o.push(new Qe.Vector2(i,n))}let t=new Qe.LatheGeometry(o,32);return t.rotateX(Math.PI*.5),t.scale(1.18,.72,1),t.computeVertexNormals(),t}var Sa=class{group;outerTunnelMat;innerTunnelMat;bowShockMat;apertureMat;shockwaveMat;spearMat;outerTunnelMesh;innerTunnelMesh;bowShockMesh;apertureMesh;shockwaveMesh;spearsMesh;spearCount=280;spearData;jumpBurst=0;constructor(){this.group=new Qe.Group,this.group.visible=!1;let e=new Qe.CylinderGeometry(.036,.125,.46,40,1,!0);e.rotateX(Math.PI*.5),this.outerTunnelMat=cs(),this.outerTunnelMesh=new Qe.Mesh(e,this.outerTunnelMat),this.outerTunnelMesh.position.z=-.1,this.outerTunnelMesh.frustumCulled=!1,this.outerTunnelMesh.renderOrder=810,this.group.add(this.outerTunnelMesh);let t=new Qe.CylinderGeometry(.017,.056,.38,36,1,!0);t.rotateX(Math.PI*.5),this.innerTunnelMat=ls(),this.innerTunnelMesh=new Qe.Mesh(t,this.innerTunnelMat),this.innerTunnelMesh.position.z=-.075,this.innerTunnelMesh.frustumCulled=!1,this.innerTunnelMesh.renderOrder=811,this.group.add(this.innerTunnelMesh);let a=mi();this.bowShockMat=ds(),this.bowShockMesh=new Qe.Mesh(a,this.bowShockMat),this.bowShockMesh.frustumCulled=!1,this.bowShockMesh.renderOrder=813,this.group.add(this.bowShockMesh);let s=new Qe.PlaneGeometry(.145,.145);this.apertureMat=hs(),this.apertureMesh=new Qe.Mesh(s,this.apertureMat),this.apertureMesh.position.z=-.29,this.apertureMesh.frustumCulled=!1,this.apertureMesh.renderOrder=812,this.group.add(this.apertureMesh);let i=new Qe.PlaneGeometry(.088,.088);this.shockwaveMat=us(),this.shockwaveMesh=new Qe.Mesh(i,this.shockwaveMat),this.shockwaveMesh.visible=!1,this.shockwaveMesh.frustumCulled=!1,this.shockwaveMesh.renderOrder=815,this.group.add(this.shockwaveMesh);let n=ui();this.spearMat=ms(),this.spearsMesh=new Qe.InstancedMesh(n,this.spearMat,this.spearCount),this.spearsMesh.frustumCulled=!1,this.spearsMesh.renderOrder=814,this.spearData=new Float32Array(this.spearCount*6);let r=[new Qe.Color("#7ceaff"),new Qe.Color("#00c8ff"),new Qe.Color("#4a7cff"),new Qe.Color("#9c4dff"),new Qe.Color("#ffcc6e"),new Qe.Color("#e6f8ff")];for(let c=0;c<this.spearCount;c++){let l=Math.random()*Math.PI*2,h=c<this.spearCount*.42,u=h?.0125+Math.pow(Math.random(),.85)*.022:.029+Math.pow(Math.random(),.75)*.072,d=-.3+Math.random()*.39,m=h?1.05+Math.random()*.85:.72+Math.random()*.78,g=h?34e-5+Math.random()*36e-5:46e-5+Math.random()*52e-5,p=.75+Math.random()*1.1;this.spearData[c*6]=Math.cos(l)*u,this.spearData[c*6+1]=Math.sin(l)*u,this.spearData[c*6+2]=d,this.spearData[c*6+3]=m,this.spearData[c*6+4]=g,this.spearData[c*6+5]=p;let v=Math.random(),S=v<.32?r[1]:v<.56?r[0]:v<.74?r[2]:v<.88?r[3]:v<.95?r[4]:r[5];this.spearsMesh.setColorAt(c,S)}this.spearsMesh.instanceColor&&(this.spearsMesh.instanceColor.needsUpdate=!0),this.group.add(this.spearsMesh)}triggerJumpBurst(e=1){this.jumpBurst=Math.max(this.jumpBurst,Math.min(1.2,e))}getJumpBurst(){return this.jumpBurst}update(e,t,a,s,i){this.jumpBurst>.002?this.jumpBurst=Math.max(0,this.jumpBurst-a*1.18):this.jumpBurst=0;let n=Math.max(t,this.jumpBurst*.85);if(!i||n<.012){this.group.visible=!1;return}this.group.visible=!0,this.group.quaternion.copy(e);let r=ya(t,this.jumpBurst);this.outerTunnelMat.uniforms.uTime.value=s,this.outerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.outerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.innerTunnelMat.uniforms.uTime.value=s,this.innerTunnelMat.uniforms.uIntensity.value=r.tunnelOpacity,this.innerTunnelMat.uniforms.uBurst.value=this.jumpBurst,this.outerTunnelMesh.rotation.z=s*.14,this.innerTunnelMesh.rotation.z=-s*.28,this.bowShockMat.uniforms.uTime.value=s,this.bowShockMat.uniforms.uIntensity.value=r.bowShockOpacity,this.bowShockMat.uniforms.uBurst.value=this.jumpBurst;let c=.96+.06*Math.sin(s*14)+this.jumpBurst*.14;this.bowShockMesh.scale.setScalar(c),this.apertureMat.uniforms.uTime.value=s,this.apertureMat.uniforms.uIntensity.value=r.tunnelOpacity,this.apertureMat.uniforms.uBurst.value=this.jumpBurst;let l=.72+t*.45+this.jumpBurst*.65;if(this.apertureMesh.scale.setScalar(l),r.shockwaveOpacity>.01){this.shockwaveMesh.visible=!0,this.shockwaveMat.uniforms.uProgress.value=r.shockwaveProgress,this.shockwaveMat.uniforms.uOpacity.value=r.shockwaveOpacity,this.shockwaveMesh.position.z=-.055+r.shockwaveProgress*.105;let d=.45+r.shockwaveProgress*2.15;this.shockwaveMesh.scale.setScalar(d)}else this.shockwaveMesh.visible=!1;let h=.004+r.spearLengthScale*.078,u=.08+Math.pow(t,1.35)*1+this.jumpBurst*.7;this.spearMat.uniforms.uOpacity.value=Math.min(.6,Math.pow(t,.85)*.62+this.jumpBurst*.4),this.spearMat.uniforms.uBurst.value=this.jumpBurst,ra.rotation.set(0,0,0);for(let d=0;d<this.spearCount;d++){let m=d*6,g=this.spearData[m],p=this.spearData[m+1],v=this.spearData[m+2]+u*this.spearData[m+3]*a;v>.1&&(v-=.4),this.spearData[m+2]=v;let S=this.spearData[m+4]*(.85+n*.45),C=h*this.spearData[m+5]*this.spearData[m+3];ra.position.set(g,p,v),ra.scale.set(S,S,C),ra.updateMatrix(),this.spearsMesh.setMatrixAt(d,ra.matrix)}this.spearsMesh.instanceMatrix.needsUpdate=!0}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}};var ht=globalThis.THREE,io=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,pi=`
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
`,fi=`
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
`,vi=`
  uniform sampler2D tNear;
  uniform sampler2D tFar;
  uniform float strength;
  varying vec2 vUv;
  void main() {
    // Tight glow plus wide haze
    vec3 g = texture2D(tNear, vUv).rgb * 0.6 + texture2D(tFar, vUv).rgb;
    gl_FragColor = vec4(g * strength, 1.0);
  }
`,xa=class{constructor(e,{threshold:t=.62,knee:a=.25,strength:s=.85}={}){this.renderer=e,this.width=0,this.height=0,this.sceneTex=null,this.halfA=null,this.halfB=null,this.quarterA=null,this.quarterB=null,this.camera=new ht.OrthographicCamera(-1,1,1,-1,0,1),this.quad=new ht.Mesh(new ht.PlaneGeometry(2,2)),this.quad.frustumCulled=!1,this.quadScene=new ht.Scene,this.quadScene.add(this.quad);let i={depthTest:!1,depthWrite:!1,toneMapped:!1};this.brightMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},texel:{value:new ht.Vector2},threshold:{value:t},knee:{value:a}},vertexShader:io,fragmentShader:pi}),this.blurMat=new ht.ShaderMaterial({...i,uniforms:{tSrc:{value:null},dir:{value:new ht.Vector2}},vertexShader:io,fragmentShader:fi}),this.compMat=new ht.ShaderMaterial({...i,blending:ht.AdditiveBlending,transparent:!0,uniforms:{tNear:{value:null},tFar:{value:null},strength:{value:s}},vertexShader:io,fragmentShader:vi})}setSize(e,t){if(e===this.width&&t===this.height)return;this.disposeTargets(),this.width=Math.max(1,e),this.height=Math.max(1,t);let a={depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:ht.LinearFilter,magFilter:ht.LinearFilter},s=Math.max(1,this.width>>1),i=Math.max(1,this.height>>1),n=Math.max(1,this.width>>2),r=Math.max(1,this.height>>2);this.sceneTex=new ht.FramebufferTexture(this.width,this.height),this.halfA=new ht.WebGLRenderTarget(s,i,a),this.halfB=new ht.WebGLRenderTarget(s,i,a),this.quarterA=new ht.WebGLRenderTarget(n,r,a),this.quarterB=new ht.WebGLRenderTarget(n,r,a)}render(){if(!this.sceneTex)return;let e=this.renderer,t=e.getRenderTarget(),a=e.autoClear;e.autoClear=!0,e.setRenderTarget(null),e.copyFramebufferToTexture(this.sceneTex),this.brightMat.uniforms.tSrc.value=this.sceneTex,this.brightMat.uniforms.texel.value.set(1/this.width,1/this.height),this.runPass(this.brightMat,this.halfA),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.halfB,1.5/this.halfA.width,0),this.blurPass(this.halfB,this.halfA,0,1.5/this.halfA.height),this.blurPass(this.halfA,this.quarterA,1.5/this.quarterA.width,0),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.blurPass(this.quarterA,this.quarterB,2.5/this.quarterA.width,0),this.blurPass(this.quarterB,this.quarterA,0,2.5/this.quarterA.height),this.compMat.uniforms.tNear.value=this.halfA.texture,this.compMat.uniforms.tFar.value=this.quarterA.texture,e.autoClear=!1,this.runPass(this.compMat,null),e.setRenderTarget(t),e.autoClear=a}blurPass(e,t,a,s){this.blurMat.uniforms.tSrc.value=e.texture,this.blurMat.uniforms.dir.value.set(a,s),this.runPass(this.blurMat,t)}runPass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.quadScene,this.camera)}disposeTargets(){for(let e of[this.halfA,this.halfB,this.quarterA,this.quarterB])e?.dispose();this.sceneTex?.dispose(),this.halfA=this.halfB=this.quarterA=this.quarterB=null,this.sceneTex=null}dispose(){this.disposeTargets(),this.brightMat.dispose(),this.blurMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}};var se=globalThis.THREE,wa=class{group;diskMat;lensMat;lensBillboard;jetMat;diskMesh;innerHazeMesh;jetNorth;jetSouth;constructor(e){this.group=new se.Group,this.group.rotation.z=.16;let t=new se.SphereGeometry(e.radius,64,48),a=new se.MeshBasicMaterial({color:0,toneMapped:!1}),s=new se.Mesh(t,a);s.renderOrder=2,this.group.add(s);let i=new se.RingGeometry(e.radius*1.48,e.radius*5.8,128,8);this.diskMat=ps(e),this.diskMesh=new se.Mesh(i,this.diskMat),this.diskMesh.rotation.x=Math.PI*.5,this.diskMesh.renderOrder=4,this.group.add(this.diskMesh);let n=new se.RingGeometry(e.radius*1.48,e.radius*4.4,96,4);this.innerHazeMesh=new se.Mesh(n,this.diskMat),this.innerHazeMesh.rotation.x=Math.PI*.5+.04,this.innerHazeMesh.renderOrder=4,this.group.add(this.innerHazeMesh);let r=e.radius*8.4,c=new se.PlaneGeometry(r,r);this.lensMat=fs(e),this.lensBillboard=new se.Mesh(c,this.lensMat),this.lensBillboard.renderOrder=5,this.group.add(this.lensBillboard),this.jetMat=oo("#66c8ff");let l=e.radius*10.5,h=new se.CylinderGeometry(e.radius*1.15,e.radius*.16,l,28,1,!0);h.translate(0,e.radius*1.05+l*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.jetNorth=new se.Mesh(h,this.jetMat),this.jetNorth.renderOrder=3,this.group.add(this.jetNorth),this.jetSouth=new se.Mesh(h.clone(),this.jetMat),this.jetSouth.rotation.x=Math.PI,this.jetSouth.renderOrder=3,this.group.add(this.jetSouth)}setRenderOrder(e){this.jetNorth.renderOrder=e+2,this.jetSouth.renderOrder=e+2,this.diskMesh.renderOrder=e+3,this.innerHazeMesh.renderOrder=e+3,this.lensBillboard.renderOrder=e+4}update(e,t,a){this.group.position.copy(e),this.diskMat.uniforms.uTime.value=a,this.lensMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(t)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Ca=class{group;coreMat;coronaMat;coronaMesh;beamPivot;jetMat;northBeam;southBeam;constructor(e){this.group=new se.Group,this.coreMat=ba(e);let t=new se.Mesh(new se.SphereGeometry(e.radius,48,32),this.coreMat);this.group.add(t),this.coronaMat=Ma(e),this.coronaMesh=new se.Mesh(new se.PlaneGeometry(e.radius*10.5,e.radius*10.5),this.coronaMat),this.coronaMesh.renderOrder=3,this.group.add(this.coronaMesh),this.beamPivot=new se.Group;let a=new se.Group;a.rotation.z=.58,this.beamPivot.add(a),this.jetMat=oo("#4ae4ff");let s=e.radius*18,i=new se.CylinderGeometry(e.radius*1.9,e.radius*.22,s,24,1,!0);i.translate(0,e.radius*.95+s*.5,0);let n=i.attributes.uv;for(let r=0;r<n.count;r++)n.setY(r,1-n.getY(r));this.northBeam=new se.Mesh(i,this.jetMat),this.northBeam.renderOrder=4,a.add(this.northBeam),this.southBeam=new se.Mesh(i.clone(),this.jetMat),this.southBeam.rotation.x=Math.PI,this.southBeam.renderOrder=4,a.add(this.southBeam),this.group.add(this.beamPivot)}setRenderOrder(e){this.coronaMesh.renderOrder=e+2,this.northBeam.renderOrder=e+3,this.southBeam.renderOrder=e+3}update(e,t,a){this.group.position.copy(e),this.coreMat.uniforms.uTime.value=a,this.coronaMat.uniforms.uTime.value=a,this.jetMat.uniforms.uTime.value=a,this.coronaMesh.quaternion.copy(t),this.beamPivot.rotation.y=a*2.4}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Ta=class{group;tailPivot;comaMat;ionMat;dustMat;comaMesh;ionMesh;ionCoreMesh;dustMesh;upAxis=new se.Vector3(0,1,0);antiSun=new se.Vector3;constructor(e,t){this.group=new se.Group,this.tailPivot=new se.Group,this.group.add(this.tailPivot),this.comaMat=vs(t.ionColorHex);let a=new se.SphereGeometry(e*t.comaRadius,32,24);this.comaMesh=new se.Mesh(a,this.comaMat),this.comaMesh.renderOrder=1,this.group.add(this.comaMesh);let s=t.tailLengthKm,i=new se.CylinderGeometry(e*4.6,e*1.15,s,24,1,!0);i.translate(0,s*.5,0);let n=i.attributes.uv;for(let d=0;d<n.count;d++)n.setY(d,1-n.getY(d));this.ionMat=so(t.ionColorHex,.92),this.ionMesh=new se.Mesh(i,this.ionMat),this.ionMesh.renderOrder=3,this.tailPivot.add(this.ionMesh);let r=new se.CylinderGeometry(e*1.9,e*.6,s*.68,18,1,!0);r.translate(0,s*.34,0);let c=r.attributes.uv;for(let d=0;d<c.count;d++)c.setY(d,1-c.getY(d));this.ionCoreMesh=new se.Mesh(r,this.ionMat),this.ionCoreMesh.renderOrder=4,this.tailPivot.add(this.ionCoreMesh);let l=s*.82,h=new se.CylinderGeometry(e*8.2,e*1.5,l,24,1,!0);h.translate(0,l*.5,0);let u=h.attributes.uv;for(let d=0;d<u.count;d++)u.setY(d,1-u.getY(d));this.dustMat=so(t.dustColorHex,.76),this.dustMesh=new se.Mesh(h,this.dustMat),this.dustMesh.rotation.z=.24,this.dustMesh.renderOrder=2,this.tailPivot.add(this.dustMesh)}setRenderOrder(e){this.comaMesh.renderOrder=e+1,this.dustMesh.renderOrder=e+2,this.ionMesh.renderOrder=e+3,this.ionCoreMesh.renderOrder=e+4}update(e,t){this.comaMat.uniforms.uTime.value=t,this.ionMat.uniforms.uTime.value=t,this.dustMat.uniforms.uTime.value=t,this.antiSun.copy(e).negate().normalize(),this.antiSun.lengthSq()>.001&&this.tailPivot.quaternion.setFromUnitVectors(this.upAxis,this.antiSun)}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let a=t.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a&&a.dispose()})}},Pa=class{group;instanced;angularRate;constructor(e,t=!1){this.group=new se.Group;let a=qe(e.seed),s=new se.IcosahedronGeometry(1,1),i=s.attributes.position;for(let d=0;d<i.count;d++){let m=i.getX(d),g=i.getY(d),p=i.getZ(d),v=.72+.44*Math.abs(Math.sin(m*4.3+g*3.1)*Math.cos(p*5.2));i.setXYZ(d,m*v,g*v*.78,p*v)}s.computeVertexNormals();let n=new se.MeshStandardMaterial({color:16777215,roughness:e.composition==="icy"?.46:e.composition==="metallic"?.52:.88,metalness:e.composition==="metallic"?.58:e.composition==="icy"?.08:.12,envMapIntensity:.45}),r=t?Math.min(200,e.count):e.count;this.instanced=new se.InstancedMesh(s,n,r),this.instanced.frustumCulled=!1;let c=new se.Object3D,l=new se.Color,h=e.outerRadiusKm-e.innerRadiusKm;for(let d=0;d<r;d++){let m=a()*Math.PI*2,g=e.innerRadiusKm+a()*h,p=(a()-.5)*e.thicknessKm;c.position.set(Math.cos(m)*g,p,Math.sin(m)*g),c.rotation.set(a()*Math.PI*2,a()*Math.PI*2,a()*Math.PI*2);let v=260+Math.pow(a(),2.6)*850;c.scale.set(v*(.75+a()*.55),v*(.55+a()*.45),v*(.75+a()*.55)),c.updateMatrix(),this.instanced.setMatrixAt(d,c.matrix);let S=.55+a()*.45;e.composition==="icy"?l.setRGB(.68*S,.82*S,.96*S):e.composition==="metallic"?l.setRGB(.64*S,.62*S,.58*S):l.setRGB(.56*S,.48*S,.42*S),this.instanced.setColorAt(d,l)}this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0),this.group.add(this.instanced);let u=(e.innerRadiusKm+e.outerRadiusKm)*.5;this.angularRate=18/Math.max(1e4,u)}update(e,t){this.group.position.copy(e),this.group.rotation.y=t*this.angularRate}dispose(){this.instanced.geometry.dispose(),this.instanced.material.dispose()}},Aa=class{points;spriteTex;constructor(e,t){let a=t.filter(h=>h.id!==e.id),s=new Float32Array(a.length*3),i=new Float32Array(a.length*3),n=new se.Color,r=15e5;for(let h=0;h<a.length;h++){let u=a[h],d=u.galacticPosLy[0]-e.galacticPosLy[0],m=u.galacticPosLy[1]-e.galacticPosLy[1],g=u.galacticPosLy[2]-e.galacticPosLy[2],p=Math.sqrt(d*d+m*m+g*g)||1;s[h*3]=d/p*r,s[h*3+1]=m/p*r,s[h*3+2]=g/p*r,n.set(u.isBlackHole?u.coronaColorHex:u.colorHex),i[h*3]=n.r,i[h*3+1]=n.g,i[h*3+2]=n.b}let c=new se.BufferGeometry;if(c.setAttribute("position",new se.BufferAttribute(s,3)),c.setAttribute("color",new se.BufferAttribute(i,3)),this.spriteTex=null,typeof document<"u"){let h=document.createElement("canvas");h.width=64,h.height=64;let u=h.getContext("2d");if(u){let d=u.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,"rgba(255,255,255,1.0)"),d.addColorStop(.18,"rgba(255,255,255,0.92)"),d.addColorStop(.42,"rgba(255,255,255,0.32)"),d.addColorStop(1,"rgba(255,255,255,0.0)"),u.fillStyle=d,u.fillRect(0,0,64,64),this.spriteTex=new se.CanvasTexture(h),this.spriteTex.needsUpdate=!0}}let l=new se.PointsMaterial({size:11.5,sizeAttenuation:!1,map:this.spriteTex,vertexColors:!0,transparent:!0,opacity:.94,alphaTest:.01,depthWrite:!1,blending:se.AdditiveBlending});this.points=new se.Points(c,l),this.points.frustumCulled=!1,this.points.renderOrder=-50}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.spriteTex&&this.spriteTex.dispose()}};var E=globalThis.THREE;function fe(o,e,t,a){let s=Math.imul(o,374761393)+Math.imul(e,668265263)+Math.imul(t+1,2147483647)+Math.imul(a,1597334677);return s=(s^s>>>13)>>>0,s=Math.imul(s,1274126177)>>>0,((s^s>>>16)>>>0)/4294967296}function gi(o){let e=Math.abs(o.x),t=Math.abs(o.y),a=Math.abs(o.z);if(e>=t&&e>=a){let i=o.x>=0?1:-1;return{face:i>0?0:1,normal:new E.Vector3(i,0,0),uAxis:new E.Vector3(0,0,-i),vAxis:new E.Vector3(0,1,0),u:-i*o.z/e,v:o.y/e}}if(t>=e&&t>=a){let i=o.y>=0?1:-1;return{face:i>0?2:3,normal:new E.Vector3(0,i,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,-i),u:o.x/t,v:-i*o.z/t}}let s=o.z>=0?1:-1;return{face:s>0?4:5,normal:new E.Vector3(0,0,s),uAxis:new E.Vector3(s,0,0),vAxis:new E.Vector3(0,1,0),u:s*o.x/a,v:o.y/a}}function yi(o,e=128,t=96){let a=new E.SphereGeometry(o.radius,e,t),s=a.attributes.position,i=new Float32Array(s.count),n=new Float32Array(s.count);for(let l=0;l<s.count;l++){let h=s.getX(l),u=s.getY(l),d=s.getZ(l),m=Math.sqrt(h*h+u*u+d*d)||1,g=h/m,p=u/m,v=d/m,S=_t([g,p,v],o.terrain,5),C=o.radius+S.elevationKm;s.setXYZ(l,g*C,p*C,v*C),i[l]=S.rawNormalized,n[l]=S.features}a.setAttribute("aRawElev",new E.BufferAttribute(i,1)),a.setAttribute("aFeatures",new E.BufferAttribute(n,1)),a.computeVertexNormals();let r=a.attributes.normal,c=e+1;for(let l=0;l<=t;l++){let h=l*c,u=h+e,d=r.getX(h)+r.getX(u),m=r.getY(h)+r.getY(u),g=r.getZ(h)+r.getZ(u),p=Math.sqrt(d*d+m*m+g*g)||1;r.setXYZ(h,d/p,m/p,g/p),r.setXYZ(u,d/p,m/p,g/p)}return r.needsUpdate=!0,a}var gs=.042,ys=.054,bs=.0048;function ro(o,e){let t=o.material.uniforms;t.uDiscardNormal.value.copy(e.normal),t.uDiscardUAxis.value.copy(e.uAxis),t.uDiscardVAxis.value.copy(e.vAxis),t.uDiscardCenterUV.value.set(e.centerU,e.centerV),t.uDiscardHalfSpan.value=(.5-1.5/e.gridSize)*e.spanUv}function Et(o,e,t,a,s,i,n,r){let c=a.getX(s),l=a.getY(s),h=a.getZ(s),u=a.getX(i)-c,d=a.getY(i)-l,m=a.getZ(i)-h,g=a.getX(n)-c,p=a.getY(n)-l,v=a.getZ(n)-h,S=e*v-t*p,C=t*g-o*v,P=o*p-e*g,f=u*S+d*C+m*P;if(Math.abs(f)<1e-12)return!1;let w=1/f,x=-c,y=-l,A=-h,M=(x*S+y*C+A*P)*w,b=y*m-A*d,U=A*u-x*m,I=x*d-y*u,B=(o*b+e*U+t*I)*w,R=1-M-B,F=(g*b+p*U+v*I)*w;if(F<=0)return!1;let D=Math.min(R,M,B);return D>r.minB&&(r.minB=D,r.t=F,r.i0=s,r.i1=i,r.i2=n,r.w0=R,r.w1=M,r.w2=B),D>=-1e-4}function Cs(o,e,t){let a=o.attributes.aRawElev,s=o.attributes.normal,i=o.attributes.aFeatures,{i0:n,i1:r,i2:c,w0:l,w1:h,w2:u,t:d}=e;t.r=d;let m=o.attributes.aParent;m&&(t.parentOffset=m.getW(n)*l+m.getW(r)*h+m.getW(c)*u),t.rawElev=a.getX(n)*l+a.getX(r)*h+a.getX(c)*u,t.features=i.getX(n)*l+i.getX(r)*h+i.getX(c)*u;let g=s.getX(n)*l+s.getX(r)*h+s.getX(c)*u,p=s.getY(n)*l+s.getY(r)*h+s.getY(c)*u,v=s.getZ(n)*l+s.getZ(r)*h+s.getZ(c)*u,S=Math.sqrt(g*g+p*p+v*v)||1;t.nx=g/S,t.ny=p/S,t.nz=v/S}function bi(o,e,t,a,s,i,n){let r=o.attributes.position,c=Math.acos(Math.max(-1,Math.min(1,s))),l=Math.atan2(i,-a);l<0&&(l+=Math.PI*2);let h=(Math.floor(l/(Math.PI*2)*e)%e+e)%e,u=Math.max(0,Math.min(t-1,Math.floor(c/Math.PI*t))),d=e+1,m={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},g=!1;if(u<=1||u>=t-2){let p=Math.max(0,u-1),v=Math.min(t-1,u+1);for(let S=p;S<=v&&!g;S++)for(let C=0;C<e;C++){let P=S*d+C,f=P+1,w=P+d,x=w+1;if(Et(a,s,i,r,f,P,x,m)||Et(a,s,i,r,P,w,x,m)){g=!0;break}}}else{let p=[0,-1,1];for(let v=0;v<3&&!g;v++){let S=u+p[v];if(!(S<0||S>=t))for(let C=0;C<3;C++){let P=(h+p[C]+e)%e,f=S*d+P,w=f+1,x=f+d,y=x+1;if(Et(a,s,i,r,w,f,y,m)||Et(a,s,i,r,f,x,y,m)){g=!0;break}}}}return isFinite(m.minB)?(Cs(o,m,n),!0):!1}function Ms(o,e,t,a,s,i){let n=t*e.normal.x+a*e.normal.y+s*e.normal.z;if(n<=.05)return!1;let r=(t*e.uAxis.x+a*e.uAxis.y+s*e.uAxis.z)/n,c=(t*e.vAxis.x+a*e.vAxis.y+s*e.vAxis.z)/n,l=((r-e.centerU)/e.spanUv+.5)*e.gridSize,h=((c-e.centerV)/e.spanUv*e.flipV+.5)*e.gridSize,u=e.gridSize,d=Math.max(0,Math.min(u-1,Math.floor(l))),m=Math.max(0,Math.min(u-1,Math.floor(h))),g=o.attributes.position,p=u+1,v={minB:-1/0,t:0,i0:0,i1:0,i2:0,w0:1,w1:0,w2:0},S=!1,C=[0,-1,1];for(let P=0;P<3&&!S;P++){let f=m+C[P];if(!(f<0||f>=u))for(let w=0;w<3;w++){let x=d+C[w];if(x<0||x>=u)continue;let y=f*p+x,A=y+1,M=y+p,b=M+1;if((x+f&1)===0?Et(t,a,s,g,y,A,M,v)||Et(t,a,s,g,A,b,M,v):Et(t,a,s,g,y,A,b,v)||Et(t,a,s,g,y,b,M,v)){S=!0;break}}}return isFinite(v.minB)?(Cs(o,v,i),!0):!1}function Ra(o){let e=o.map(l=>l.index?l.toNonIndexed():l),t=0;for(let l of e)t+=l.attributes.position.count;let a=new Float32Array(t*3),s=new Float32Array(t*3),i=new Float32Array(t*2),n=new Float32Array(t*3),r=0;for(let l of e){l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position,u=l.attributes.normal,d=l.attributes.uv,m=l.attributes.color;for(let g=0;g<h.count;g++){let p=(r+g)*3,v=(r+g)*2;a[p]=h.getX(g),a[p+1]=h.getY(g),a[p+2]=h.getZ(g),s[p]=u.getX(g),s[p+1]=u.getY(g),s[p+2]=u.getZ(g),d?(i[v]=d.getX(g),i[v+1]=d.getY(g)):(i[v]=.5,i[v+1]=.5),m?(n[p]=m.getX(g),n[p+1]=m.getY(g),n[p+2]=m.getZ(g)):(n[p]=1,n[p+1]=1,n[p+2]=1)}r+=h.count,l.dispose()}let c=new E.BufferGeometry;return c.setAttribute("position",new E.BufferAttribute(a,3)),c.setAttribute("normal",new E.BufferAttribute(s,3)),c.setAttribute("uv",new E.BufferAttribute(i,2)),c.setAttribute("color",new E.BufferAttribute(n,3)),c}function Ss(o,e,t,a,s){let i=new E.PlaneGeometry(o,e,1,2);i.translate(0,e*.5,0);let n=i.attributes.position,r=new Float32Array(n.count*3);for(let c=0;c<n.count;c++){let h=n.getY(c)/Math.max(.001,e),u=-t*h*h,d=Math.abs(n.getX(c))*.14;n.setZ(c,u+d);let m=a+(s-a)*h;r[c*3]=m,r[c*3+1]=m,r[c*3+2]=m}return i.setAttribute("color",new E.BufferAttribute(r,3)),i}function xs(o,e,t=.38){let a=o.attributes.position,s=o.attributes.normal,i=new E.Vector3;for(let n=0;n<a.count;n++)i.set(a.getX(n),a.getY(n)-e,a.getZ(n)),i.lengthSq()<1e-6?i.set(0,1,0):i.normalize(),i.y+=t,i.normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0}function Mi(o){if(o==="cryogenic"||o==="volcanic"||o==="arid_canyon"){let s=new E.ConeGeometry(.3,1.05,6);s.translate(0,.52,0);let i=new E.ConeGeometry(.2,.68,5);i.rotateZ(.26),i.translate(.16,.32,.08);let n=new E.ConeGeometry(.16,.5,5);return n.rotateZ(-.22),n.rotateX(.18),n.translate(-.14,.24,-.06),Ra([s,i,n])}let e=[];if(o==="emerald_jungle"){let s=[{y:.56,count:6,w:.56,len:.64,tilt:1.18,droop:.14,aoB:.52,aoT:.88},{y:.74,count:6,w:.54,len:.6,tilt:.96,droop:.12,aoB:.68,aoT:.98},{y:.88,count:4,w:.44,len:.46,tilt:.62,droop:.08,aoB:.82,aoT:1.04}],i=0;for(let r of s){for(let c=0;c<r.count;c++){let l=i+c/r.count*Math.PI*2,h=Ss(r.w,r.len,r.droop,r.aoB,r.aoT);h.rotateX(r.tilt),h.rotateY(l),h.translate(0,r.y,0),e.push(h)}i+=.52}let n=Ra(e);return xs(n,.66,.45),n}let t=qe(378);for(let s=0;s<36;s++){let i=s/36,n=(1-i*.82)*(.52+t()*.18),r=Ss(n*.88,n,.018,.68+i*.28,1.1);r.rotateY((t()-.5)*1.2),r.rotateX(1.8-i*.78+t()*.2),r.rotateY(s*2.39996),r.translate(0,.29+i*.63,0),e.push(r)}let a=Ra(e);return xs(a,.24,.85),a}function Si(){let o=[];for(let e=0;e<2;e++){let t=e/2*Math.PI+.35,a=new E.PlaneGeometry(1.22,1,1,2);a.translate(0,.48,0);let s=a.attributes.position,i=a.attributes.normal,n=new Float32Array(s.count*3);for(let r=0;r<s.count;r++){let c=s.getY(r),l=Math.max(0,Math.min(1,c));s.setZ(r,l*l*.16),i.setXYZ(r,0,1,0);let h=.46+.58*l;n[r*3]=h,n[r*3+1]=h,n[r*3+2]=h*.94}a.setAttribute("color",new E.BufferAttribute(n,3)),a.rotateY(t),o.push(a)}return Ra(o)}function no(o){let e=new E.PlaneGeometry(1,1);e.translate(0,.5,0);let t=new Float32Array(o*2);return e.setAttribute("aBillboardScale",new E.InstancedBufferAttribute(t,2)),e}function lo(o,e,t,a,s,i){let n={uPropFade:{value:0},uShipLocalDir:{value:new E.Vector3(0,1,0)},uPlanetRadius:{value:e},uFadeInStartKm:{value:t},uFadeInEndKm:{value:a},uFadeOutStartKm:{value:s},uFadeOutEndKm:{value:i}};return o.onBeforeCompile=r=>{r.uniforms.uPropFade=n.uPropFade,r.uniforms.uShipLocalDir=n.uShipLocalDir,r.uniforms.uPlanetRadius=n.uPlanetRadius,r.uniforms.uFadeInStartKm=n.uFadeInStartKm,r.uniforms.uFadeInEndKm=n.uFadeInEndKm,r.uniforms.uFadeOutStartKm=n.uFadeOutStartKm,r.uniforms.uFadeOutEndKm=n.uFadeOutEndKm,r.vertexShader=`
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
        `)},n}function ka(o,e,t,a){let s={uPropFade:{value:0},uShipLocalDir:{value:new E.Vector3(0,1,0)},uPlanetRadius:{value:e},uFadeInnerKm:{value:t},uFadeOuterKm:{value:a}};return o.onBeforeCompile=i=>{i.uniforms.uPropFade=s.uPropFade,i.uniforms.uShipLocalDir=s.uShipLocalDir,i.uniforms.uPlanetRadius=s.uPlanetRadius,i.uniforms.uFadeInnerKm=s.uFadeInnerKm,i.uniforms.uFadeOuterKm=s.uFadeOuterKm,i.vertexShader=`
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
        `)},s}function ws(o,e,t,a,s,i){let n={uTime:{value:0},uSunDir:{value:new E.Vector3(0,1,0)},uPropFade:{value:0},uShipLocalDir:{value:new E.Vector3(0,1,0)},uPlanetRadius:{value:a},uFadeInnerKm:{value:s},uFadeOuterKm:{value:i}},r={value:e},c={value:new E.Color(t)};return o.onBeforeCompile=l=>{l.uniforms.uTime=n.uTime,l.uniforms.uSunDir=n.uSunDir,l.uniforms.uSwayAmp=r,l.uniforms.uTransCol=c,l.uniforms.uPropFade=n.uPropFade,l.uniforms.uShipLocalDir=n.uShipLocalDir,l.uniforms.uPlanetRadius=n.uPlanetRadius,l.uniforms.uFadeInnerKm=n.uFadeInnerKm,l.uniforms.uFadeOuterKm=n.uFadeOuterKm,l.vertexShader=`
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
      `+l.vertexShader.replace("#include <begin_vertex>",`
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
        `),l.fragmentShader=`
      uniform vec3 uSunDir;
      uniform vec3 uTransCol;
      varying float vLeafHeight;
      varying float vPropFade;
      varying vec3 vFoliageWorldPos;
      `+l.fragmentShader.replace("#include <alphatest_fragment>",`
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
          `)},n}function xi(o){let e=new E.IcosahedronGeometry(1,1),t=e.attributes.position,a=qe(o+88),s=[];for(let n=0;n<7;n++){let r=a()*Math.PI*2,c=(a()-.5)*Math.PI;s.push({nx:Math.cos(r)*Math.cos(c),ny:Math.sin(c),nz:Math.sin(r)*Math.cos(c),cut:.62+a()*.24})}let i=new Float32Array(t.count*3);for(let n=0;n<t.count;n++){let r=t.getX(n),c=t.getY(n),l=t.getZ(n);for(let d of s){let m=r*d.nx+c*d.ny+l*d.nz;if(m>d.cut){let g=(m-d.cut)*.62;r-=d.nx*g,c-=d.ny*g,l-=d.nz*g}}let h=1+.08*Math.sin(c*9+r*3);c*=.68,t.setXYZ(n,r*h,c,l*h);let u=Math.max(.45,Math.min(1,.72+c*.42));i[n*3]=u,i[n*3+1]=u,i[n*3+2]=u}return e.setAttribute("color",new E.BufferAttribute(i,3)),e.computeVertexNormals(),e}var na=class{planet;group;surfaceGroup;surfaceMat;atmosphereMesh=null;atmosphereMat=null;cloudMesh=null;cloudMat=null;ringMesh=null;ringMat=null;cometTailVisual=null;globalMesh;mesoMat;microMat;mesoPatch;microPatch;nearPatch;mesoGridSize=80;microGridSize=72;globalSegW=288;globalSegH=192;lastMesoKey="";lastMicroKey="";lastNearKey="";lastNearSpec={normal:new E.Vector3,uAxis:new E.Vector3,vAxis:new E.Vector3};lastMesoSpec={normal:new E.Vector3(0,1,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.1,gridSize:80,flipV:1};lastMicroSpec={normal:new E.Vector3(0,1,0),uAxis:new E.Vector3(1,0,0),vAxis:new E.Vector3(0,0,1),centerU:0,centerV:0,spanUv:.02,gridSize:72,flipV:1};_morphConformT=new Float32Array(0);_parentSampleTmp={r:0,rawElev:0,nx:0,ny:1,nz:0};_shipLocalPosTmp=new E.Vector3;_shipLocalDirTmp=new E.Vector3;_camLocalTmp=new E.Vector3;_bodyQuat=new E.Quaternion;_invBodyQuat=new E.Quaternion;_bodyMat4=new E.Matrix4;cloudBaseRadiusKm=1;volCloudBand={baseAlt:5.2,topAlt:8.6};rockInstanced;rockFarInstanced;treeTrunkInstanced=null;treeCanopyInstanced=null;treeShadowInstanced=null;treeFarInstanced=null;grassInstanced=null;grassFarInstanced=null;foliageUniforms=[];rockFadeUniforms;rockFarFadeUniforms;treeFadeUniforms=[];treeFarFadeUniforms=null;shadowFadeUniforms=null;grassFadeUniforms=null;grassFarFadeUniforms=null;lastPropKey="";lastFarPropKey="";rockCount=320;rockFarCount=1450;treeCount=450;treeFarCount=2800;grassCount=1250;grassFarCount=1550;constructor(e,t,a=!1){this.planet=e,this.lowRes=a,this.group=new E.Group,this.surfaceGroup=new E.Group,this.group.add(this.surfaceGroup),this.surfaceMat=as(e,t);let s=a?96:e.category==="planet"&&e.landable?288:e.category==="planet"?128:96,i=a?64:e.category==="planet"&&e.landable?192:e.category==="planet"?88:64;this.globalSegW=s,this.globalSegH=i;let n=yi(e,s,i);this.globalMesh=new E.Mesh(n,this.surfaceMat),this.surfaceGroup.add(this.globalMesh);let r=p=>{let v=this.surfaceMat.clone();return v.defines.TERRAIN_PATCH=1,v.polygonOffset=!0,v.polygonOffsetFactor=v.polygonOffsetUnits=p,v.uniforms={...this.surfaceMat.uniforms,uPatchWeight:{value:1},uDiscardNormal:{value:new E.Vector3(0,1,0)},uDiscardUAxis:{value:new E.Vector3(1,0,0)},uDiscardVAxis:{value:new E.Vector3(0,0,1)},uDiscardCenterUV:{value:new E.Vector2(0,0)},uDiscardHalfSpan:{value:-1}},v};this.mesoMat=r(-1),this.microMat=r(-3),this.nearMaterial=()=>{let p=r(-5);return p.defines.NEAR_TERRAIN=1,p.lights=!0,Object.assign(p.uniforms,E.UniformsUtils.clone(E.UniformsLib.lights)),p},this.mesoPatch=new E.Mesh(this.createPatchGeometry(this.mesoGridSize),this.mesoMat),this.mesoPatch.visible=!1,this.mesoPatch.frustumCulled=!1,this.surfaceGroup.add(this.mesoPatch),this.microPatch=new E.Mesh(this.createPatchGeometry(this.microGridSize),this.microMat),this.microPatch.visible=!1,this.microPatch.frustumCulled=!1,this.surfaceGroup.add(this.microPatch);let c=xi(e.terrain.seed),l=new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,normalScale:new E.Vector2(1.15,1.15),roughnessMap:t.terrainDetailRoughness,roughness:.9,metalness:.04,envMapIntensity:.35});this.rockFadeUniforms=ka(l,e.radius,.18,.25);let h=new E.Color(1,1,1);this.rockInstanced=new E.InstancedMesh(c,l,this.rockCount),this.rockInstanced.setColorAt(0,h),this.rockInstanced.visible=!1,this.rockInstanced.frustumCulled=!1,this.rockInstanced.castShadow=!1,this.rockInstanced.receiveShadow=!0,this.surfaceGroup.add(this.rockInstanced);let u=no(this.rockFarCount),d=new E.MeshStandardMaterial({color:16777215,map:t.rockBillboardMap,alphaTest:.28,roughness:.96,metalness:.02,envMapIntensity:.14,side:E.DoubleSide});this.rockFarFadeUniforms=lo(d,e.radius,.18,.25,.57,.74),this.rockFarInstanced=new E.InstancedMesh(u,d,this.rockFarCount),this.rockFarInstanced.setColorAt(0,h),this.rockFarInstanced.visible=!1,this.rockFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.rockFarInstanced);let m=e.biome==="terrestrial"||e.biome==="ocean_archipelago"||e.biome==="emerald_jungle",g=e.biome==="cryogenic"||e.biome==="volcanic"||e.biome==="arid_canyon";if(e.landable&&(m||g)){if(m){let P=new E.CylinderGeometry(.009,.036,.91,6);P.translate(0,.435,0);let f=new E.MeshStandardMaterial({color:16777215,map:t.barkMap,normalMap:t.barkNormal,normalScale:new E.Vector2(1.1,1.1),roughness:.95,metalness:0,envMapIntensity:.2});this.treeFadeUniforms.push(ka(f,e.radius,.3,.42)),this.treeTrunkInstanced=new E.InstancedMesh(P,f,this.treeCount),this.treeTrunkInstanced.visible=!1,this.treeTrunkInstanced.frustumCulled=!1,this.treeTrunkInstanced.castShadow=!0,this.treeTrunkInstanced.receiveShadow=!0,this.surfaceGroup.add(this.treeTrunkInstanced);let w=new E.CircleGeometry(.42,10);w.rotateX(-Math.PI*.5);let x=new E.MeshBasicMaterial({map:t.softShadowDisc,transparent:!0,depthWrite:!1,opacity:.44,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});this.shadowFadeUniforms=ka(x,e.radius,.3,.42),this.treeShadowInstanced=new E.InstancedMesh(w,x,this.treeCount),this.treeShadowInstanced.visible=!1,this.treeShadowInstanced.frustumCulled=!1,this.treeShadowInstanced.renderOrder=2,this.surfaceGroup.add(this.treeShadowInstanced)}let p=Mi(e.biome),v=m?new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:e.biome==="emerald_jungle"?t.jungleLeafMap:t.pineBoughMap,alphaTest:.35,roughness:.9,metalness:0,envMapIntensity:.18,side:E.DoubleSide}):new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.rockAlbedo,normalMap:t.rockNormal,roughness:e.biome==="cryogenic"?.22:.86,metalness:e.biome==="cryogenic"?.12:.04,envMapIntensity:e.biome==="cryogenic"?.85:.3});if(m){let P=ws(v,.012,e.biome==="emerald_jungle"?"#48c882":"#6e9a46",e.radius,.3,.42);this.foliageUniforms.push(P),this.treeFadeUniforms.push(P)}else this.treeFadeUniforms.push(ka(v,e.radius,.3,.42));this.treeCanopyInstanced=new E.InstancedMesh(p,v,this.treeCount),this.treeCanopyInstanced.setColorAt(0,h),this.treeCanopyInstanced.visible=!1,this.treeCanopyInstanced.frustumCulled=!1,this.treeCanopyInstanced.castShadow=!0,this.treeCanopyInstanced.receiveShadow=!0,this.surfaceGroup.add(this.treeCanopyInstanced);let S=no(this.treeFarCount),C=new E.MeshStandardMaterial({color:16777215,map:m?e.biome==="emerald_jungle"?t.jungleBillboardMap:t.pineBillboardMap:t.spireBillboardMap,alphaTest:.26,roughness:m?.92:e.biome==="cryogenic"?.28:.88,metalness:e.biome==="cryogenic"?.1:0,envMapIntensity:m?.16:.35,side:E.DoubleSide});if(this.treeFarFadeUniforms=lo(C,e.radius,.3,.42,.92,1.25),this.treeFarInstanced=new E.InstancedMesh(S,C,this.treeFarCount),this.treeFarInstanced.setColorAt(0,h),this.treeFarInstanced.visible=!1,this.treeFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.treeFarInstanced),m){let P=Si(),f=new E.MeshStandardMaterial({color:16777215,vertexColors:!0,map:t.grassBladeMap,alphaTest:.32,roughness:.88,metalness:0,envMapIntensity:.2,side:E.DoubleSide}),w=ws(f,.085,"#b8df68",e.radius,.032,.05);this.foliageUniforms.push(w),this.grassFadeUniforms=w,this.grassInstanced=new E.InstancedMesh(P,f,this.grassCount),this.grassInstanced.setColorAt(0,h),this.grassInstanced.visible=!1,this.grassInstanced.frustumCulled=!1,this.grassInstanced.receiveShadow=!0,this.surfaceGroup.add(this.grassInstanced);let x=no(this.grassFarCount),y=new E.MeshStandardMaterial({color:16777215,map:t.grassBladeMap,alphaTest:.24,roughness:.9,metalness:0,envMapIntensity:.16,side:E.DoubleSide});this.grassFarFadeUniforms=lo(y,e.radius,.032,.05,.078,.098),this.grassFarInstanced=new E.InstancedMesh(x,y,this.grassFarCount),this.grassFarInstanced.setColorAt(0,h),this.grassFarInstanced.visible=!1,this.grassFarInstanced.frustumCulled=!1,this.surfaceGroup.add(this.grassFarInstanced)}}if(e.atmosphere.enabled&&e.atmosphere.cloudCoverage>.05){this.volCloudBand=ia(e.atmosphere.cloudAltitude,e.terrain.maxElevation,e.terrain.hasOcean,e.terrain.oceanLevel);let p=e.radius+this.volCloudBand.topAlt;this.cloudBaseRadiusKm=p;let v=new E.SphereGeometry(p,112,72);this.cloudMat=ss(e),this.cloudMesh=new E.Mesh(v,this.cloudMat),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=6,this.surfaceGroup.add(this.cloudMesh)}if(e.atmosphere.enabled){let p=e.radius+e.atmosphere.height,v=new E.SphereGeometry(p,112,72);this.atmosphereMat=os(e),this.atmosphereMesh=new E.Mesh(v,this.atmosphereMat),this.atmosphereMesh.renderOrder=4,this.group.add(this.atmosphereMesh)}if(e.rings.enabled){let p=e.radius*e.rings.innerRadius,v=e.radius*e.rings.outerRadius,S=new E.RingGeometry(p,v,144,4);this.ringMat=is(e),this.ringMesh=new E.Mesh(S,this.ringMat),this.ringMesh.rotation.order="ZXY",this.ringMesh.rotation.x=Math.PI*.5+e.rings.tiltRad,this.ringMesh.rotation.z=e.axialTilt||0,this.ringMesh.renderOrder=5,this.group.add(this.ringMesh)}e.cometTail?.enabled&&(this.cometTailVisual=new Ta(e.radius,e.cometTail),this.group.add(this.cometTailVisual.group))}createPatchGeometry(e){let t=e+1,a=t*t,s=new Float32Array(a*3),i=new Float32Array(a),n=[];for(let c=0;c<e;c++)for(let l=0;l<e;l++){let h=c*t+l,u=h+1,d=h+t,m=d+1;(l+c&1)===0?n.push(h,u,d,u,m,d):n.push(h,u,m,h,m,d)}let r=new E.BufferGeometry;return r.setAttribute("position",new E.BufferAttribute(s,3)),r.setAttribute("aRawElev",new E.BufferAttribute(i,1)),r.setAttribute("aFeatures",new E.BufferAttribute(new Float32Array(a),1)),r.setAttribute("aParent",new E.BufferAttribute(new Float32Array(a*4),4)),r.setAttribute("aParentElev",new E.BufferAttribute(new Float32Array(a*2),2)),r.setIndex(n),r}rebuildWorldLockedPatch(e,t,a,s,i,n,r,c,l,h){let u=e.geometry,d=u.attributes.position,m=u.attributes.aRawElev,g=this.planet.radius,p=new E.Vector3,S=new E.Vector3().crossVectors(a.uAxis,a.vAxis).dot(a.normal)<0?-1:1,C=l.normal.equals(a.normal)?l.samples:null,P=Math.round((s-l.centerU)*t/n),f=Math.round((i-l.centerV)*t*S/n),w=new Array(d.count);l.samples=w,l.normal.copy(a.normal),l.uAxis.copy(a.uAxis),l.vAxis.copy(a.vAxis),l.centerU=s,l.centerV=i,l.spanUv=n,l.gridSize=t,l.flipV=S;let x=d.count;this._morphConformT.length<x&&(this._morphConformT=new Float32Array(x));let y=this._morphConformT,A=this._parentSampleTmp,{aParent:M,aParentElev:b,aFeatures:U,aRegional:I}=u.attributes,B=0;for(let F=0;F<=t;F++){let D=F/t-.5,z=D*S,_=i+z*n;for(let q=0;q<=t;q++){let W=q/t-.5,ee=s+W*n;p.copy(a.normal).addScaledVector(a.uAxis,ee).addScaledVector(a.vAxis,_).normalize();let L=q+P,de=F+f,K=C&&L>=0&&L<=t&&de>=0&&de<=t?C[de*(t+1)+L]:_t([p.x,p.y,p.z],this.planet.terrain,c?7:5);w[B]=K,I&&I.setXY(B,K.regionalHeight,K.relief);let Ce=g+K.elevationKm,te=K.rawNormalized;if(!(c?Ms(r.geometry,c,p.x,p.y,p.z,A):bi(r.geometry,this.globalSegW,this.globalSegH,p.x,p.y,p.z,A)))throw new Error(`Cannot sample parent terrain on ${this.planet.name}`);let Te=1-Jo(W,D);y[B]=Te,Ce+=(A.r-Ce)*Te,te+=(A.rawElev-te)*Te,M.setXYZW(B,A.nx,A.ny,A.nz,A.r-Ce),b.setXY(B,A.rawElev,A.features),U.setX(B,K.features+(A.features-K.features)*Te),d.setXYZ(B,p.x*Ce,p.y*Ce,p.z*Ce),m.setX(B,te),B++}}d.needsUpdate=!0,m.needsUpdate=!0,M.needsUpdate=b.needsUpdate=U.needsUpdate=!0,I&&(I.needsUpdate=!0),u.computeVertexNormals();let R=u.attributes.normal;for(let F=0;F<B;F++){let D=y[F];if(D>0){let z=R.getX(F)*(1-D)+M.getX(F)*D,_=R.getY(F)*(1-D)+M.getY(F)*D,q=R.getZ(F)*(1-D)+M.getZ(F)*D,W=Math.sqrt(z*z+_*_+q*q)||1;R.setXYZ(F,z/W,_/W,q/W)}}if(R.needsUpdate=!0,h>0){let F=0;for(let D=0;D<=t;D++){let z=D===0||D===t;for(let _=0;_<=t;_++){if(z||_===0||_===t){let q=d.getX(F),W=d.getY(F),ee=d.getZ(F),L=Math.sqrt(q*q+W*W+ee*ee)||1,de=(L-h)/L;d.setXYZ(F,q*de,W*de,ee*de)}F++}}d.needsUpdate=!0}u.computeBoundingSphere()}surfaceRadiusAt(e,t){let a=this.lastMicroSpec;if(!this.microPatch?.visible)return null;let s=e.dot(a.normal);if(s<=.05)return null;let i=e.dot(a.uAxis)/s,n=e.dot(a.vAxis)/s;if(Math.max(Math.abs(i-a.centerU),Math.abs(n-a.centerV))>=.49*a.spanUv)return null;let r=this.propSurface(e,i,n);return t&&t.set(r.nx,r.ny,r.nz),r.r}propSurface(e,t,a){let s=this.lastNearSpec,i=this.nearPatch?.visible&&Math.max(Math.abs(t-s.centerU),Math.abs(a-s.centerV))<.48*s.spanUv,n=this._parentSampleTmp;if(!Ms(i?this.nearPatch.geometry:this.microPatch.geometry,i?s:this.lastMicroSpec,e.x,e.y,e.z,n))throw new Error(`Cannot ground surface prop on ${this.planet.name}`);let c=i?this.nearPatch:this.microPatch;return n.r+=n.parentOffset*(1-c.material.uniforms.uPatchWeight.value),n}rebuildSurfaceProps(e,t,a){if(!this.planet.landable){this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new E.Object3D,c=new E.Object3D,l=new E.Vector3,h=new E.Vector3(0,1,0),u=new E.Color,d=gs,m=d/s,g=Math.round(t*s/d),p=Math.round(a*s/d),v=0;for(let S=-10;S<=10&&v<this.rockCount;S++)for(let C=-10;C<=10&&v<this.rockCount;C++){if(C*C+S*S>100)continue;let P=g+C,f=p+S;if(fe(P,f,e.face,i+101)>.7)continue;let x=(fe(P,f,e.face,i+103)-.5)*.85,y=(fe(P,f,e.face,i+107)-.5)*.85,A=(P+x)*m,M=(f+y)*m;l.copy(e.normal).addScaledVector(e.uAxis,A).addScaledVector(e.vAxis,M).normalize();let b=this.propSurface(l,A,M);if(this.planet.terrain.hasOcean&&b.rawElev<this.planet.terrain.oceanLevel)continue;let U=fe(P,f,e.face,i+109),I=32e-5+Math.pow(U,3)*.0035,B=b.r-I*.14;r.position.copy(l).multiplyScalar(B),r.quaternion.setFromUnitVectors(h,l),r.rotateY(fe(P,f,e.face,i+113)*Math.PI*2);let R=I*(.9+fe(P,f,e.face,i+127)*.7),F=I*(.48+fe(P,f,e.face,i+131)*.52),D=I*(.9+fe(P,f,e.face,i+137)*.7);r.scale.set(R,F,D),r.updateMatrix(),this.rockInstanced.setMatrixAt(v,r.matrix);let z=.58+fe(P,f,e.face,i+139)*.34;u.setRGB(.72*z,.69*z,.63*z),this.rockInstanced.setColorAt(v,u),v++}if(this.rockInstanced.count=v,this.rockInstanced.instanceMatrix.needsUpdate=!0,this.rockInstanced.instanceColor&&(this.rockInstanced.instanceColor.needsUpdate=!0),this.rockInstanced.visible=v>0,this.treeCanopyInstanced){let S=ys,C=S/s,P=Math.round(t*s/S),f=Math.round(a*s/S),w=0;for(let x=-12;x<=12&&w<this.treeCount;x++)for(let y=-12;y<=12&&w<this.treeCount;y++){if(y*y+x*x>144)continue;let A=P+y,M=f+x,b=fe(A,M,e.face,i+211),U=Math.sin(A*.34+i)*Math.cos(M*.32-i*.5)+.45*Math.sin((A+M)*.22);if(b>(n==="emerald_jungle"?.75:n==="terrestrial"?.46:.36)+U*.68)continue;let B=(fe(A,M,e.face,i+223)-.5)*.9,R=(fe(A,M,e.face,i+227)-.5)*.9,F=(A+B)*C,D=(M+R)*C;l.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,D).normalize();let z=this.propSurface(l,F,D);if(this.planet.terrain.hasOcean&&z.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(z.rawElev>.62||Math.abs(l.y)>.8))continue;let q=.007+fe(A,M,e.face,i+229)*.016,W=q*(.32+fe(A,M,e.face,i+233)*.21),ee=z.r-45e-5;r.position.copy(l).multiplyScalar(ee),r.quaternion.setFromUnitVectors(h,l),r.rotateY(fe(A,M,e.face,i+239)*Math.PI*2),r.rotateX((fe(A,M,e.face,i+251)-.5)*.07),r.rotateZ((fe(A,M,e.face,i+257)-.5)*.07),r.scale.set(W,q,W),r.updateMatrix(),this.treeTrunkInstanced&&this.treeTrunkInstanced.setMatrixAt(w,r.matrix),this.treeCanopyInstanced.setMatrixAt(w,r.matrix),this.treeShadowInstanced&&(c.position.copy(l).multiplyScalar(z.r+25e-5),l.set(z.nx,z.ny,z.nz),c.quaternion.setFromUnitVectors(h,l),c.scale.set(W*1.1,W*1.1,W*1.1),c.updateMatrix(),this.treeShadowInstanced.setMatrixAt(w,c.matrix));let L=fe(A,M,e.face,i+241);n==="terrestrial"?u.setRGB(.52+L*.22,.6+L*.18,.44+L*.16):n==="ocean_archipelago"?u.setRGB(.62+L*.2,.72+L*.16,.5+L*.16):n==="emerald_jungle"?u.setRGB(.46+L*.22,.74+L*.16,.62+L*.18):n==="cryogenic"?u.setRGB(.66+L*.22,.86+L*.14,.98):n==="volcanic"?u.setRGB(.24+L*.12,.22+L*.1,.22+L*.1):u.setRGB(.74+L*.18,.46+L*.14,.28+L*.1),this.treeCanopyInstanced.setColorAt(w,u),w++}this.treeCanopyInstanced.count=w,this.treeTrunkInstanced&&(this.treeTrunkInstanced.count=w),this.treeShadowInstanced&&(this.treeShadowInstanced.count=w),this.treeTrunkInstanced&&(this.treeTrunkInstanced.instanceMatrix.needsUpdate=!0,this.treeTrunkInstanced.visible=w>0),this.treeShadowInstanced&&(this.treeShadowInstanced.instanceMatrix.needsUpdate=!0,this.treeShadowInstanced.visible=w>0),this.treeCanopyInstanced.instanceMatrix.needsUpdate=!0,this.treeCanopyInstanced.instanceColor&&(this.treeCanopyInstanced.instanceColor.needsUpdate=!0),this.treeCanopyInstanced.visible=w>0}if(this.grassInstanced){let S=bs,C=S/s,P=Math.round(t*s/S),f=Math.round(a*s/S),w=0;for(let x=-19;x<=19&&w<this.grassCount;x++)for(let y=-19;y<=19&&w<this.grassCount;y++){if(y*y+x*x>361)continue;let A=P+y,M=f+x;if(fe(A,M,e.face,i+307)>.84)continue;let U=(fe(A,M,e.face,i+311)-.5)*.92,I=(fe(A,M,e.face,i+313)-.5)*.92,B=(A+U)*C,R=(M+I)*C;l.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,R).normalize();let F=this.propSurface(l,B,R);if(F.rawElev<this.planet.terrain.oceanLevel+.01||F.rawElev>.58)continue;let D=fe(A,M,e.face,i+317),z=65e-5+D*.00145,_=3e-4+D*55e-5,q=F.r-8e-5;r.position.copy(l).multiplyScalar(q),l.set(F.nx,F.ny,F.nz),r.quaternion.setFromUnitVectors(h,l),r.rotateY(fe(A,M,e.face,i+331)*Math.PI*2),r.scale.set(z,_,z),r.updateMatrix(),this.grassInstanced.setMatrixAt(w,r.matrix);let W=fe(A,M,e.face,i+337);n==="emerald_jungle"?u.setRGB(.54+W*.24,.84+W*.18,.62+W*.2):u.setRGB(.64+W*.26,.74+W*.2,.46+W*.16),this.grassInstanced.setColorAt(w,u),w++}this.grassInstanced.count=w,this.grassInstanced.instanceMatrix.needsUpdate=!0,this.grassInstanced.instanceColor&&(this.grassInstanced.instanceColor.needsUpdate=!0),this.grassInstanced.visible=w>0}}rebuildFarSurfaceProps(e,t,a){if(!this.planet.landable){this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1);return}let s=this.planet.radius,i=this.planet.terrain.seed,n=this.planet.biome,r=new E.Object3D;r.quaternion.identity(),r.scale.set(1,1,1);let c=new E.Vector3,l=new E.Color,h=gs,u=h/s,d=Math.round(t*s/h),m=Math.round(a*s/h),g=this.rockFarInstanced.geometry.attributes.aBillboardScale,p=0;for(let v=-24;v<=24&&p<this.rockFarCount;v++)for(let S=-24;S<=24&&p<this.rockFarCount;S++){if(S*S+v*v>576)continue;let C=d+S,P=m+v;if(fe(C,P,e.face,i+101)>.7)continue;let w=(fe(C,P,e.face,i+103)-.5)*.85,x=(fe(C,P,e.face,i+107)-.5)*.85,y=(C+w)*u,A=(P+x)*u;c.copy(e.normal).addScaledVector(e.uAxis,y).addScaledVector(e.vAxis,A).normalize();let M=this.propSurface(c,y,A);if(this.planet.terrain.hasOcean&&M.rawElev<this.planet.terrain.oceanLevel)continue;let b=fe(C,P,e.face,i+109),U=32e-5+Math.pow(b,3)*.0035,I=M.r-U*.14;r.position.copy(c).multiplyScalar(I),r.updateMatrix(),this.rockFarInstanced.setMatrixAt(p,r.matrix);let B=U*(1.25+fe(C,P,e.face,i+127)*.75),R=U*(.5+fe(C,P,e.face,i+131)*.48);g.setXY(p,B,R);let F=.52+fe(C,P,e.face,i+139)*.3;l.setRGB(.72*F,.69*F,.63*F),this.rockFarInstanced.setColorAt(p,l),p++}if(this.rockFarInstanced.count=p,this.rockFarInstanced.instanceMatrix.needsUpdate=!0,g.needsUpdate=!0,this.rockFarInstanced.instanceColor&&(this.rockFarInstanced.instanceColor.needsUpdate=!0),this.rockFarInstanced.visible=p>0,this.treeFarInstanced){let v=ys,S=v/s,C=Math.round(t*s/v),P=Math.round(a*s/v),f=this.treeFarInstanced.geometry.attributes.aBillboardScale,w=0;for(let x=-32;x<=32&&w<this.treeFarCount;x++)for(let y=-32;y<=32&&w<this.treeFarCount;y++){if(y*y+x*x>1024)continue;let A=C+y,M=P+x,b=fe(A,M,e.face,i+211),U=Math.sin(A*.34+i)*Math.cos(M*.32-i*.5)+.45*Math.sin((A+M)*.22);if(b>(n==="emerald_jungle"?.75:n==="terrestrial"?.46:.36)+U*.68)continue;let B=(fe(A,M,e.face,i+223)-.5)*.9,R=(fe(A,M,e.face,i+227)-.5)*.9,F=(A+B)*S,D=(M+R)*S;c.copy(e.normal).addScaledVector(e.uAxis,F).addScaledVector(e.vAxis,D).normalize();let z=this.propSurface(c,F,D);if(this.planet.terrain.hasOcean&&z.rawElev<this.planet.terrain.oceanLevel+.004||n==="terrestrial"&&(z.rawElev>.62||Math.abs(c.y)>.8))continue;let q=.007+fe(A,M,e.face,i+229)*.016,W=q*(.32+fe(A,M,e.face,i+233)*.21),ee=z.r-45e-5;r.position.copy(c).multiplyScalar(ee),r.updateMatrix(),this.treeFarInstanced.setMatrixAt(w,r.matrix),f.setXY(w,W*(this.treeTrunkInstanced?1.35:1),q);let L=fe(A,M,e.face,i+241);n==="terrestrial"?l.setRGB(.44+L*.18,.52+L*.15,.38+L*.12):n==="ocean_archipelago"?l.setRGB(.54+L*.18,.64+L*.16,.44+L*.14):n==="emerald_jungle"?l.setRGB(.46+L*.2,.7+L*.16,.56+L*.16):n==="cryogenic"?l.setRGB(.66+L*.22,.86+L*.14,.98):n==="volcanic"?l.setRGB(.24+L*.12,.22+L*.1,.22+L*.1):l.setRGB(.74+L*.18,.46+L*.14,.28+L*.1),this.treeFarInstanced.setColorAt(w,l),w++}this.treeFarInstanced.count=w,this.treeFarInstanced.instanceMatrix.needsUpdate=!0,f.needsUpdate=!0,this.treeFarInstanced.instanceColor&&(this.treeFarInstanced.instanceColor.needsUpdate=!0),this.treeFarInstanced.visible=w>0}if(this.grassFarInstanced){let v=bs,S=v/s,C=Math.round(t*s/v),P=Math.round(a*s/v),f=this.grassFarInstanced.geometry.attributes.aBillboardScale,w=0;for(let x=-24;x<=24&&w<this.grassFarCount;x++)for(let y=-24;y<=24&&w<this.grassFarCount;y++){if(y*y+x*x>576)continue;let A=C+y,M=P+x;if(fe(A,M,e.face,i+307)>.84)continue;let U=(fe(A,M,e.face,i+311)-.5)*.92,I=(fe(A,M,e.face,i+313)-.5)*.92,B=(A+U)*S,R=(M+I)*S;c.copy(e.normal).addScaledVector(e.uAxis,B).addScaledVector(e.vAxis,R).normalize();let F=this.propSurface(c,B,R);if(F.rawElev<this.planet.terrain.oceanLevel+.01||F.rawElev>.58)continue;let D=fe(A,M,e.face,i+317),z=65e-5+D*.00145,_=3e-4+D*55e-5,q=F.r-8e-5;r.position.copy(c).multiplyScalar(q),r.updateMatrix(),this.grassFarInstanced.setMatrixAt(w,r.matrix),f.setXY(w,z,_);let W=fe(A,M,e.face,i+337);n==="emerald_jungle"?l.setRGB(.54+W*.24,.84+W*.18,.62+W*.2):l.setRGB(.64+W*.26,.74+W*.2,.46+W*.16),this.grassFarInstanced.setColorAt(w,l),w++}this.grassFarInstanced.count=w,this.grassFarInstanced.instanceMatrix.needsUpdate=!0,f.needsUpdate=!0,this.grassFarInstanced.instanceColor&&(this.grassFarInstanced.instanceColor.needsUpdate=!0),this.grassFarInstanced.visible=w>0}}setRenderOrder(e,t=!1,a=500){this.ringMesh&&(this.ringMesh.renderOrder=e+3),t?(this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=a),this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=a+1),this.cloudMesh&&(this.cloudMesh.renderOrder=a+2)):(this.treeShadowInstanced&&(this.treeShadowInstanced.renderOrder=e+1),this.atmosphereMesh&&(this.atmosphereMesh.renderOrder=e+2),this.cloudMesh&&(this.cloudMesh.renderOrder=e+4)),this.cometTailVisual&&this.cometTailVisual.setRenderOrder(e)}update(e,t,a,s,i,n,r,c=null){this.group.position.copy(e);let l=zt(this.planet,r);this._bodyQuat.set(l[0],l[1],l[2],l[3]),this._invBodyQuat.copy(this._bodyQuat).invert(),this.surfaceGroup.quaternion.copy(this._bodyQuat),this._bodyMat4.makeRotationFromQuaternion(this._bodyQuat),this.surfaceMat.uniforms.uBodyMat.value.setFromMatrix4(this._bodyMat4),this.surfaceMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uBodyMat.value).transpose(),this._shipLocalDirTmp.copy(s).applyQuaternion(this._invBodyQuat).normalize();let h=this._shipLocalDirTmp;this.surfaceMat.uniforms.uSunDir.value.copy(t),this.surfaceMat.uniforms.uSunColor.value.set(a),this.surfaceMat.uniforms.uPlanetCenter.value.copy(e),this.surfaceMat.uniforms.uTime.value=r,this.surfaceMat.uniforms.uCamAltitudeKm.value=Math.max(0,i);for(let m of this.foliageUniforms)m.uTime.value=r,m.uSunDir.value.copy(t);if(this.atmosphereMat&&(this.atmosphereMat.uniforms.uPlanetCenter.value.copy(e),this.atmosphereMat.uniforms.uSunDir.value.copy(t)),this.cloudMat&&this.cloudMesh){this.cloudMat.uniforms.uSunDir.value.copy(t),this.cloudMat.uniforms.uPlanetCenter.value.copy(e),this.cloudMat.uniforms.uTime.value=r,this.cloudMat.uniforms.uInvBodyMat.value.copy(this.surfaceMat.uniforms.uInvBodyMat.value),c?this._camLocalTmp.copy(c).sub(e):this._camLocalTmp.copy(e).negate();let m=Math.max(0,this._camLocalTmp.length()-this.planet.radius);this.cloudMat.uniforms.uCamAltitudeKm.value=n?m:9999,this.cloudMat.uniforms.uOpacityMult.value=1;let g=ts(m,this.planet.radius,this.planet.atmosphere.cloudAltitude,n,this.volCloudBand);g.mode==="camera"?(this._camLocalTmp.applyQuaternion(this._invBodyQuat),this.cloudMesh.position.copy(this._camLocalTmp)):this.cloudMesh.position.set(0,0,0),this.cloudMesh.scale.setScalar(g.radiusKm/this.cloudBaseRadiusKm),this.cloudMat.side=g.frontSide?E.FrontSide:E.BackSide}this.ringMat&&(this.ringMat.uniforms.uSunDir.value.copy(t),this.ringMat.uniforms.uPlanetCenter.value.copy(e)),this.cometTailVisual&&this.cometTailVisual.update(t,r);let u=this.planet.radius,d=Zo(i,u);if(this.nearPatch&&(this.nearPatch.visible=!1),this.microMat.uniforms.uDiscardHalfSpan.value=-1,n&&this.planet.landable&&d.mesoActive){let{uPatchOrigin:m,uPatchWorldOrigin:g}=this.surfaceMat.uniforms;m.value.copy(e).negate().applyQuaternion(this._invBodyQuat).round(),g.value.copy(m.value).applyQuaternion(this._bodyQuat).add(e);let p=gi(h),v=Math.min(115,u*.62),C=v*4/this.mesoGridSize/u,P=Math.round(p.u/C)*C,f=Math.round(p.v/C)*C,w=`${p.face}:${Math.round(p.u/C)}:${Math.round(p.v/C)}`;this.mesoMat.uniforms.uPatchWeight.value=d.mesoWeight,this.mesoPatch.visible=!0;let x=!1;if(w!==this.lastMesoKey&&(this.lastMesoKey=w,this.lastMicroKey="",x=!0,this.rebuildWorldLockedPatch(this.mesoPatch,this.mesoGridSize,p,P,f,v/u,this.globalMesh,null,this.lastMesoSpec,.08)),ro(this.globalMesh,this.lastMesoSpec),d.microActive){let b=Math.min(8.4,u*.12),I=b*4/this.microGridSize/u,B=Math.round(p.u/I)*I,R=Math.round(p.v/I)*I,F=`${p.face}:${Math.round(p.u/I)}:${Math.round(p.v/I)}`;if(this.microMat.uniforms.uPatchWeight.value=d.microWeight,this.microPatch.visible=!0,(x||F!==this.lastMicroKey)&&(this.lastMicroKey=F,this.lastNearKey="",this.rebuildWorldLockedPatch(this.microPatch,this.microGridSize,p,B,R,b/u,this.mesoPatch,this.lastMesoSpec,this.lastMicroSpec,.015)),ro(this.mesoPatch,this.lastMicroSpec),i<1.4){let z=Math.min(.48,b*.4)/u,_=z*8/64,q=Math.round(p.u/_),W=Math.round(p.v/_),ee=`${p.face}:${q}:${W}`;this.nearPatch||(this.nearPatch=new E.Mesh(this.createPatchGeometry(64),this.nearMaterial()),this.nearPatch.geometry.setAttribute("aRegional",new E.BufferAttribute(new Float32Array(65**2*2),2)),this.nearPatch.receiveShadow=!0,this.surfaceGroup.add(this.nearPatch)),ee!==this.lastNearKey&&(this.rebuildWorldLockedPatch(this.nearPatch,64,p,q*_,W*_,z,this.microPatch,this.lastMicroSpec,this.lastNearSpec,.002),this.lastNearKey=ee),this.nearPatch.visible=!0,this.nearPatch.material.uniforms.uPatchWeight.value=1-yt(.18,1.4,i),ro(this.microPatch,this.lastNearSpec)}}else this.microPatch.visible=!1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1;let y=d.treeFade>.005||d.rockFade>.005||d.grassFade>.005,A=d.farTreeFade>.005||d.farRockFade>.005||d.farGrassFade>.005,M=this.nearPatch?.visible?`near:${this.lastNearKey}:${Math.round(this.nearPatch.material.uniforms.uPatchWeight.value*12)}`:`micro:${this.lastMicroKey}:${Math.round(d.microWeight*12)}`;if(this._shipLocalPosTmp.copy(h).normalize(),y){let b=(d.grassFade>0?.028:.12)/u,U=Math.round(p.u/b)*b,I=Math.round(p.v/b)*b,B=`${M}:${U}:${I}`;B!==this.lastPropKey&&(this.lastPropKey=B,this.rebuildSurfaceProps(p,U,I)),this.rockFadeUniforms.uPropFade.value=d.rockFade,this.rockFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp);for(let R of this.treeFadeUniforms)R.uPropFade.value=d.treeFade,R.uShipLocalDir.value.copy(this._shipLocalPosTmp);this.shadowFadeUniforms&&(this.shadowFadeUniforms.uPropFade.value=d.shadowFade,this.shadowFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.grassFadeUniforms&&(this.grassFadeUniforms.uPropFade.value=d.grassFade,this.grassFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.rockInstanced.visible=d.rockFade>.005,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=d.treeFade>.005),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=d.treeFade>.005),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=d.shadowFade>.005),this.grassInstanced&&(this.grassInstanced.visible=d.grassFade>.005)}else this.rockInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1);if(A){let b=(d.farGrassFade>0?.028:.24)/u,U=Math.round(p.u/b)*b,I=Math.round(p.v/b)*b,B=`${M}:${U}:${I}`;B!==this.lastFarPropKey&&(this.lastFarPropKey=B,this.rebuildFarSurfaceProps(p,U,I)),this.rockFarFadeUniforms.uPropFade.value=d.farRockFade,this.rockFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp),this.treeFarFadeUniforms&&(this.treeFarFadeUniforms.uPropFade.value=d.farTreeFade,this.treeFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.grassFarFadeUniforms&&(this.grassFarFadeUniforms.uPropFade.value=d.farGrassFade,this.grassFarFadeUniforms.uShipLocalDir.value.copy(this._shipLocalPosTmp)),this.rockFarInstanced.visible=d.farRockFade>.005,this.treeFarInstanced&&(this.treeFarInstanced.visible=d.farTreeFade>.005),this.grassFarInstanced&&(this.grassFarInstanced.visible=d.farGrassFade>.005)}else this.rockFarInstanced.visible=!1,this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1)}else this.mesoPatch.visible=!1,this.microPatch.visible=!1,this.rockInstanced.visible=!1,this.rockFarInstanced.visible=!1,this.treeTrunkInstanced&&(this.treeTrunkInstanced.visible=!1),this.treeCanopyInstanced&&(this.treeCanopyInstanced.visible=!1),this.treeShadowInstanced&&(this.treeShadowInstanced.visible=!1),this.treeFarInstanced&&(this.treeFarInstanced.visible=!1),this.grassInstanced&&(this.grassInstanced.visible=!1),this.grassFarInstanced&&(this.grassFarInstanced.visible=!1),this.surfaceMat.uniforms.uDiscardHalfSpan.value=-1,this.mesoMat.uniforms.uDiscardHalfSpan.value=-1}dispose(){this.group.traverse(e=>{e.geometry&&e.geometry.dispose();let t=e.material;Array.isArray(t)?t.forEach(a=>a.dispose()):t&&t.dispose()})}};var Mt=globalThis.THREE;function Ee(o){let e=document.createElement("canvas");e.width=o,e.height=o;let t=e.getContext("2d");return[e,t]}function _e(o,e,t,a=1,s=!1){let i=new Mt.CanvasTexture(o);return i.wrapS=s?Mt.ClampToEdgeWrapping:Mt.RepeatWrapping,i.wrapT=s?Mt.ClampToEdgeWrapping:Mt.RepeatWrapping,i.repeat.set(a,a),i.colorSpace=e?Mt.SRGBColorSpace:Mt.NoColorSpace,i.anisotropy=t,i.generateMipmaps=!0,i.minFilter=Mt.LinearMipmapLinearFilter,i.magFilter=Mt.LinearFilter,i.needsUpdate=!0,i}function Ht(o,e){let t=o.width,a=o.height,i=o.getContext("2d").getImageData(0,0,t,a).data,[n,r]=Ee(t),c=r.createImageData(t,a),l=c.data,h=(u,d)=>{let m=(u%t+t)%t,g=(d%a+a)%a;return i[(g*t+m)*4]/255};for(let u=0;u<a;u++)for(let d=0;d<t;d++){let m=h(d-1,u-1),g=h(d,u-1),p=h(d+1,u-1),v=h(d-1,u),S=h(d+1,u),C=h(d-1,u+1),P=h(d,u+1),f=h(d+1,u+1),w=(p+2*S+f-(m+2*v+C))*e,x=(C+2*P+f-(m+2*g+p))*e,y=1,A=1/Math.sqrt(w*w+x*x+y*y),M=(u*t+d)*4;l[M]=Math.round((-w*A*.5+.5)*255),l[M+1]=Math.round((x*A*.5+.5)*255),l[M+2]=Math.round((y*A*.5+.5)*255),l[M+3]=255}return r.putImageData(c,0,0),n}function Ts(){let[e,t]=Ee(256),[a,s]=Ee(256),i=t.createImageData(256,256),n=s.createImageData(256,256),r=qe(731),c=Math.PI*2;for(let l=0;l<256;l++)for(let h=0;h<256;h++){let u=(l*256+h)*4,d=c*h/256,m=c*l/256,g=Math.cos(32*d)*Math.cos(32*m),p=Math.sin(6*m+2*Math.sin(3*d))+.5*Math.cos(11*m-4*d),v=h%64<3||l%128<3,S=h%64===5&&l%6<4,C=235+8*g+7*p+r()*10-(v?45:0);i.data.set([C,C,C+2,255],u),n.data[u]=125+10*g+36*p+(S?40:v?-46:0),n.data[u+3]=255}return t.putImageData(i,0,0),s.putImageData(n,0,0),{map:_e(e,!0,4),normalMap:_e(Ht(a,1.8),!1,4)}}function Ba(o){let t=o.getContext("2d").getImageData(0,0,o.width,o.height).data,a=0,s=0,i=0,n=o.width*o.height,r=Array.from({length:256},(c,l)=>{let h=l/255;return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)});for(let c=0;c<t.length;c+=4)a+=r[t[c]],s+=r[t[c+1]],i+=r[t[c+2]];return[Math.max(.01,a/n),Math.max(.01,s/n),Math.max(.01,i/n)]}function it(o,e){let t=qe(e),a=new Float32Array(o*o);for(let i=0;i<a.length;i++)a[i]=t();let s=(i,n)=>{let r=(i%o+o)%o,c=(n%o+o)%o;return a[c*o+r]};return(i,n)=>{let r=i*o,c=n*o,l=Math.floor(r),h=Math.floor(c),u=r-l,d=c-h,m=u*u*u*(u*(u*6-15)+10),g=d*d*d*(d*(d*6-15)+10),p=s(l,h),v=s(l+1,h),S=s(l,h+1),C=s(l+1,h+1);return p+(v-p)*m+(S-p)*g+(p-v-S+C)*m*g}}function co(o,e){let t=qe(e),a=new Float32Array(o*o),s=new Float32Array(o*o),i=new Float32Array(o*o);for(let r=0;r<o*o;r++)a[r]=t(),s[r]=t(),i[r]=t();let n={f1:0,f2:0,id:0};return(r,c)=>{let l=r*o,h=c*o,u=Math.floor(l),d=Math.floor(h),m=1e9,g=1e9,p=0;for(let v=-1;v<=1;v++)for(let S=-1;S<=1;S++){let C=u+S,P=d+v,f=(C%o+o)%o,x=(P%o+o)%o*o+f,y=C+a[x]-l,A=P+s[x]-h,M=Math.sqrt(y*y+A*A);M<m?(g=m,m=M,p=i[x]):M<g&&(g=M)}return n.f1=m,n.f2=g,n.id=p,n}}function jt(o,e,t){let a=0,s=.5,i=0;for(let n of t)a+=n(o,e)*s,i+=s,s*=.5;return a/i}function Ps(o){let e=new Mt.PMREMGenerator(o);e.compileEquirectangularShader();let t=256,a=128,[s,i]=Ee(t);s.width=t,s.height=a;let n=i.createLinearGradient(0,0,0,a);n.addColorStop(0,"#070b14"),n.addColorStop(.35,"#263445"),n.addColorStop(.46,"#7591ad"),n.addColorStop(.49,"#c0d1df"),n.addColorStop(.52,"#495969"),n.addColorStop(.72,"#222832"),n.addColorStop(1,"#090b10"),i.fillStyle=n,i.fillRect(0,0,t,a);let r=i.createRadialGradient(t*.25,a*.34,2,t*.25,a*.34,42);r.addColorStop(0,"rgba(255, 246, 232, 0.95)"),r.addColorStop(.28,"rgba(220, 232, 255, 0.38)"),r.addColorStop(1,"rgba(220, 232, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,t,a);let c=i.createRadialGradient(t*.75,a*.58,4,t*.75,a*.58,56);c.addColorStop(0,"rgba(95, 148, 214, 0.42)"),c.addColorStop(1,"rgba(95, 148, 214, 0)"),i.fillStyle=c,i.fillRect(0,0,t,a);let l=new Mt.CanvasTexture(s);l.mapping=Mt.EquirectangularReflectionMapping,l.colorSpace=Mt.SRGBColorSpace,l.needsUpdate=!0;let h=e.fromEquirectangular(l);return l.dispose(),e.dispose(),h.texture}function As(o){let e=Math.min(8,o.capabilities.getMaxAnisotropy()),t=qe(1337),[a,s]=Ee(512),[i,n]=Ee(512),[r,c]=Ee(512);s.fillStyle="#dcdcdc",s.fillRect(0,0,512,512),n.fillStyle="#888888",n.fillRect(0,0,512,512),c.fillStyle="#707070",c.fillRect(0,0,512,512);let l=[0,128,256,384,512];for(let O=0;O<4;O++)for(let $=0;$<4;$++){let Z=204+Math.floor(t()*34),ae=Math.floor(t()*8);s.fillStyle=`rgb(${Z-ae*.4},${Z},${Z+ae*.5})`,s.fillRect(O*128+2,$*128+2,124,124);let le=128+Math.floor(t()*20);n.fillStyle=`rgb(${le},${le},${le})`,n.fillRect(O*128+3,$*128+3,122,122);let Me=72+Math.floor(t()*68);c.fillStyle=`rgb(${Me},${Me},${Me})`,c.fillRect(O*128+2,$*128+2,124,124);let be=s.createLinearGradient(O*128,$*128,O*128,$*128+42);be.addColorStop(0,"rgba(42, 48, 56, 0.22)"),be.addColorStop(1,"rgba(42, 48, 56, 0)"),s.fillStyle=be,s.fillRect(O*128+2,$*128+2,124,42),(O+$)%3===0&&(s.strokeStyle="rgba(55, 62, 72, 0.65)",s.lineWidth=2,s.strokeRect(O*128+22,$*128+26,44,34),n.strokeStyle="#323232",n.lineWidth=2.5,n.strokeRect(O*128+22,$*128+26,44,34));for(let Se of[10,64,118])for(let ge of[10,118])s.fillStyle="rgba(65, 72, 82, 0.55)",s.beginPath(),s.arc(O*128+Se,$*128+ge,2,0,Math.PI*2),s.fill(),n.fillStyle="#363636",n.beginPath(),n.arc(O*128+Se,$*128+ge,2.4,0,Math.PI*2),n.fill()}for(let O=0;O<2200;O++){let $=Math.floor(t()*512),Z=Math.floor(t()*512),ae=18+t()*90,le=114+Math.floor(t()*28);n.fillStyle=`rgba(${le},${le},${le},0.35)`,n.fillRect(Z,$,ae,1),s.fillStyle=t()>.5?"rgba(255,255,255,0.05)":"rgba(20,24,30,0.06)",s.fillRect(Z,$,ae,1);let Me=70+Math.floor(t()*55);c.fillStyle=`rgba(${Me},${Me},${Me},0.32)`,c.fillRect(Z,$,ae,1)}s.strokeStyle="rgba(34, 40, 48, 0.78)",s.lineWidth=2.6,n.strokeStyle="#202020",n.lineWidth=3.2,c.strokeStyle="#e0e0e0",c.lineWidth=3.6;for(let O of l)for(let $ of[s,n,c])$.beginPath(),$.moveTo(O,0),$.lineTo(O,512),$.stroke(),$.beginPath(),$.moveTo(0,O),$.lineTo(512,O),$.stroke();let h=Ht(i,2.4),[u,d]=Ee(512),[m,g]=Ee(512);d.fillStyle="#12151a",d.fillRect(0,0,512,512),g.fillStyle="#202020",g.fillRect(0,0,512,512);let p=22,v=p*1.5,S=p*Math.sqrt(3);for(let O=-1;O<512/S+2;O++)for(let $=-1;$<512/v+2;$++){let Z=$*v,ae=O*S+($%2===0?0:S*.5),le=24+Math.floor(t()*20),Me=Math.floor(t()*7);d.fillStyle=`rgb(${le+Me},${le+2},${le+5})`,d.strokeStyle="#080a0d",d.lineWidth=2.4;let be=155+Math.floor(t()*45);g.fillStyle=`rgb(${be},${be},${be})`,g.strokeStyle="#141414",g.lineWidth=2.8;let Se=ge=>{ge.beginPath();for(let Fe=0;Fe<6;Fe++){let ke=Fe*Math.PI/3,ye=Z+Math.cos(ke)*(p-1.2),xe=ae+Math.sin(ke)*(p-1.2);Fe===0?ge.moveTo(ye,xe):ge.lineTo(ye,xe)}ge.closePath(),ge.fill(),ge.stroke()};Se(d),Se(g)}let[C,P]=Ee(256);P.fillStyle="#808080",P.fillRect(0,0,256,256);for(let O=0;O<480;O++){let $=t()*256,Z=t()*256,ae=8+t()*24,le=45+Math.floor(t()*175);P.fillStyle=`rgba(${le},${le},${le},0.48)`,P.beginPath(),P.moveTo($,Z),P.lineTo($+(t()-.5)*ae,Z+(t()-.5)*ae),P.lineTo($+(t()-.5)*ae,Z+(t()-.5)*ae),P.closePath(),P.fill()}let[f,w]=Ee(512);w.fillStyle="#071226",w.fillRect(0,0,512,512);let x=24,y=8,A=512/x,M=512/y;for(let O=0;O<y;O++)for(let $=0;$<x;$++){let Z=16+Math.floor(t()*16);w.fillStyle=`rgb(${17+Z},${31+Z},${60+Z*1.25})`,w.fillRect($*A+1,O*M+2,A-2,M-4),w.fillStyle="rgba(195, 211, 230, 0.65)",w.fillRect($*A,O*M,1.35,M),w.fillRect($*A,O*M,A,3)}w.fillStyle="#c8c5b8";for(let O=128;O<512;O+=128)w.fillRect(O-2,0,4,512);w.fillRect(0,252,512,8),w.strokeStyle="#bebfbd",w.lineWidth=5,w.strokeRect(2.5,2.5,507,507),w.fillRect(0,0,512,12),w.fillRect(0,500,512,12);let b=512,[U,I]=Ee(b),[B,R]=Ee(b);{let O=it(8,2101),$=it(16,2102),Z=it(32,2103),ae=it(64,2104),le=it(160,2105),Me=I.createImageData(b,b),be=R.createImageData(b,b),Se=Me.data,ge=be.data;for(let ke=0;ke<b;ke++){let ye=ke/b;for(let xe=0;xe<b;xe++){let Le=xe/b,He=jt(Le,ye,[O,$,Z]),Ue=ae(Le,ye)*.6+le(Le,ye)*.4,at=Math.max(0,Math.min(1,(He-.3)*2.4)),we=Math.max(0,Math.min(1,(.48-He)*2.8)),Ze=34+at*96-we*24+(Ue-.5)*44,mt=62+He*84-we*32+(Ue-.5)*48,Je=22+at*32-we*12+(Ue-.5)*24,ze=(ke*b+xe)*4;Se[ze]=Math.max(0,Math.min(255,Math.round(Ze))),Se[ze+1]=Math.max(0,Math.min(255,Math.round(mt))),Se[ze+2]=Math.max(0,Math.min(255,Math.round(Je))),Se[ze+3]=255;let et=Math.max(0,Math.min(1,at*.58+Ue*.42)),pt=Math.round(et*255);ge[ze]=pt,ge[ze+1]=pt,ge[ze+2]=pt,ge[ze+3]=255}}I.putImageData(Me,0,0),R.putImageData(be,0,0);let Fe=qe(3031);for(let ke=0;ke<16e3;ke++){let ye=Fe()*b,xe=Fe()*b,Le=5+Fe()*14,He=(Fe()-.5)*1.65-Math.PI*.5,Ue=ye+Math.cos(He)*Le,at=xe+Math.sin(He)*Le,we=Fe(),Ze=we<.34?`rgba(${28+Math.floor(we*36)}, ${52+Math.floor(we*48)}, ${20+Math.floor(we*20)}, 0.78)`:we<.76?`rgba(${72+Math.floor(we*52)}, ${122+Math.floor(we*48)}, ${38+Math.floor(we*24)}, 0.72)`:`rgba(${148+Math.floor(we*42)}, ${156+Math.floor(we*36)}, ${64+Math.floor(we*24)}, 0.65)`,mt=we>.45?"rgba(235,235,235,0.52)":"rgba(42,42,42,0.52)",Je=ye<20?[0,b]:ye>b-20?[0,-b]:[0],ze=xe<20?[0,b]:xe>b-20?[0,-b]:[0];I.lineWidth=1.2+Fe()*1.1,R.lineWidth=1.4,I.strokeStyle=Ze,R.strokeStyle=mt;for(let et of Je)for(let pt of ze)I.beginPath(),I.moveTo(ye+et,xe+pt),I.lineTo(Ue+et,at+pt),I.stroke(),R.beginPath(),R.moveTo(ye+et,xe+pt),R.lineTo(Ue+et,at+pt),R.stroke()}}let F=Ht(B,4.8),[D,z]=Ee(b),[_,q]=Ee(b),[W,ee]=Ee(b);{let O=it(6,4101),$=it(12,4102),Z=it(24,4103),ae=it(48,4104),le=it(96,4105),Me=it(192,4106),be=co(9,4107),Se=co(31,4108),ge=z.createImageData(b,b),Fe=q.createImageData(b,b),ke=ee.createImageData(b,b),ye=ge.data,xe=Fe.data,Le=ke.data;for(let He=0;He<b;He++){let Ue=He/b;for(let at=0;at<b;at++){let we=at/b,Ze=jt(we,Ue,[O,$])*.14,mt=jt(we+Ze,Ue*1+Ze*.5,[O,$,Z,ae]),Je=Z(we+Ze,Ue+Ze)*2-1,ze=ae(we,Ue)*2-1,et=Math.max(0,1-Math.sqrt(Je*Je+.025)),pt=Math.max(0,1-Math.sqrt(ze*ze+.025)),ea=Math.pow(et*.65+pt*.35,2.2),_o=le(we,Ue)*.6+Me(we,Ue)*.4,_a=be(we,Ue),za=Math.max(0,Math.min(1,(_a.f2-_a.f1)/.09)),Na=za*za*(3-2*za),Zs=Se(we,Ue),Ha=Math.max(0,Math.min(1,Zs.f1/.16)),Oa=Math.max(0,Math.min(1,mt*.42+ea*.26+_o*.15+Na*.12-(1-Na)*.1-(1-Ha)*.05+.02)),Js=ea<.22?.55+ea*2:1,ei=(_a.id-.5)*30,$a=(88+Oa*100+(_o-.5)*38+ei)*Js*(.6+.4*Na)*(.74+.26*Ha),St=(He*b+at)*4;ye[St]=Math.max(0,Math.min(255,Math.round($a*1.02))),ye[St+1]=Math.max(0,Math.min(255,Math.round($a*.99))),ye[St+2]=Math.max(0,Math.min(255,Math.round($a*.94))),ye[St+3]=255;let Ua=Math.round(Oa*255);xe[St]=Ua,xe[St+1]=Ua,xe[St+2]=Ua,xe[St+3]=255;let Wa=Math.max(120,Math.min(250,Math.round((.66+(1-Oa)*.28+(1-Ha)*.06)*255)));Le[St]=Wa,Le[St+1]=Wa,Le[St+2]=Wa,Le[St+3]=255}}z.putImageData(ge,0,0),q.putImageData(Fe,0,0),ee.putImageData(ke,0,0)}let L=Ht(_,5.2),[de,K]=Ee(b),[Ce,te]=Ee(b);{let O=it(8,5101),$=it(20,5102),Z=it(48,5103),ae=it(96,5104),le=it(192,5105),Me=co(22,5106),be=K.createImageData(b,b),Se=te.createImageData(b,b),ge=be.data,Fe=Se.data;for(let ye=0;ye<b;ye++){let xe=ye/b;for(let Le=0;Le<b;Le++){let He=Le/b,Ue=jt(He,xe,[O,$,Z]),at=ae(He,xe)*.65+le(He,xe)*.35,we=Me(He,xe),Ze=Math.max(0,Math.min(1,(we.f2-we.f1)/.12)),mt=Ze*Ze*(3-2*Ze),Je=Math.max(0,Math.min(1,Ue*.56+at*.24+mt*.2)),ze=106+Je*88+(at-.5)*34+(we.id-.5)*22-(1-mt)*16,et=(ye*b+Le)*4;ge[et]=Math.max(0,Math.min(255,Math.round(ze*1.08))),ge[et+1]=Math.max(0,Math.min(255,Math.round(ze*.96))),ge[et+2]=Math.max(0,Math.min(255,Math.round(ze*.8))),ge[et+3]=255;let pt=Math.round(Math.max(0,Math.min(1,Je))*255);Fe[et]=pt,Fe[et+1]=pt,Fe[et+2]=pt,Fe[et+3]=255}}K.putImageData(be,0,0),te.putImageData(Se,0,0);let ke=qe(5501);for(let ye=0;ye<2400;ye++){let xe=ke()*b,Le=ke()*b,He=1+ke()*2.9,Ue=86+Math.floor(ke()*124),at=He*(.58+ke()*.5),we=ke()*Math.PI,Ze=168+Math.floor(ke()*82);K.fillStyle=`rgba(${Ue},${Math.round(Ue*.94)},${Math.round(Ue*.86)},0.66)`,te.fillStyle=`rgba(${Ze},${Ze},${Ze},0.75)`;let mt=xe<10?[0,b]:xe>b-10?[0,-b]:[0],Je=Le<10?[0,b]:Le>b-10?[0,-b]:[0];for(let ze of mt)for(let et of Je)K.beginPath(),K.ellipse(xe+ze,Le+et,He,at,we,0,Math.PI*2),K.fill(),te.beginPath(),te.arc(xe+ze,Le+et,He,0,Math.PI*2),te.fill()}}let ve=Ht(Ce,4.4),[Te,Ke]=Ee(b),[Xe,Oe]=Ee(b);{let O=it(6,6101),$=it(16,6102),Z=it(40,6103),ae=it(112,6104),le=Ke.createImageData(b,b),Me=Oe.createImageData(b,b),be=le.data,Se=Me.data;for(let ge=0;ge<b;ge++){let Fe=ge/b;for(let ke=0;ke<b;ke++){let ye=ke/b,xe=jt(ye,Fe,[O,$])*.11,Le=(ye*18+Fe*3+xe*9.5)*Math.PI*2,He=Math.pow(.5+.5*Math.sin(Le+.35*Math.sin(Le)),1.25),Ue=.5+.5*Math.sin((ye*9-Fe*6+xe*5)*Math.PI*2),at=jt(ye,Fe,[O,$,Z]),we=ae(ye,Fe),Ze=Math.max(0,Math.min(1,He*.52+Ue*.14+at*.24+we*.1)),mt=148+Ze*68+(we-.5)*26,Je=(ge*b+ke)*4;be[Je]=Math.max(0,Math.min(255,Math.round(mt*1.08))),be[Je+1]=Math.max(0,Math.min(255,Math.round(mt*.98))),be[Je+2]=Math.max(0,Math.min(255,Math.round(mt*.8))),be[Je+3]=255;let ze=Math.round(Ze*255);Se[Je]=ze,Se[Je+1]=ze,Se[Je+2]=ze,Se[Je+3]=255}}Ke.putImageData(le,0,0),Oe.putImageData(Me,0,0)}let st=Ht(Xe,4.2),bt={grass:Ba(U),rock:Ba(D),soil:Ba(de),sand:Ba(Te)},[T,H]=Ee(512);H.clearRect(0,0,512,512);{let O=qe(7001),$=(Z,ae,le,Me,be)=>{let Se=Z+Math.cos(le)*Me,ge=ae+Math.sin(le)*Me;H.strokeStyle=be===0?"#423524":"#3a3320",H.lineWidth=be===0?7:3.5,H.lineCap="round",H.beginPath(),H.moveTo(Z,ae),H.lineTo(Se,ge),H.stroke();let Fe=Math.max(14,Math.floor(Me*.26));for(let ke=1;ke<=Fe;ke++){let ye=ke/Fe,xe=Z+(Se-Z)*ye,Le=ae+(ge-ae)*ye,He=Math.sin(Math.min(1,ye*.92+.08)*Math.PI*.78)*(be===0?1.15:.92);for(let Ue of[-1,1])for(let at=0;at<3;at++){let we=le+Ue*(.42+O()*.78)+(O()-.5)*.28,Ze=(8+O()*18)*(.55+He*.65),mt=xe+Math.cos(we)*Ze,Je=Le+Math.sin(we)*Ze,ze=.42+ye*.34+O()*.24,et=Math.min(255,Math.round(40*ze+18)),pt=Math.min(255,Math.round(74*ze+28)),ea=Math.min(255,Math.round(38*ze+16));H.strokeStyle=`rgb(${et},${pt},${ea})`,H.lineWidth=1.4+O()*1.6,H.beginPath(),H.moveTo(xe,Le),H.lineTo(mt,Je),H.stroke()}}if(be===0)for(let ke=0;ke<9;ke++){let ye=.08+ke/8*.8,xe=Z+(Se-Z)*ye,Le=ae+(ge-ae)*ye,He=Me*(.54-ye*.46);$(xe,Le,le-1.1-O()*.42,He,1),$(xe,Le,le+1.1+O()*.42,He,1)}};$(256,492,-Math.PI*.5,448,0),$(256,476,-Math.PI*.5-.42,290,1),$(256,476,-Math.PI*.5+.42,290,1)}let[re,X]=Ee(512);X.clearRect(0,0,512,512);{let O=qe(7209);X.strokeStyle="#3d2d1d",X.lineWidth=6,X.lineCap="round";for(let $=0;$<5;$++){let Z=-Math.PI*.5+($-2)*.36;X.beginPath(),X.moveTo(256,485),X.lineTo(256+Math.cos(Z)*320,485+Math.sin(Z)*320),X.stroke()}for(let $=0;$<280;$++){let Z=Math.pow(O(),.65)*205,ae=O()*Math.PI*2,le=256+Math.cos(ae)*Z,Me=250+Math.sin(ae)*Z*.92,be=14+O()*18,Se=26+O()*34,ge=ae+(O()-.5)*.8,Fe=.45+(1-Z/240)*.25+O()*.42;X.save(),X.translate(le,Me),X.rotate(ge),X.fillStyle=`rgb(${Math.min(255,Math.round(46*Fe+18))},${Math.min(255,Math.round(145*Fe+34))},${Math.min(255,Math.round(78*Fe+20))})`,X.beginPath(),X.moveTo(0,-Se*.5),X.quadraticCurveTo(be*.65,0,0,Se*.5),X.quadraticCurveTo(-be*.65,0,0,-Se*.5),X.fill(),X.restore()}}let[he,ue]=Ee(512);ue.clearRect(0,0,512,512);{let O=qe(8123);for(let $=0;$<95;$++){let Z=56+O()*400,ae=508,le=150+O()*310,Me=(O()-.5)*220,be=6+O()*11,Se=ue.createLinearGradient(Z,ae,Z+Me,ae-le),ge=O();Se.addColorStop(0,"rgb(34, 48, 22)"),Se.addColorStop(.45,`rgb(${68+Math.floor(ge*28)}, ${108+Math.floor(ge*28)}, ${34+Math.floor(ge*16)})`),Se.addColorStop(1,`rgb(${128+Math.floor(ge*46)}, ${154+Math.floor(ge*36)}, ${56+Math.floor(ge*24)})`),ue.fillStyle=Se,ue.beginPath(),ue.moveTo(Z-be*.5,ae),ue.quadraticCurveTo(Z+Me*.35-be*.35,ae-le*.55,Z+Me,ae-le),ue.quadraticCurveTo(Z+Me*.35+be*.35,ae-le*.55,Z+be*.5,ae),ue.closePath(),ue.fill()}}let[je,$e]=Ee(256),[ut,Q]=Ee(256);{let O=qe(9101);$e.fillStyle="#3d2d20",$e.fillRect(0,0,256,256),Q.fillStyle="#707070",Q.fillRect(0,0,256,256);for(let $=0;$<420;$++){let Z=O()*256,ae=O()*256,le=2+O()*6,Me=24+O()*88,be=O()<.48;$e.fillStyle=be?"rgba(26, 18, 12, 0.55)":"rgba(92, 72, 54, 0.45)",$e.fillRect(Z,ae,le,Me),Q.fillStyle=be?"rgba(30,30,30,0.6)":"rgba(205,205,205,0.55)",Q.fillRect(Z,ae,le,Me)}}let j=Ht(ut,3.8),[J,N]=Ee(128),Y=N.createRadialGradient(64,64,4,64,64,62);Y.addColorStop(0,"rgba(10, 18, 13, 0.46)"),Y.addColorStop(.42,"rgba(10, 18, 13, 0.22)"),Y.addColorStop(.76,"rgba(10, 18, 13, 0.06)"),Y.addColorStop(1,"rgba(10, 18, 13, 0.0)"),N.fillStyle=Y,N.fillRect(0,0,128,128);let[me,pe]=Ee(256);pe.clearRect(0,0,256,256);{let O=qe(6411);pe.fillStyle="#261a10",pe.fillRect(123,28,10,228);for(let $=0;$<34;$++){let Z=$/34,ae=(112-86*Z)*(.62+O()*.48);for(let le of[-1,1])pe.save(),pe.translate(128,194-170*Z),pe.rotate(le*(1.93-.92*Z+(O()-.5)*.48)),pe.drawImage(T,-ae*.29,-ae,ae*.58,ae),pe.restore()}}let[Re,Be]=Ee(256);Be.clearRect(0,0,256,256);{let O=qe(7417);Be.fillStyle="#412e1d",Be.fillRect(119,138,18,114);for(let $=0;$<95;$++){let Z=O()*Math.PI*2,ae=Math.pow(O(),.55)*86,le=128+Math.cos(Z)*ae,Me=96+Math.sin(Z)*ae*.68,be=18+O()*20,Se=.48+(1-Me/180)*.4+O()*.22;Be.fillStyle=`rgb(${Math.min(255,Math.round(44*Se+16))},${Math.min(255,Math.round(138*Se+30))},${Math.min(255,Math.round(74*Se+18))})`,Be.beginPath(),Be.arc(le,Me,be,0,Math.PI*2),Be.fill()}}let[ft,Ge]=Ee(256);Ge.clearRect(0,0,256,256);{let O=[{bx:84,tipX:62,tipY:82,w:42,c1:"#b8c0c8",c2:"#7c8590"},{bx:174,tipX:194,tipY:98,w:38,c1:"#aeb6bf",c2:"#737c86"},{bx:128,tipX:126,tipY:16,w:62,c1:"#e6edf4",c2:"#959fa9"}];for(let $ of O)Ge.fillStyle=$.c1,Ge.beginPath(),Ge.moveTo($.tipX,$.tipY),Ge.lineTo($.bx-$.w,254),Ge.lineTo($.bx,254),Ge.closePath(),Ge.fill(),Ge.fillStyle=$.c2,Ge.beginPath(),Ge.moveTo($.tipX,$.tipY),Ge.lineTo($.bx,254),Ge.lineTo($.bx+$.w,254),Ge.closePath(),Ge.fill()}let[vt,ne]=Ee(128);ne.clearRect(0,0,128,128);{let O=ne.createLinearGradient(0,32,0,124);O.addColorStop(0,"#6c665d"),O.addColorStop(.55,"#4c4841"),O.addColorStop(1,"#2c2925"),ne.fillStyle=O,ne.beginPath(),ne.moveTo(8,124),ne.lineTo(6,94),ne.lineTo(24,58),ne.lineTo(50,38),ne.lineTo(80,42),ne.lineTo(108,66),ne.lineTo(122,98),ne.lineTo(116,124),ne.closePath(),ne.fill(),ne.fillStyle="rgba(24, 22, 19, 0.36)",ne.beginPath(),ne.moveTo(60,40),ne.lineTo(80,42),ne.lineTo(108,66),ne.lineTo(122,98),ne.lineTo(116,124),ne.lineTo(66,124),ne.closePath(),ne.fill()}let Ct=_e(a,!0,e,2),ct=_e(h,!1,e,2),ha=_e(r,!1,e,2),Zt=_e(u,!0,e,2),ua=_e(m,!1,e,2),Jt=_e(C,!1,e,3),Ut=_e(f,!0,e,1),ma=_e(U,!0,e,1),Wt=_e(F,!1,e,1),qt=_e(D,!0,e,1),So=_e(L,!1,e,1),xo=_e(de,!0,e,1),wo=_e(ve,!1,e,1),Co=_e(Te,!0,e,1),To=_e(st,!1,e,1),Po=_e(T,!0,e,1,!0),Ao=_e(re,!0,e,1,!0),ko=_e(me,!0,e,1,!0),Ro=_e(Re,!0,e,1,!0),Bo=_e(ft,!0,e,1,!0),Io=_e(vt,!0,e,1,!0),Fo=_e(he,!0,e,1,!0),Do=_e(je,!0,e,1),Lo=_e(j,!1,e,1),Eo=_e(J,!0,e,1,!0),Vo=_e(_,!1,e,4),Go=_e(W,!1,e,4);return{hullPanelMap:Ct,hullPanelNormal:ct,hullPanelRoughness:ha,heatshieldMap:Zt,heatshieldBump:ua,goldFoilBump:Jt,solarCellMap:Ut,grassAlbedo:ma,grassNormal:Wt,rockAlbedo:qt,rockNormal:So,soilAlbedo:xo,soilNormal:wo,sandAlbedo:Co,sandNormal:To,detailMeans:bt,pineBoughMap:Po,jungleLeafMap:Ao,pineBillboardMap:ko,jungleBillboardMap:Ro,spireBillboardMap:Bo,rockBillboardMap:Io,grassBladeMap:Fo,barkMap:Do,barkNormal:Lo,softShadowDisc:Eo,terrainDetailBump:Vo,terrainDetailRoughness:Go,dispose:()=>{Ct.dispose(),ct.dispose(),ha.dispose(),Zt.dispose(),ua.dispose(),Jt.dispose(),Ut.dispose(),ma.dispose(),Wt.dispose(),qt.dispose(),So.dispose(),xo.dispose(),wo.dispose(),Co.dispose(),To.dispose(),Po.dispose(),Ao.dispose(),ko.dispose(),Ro.dispose(),Bo.dispose(),Io.dispose(),Fo.dispose(),Do.dispose(),Lo.dispose(),Eo.dispose(),Vo.dispose(),Go.dispose()}}}var tt=globalThis.THREE,Qt=.49,wi=new tt.Vector3(0,Math.cos(Qt),Math.sin(Qt)),ho=36e5,Ci=42e5,Ot=2,ks=[[.7,.82,1],[.9,.94,1],[1,.96,.88],[1,.82,.62],[1,.66,.5]];function Ti(o,e){for(let t=0;t<500;t++){let a=2*o()-1,s=o()*Math.PI*2,i=Math.sqrt(1-a*a),n=new tt.Vector3(i*Math.cos(s),a,i*Math.sin(s));if(Math.abs(n.dot(wi))>=e)return n}return new tt.Vector3(.6,.6,.5).normalize()}function Pi(o){let e=qe(o+4201),t=13e3,a=2400,i=t+a+120,n=new Float32Array(i*3),r=new Float32Array(i*3),c=new Float32Array(i),l=new Float32Array(i);for(let m=0;m<i;m++){let g=m>=t+a,p=!g&&m>=t,v=e()<(g?.5:.62),S=e()*Math.PI*2,C=v?Math.PI*.5+(e()+e()+e()-1.5)*.42:Math.acos(2*e()-1),P=Math.sin(C),f=P*Math.cos(S),w=Math.cos(C),x=P*Math.sin(S),y=w*Math.cos(Qt)-x*Math.sin(Qt),A=w*Math.sin(Qt)+x*Math.cos(Qt);w=y,x=A,n[m*3]=f*ho,n[m*3+1]=w*ho,n[m*3+2]=x*ho;let M=ks[Math.floor(e()*ks.length)],b;g?b=.9+e()*.35:p?b=.35+Math.pow(e(),1.6)*.55:b=Math.pow(e(),2.6)*.7+.1,r[m*3]=M[0]*b,r[m*3+1]=M[1]*b,r[m*3+2]=M[2]*b,g?(c[m]=2.2+e()*1.2,l[m]=1):p?c[m]=1.4+Math.pow(e(),3)*1.2:c[m]=.9+Math.pow(e(),4)*1.1}let h=new tt.BufferGeometry;h.setAttribute("position",new tt.BufferAttribute(n,3)),h.setAttribute("color",new tt.BufferAttribute(r,3)),h.setAttribute("aSize",new tt.BufferAttribute(c,1)),h.setAttribute("aBright",new tt.BufferAttribute(l,1));let u=new tt.ShaderMaterial({uniforms:{uStarVisibility:{value:1}},vertexShader:`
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
    `,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!0,blending:tt.AdditiveBlending}),d=new tt.Points(h,u);return d.frustumCulled=!1,d.renderOrder=-100,{points:d,geo:h,mat:u}}function la(o,e){let t=new Float32Array(o.length*e);return o.forEach((a,s)=>{t[s*e]=a.x,t[s*e+1]=a.y,t[s*e+2]=a.z,e===4&&(t[s*e+3]=a.w)}),t}function Ai(o){let e=qe(o+9173),t=[],a=[],s=[],i=[],n=[],r=[{color:[1,.86,.66],ratio:[.45,.6],radius:[.035,.05],bright:[.5,.7]},{color:[.72,.84,1],ratio:[.7,.95],radius:[.05,.075],bright:[.35,.5]}];for(let c=0;c<Ot;c++){let l=Ti(e,.45),h=Math.abs(l.y)<.9?new tt.Vector3(0,1,0):new tt.Vector3(1,0,0),u=new tt.Vector3().crossVectors(h,l).normalize(),d=new tt.Vector3().crossVectors(l,u).normalize(),m=r[c%r.length],g=p=>p[0]+(p[1]-p[0])*e();t.push(l),a.push(u),s.push(d),i.push(new tt.Vector4(g(m.radius),g(m.ratio),e()*Math.PI,g(m.bright))),n.push(new tt.Vector3(...m.color))}return{dirs:t,us:a,vs:s,params:i,colors:n}}function Ia(o){let e=new tt.Group,t=Pi(o),a=Ai(o);e.add(t.points);let s=new tt.SphereGeometry(Ci,48,32),i=new tt.ShaderMaterial({side:tt.BackSide,depthWrite:!1,uniforms:{uSeed:{value:o%1e3*.01+.5},uStarVisibility:{value:1},uGalDir:{value:la(a.dirs,3)},uGalU:{value:la(a.us,3)},uGalV:{value:la(a.vs,3)},uGalP:{value:la(a.params,4)},uGalCol:{value:la(a.colors,3)}},vertexShader:`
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
    `}),n=new tt.Mesh(s,i);return n.frustumCulled=!1,n.renderOrder=-110,e.add(n),{group:e,setDaytimeSkyVisibility:r=>{let c=Math.max(0,Math.min(1,r));t.mat.uniforms.uStarVisibility.value=c,i.uniforms.uStarVisibility.value=c,t.points.visible=c>.01},dispose:()=>{t.geo.dispose(),t.mat.dispose(),s.dispose(),i.dispose()}}}var Rs=2.2,mo=1.52,Yt=.43,po=.12,Fa=.121;function uo(o,e){return De(o,oe(e,-gt(o,e)))}function Bs(o,e){return{localDir:o,forward:ie(uo(e,o)),facingYaw:0,velocity:[0,0,0],speed:0,phase:0,time:0,height:0,verticalSpeed:0,landing:0,pitch:.15,distance:4.5}}function fo(o,e,t){let a=ot(o.forward,o.localDir);o.forward=ie(De(oe(o.forward,Math.cos(e)),oe(a,Math.sin(e)))),o.facingYaw-=e,o.pitch=Math.max(-.65,Math.min(1.24,o.pitch+t))}function Is(o,e){o.height===0&&o.verticalSpeed===0&&(o.verticalSpeed=Math.min(3.55,Math.sqrt(4*e)),o.landing=0)}function Fs(o,e,t,a,s,i){if(e===0)return;o.time+=e;let n=ot(o.forward,o.localDir),r=De(oe(o.forward,t),oe(n,a)),c=oe(r,Rs/Math.max(1,Math.hypot(t,a))),l=o.height>0||o.verticalSpeed>0,h=Math.exp(-(l?2.6:15)*e);if(o.velocity=De(oe(o.velocity,h),oe(c,1-h)),o.speed=Pe(o.velocity),o.speed>.01){let d=Math.atan2(gt(o.velocity,n),gt(o.velocity,o.forward))-o.facingYaw;o.facingYaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-16*e)),o.localDir=ie(De(o.localDir,oe(o.velocity,e/(s*1e3)))),o.forward=ie(uo(o.forward,o.localDir)),o.velocity=uo(o.velocity,o.localDir),l||(o.phase=(o.phase+o.speed*e/mo)%1)}o.landing*=Math.exp(-10*e),l&&(o.height+=(o.verticalSpeed-i*e*.5)*e,o.verticalSpeed-=i*e,o.height<=0&&(o.height=0,o.verticalSpeed=0,o.landing=1))}function Ds(o,e=0,t=0){let a=Math.min(1,o.height/.28),s=Math.min(1,o.speed/Rs)*(1-a),i=o.phase*2*Math.PI,n=Math.sin(i)*s,r=Math.cos(i)*s,c=Math.abs(Fa*t-mo*.25*r*e);return{hips:.96-(.052+.04*Math.cos(2*i))*s-.085*o.landing-c,walk:s,air:a,sway:n,swing:r,slopeForward:e,slopeRight:t}}function Ls(o,e,{hips:t,walk:a,air:s,slopeForward:i,slopeRight:n}){let r=(o+(e===1?.5:0))%1,c=Math.max(0,2*r-1),l=Math.sin(Math.PI*c),u=(.25-r+c*c*(3-2*c))*mo*a-e*.18*s,d=u*i+e*Fa*n,m=t-po-d-.16*l*l*a-(.17-e*.07)*s,g=Math.acos(Math.min(1,Math.hypot(m,u)/(2*Yt))),p=Math.atan2(u,m)+g,v=-2*g,S=Math.atan(i)-p-v-.34*l*l*a-.3*s;return{hip:p,knee:v,ankle:S}}var Ve=globalThis.THREE;function ki(o,e,t,a){let s=new Ve.BoxGeometry(1,1,1,5,5,5),{position:i,normal:n}=s.attributes,r=new Ve.Vector3(o/2-a,e/2-a,t/2-a),c=new Ve.Vector3;for(let l=0;l<i.count;l++){c.fromBufferAttribute(i,l);let h=Math.sign(c.x),u=Math.sign(c.y),d=Math.sign(c.z);c.set(c.x-h*.1,c.y-u*.1,c.z-d*.1).normalize(),n.setXYZ(l,c.x,c.y,c.z),i.setXYZ(l,r.x*h+a*c.x,r.y*u+a*c.y,r.z*d+a*c.z)}return s}function Ri(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.fillStyle="#e4e8e9",e.fillRect(0,0,256,256),e.fillStyle="#202e40",e.font="bold 32px monospace",e.fillText("APHELION",10,36),e.font="bold 122px monospace",e.fillText("01",4,148),e.fillStyle="#f36018",e.fillRect(176,0,66,158),e.fillStyle="#fff",e.beginPath(),e.moveTo(209,34),e.lineTo(237,114),e.lineTo(209,94),e.lineTo(181,114),e.fill(),e.fillStyle="#344251";for(let a=0;a<5;a++)e.fillRect(12,174+16*a,230,9);let t=new Ve.CanvasTexture(o);return t.colorSpace=Ve.SRGBColorSpace,t}function Es(o){let e=new Ve.Group;e.scale.setScalar(.001),e.name="astronaut";let t=Ts(),a=Ri(),s=(I,B,R,F)=>new Ve.MeshStandardMaterial({color:I,roughness:B,metalness:R,...F}),i=s(16776434,.84,0,{...t,normalScale:new Ve.Vector2(.68,.68)}),n=s(16119802,.32,.22),r=s(16736798,.42,.16),c=s(2634564,.76,.06,t),l=s(7767704,.34,.68),h=s(1383465,.64,.04),u=new Ve.MeshPhysicalMaterial({color:16756290,roughness:.13,metalness:.78,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:2.1}),d=s(11139839,.2,.22,{emissive:2743039,emissiveIntensity:1.6});function m(I,B,R,F,D){return B.position.set(R,F,D),I.add(B),B}let g=(I,B,R,F)=>m(I,new Ve.Group,B,R,F);function p(I,B,R,F,D,z){let _=new Ve.Mesh(R,B);return _.castShadow=!0,_.receiveShadow=!0,m(I,_,F,D,z)}let v=(I,B,R,F,D,z,_,q,W)=>p(I,B,ki(z,_,q,W),R,F,D);function S(I,B,R,F,D,z,_,q){let W=p(I,B,new Ve.SphereGeometry(1,24,16),R,F,D);return W.scale.set(z,_,q),W}let C=(I,B,R,F,D)=>p(I,B,new Ve.CylinderGeometry(F,F,D,24),0,R,0);function P(I,B,R){let F=[[.65,0],[.91,.1],[1,.26],[.94,.38],[1,.44],[.89,.56],[.95,.62],[.83,.79],[.87,.85],[.72,1]].reverse().map(([D,z])=>new Ve.Vector2(D*R,-z*B));p(I,i,new Ve.LatheGeometry(F,20),0,0,0)}let f=m(e,new Ve.Mesh(new Ve.PlaneGeometry(1.18,.9),new Ve.MeshBasicMaterial({map:o.softShadowDisc,transparent:!0,depthWrite:!1})),0,.026,0);f.rotation.x=-Math.PI/2;let w=g(e,0,0,0);v(w,c,0,.015,0,.43,.25,.32,.11);let x=g(w,0,.055,0);v(x,i,0,.25,0,.466,.55,.36,.134),v(x,h,0,.033,0,.47,.09,.37,.04),v(x,l,0,.033,-.181,.14,.074,.04,.016),v(x,n,0,.387,-.014,.51,.264,.37,.102),v(x,c,0,.32,-.202,.287,.19,.081,.032),v(x,r,0,.357,-.244,.237,.065,.02,.009),v(x,d,.05,.29,-.244,.117,.021,.014,.006),C(x,c,.523,.184,.067),C(x,l,.561,.193,.033);let y=g(x,0,.716,-.015);S(y,n,0,0,0,.203,.206,.21);for(let[I,B,R,F]of[[h,.217,1.25,.84],[u,.224,1.15,.73]])p(y,I,new Ve.SphereGeometry(B,36,22,1.5*Math.PI-R,2*R,Math.PI/2-F,2*F),0,0,0);v(y,l,0,-.024,.198,.14,.065,.028,.012),v(y,d,0,-.024,.214,.091,.016,.008,.003);let A=g(x,0,.284,.237);v(A,c,0,0,-.03,.42,.55,.17,.057),v(A,n,0,.013,.054,.36,.51,.181,.048),v(A,l,0,.056,.145,.302,.325,.021,.01),p(A,s(16777215,.49,.13,{map:a}),new Ve.PlaneGeometry(.28,.3),0,.056,.157),v(A,h,0,-.163,.144,.29,.07,.028,.012),v(A,d,.055,-.163,.16,.124,.018,.008,.003);let M=[];for(let I of[-1,1]){let B=g(y,I*.192,-.012,0);B.rotation.z=-I*Math.PI/2,C(B,h,0,.082,.045),C(B,n,.027,.066,.032),C(B,r,.045,.039,.009);let R=g(A,I*.198,0,.014);p(R,l,new Ve.CapsuleGeometry(.053,.302,6,16),0,0,0),C(R,r,.088,.055,.065),C(R,h,-.103,.056,.037);let F=new Ve.CatmullRomCurve3([new Ve.Vector3(I*.193,.14,.25),new Ve.Vector3(I*.245,.015,.21),new Ve.Vector3(I*.244,.003,-.054),new Ve.Vector3(I*.133,.18,-.173)]);p(x,l,new Ve.TubeGeometry(F,18,.022,8),0,0,0),S(x,r,I*.133,.18,-.173,.041,.041,.036);let D=g(w,I*Fa,0,0);P(D,Yt,.12),v(D,n,I*.101,-.21,.008,.058,.167,.153,.024),C(D,r,-.3,.11,.044);let z=g(D,0,-Yt,0);S(z,c,0,0,0,.104,.124,.106),v(z,l,0,0,-.086,.172,.161,.084,.04),P(z,Yt,.108),C(z,l,-.294,.101,.049);let _=g(z,0,-Yt,0);C(_,c,.035,.098,.16),v(_,h,0,-po+.032,-.046,.213,.064,.343,.025),v(_,n,0,-.014,-.042,.205,.132,.31,.061),v(_,l,0,-.034,-.165,.204,.077,.104,.035);let q=g(x,I*.288,.424,0);P(q,.312,.095),S(q,n,0,0,0,.109,.112,.12),C(q,r,-.097,.099,.055);let W=g(q,0,-.312,0);S(W,c,0,0,0,.081,.091,.084),P(W,.25,.089),C(W,l,-.21,.082,.054),C(W,r,-.25,.076,.033);let ee=g(W,0,-.272,0);S(ee,h,0,-.069,0,.065,.102,.077),S(ee,n,I*.027,-.04,0,.052,.073,.071),S(ee,c,-I*.042,-.058,-.057,.031,.056,.033),M.push({side:I,hip:D,knee:z,ankle:_,shoulder:q,elbow:W,wrist:ee})}function b(I,B){let F=(1-Math.min(1,I.height/.28))/Math.max(.94,B.y),D=Ds(I,Ve.MathUtils.clamp(B.z*F,-.35,.35),Ve.MathUtils.clamp(-B.x*F,-.35,.35)),{hips:z,walk:_,air:q,sway:W,swing:ee}=D,L=Math.sin(I.time*2.3)*(1-_);f.material.opacity=1/(1+2*I.height),f.quaternion.setFromUnitVectors(new Ve.Vector3(0,0,1),B),w.position.set(.027*W,z+I.height,0),x.position.y=.055+.006*L,x.rotation.set(-.045-.104*_-.15*I.landing,.14*ee,.047*W),y.rotation.set(-x.rotation.x*.74+.023*L,-.1*ee,-.035*W);for(let{side:de,hip:K,knee:Ce,ankle:te,shoulder:ve,elbow:Te,wrist:Ke}of M){let Xe=Ls(I.phase,de,D);K.rotation.x=Xe.hip,Ce.rotation.x=Xe.knee,te.rotation.x=Xe.ankle,te.rotation.z=Math.atan(D.slopeRight),ve.rotation.set(-.14+de*(.47*ee+.38*q),0,de*(.1+.4*q+.065*_+.015*L)),Te.rotation.x=.33+.28*_+.17*de*ee+.32*q,Ke.rotation.x=-.14+.09*de*W}}function U(){let I=new Set;e.traverse(B=>{B.isMesh&&(B.geometry.dispose(),I.add(B.material))});for(let B of I)B.dispose();t.map.dispose(),t.normalMap.dispose(),a.dispose()}return{group:e,animate:b,dispose:U}}var k=globalThis.THREE;function vo(o){let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,e.getX(t)/7,e.getY(t)/7)}function Bi(){let o=[[.46,0,5462368],[.46,.52,6711402],[.36,.57,2500913],[.54,.93,6768437],[.63,1.13,9865081],[.66,1.14,11708823],[.68,1.22,4668468],[.65,1.23,3485488],[.76,1.56,9010291],[.79,1.58,12958897],[.81,1.64,5259318],[.78,1.65,4735043],[.86,2.08,7826278],[.88,2.09,13090484],[.88,2.15,11380640],[.82,2.15,5392707],[.8,2.1,1908e3],[.69,1.58,5719352],[.56,1.16,4404523],[.54,1.14,9468004],[.52,1.09,2433315],[.32,.54,789259]],e=new k.LatheGeometry(o.map(([s,i])=>new k.Vector2(s,i)),32),t=new k.BufferAttribute(new Float32Array(e.attributes.position.count*3),3),a=o.map(([,,s])=>new k.Color(s));for(let s=0;s<t.count;s++){let i=a[s%o.length];t.setXYZ(s,i.r,i.g,i.b)}return e.setAttribute("color",t),e.rotateX(Math.PI/2)}function go(o,e){let t=new k.Group,a=.001;t.scale.setScalar(a);let s=va[o.finish],i=Nt(o),n=o.utility==="solar_wings",r=o.wings==="swept"?1.18:.28,c=[],l=9607065,h=2698805,u=13289147;function d(Q,j,J,N,Y,me,pe,Re=0){let Be=new k.Matrix4().makeRotationZ(Re);Be.scale(new k.Vector3(Y,me,pe)).setPosition(j,J,N),c.push({matrix:Be,color:Q})}let m=new k.Color(s.primaryHex);m.r>.75&&m.g>.75&&m.b>.75&&m.multiplyScalar(.84);let g=new k.MeshPhysicalMaterial({color:m,map:o.finish==="gold_foil"?null:e.hullPanelMap,metalness:s.metalness,roughness:Math.max(.24,s.roughness),clearcoat:s.clearcoat*.75,clearcoatRoughness:.24,normalMap:o.finish==="gold_foil"?null:e.hullPanelNormal,normalScale:new k.Vector2(.85,.85),bumpMap:o.finish==="gold_foil"?e.goldFoilBump:null,bumpScale:o.finish==="gold_foil"?.06:0,roughnessMap:e.hullPanelRoughness,envMapIntensity:.65}),p=new k.MeshStandardMaterial({color:new k.Color(s.secondaryHex).multiplyScalar(.85),map:e.hullPanelMap,normalMap:e.hullPanelNormal,normalScale:new k.Vector2(.65,.65),roughnessMap:e.hullPanelRoughness,metalness:.68,roughness:.54,envMapIntensity:.75}),v=new k.MeshStandardMaterial({color:new k.Color(s.accentHex),metalness:.28,roughness:.38,envMapIntensity:.65}),S=new k.MeshStandardMaterial({color:16777215,map:e.heatshieldMap,bumpMap:e.heatshieldBump,bumpScale:.06,metalness:.06,roughness:.88,envMapIntensity:.3}),C=new k.MeshStandardMaterial({color:l,metalness:.72,roughness:.31,envMapIntensity:1.3}),P=C.clone();P.color.setHex(16777215),P.vertexColors=!0,P.metalness=.58,P.envMapIntensity=1.85;let f=new k.MeshPhysicalMaterial({color:13933618,metalness:.92,roughness:.22,bumpMap:e.goldFoilBump,bumpScale:.075,clearcoat:.3,envMapIntensity:1.05}),w=new k.MeshPhysicalMaterial({color:726306,metalness:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:1,emissive:new k.Color(596524),emissiveIntensity:.28,envMapIntensity:1.45}),x=new k.MeshPhysicalMaterial({color:16777215,map:e.solarCellMap,metalness:.24,roughness:.36,clearcoat:.42,emissive:1383205,emissiveMap:e.solarCellMap,emissiveIntensity:1.8,envMapIntensity:1.25}),y=new k.MeshStandardMaterial({color:3483172,metalness:.55,roughness:.44,emissive:new k.Color(14239766),emissiveIntensity:.32,envMapIntensity:.65});if(o.hull==="vanguard"){let Q=new k.Shape;Q.moveTo(-2.1,-1),Q.lineTo(2.1,-1),Q.lineTo(1.5,1.05),Q.lineTo(-1.5,1.05),Q.closePath();let j=new k.ExtrudeGeometry(Q,{depth:10.5,bevelEnabled:!0,bevelThickness:.55,bevelSize:.38,bevelSegments:3});j.translate(0,0,-5.25),vo(j);let J=new k.Mesh(j,g);J.castShadow=!0,J.receiveShadow=!0,t.add(J);let N=[new k.Vector2(.01,5.2),new k.Vector2(.42,4.6),new k.Vector2(1.08,3),new k.Vector2(1.58,1.2),new k.Vector2(1.85,0)],Y=new k.LatheGeometry(N.reverse(),24);Y.rotateX(-Math.PI/2),Y.scale(1.12,.72,1);let me=new k.Mesh(Y,g);me.position.set(0,.02,-5.65),me.castShadow=!0,t.add(me);let pe=new k.BoxGeometry(4.2,.28,12.2),Re=new k.Mesh(pe,S);Re.position.set(0,-1.25,-.4),t.add(Re);let Be=new k.Mesh(new k.BoxGeometry(1.15,.48,7.6),p);Be.position.set(0,1.52,.8),t.add(Be);let ft=new k.Mesh(new k.TorusGeometry(.68,.095,8,32),C);ft.rotation.x=Math.PI/2,ft.position.set(0,1.82,.4),t.add(ft);let Ge=new k.Mesh(new k.CylinderGeometry(.59,.78,.32,24),p);Ge.position.set(0,1.68,.4),t.add(Ge),d(h,0,0,5.81,3.32,2.14,.12),d(l,0,1.79,3.64,1.08,.095,1.96);let vt=new k.TorusGeometry(.23,.052,6,16);for(let ne of[-1,1]){d(l,ne*1.81,0,5.86,.14,2.68,.16,ne*.29),d(u,ne*1.52,1.15,5.86,.38,.12,.18),d(h,ne*1.05,1.47,.64,.76,.12,8.1),d(l,ne*1.47,1.52,.65,.08,.15,8.25);for(let ct=0;ct<4;ct++)d(ct===2?h:l,ne*1.03,1.55,ct*1.96-2.26,.72,.08,1.86),d(u,ne*.64,1.64,ct*1.96-2.26,.07,.11,1.82);for(let ct=0;ct<7;ct++)d(l,ne*1.03,1.61,1+.22*ct,.65,.08,.08);for(let ct of[2.72,4.54])d(h,ne*.45,1.85,ct,.1,.06,.15),d(u,ne*.45,1.89,ct,.055,.035,.065);d(l,ne*.85,1.07,5.93,1.54,.065,.18),d(10318664,ne*1.54,.33,5.92,.045,1.28,.09),d(l,ne*1.46,.33,5.92,.045,1.28,.09);let Ct=new k.Mesh(vt,C);Ct.position.set(ne*1.06,.64,5.99),t.add(Ct),d(1053207,ne*1.06,.64,5.93,.42,.42,.105),d(u,ne*.36,1.88,.4,.065,.085,.76),d(l,0,1.88,.4+ne*.35,.72,.085,.07)}}else if(o.hull==="meridian"){let Q=new k.CylinderGeometry(1.85,2.05,8.8,24);Q.rotateX(Math.PI/2);let j=new k.Mesh(Q,g);j.position.set(0,0,-1.6),j.castShadow=!0,t.add(j);let J=new k.CylinderGeometry(.65,1.85,3.6,24);J.rotateX(-Math.PI/2);let N=new k.Mesh(J,g);N.position.set(0,0,-7.8),t.add(N);let Y=new k.Mesh(new k.CylinderGeometry(1.65,1.65,4,16),f);Y.rotation.x=Math.PI/2,Y.position.set(0,0,4.6),t.add(Y);for(let pe of[-1,1]){let Re=new k.Mesh(new k.CapsuleGeometry(.78,5.2,8,16),p);Re.rotation.x=Math.PI/2,Re.position.set(pe*2.55,-.2,1.2),t.add(Re)}let me=new k.Mesh(new k.BoxGeometry(3.5,.25,10.6),S);me.position.set(0,-1.92,-1),t.add(me)}else{let Q=new k.CylinderGeometry(2.8,3.25,9.6,8);Q.rotateX(Math.PI/2);let j=new k.Mesh(Q,g);j.castShadow=!0,t.add(j);let J=new k.Mesh(new k.CylinderGeometry(1.65,2.8,3.2,8),p);J.rotation.x=-Math.PI/2,J.position.set(0,.1,-6.3),t.add(J);for(let Y of[-1,1]){let me=new k.Mesh(new k.BoxGeometry(1.5,2.2,7.6),g);me.position.set(Y*3.35,-.35,.6),t.add(me);let pe=new k.Mesh(new k.BoxGeometry(1.56,.34,4.2),v);pe.position.set(Y*3.35,.45,.2),t.add(pe)}let N=new k.Mesh(new k.CylinderGeometry(3.45,3.45,.35,8),S);N.position.set(0,-2.65,.2),t.add(N)}let A=new k.Group,M=o.hull==="vanguard"?-4.3:o.hull==="meridian"?-6.1:-5.4,b=o.hull==="atlas"?1.55:1.02;A.position.set(0,b,M);let U=new k.SphereGeometry(1.18,18,12,0,Math.PI*2,0,Math.PI*.55);U.scale(1.05,.62,1.95);let I=new k.Mesh(U,w);A.add(I);let B=new k.Mesh(new k.TorusGeometry(1.18,.08,8,20,Math.PI),p);B.scale.set(1.05,.65,1),B.position.set(0,.02,.3),A.add(B);let R=new k.Mesh(new k.BoxGeometry(.42,.08,3.2),v);R.position.set(0,-.18,-2.1),A.add(R),t.add(A);let F=o.hull==="atlas"?3.8:o.hull==="meridian"?2.3:2.05,D=F+(o.hull==="meridian"?1.28:.55);if(o.wings==="delta"){let Q=n?.78:5.4,j=new k.Shape;j.moveTo(0,-4.4),j.lineTo(Q,1.8),j.lineTo(Q,3.8),j.lineTo(0,4.1),j.closePath();let J=new k.ExtrudeGeometry(j,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});J.rotateX(Math.PI/2),vo(J);for(let N of[-1,1]){let Y=N*(F-.35),me=new k.Mesh(J,g);me.scale.x=N,me.position.set(Y,-.32,.35),me.castShadow=!0,t.add(me);let pe=n?N*(F-.48):Y+N*(Q-.08),Re=new k.Mesh(new k.BoxGeometry(.2,2.15,2.35),p);if(Re.position.set(pe+N*.2,n?1.32:.62,3.15),Re.rotation.z=N*(n?-.42:-.22),t.add(Re),n){d(u,pe+N*.64,2.31,3.15,.21,.07,2.36,Re.rotation.z),d(l,Re.position.x,1.32,4.35,.22,2.15,.08,Re.rotation.z);continue}let Be=new k.Mesh(new k.BoxGeometry(.24,.36,2.2),v);Be.position.set(pe+N*.36,1.38,3.15),Be.rotation.z=N*-.22,t.add(Be)}}else if(o.wings==="swept"){let j=new k.Shape;j.moveTo(0,-2),j.lineTo(6.4,1.6),j.lineTo(6.4-.2,2.9),j.lineTo(0,1.2),j.closePath();let J=new k.ExtrudeGeometry(j,{depth:.2,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2});J.rotateX(Math.PI/2),vo(J);for(let N of[-1,1]){let Y=new k.Mesh(J,g);Y.scale.x=N,Y.position.set(N*(F-.25),-.15,.6),t.add(Y);let me=new k.Mesh(new k.BoxGeometry(2.1,.14,.9),v);me.position.set(N*(F+.5),.1,-4.1),me.rotation.y=N*-.35,t.add(me)}for(let N of[-1,1]){let Y=new k.Mesh(new k.BoxGeometry(.18,2.8,2.4),p);Y.position.set(N*1.45,1.65,3.8),Y.rotation.z=N*-.45,t.add(Y)}}else for(let Q of[-1,1]){let j=new k.Mesh(new k.BoxGeometry(1.1,.42,7.2),p);j.position.set(Q*(F+.35),-.5,1),t.add(j);let J=new k.Mesh(new k.CylinderGeometry(.32,.42,4.4,12),v);J.rotation.x=Math.PI/2,J.position.set(Q*(F+.95),-.5,1.4),t.add(J)}let z=[],_=[],q=Bi(),W=o.hull==="meridian"?6.4:o.hull==="atlas"?4.7:5.65,ee=o.engine==="methalox"?[[0,.52,W],[-1.25,-.45,W],[1.25,-.45,W]]:o.engine==="nerva"?[[0,0,W]]:[[-1.35,0,W],[1.35,0,W]],L=new k.CylinderGeometry(.42,1.15,16,18,1,!0);L.translate(0,-8,0);for(let[Q,j,J]of ee){let N=new k.Group;N.position.set(Q,j,J);let Y=o.engine==="nerva"?1.45:o.engine==="vasimr"?1.05:.92,me=new k.Mesh(q,P);me.scale.setScalar(Y),me.castShadow=!0,me.receiveShadow=!0,N.add(me);let pe=new k.Mesh(new k.TorusGeometry(.54*Y,.046,6,24),C);pe.position.z=.94*Y,N.add(pe);let Re=new k.MeshStandardMaterial({color:1053464,roughness:.92,metalness:.25,emissive:new k.Color(i.plumeColorCore),emissiveIntensity:0});_.push(Re);let Be=new k.Mesh(new k.CircleGeometry(.46*Y,16),Re);Be.position.z=.55*Y,N.add(Be);let ft=rs(i.plumeColorCore,i.plumeColorOuter);z.push(ft);let Ge=new k.Mesh(L,ft);Ge.rotation.x=Math.PI/2,Ge.position.z=1.9*Y,Ge.scale.set(Y,Y,Y),Ge.renderOrder=800,N.add(Ge),t.add(N)}let de=new k.PointLight(new k.Color(i.plumeColorOuter),0,.036,0);if(de.position.set(0,-.4,W+6.5),t.add(de),n){let Q=new k.BoxGeometry(5.35,.068,2.35);for(let j of[-1,1]){d(h,j*(D-.2),r,1.52,.16,.18,3.72);for(let J of[-.12,3.16]){d(l,j*(D-.8),r,J,1.8,.14,.14),d(h,j*(D-.42),r,J,.25,.3,.37);let N=new k.Mesh(Q,x);N.position.set(j*(D+2.675),r,J),N.rotation.z=J>0?-j*.064:0,J>0&&(N.position.y-=.17),t.add(N)}}}else if(o.utility==="deep_dish"){let Q=new k.Mesh(new k.CylinderGeometry(.14,.2,1.8,10),C);Q.position.set(0,2.15,2.1),t.add(Q);let j=[new k.Vector2(.01,0),new k.Vector2(.5,.1),new k.Vector2(1.15,.35),new k.Vector2(1.65,.78)],J=new k.LatheGeometry(j,24),N=new k.Mesh(J,f);N.position.set(0,2.85,2.1),N.rotation.x=-.55,t.add(N)}else if(o.utility==="radiators")for(let Q of[-1,1]){let j=new k.Mesh(new k.BoxGeometry(3.4,.12,4.6),y);j.position.set(Q*(F+1.4),1.35,2.6),j.rotation.z=Q*.42,t.add(j)}else if(o.utility==="aux_tanks")for(let Q of[-1,1]){let j=new k.Mesh(new k.CapsuleGeometry(.72,4.6,8,16),f);j.rotation.x=Math.PI/2,j.position.set(Q*(F+.55),.65,1.8),t.add(j)}if(c.length){let Q=new k.InstancedMesh(new k.BoxGeometry,new k.MeshStandardMaterial({map:e.hullPanelMap,metalness:.48,roughness:.4,envMapIntensity:1.25}),c.length);c.forEach(({matrix:j,color:J},N)=>{Q.setMatrixAt(N,j),Q.setColorAt(N,new k.Color(J))}),t.add(Q)}let K=[],Ce=[[-2.2,-1.2,-3.4],[2.2,-1.2,-3.4],[-2.6,-1.2,3.2],[2.6,-1.2,3.2]],te=o.gear==="crater_legs"?3.4:o.gear==="hydraulic_skids"?2.6:2.9;for(let[Q,j,J]of Ce){let N=new k.Group;N.position.set(Q,j,J);let Y=new k.Mesh(new k.CylinderGeometry(.14,.11,te,10),C);Y.position.y=-te*.5,N.add(Y);let me=new k.Mesh(new k.CylinderGeometry(.19,.19,te*.45,10),p);if(me.position.y=-te*.25,N.add(me),o.gear==="hydraulic_skids"){let Re=new k.Mesh(new k.BoxGeometry(.45,.18,2.2),p);Re.position.y=-te,N.add(Re)}else{let Re=o.gear==="crater_legs"?.72:.48,Be=new k.Mesh(new k.CylinderGeometry(Re*.65,Re,.22,12),p);Be.position.y=-te,N.add(Be)}t.add(N);let pe=new k.Vector3(Math.sign(Q),0,Math.sign(J)*.3).normalize();K.push({group:N,side:pe,baseAngle:Math.sign(Q)*.34})}let ve=new k.SphereGeometry(.14,8,8),Te=new k.Mesh(ve,new k.MeshBasicMaterial({color:16726832,toneMapped:!1}));n?Te.position.set(-D-.14,r,-1.26):Te.position.set(-(F+1.2),.2,-1.2),t.add(Te);let Ke=new k.Mesh(ve,new k.MeshBasicMaterial({color:3458905,toneMapped:!1}));Ke.position.copy(Te.position),Ke.position.x*=-1,t.add(Ke);let Xe=[],Oe=new k.MeshBasicMaterial({color:14216447,transparent:!0,opacity:.65,blending:k.AdditiveBlending,depthWrite:!1,toneMapped:!1}),st=new k.ConeGeometry(.24,1.8,8,1,!0);st.translate(0,.9,0);let bt=[{pos:[0,1.2,-5.2],rot:[0,0,0],axis:"pitch-"},{pos:[0,-1.2,-5.2],rot:[Math.PI,0,0],axis:"pitch+"},{pos:[1.6,0,-5],rot:[0,0,-Math.PI/2],axis:"yaw+"},{pos:[-1.6,0,-5],rot:[0,0,Math.PI/2],axis:"yaw-"},{pos:[F+1.5,.4,1],rot:[0,0,0],axis:"roll-"},{pos:[-(F+1.5),.4,1],rot:[0,0,0],axis:"roll+"}];for(let Q of bt){let j=new k.Mesh(st,Oe);j.position.set(...Q.pos),j.rotation.set(...Q.rot),j.visible=!1,t.add(j),Xe.push({mesh:j,axis:Q.axis})}let T=ns(),H=new k.SphereGeometry(4.8,48,32,0,Math.PI*2,0,Math.PI*.62);H.rotateX(-Math.PI/2),H.scale(1.38,.62,1.78);let re=new k.Mesh(H,T);re.position.set(0,-.15,-1.2),re.renderOrder=801,t.add(re);let X=document.createElement("canvas");X.width=128,X.height=128;let he=X.getContext("2d"),ue=he.createRadialGradient(64,64,8,64,64,62);ue.addColorStop(0,"rgba(0,0,0,0.68)"),ue.addColorStop(.55,"rgba(0,0,0,0.32)"),ue.addColorStop(1,"rgba(0,0,0,0)"),he.fillStyle=ue,he.fillRect(0,0,128,128);let je=new k.CanvasTexture(X),$e=new k.Mesh(new k.CircleGeometry(7.5,24),new k.MeshBasicMaterial({map:je,transparent:!0,depthWrite:!1,opacity:0}));$e.rotation.x=-Math.PI/2,$e.position.y=-4.2,t.add($e),t.traverse(Q=>{let j=Q;j.isMesh&&!j.material.transparent&&(j.castShadow=!0,j.receiveShadow=!0)});let ut=(1.2+te)*a;return{root:t,plumeMaterials:z,throatMaterials:_,entryPlasmaMaterial:T,gearPivots:K,rcsCones:Xe,engineLight:de,contactShadow:$e,shipScaleKm:a,gearFootOffsetKm:ut,dispose:()=>{je.dispose(),t.traverse(Q=>{Q.isInstancedMesh&&Q.dispose(),Q.geometry&&Q.geometry.dispose();let j=Q.material;Array.isArray(j)?j.forEach(J=>J.dispose()):j&&j.dispose()})}}}var Da=class{ctx=null;masterGain=null;engineGain=null;engineFilter=null;engineOsc=null;aeroGain=null;aeroFilter=null;hyperGain=null;hyperOscA=null;hyperOscB=null;hyperFilter=null;muted=!1;initialized=!1;unlock(){if(!(this.initialized||typeof window>"u"))try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t;let a=t.createGain();a.gain.value=this.muted?0:.42,a.connect(t.destination),this.masterGain=a;let s=t.sampleRate*2,i=t.createBuffer(1,s,t.sampleRate),n=i.getChannelData(0),r=0,c=0,l=0;for(let x=0;x<s;x++){let y=Math.random()*2-1;r=.997*r+y*.029,c=.985*c+y*.032,l=.95*l+y*.048,n[x]=(r+c+l+y*.06)*1.4}let h=t.createBufferSource();h.buffer=i,h.loop=!0;let u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=120,u.Q.value=1.4;let d=t.createGain();d.gain.value=0;let m=t.createOscillator();m.type="sawtooth",m.frequency.value=46;let g=t.createGain();g.gain.value=.16,h.connect(u),m.connect(g),g.connect(u),u.connect(d),d.connect(a),h.start(),m.start();let p=t.createBufferSource();p.buffer=i,p.loop=!0;let v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=320,v.Q.value=1.2;let S=t.createGain();S.gain.value=0,p.connect(v),v.connect(S),S.connect(a),p.start();let C=t.createOscillator();C.type="sine",C.frequency.value=112;let P=t.createOscillator();P.type="triangle",P.frequency.value=168.5;let f=t.createBiquadFilter();f.type="bandpass",f.frequency.value=260,f.Q.value=1.8;let w=t.createGain();w.gain.value=0,C.connect(f),P.connect(f),f.connect(w),w.connect(a),C.start(),P.start(),this.engineGain=d,this.engineFilter=u,this.engineOsc=m,this.aeroGain=S,this.aeroFilter=v,this.hyperGain=w,this.hyperOscA=C,this.hyperOscB=P,this.hyperFilter=f,this.initialized=!0}catch{}}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.42,this.ctx.currentTime,.05)}isMuted(){return this.muted}silenceLoops(){if(!this.ctx||!this.engineGain||!this.aeroGain)return;let e=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,e,.06),this.aeroGain.gain.setTargetAtTime(0,e,.06),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,e,.06)}updateFlightLoops(e,t,a,s,i=0){if(!this.initialized||!this.ctx||!this.engineGain||!this.engineFilter||!this.engineOsc||!this.aeroGain||!this.aeroFilter)return;this.ctx.state==="suspended"&&s&&!this.muted&&this.ctx.resume().catch(()=>{});let n=this.ctx.currentTime;if(!s||this.muted){this.engineGain.gain.setTargetAtTime(0,n,.08),this.aeroGain.gain.setTargetAtTime(0,n,.08),this.hyperGain&&this.hyperGain.gain.setTargetAtTime(0,n,.08);return}let r=Math.min(1,t),c=e>.01?(.14+.34*e)*(.52+.48*r):0,l=95+e*(160+r*920);this.engineGain.gain.setTargetAtTime(c,n,.07),this.engineFilter.frequency.setTargetAtTime(l,n,.07),this.engineOsc.frequency.setTargetAtTime(40+e*34,n,.07);let h=t*Math.min(1,a/800),u=Math.min(.32,h*.45);if(this.aeroGain.gain.setTargetAtTime(u,n,.1),this.aeroFilter.frequency.setTargetAtTime(180+Math.min(1400,a*.9),n,.1),this.hyperGain&&this.hyperOscA&&this.hyperOscB&&this.hyperFilter){let d=Math.max(0,Math.min(1,i));this.hyperGain.gain.setTargetAtTime(d>.02?.08+d*.24:0,n,.09),this.hyperOscA.frequency.setTargetAtTime(84+d*124,n,.12),this.hyperOscB.frequency.setTargetAtTime(126+d*188,n,.12),this.hyperFilter.frequency.setTargetAtTime(220+d*980,n,.12)}}playHyperJump(e){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sawtooth";let i=this.ctx.createBiquadFilter();i.type="lowpass",i.Q.value=3.2,e?(a.frequency.setValueAtTime(70,t),a.frequency.exponentialRampToValueAtTime(340,t+.42),i.frequency.setValueAtTime(180,t),i.frequency.exponentialRampToValueAtTime(2400,t+.42),s.gain.setValueAtTime(.01,t),s.gain.linearRampToValueAtTime(.28,t+.16),s.gain.exponentialRampToValueAtTime(.001,t+.52)):(a.frequency.setValueAtTime(280,t),a.frequency.exponentialRampToValueAtTime(52,t+.36),i.frequency.setValueAtTime(1800,t),i.frequency.exponentialRampToValueAtTime(140,t+.36),s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.4)),a.connect(i),i.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.55)}playTouchdown(){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),a=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(32,e+.28),a.gain.setValueAtTime(.45,e),a.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(a),a.connect(this.masterGain),t.start(e),t.stop(e+.34)}playChime(e=660){if(!this.initialized||!this.ctx||!this.masterGain||this.muted)return;let t=this.ctx.currentTime,a=this.ctx.createOscillator(),s=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(e*1.15,t+.08),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),a.connect(s),s.connect(this.masterGain),a.start(t),a.stop(t+.13)}dispose(){this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.initialized=!1}};var V=globalThis.THREE,Vs=.03,Xt="star-prime",Ii=24;function Fi(o){return{id:Xt,name:o.name,category:"star",biome:"star",landable:!0,radius:o.radius,mu:o.mu,soiRadius:o.safeOrbitRadius*1.75,surfaceGravity:o.mu/(o.radius*o.radius),orbitRadius:0,orbitEccentricity:0,orbitInclination:0,orbitPhase0:0,orbitalSpeed:0,orbitalPeriod:1,rotationPeriod:1e7,axialTilt:0,parentId:null,atmosphere:{enabled:!1,height:0,surfacePressureAtm:0,scaleHeight:1},terrain:{seed:1,maxElevation:0,oceanLevel:-1,hasOcean:!1,craterDensity:0,ridgeSharpness:.1}}}var Ae=new V.Vector3,La=new V.Vector3,Vt=new V.Vector3,Gt=new V.Vector3,Ye=new V.Vector3,Ne=new V.Vector3,Rt=new V.Vector3,Bt=new V.Vector3,It=new V.Vector3,Ea=new V.Vector3,$t=new V.Vector3,Di=new V.Vector3(1,0,0),Li=new V.Vector3(0,1,0),Ei=new V.Vector3(0,0,1),yo=new V.Vector3,Gs=new V.Vector3,bo=new V.Quaternion,ca=new V.Quaternion,da=new V.Quaternion,_s=new V.Quaternion,zs=new V.Quaternion,Va=new V.Quaternion,Ns=new V.Quaternion,Mo=new V.Matrix4;function Hs(o,e,t,a=1){let s=zt(o,e),i=zt(o,t);return _s.set(s[0],s[1],s[2],s[3]),zs.set(i[0],i[1],i[2],i[3]),Va.copy(zs).multiply(_s.invert()),a<1&&(Ns.identity(),Va.copy(Ns).slerp(Va,Math.max(0,Math.min(1,a)))),Va}function Vi(){try{let o=document.createElement("canvas"),e=o.getContext("webgl2")||o.getContext("webgl");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),a=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,s=String(e.getParameter(a)||"");return e.getExtension("WEBGL_lose_context")?.loseContext(),/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(s)}catch{return!0}}var Ga=class{container;callbacks;isSoftwareGl;renderer;scene;camera;textures;audio;sunLight;hemiLight;bounceLight;hangarFillLight;backdrop;backdropGroup;starGroup;starSurfaceMat=null;starCoronaMat=null;starCoronaMesh=null;blackHoleVisual=null;pulsarVisual=null;asteroidBeltVisuals=[];neighborStarsVisual=null;planetVisuals=new Map;orbitLine;dustPoints;dustPositions;dustCount=220;hyperdriveVisual;shipConfig;shipSpecs;builtShip;gearDeployAnim=0;currentStarNode;system;simTimeS=0;shipPos=[0,0,0];shipVel=[0,0,0];relVel=[0,0,0];shipQuat=new V.Quaternion;targetQuat=new V.Quaternion;hyperLockedQuat=new V.Quaternion;currentTurnRate=0;angularVel=new V.Vector3;throttle=.5;moveVisualFactor=0;fuelTons=72;hullTempC=22;gForce=0;isLanded=!1;landedBodyId=null;eva=null;evaModel=null;landedLocalDir=[0,1,0];gearDeployed=!1;sasMode="off";timeWarp=1;autopilotMode="none";brakeHolding=!1;hyperSpeedActive=!1;hyperStopping=!1;hyperStopSpeedKmS=0;hyperSpeedFactor=0;antiGravityEnabled=!1;orbitingStarMode=!1;targetBodyId="planet-1";gameState="title";overlayView="none";cameraMode="chase";orbitYaw=.65;orbitPitch=.24;orbitDist=.036;titleOrbitAngle=0;cameraTrauma=0;currentCamPos=new V.Vector3(.025,.012,.035);currentCamUp=new V.Vector3(0,1,0);keys=new Set;isDragging=!1;activePointerId=null;rollInput=0;mousePitchInput=0;mouseYawInput=0;lastPointerX=0;lastPointerY=0;frameId=0;disposed=!1;lastFrameMs=0;lastTelemetryMs=0;lastTrajectoryMs=0;elapsedRealS=0;resizeObserver;constructor(e,t,a,s){this.container=e,this.callbacks=s,this.isSoftwareGl=Vi(),this.shipConfig={...a},this.shipSpecs=Nt(this.shipConfig),this.audio=new Da,this.renderer=new V.WebGLRenderer({antialias:!this.isSoftwareGl,powerPreference:"high-performance",logarithmicDepthBuffer:!0}),this.renderer.outputColorSpace=V.SRGBColorSpace,this.renderer.toneMapping=V.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.setPixelRatio(this.isSoftwareGl?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!this.isSoftwareGl,this.renderer.shadowMap.type=V.PCFShadowMap,this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720),this.bloom=this.isSoftwareGl?null:new xa(this.renderer,{threshold:.74,strength:.62}),this.syncBloomSize(),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",e.appendChild(this.renderer.domElement),this.scene=new V.Scene,this.scene.environment=Ps(this.renderer),this.scene.environmentIntensity=.48;let i=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new V.PerspectiveCamera(56,i,5e-4,15e6),this.sunLight=new V.DirectionalLight(16774370,2.75),this.sunLight.castShadow=!this.isSoftwareGl,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=.001,this.sunLight.shadow.camera.far=.45;let n=.065;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-8e-5,this.sunLight.shadow.normalBias=9e-5,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.hemiLight=new V.HemisphereLight(5605580,1448468,.14),this.scene.add(this.hemiLight),this.bounceLight=new V.DirectionalLight(4947643,.22),this.scene.add(this.bounceLight),this.hangarFillLight=new V.DirectionalLight(12113138,0),this.scene.add(this.hangarFillLight),this.textures=As(this.renderer),this.backdrop=Ia(t),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.starGroup=new V.Group,this.scene.add(this.starGroup);let r=new V.BufferGeometry,c=new V.LineBasicMaterial({color:7125247,transparent:!0,opacity:.42,depthWrite:!1});this.orbitLine=new V.Line(r,c),this.orbitLine.frustumCulled=!1,this.scene.add(this.orbitLine),this.dustPositions=new Float32Array(this.dustCount*3);for(let p=0;p<this.dustCount;p++)this.dustPositions[p*3]=(Math.random()-.5)*.14,this.dustPositions[p*3+1]=(Math.random()-.5)*.14,this.dustPositions[p*3+2]=(Math.random()-.5)*.14;let l=document.createElement("canvas");l.width=32,l.height=32;let h=l.getContext("2d"),u=h.createRadialGradient(16,16,1,16,16,15);u.addColorStop(0,"rgba(225,240,255,0.9)"),u.addColorStop(.5,"rgba(180,210,245,0.35)"),u.addColorStop(1,"rgba(180,210,245,0)"),h.fillStyle=u,h.fillRect(0,0,32,32);let d=new V.CanvasTexture(l),m=new V.BufferGeometry;m.setAttribute("position",new V.BufferAttribute(this.dustPositions,3));let g=new V.PointsMaterial({color:13689589,map:d,size:.0011,transparent:!0,opacity:.28,depthWrite:!1,blending:V.AdditiveBlending});this.dustPoints=new V.Points(m,g),this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=790,this.scene.add(this.dustPoints),this.hyperdriveVisual=new Sa,this.scene.add(this.hyperdriveVisual.group),this.builtShip=go(this.shipConfig,this.textures),this.scene.add(this.builtShip.root),this.currentStarNode=fa(),this.system=Kt(t===this.currentStarNode.seed?this.currentStarNode:t),this.buildSolarSystemScene(this.system),this.spawnAtPlanet(this.system.planets[1]?.id||this.system.planets[0].id,.24,!0),this.isSoftwareGl||this.renderer.compile(this.scene,this.camera),this.bindEvents(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.lastFrameMs=performance.now(),this.tick()}buildSolarSystemScene(e){for(let a of this.planetVisuals.values())this.scene.remove(a.group),a.dispose();this.planetVisuals.clear();for(let a of this.asteroidBeltVisuals)this.scene.remove(a.group),a.dispose();for(this.asteroidBeltVisuals=[],this.neighborStarsVisual&&(this.scene.remove(this.neighborStarsVisual.points),this.neighborStarsVisual.dispose(),this.neighborStarsVisual=null),this.blackHoleVisual&&(this.starGroup.remove(this.blackHoleVisual.group),this.blackHoleVisual.dispose(),this.blackHoleVisual=null),this.pulsarVisual&&(this.starGroup.remove(this.pulsarVisual.group),this.pulsarVisual.dispose(),this.pulsarVisual=null);this.starGroup.children.length>0;){let a=this.starGroup.children[0];this.starGroup.remove(a),a.geometry&&a.geometry.dispose();let s=a.material;s&&!Array.isArray(s)&&s.dispose()}if(this.starSurfaceMat=null,this.starCoronaMat=null,this.starCoronaMesh=null,e.star.isBlackHole)this.blackHoleVisual=new wa(e.star),this.starGroup.add(this.blackHoleVisual.group);else if(e.star.isPulsar)this.pulsarVisual=new Ca(e.star),this.starGroup.add(this.pulsarVisual.group);else{let a=new V.SphereGeometry(e.star.radius,this.isSoftwareGl?72:128,this.isSoftwareGl?48:96);this.starSurfaceMat=ba(e.star);let s=new V.Mesh(a,this.starSurfaceMat);this.starGroup.add(s);let i=e.star.radius*9.5,n=new V.PlaneGeometry(i,i);this.starCoronaMat=Ma(e.star),this.starCoronaMesh=new V.Mesh(n,this.starCoronaMat),this.starCoronaMesh.renderOrder=1,this.starGroup.add(this.starCoronaMesh)}this.sunLight.color.set(e.star.colorHex),this.sunLight.intensity=2.9+e.star.luminosity*.45;for(let a of e.planets){let s=new na(a,this.textures,!0);this.planetVisuals.set(a.id,s),this.scene.add(s.group)}for(let a of e.asteroidBelts){let s=new Pa(a,this.isSoftwareGl);this.asteroidBeltVisuals.push(s),this.scene.add(s.group)}let t=Ft(e.sector);this.neighborStarsVisual=new Aa(this.currentStarNode,t),this.scene.add(this.neighborStarsVisual.points),this.callbacks.onSystemChanged(e)}regenerateSystem(e){if(this.system=Kt(e),this.currentStarNode={id:this.system.id,seed:this.system.seed,name:this.system.name,sector:{...this.system.sector},galacticPosLy:[...this.system.galacticPosLy],spectralClass:this.system.star.spectralClass,classificationLabel:this.system.star.classificationLabel,colorHex:this.system.star.colorHex,coronaColorHex:this.system.star.coronaColorHex,isBlackHole:this.system.star.isBlackHole,isPulsar:this.system.star.isPulsar,planetCount:this.system.planets.filter(t=>t.category==="planet").length,dwarfCount:this.system.planets.filter(t=>t.category==="dwarf_planet").length,cometCount:this.system.planets.filter(t=>t.category==="comet").length,asteroidBeltCount:this.system.asteroidBelts.length,hasHabitableWorld:this.system.planets.some(t=>t.biome==="terrestrial"||t.biome==="ocean_archipelago"),solarMasses:this.system.star.solarMasses},this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=Ia(e),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),this.system.star.isBlackHole||this.system.star.isPulsar)this.spawnAtCentralStar();else{let t=this.system.planets.find(a=>a.biome==="terrestrial")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(t.id)}this.audio.playChime(580)}jumpToStarSystem(e,t=!1){if(this.audio.unlock(),this.currentStarNode={...e,sector:{...e.sector},galacticPosLy:[...e.galacticPosLy]},this.system=Kt(this.currentStarNode),this.simTimeS=0,this.scene.remove(this.backdropGroup),this.backdrop.dispose(),this.backdrop=Ia(e.seed),this.backdropGroup=this.backdrop.group,this.scene.add(this.backdropGroup),this.buildSolarSystemScene(this.system),t||e.isBlackHole||e.isPulsar)this.spawnAtCentralStar();else{let a=this.system.planets.find(s=>s.biome==="terrestrial")||this.system.planets.find(s=>s.biome==="ocean_archipelago")||this.system.planets[1]||this.system.planets[0];this.spawnAtPlanet(a.id)}this.hyperdriveVisual.triggerJumpBurst(.92),this.cameraTrauma=Math.min(1,this.cameraTrauma+.34),this.audio.playHyperJump(!0),this.flushTelemetryNow()}spawnAtCentralStar(){let e=Xo(this.system.star);this.shipPos=[...e.position],this.shipVel=[0,0,0],this.relVel=[0,0,0],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!0,this.targetBodyId="star-prime";let t=new V.Vector3(...e.forward).normalize(),a=new V.Vector3(...e.up).normalize(),s=new V.Vector3().crossVectors(t,a).normalize(),i=new V.Vector3().crossVectors(s,t).normalize(),n=new V.Matrix4().makeBasis(s,i,t.clone().negate());this.shipQuat.setFromRotationMatrix(n),this.targetQuat.copy(this.shipQuat),Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.029).addScaledVector(Ye,.0095),this.currentCamUp.copy(Ye),this.lastTrajectoryMs=0,this.flushTelemetryNow()}spawnAtPlanet(e,t=.24,a=!1){if(e==="star-prime"){this.spawnAtCentralStar();return}let s=this.system.planets.find(m=>m.id===e)||this.system.planets[0],i=dt(s,this.system.planets,this.simTimeS),n,r,c,l=null;if(s.category==="comet"){let m=ie(oe(i.position,-1)),g=oe(m,-1),p=ie(ot([0,1,0],m)),v=ie([p[0]*.88+m[0]*.34,.26,p[2]*.88+m[2]*.34]),S=s.radius*5.4;n=De(i.position,oe(v,S));let C=De(i.position,oe(g,s.radius*1.4)),P=ie(We(C,n));r=new V.Vector3(...P).normalize(),c=new V.Vector3(0,1,0)}else if(a&&s.category==="planet"){let m=Yo(s,this.system.planets,this.simTimeS);n=m.position,r=new V.Vector3(...m.forward).normalize(),c=new V.Vector3(...m.up).normalize(),l=m.velocity}else{let m=s.category==="asteroid"?Math.max(t,1.55):s.category==="dwarf_planet"?Math.max(t,.62):t,g=Qo(s,this.system.planets,this.simTimeS,m);n=g.position,r=s.category==="asteroid"?new V.Vector3(...ie(We(i.position,g.position))).normalize():new V.Vector3(...g.forward).normalize(),c=new V.Vector3(...g.up).normalize()}this.shipPos=[...n],this.relVel=[0,0,0],this.shipVel=l?[...l]:[...i.velocity],this.angularVel.set(0,0,0),this.currentTurnRate=0,this.throttle=.5,this.moveVisualFactor=0,this.fuelTons=this.shipSpecs.fuelCapacityTons,this.hullTempC=22,this.isLanded=!1,this.landedBodyId=null,this.clearEva(),this.gearDeployed=!1,this.timeWarp=1,this.autopilotMode="none",this.sasMode="off",this.hyperSpeedActive=!1,this.hyperStopping=!1,this.hyperStopSpeedKmS=0,this.hyperSpeedFactor=0,this.orbitingStarMode=!1,this.targetBodyId=s.id;let h=new V.Vector3().crossVectors(r,c).normalize(),u=new V.Vector3().crossVectors(h,r).normalize(),d=new V.Matrix4().makeBasis(h,u,r.clone().negate());this.shipQuat.setFromRotationMatrix(d),this.targetQuat.copy(this.shipQuat),Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.029).addScaledVector(Ye,.0115),this.currentCamUp.copy(Ye),this.lastTrajectoryMs=0,this.flushTelemetryNow()}updateShipConfig(e){let t=this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons:1;this.shipConfig={...e},this.shipSpecs=Nt(this.shipConfig),this.fuelTons=this.shipSpecs.fuelCapacityTons*Math.max(.25,t),this.scene.remove(this.builtShip.root),this.builtShip.dispose(),this.builtShip=go(this.shipConfig,this.textures),this.scene.add(this.builtShip.root)}setGameState(e){this.gameState=e,e!=="playing"&&(this.keys.clear(),this.releaseEvaMouse(),this.audio.silenceLoops())}setOverlayView(e){if(this.overlayView=e,e!=="none"&&(this.keys.clear(),this.releaseEvaMouse()),e==="hangar"){this.orbitYaw=.62,this.orbitPitch=.34,this.orbitDist=.036,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat);let t=this.orbitDist,a=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*t,s=Math.sin(this.orbitPitch)*t+.003,i=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*t;this.currentCamPos.copy(Rt).multiplyScalar(a).addScaledVector(Ye,s).addScaledVector(Ne,-i),this.currentCamUp.copy(Ye)}}setThrottle(e){this.throttle=Math.max(0,Math.min(1,e)),this.flushTelemetryNow()}computeMaxSpeedKmS(){if(this.throttle<=.005)return 0;let t=10*(.85+.15*Math.min(1.5,this.shipSpecs.maxThrustKN/1e4));return Math.pow(this.throttle,1.6)*t}setRollInput(e){this.rollInput=Math.max(-1,Math.min(1,e))}setSASMode(e){this.sasMode=e,this.audio.playChime(e==="off"?420:680),this.flushTelemetryNow()}toggleGear(){this.gearDeployed=!this.gearDeployed,this.audio.playChime(this.gearDeployed?520:620),this.flushTelemetryNow()}toggleAntiGravity(){this.setAntiGravity(!this.antiGravityEnabled)}setAntiGravity(e){this.audio.unlock(),this.antiGravityEnabled=e,this.audio.playChime(e?780:410),this.flushTelemetryNow()}setCameraMode(e){this.cameraMode=e,this.audio.playChime(600),this.flushTelemetryNow()}setTimeWarp(e){let t=Lt(this.shipPos,this.system,this.simTimeS),a=t.distanceKm-t.body.radius,s=this.isLanded?1e3:a<35||a<120?100:1e3;this.timeWarp=Math.max(1,Math.min(s,e)),this.flushTelemetryNow()}setTargetBody(e){this.targetBodyId=e,this.audio.playChime(740)}toggleHyperSpeed(){this.setHyperSpeed(!this.hyperSpeedActive)}setHyperSpeed(e){if(this.audio.unlock(),e){if(this.hyperStopping)return;let t=Lt(this.shipPos,this.system,this.simTimeS),a=We(this.shipPos,t.bodyPos),s=Pe(a),i=wt(t.body,this.simTimeS,ie(a)),{surfaceRadiusKm:n}=At(t.body,i),r=s-n;if(!jo(this.isLanded,r)){this.audio.playChime(320);return}this.hyperSpeedActive=!0,this.hyperStopping=!1,this.autopilotMode="none",this.sasMode="off",this.gearDeployed=!1,this.hyperLockedQuat.copy(this.shipQuat),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,this.hyperdriveVisual.triggerJumpBurst(.24),this.cameraTrauma=Math.min(1,this.cameraTrauma+.14),this.audio.playHyperJump(!0)}else this.hyperSpeedActive&&(this.hyperSpeedActive=!1,this.hyperStopping=!0,this.hyperStopSpeedKmS=Pe(this.relVel),this.hyperdriveVisual.triggerJumpBurst(.42),this.cameraTrauma=Math.min(1,this.cameraTrauma+.16),this.audio.playHyperJump(!1))}engageAutopilot(e){if(this.audio.unlock(),this.hyperSpeedActive&&this.setHyperSpeed(!1),e==="transfer"){this.spawnAtPlanet(this.targetBodyId,.34),this.audio.playChime(820);return}if(e==="brake"){this.autopilotMode="brake",this.brakeHolding=!1,this.timeWarp=1,this.audio.playChime(660),this.flushTelemetryNow();return}if(this.brakeHolding=!1,this.autopilotMode=this.autopilotMode===e?"none":e,this.autopilotMode==="descent"){let t=Lt(this.shipPos,this.system,this.simTimeS);this.relVel=[0,0,0],this.shipVel=t.distanceKm<=t.body.soiRadius?[...t.bodyVel]:[0,0,0],this.hyperStopping=!1,this.hyperSpeedFactor=0,this.timeWarp=1,this.isLanded=!1,this.landedBodyId=null}this.audio.playChime(this.autopilotMode==="none"?440:780),this.flushTelemetryNow()}initiateLowApproach(e){this.clearEva(),this.hyperSpeedActive=!1,this.hyperSpeedFactor=0;let t=e||this.targetBodyId,a=this.system.planets.find(S=>S.id===t)||this.system.planets[1]||this.system.planets[0];if(!a.landable){this.spawnAtPlanet(a.id,.45);return}let s=dt(a,this.system.planets,this.simTimeS),i=ie(oe(s.position,-1)),n=ie(ot([0,1,0],i)),r=ie([i[0]*.78+n[0]*.52,.24,i[2]*.78+n[2]*.52]),c=-999;for(let S=0;S<42;S++){let C=(S-18)*.085,P=.06+S%7*.065,f=ie([i[0]*Math.cos(C)+n[0]*Math.sin(C),P,i[2]*Math.cos(C)+n[2]*Math.sin(C)]),w=wt(a,this.simTimeS,f),x=_t(w,a.terrain,6),{slopeDeg:y}=At(a,w),A=a.terrain.hasOcean?a.terrain.oceanLevel+.045:-.5,M=0;x.normalized>A?M+=20:M-=50,x.normalized>A&&x.normalized<.44&&(M+=16),y<14&&(M+=10),M+=gt(f,i)*12,M>c&&(c=M,r=f)}let l=wt(a,this.simTimeS,r),{surfaceRadiusKm:h}=At(a,l),u=.24;this.shipPos=De(s.position,oe(r,h+u));let d=ie(ot([0,1,0],r));this.relVel=[0,0,0],this.shipVel=[...s.velocity];let m=new V.Vector3(...r).normalize(),g=new V.Vector3(...d).normalize(),p=new V.Vector3().crossVectors(g,m).normalize(),v=new V.Vector3().crossVectors(p,g).normalize();this.shipQuat.setFromRotationMatrix(new V.Matrix4().makeBasis(p,v,g.clone().negate())),this.targetQuat.copy(this.shipQuat),this.currentTurnRate=0,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),this.currentCamPos.copy(Ne).multiplyScalar(-.028).addScaledVector(Ye,.0068),this.currentCamUp.copy(Ye),this.angularVel.set(0,0,0),this.isLanded=!1,this.landedBodyId=null,this.gearDeployed=!0,this.timeWarp=1,this.targetBodyId=a.id,this.autopilotMode="descent",this.sasMode="surface_level",this.audio.playChime(760)}getSystem(){return this.system}getShipConfig(){return{...this.shipConfig}}bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),document.addEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.style.touchAction="none",e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("mousemove",this.onLockedMouseMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("wheel",this.onWheel,{passive:!0}),e.addEventListener("webglcontextlost",this.onContextLost)}onContextLost=e=>{e.preventDefault()};onWindowBlur=()=>{this.releaseEvaMouse(),this.keys.clear(),this.isDragging=!1,this.activePointerId=null,this.rollInput=0};onVisibilityChange=()=>{document.hidden&&this.onWindowBlur()};onKeyDown=e=>{let t=e.target?.tagName;if(t==="INPUT"||t==="TEXTAREA"||this.gameState!=="playing"||this.overlayView!=="none")return;this.audio.unlock();let a=e.code;if((a==="Space"||a==="KeyW"||a==="KeyS"||a==="KeyA"||a==="KeyD")&&e.preventDefault(),!e.repeat){if(this.keys.add(a),a==="KeyF")this.toggleEva();else if(this.eva)a==="Space"&&Is(this.eva,this.eva.frame.body.surfaceGravity);else if(a==="Space"||a==="KeyB")this.toggleHyperSpeed();else if(a==="KeyX")this.setThrottle(0);else if(a==="KeyZ")this.setThrottle(1);else if(a==="Equal"||a==="BracketRight")this.setThrottle(this.throttle+.05);else if(a==="Minus"||a==="BracketLeft")this.setThrottle(this.throttle-.05);else if(a==="KeyG")this.toggleGear();else if(a==="KeyV"){let s=["chase","cockpit","orbit"],i=s[(s.indexOf(this.cameraMode)+1)%s.length];this.setCameraMode(i)}else if(a==="Period"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.min(s.length-1,i+1)])}else if(a==="Comma"){let s=[1,10,100,1e3],i=s.indexOf(this.timeWarp);this.setTimeWarp(s[Math.max(0,i-1)])}}};onKeyUp=e=>{this.keys.delete(e.code)};get controllingEva(){return this.eva&&this.gameState==="playing"&&this.overlayView==="none"}lockEvaMouse(){let e=this.renderer.domElement;!e.requestPointerLock||document.pointerLockElement===e||e.requestPointerLock()?.then(()=>{this.controllingEva?(this.isDragging=!1,this.activePointerId=null):this.releaseEvaMouse()}).catch(t=>console.warn("Mouse lock unavailable; drag to look around.",t))}releaseEvaMouse(){document.pointerLockElement===this.renderer.domElement&&document.exitPointerLock(),this.isDragging=!1,this.activePointerId=null}onLockedMouseMove=e=>{this.controllingEva&&document.pointerLockElement===this.renderer.domElement&&fo(this.eva,e.movementX*.003,e.movementY*.003)};onPointerDown=e=>{if(e.isPrimary===!1||e.pointerType==="mouse"&&e.button!==0)return;this.audio.unlock();let t=this.controllingEva&&e.pointerType==="mouse";t&&document.pointerLockElement===this.renderer.domElement||(this.isDragging=!0,this.activePointerId=e.pointerId,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,t?this.lockEvaMouse():e.currentTarget.setPointerCapture(e.pointerId))};onPointerMove=e=>{if(!this.isDragging||e.pointerId!==this.activePointerId)return;let t=e.clientX-this.lastPointerX,a=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.controllingEva)document.pointerLockElement!==this.renderer.domElement&&fo(this.eva,t*.005,a*.005);else if(this.overlayView==="hangar"||this.cameraMode==="orbit")this.orbitYaw-=t*.007,this.orbitPitch=Math.max(-1.25,Math.min(1.25,this.orbitPitch+a*.006));else if(this.gameState==="playing"&&this.overlayView==="none"&&!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping&&(t!==0||a!==0)){let s=e.pointerType==="touch"?.005:.003;ca.setFromAxisAngle(Li,-t*s),da.setFromAxisAngle(Di,-a*s),this.targetQuat.multiply(ca).multiply(da).normalize(),this.mouseYawInput=Math.sign(-t),this.mousePitchInput=Math.sign(-a),this.autopilotMode!=="none"&&(this.autopilotMode="none",this.brakeHolding=!1,this.flushTelemetryNow()),this.sasMode!=="off"&&(this.sasMode="off",this.flushTelemetryNow())}};onPointerUp=e=>{e.pointerId===this.activePointerId&&(this.isDragging=!1,this.activePointerId=null)};onWheel=e=>{this.controllingEva?this.eva.distance=V.MathUtils.clamp(this.eva.distance+Math.sign(e.deltaY)*.35,2.7,8):this.overlayView==="hangar"||this.cameraMode==="orbit"?this.orbitDist=Math.max(.016,Math.min(.11,this.orbitDist*(1+Math.sign(e.deltaY)*.1))):this.gameState==="playing"&&this.overlayView==="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&this.setThrottle(this.throttle+(e.deltaY<0?.05:-.05))};handleResize(){if(this.disposed)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.syncBloomSize()}syncBloomSize(){if(!this.bloom)return;let e=new V.Vector2;this.renderer.getDrawingBufferSize(e),this.bloom.setSize(e.x,e.y)}alignShipToward(e,t,a,s=4.2){let i=e.clone().normalize(),n=t.clone().normalize();Math.abs(i.dot(n))>.96&&n.set(1,0,0);let r=new V.Vector3().crossVectors(i,n).normalize(),c=new V.Vector3().crossVectors(r,i).normalize();Mo.makeBasis(r,c,i.clone().negate()),da.setFromRotationMatrix(Mo),this.targetQuat.copy(da),this.shipQuat.slerp(da,1-Math.exp(-s*a)),this.angularVel.multiplyScalar(Math.exp(-5*a))}stepSimulation(e){let t=Math.min(e,.05);this.elapsedRealS+=t;let a=this.gameState==="playing"&&this.overlayView==="none",s=a?t*this.timeWarp:t*.4,i=this.simTimeS,n=Lt(this.shipPos,this.system,i);this.simTimeS+=s;let r=Lt(this.shipPos,this.system,this.simTimeS);this.orbitingStarMode&&r.distanceKm<=r.body.soiRadius&&(this.orbitingStarMode=!1);let c=this.orbitingStarMode||r.distanceKm>r.body.soiRadius,l=c?{position:[0,0,0],velocity:[0,0,0]}:dt(r.body,this.system.planets,this.simTimeS),h=c?[0,0,0]:n.body.id===r.body.id?n.bodyPos:dt(r.body,this.system.planets,i).position,u=We(l.position,h),d=We(this.shipPos,h),m=Pe(d),g=ie(d),p=wt(r.body,i,g),{normal:v,surfaceRadiusKm:S}=At(r.body,p),C=Pt(r.body,i,v),P=m-S,f=ga(r.body,m-r.body.radius),w=this.mousePitchInput,x=this.mouseYawInput;this.mousePitchInput=0,this.mouseYawInput=0;let y=0,A=0,M=0;a&&(this.eva||(this.keys.has("KeyQ")&&(y+=1),this.keys.has("KeyE")&&(y-=1),y=Math.max(-1,Math.min(1,y+this.rollInput))),A=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),M=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),(A!==0||M!==0||y!==0)&&this.autopilotMode!=="none"&&!this.hyperSpeedActive&&!this.hyperStopping&&(this.autopilotMode="none"),y!==0&&this.sasMode!=="off"&&(this.sasMode="off"));let b=this.computeMaxSpeedKmS();if(a&&!this.hyperSpeedActive&&!this.hyperStopping){if(this.isLanded&&!this.eva&&(A!==0||M!==0)&&b>0){let T=this.findBody(this.landedBodyId)||r.body,H=Pt(T,i,this.landedLocalDir);this.isLanded=!1,this.landedBodyId=null,this.autopilotMode="none",this.shipPos=De(this.shipPos,oe(H,.003))}if(!this.isLanded)if(this.autopilotMode==="descent"){let T=new V.Vector3(...g).lerp(Ae.set(...C),1-V.MathUtils.smoothstep(P,.012,.35)).normalize(),H=new V.Vector3().crossVectors(new V.Vector3(0,1,0),T);H.lengthSq()<.01&&H.set(1,0,0),this.alignShipToward(H.normalize(),T,t,4.5)}else if(this.sasMode==="surface_level"){let T=new V.Vector3(...C).normalize();Ne.set(0,0,-1).applyQuaternion(this.targetQuat);let H=Ne.clone().addScaledVector(T,-Ne.dot(T));H.lengthSq()<.01&&H.set(1,0,0),this.alignShipToward(H.normalize(),T,t,4.2)}else{y!==0&&(ca.setFromAxisAngle(Ei,y*1.75*t),this.targetQuat.multiply(ca).normalize());let T=this.shipQuat.angleTo(this.targetQuat);if(T>1e-5){let H=Math.max(1.35,Math.min(2.35,1.45*this.shipSpecs.rcsTorque)),re=Math.min(H,T*6.5);this.currentTurnRate=V.MathUtils.damp(this.currentTurnRate,re,11,t);let X=Math.min(T,this.currentTurnRate*t);this.shipQuat.rotateTowards(this.targetQuat,X)}else this.currentTurnRate=V.MathUtils.damp(this.currentTurnRate,0,12,t)}}let U=this.hyperSpeedActive||this.hyperStopping?0:this.shipQuat.angleTo(this.targetQuat);for(let T of this.builtShip.rcsCones)T.mesh.visible=!this.isLanded&&(T.axis==="pitch+"&&w>.1||T.axis==="pitch-"&&w<-.1||T.axis==="yaw+"&&x>.1||T.axis==="yaw-"&&x<-.1||T.axis==="roll+"&&y>.1||T.axis==="roll-"&&y<-.1||U>.08&&(T.axis==="yaw+"||T.axis==="yaw-"));let I=!1;if(this.hyperSpeedActive&&a){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0;let T=this.hyperSpeedFactor;this.hyperSpeedFactor=Math.min(1,this.hyperSpeedFactor+s/3),T<.96&&this.hyperSpeedFactor>=.96&&this.hyperdriveVisual.triggerJumpBurst(.55);let H=Number.POSITIVE_INFINITY,re=!1,X=1;Ne.set(0,0,-1).applyQuaternion(this.shipQuat);let he=[Ne.x,Ne.y,Ne.z],je=ao(this.hyperSpeedFactor,1e6)*s;for(let ut of this.system.planets){let Q=dt(ut,this.system.planets,this.simTimeS),j=We(Q.position,this.shipPos),J=Pe(j),N=Math.max(0,J-ut.radius);N<H&&(H=N);let Y=ut.radius+(ut.terrain?.maxElevation??0)+4,me=gt(j,he);if(me>0&&J<Y)re=!0;else if(je>.001&&me>0&&me<je+Y){let pe=Math.max(0,J*J-me*me);if(pe<Y*Y){let Be=Math.max(0,me-Math.sqrt(Y*Y-pe))/je;Be<X&&(X=Be,re=Be<=.02)}}}let $e=ao(this.hyperSpeedFactor,H);this.relVel=[he[0]*$e,he[1]*$e,he[2]*$e],this.shipVel=De(l.velocity,this.relVel),this.shipPos=De(this.shipPos,oe(this.relVel,s*X)),this.gForce=V.MathUtils.damp(this.gForce,.35+this.hyperSpeedFactor*1.45,5,t),this.hullTempC=V.MathUtils.damp(this.hullTempC,22,2,t),(re||X<1)&&this.setHyperSpeed(!1)}else if(this.hyperStopping){this.shipQuat.copy(this.hyperLockedQuat),this.targetQuat.copy(this.hyperLockedQuat),this.currentTurnRate=0,this.hyperSpeedFactor=Math.max(0,this.hyperSpeedFactor-s/.22);let T=Math.max(this.hyperStopSpeedKmS/.2,15)*s,H=Pe(this.relVel);H<=T?this.relVel=[0,0,0]:this.relVel=oe(this.relVel,(H-T)/H),this.shipPos=De(this.shipPos,De(u,oe(this.relVel,s))),this.shipVel=De(l.velocity,this.relVel),this.gForce=V.MathUtils.damp(this.gForce,0,12,t),this.hullTempC=V.MathUtils.damp(this.hullTempC,22,4,t),this.hyperSpeedFactor<=1e-4&&Pe(this.relVel)<=1e-4&&(this.hyperSpeedFactor=0,this.relVel=[0,0,0],this.shipVel=[...l.velocity],this.hyperStopping=!1)}else if(this.isLanded&&this.landedBodyId){let T=this.findBody(this.landedBodyId)||r.body,H=this.stateOfBody(T,this.simTimeS),{surfaceRadiusKm:re}=At(T,this.landedLocalDir),X=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,he=Pt(T,this.simTimeS,this.landedLocalDir);this.shipPos=De(H.position,oe(he,re+X));let ue=Hs(T,i,this.simTimeS,1);this.shipQuat.premultiply(ue).normalize(),this.targetQuat.premultiply(ue).normalize(),this.currentCamPos.applyQuaternion(ue),this.currentCamUp.applyQuaternion(ue).normalize(),this.relVel=[0,0,0],this.shipVel=[...H.velocity],this.gForce=0,this.hullTempC=V.MathUtils.damp(this.hullTempC,22,2.5,t)}else if(this.gameState==="playing"||this.gameState==="title"){let T=0;if(!c&&!this.hyperSpeedActive&&!this.hyperStopping)if(r.body.atmosphere.enabled){let N=Math.max(1,r.body.atmosphere.height);T=Math.max(0,Math.min(1,1-(P-N*.45)/(N*.55)))}else{let N=Math.max(12,r.body.radius*.12);T=Math.max(0,Math.min(1,1-(P-N*.35)/(N*.65)))}let H=[0,0,0],re=Math.max(b,Pe(this.relVel)*.75,.04)/1.05;if(a&&this.autopilotMode==="descent"){I=!0,c||(T=1);let N=c?m-this.system.star.radius:P;N<4.5&&!this.gearDeployed&&(this.gearDeployed=!0,this.audio.playChime(520));let Y=N>8?N*.08:N>1.2?.14:N>.25?.032:N>.04?.01:.004;H=oe(g,-Y),re=Math.max(Y*2.5,.08)}else a&&this.autopilotMode==="brake"?(H=[0,0,0],re=Math.max(b,Pe(this.relVel)*2.5,.25)/.32,Pe(this.relVel)<.001&&(this.relVel=[0,0,0],this.autopilotMode="none",this.audio.playChime(880))):a&&(A!==0||M!==0)&&b>0&&(I=!0,Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),Ae.copy(Ne).multiplyScalar(A).addScaledVector(Rt,M),Ae.lengthSq()>1e-6&&Ae.normalize(),H=[Ae.x*b,Ae.y*b,Ae.z*b],re=Math.max(b,.04)/1.5);let X=Pe(this.relVel),he=this.timeWarp>10?8:this.timeWarp>1?4:1,ue=s/he,je=oe(u,1/he);for(let N=0;N<he;N++){let Y=i+ue*N,me=i+ue*(N+1),pe=De(h,oe(u,N/he)),Re=De(h,oe(u,(N+1)/he));if(T>1e-4){let vt=Hs(r.body,Y,me,T);Ae.set(this.shipPos[0]-pe[0],this.shipPos[1]-pe[1],this.shipPos[2]-pe[2]).applyQuaternion(vt),this.shipPos=[pe[0]+Ae.x,pe[1]+Ae.y,pe[2]+Ae.z],Ae.set(this.relVel[0],this.relVel[1],this.relVel[2]).applyQuaternion(vt),this.relVel=[Ae.x,Ae.y,Ae.z],Ae.set(H[0],H[1],H[2]).applyQuaternion(vt),H=[Ae.x,Ae.y,Ae.z],this.shipQuat.premultiply(vt).normalize(),this.targetQuat.premultiply(vt).normalize(),this.currentCamPos.applyQuaternion(vt),this.currentCamUp.applyQuaternion(vt).normalize()}let Be=We(H,this.relVel),ft=Pe(Be),Ge=re*ue;if(ft<=Ge?this.relVel=H:this.relVel=De(this.relVel,oe(Be,Ge/ft)),this.shipPos=De(this.shipPos,De(je,oe(this.relVel,ue))),this.shipVel=De(l.velocity,this.relVel),!c&&r.body.landable){let vt=We(this.shipPos,Re),ne=Pe(vt),Ct=ie(vt),ct=wt(r.body,me,Ct),{normal:ha,surfaceRadiusKm:Zt}=At(r.body,ct),ua=Pt(r.body,me,ha),Jt=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018;if(ne<=Zt+Jt){let Ut=gt(this.relVel,Ct),ma=I&&gt(H,Ct)>.01;if(this.shipPos=De(Re,oe(Ct,Zt+Jt)),!ma&&(this.autopilotMode==="descent"||Ut<=0)){this.isLanded=!0,this.landedBodyId=r.body.id,this.landedLocalDir=ct,this.relVel=[0,0,0],this.shipVel=[...l.velocity],this.autopilotMode="none",this.timeWarp=1,this.cameraTrauma=Math.min(1,this.cameraTrauma+.24);let Wt=new V.Vector3(...ua).normalize();Ne.set(0,0,-1).applyQuaternion(this.shipQuat);let qt=Ne.clone().addScaledVector(Wt,-Ne.dot(Wt));qt.lengthSq()<.01&&qt.set(1,0,0),this.alignShipToward(qt.normalize(),Wt,1,20),this.audio.playTouchdown();break}else Ut<0&&(this.relVel=We(this.relVel,oe(Ct,Ut)),this.shipVel=De(l.velocity,this.relVel))}}}let $e=Pe(this.relVel),ut=Math.abs($e-X)/Math.max(1e-4,s)*1e3/9.81;this.gForce=V.MathUtils.damp(this.gForce,ut,6,t);let Q=$e*1e3,J=22+f*Math.pow(Math.max(0,Q-450)/1400,1.8)*320*(1.15-this.shipSpecs.heatTolerance*.004);this.hullTempC=V.MathUtils.damp(this.hullTempC,Math.min(950,J),2.8,t)}if(this.eva&&this.updateEva(a?t:0,A,M),!this.isLanded&&!this.hyperSpeedActive&&!this.hyperStopping){let T=this.system.star.radius,H=this.gearDeployed?this.builtShip.gearFootOffsetKm:.0018,re=Pe(this.shipPos);if(re>0&&re<=T+H){let X=ie(this.shipPos),he=gt(this.relVel,X);this.shipPos=oe(X,T+H),(he<=0||this.autopilotMode==="descent")&&(this.isLanded=!0,this.landedBodyId=Xt,this.landedLocalDir=wt(this.starBody,this.simTimeS,X),this.relVel=[0,0,0],this.shipVel=[0,0,0],this.autopilotMode="none",this.audio.playTouchdown())}}this.isLanded&&this.landedBodyId===Xt&&(this.hullTempC=V.MathUtils.damp(this.hullTempC,950,2.8,t));let B=this.isLanded&&this.landedBodyId?(()=>{let T=this.findBody(this.landedBodyId)||r.body,H=this.stateOfBody(T,this.simTimeS);return{body:T,bodyPos:H.position,bodyVel:H.velocity,distanceKm:Pe(We(this.shipPos,H.position))}})():Lt(this.shipPos,this.system,this.simTimeS),R=We(this.shipPos,B.bodyPos),D=this.orbitingStarMode||B.distanceKm>B.body.soiRadius?[...this.relVel]:We(this.shipVel,B.bodyVel),z=Pe(R),_=this.isLanded&&this.landedBodyId?Pt(B.body,this.simTimeS,this.landedLocalDir):ie(R),q=this.isLanded&&this.landedBodyId?[...this.landedLocalDir]:wt(B.body,this.simTimeS,_),{slopeDeg:W,surfaceRadiusKm:ee}=At(B.body,q),L=Math.max(0,z-ee),de=ga(B.body,z-B.body.radius),K=this.gearDeployed||this.isLanded?1:0;this.gearDeployAnim=V.MathUtils.damp(this.gearDeployAnim,K,5.5,t);for(let T of this.builtShip.gearPivots){let H=1-this.gearDeployAnim;T.group.rotation.z=T.baseAngle*this.gearDeployAnim+Math.sign(T.baseAngle)*H*1.45,T.group.scale.y=.05+.95*this.gearDeployAnim,T.group.visible=this.gearDeployAnim>.04}let Ce=b>1e-4?Math.min(1,Pe(this.relVel)/b):0,te=a&&(this.hyperSpeedActive||this.hyperStopping)?Math.max(.25,this.hyperSpeedFactor):a&&!this.isLanded?Math.min(1,Ce*.72+(I?.35:0)):this.gameState==="title"?.22:0;this.moveVisualFactor=V.MathUtils.damp(this.moveVisualFactor,te,8,t);let ve=this.moveVisualFactor;for(let T of this.builtShip.plumeMaterials)T.uniforms.uTime.value=this.elapsedRealS,T.uniforms.uThrottle.value=ve,T.uniforms.uPressure.value=this.hyperSpeedFactor>.1?0:de;for(let T of this.builtShip.throatMaterials)T.emissiveIntensity=ve>.01?.35+ve*1.45:0;let Te=this.hyperdriveVisual.getJumpBurst(),Ke=Math.max(this.hyperSpeedFactor,Te*.85);this.builtShip.engineLight.intensity=ve*(.42+Ke*1.45)+Te*.85,Ke>.06?this.builtShip.engineLight.color.setHex(3990783):this.builtShip.engineLight.color.setHex(16758900);let Xe=t*(this.timeWarp>1?Math.min(6,Math.log10(this.timeWarp)*1.6+1):1);this.hyperdriveVisual.update(this.shipQuat,this.hyperSpeedFactor,Xe,this.elapsedRealS,this.overlayView==="none");let Oe=Math.max(0,Math.min(1,(this.hullTempC-260)/850));this.builtShip.entryPlasmaMaterial.uniforms.uTime.value=this.elapsedRealS,this.builtShip.entryPlasmaMaterial.uniforms.uIntensity.value=Oe;let st=Math.max(0,L*1e3);if(st<110&&B.body.landable){let T=Math.max(0,1-st/110)*.68;this.builtShip.contactShadow.material.opacity=T,this.builtShip.contactShadow.position.y=-Math.max(3.6,st+1.2),this.builtShip.contactShadow.visible=!0}else this.builtShip.contactShadow.visible=!1;this.builtShip.root.position.set(0,0,0),this.builtShip.root.quaternion.copy(this.shipQuat),this.updateCamera(t,_,L),this.updateWorldVisuals(B,R,D,L,de,t),this.audio.updateFlightLoops(this.hyperSpeedActive?.15:ve,de,Pe(D)*1e3,a,this.hyperSpeedFactor);let bt=performance.now();bt-this.lastTelemetryMs>100&&(this.lastTelemetryMs=bt,this.emitTelemetry(B,R,D,z,L,de,W)),this.emitNavMarkers(B,D)}upgradePlanetVisual(e){let t=this.planetVisuals.get(e.id);this.scene.remove(t.group),t.dispose();let a=new na(e,this.textures,!1);return this.scene.add(a.group),this.planetVisuals.set(e.id,a),a}get starBody(){return this._starBodyFor!==this.system.star&&(this._starBody=Fi(this.system.star),this._starBodyFor=this.system.star),this._starBody}toggleEva(){if(this.eva){this.exitEva();return}!this.isLanded||!this.landedBodyId||this.landedBodyId===Xt||this.hyperSpeedActive||this.hyperStopping||this.enterEva()}enterEva(){let e=this.findBody(this.landedBodyId);if(!e)return;let t=this.simTimeS,a=this.stateOfBody(e,t).position,s=new V.Vector3(...Pt(e,t,this.landedLocalDir)).normalize(),i=new V.Vector3(1,0,0).applyQuaternion(this.shipQuat),n=i.sub(s.clone().multiplyScalar(i.dot(s))).normalize(),r=new V.Vector3(...We(this.shipPos,a)).addScaledVector(n,.0085).normalize(),c=new V.Vector3().crossVectors(s,n).normalize();this.eva=Bs(wt(e,t,r.toArray()),wt(e,t,c.toArray())),this.evaModel||(this.evaModel=Es(this.textures),this.scene.add(this.evaModel.group)),this.evaModel.group.visible=!0,this.timeWarp=1,this.audio.playChime(520),this.updateEva(0,0,0),this.lockEvaMouse(),this.flushTelemetryNow()}exitEva(){this.eva.frame.distanceKm>Vs||(this.clearEva(),this.audio.playChime(440),this.flushTelemetryNow())}clearEva(){this.eva&&(this.releaseEvaMouse(),this.keys.clear(),this.eva=null,this.evaModel.group.visible=!1)}evaGroundRadius(e,t,a){let s=this.planetVisuals.get(e.id).surfaceRadiusAt(Ae.fromArray(t),a);if(s!==null)return s;if(!a)return oa(e,t,7);let i=At(e,t);return a.fromArray(i.normal),i.surfaceRadiusKm}updateEva(e,t,a){let s=this.eva,i=this.simTimeS,n=this.findBody(this.landedBodyId);Fs(s,e,t,a,s.frame?.radiusKm??n.radius,n.surfaceGravity);let r=Vt,c=this.evaGroundRadius(n,s.localDir,r),l=new V.Vector3(...Pt(n,i,s.localDir)).normalize(),h=new V.Vector3(...Pt(n,i,s.forward)).normalize(),u=new V.Vector3().crossVectors(h,l).normalize(),d=new V.Vector3(...We(this.stateOfBody(n,i).position,this.shipPos)),m=this.evaModel;m.group.position.copy(d).addScaledVector(l,c);let g=Ae.copy(m.group.position).addScaledVector(l,s.height*.001).length();s.frame={body:n,center:d,radiusKm:c,up:l,fwd:h,right:u,distanceKm:g},m.group.quaternion.setFromRotationMatrix(Mo.makeBasis(u,l,Ae.copy(h).negate())),m.group.rotateY(-s.facingYaw),r.fromArray(Pt(n,i,r.toArray())),r.applyQuaternion(ca.copy(m.group.quaternion).invert()),m.animate(s,r)}updateEvaCamera(){let{frame:e,height:t,distance:a,pitch:s}=this.eva,i=It.copy(this.evaModel.group.position).addScaledVector(e.up,(1.08+t*.84)*.001).addScaledVector(e.right,37e-5),n=this.camera.position.copy(i).addScaledVector(e.fwd,-Math.cos(s)*a*.001).addScaledVector(e.up,Math.sin(s)*a*.001),r=La.copy(n).sub(e.center),c=r.length(),l=wt(e.body,this.simTimeS,r.normalize().toArray()),h=this.evaGroundRadius(e.body,l)+32e-5;c<h&&n.addScaledVector(r,h-c),this.camera.up.copy(e.up),this.camera.lookAt(i),this.currentCamPos.copy(n),this.currentCamUp.copy(e.up)}findBody(e){return e===Xt?this.starBody:this.system.planets.find(t=>t.id===e)||null}stateOfBody(e,t){return e.id===Xt?{position:[0,0,0],velocity:[0,0,0]}:dt(e,this.system.planets,t)}updateCamera(e,t,a){this.cameraTrauma=Math.max(0,this.cameraTrauma-e*1.4);let s=this.cameraTrauma*this.cameraTrauma*9e-4;if(Ne.set(0,0,-1).applyQuaternion(this.shipQuat),Ye.set(0,1,0).applyQuaternion(this.shipQuat),Rt.set(1,0,0).applyQuaternion(this.shipQuat),this.hangarFillLight.position.copy(Ye).addScaledVector(Rt,-.85).addScaledVector(Ne,-.48),this.hangarFillLight.intensity=.74*V.MathUtils.smoothstep(a,2,55),this.eva&&this.gameState==="playing"&&this.overlayView==="none"){this.updateEvaCamera();return}if(this.gameState==="title"){this.titleOrbitAngle+=e*.065;let i=Math.sin(this.titleOrbitAngle)*.0055,n=.0155+Math.cos(this.titleOrbitAngle*.7)*.002;Bt.copy(Ne).multiplyScalar(-.024).addScaledVector(Ye,n).addScaledVector(Rt,.014+i),this.camera.position.copy(Bt),this.camera.up.copy(Ye),It.copy(Rt).multiplyScalar(-.0045).addScaledVector(Ye,-.0045).addScaledVector(Ne,.006),this.camera.lookAt(It),this.hangarFillLight.intensity=.45;return}if(this.overlayView==="hangar"){this.orbitYaw+=e*.14*(this.isDragging?0:1);let i=Math.max(.026,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i+.003,c=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Bt.copy(Rt).multiplyScalar(n).addScaledVector(Ye,r).addScaledVector(Ne,-c),this.currentCamPos.lerp(Bt,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ye,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),Ae.crossVectors(Bt,this.currentCamUp).normalize(),It.copy(Ae).multiplyScalar(-.0052),this.camera.lookAt(It),this.hangarFillLight.intensity=1.25;return}if(this.cameraMode==="cockpit")this.camera.position.copy(Ye).multiplyScalar(.0017).addScaledVector(Ne,.0046),this.camera.up.copy(Ye),It.copy(this.camera.position).addScaledVector(Ne,1),this.camera.lookAt(It);else if(this.cameraMode==="orbit"){let i=Math.max(.022,this.orbitDist),n=Math.cos(this.orbitPitch)*Math.sin(this.orbitYaw)*i,r=Math.sin(this.orbitPitch)*i,c=Math.cos(this.orbitPitch)*Math.cos(this.orbitYaw)*i;Bt.copy(Rt).multiplyScalar(n).addScaledVector(Ye,r).addScaledVector(Ne,-c),this.currentCamPos.lerp(Bt,1-Math.exp(-9*e)),this.currentCamUp.lerp(Ye,1-Math.exp(-9*e)).normalize(),this.camera.position.copy(this.currentCamPos),this.camera.up.copy(this.currentCamUp),this.camera.lookAt(0,0,0)}else{let i=this.isLanded||this.hyperSpeedActive||this.hyperStopping?0:.32;bo.copy(this.shipQuat).slerp(this.targetQuat,i),yo.set(0,0,-1).applyQuaternion(bo),Gs.set(0,1,0).applyQuaternion(bo),Ae.copy(Gs),(this.isLanded||a<4)&&(La.set(...t).normalize(),Ae.lerp(La,this.isLanded?.85:.45).normalize());let n=this.hyperdriveVisual.getJumpBurst(),r=ya(this.hyperSpeedFactor,n),c=1-Math.min(1,Math.max(0,(a-.35)/4.5)),l=.029+this.moveVisualFactor*.005+this.hyperSpeedFactor*.009+n*.005,h=.0115-c*.0046-this.hyperSpeedFactor*.0024;Bt.copy(yo).multiplyScalar(-l).addScaledVector(Ae,h);let u=1-Math.exp(-7.5*e);this.currentCamPos.lerp(Bt,u),this.currentCamUp.lerp(Ae,u).normalize(),this.camera.position.copy(this.currentCamPos);let d=s+this.hyperSpeedFactor*9e-5+n*2e-4;d>0&&(this.camera.position.x+=(Math.random()-.5)*d,this.camera.position.y+=(Math.random()-.5)*d),this.camera.up.copy(this.currentCamUp);let m=-.003+c*.0042+this.hyperSpeedFactor*.0024;It.copy(yo).multiplyScalar(.018).addScaledVector(Ae,m),this.camera.lookAt(It);let g=r.targetFovDeg+this.moveVisualFactor*4.5;Math.abs(this.camera.fov-g)>.05&&(this.camera.fov=V.MathUtils.damp(this.camera.fov,g,7.5,e),this.camera.updateProjectionMatrix())}}updateWorldVisuals(e,t,a,s,i,n){let r=-this.shipPos[0],c=-this.shipPos[1],l=-this.shipPos[2];this.starGroup.position.set(r,c,l),Ea.set(r,c,l).normalize(),this.blackHoleVisual?this.blackHoleVisual.update(Ae.set(0,0,0),this.camera.quaternion,this.elapsedRealS):this.pulsarVisual?this.pulsarVisual.update(Ae.set(0,0,0),this.camera.quaternion,this.elapsedRealS):(this.starSurfaceMat&&(this.starSurfaceMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMat&&(this.starCoronaMat.uniforms.uTime.value=this.elapsedRealS),this.starCoronaMesh&&this.starCoronaMesh.quaternion.copy(this.camera.quaternion)),Ae.set(r,c,l);for(let _ of this.asteroidBeltVisuals)_.update(Ae,this.simTimeS);let h=La.set(t[0],t[1],t[2]).normalize(),u=h.dot(Ea),d=e.body.atmosphere.enabled?Math.max(1,e.body.atmosphere.height):0,m=d>0?Math.max(0,Math.min(1,1-s/(d*1.05))):0,g=Math.max(0,Math.min(1,(u+.12)/.36));this.sunLight.position.copy(Ea).multiplyScalar(.18),this.sunLight.target.position.set(0,0,0);let p=2.65+this.system.star.luminosity*.35,v=Math.max(0,Math.min(1,(u+.06)/.22)),S=p*(1-m*(1-v*.92));if(this.sunLight.intensity=this.overlayView==="hangar"?2.4:S,this.sunLight.color.set(this.system.star.colorHex),m>.02){let _=Math.max(0,Math.min(1,1-Math.max(0,u)/.34))*m;this.sunLight.color.r=V.MathUtils.lerp(this.sunLight.color.r,1,_*.65),this.sunLight.color.g=V.MathUtils.lerp(this.sunLight.color.g,.58,_*.65),this.sunLight.color.b=V.MathUtils.lerp(this.sunLight.color.b,.26,_*.72)}let C=sa(e.body.atmosphere.enabled,e.body.atmosphere.surfacePressureAtm,e.body.atmosphere.height,e.body.radius,e.body.atmosphere.rayleighColor,e.body.atmosphere.mieColor);if(this.hemiLight.position.copy(h).multiplyScalar(10),e.body.atmosphere.enabled&&m>.02){let _=C.midSkyColor,q=e.body.terrain.midColor;this.hemiLight.color.setRGB(Math.min(1,.18+_[0]*.95),Math.min(1,.2+_[1]*.95),Math.min(1,.24+_[2]*.95)),this.hemiLight.groundColor.setRGB(q[0]*.42+.04,q[1]*.42+.04,q[2]*.42+.03);let W=Math.max(.45,Math.min(1.25,.48+C.opticalDepth*.44));this.hemiLight.intensity=(.04+.66*g*W)*m+.08*(1-m)}else this.hemiLight.color.setHex(4877204),this.hemiLight.groundColor.setHex(724760),this.hemiLight.intensity=this.overlayView==="hangar"?.55:.08;this.scene.environmentIntensity=this.overlayView==="hangar"?.92:.64+m*g*Math.min(.36,.14+C.opticalDepth*.14),Ae.copy(h).negate();let P=Math.max(0,1-s/(e.body.radius*1.4)),f=Math.max(0,u);this.bounceLight.position.copy(Ae),this.bounceLight.intensity=this.overlayView==="hangar"?.35:P*f*V.MathUtils.lerp(.36,.08,m),this.bounceLight.color.setRGB(e.body.atmosphere.enabled?Math.min(1,C.horizonColor[0]*.92):.38,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[1]*.92):.42,e.body.atmosphere.enabled?Math.min(1,C.horizonColor[2]*.95):.5);let x=m*Math.max(0,Math.min(1,(u+.08)/.24))*(1-C.dayStarVisibilityMax);this.backdrop.setDaytimeSkyVisibility(1-x),this.neighborStarsVisual&&(this.neighborStarsVisual.points.position.copy(this.camera.position),this.neighborStarsVisual.points.material.opacity=Math.max(0,(1-x)*.94));let y=this.camera.position,A=r-y.x,M=c-y.y,b=l-y.z,U=[{kind:"star",pv:null,distSq:A*A+M*M+b*b,insideAtmo:!1,baseOrder:10,localSkyOrder:500}],I=0;for(let _ of this.system.planets){let q=this.planetVisuals.get(_.id);if(!q)continue;let W=dt(_,this.system.planets,this.simTimeS);Vt.set(W.position[0]-this.shipPos[0],W.position[1]-this.shipPos[1],W.position[2]-this.shipPos[2]);let ee=!this.orbitingStarMode&&_.id===e.body.id;q.lowRes&&I<1&&(ee||Vt.length()<_.radius*Ii)&&(I++,q=this.upgradePlanetVisual(_));let L=ee?s:Vt.length()-_.radius;q.update(Vt,Ea,this.system.star.colorHex,h,L,ee,this.simTimeS,y);let de=Vt.x-y.x,K=Vt.y-y.y,Ce=Vt.z-y.z,te=de*de+K*K+Ce*Ce,ve=_.atmosphere.enabled?_.radius+_.atmosphere.height:0,Te=_.atmosphere.enabled&&te<ve*ve;U.push({kind:"planet",pv:q,distSq:te,insideAtmo:Te,baseOrder:10,localSkyOrder:500})}es(U);for(let _ of U)_.kind==="star"?this.blackHoleVisual?this.blackHoleVisual.setRenderOrder(_.baseOrder):this.pulsarVisual?this.pulsarVisual.setRenderOrder(_.baseOrder):this.starCoronaMesh&&(this.starCoronaMesh.renderOrder=_.baseOrder+1):_.pv&&_.pv.setRenderOrder(_.baseOrder,_.insideAtmo,_.localSkyOrder);this.backdropGroup.position.copy(this.camera.position),this.orbitLine.visible=!1;let B=Pe(a),R=Math.min(.18,B*.08)*Math.min(12,Math.max(1,this.timeWarp)),F=B>.002?ie(a):[0,0,-1],D=.07;for(let _=0;_<this.dustCount;_++){let q=this.dustPositions[_*3]-F[0]*R*n,W=this.dustPositions[_*3+1]-F[1]*R*n,ee=this.dustPositions[_*3+2]-F[2]*R*n;q>D&&(q-=D*2),q<-D&&(q+=D*2),W>D&&(W-=D*2),W<-D&&(W+=D*2),ee>D&&(ee-=D*2),ee<-D&&(ee+=D*2),this.dustPositions[_*3]=q,this.dustPositions[_*3+1]=W,this.dustPositions[_*3+2]=ee}this.dustPoints.geometry.attributes.position.needsUpdate=!0;let z=Math.max(0,1-m*1.15);this.dustPoints.material.opacity=this.isLanded||z<.02?0:z*Math.min(.32,Math.max(0,B-.06)*.09)}projectDirection(e){return $t.copy(e).normalize().multiplyScalar(50).add(this.camera.position).project(this.camera),{visible:$t.z>=-1&&$t.z<=1&&Math.abs($t.x)<=.96&&Math.abs($t.y)<=.94,x:($t.x+1)*.5,y:(1-$t.y)*.5}}emitNavMarkers(e,t){if(this.gameState!=="playing"||this.overlayView!=="none")return;let a=Pe(t),s={visible:!1,x:.5,y:.5},i={visible:!1,x:.5,y:.5};if(a>.004&&!this.isLanded&&(Gt.set(t[0],t[1],t[2]).normalize(),s=this.projectDirection(Gt),Gt.negate(),i=this.projectDirection(Gt)),this.targetBodyId==="star-prime")Gt.set(-this.shipPos[0],-this.shipPos[1],-this.shipPos[2]);else{let r=this.system.planets.find(l=>l.id===this.targetBodyId)||e.body,c=dt(r,this.system.planets,this.simTimeS);Gt.set(c.position[0]-this.shipPos[0],c.position[1]-this.shipPos[1],c.position[2]-this.shipPos[2])}let n=Gt.lengthSq()>1?this.projectDirection(Gt):{visible:!1,x:.5,y:.5};this.callbacks.onNavMarkers({prograde:s,retrograde:i,target:n})}flushTelemetryNow(){if(this.disposed)return;let e=Lt(this.shipPos,this.system,this.simTimeS),t=We(this.shipPos,e.bodyPos),s=this.orbitingStarMode||e.distanceKm>e.body.soiRadius?[...this.relVel]:We(this.shipVel,e.bodyVel),i=Pe(t),n=this.isLanded&&this.landedBodyId?this.landedLocalDir:wt(e.body,this.simTimeS,ie(t)),{slopeDeg:r,surfaceRadiusKm:c}=At(e.body,n),l=i-c,h=ga(e.body,i-e.body.radius);this.emitTelemetry(e,t,s,i,l,h,r)}emitTelemetry(e,t,a,s,i,n,r){let c=Pe(this.shipPos),l=this.orbitingStarMode||c<this.system.star.safeOrbitRadius*1.75&&e.distanceKm>e.body.soiRadius,h=l?this.shipPos:t,u=l?this.shipVel:a,d=l?this.system.star.mu:e.body.mu,m=l?this.system.star.radius:e.body.radius,g=l?c:s,p=qo(h,u,d,m),v=ie(h),S=gt(u,v),C=Pe(We(u,oe(v,S))),P=e.body.id,f=e.body.name,w=s;if(this.targetBodyId==="star-prime")P="star-prime",f=this.system.star.name,w=c;else{let A=this.system.planets.find(b=>b.id===this.targetBodyId)||e.body,M=dt(A,this.system.planets,this.simTimeS);P=A.id,f=A.name,w=Pe(We(M.position,this.shipPos))}let x=l?this.hyperSpeedActive||this.hyperStopping?"hyperdrive":this.isLanded?"landed":"orbit":Ko(this.isLanded,i,e.body,p,s,this.hyperSpeedActive||this.hyperStopping),y=l?"star":e.body.category;this.callbacks.onTelemetry({eva:this.eva&&{speed:this.eva.speed,height:this.eva.height,distanceM:this.eva.frame.distanceKm*1e3,canBoard:this.eva.frame.distanceKm<=Vs,mouseLocked:document.pointerLockElement===this.renderer.domElement},altitudeKm:Math.max(0,g-m),terrainAltitudeM:l?Math.max(0,(g-m)*1e3):Math.max(0,i*1e3),speedMs:Pe(u)*1e3,verticalSpeedMs:S*1e3,horizontalSpeedMs:C*1e3,throttle:this.throttle,fuelPct:this.shipSpecs.fuelCapacityTons>0?this.fuelTons/this.shipSpecs.fuelCapacityTons*100:0,hullTempC:this.hullTempC,gForce:this.gForce,atmPressureAtm:l?0:n,flightPhase:x,systemName:this.system.name,starClass:this.system.star.spectralClass,dominantBodyId:l?"star-prime":e.body.id,dominantBodyName:l?this.system.star.name:e.body.name,dominantBodyCategory:y,dominantBodyBiome:e.body.biome,dominantBodyLandable:l?!0:e.body.landable,targetBodyId:P,targetBodyName:f,targetDistanceKm:w,orbital:p,sasMode:this.sasMode,gearDeployed:this.gearDeployed,timeWarp:this.timeWarp,cameraMode:this.cameraMode,autopilotMode:this.autopilotMode,hyperSpeedActive:this.hyperSpeedActive,hyperSpeedFactor:this.hyperSpeedFactor,antiGravityEnabled:this.antiGravityEnabled,simTimeS:this.simTimeS,surfaceSlopeDeg:l?0:r})}afterDraw(e){let t=this.renderer.getContext();if(t&&typeof t.fenceSync=="function"){let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=()=>{if(this.disposed)return;(a&&t.getSyncParameter(a,t.SYNC_STATUS))===t.UNSIGNALED?this.frameId=window.setTimeout(s,5):(a&&t.deleteSync(a),this.frameId=window.setTimeout(e,80))};this.frameId=window.setTimeout(s,5)}else this.frameId=window.setTimeout(e,90)}tick=()=>{if(this.disposed)return;let e=performance.now(),t=Math.max(.001,(e-this.lastFrameMs)/1e3);this.lastFrameMs=e,this.gameState!=="paused"&&this.stepSimulation(t),this.renderer.render(this.scene,this.camera),this.bloom?.render(),this.isSoftwareGl?this.afterDraw(this.tick):this.frameId=requestAnimationFrame(this.tick)};dispose(){this.disposed=!0,cancelAnimationFrame(this.frameId),clearTimeout(this.frameId),this.resizeObserver.disconnect(),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),document.removeEventListener("visibilitychange",this.onVisibilityChange);let e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("mousemove",this.onLockedMouseMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),e.removeEventListener("wheel",this.onWheel),e.removeEventListener("webglcontextlost",this.onContextLost),this.bloom?.dispose();for(let t of this.planetVisuals.values())t.dispose();for(let t of this.asteroidBeltVisuals)t.dispose();this.blackHoleVisual?.dispose(),this.pulsarVisual?.dispose(),this.neighborStarsVisual?.dispose(),this.hyperdriveVisual.dispose(),this.clearEva(),this.evaModel?.dispose(),this.builtShip.dispose(),this.backdrop.dispose(),this.scene.environment?.dispose(),this.textures.dispose(),this.audio.dispose(),this.renderer.dispose(),e.parentNode&&e.parentNode.removeChild(e)}};var Gi={rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',refreshCw:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',volume2:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',volumeX:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',pause:'<rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/>',chevronUp:'<path d="m18 15-6-6-6 6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',chevronLeft:'<path d="m15 18-6-6 6-6"/>',chevronRight:'<path d="m9 18 6-6-6-6"/>',zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',planeLanding:'<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z"/>',feather:'<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',check:'<path d="M20 6 9 17l-5-5"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416"/><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416"/>',sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',disc:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',crosshair:'<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>'};function ce(o,e=16,t=""){let a=Gi[o]||"";return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;${t}">${a}</svg>`}function Ie(o){return String(o).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _i(o,e){return e<2500?{value:Math.round(e).toString(),unit:"m AGL"}:o<100?{value:o.toFixed(1),unit:"km"}:{value:Math.round(o).toLocaleString(),unit:"km"}}function zi(o){let e=o/1e3;return e>=2997.9?{value:(e/299792.458).toFixed(3),unit:"c"}:e>=10?{value:Math.round(e).toLocaleString(),unit:"km/s"}:{value:Math.round(o).toLocaleString(),unit:"m/s"}}function Os(o){return Number.isFinite(o)?o<0?"SUB":`${Math.round(o)} km`:"ESC"}var Ni={deep_space:"INTERPLANETARY",orbit:"ORBITAL",atmosphere:"ATMOSPHERE",descent:"FINAL DESCENT",landed:"SURFACE LANDED",hyperdrive:"HYPERDRIVE"},Hi=[["surface_level","Level"]],Oi=[1,10,100,1e3];function $s(o){let e=!0,t=null,a=document.createElement("div");a.className="flight-hud hidden dock-collapsed",a.dataset.flightPhase="orbit",a.innerHTML=`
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
          ${Hi.map(([T,H])=>`
            <button type="button" tabindex="-1" data-sas="${T}" class="sas-btn" title="Align ship level with horizon">${H}</button>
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
            ${Oi.map(T=>`
              <button type="button" tabindex="-1" data-warp="${T}" class="warp-btn tabular-nums">${T}x</button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;let s=a.querySelector('[data-role="hyper-vignette"]'),i=a.querySelector('[data-reticle="wings"]'),n=a.querySelector('[data-reticle="top"]'),r=a.querySelector('[data-reticle="dot"]'),c=a.querySelector('[data-reticle="chevron"]'),l=a.querySelector('[data-marker="prograde"]'),h=a.querySelector('[data-marker="retrograde"]'),u=a.querySelector('[data-marker="target"]'),d=a.querySelector('[data-role="target-label"]'),m=a.querySelector('[data-role="dom-name"]'),g=a.querySelector('[data-role="dom-meta"]'),p=a.querySelector('[data-role="phase-label"]'),v=a.querySelector('[data-role="vel-wrap"]'),S=a.querySelector('[data-role="vel-val"]'),C=a.querySelector('[data-role="vel-unit"]'),P=a.querySelector('[data-role="alt-val"]'),f=a.querySelector('[data-role="alt-unit"]'),w=a.querySelector('[data-role="apoapsis"]'),x=a.querySelector('[data-role="periapsis"]'),y=a.querySelector('[data-role="vspeed"]'),A=a.querySelector('[data-role="atm-bar"]'),M=a.querySelector('[data-role="hull-temp"]'),b=a.querySelector('[data-role="mute-btn"]'),U=a.querySelector('[data-role="surface-controls"]'),I=a.querySelector('[data-role="dock-toggle"]'),B=a.querySelector('[data-role="flight-dock"]'),R=a.querySelector("#hud-throttle"),F=a.querySelector('[data-role="thr-pct"]'),D=a.querySelector('[data-role="thr-toggle"]'),z=a.querySelector('[data-role="hyper-btn"]'),_=a.querySelector('[data-role="hyper-label"]'),q=a.querySelector('[data-role="circ-btn"]'),W=a.querySelector('[data-role="brake-btn"]'),ee=a.querySelector('[data-role="land-btn"]'),L=a.querySelector('[data-role="land-label"]'),de=a.querySelector('[data-role="antigrav-btn"]'),K=a.querySelector('[data-role="gear-btn"]'),Ce=a.querySelector('[data-role="cam-label"]'),te=[...a.querySelectorAll("[data-sas]")],ve=[...a.querySelectorAll("[data-warp]")],Te=null;R.addEventListener("input",()=>{o.onThrottleChange(Number(R.value)/100)}),a.addEventListener("pointerdown",T=>{let H=T.target.closest("button[data-roll]");!H||Te!==null||(T.preventDefault(),Te=T.pointerId,H.setPointerCapture(T.pointerId),o.onRollChange(Number(H.dataset.roll)))});let Ke=T=>{T.pointerId===Te&&(Te=null,o.onRollChange(0))};a.addEventListener("pointerup",Ke),a.addEventListener("pointercancel",Ke),a.addEventListener("click",T=>{let H=T.target.closest("button[data-sas]");if(H){H.blur();let ue=H.dataset.sas,je=t?.sasMode;o.onSASChange(je===ue?"off":ue);return}let re=T.target.closest("button[data-warp]");if(re){re.blur(),o.onTimeWarpChange(Number(re.dataset.warp));return}let X=T.target.closest("button[data-action]");if(!X)return;X.blur();let he=X.dataset.action;if(he==="map")o.onOpenMap();else if(he==="hangar")o.onOpenHangar();else if(he==="mute")o.onToggleMute();else if(he==="pause")o.onPause();else if(he==="toggle-dock")e=!e,a.classList.toggle("dock-collapsed",e),B.classList.toggle("hidden",e),I.setAttribute("aria-label",e?"Show Flight Controls":"Hide Flight Controls"),I.innerHTML=e?`${ce("chevronUp",14)}<span>Show Controls</span>`:`${ce("chevronDown",14)}<span>Hide Controls</span>`;else if(he==="thr-toggle"){let ue=t?.throttle??0;o.onThrottleChange(ue>.05?0:1)}else if(he==="hyper")o.onToggleHyperSpeed();else if(he==="circularize")o.onAutopilot("circularize");else if(he==="brake")o.onBrake();else if(he==="land")t?.flightPhase==="deep_space"&&t.autopilotMode!=="descent"?o.onLowApproach():o.onAutopilot("descent");else if(he==="antigrav")o.onToggleAntiGravity();else if(he==="gear")o.onToggleGear();else if(he==="camera"){let ue=["chase","cockpit","orbit"],je=t?.cameraMode||"chase",$e=ue[(ue.indexOf(je)+1)%ue.length];o.onCameraChange($e)}});function Xe(T,H,re){let X=(he,ue)=>{ue.visible?(he.style.opacity="1",he.style.transform=`translate3d(${(ue.x*H).toFixed(1)}px, ${(ue.y*re).toFixed(1)}px, 0)`):he.style.opacity="0"};X(l,T.prograde),X(h,T.retrograde),X(u,T.target)}function Oe(T){b.setAttribute("aria-label",T?"Unmute Audio":"Mute Audio"),b.innerHTML=T?ce("volumeX",16,"color:#94a3b8;"):ce("volume2",16)}function st(T){t=T,a.dataset.flightPhase=T.flightPhase,a.classList.toggle("on-foot",!!T.eva);let H=T.flightPhase==="landed"&&T.dominantBodyCategory!=="star";if(U.classList.toggle("hidden",!H&&!T.eva),T.eva){let N=T.eva.mouseLocked?"Mouse look \xB7 Esc release":"Click or drag to look",Y=T.eva.canBoard?"F Board":"Return to ship";U.textContent=`WASD Move \xB7 Space Jump \xB7 ${N} \xB7 Wheel Zoom \xB7 ${Y} (${Math.round(T.eva.distanceM)} m)`}else H&&(U.textContent="F Exit ship");let re=Math.max(0,Math.min(1,T.hyperSpeedFactor));s.style.opacity=re>.02?String(re*.72):"0",i.setAttribute("stroke",T.hyperSpeedActive?"#67e8f9":"#e2e8f0"),i.setAttribute("stroke-opacity",T.hyperSpeedActive?"0.85":"0.6"),n.setAttribute("stroke",T.hyperSpeedActive?"#67e8f9":"#e2e8f0"),r.setAttribute("fill",T.hyperSpeedActive?"#38bdf8":"#f59e0b"),c.setAttribute("stroke",T.hyperSpeedActive?"#38bdf8":"#f59e0b"),d.textContent=T.targetBodyName,m.textContent=T.dominantBodyName;let X=T.dominantBodyCategory==="star"?T.starClass==="BH"?"BLACK HOLE":T.starClass==="NS"?"NEUTRON PULSAR":`CLASS ${T.starClass} STAR`:T.dominantBodyCategory.replace("_"," ").toUpperCase();g.textContent=`${T.systemName} \xB7 ${X}`,p.textContent=T.eva?"ON FOOT":Ni[T.flightPhase]||T.flightPhase.toUpperCase(),p.className="telemetry-phase "+(T.flightPhase==="hyperdrive"?"phase-hyperdrive":T.flightPhase==="landed"?"phase-landed":T.flightPhase==="descent"||T.flightPhase==="atmosphere"?"phase-warning":"phase-orbit");let he=T.eva?{value:T.eva.speed.toFixed(1),unit:"m/s"}:zi(T.speedMs);S.textContent=he.value,C.textContent=he.unit,v.classList.toggle("is-hyper",T.hyperSpeedActive);let ue=T.eva?{value:T.eva.height.toFixed(1),unit:"m AGL"}:_i(T.altitudeKm,T.terrainAltitudeM);P.textContent=ue.value,f.textContent=ue.unit,w.textContent=Os(T.orbital.apoapsisKm),x.textContent=Os(T.orbital.periapsisKm);let je=Math.round(T.verticalSpeedMs);y.textContent=`${je>=0?`+${je}`:je} m/s`,y.style.color=je<-25&&T.terrainAltitudeM<1e3?"#fbbf24":"",A.textContent=`ATM ${T.atmPressureAtm.toFixed(2)} bar`;let $e=Math.round(T.hullTempC),ut=$e>340;M.className=ut?"telemetry-heat-warn":"",M.innerHTML=ut?`${ce("flame",12)}HULL ${$e}\xB0C`:`HULL ${$e}\xB0C`;let Q=Math.round(T.throttle*100);F.textContent=`${Q}%`,document.activeElement!==R&&(R.value=String(Q)),D.textContent=T.throttle>.05?"Cut":"Full",te.forEach(N=>{N.classList.toggle("is-active",T.sasMode===N.dataset.sas)});let j=T.hyperSpeedActive||T.flightPhase!=="landed"&&T.terrainAltitudeM>=8e3;z.disabled=!j,z.title=j?"Engage / Disengage Hyper Speed (Space or B)":"Climb above 4 km altitude to engage Hyper Speed",z.classList.toggle("is-active",T.hyperSpeedActive),z.classList.toggle("is-ready",!T.hyperSpeedActive&&j),_.textContent=T.hyperSpeedActive?"Hyper Active":"Hyper Speed",q&&q.classList.toggle("is-active",T.autopilotMode==="circularize"),W.classList.toggle("is-active",T.autopilotMode==="brake"),W.disabled=T.flightPhase==="landed"||T.speedMs<.5;let J=T.dominantBodyLandable&&T.flightPhase!=="landed";ee.classList.toggle("hidden",!J),ee.classList.toggle("is-active",T.autopilotMode==="descent"),L.textContent=T.autopilotMode==="descent"?"Landing Active":T.altitudeKm>28?"Descend & Land":"Auto-Land",de&&(de.setAttribute("aria-checked",String(T.antiGravityEnabled)),de.classList.toggle("is-active",T.antiGravityEnabled)),K.classList.toggle("is-active",T.gearDeployed),K.textContent=`Gear ${T.gearDeployed?"Down":"Up"}`,Ce.textContent=T.cameraMode==="chase"?"Chase":T.cameraMode==="cockpit"?"Cockpit":"Orbit Cam",ve.forEach(N=>{N.classList.toggle("is-active",Number(N.dataset.warp)===T.timeWarp)})}function bt(T){a.classList.toggle("hidden",!T)}return{element:a,updateTelemetry:st,updateNavMarkers:Xe,updateMute:Oe,setVisible:bt}}function Us(o){let e=document.createElement("div");e.className="pause-overlay hidden",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-label","Mission Paused"),e.innerHTML=`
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
  `;let t=e.querySelector('[data-role="system"]'),a=e.querySelector('[data-role="body"]'),s=e.querySelector('[data-role="speed"]'),i=e.querySelector('[data-role="fuel"]');e.addEventListener("click",c=>{let l=c.target.closest("button[data-action]");if(!l)return;l.blur();let h=l.dataset.action;h==="resume"?o.onResume():h==="hangar"?o.onOpenHangar():h==="map"?o.onOpenMap():h==="new-system"?o.onNewSystem():h==="title"&&o.onReturnTitle()});function n(c,l){t.textContent=l,a.textContent=c.dominantBodyName,s.textContent=`${Math.round(c.speedMs)} m/s`,i.textContent="\u221E"}function r(c){e.classList.toggle("hidden",!c)}return{element:e,update:n,setVisible:r}}var $i=[{id:"vanguard",label:"Vanguard Recon",note:"Lifting body \xB7 Low drag"},{id:"meridian",label:"Meridian Explorer",note:"Deep space \xB7 High fuel"},{id:"atlas",label:"Atlas Heavy Lander",note:"Wide frame \xB7 Max armor"}],Ui=[{id:"methalox",label:"Methalox Raptor-X",note:"2,600 kN \xB7 380 s Isp"},{id:"nerva",label:"NERVA Nuclear",note:"1,750 kN \xB7 860 s Isp"},{id:"vasimr",label:"VASIMR Ion Drive",note:"1,180 kN \xB7 1,850 s Isp"}],Wi=[{id:"delta",label:"Delta Thermal Wings",note:"High entry heat shield"},{id:"shroud",label:"Orbital Shroud",note:"Minimal mass & drag"},{id:"swept",label:"Swept Aero Foils",note:"Agile atmospheric roll"}],qi=[{id:"quad_struts",label:"Quad Struts",note:"Balanced touchdown"},{id:"hydraulic_skids",label:"Hydraulic Skids",note:"Low-profile rugged"},{id:"crater_legs",label:"Crater Legs",note:"Wide stance for slopes"}],Ki=[{id:"solar_wings",label:"Solar Wings",note:"+40 s Isp efficiency"},{id:"deep_dish",label:"Deep-Space Dish",note:"Long-range telemetry"},{id:"radiators",label:"Thermal Radiators",note:"+16 Heat tolerance"},{id:"aux_tanks",label:"Auxiliary Tanks",note:"+48 t Propellant"}],ji=Object.entries(va);function Ws(o){let e={...Dt},t=document.createElement("div");t.className="hangar-overlay hidden",t.innerHTML=`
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
  `;let a=t.querySelector('[data-role="caption-name"]'),s=t.querySelector("#ship-name-input"),i=t.querySelector('[data-spec="deltav"]'),n=t.querySelector('[data-spec="twr"]'),r=t.querySelector('[data-spec="mass"]'),c=t.querySelector('[data-spec="heat"]'),l=t.querySelector('[data-group="finish"]'),h=t.querySelector('[data-group="hull"]'),u=t.querySelector('[data-group="engine"]'),d=t.querySelector('[data-group="wings"]'),m=t.querySelector('[data-group="gear"]'),g=t.querySelector('[data-group="utility"]');l.innerHTML=ji.map(([P,f])=>`
    <button type="button" data-key="finish" data-val="${P}" aria-label="Select ${Ie(f.label)} Finish" title="${Ie(f.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${f.primaryHex};" data-swatch-check="${P}"></span>
      <span class="swatch-label">${Ie(f.label.split(" ")[0])}</span>
    </button>
  `).join("");let p=(P,f,w)=>{P.innerHTML=w.map(x=>`
      <button type="button" data-key="${f}" data-val="${x.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${Ie(x.label)}</span>
        <span class="hangar-list-note">${Ie(x.note)}</span>
      </button>
    `).join("")},v=(P,f,w,x=!1)=>{P.innerHTML=w.map(y=>`
      <button type="button" data-key="${f}" data-val="${y.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${Ie(y.label)}</div>
        <div class="hangar-tile-note ${x?"font-mono":""}">${Ie(y.note)}</div>
      </button>
    `).join("")};p(h,"hull",$i),p(u,"engine",Ui),v(d,"wings",Wi),v(m,"gear",qi),v(g,"utility",Ki,!0),s.addEventListener("input",()=>{o.onChange({...e,name:s.value})}),t.addEventListener("click",P=>{let f=P.target.closest("button[data-action]");if(f){f.blur(),f.dataset.action==="reset"?o.onChange({...Dt}):f.dataset.action==="close"&&o.onClose();return}let w=P.target.closest("button[data-key][data-val]");if(w){let x=w.dataset.key,y=w.dataset.val;o.onChange({...e,[x]:y})}});function S(P){e={...P};let f=Nt(P);a.textContent=P.name,document.activeElement!==s&&s.value!==P.name&&(s.value=P.name),i.textContent="\u221E",n.textContent=f.surfaceTWR.toFixed(2),r.textContent=`${f.dryMassTons} t`,c.textContent=`${f.heatTolerance}%`,t.querySelectorAll("button[data-key][data-val]").forEach(w=>{let x=P[w.dataset.key]===w.dataset.val;w.classList.toggle("is-active",x)}),t.querySelectorAll("[data-swatch-check]").forEach(w=>{let x=P.finish===w.dataset.swatchCheck;w.innerHTML=x?ce("check",14):""})}function C(P){t.classList.toggle("hidden",!P)}return S(e),{element:t,update:S,setVisible:C}}var Qi={terrestrial:"Terrestrial Ocean World",ocean_archipelago:"Tropical Archipelago World",emerald_jungle:"Exotic Emerald Super-Earth",arid_canyon:"Arid Canyon Desert",cryogenic:"Cryogenic Glacier World",volcanic:"Volcanic Magma World",barren_crater:"Cratered Airless Moon",gas_giant:"Ringed Gas Giant",ringed_ice_giant:"Ringed Azure Ice Giant",dwarf_ice:"Kuiper Tholin & Nitrogen-Ice Dwarf",comet_nucleus:"Active Cryo-Volcanic Comet",metallic_asteroid:"Iron-Nickel Monolith Asteroid"},Yi={planet:"Planet",moon:"Moon",dwarf_planet:"Dwarf Planet",comet:"Comet",asteroid:"Asteroid"},qs={terrestrial:"#3b82f6",ocean_archipelago:"#06b6d4",emerald_jungle:"#10b981",arid_canyon:"#d97742",cryogenic:"#93c5fd",volcanic:"#ef4444",barren_crater:"#94a3b8",gas_giant:"#d8b482",ringed_ice_giant:"#38bdf8",dwarf_ice:"#d8b4a0",comet_nucleus:"#67e8f9",metallic_asteroid:"#a8a29e"};function Ks(o){let e="system",t="planet-1",a="all",s="4219",i={x:0,y:0,z:0},n="all",r=Ft(i),c=(r.find(f=>f.isBlackHole)||r[0]).id,l=null,h="planet-1",u=!1,d=document.createElement("div");d.className="map-overlay hidden",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.setAttribute("aria-label","Universe & Solar System Navigation Map");let m=document.createElement("div");m.className="map-modal",d.appendChild(m);function g(){return n==="exotic"?r.filter(f=>f.isBlackHole||f.isPulsar||f.spectralClass==="WD"||f.spectralClass==="RG"||f.spectralClass==="O"):n==="habitable"?r.filter(f=>f.hasHabitableWorld):r}function p(f,w,x){i={x:i.x+f,y:i.y+w,z:i.z+x},r=Ft(i),c=(r.find(A=>A.isBlackHole)||r[0]).id,v()}function v(){if(!l||!u)return;let f=l,w=h,x=r.find(D=>D.id===c)||r[0],y=g(),A=t==="star-prime",M=A?null:f.planets.find(D=>D.id===t)||f.planets[0],b=f.planets.filter(D=>D.parentId===null),U=Math.max(...b.map(D=>D.orbitRadius*(1+D.orbitEccentricity*.45)),735e3),I=a==="all"?f.planets:a==="planet"?f.planets.filter(D=>D.category==="planet"||D.category==="moon"):f.planets.filter(D=>D.category===a),B=e==="system"?`${Ie(f.star.classificationLabel)} \xB7 ${f.star.solarMasses} M\u2609 \xB7 ${f.planets.length} Bodies \xB7 ${f.asteroidBelts.length} Belts`:`Infinite Procedural Universe \xB7 ${r.length} Star Systems in Sector \xB7 Current: ${Ie(f.name)}`,R=e==="system"?`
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
        `,F="";if(e==="system"){let D=f.asteroidBelts.map(K=>{let Ce=34+K.innerRadiusKm/U*204,te=34+K.outerRadiusKm/U*204,ve=(Ce+te)*.5,Te=Math.max(4,te-Ce);return`<circle cx="270" cy="270" r="${ve}" fill="none" stroke="${K.composition==="icy"?"#7dd3fc":"#94a3b8"}" stroke-opacity="${K.composition==="icy"?.14:.16}" stroke-width="${Te}" stroke-dasharray="2 5" />`}).join(""),z="";f.star.isBlackHole?z=`
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `:f.star.isPulsar?z=`
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `:z=`
          <circle cx="270" cy="270" r="20" fill="${f.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${f.star.colorHex}" />
        `;let _=b.map((K,Ce)=>{let te=34+K.orbitRadius/U*204,ve=K.orbitEccentricity,Te=te*Math.sqrt(Math.max(.15,1-ve*ve)),Ke=te*ve,Xe=K.category==="comet"?Ce*53%360:0,Oe=Xe*Math.PI/180,st=K.orbitPhase0+(K.category==="comet"?0:Ce*.62),bt=Math.cos(st)*te-Ke,T=Math.sin(st)*Te,H=270+bt*Math.cos(Oe)-T*Math.sin(Oe),re=270+bt*Math.sin(Oe)+T*Math.cos(Oe),X=t===K.id,he=w===K.id,ue=f.planets.filter(pe=>pe.parentId===K.id),je=H-270,$e=re-270,ut=Math.sqrt(je*je+$e*$e)||1,Q=H+je/ut*22,j=re+$e/ut*22,J=K.biome==="gas_giant"||K.biome==="ringed_ice_giant"?8:K.category==="planet"?5.6:K.category==="dwarf_planet"?4.4:3.8,N=270-Ke*Math.cos(Oe),Y=270-Ke*Math.sin(Oe),me=ue.map((pe,Re)=>{let Be=H+Math.cos(pe.orbitPhase0+Re)*16,ft=re+Math.sin(pe.orbitPhase0+Re)*16,Ge=t===pe.id;return`
                <g data-select-body="${pe.id}" style="cursor:pointer;">
                  <circle cx="${H}" cy="${re}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${Ge?`<circle cx="${Be}" cy="${ft}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />`:""}
                  <circle cx="${Be}" cy="${ft}" r="3" fill="#cbd5e1" />
                </g>
              `}).join("");return`
            <g>
              <ellipse cx="${N}" cy="${Y}" rx="${te}" ry="${Te}" ${Xe?`transform="rotate(${Xe} ${N} ${Y})"`:""} fill="none" stroke="${X?"#f59e0b":K.category==="comet"?"#22d3ee":K.category==="dwarf_planet"?"#818cf8":"#334155"}" stroke-opacity="${X?.95:K.category==="comet"?.42:.65}" stroke-width="${X?1.5:.9}" ${X?"":`stroke-dasharray="${K.category==="comet"?"4 3":"2 4"}"`} />

              <g data-select-body="${K.id}" style="cursor:pointer;">
                ${K.category==="comet"?`<line x1="${H}" y1="${re}" x2="${Q}" y2="${j}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`:""}
                ${K.rings.enabled?`<ellipse cx="${H}" cy="${re}" rx="12.5" ry="4.2" transform="rotate(-22 ${H} ${re})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`:""}
                ${X?`<circle cx="${H}" cy="${re}" r="${J+5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />`:""}
                ${he?`<circle cx="${H}" cy="${re}" r="${J+9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`:""}
                <circle cx="${H}" cy="${re}" r="${J}" fill="${qs[K.biome]}" />
                <text x="${H+J+5}" y="${re+3.5}" fill="${X?"#f8fafc":K.category==="comet"?"#a5f3fc":"#94a3b8"}" font-size="9.5" font-family="var(--font-mono)">${Ie(K.name)}</text>
              </g>
              ${me}
            </g>
          `}).join(""),q=[["all","All"],["planet","Planets"],["dwarf_planet","Dwarfs"],["comet","Comets"],["asteroid","Asteroids"]].map(([K,Ce])=>`
            <button type="button" data-body-filter="${K}" class="filter-pill-btn ${a===K?"is-active":""}">${Ce}</button>
          `).join(""),W=I.map(K=>{let Ce=t===K.id,ve=w===K.id?'<span style="color:#38bdf8;">HERE</span>':K.category==="comet"?'<span style="color:#22d3ee;">COMET</span>':K.category==="dwarf_planet"?"DWARF":K.category==="asteroid"?"AST":"";return`
            <button type="button" data-select-body="${K.id}" class="body-item-btn ${Ce?"is-active":""}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${qs[K.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${K.parentId?`\u21B3 ${Ie(K.name)}`:Ie(K.name)}</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${ve}</span>
            </button>
          `}).join(""),ee="";A?ee=`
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
        `:M&&(ee=`
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${Ie(M.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${Yi[M.category]} \xB7 ${M.landable?"Landable":"Gas Giant"}
              </span>
            </div>
            <div class="dossier-sub is-amber">${Qi[M.biome]}</div>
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
        `);let L=A?"star-prime":M.id,de=A?f.star.name:M.name;F=`
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${D}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${A?'<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />':""}
                ${w==="star-prime"?'<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />':""}
                ${z}
              </g>
              ${_}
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
              <div class="map-filter-bar">${q}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${A?"is-active":""}">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${f.star.coronaColorHex};background-color:${f.star.isBlackHole?"#000000":f.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(f.star.name)}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${f.star.isBlackHole?"BLACK HOLE":f.star.isPulsar?"PULSAR":`CLASS ${f.star.spectralClass}`}
                </span>
              </button>

              <div class="body-grid">${W}</div>

              ${ee}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${Ie(L)}" class="btn-primary-full">
                ${ce("orbit",16)}
                Transfer to ${Ie(de)} Orbit
              </button>

              ${!A&&M?.landable?`<button type="button" data-action="approach" data-target="${Ie(M.id)}" class="btn-map-secondary">
                      ${ce("planeLanding",16,"color:#fbbf24;")}
                      Final Approach &amp; Land on Surface
                    </button>`:""}

              <button type="button" data-action="target-only" data-target="${Ie(L)}" class="btn-map-ghost">
                ${ce("crosshair",14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `}else{let D=r.find(L=>L.id===f.id||L.seed===f.seed),z="";if(D&&x&&D.id!==x.id){let de=270+(D.galacticPosLy[0]-i.x*xt)*3.55,K=230+(D.galacticPosLy[2]-i.z*xt)*3.55,Ce=270+(x.galacticPosLy[0]-i.x*xt)*3.55,te=230+(x.galacticPosLy[2]-i.z*xt)*3.55;z=`<line x1="${de}" y1="${K}" x2="${Ce}" y2="${te}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`}let _=r.map(L=>{let K=L.galacticPosLy[0]-i.x*xt,Ce=L.galacticPosLy[2]-i.z*xt,te=270+K*3.55,ve=230+Ce*3.55,Te=x.id===L.id,Ke=f.id===L.id||f.seed===L.seed,Xe=!y.some(st=>st.id===L.id),Oe="";if(L.isBlackHole)Oe=`
              <ellipse cx="${te}" cy="${ve}" rx="12" ry="4.2" transform="rotate(-20 ${te} ${ve})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${te}" cy="${ve}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;else if(L.isPulsar)Oe=`
              <line x1="${te-8}" y1="${ve-10}" x2="${te+8}" y2="${ve+10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${te}" cy="${ve}" r="4.8" fill="#d8f4ff" />
            `;else{let st=L.spectralClass==="RG"||L.spectralClass==="O"?6.2:4.6;Oe=`
              <circle cx="${te}" cy="${ve}" r="9" fill="${L.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${te}" cy="${ve}" r="${st}" fill="${L.colorHex}" />
            `}return`
            <g data-select-star="${L.id}" style="cursor:pointer;" opacity="${Xe?.22:1}">
              ${Ke?`<circle cx="${te}" cy="${ve}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />`:""}
              ${Te?`<circle cx="${te}" cy="${ve}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />`:""}
              ${Oe}
              ${Te||Ke||L.isBlackHole||L.isPulsar?`<text x="${te+12}" y="${ve+3.5}" fill="${Te?"#f8fafc":L.isBlackHole?"#fdba74":"#cbd5e1"}" font-size="10" font-family="var(--font-mono)">${Ie(L.name)}</text>`:""}
            </g>
          `}).join(""),q=[["all","All (24)"],["exotic","Black Holes / Exotic"],["habitable","Habitable"]].map(([L,de])=>`
            <button type="button" data-galaxy-filter="${L}" class="filter-pill-btn ${n===L?"is-active":""}" style="font-size:10px;padding:2px 8px;">${de}</button>
          `).join(""),W=y.map(L=>{let de=x.id===L.id,K=f.id===L.id||f.seed===L.seed,Ce=Xa(f.galacticPosLy,L.galacticPosLy);return`
            <button type="button" data-select-star="${L.id}" class="star-list-btn ${de?"is-active":""}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${L.coronaColorHex};background-color:${L.isBlackHole?"#000000":L.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(L.name)}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${Ie(L.classificationLabel)}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${K?'<span style="color:#38bdf8;font-weight:600;">CURRENT</span>':`<span style="color:#94a3b8;">${Ce.toFixed(1)} ly</span>`}
              </div>
            </button>
          `}).join(""),ee=Xa(f.galacticPosLy,x.galacticPosLy);F=`
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${["x","y","z"].map(L=>`
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${L}</span>
                    <button type="button" data-sector-axis="${L}" data-sector-delta="-1" aria-label="Decrease Sector ${L.toUpperCase()}" class="sector-step-btn">
                      ${ce("chevronLeft",14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${i[L]}</span>
                    <button type="button" data-sector-axis="${L}" data-sector-delta="1" aria-label="Increase Sector ${L.toUpperCase()}" class="sector-step-btn">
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
              ${z}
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
                <div style="display:flex;align-items:center;gap:4px;">${q}</div>
              </div>

              <div class="star-list">${W}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${Ie(x.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${x.isBlackHole?"BLACK HOLE":x.isPulsar?"PULSAR":`CLASS ${x.spectralClass}`}
                  </span>
                </div>
                <div class="dossier-sub">
                  ${Ie(x.classificationLabel)} \xB7 Sector (${x.sector.x}, ${x.sector.y}, ${x.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${ee.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${x.solarMasses} M\u2609</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${x.planetCount} Planets \xB7 ${x.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${x.cometCount} Comets \xB7 ${x.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${ce("zap",16)}
                Engage Interstellar Hyperjump to ${Ie(x.name)}
              </button>

              ${x.isBlackHole||x.isPulsar?`<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${ce("globe",14,"color:#38bdf8;")}
                      Jump to Orbiting Exoplanet in System
                    </button>`:""}
            </div>
          </div>
        </div>
      `}m.innerHTML=`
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
          ${R}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${ce("x",16)}
          </button>
        </div>
      </div>

      ${F}
    `}m.addEventListener("submit",f=>{let w=f.target.closest('[data-role="seed-form"]');if(!w)return;f.preventDefault();let x=w.querySelector("#system-seed-input"),y=parseInt(x?.value||"",10),A=Number.isFinite(y)&&y>0?y:Math.floor(1e3+Math.random()*89999);s=String(A),o.onGenerateSeed(A)}),m.addEventListener("input",f=>{f.target&&f.target.id==="system-seed-input"&&(s=f.target.value)}),m.addEventListener("click",f=>{let w=f.target.closest("button[data-tab]");if(w){e=w.dataset.tab,v();return}let x=f.target.closest("[data-select-body]");if(x){t=x.dataset.selectBody,o.onSelectTarget(t),v();return}let y=f.target.closest("button[data-body-filter]");if(y){if(a=y.dataset.bodyFilter,a!=="all"&&l){let B=a==="planet"?l.planets.filter(R=>R.category==="planet"||R.category==="moon"):l.planets.filter(R=>R.category===a);B.length>0&&!B.some(R=>R.id===t)&&(t=B[0].id,o.onSelectTarget(t))}v();return}let A=f.target.closest("[data-select-star]");if(A){c=A.dataset.selectStar,v();return}let M=f.target.closest("button[data-galaxy-filter]");if(M){n=M.dataset.galaxyFilter,v();return}let b=f.target.closest("button[data-sector-axis]");if(b){let B=b.dataset.sectorAxis,R=Number(b.dataset.sectorDelta);p(B==="x"?R:0,B==="y"?R:0,B==="z"?R:0);return}let U=f.target.closest("button[data-action]");if(!U)return;let I=U.dataset.action;if(I==="close")o.onClose();else if(I==="random-seed"){let B=Math.floor(1e3+Math.random()*89999);s=String(B),o.onGenerateSeed(B)}else if(I==="jump-bh"){let B=r.find(R=>R.isBlackHole)||Ft({x:0,y:0,z:0}).find(R=>R.isBlackHole);o.onJumpToStarSystem(B,!0),o.onClose()}else if(I==="home-sector")i={x:0,y:0,z:0},r=Ft(i),c=(r[1]||r[0]).id,v();else if(I==="transfer")o.onTransferToOrbit(U.dataset.target),o.onClose();else if(I==="approach")o.onApproachSurface(U.dataset.target),o.onClose();else if(I==="target-only")o.onSelectTarget(U.dataset.target),o.onClose();else if(I==="hyperjump-central"){let B=r.find(R=>R.id===c)||r[0];o.onJumpToStarSystem(B,B.isBlackHole||B.isPulsar),o.onClose()}else if(I==="hyperjump-exo"){let B=r.find(R=>R.id===c)||r[0];o.onJumpToStarSystem(B,!1),o.onClose()}});function S(f){l=f,s=String(f.seed),t!=="star-prime"&&!f.planets.some(w=>w.id===t)&&(t=f.planets[0]?.id||"star-prime"),u&&v()}function C(f){h=f}function P(f,w,x,y){u=f,d.classList.toggle("hidden",!f),f&&(w&&(l=w,s=String(w.seed)),x&&(h=x),t=y||h||"planet-1",v())}return{element:d,setSystem:S,setDominantBody:C,setVisible:P}}function js(o){let e=document.createElement("div");e.className="title-screen",e.innerHTML=`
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
  `;let t=e.querySelector('[data-role="meta"]');e.addEventListener("click",i=>{let n=i.target.closest("button[data-action]");if(!n)return;n.blur();let r=n.dataset.action;r==="start"?o.onStart():r==="hangar"?o.onOpenHangar():r==="new-system"&&o.onNewSystem()});function a(i){let n=i.planets.filter(r=>r.landable).length;t.innerHTML=`
      <span class="title-meta-name">${Ie(i.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span>${Ie(i.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">Sector (${i.sector.x}, ${i.sector.y}, ${i.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">\xB7</span>
      <span class="tabular-nums">${n} Landable Bodies</span>
    `}function s(i){e.classList.toggle("hidden",!i)}return{element:e,update:a,setVisible:s}}var Xs="aphelion_ship_config_v1",Qs=4219,Xi={altitudeKm:185,terrainAltitudeM:185e3,speedMs:0,verticalSpeedMs:0,horizontalSpeedMs:0,throttle:.5,fuelPct:100,hullTempC:22,gForce:0,atmPressureAtm:0,flightPhase:"orbit",systemName:"Eridani-122",starClass:"G",dominantBodyId:"planet-1",dominantBodyName:"Veridia",dominantBodyCategory:"planet",dominantBodyBiome:"terrestrial",dominantBodyLandable:!0,targetBodyId:"planet-1",targetBodyName:"Veridia",targetDistanceKm:705,orbital:{semiMajorAxisKm:705,eccentricity:.002,apoapsisKm:186,periapsisKm:184,orbitalPeriodS:2040,speedMs:2140,escapeSpeedMs:3020,circularSpeedMs:2140,isEscaping:!1},sasMode:"stability",gearDeployed:!1,timeWarp:1,cameraMode:"chase",autopilotMode:"none",hyperSpeedActive:!1,hyperSpeedFactor:0,antiGravityEnabled:!0,simTimeS:0,surfaceSlopeDeg:0};function Zi(){try{let o=window.localStorage.getItem(Xs);if(!o)return{...Dt};let e=JSON.parse(o);return{...Dt,...e}}catch{return{...Dt}}}function Ys(){let o=document.getElementById("app");if(!o)return;let e=document.createElement("div");e.className="space-canvas-container",e.dataset.testid="space-canvas-container",o.appendChild(e);let t="title",a="none",s=!1,i=Kt(Qs),n=Zi(),r={...Xi},c=null;function l(){v.setVisible(t==="title"&&a==="none"),S.setVisible(t==="playing"&&a==="none"),C.setVisible(a==="hangar"),P.setVisible(a==="map",i,r.dominantBodyId,r.targetBodyId),f.setVisible(t==="paused"&&a==="none"),t==="paused"&&a==="none"&&f.update(r,i.name)}function h(y){t=y,document.body.dataset.state=y,c?.setGameState(y),l()}function u(y){a=y,c?.setOverlayView(y),l()}function d(y){n=y,C.update(y),c?.updateShipConfig(y);try{window.localStorage.setItem(Xs,JSON.stringify(y))}catch{}}function m(){let y=Math.floor(1e3+Math.random()*89999);c?.regenerateSystem(y)}function g(y){c?.regenerateSystem(y)}function p(){s=!s,c?.audio.setMuted(s),S.updateMute(s)}let v=js({onStart:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onNewSystem:m}),S=$s({onThrottleChange:y=>c?.setThrottle(y),onRollChange:y=>c?.setRollInput(y),onSASChange:y=>c?.setSASMode(y),onToggleGear:()=>c?.toggleGear(),onCameraChange:y=>c?.setCameraMode(y),onTimeWarpChange:y=>c?.setTimeWarp(y),onAutopilot:y=>c?.engageAutopilot(y),onBrake:()=>c?.engageAutopilot("brake"),onLowApproach:()=>c?.initiateLowApproach(r.dominantBodyId),onToggleHyperSpeed:()=>c?.toggleHyperSpeed(),onToggleAntiGravity:()=>c?.toggleAntiGravity(),onToggleMute:p,onOpenMap:()=>u("map"),onOpenHangar:()=>u("hangar"),onPause:()=>h("paused")}),C=Ws({onChange:d,onClose:()=>u("none")}),P=Ks({onSelectTarget:y=>c?.setTargetBody(y),onTransferToOrbit:y=>c?.spawnAtPlanet(y,.34),onApproachSurface:y=>c?.initiateLowApproach(y),onJumpToStarSystem:(y,A)=>c?.jumpToStarSystem(y,A),onGenerateSeed:g,onClose:()=>u("none")}),f=Us({onResume:()=>h("playing"),onOpenHangar:()=>{h("playing"),u("hangar")},onOpenMap:()=>{h("playing"),u("map")},onNewSystem:()=>{m(),h("playing")},onReturnTitle:()=>h("title")});o.appendChild(v.element),o.appendChild(S.element),o.appendChild(C.element),o.appendChild(P.element),o.appendChild(f.element),v.update(i),C.update(n),P.setSystem(i),S.updateTelemetry(r),S.updateMute(s);let x=new URLSearchParams(window.location.search).get("autostart")==="1";c=new Ga(e,Qs,n,{onTelemetry:y=>{r=y,S.updateTelemetry(y),P.setDominantBody(y.dominantBodyId),t==="paused"&&a==="none"&&f.update(y,i.name)},onNavMarkers:y=>{let A=e.clientWidth||window.innerWidth,M=e.clientHeight||window.innerHeight;S.updateNavMarkers(y,A,M)},onSystemChanged:y=>{i=y,v.update(y),P.setSystem(y)}}),x?(t="playing",document.body.dataset.state="playing",c.setGameState("playing")):document.body.dataset.state="title",l(),window.addEventListener("keydown",y=>{let A=y.target?.tagName;if(!(A==="INPUT"||A==="TEXTAREA")){if(t==="title"&&a==="none"){(y.code==="Enter"||y.code==="Space")&&(y.preventDefault(),h("playing"));return}if(y.code==="Escape"){y.preventDefault(),a!=="none"?u("none"):t==="playing"?h("paused"):t==="paused"&&h("playing");return}y.code==="KeyP"&&a==="none"?t==="playing"?h("paused"):t==="paused"&&h("playing"):y.code==="KeyH"&&t==="playing"?u(a==="hangar"?"none":"hangar"):y.code==="KeyN"&&t==="playing"?u(a==="map"?"none":"map"):y.code==="KeyM"&&t==="playing"&&p()}}),window.addEventListener("beforeunload",()=>{c?.dispose(),c=null})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ys):Ys();})();
