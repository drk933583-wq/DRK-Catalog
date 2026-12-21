let P={done:{},exams:[],wrong:{},log:[],last:''};
try{Object.assign(P,JSON.parse(localStorage.getItem('stat')))}catch(e){}
const save=()=>{try{localStorage.setItem('stat',JSON.stringify(P))}catch(e){}};
const visit=t=>{P.last=t;P.log=[new Date().toLocaleString('ar')+': '+t,...P.log].slice(0,10);save()};
const miss=i=>{if(i>=0)P.wrong[i]=(P.wrong[i]||0)+1;save()};
