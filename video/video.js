/* Pagina dei video: legge video.json (generato dall'Excel) e lo filtra nel browser. */
(function(){
'use strict';
var T=JSON.parse(document.getElementById('v-testi').textContent),lang=document.documentElement.lang,PASSO=24;
var $=function(id){return document.getElementById(id)};
var base=document.currentScript.src.replace(/video\.js.*$/,'');
function nomi(tipo){try{var d=new Intl.DisplayNames([lang],{type:tipo});return function(c){return d.of(c)||c}}catch(e){return function(c){return c}}}
var nLingua=nomi('language'),nPaese=nomi('region');
function maiu(s){return s.charAt(0).toLocaleUpperCase(lang)+s.slice(1)}
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’`´]/g,"'").toLowerCase()}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function f(s,o){return s.replace(/\{(\w)\}/g,function(m,k){return o[k]})}
function durata(s){var h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=function(n){return(n<10?'0':'')+n};return(h?h+':'+z(m):m)+':'+z(s%60)}
function data(d){var p=d.split('-').map(Number);if(p.length<2)return d;
 return new Intl.DateTimeFormat(lang,p.length>2?{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}:{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(p[0],p[1]-1,p[2]||1)))}
var FASCE=[[0,600,f(T.meno,{a:10})],[600,1800,f(T.tra,{a:10,b:30})],[1800,3600,f(T.tra,{a:30,b:60})],[3600,1e9,f(T.piu,{a:60})]];
var V=[],quanti=PASSO,S={q:'',t:[],l:'',a:'',d:'',f:'',o:''};
var SEL={l:'v-lingua',a:'v-anno',d:'v-durata',f:'v-fonte'};
var prova={
 q:function(v){return norm(S.q).split(/\s+/).every(function(w){return v._x.indexOf(w)>=0})},
 t:function(v){return S.t.every(function(t){return v.g.indexOf(t)>=0})},
 l:function(v){return!S.l||v.l.indexOf(S.l)>=0},
 a:function(v){return!S.a||String(v.a)===S.a},
 d:function(v){if(!S.d)return true;var r=FASCE[S.d];return v.s>=r[0]&&v.s<r[1]},
 f:function(v){return!S.f||v.f===S.f}
};
function filtra(salta){return V.filter(function(v){return Object.keys(prova).every(function(k){return k===salta||prova[k](v)})})}
function conta(lista,fn){var c={};lista.forEach(function(v){fn(v).forEach(function(k){c[k]=(c[k]||0)+1})});return c}
function opzioni(k,fn,nome,ord){
 var c=conta(filtra(k),fn),s=$(SEL[k]);if(S[k]&&!c[S[k]])c[S[k]]=0;
 s.textContent='';s.add(new Option(T.tutti,''));
 Object.keys(c).sort(ord).forEach(function(x){s.add(new Option(nome(x)+' ('+c[x]+')',x))});s.value=S[k];
}
function filtri(){
 var alfa=function(n){return function(a,b){return n(a).localeCompare(n(b),lang)}},id=function(x){return x},L=function(x){return maiu(nLingua(x))};
 opzioni('l',function(v){return v.l},L,alfa(L));
 opzioni('a',function(v){return[v.a]},id,function(a,b){return b-a});
 opzioni('d',function(v){return[FASCE.findIndex(function(r){return v.s>=r[0]&&v.s<r[1]})]},function(x){return FASCE[x][2]},function(a,b){return a-b});
 opzioni('f',function(v){return[v.f]},id,alfa(id));
 var c=conta(filtra(),function(v){return v.g});
 document.querySelectorAll('.v-tag').forEach(function(b){var t=+b.dataset.t,on=S.t.indexOf(t)>=0,n=c[t]||0;b.setAttribute('aria-pressed',on);b.disabled=!n&&!on;b.lastChild.textContent=n});
}
function tag(t){var i=S.t.indexOf(t);if(i<0)S.t.push(t);else S.t.splice(i,1);aggiorna()}
function apri(v){
 var d=$('v-dlg'),fr=el('iframe');
 fr.title=v.t;fr.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';fr.allowFullscreen=true;
 /* YouTube rifiuta il video se la pagina non si identifica */
 fr.referrerPolicy='strict-origin-when-cross-origin';fr.src=v.e+(v.e.indexOf('?')<0?'?':'&')+'autoplay=1';
 $('v-box').replaceChildren(fr);$('v-dt').textContent=v.t;$('v-dt').lang=(v.l[0]||'');
 var a=$('v-da');a.href=v.u;a.textContent=f(T.apri,{p:v.p});d.showModal();
}
function scheda(v){
 var li=el('li'),ph=el(v.e?'button':'a','v-ph'),nome=v.e?T.guarda:f(T.apri,{p:v.p});
 if(v.e){ph.type='button';ph.addEventListener('click',function(){apri(v)})}else{ph.href=v.u;ph.target='_blank';ph.rel='noopener'}
 ph.setAttribute('aria-label',nome+': '+v.t);
 ph.append(el('span','site',v.p));
 if(v.i){var im=el('img');im.loading='lazy';im.alt='';im.referrerPolicy='no-referrer';im.onerror=function(){im.remove()};im.src=v.i;ph.append(im)}
 ph.append(el('span','go'),el('span','dur',durata(v.s)));
 var x=el('div','v-tx'),h=el('h2',null,v.t);if(v.l[0])h.lang=v.l[0];x.append(h);
 x.append(el('p','when',[v.k!=null?T.tipi[v.k]:null,data(v.d)].filter(Boolean).join(' · ')));
 var luogo=[lang==='it'?v.ev:null,v.c&&!(lang==='it'&&v.ev&&v.ev.indexOf(v.c)>=0)?v.c:null,v.n?nPaese(v.n):null].filter(Boolean).join(', ');
 if(luogo)x.append(el('p',null,luogo));
 x.append(el('p',null,T.fonte+': '+v.f));
 if(v.l.length)x.append(el('p',null,T.lingua+': '+v.l.map(nLingua).join(', ')));
 if(v.st)x.append(el('p',null,T.sott+': '+v.st.map(nLingua).join(', ')));
 if(v.z)x.append(el('p','chk',T.dubbio));
 if(v.pt){var p=el('p');v.pt.forEach(function(r,i){if(i)p.append(' · ');var a=el('a',null,f(T.parte,{n:r[0]}));a.href=r[1];a.target='_blank';a.rel='noopener';p.append(a)});x.append(p)}
 var g=el('div','tg');v.g.forEach(function(t){var b=el('button',null,T.tag[t]);b.type='button';b.addEventListener('click',function(){if(S.t.indexOf(t)<0)tag(t);$('v-bar').scrollIntoView()});g.append(b)});
 x.append(g);li.append(ph,x);return li;
}
var ORD={'':function(a,b){return b.d.localeCompare(a.d)},v:function(a,b){return a.d.localeCompare(b.d)},l:function(a,b){return b.s-a.s},c:function(a,b){return a.s-b.s}};
function lista(da){
 var r=filtra().sort(ORD[S.o]),ul=$('v-list');
 if(!da)ul.textContent='';
 r.slice(da||0,quanti).forEach(function(v){ul.append(scheda(v))});
 $('v-n').textContent=r.length?f(new Intl.PluralRules(lang).select(r.length)==='one'?T.uno:T.molti,{n:new Intl.NumberFormat(lang).format(r.length)}):T.niente;
 $('v-more').hidden=r.length<=quanti;
 $('v-azz').hidden=!(S.q||S.t.length||S.l||S.a||S.d||S.f);
}
function aggiorna(){
 quanti=PASSO;filtri();lista();
 var p=new URLSearchParams();Object.keys(S).forEach(function(k){var x=k==='t'?S.t.join('.'):S[k];if(x)p.set(k,x)});
 history.replaceState(null,'',location.pathname+(p.toString()?'?'+p:''));
}
function daUrl(){var p=new URLSearchParams(location.search);
 ['q','l','a','f'].forEach(function(k){S[k]=p.get(k)||''});
 S.d=FASCE[p.get('d')]?p.get('d'):'';S.o=ORD[p.get('o')]?p.get('o'):'';
 S.t=(p.get('t')||'').split('.').filter(function(x){return x&&T.tag[x]}).map(Number);
 $('v-q').value=S.q;$('v-ordina').value=S.o}
fetch(base+'video.json').then(function(r){if(!r.ok)throw Error(r.status);return r.json()}).then(function(j){
 V=j;V.forEach(function(v){v._x=norm([v.t,v.f,v.ev,v.c,v.n&&nPaese(v.n),v.a,v.k!=null&&T.tipi[v.k],v.p].concat(v.g.map(function(t){return T.tag[t]}),v.l.map(nLingua)).filter(Boolean).join(' '))});
 var tot=conta(V,function(v){return v.g});
 T.tag.map(function(n,i){return i}).sort(function(a,b){return tot[b]-tot[a]}).forEach(function(i){var b=el('button','v-tag',T.tag[i]);b.type='button';b.dataset.t=i;b.append(el('small'));b.addEventListener('click',function(){tag(i)});$('v-tags').append(b)});
 daUrl();aggiorna();$('v-app').hidden=false;
 var t;$('v-q').addEventListener('input',function(){clearTimeout(t);var q=this;t=setTimeout(function(){S.q=q.value.trim();aggiorna()},150)});
 Object.keys(SEL).forEach(function(k){$(SEL[k]).addEventListener('change',function(){S[k]=this.value;aggiorna()})});
 $('v-ordina').addEventListener('change',function(){S.o=this.value;aggiorna()});
 $('v-form').addEventListener('submit',function(e){e.preventDefault()});
 $('v-azz').addEventListener('click',function(){S={q:'',t:[],l:'',a:'',d:'',f:'',o:S.o};$('v-q').value='';aggiorna();$('v-q').focus()});
 $('v-piu').addEventListener('click',function(){var da=quanti;quanti+=PASSO;lista(da);var n=$('v-list').children[da];if(n)n.querySelector('.v-ph').focus()});
 $('v-chiudi').addEventListener('click',function(){$('v-dlg').close()});
 $('v-dlg').addEventListener('close',function(){$('v-box').textContent=''});
 $('v-dlg').addEventListener('click',function(e){if(e.target===this)this.close()});
}).catch(function(e){console.error(e);$('v-err').hidden=false});
})();
