const $=s=>document.querySelector(s),st=$('.strip'),n=st.children.length,ct=$('.nav span'),at=()=>Math.round(st.scrollLeft/st.clientWidth);
st.addEventListener('scroll',()=>{ct.textContent=Math.min(n,at()+1)+' / '+n},{passive:true});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.cmd){let ok=true;try{await navigator.clipboard.writeText(b.dataset.cmd)}catch{ok=false}const i=b.querySelector('i');i.textContent=ok?'Copied':'Hold to copy';setTimeout(()=>i.textContent='Copy',1600);return}
 if(b.dataset.go)return st.scrollTo({left:(at()+ +b.dataset.go)*st.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 const pre=b.closest('.box').querySelector('pre'),t=pre.textContent,was=b.textContent;
 if(b.dataset.save){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'application/octet-stream'}));a.href=u;a.download=b.dataset.save;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);return}
 let ok=true;try{await navigator.clipboard.writeText(t)}catch{const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);ok=document.execCommand('copy')}
 b.textContent=ok?'Copied':'Press copy';setTimeout(()=>b.textContent=was,1600)});
for(const d of document.querySelectorAll('[data-ck]')){const k='ticks-'+d.dataset.ck,c=[...d.querySelectorAll('input')];try{const v=JSON.parse(localStorage.getItem(k))||[];c.forEach((x,i)=>x.checked=!!v[i])}catch{}d.addEventListener('change',()=>{try{localStorage.setItem(k,JSON.stringify(c.map(x=>x.checked)))}catch{}})}