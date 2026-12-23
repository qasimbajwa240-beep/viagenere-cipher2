function run(dir){
  const out=document.getElementById('out');
  const text=document.getElementById('text').value;
  const key=document.getElementById('key').value.trim().toUpperCase();
  if(!/^[A-Z]+$/.test(key)){out.textContent='Enter a key using letters A–Z only, without spaces.';return;}
  let i=0;
  const rows=['In  Key  Shift  Out'];
  out.textContent=text.replace(/[a-z]/gi,ch=>{
    const base=ch<='Z'?65:97;
    const shift=key.charCodeAt(i++%key.length)-65;
    const res=String.fromCharCode((ch.charCodeAt(0)-base+dir*shift+26)%26+base);
    if(rows.length<=30)rows.push(ch+'   '+String.fromCharCode(65+shift)+'    '+String(shift).padEnd(7)+res);
    return res;
  });
  document.getElementById('steps').textContent=rows.join('\n');
}
function analyse(){
  const c=document.getElementById('text').value.toUpperCase().replace(/[^A-Z]/g,'');
  const box=document.getElementById('iocOut');
  if(c.length<200){box.textContent='Need at least 200 letters.';return;}
  const lines=[];
  for(let n=1;n<=12;n++){
    let total=0;
    for(let k=0;k<n;k++){
      const f={};let len=0;
      for(let j=k;j<c.length;j+=n){f[c[j]]=(f[c[j]]||0)+1;len++;}
      total+=Object.values(f).reduce((a,v)=>a+v*(v-1),0)/(len*(len-1));
    }
    lines.push('Key length '+n+': '+(total/n).toFixed(3));
  }
  box.textContent=lines.join('\n');
}
document.getElementById('ioc').onclick=analyse;
document.getElementById('enc').onclick=()=>run(1);
document.getElementById('dec').onclick=()=>run(-1);
