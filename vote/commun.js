(function(){
const sky=document.createElement('div');sky.className='sky';sky.setAttribute('aria-hidden','true');
const isl=[[4,18,90],[80,12,120],[62,40,70],[12,62,110],[88,70,80],[40,8,60]];
sky.innerHTML=isl.map(([x,y,w],i)=>`<div class="i" style="left:${x}%;top:${y}%;width:${w}px;height:${w*.6}px;animation-delay:${-i*1.4}s"></div>`).join('')
 +Array.from({length:26},(_,i)=>`<div class="s" style="left:${(i*37)%100}%;top:${(i*53)%100}%;animation-delay:${(i%7)*.4}s"></div>`).join('')
 +'<img class="c" src="img/crist.svg" alt="" style="left:-10px"><img class="c" src="img/crist.svg" alt="" style="right:-10px;transform:scaleX(-1)">';
document.body.prepend(sky);
document.querySelectorAll('.frame').forEach(f=>{f.insertAdjacentHTML('beforeend','<i class="k1"></i><i class="k2"></i>')});
const b=document.getElementById('ip');
if(b)b.addEventListener('click',async()=>{const t=b.querySelector('small');try{await navigator.clipboard.writeText('aspiresmp.mine.fun');t.textContent='Copiée !'}catch(e){t.textContent='Adresse :'}setTimeout(()=>t.textContent="Copier l'IP :",1800)});
})();
