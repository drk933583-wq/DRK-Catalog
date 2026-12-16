// OCR يستخرج النص فقط؛ المعنى يأتي من data.js
const OCR={
load(){return window.Tesseract?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";s.onload=ok;s.onerror=()=>{s.remove();no(new Error("network"))};document.head.append(s)})},
async read(canvas,progress){await this.load();const r=await Tesseract.recognize(canvas,"eng",{logger:m=>m.status==="recognizing text"&&progress(Math.round(m.progress*100))});return r.data.text}
};
