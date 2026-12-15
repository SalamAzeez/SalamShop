(function(){
var K='salamshop_panier',WA='2250797080807',panier=[];
try{panier=JSON.parse(localStorage.getItem(K))||[]}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(panier))}catch(e){}}
function ligne(a){return a.qte+' x '+a.nom+' (taille '+a.taille+', couleur '+a.couleur+') - '+a.prix}
function maj(){
 var n=panier.reduce(function(t,a){return t+a.qte},0);
 document.querySelectorAll('.nb-panier').forEach(function(e){e.textContent=n});
 var l=document.getElementById('liste-panier');if(!l)return;
 l.innerHTML='';
 if(!panier.length){var v=document.createElement('li');v.textContent='Votre panier est vide.';l.appendChild(v)}
 panier.forEach(function(a,i){var li=document.createElement('li');li.textContent=ligne(a)+' ';
  var b=document.createElement('button');b.type='button';b.className='retirer';b.textContent='Retirer';
  b.onclick=function(){panier.splice(i,1);save();maj()};li.appendChild(b);l.appendChild(li)});
 var w=document.getElementById('envoi-panier');
 if(w){w.hidden=!panier.length;w.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Bonjour SalamShop, je souhaite commander :\n'+panier.map(ligne).join('\n'))}
}
function info(f){return{nom:f.dataset.nom,prix:f.querySelector('.prix').textContent.trim(),taille:f.querySelector('.taille').value,couleur:f.querySelector('.couleur').value,qte:1}}
document.querySelectorAll('.carte-art').forEach(function(f){
 if(f.dataset.dispo==='non'){f.classList.add('epuise');f.querySelector('.etat').textContent='Épuisé';f.querySelectorAll('button').forEach(function(b){b.disabled=true})}
 f.querySelector('.ajout').addEventListener('click',function(){
  var a=info(f),ex=panier.find(function(x){return x.nom===a.nom&&x.taille===a.taille&&x.couleur===a.couleur});
  if(ex)ex.qte++;else panier.push(a);save();maj();
  var b=this;b.textContent='Ajouté ✓';setTimeout(function(){b.textContent='Ajouter au panier'},1200)});
 f.querySelector('.cmd').addEventListener('click',function(){
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent('Bonjour SalamShop, je souhaite commander :\n'+ligne(info(f))),'_blank')});
});
var vp=document.getElementById('vider');if(vp)vp.addEventListener('click',function(){panier=[];save();maj()});
var art=document.querySelector('#f [name=art]'),nb=document.querySelector('#f [name=nb]');
if(art&&panier.length){art.value=panier.map(ligne).join('\n');nb.value=panier.reduce(function(t,a){return t+a.qte},0)}
maj();
document.documentElement.classList.add('js');
var els=document.querySelectorAll('.rev');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('vu')});
})();
