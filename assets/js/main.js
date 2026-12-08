var CONFIG={
  checkout:"https://chk.eduzz.com/6W4GYJ660Z",
  guarantee:"",      // texto real da garantia (condições e como pedir reembolso). Vazio = seção oculta
  testimonials:[],   // [{texto:"...", nome:"..."}]. Vazio = seção oculta
  faq:{"Por quanto tempo terei acesso?":"","Existe acompanhamento durante o curso?":""}
};
(function(){
var P='<span class="pend">a confirmar</span>';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
document.querySelectorAll('a.cta').forEach(function(a){if(CONFIG.checkout)a.href=CONFIG.checkout});
if(CONFIG.guarantee){document.getElementById('garantia').hidden=false;document.getElementById('guarText').innerHTML='<p>'+esc(CONFIG.guarantee)+'</p>'}
if(CONFIG.testimonials.length){document.getElementById('depoimentos').hidden=false;document.getElementById('tmList').innerHTML=CONFIG.testimonials.map(function(x){return '<blockquote>“'+esc(x.texto)+'”<cite>'+esc(x.nome)+'</cite></blockquote>'}).join('')}
var S=[['C','Clareza','Onde estou hoje?','Reconheça seu momento atual, identifique inquietações e compreenda quais áreas da sua vida estão pedindo atenção.','<circle cx="100" cy="50" r="22" fill="#C99A60"/><path d="M100 14V4M100 86v10M64 50H54M136 50h10M74 24l-7-7M126 24l7-7"/><path d="M20 108h160M50 118h100" opacity=".6"/>'],
['L','Leitura da própria história','Como cheguei até aqui?','Compreenda as experiências, escolhas e padrões que contribuíram para a construção da sua identidade.','<path d="M100 96C80 84 50 84 30 92V32c20-8 50-8 70 6 20-14 50-14 70-6v60c-20-8-50-8-70 4zM100 38v58"/><path d="M100 38C100 22 120 22 120 10" stroke-dasharray="2 5"/>'],
['A','Alinhamento de valores','O que realmente importa para mim?','Reconheça seus valores e reflita sobre a coerência entre aquilo em que acredita e aquilo que vive.','<circle cx="100" cy="60" r="50"/><path d="M100 18l12 42-12 42-12-42z"/><path d="M100 60l12-42-12-4-12 4z" fill="#C99A60"/>'],
['R','Reconstrução da identidade','Quem escolho ser nesta fase da minha vida?','Compreenda quem você é para além das expectativas e dos papéis que aprendeu a desempenhar.','<ellipse cx="100" cy="60" rx="46" ry="56"/><circle cx="100" cy="46" r="16"/><path d="M68 100c8-26 56-26 64 0"/><path d="M20 20l20 14M180 20l-20 14" stroke-dasharray="2 5"/>'],
['A','Ação intencional','Qual é o meu próximo passo?','Transforme reflexão e consciência em escolhas concretas, possíveis e coerentes com seus valores.','<path d="M20 108h40V82h40V56h40V30h40"/><circle cx="160" cy="16" r="6" fill="#C99A60"/><path d="M80 44l28-26M108 18l-16 2M108 18l-2 16"/>']];
document.getElementById('steps').innerHTML=S.map(function(x,i){return '<article class="st5"><svg viewBox="0 0 200 124" aria-hidden="true">'+x[4]+'</svg><em>ETAPA 0'+(i+1)+'</em><b>'+x[0]+'</b><h3>'+x[1]+'</h3><p class="q">'+x[2]+'</p><p>'+x[3]+'</p></article>'}).join('');
var base={"O que é o Método C.L.A.R.A.?":"Uma jornada estruturada para compreender sua história, reconhecer sua identidade e transformar clareza em ação, em cinco etapas: Clareza, Leitura da própria história, Alinhamento de valores, Reconstrução da identidade e Ação intencional.",
"Para quem o curso foi desenvolvido?":"Para mulheres, prioritariamente acima dos 35 anos, que construíram uma trajetória pessoal, familiar ou profissional e desejam viver a próxima fase com mais intenção.",
"Como funcionam as aulas?":"O conteúdo completo é gravado em Full HD e vem acompanhado de materiais em PDF.",
"Quais são as formas de pagamento?":"O investimento é de R$ 37,90 à vista (de R$ 97), com parcelamento em até 12x.",
"Como funciona a garantia?":"O curso tem garantia de 7 dias.",
"Como receberei meu acesso?":"O acesso é imediato e inclui os novos bônus."};
var order=["O que é o Método C.L.A.R.A.?","Para quem o curso foi desenvolvido?","Preciso ter experiência com autoconhecimento?","Como funcionam as aulas?","Por quanto tempo terei acesso?","Preciso estar passando por uma grande mudança de vida?","Existe acompanhamento durante o curso?","Quais são as formas de pagamento?","Como funciona a garantia?","Como receberei meu acesso?"];
document.getElementById('faqList').innerHTML=order.map(function(q){var a=base[q]||CONFIG.faq[q]||'';return '<details><summary>'+esc(q)+'</summary><p>'+(a?esc(a):P+' Resposta a ser confirmada por Honorinda.')+'</p></details>'}).join('');
var px=document.querySelectorAll('[data-px]');
if(px.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var tk=0;
var pf=function(){tk=0;var H=innerHeight;px.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<-150||r.top>H+150)return;var d=(r.top+r.height/2-H/2)*parseFloat(e.getAttribute('data-px'));e.style.transform='translate3d(0,'+d.toFixed(1)+'px,0)'})};
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(pf)},{passive:true});addEventListener('resize',pf);pf()}
var s=document.getElementById('sticky'),h=document.querySelector('.hero'),o=document.getElementById('oferta'),v={h:true,o:false};
function u(){s.classList.toggle('on',!v.h&&!v.o)}
if('IntersectionObserver' in window){
 new IntersectionObserver(function(e){v.h=e[0].isIntersecting;u()},{threshold:.15}).observe(h);
 new IntersectionObserver(function(e){v.o=e[0].isIntersecting;u()},{threshold:.1}).observe(o);
}
})();
