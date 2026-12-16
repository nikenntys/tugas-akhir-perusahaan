let CFG,dq=1;
const shell=`<div class="ov" id="ov" data-act="close"></div><aside class="dr" id="dr"><div class="dh"><h3 id="dtt"></h3><button class="ic" data-act="close" aria-label="Close"><svg class="sv" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="its" id="its"></div><div class="tot" id="tot"></div></aside><div class="toast" id="toast"></div>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._);t._=setTimeout(()=>t.classList.remove('on'),2200)};
const sh=(eb,h,l)=>`<div class="sh"><div><span class="eb">${eb}</span><h2>${h}</h2></div>${l||''}</div>`;
const card=p=>`<article class="card rv"><a class="th" href="produk.html?id=${p.id}">${p.b?`<span class="bd">${X(BD[p.b])}</span>`:''}${art(p.t)}</a><button class="ht${wish.includes(p.id)?' on':''}" data-w="${p.id}" aria-label="Favorite">${HT}</button><div class="inf"><small>${X(CT[p.c])}</small><h3><a href="produk.html?id=${p.id}">${p.n}</a></h3><div class="rw"><span class="pr">${rp(p.p)}</span><button class="ad" data-a="${p.id}">+ ${T('Keranjang','Add')}</button></div></div></article>`;
const acard=a=>`<a class="ac rv" href="artikel.html?id=${a.id}"><div class="im">${art(a.a)}</div><span class="mt">${X(a.tag)} · ${a.dt}</span><h3>${X(a.t)}</h3><p>${X(a.e)}</p></a>`;
function hdr(a){const n=[['koleksi',T('Koleksi','Collection')],['jurnal',T('Jurnal','Journal')],['tentang',T('Tentang','About')],['kontak',T('Kontak','Contact')]];
const lg=lang==='id'?'<b>ID</b> / EN':'ID / <b>EN</b>',ti=theme==='dark'?SUN:MOON,cc=Object.values(cart).reduce((x,y)=>x+y,0);
const ctl=`<button class="pill" data-act="lang">${lg}</button><button class="ic" data-act="theme" aria-label="Theme"><span class="ti">${ti}</span></button>`;
return `<div class="w nav"><a class="logo" href="index.html">MAISON <b>AURELLE</b></a><nav class="nv" id="nv">${n.map(([k,l])=>`<a href="${k}.html" class="${a===k?'on':''}">${l}</a>`).join('')}<div class="nt">${ctl}</div></nav><div class="tools"><span class="dt">${ctl}</span><a class="ic" href="koleksi.html?cat=fav" aria-label="Favorite">${HT}<i id="wc">${wish.length}</i></a><button class="ic" data-act="cart" aria-label="Cart">${BAG}<i id="cc">${cc}</i></button><button class="ic" id="bg" data-act="menu" aria-label="Menu">${MENU}</button></div></div>`}
function foot(){return `<footer><div class="w fg"><div><div class="logo">MAISON <b>AURELLE</b></div><p style="margin-top:14px;max-width:320px">${T('Furnitur mewah buatan tangan dari Jepara, Indonesia.','Luxury handcrafted furniture from Jepara, Indonesia.')}</p></div><div><h4>${T('Jelajahi','Explore')}</h4><a href="koleksi.html">${T('Koleksi','Collection')}</a><a href="jurnal.html">${T('Jurnal','Journal')}</a><a href="tentang.html">${T('Tentang','About')}</a><a href="kontak.html">${T('Kontak','Contact')}</a></div><div><h4>${T('Kategori','Categories')}</h4>${Object.keys(CT).slice(0,4).map(k=>`<a href="koleksi.html?cat=${k}">${X(CT[k])}</a>`).join('')}</div><div><h4>${T('Kontak','Contact')}</h4><a>Jl. Ahmad Yani No. 88, Malang</a><a>+62 812 3456 7890</a><a>studio@maisonaurelle.id</a></div></div><div class="w cp">© 2026 Maison Aurelle. ${T('Seluruh hak dilindungi.','All rights reserved.')}</div></footer>`}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('show');io.unobserve(x.target)}}),{threshold:.08});
const obs=()=>document.querySelectorAll('.rv:not(.show)').forEach(e=>io.observe(e));
function show(){$('#hd').innerHTML=hdr(CFG.nav||'');$('#app').innerHTML=`<div class="pg">${CFG.render()}</div>`+foot();
document.documentElement.lang=lang;document.title=X(CFG.title)+' — Maison Aurelle';$('#dtt').textContent=T('Keranjang','Cart');CFG.after&&CFG.after();obs()}
function mount(c){CFG=c;document.body.insertAdjacentHTML('beforeend',shell);setTheme(theme);show()}
function badges(){const a=$('#wc'),b=$('#cc');if(a)a.textContent=wish.length;if(b)b.textContent=Object.values(cart).reduce((x,y)=>x+y,0)}
function addC(id,n){cart[id]=(cart[id]||0)+n;sv('ma_cart',cart);badges();toast(T('Masuk keranjang ✦','Added to cart ✦'))}
function drawer(){const ids=Object.keys(cart);$('#dtt').textContent=T('Keranjang','Cart');
$('#its').innerHTML=ids.length?ids.map(i=>{const p=P.find(x=>x.id==i);return `<div class="it"><div class="t">${art(p.t)}</div><div><h4>${p.n}</h4><small>${rp(p.p)}</small><br><div class="q"><button data-cm="${i}">−</button><span>${cart[i]}</span><button data-cp="${i}">+</button></div></div><button data-cr="${i}" aria-label="Remove">✕</button></div>`}).join(''):`<p class="emp">${T('Keranjang masih kosong.','Your cart is empty.')}</p>`;
const tot=ids.reduce((s,i)=>s+P.find(x=>x.id==i).p*cart[i],0);
$('#tot').innerHTML=ids.length?`<div class="rw"><span>Total</span><b class="pr">${rp(tot)}</b></div><button class="btn" data-act="co">${T('Pesan via WhatsApp','Order via WhatsApp')}</button>`:'';
$('#dr').classList.add('on');$('#ov').classList.add('on')}
function closeAll(){$('#dr').classList.remove('on');$('#ov').classList.remove('on')}
function setTheme(t){theme=t;document.documentElement.dataset.theme=t;sv('ma_theme',t);document.querySelectorAll('.ti').forEach(e=>e.innerHTML=t==='dark'?SUN:MOON)}
document.addEventListener('click',e=>{const g=s=>e.target.closest(s);let b;
if(b=g('[data-act]')){const a=b.dataset.act;
if(a==='theme')setTheme(theme==='dark'?'light':'dark');
else if(a==='lang'){lang=lang==='id'?'en':'id';sv('ma_lang',lang);show();if($('#dr').classList.contains('on'))drawer()}
else if(a==='menu')$('#nv').classList.toggle('on');
else if(a==='cart')drawer();else if(a==='close')closeAll();
else if(a==='co'){const t=Object.keys(cart).map(i=>{const p=P.find(x=>x.id==i);return `- ${p.n} x${cart[i]} (${rp(p.p*cart[i])})`}).join('\n');window.open('https://wa.me/6281234567890?text='+encodeURIComponent(T('Halo Maison Aurelle, saya ingin memesan:','Hello Maison Aurelle, I would like to order:')+'\n'+t),'_blank')}return}
if(b=g('[data-w]')){const id=+b.dataset.w,i=wish.indexOf(id);i<0?wish.push(id):wish.splice(i,1);sv('ma_wish',wish);
document.querySelectorAll(`[data-w="${id}"]`).forEach(x=>x.classList.toggle('on',i<0));badges();
toast(i<0?T('Ditambahkan ke favorit','Added to favorites'):T('Dihapus dari favorit','Removed from favorites'));document.dispatchEvent(new Event('wishchange'));return}
if(b=g('[data-a]'))return addC(+b.dataset.a,1);
if(b=g('[data-ad]'))return addC(+b.dataset.ad,dq);
if(b=g('[data-dq]')){dq=Math.max(1,dq+ +b.dataset.dq);$('#dqv').textContent=dq;return}
if(b=g('[data-cp]')){cart[b.dataset.cp]++}else if(b=g('[data-cm]')){if(--cart[b.dataset.cm]<1)delete cart[b.dataset.cm]}else if(b=g('[data-cr]')){delete cart[b.dataset.cr]}else return;
sv('ma_cart',cart);badges();drawer()});
document.onkeydown=e=>{if(e.key==='Escape')closeAll()};