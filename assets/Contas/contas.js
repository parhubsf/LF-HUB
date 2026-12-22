'use strict';
function mountSection(id) {
  const host = document.getElementById(id);
  if (!host.shadowRoot) {
    const template = host.querySelector("template");
    host.attachShadow({ mode:"open" }).append(template.content.cloneNode(true));
    template.remove();
  }
  return [host, host.shadowRoot];
}
function jump(id) {
  const target = document.getElementById(id);
  target.focus({ preventScroll:true });
  target.scrollIntoView({ block:"start" });
}
const contact = () => location.assign('contato.html');
(function init0(host, root) {
let inView=true;

const q=s=>root.querySelector(s);

const art=q('.art'),base=art.innerHTML;
let version=1,front=1,busy=false,timer,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
let layers=[];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function pose(i,x,angle,size,y){
 const sign=i?1:-1;
 layers[i].style.transform='translate('+sign*x+'%,'+y+'%)';
 layers[i].firstChild.style.transform='rotate('+sign*angle+'deg) scale('+size+')';
}
function draw(t){
 const [x,angle]=[[18,8],[20,4],[16.5,11]][version-1];
 const spread=Math.sin(Math.PI*t)**2;
 const u=(1-Math.cos(t*Math.PI))/2;
 for(let i=0;i<2;i++){
 const near=i===front?1-u:u;
 layers[i].style.zIndex=(t<.5?i===front:i!==front)?'3':'1';
 pose(i,x+(24-x)*spread,angle*(1-spread)+1.5*spread,.915+.085*near-.035*spread,(near-.5)*5);
 }
}
let firstSwap=true;function schedule(){clearTimeout(timer);if(inView&&!document.hidden&&!paused&&!busy)timer=setTimeout(swap,firstSwap?1500:3000)}
function swap(){
 if(busy)return;clearTimeout(timer);firstSwap=false;busy=true;
 const start=performance.now();
 function frame(now){
 const t=reduced.matches?1:Math.max(0,Math.min(1,(now-start)/1550));
 draw(t);
 if(t<1)requestAnimationFrame(frame);else{front=1-front;busy=false;draw(0);schedule()}
 }
 requestAnimationFrame(frame)
}
function render(v){
 version=v;art.className='art v'+v;art.innerHTML=base;
 root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===v)));
 layers=[...art.querySelectorAll('.phone')].map((p,i)=>{
 const el=document.createElement('div');el.className='layer';p.before(el);el.append(p);
 p.onclick=swap;p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label',(i?'Conta Escrow':'Conta de Livre Movimentação')+' — alternar destaque');p.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();swap()}};
 const bars=i?[30,55,45,60,75,51,64,86,70,96]:[45,35,56,38,69,54,85,64,79,98];
 if(v!==2)p.querySelector('.balance').insertAdjacentHTML('afterend','<div aria-hidden="true" class="graph">'+bars.map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>');
 else p.querySelector('.balance').style.paddingBlock='4cqw';
 return el;
 });
 draw(0);schedule()
}
render(1);
q('#solutions').onclick=()=>jump('modalidades')
q('#contact').onclick=contact
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',()=>{paused=reduced.matches;schedule()});
new IntersectionObserver(([e])=>{inView=e.isIntersecting;schedule()}).observe(host)
})(...mountSection("inicio"));

(function init1(host, root) {
const q=x=>root.querySelector(x);
const data=[['Conta de Livre Movimentação','Autonomia para o dia a dia.','Realize pagamentos, transferências e cobranças com praticidade, mantendo o controle das suas movimentações financeiras.','Disponível para pessoas físicas e jurídicas, com acesso pelo aplicativo e pelo computador. Permite usar Pix e TED, emitir boletos e definir permissões de acesso.'],['Conta Escrow','Controle para operações específicas.','Acompanhe recursos vinculados a operações financeiras, com movimentações realizadas conforme as condições previamente estabelecidas entre as partes.','Na antecipação de recebíveis, a empresa pode consultar saldos e extratos. A liberação dos recursos segue o contrato e geralmente cabe à instituição que concede a operação.']];
const stage=q('#stage');
function copy(i,full=true){const d=data[i];return (full?'<h2>'+d[0]+'</h2>':'')+'<h3>'+d[1]+'</h3><p>'+d[2]+'</p><button class="cta" data-info="'+i+'">Conheça a modalidade <span>→</span></button>'}
const mark='<span class="emblem">⇄</span><i class="lock"></i>';
const scenes=[
'<div class="plate brass cardback"></div><div class="plate cardface"><i class="chip"></i><small>••••　••••</small>'+mark+'</div>',
'<div class="stack"><div class="rail"></div><div class="rail end"></div><div class="plate" style="--offset:32%;--closed:13%"></div><div class="plate middle" style="--offset:0%;--closed:0%"></div><div class="plate upper" style="--offset:-32%;--closed:-13%"><div>'+mark+'</div></div></div>',
'<div class="wallet" style="position:absolute;inset:0"><div class="plate back"></div><div class="plate brass insert"><i class="chip"></i></div><div class="plate receipt"></div><div class="plate pocket">'+mark+'</div><div class="strap"></div></div>'];
let current=0;
function select(i){current=i;stage.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));q('.visual').classList.toggle('linked',i===1);q('#detail').innerHTML='<div class="fade">'+copy(i)+'</div>'}
function render(v){root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
stage.innerHTML='<div class="C fade"><div class="visual" aria-hidden="true"><div class="scene">'+scenes[Number(v)-1]+'</div></div><div class="content"><div class="tabs"><button data-choice="0">Livre Movimentação</button><button data-choice="1">Escrow</button></div><div id="detail" aria-live="polite"></div></div></div>';select(current)}
stage.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.choice!=null)manual(+d.choice);if(d.info!=null){jump(Number(d.info)===0?'livre':'escrow')}};
render('2');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motion.matches,timer,visible=false,first=true;
function schedule(delay=first?1500:5550){
 clearTimeout(timer);
 if(paused||!visible||document.hidden)return;
 timer=setTimeout(()=>{if(q('#detail').contains(root.activeElement)){schedule();return}
 first=false;select(1-current);schedule()},delay);
}
function manual(i){first=false;select(i);schedule(8000)}
function update(){stage.classList.toggle('stop',paused);q('#detail').setAttribute('aria-live',paused?'polite':'off');schedule()}
document.addEventListener('visibilitychange',()=>schedule());
motion.addEventListener('change',e=>{paused=e.matches;update()});
if('IntersectionObserver' in window){new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.25;schedule()},{threshold:[0,.25]}).observe(stage)}else visible=true;
update();
})(...mountSection("modalidades"));

(function init2(host, root) {
let inView=false;

const q=s=>root.querySelector(s)
const data=[
['Pix e TED','M2 7h19l-5-5M22 17H3l5 5','Transferir','Escolha como enviar',['Pix','TED','Histórico'],'Envie valores por Pix ou TED e acompanhe as transferências pelo extrato.'],
['Boletos','M3 4v16M7 4v13M10 4v16M15 4v16M17 4v13M21 4v16','Boletos','Cobranças e pagamentos',['Emitir boleto','Pagar boleto','Consultar cobranças'],'Emita boletos para cobrar seus clientes e pague contas pelo aplicativo ou computador.'],
['Gestão de acessos','M12 2l9 4v6q-1 6-9 10Q4 18 3 12V6z M8 12l3 3 5-6','Equipe','Permissões de acesso',['Usuários','Perfis de acesso','Cadastrar usuário'],'Na conta da empresa, cadastre usuários e defina quais funções cada pessoa pode acessar.'],
['Saldo e extrato','M3 3h18v18H3z M7 16v-4M12 16V7M17 16V9','Extrato','Saldo disponível',['Pix recebido','Boleto pago','TED enviada'],'Consulte o saldo e confira as entradas e saídas da conta pelo celular ou computador.']]

let current=-1,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const motion=matchMedia('(prefers-reduced-motion: reduce)'), tabs=q('.tabs')
let progress
function schedule(ms){
 clearTimeout(timer)
 if(progress)progress.cancel()
 if(paused||!inView||document.hidden)return
 progress=tabs.children[current].querySelector('i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,fill:'forwards'})
 timer=setTimeout(()=>show((current+1)%4,false),ms)
}
function show(i,manual){
 const changed=i!==current, first=current<0
 current=i
 Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 root.querySelectorAll('aside div').forEach((x,j)=>x.classList.toggle('on',i===j))
 if(changed){
 let [name,,label,subtitle,rows,note]=data[i]
 q('.note').textContent=note
 const panel=q('.panel'), next=panel.cloneNode(false)
 const info=['Nova transferência','Nova cobrança','Gestão de acessos','R$ •••••']
 const details=[['Chave Pix','Dados bancários','Ver extrato'],['Criar','Código de barras','Ver todas'],['Gerenciar','Consultar','Adicionar'],['+ R$ 850,00','− R$ 240,00','− R$ 120,00']]
 next.innerHTML='<div class="top"><b>'+label+'</b><span>●　 Demonstração</span></div><div class="box">'+subtitle+'<b>'+info[i]+'</b></div>'+rows.map((x,j)=>'<div class="row"><span>'+x+'</span><span>'+details[i][j]+'</span></div>').join('')
 panel.replaceWith(next)
 if(!first&&!motion.matches){
 next.animate([{opacity:0,transform:'translateX(6%)'},{opacity:1,transform:'none'}],{duration:800,easing:'cubic-bezier(.2,.7,.2,1)'})
 panel.getAnimations().forEach(a=>a.cancel())
 panel.className='old';next.before(panel)
 const fade=panel.animate([{opacity:1},{opacity:0,transform:'translateX(-5%)'}],{duration:390,fill:'forwards'})
 fade.onfinish=()=>panel.remove()
 q('.note').animate([{opacity:.15},{opacity:1}],{duration:400})
 }
 }
 schedule((manual?8000:4000)+(!first&&changed&&!motion.matches?800:0))
}
data.forEach(([name,path],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+path+'"/></svg>'+name+'<i></i>'
 tabs.append(b)
 q('aside').insertAdjacentHTML('beforeend','<div>'+name+'</div>')
 b.onclick=()=>show(i,true)
})
show(0,false)
motion.addEventListener('change',()=>{paused=motion.matches;schedule(4000)});
document.addEventListener('visibilitychange',()=>schedule(4000));


new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView){schedule(4000)}else{clearTimeout(timer);progress?.cancel()}},{threshold:0}).observe(host)
})(...mountSection("livre"));

(function init3(host, root) {
let inView=false;

const q=s=>root.querySelector(s),svg=q('svg'),motion=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:800px)')
const steps=[
['Entrada dos recursos','Os pagamentos dos recebíveis antecipados entram na Conta Escrow da empresa.','M0-16V7M-9-2 0 7 9-2M-15 6V15H15V6'],
['Vínculo com a operação','Os valores ficam vinculados à operação de antecipação. A empresa acompanha os lançamentos pelo extrato.','M-10-3V-7a10 10 0 0 1 20 0V-3M-14-3H14V16H-14Z M0 4v5'],
['Verificação das condições','A instituição que concedeu a antecipação verifica os pagamentos e as condições previstas no contrato.','M-16 0-5 11 16-12'],
['Liberação dos valores','Em geral, a instituição que concedeu a operação autoriza a liberação. Após a liquidação, o saldo restante pode ser transferido para a Conta de Livre Movimentação.','M-14 14 13-13M-6-13H13V6']]
let n=0,paused=motion.matches,timer,bar
const use=(id,x,y,k)=>'<use href="#'+id+'" transform="translate('+x+' '+y+') scale('+k+')"/>'
function draw(){
const points=[[52,174],[174,84],[346,84],[468,174]]
const path='M52 174Q260 -43 468 174'
let out='<path d="'+path+'" stroke="#bca47b" stroke-width="2" stroke-dasharray="4 6" fill="none"/>'
out+='<g filter="url(#shadow)">'+use('plate',260,293,1)+use('plate',260,265,1)+use('plate',260,236,1)+'</g>'
points.forEach(([x,y],j)=>{
let active=j===n,k=1
out+='<g class="node" role="button" aria-label="'+steps[j][0]+'" tabindex="0" transform="translate('+x+' '+y+')">'+'<g transform="scale('+k+')"><circle r="34" fill="'+(active?'url(#dark)':'white')+'" stroke="'+(active?'#c99a4d':'#d7c6a9')+'" stroke-width="'+(active?3:1)+'" filter="url(#shadow)"/><path d="'+steps[j][2]+'" fill="none" stroke="'+(active?'#ffdb90':'#173958')+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>'
})
const focus=[...svg.querySelectorAll('.node')].indexOf(root.activeElement)
q('#scene').innerHTML=out
q('#bow').setAttribute('transform',n===3?'translate(0 -5) rotate(-23 -36 0)':'translate(0 0)')
const nodes=svg.querySelectorAll('.node')
nodes.forEach((el,j)=>{el.onclick=()=>show(j,true);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show(j,true)}}})
if(focus>=0)nodes[focus].focus({preventScroll:true})
if(!motion.matches)nodes[n].animate([{opacity:.35},{opacity:1}],{duration:650})
}
function show(j,manual=false){
n=j;clearTimeout(timer);bar?.cancel()
const buttons=[...q('.steps').children]
buttons.forEach((el,k)=>el.setAttribute('aria-pressed',k===n))
q('#detail').textContent=steps[n][1]
draw()
if(!paused&&inView&&!document.hidden){const ms=manual?9000:6000
bar=buttons[n].querySelector('i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,fill:'forwards'})
timer=setTimeout(()=>show((n+1)%4),ms)}
}
steps.forEach(([label],j)=>{const el=document.createElement('button');el.innerHTML='<i></i><span>0'+(j+1)+'</span>'+label;el.onclick=()=>show(j,true);q('.steps').append(el)})
motion.addEventListener('change',()=>{paused=motion.matches;show(n)});
document.addEventListener('visibilitychange',()=>show(n));
show(0)

new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView){show(n)}else{clearTimeout(timer);bar?.cancel()}},{threshold:0}).observe(host)
})(...mountSection("escrow"));

(function init4(host, root) {
const main=root.querySelector('main');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motion.matches,visible=false;
function update(){main.classList.toggle('still',paused||!visible||document.hidden);}
motion.addEventListener('change',()=>{paused=motion.matches;update()});
document.addEventListener('visibilitychange',update);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(host);
update();
})(...mountSection("conexao"));

(function init5(host, root) {
const main=root.querySelector('main'),phone=root.querySelector('#phone')
function replay(){main.classList.remove('animar');void main.offsetWidth;main.classList.add('animar')}
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){replay();o.disconnect()}},{threshold:.15}).observe(host)
})(...mountSection("intermediacao"));

(function init6(host, root) {
const buttons=root.querySelectorAll('button')
buttons.forEach(b=>b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')==='true'
 b.setAttribute('aria-expanded',String(!open))
 root.getElementById(b.getAttribute('aria-controls')).setAttribute('aria-hidden',String(open))
})
})(...mountSection("duvidas"));

(function init7(host, root) {
root.querySelector('#contact').onclick=contact
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){root.querySelector('section').classList.add('run');o.disconnect()}},{threshold:.18}).observe(host)
})(...mountSection("contato"));
