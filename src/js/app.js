const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const wish=$('#wish'), count=$('#count'), invoke=$('#invoke'), progress=$('#progress'), modal=$('#modal'), app=$('#app'), flash=$('#flash');
let holdTimer=null, holdStart=0;
let active=JSON.parse(localStorage.getItem('veil.active')||'null');
let history=JSON.parse(localStorage.getItem('veil.history')||'[]');
function go(id){$$('.screen').forEach(x=>x.classList.toggle('active',x.id===id));$$('.nav button').forEach(x=>x.classList.toggle('active',x.dataset.screen===id));if(id==='archiveScreen')renderArchive()}
$$('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.screen));
wish.addEventListener('input',()=>count.textContent=wish.value.length);
function holdStartFn(e){if(!wish.value.trim()){wish.focus();return}e.preventDefault();holdStart=performance.now();clearInterval(holdTimer);holdTimer=setInterval(()=>{const p=Math.min(1,(performance.now()-holdStart)/1450);progress.style.width=(p*100)+'%';if(p>=1){clearInterval(holdTimer);progress.style.width='0';modal.classList.add('show')}},16)}
function holdEnd(){clearInterval(holdTimer);progress.style.width='0'}
invoke.addEventListener('pointerdown',holdStartFn);['pointerup','pointerleave','pointercancel'].forEach(x=>invoke.addEventListener(x,holdEnd));
$('#accept').onclick=()=>{const now=Date.now();active={text:wish.value.trim(),created:now,end:now+86400000};localStorage.setItem('veil.active',JSON.stringify(active));history.unshift(active);history=history.slice(0,12);localStorage.setItem('veil.history',JSON.stringify(history));wish.value='';count.textContent='0';modal.classList.remove('show');activate();app.classList.add('glitch');flash.classList.add('on');setTimeout(()=>{app.classList.remove('glitch');flash.classList.remove('on')},500);go('cycleScreen')};
function activate(){if(!active)return;$('#state').textContent='ACTIVE';$('#sealedWish').textContent='“'+active.text+'”';document.body.classList.add('haunted')}
function tick(){if(!active)return;let left=Math.max(0,active.end-Date.now());let h=Math.floor(left/3600000),m=Math.floor(left%3600000/60000),s=Math.floor(left%60000/1000);$('#timer').textContent=[h,m,s].map(v=>String(v).padStart(2,'0')).join(':');const elapsed=Date.now()-active.created;if(elapsed>45000)$('#echo').textContent='A faint return signal passed through the interface.';if(elapsed>5*60000)$('#echo').textContent='The room remembers that a wish was submitted.';if(left===0){$('#state').textContent='COMPLETE';$('#echo').textContent='The fictional cycle has ended.';document.body.classList.remove('haunted')}}
function esc(s){return s.replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function renderArchive(){const a=$('#archive');if(!history.length){a.innerHTML='<div class="item"><div class="num">00</div><div><b>No records yet</b><span>Your first sealed wish will appear here.</span></div><div class="arrow">›</div></div>';return}a.innerHTML=history.map((x,i)=>`<div class="item"><div class="num">${String(i+1).padStart(2,'0')}</div><div><b>${esc(x.text)}</b><span>${new Date(x.created).toLocaleString()} · 24H CYCLE</span></div><div class="arrow">›</div></div>`).join('')}
if(active){activate();tick()} renderArchive(); setInterval(tick,1000);
setInterval(()=>{if(active&&Date.now()<active.end&&Math.random()>.78){app.classList.add('glitch');setTimeout(()=>app.classList.remove('glitch'),210)}},12000);
