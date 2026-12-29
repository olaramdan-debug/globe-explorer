// Builds the app's data file and icons. GitHub runs this automatically on every change.
const fs=require('fs'),c=require('world-countries'),cities=require('./cities.js');
const topo=require('world-atlas/countries-50m.json'),t110=require('world-atlas/countries-110m.json');
const d3=require('d3-geo'),topojson=require('topojson-client');
const feats=topo.objects.countries.geometries;
const cap={ISR:"Jerusalem (status disputed; most embassies are in Tel Aviv)",PSE:"East Jerusalem (claimed); government based in Ramallah",BOL:"Sucre (constitutional) and La Paz (seat of government)",ZAF:"Pretoria, Cape Town and Bloemfontein (three capitals)",SWZ:"Mbabane and Lobamba",LKA:"Sri Jayawardenepura Kotte (official); Colombo is the commercial capital",CIV:"Yamoussoukro (official); Abidjan is the largest city",MNG:"Ulaanbaatar",NRU:"Yaren (no official capital)",USA:"Washington, D.C.",NLD:"Amsterdam (government sits in The Hague)",MYS:"Kuala Lumpur (government in Putrajaya)",HKG:"Hong Kong (City of Victoria)",MAC:"Macau",PYF:"Papeete"};
const nm={TUR:"Türkiye (Turkey)",UNK:"Kosovo",COD:"DR Congo",COG:"Republic of the Congo"};
const SOV={ABW:"Netherlands (part of the Kingdom of the Netherlands)",AIA:"United Kingdom",ALA:"Finland (self-governing region)",ASM:"United States",BLM:"France",SHN:"United Kingdom",BMU:"United Kingdom",BES:"Netherlands",CCK:"Australia",COK:"New Zealand (self-governing, in free association)",CUW:"Netherlands (part of the Kingdom of the Netherlands)",CXR:"Australia",CYM:"United Kingdom",ESH:"Disputed: claimed by Morocco and by the Sahrawi Arab Democratic Republic",FLK:"United Kingdom (also claimed by Argentina)",FRO:"Denmark (self-governing)",GGY:"United Kingdom (Crown Dependency)",GIB:"United Kingdom",GLP:"France (overseas region)",GRL:"Denmark (self-governing)",GUF:"France (overseas region)",GUM:"United States",HKG:"China (Special Administrative Region)",IMN:"United Kingdom (Crown Dependency)",IOT:"United Kingdom",JEY:"United Kingdom (Crown Dependency)",MAC:"China (Special Administrative Region)",MAF:"France",MNP:"United States",MSR:"United Kingdom",MTQ:"France (overseas region)",MYT:"France (overseas region)",NCL:"France",NFK:"Australia",NIU:"New Zealand (self-governing, in free association)",PCN:"United Kingdom",PRI:"United States",PYF:"France",REU:"France (overseas region)",SJM:"Norway",SPM:"France",SXM:"Netherlands (part of the Kingdom of the Netherlands)",TCA:"United Kingdom",TKL:"New Zealand",VGB:"United Kingdom",VIR:"United States",WLF:"France",SGS:"United Kingdom",ATF:"France"};
Object.assign(cities,{PRI:"Bayamón|Carolina|Ponce|Mayagüez",HKG:"Kowloon|Tsuen Wan|Sha Tin",GRL:"Sisimiut|Ilulissat",REU:"Saint-Paul|Saint-Pierre",GUF:"Kourou|Saint-Laurent-du-Maroni",NCL:"Dumbéa|Mont-Dore",PYF:"Faaa|Bora Bora",CUW:"Sint Michiel",GUM:"Dededo|Tamuning"});
const cont=a=>a.region==="Americas"?(a.subregion==="South America"?"South America":"North America"):a.region==="Antarctic"?"Antarctica":a.region;
const list=c.filter(a=>a.independent||['TWN','PSE','UNK'].includes(a.cca3)||SOV[a.cca3]);
const out=list.map(a=>{const f=feats.find(g=>g.id===a.ccn3)||feats.find(g=>g.properties.name===a.name.common);
 return {t:SOV[a.cca3]||null,i:a.cca3,n:nm[a.cca3]||a.name.common,o:a.name.official,f:a.flag,c:cap[a.cca3]||a.capital.join(", "),k:cont(a),s:a.subregion,a:Math.round(a.area),l:Object.values(a.languages||{}).slice(0,3).join(", "),m:Object.values(a.currencies||{}).map(x=>x.name).join(", "),y:(cities[a.cca3]||"").split("|").filter(Boolean),p:a.latlng,g:f?String(f.id??f.properties.name):null,ll:a.landlocked}
}).sort((x,y)=>x.n.localeCompare(y.n));
fs.mkdirSync('site',{recursive:true});
fs.writeFileSync('site/countries.json',JSON.stringify(out));
// icon: the globe itself, as SVG
const by={};out.forEach(k=>{if(k.g)by[k.g]=k.k});
const col={Africa:"#f7d35c",Asia:"#f2837b",Europe:"#c9b3ec","North America":"#ffa463","South America":"#9fd356",Oceania:"#ef8fd0"};
const S=512,p=d3.geoOrthographic().translate([S/2,S/2]).scale(S/2-S*.14).rotate([-25,-18]),g=d3.geoPath(p);
const land=topojson.feature(t110,t110.objects.countries).features.map(f=>{const d=g(f);return d?`<path d="${d}" fill="${col[by[f.id]]||"#e8eef2"}"/>`:""}).join("");
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}"><defs><radialGradient id="o" cx="38%" cy="32%" r="62%"><stop offset="0" stop-color="#4a9ad0"/><stop offset="1" stop-color="#0f4f7d"/></radialGradient></defs><rect width="${S}" height="${S}" fill="#0b3550"/><path d="${g({type:"Sphere"})}" fill="url(#o)"/>${land}<path d="${g({type:"Sphere"})}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="6"/></svg>`;
fs.writeFileSync('site/icon.svg',svg);
console.log('built',out.length,'places');
