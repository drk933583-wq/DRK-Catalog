const Decoder={
norm:s=>s.toUpperCase().replace(/[^A-Z0-9]/g,""),
find(code){return XYG_DATA.find(e=>this.norm(e.code)===this.norm(code))},
decode(text){
 let t=" "+text.toUpperCase().replace(/[–—_]/g,"-")+" ";const found=[],unknown=[];
 const take0=0;const take=(re,make)=>{t=t.replace(re,(...m)=>{const c=make(m),e=this.find(c);e?found.push(e):unknown.push(c);return " "})};
 take(/\b(\d{4})A(GN)([A-Z]*)(\s*LFW\/X)?(\s*GTN)?/g,m=>{["Eurocode A","GN",m[3].includes("V")&&"Eurocode V","M, O, LFW/X, GTN"].forEach(c=>c&&found.push(this.find(c)));return "Eurocode "+m[1]});
 take(/\bTIS\s*2602\s*-?\s*2556\b/g,()=>"TIS 2602-2556");
 take(/\bD[O0]T[\s\-.:]*(\d{1,4})\b/g,m=>"DOT-"+m[1]);
 take(/\b43\s?R[\s\-.]*(\d{4,7})\b/g,m=>"43R-"+m[1]);
 take(/\bFMVSS\s*205\b/g,()=>"FMVSS 205");
 take(/\bECE\s*R\s?43\b/g,()=>"ECE R43");
 take(/\bAS[\s\-]*(\d{1,2})\b/g,m=>"AS"+m[1]);
 take(/\bM[\s\-.]*(\d{2,4})\b/g,m=>"M-"+m[1]);
 take(/\bE[\s\-]?(\d{6})\b/g,m=>"E"+m[1]);
 take(/\bE[\s\-]?(\d{1,2})\b/g,m=>"E"+m[1]);
 t.split(/[^A-Z0-9\-]+/).filter(w=>w.length>1).forEach(w=>{const e=this.find(w);e?found.push(e):unknown.push(w)});
 return {found:[...new Set(found)],unknown:[...new Set(unknown)]};
}};
