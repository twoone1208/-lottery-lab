// 共用核驗卡片：只呈現傳入的運算證據，不更動算法或命中規則。
(function(root){
 'use strict';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pad=n=>String(n).padStart(2,'0');
 function balls(numbers,marks,color){return '<div class="located-balls">'+(numbers||[]).map((n,i)=>'<span'+(marks?.(n,i)?' style="background:'+color+'"':'')+'>'+esc(pad(n))+'</span>').join('')+'</div>';}
 function render(e){
  const locator=(n,i)=>(n===e.a&&(!e.position||i===e.position-1))||(e.b!=null&&n===e.b);
  const label=e.a==null?'':pad(e.a)+(e.position?'・順'+e.position:'・不限順位')+(e.b!=null?'＋'+pad(e.b)+' 同開':'');
  return '<article class="located-evidence"><strong>'+(e.hit==null?'待核驗':e.hit?'🟡 命中':'❌ 未中')+'</strong>'+
   '<div>定位 '+esc(e.sourceDate)+' · '+esc(label)+'</div>'+balls(e.sourceNumbers,locator,'#087e8b')+
   (e.baseNumbers?'<div>準期 '+esc(e.baseDate)+' · 公式取碼：順'+esc(e.p+1)+'（'+esc(pad(e.baseNumbers[e.p]))+'）</div>'+balls(e.baseNumbers,(_,i)=>i===e.p,'#9c5600'):'')+
   '<div>目標 '+esc(e.targetDate)+'</div>'+balls(e.opened,n=>(e.outputs||[]).includes(n),'#be1536')+
   (e.calculation?'<div>'+esc(e.calculation)+'</div>':'')+'</article>';
 }
 root.EvidenceCards={render};
})(globalThis);
