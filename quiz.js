const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const num=s=>{s=String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').replace('−','-').trim();let [a,b]=s.split('/');return s?(b?a/b:+a):NaN};
const near=(s,a)=>Math.abs(num(s)-a)<=.006;
function calc(i){let [q,a,s]=LAWS[i][8]();return{q,a,sol:LAWS[i][2]+' ← '+s+' = '+F(a),law:i,n:1}}
function build(ch){const ok=c=>ch<0||c==ch,ids=mix(LAWS.map((l,i)=>i).filter(i=>ok(LAWS[i][1])));
 let t=mix(TF.filter(x=>ok(x[0]))).slice(0,6).map(x=>({q:x[2],o:['صح','خطأ'],a:x[3]?'صح':'خطأ',sol:`المراجعة، صح/خطأ رقم ${x[1]}. ${x[4]||''}`,law:-1,ch:x[0]}));
 let m=mix(MCQ.filter(x=>ok(x[0]))).slice(0,5).map(x=>{let o=x[3].split('|');return{q:x[2],a:o[0],o:mix(o),sol:'المراجعة، اختيار رقم '+x[1],law:-1,ch:x[0]}});
 let w=ids.slice(0,3).map(i=>({q:'ما القانون المناسب؟ '+LAWS[i][8]()[0],a:LAWS[i][0],o:mix([LAWS[i][0],...mix(LAWS.map(l=>l[0]).filter((n,j)=>j!=i&&LAWS[j][2]!=LAWS[i][2]&&LAWS[j][8]!=LAWS[i][8])).slice(0,3)]),sol:LAWS[i][4]+' — '+LAWS[i][2],law:i}));
 return mix([...t,...m,...ids.slice(0,6).map(calc),...w])}
