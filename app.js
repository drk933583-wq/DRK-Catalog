const $=s=>document.querySelector(s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{alert(T("تعذر الحفظ: المساحة ممتلئة أو محظورة","Could not save: storage full or blocked"))}}};
let lang=store.get("lang","ar"),page="home",shot="";
const T=(a,e)=>lang==="ar"?a:e;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PAGES={home:["نظرة عامة","Overview"],search:["بحث القاموس","Search"],scan:["تصوير وتحليل","Scan & Decode"],product:["أكواد المنتجات","Product Codes"],brand:["العلامة والمصنع","Brand & Maker"],standard:["المعايير","Standards"],extra:["بيانات إضافية","Additional"],unknown:["رموز غير معروفة","Unknown Codes"]};
const card=e=>`<div class="card"><strong dir="ltr">${esc(e.code)}</strong><span class="badge ${e.status.split(" ")[0]}">${e.status}</span> <small>${T(...PAGES[e.cat])}</small><p>${T(e.ar,e.en)}</p>${e.src?`<a href="${SOURCES[e.src][1]}" target="_blank" rel="noopener">${SOURCES[e.src][0]}</a>`:`<small>${T("لا يوجد مصدر","No source")}</small>`}</div>`;
const grid=a=>a.length?`<div class="grid">${a.map(card).join("")}</div>`:"";
const UNK="Unknown Code – Not Found in Verified XYG Dictionary";
const unkCard=c=>`<div class="card"><strong dir="ltr">${esc(c)}</strong><p>${UNK}</p><button data-save="${esc(c)}">${T("حفظ","Save")}</button></div>`;

function render(){
 Camera.stop();document.documentElement.lang=lang;document.documentElement.dir=T("rtl","ltr");
 $("#lang").textContent=T("English","العربية");
 $("#nav").innerHTML=Object.entries(PAGES).map(([k,v])=>`<button data-go="${k}" class="${k===page?"on":""}">${T(...v)}</button>`).join("");
 const m=$("#main");m.innerHTML=`<h2>${T(...PAGES[page])}</h2>`;
 if(page==="home"){
  const n=f=>XYG_DATA.filter(f).length,h=store.get("history",[]);
  m.innerHTML+=`<div class="stamp">${["XYG","DOT-563","AS1","M-650"].map(c=>`<button data-q="${c}">${c}</button>`).join("<br>")}<br><small>${T("مثال توضيحي مركب: اضغط أي رمز","Illustrative composite: tap a code")}</small></div><div class="grid">${[[n(e=>e.status==="Verified"),"رموز موثقة","Verified entries"],[n(e=>e.cat==="product"),"أرقام موديلات XYG","XYG model numbers"],[n(e=>e.cat==="standard"),"معايير واعتمادات","Standards"],[store.get("unknown",[]).length,"رموز غير معروفة محفوظة","Saved unknowns"]].map(([v,a,e])=>`<div class="card"><strong>${v}</strong>${T(a,e)}</div>`).join("")}</div><h2>${T("سجل التعرف","Scan history")}</h2>${h.length?h.map(x=>`<div class="card" dir="ltr"><small>${esc(x.date)}</small><br>${esc(x.text)}</div>`).join("")+`<button data-clear>${T("مسح السجل","Clear history")}</button>`:T("لا توجد عمليات بعد.","No scans yet.")}`;
 }else if(page==="search"){
  m.innerHTML+=`<div class="bar"><input type="search" id="q" placeholder="${T("كود أو معنى","Code or meaning")}"><select id="cat"><option value="">${T("كل التصنيفات","All")}</option>${["product","brand","standard","extra"].map(k=>`<option value="${k}">${T(...PAGES[k])}</option>`).join("")}</select></div><div id="out"></div>`;
  $("#q").oninput=$("#cat").onchange=search;search();
 }else if(page==="scan"){
  m.innerHTML+=`<div class="bar"><button class="primary" id="cam">Scan Glass Code</button><button id="snap" hidden>${T("التقط","Capture")}</button><label class="file">${T("رفع أو تصوير صورة","Upload / take photo")}<input type="file" accept="image/*" capture="environment" id="file" hidden></label><label class="file">${T("من المعرض","From gallery")}<input type="file" accept="image/*" id="gal" hidden></label></div><p id="msg" role="status"></p><video id="video" playsinline muted hidden></video><div class="bar">${Object.keys(EXAMPLES).map(k=>`<button data-ex="${k}"><img src="assets/${k}.jpg" alt="" width="90"><br>${k==="label"?T("شرح ملصق","Label example"):T("شرح ختم","Stamp example")}</button>`).join("")}</div><div id="preview"></div><div id="out"></div><p>${T("الشعارات المرسومة لا يقرأها OCR، اضغط ما تراه:","OCR cannot read logos; tap what you see:")}</p><div class="bar">${["CCC","E-MARK","TISI","SABS","SNI","N-MARK","//"].map(c=>`<button data-sym="${c}">${c}</button>`).join("")}</div><textarea id="text" rows="4" placeholder="DOT-563 AS2 M-540"></textarea><button class="primary" id="go">${T("حلّل النص","Decode text")}</button>`;
  const v=$("#video"),msg=s=>{const x=$("#msg");if(x)x.textContent=s};
  $("#cam").onclick=async()=>{try{v.hidden=false;await Camera.start(v);$("#snap").hidden=false;msg("")}catch(e){v.hidden=true;msg(e.name==="NotAllowedError"?T("رُفض إذن الكاميرا. فعّله من إعدادات المتصفح أو ارفع صورة.","Camera permission denied. Allow it in browser settings or upload a photo."):T("تعذر فتح الكاميرا. استخدم HTTPS أو localhost، أو ارفع صورة.","Camera unavailable. Use HTTPS or localhost, or upload a photo."))}};
  $("#snap").onclick=()=>{if(!v.videoWidth)return;const c=Camera.toCanvas(v);Camera.stop();v.hidden=true;$("#snap").hidden=true;process(c,msg)};
  $("#file").onchange=$("#gal").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{process(Camera.toCanvas(await createImageBitmap(f)),msg)}catch{msg(T("تعذرت قراءة الصورة.","Could not read the image."))}};
  $("#go").onclick=()=>analyse($("#text").value);
 }else if(page==="unknown"){
  const u=store.get("unknown",[]);
  m.innerHTML+=u.length?`<div class="grid">${u.map((x,i)=>`<div class="card"><strong dir="ltr">${esc(x.code)}</strong>${x.img?`<img class="shot" src="${x.img}" alt="">`:""}<textarea data-note="${i}" placeholder="${T("ملاحظة","Note")}">${esc(x.note)}</textarea><button data-del="${i}">${T("حذف","Delete")}</button></div>`).join("")}</div>`:T("لا توجد رموز محفوظة. تُحفظ من صفحة التحليل.","Nothing saved. Save codes from the scan page.");
 }else{
  const note={product:["المتاح موثقًا هو أرقام الموديل M فقط (حتى قائمة 2015). تركيب أرقام القطع التجارية غير موثق.","Only M model numbers are verified (2015 list). Commercial part-number structure is not."],standard:["هذه معايير عامة لكل المصنعين وليست أكوادًا خاصة بـXYG.","These apply to all makers; they are not XYG codes."],brand:["DOT-563 يحدد المصنع، وXYG علامة تجارية، وM رقم موديل الزجاج.","DOT-563 identifies the maker, XYG is the brand, M is the glazing model."]}[page];
  m.innerHTML+=(note?`<p>${T(...note)}</p>`:"")+grid(XYG_DATA.filter(e=>e.cat===page));
 }
}
function search(){const q=$("#q").value.trim().toLowerCase(),c=$("#cat").value,n=Decoder.norm(q);$("#out").innerHTML=grid(XYG_DATA.filter(e=>(!c||e.cat===c)&&(!q||(n&&Decoder.norm(e.code).includes(n))||(e.code+e.ar+e.en).toLowerCase().includes(q))))||UNK}
async function process(c,msg){
 const small=document.createElement("canvas");small.width=240;small.height=240*c.height/c.width;small.getContext("2d").drawImage(c,0,0,small.width,small.height);shot=small.toDataURL("image/jpeg",.6);
 $("#preview").innerHTML=`<img class="shot" src="${c.toDataURL("image/jpeg",.8)}" alt="">`;$("#out").innerHTML="";
 try{msg(T("جارٍ قراءة النص...","Reading text..."));const text=await OCR.read(c,p=>msg(p+"%"));if(!$("#text"))return;$("#text").value=text;msg(T("راجع النص وصحّحه إن لزم ثم أعد التحليل.","Check the text, fix if needed, and decode again."));analyse(text)}
 catch{msg(T("فشل OCR. يلزم اتصال بالإنترنت لتحميل المكتبة. يمكنك كتابة النص يدويًا.","OCR failed. Internet is needed to load it. You can type the text."))}
}
function analyse(text){
 if(!text.trim()){$("#out").textContent=T("لا يوجد نص لتحليله.","No text to decode.");return}
 const r=Decoder.decode(text);$("#out").innerHTML=grid(r.found)+`<div class="grid">${r.unknown.map(unkCard).join("")}</div>`;
 store.set("history",[{date:new Date().toLocaleString(),text:text.trim().slice(0,200)},...store.get("history",[])].slice(0,20));
}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(b.id==="lang"){lang=T("en","ar");store.set("lang",lang);render()}
 else if(d.go){page=d.go;shot="";render()}
 else if(d.ex){$("#preview").innerHTML=`<img class="shot" src="assets/${d.ex}.jpg" alt="">`;$("#out").innerHTML=grid(EXAMPLES[d.ex].map(c=>Decoder.find(c)))}
 else if(d.sym){$("#out").insertAdjacentHTML("afterbegin",grid([Decoder.find(d.sym)]));$("#out").scrollIntoView()}
 else if(d.q){page="search";render();$("#q").value=d.q;search()}
 else if(d.save){const u=store.get("unknown",[]);if(!u.some(x=>x.code===d.save))store.set("unknown",[...u,{code:d.save,note:"",img:shot}]);b.textContent=T("تم الحفظ","Saved")}
 else if(d.del){const u=store.get("unknown",[]);u.splice(+d.del,1);store.set("unknown",u);render()}
 else if("clear" in d){store.set("history",[]);render()}
});
document.addEventListener("change",e=>{const i=e.target.dataset.note;if(i===undefined)return;const u=store.get("unknown",[]);u[i].note=e.target.value;store.set("unknown",u)});
render();
