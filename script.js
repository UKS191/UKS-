const products=[
 {id:1,name:"নোটবুক (A4)",desc:"খাতার নমুনা • রং ও মাপ পরে নিশ্চিত হবে",price:80,icon:"📒",usage:"পড়াশোনা, নোট নেওয়া ও দৈনন্দিন লেখালেখির কাজে ব্যবহার করা যায়। কেনার আগে পৃষ্ঠার সংখ্যা, কাগজের মান ও মাপ নিশ্চিত করুন।"},
 {id:2,name:"জেল পেন (সেট)",desc:"কলমের নমুনা • সেটের সংখ্যা পরে নিশ্চিত হবে",price:50,icon:"🖊️",usage:"সাধারণ লেখা ও নোট নেওয়ার জন্য। কেনার আগে সেটে কয়টি কলম আছে এবং কালির রং যাচাই করুন।"},
 {id:3,name:"UKS টি-শার্ট",desc:"টি-শার্টের নমুনা • সাইজ ও কাপড় পরে নিশ্চিত হবে",price:250,icon:"👕",usage:"দৈনন্দিন পোশাক হিসেবে ব্যবহারযোগ্য। অর্ডারের আগে সাইজ, কাপড়ের ধরন, রং ও মাপ নিশ্চিত করুন।"},
 {id:4,name:"তোয়ালে",desc:"তোয়ালের নমুনা • মাপ ও মান পরে নিশ্চিত হবে",price:150,icon:"🧺",usage:"গোসল বা হাত-মুখ মোছার কাজে ব্যবহার করা যায়। কেনার আগে কাপড়ের ধরন, মাপ ও শোষণক্ষমতা যাচাই করুন।"},
 {id:5,name:"হিজাব",desc:"হিজাবের নমুনা • রং ও কাপড় পরে নিশ্চিত হবে",price:200,icon:"🧕",usage:"পোশাকের সঙ্গে ব্যবহারের জন্য। অর্ডারের আগে কাপড়, রং, দৈর্ঘ্য ও প্রস্থ নিশ্চিত করুন।"},
 {id:6,name:"A4 কাগজ",desc:"কাগজের নমুনা • প্যাকের পরিমাণ পরে নিশ্চিত হবে",price:320,icon:"📄",usage:"প্রিন্ট, ফটোকপি ও অফিসের কাজে ব্যবহার করা যায়। কেনার আগে কাগজের GSM, শিটের সংখ্যা ও ব্র্যান্ড নিশ্চিত করুন।"},
 {id:7,name:"রান্নার পাত্র",desc:"ঘরোয়া পণ্যের নমুনা",price:450,icon:"🍲",usage:"রান্নার কাজে ব্যবহারের জন্য। কেনার আগে উপাদান, ধারণক্ষমতা, চুলার উপযোগিতা ও পরিচর্যার নির্দেশনা যাচাই করুন।"},
 {id:8,name:"হেডফোন",desc:"প্রযুক্তি পণ্যের নমুনা",price:550,icon:"🎧",usage:"সঙ্গীত, অনলাইন ক্লাস বা কলের কাজে ব্যবহার করা যায়। কেনার আগে সংযোগের ধরন, ডিভাইসের সঙ্গে সামঞ্জস্য ও ওয়ারেন্টি নিশ্চিত করুন।"}
];
const futureSections=[
 ["বাসস্থান","🏠"],["দান-খয়রাত (যাকাত, সদকা)","🤲"],["কাফনের কাপড়","🕊️"],["ডেভেলপমেন্ট","🛠️"],
 ["আহলুস সুন্নাহ ফাউন্ডেশন","📖"],["শিক্ষা ও চিকিৎসা","🎓"],["প্রযুক্তি ও রিচার্জ","📱"],["অর্থনীতি","📊"],
 ["কুরআনুল কারিম ও হাদিস","📚"],["ইউকেএস মিডিয়া","🎥"],["অ্যাপস","💻"]
];
let cart={};
const bn=n=>Number(n).toLocaleString("bn-BD");
const money=n=>"৳"+bn(n);
const grid=document.getElementById("productGrid");
grid.innerHTML=products.map(p=>`<article class="product" role="button" tabindex="0" data-product="${p.id}" aria-label="${p.name} বিস্তারিত দেখুন"><div class="product-art">${p.icon}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div><div class="product-open-hint">বিস্তারিত দেখতে চাপ দিন →</div></div></article>`).join("");
const futureGrid=document.getElementById("futureGrid");
futureGrid.innerHTML=futureSections.map((s,i)=>`<a class="future-card" href="#section-${i+1}"><b>${s[1]}</b><strong>${s[0]}</strong><small>বিস্তারিত পরে যুক্ত হবে</small></a>`).join("");

function showProduct(id){
 const p=products.find(x=>x.id===Number(id)); if(!p)return;
 document.getElementById("homeView").hidden=true;
 document.getElementById("futureView").hidden=true;
 document.getElementById("productView").hidden=false;
 const recs=products.filter(x=>x.id!==p.id).slice(0,4);
 document.getElementById("productDetail").innerHTML=`
  <div class="detail-top">
   <div class="detail-art" aria-label="${p.name}">${p.icon}</div>
   <div class="detail-info">
    <p class="eyebrow dark">UKS SHOP • পণ্যের বিবরণ</p><h1>${p.name}</h1>
    <p>${p.desc}</p><div class="detail-price">${money(p.price)}</div>
    <div class="seller-box"><strong>বিক্রেতার তথ্য</strong><p>বিক্রেতা: UKS Group (নমুনা প্রদর্শন)</p><p>যোগাযোগ: 01794977927</p><p class="fineprint">এটি প্রদর্শনের জন্য নমুনা তথ্য। পণ্য, মজুত ও বিক্রেতার পরিচয় অর্ডারের আগে নিশ্চিত করতে হবে।</p></div>
    <div class="detail-actions"><button class="btn green" id="detailAdd">🛒 কার্টে যোগ করুন</button></div>
   </div>
  </div>
  <section class="detail-description"><h2>পণ্য সম্পর্কে ও ব্যবহারবিধি</h2><p>${p.usage}</p><p><strong>কেনার আগে:</strong> পণ্যের আসল ছবি, মান, পরিমাণ, দাম ও সরবরাহের সময় বিক্রেতার সঙ্গে নিশ্চিত করুন। এখানে দেখানো দাম নমুনা, চূড়ান্ত বিক্রয়মূল্য নয়।</p></section>
  <section class="recommended"><h2>আরও দেখতে পারেন</h2><div class="recommended-grid">${recs.map(r=>`<div class="recommended-card" role="button" tabindex="0" data-recommend="${r.id}"><div class="rec-art">${r.icon}</div><strong>${r.name}</strong><span>${money(r.price)}</span></div>`).join("")}</div></section>`;
 document.getElementById("detailAdd").onclick=()=>{addToCart(p.id);openCart()};
 window.location.hash="product-"+p.id;
 window.scrollTo(0,0);
}
function showFuture(index){
 const s=futureSections[index]; if(!s)return;
 document.getElementById("homeView").hidden=true;
 document.getElementById("productView").hidden=true;
 document.getElementById("futureView").hidden=false;
 document.getElementById("futureTitle").textContent=s[0];
 window.location.hash="section-"+(index+1);
 window.scrollTo(0,0);
}
function showHome(){document.getElementById("homeView").hidden=false;document.getElementById("productView").hidden=true;document.getElementById("futureView").hidden=true;window.location.hash="shop";window.scrollTo(0,0)}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-product]");if(card)showProduct(card.dataset.product)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-product]")){e.preventDefault();showProduct(e.target.dataset.product)}});
document.getElementById("productDetail").addEventListener("click",e=>{const card=e.target.closest("[data-recommend]");if(card)showProduct(card.dataset.recommend)});
document.getElementById("productDetail").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-recommend]"))showProduct(e.target.dataset.recommend)});
futureGrid.addEventListener("click",e=>{const card=e.target.closest("a");if(!card)return;const i=Number(card.hash.replace("#section-",""))-1;showFuture(i)});
document.getElementById("backToShop").onclick=()=>showHome();
document.getElementById("backToHome").onclick=()=>showHome();

const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show");panel.setAttribute("aria-hidden","false")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show");panel.setAttribute("aria-hidden","true")}
function addToCart(id){cart[id]=(cart[id]||0)+1;renderCart()}
document.getElementById("openCart").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;overlay.onclick=closeCart;
function renderCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 const count=entries.reduce((s,[,q])=>s+q,0);
 const total=entries.reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
 document.getElementById("cartCount").textContent=bn(count);
 document.getElementById("cartTotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `<div class="cart-line"><div><strong>${p.name}</strong><small>${money(p.price)} × ${bn(q)}</small></div><div class="qty"><button data-dec="${id}">−</button><span>${bn(q)}</span><button data-inc="${id}">+</button></div></div>`}).join(""):'<p class="empty">কার্টে এখনো কোনো পণ্য নেই।</p>';
}
document.getElementById("cartItems").addEventListener("click",e=>{const inc=e.target.dataset.inc,dec=e.target.dataset.dec;if(inc)addToCart(Number(inc));if(dec){cart[dec]=Math.max(0,(cart[dec]||0)-1);if(!cart[dec])delete cart[dec]}renderCart()});
const dialog=document.getElementById("orderDialog");
document.getElementById("checkoutBtn").onclick=()=>{
 if(!Object.keys(cart).length){alert("আগে কার্টে পণ্য যোগ করো।");return}
 const lines=Object.entries(cart).map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `${p.name} — ${q} × ${money(p.price)} = ${money(p.price*q)}`});
 const total=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);
 document.getElementById("orderSummary").textContent="UKS Group — পরীক্ষামূলক অর্ডার\n\n"+lines.join("\n")+"\n\nমোট: "+money(total)+"\n\nদ্রষ্টব্য: এটি নমুনা হিসাব; অর্ডার জমা বা পেমেন্ট হয়নি।";
 dialog.showModal()
};
document.getElementById("copyOrder").onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById("orderSummary").textContent);alert("অর্ডারের বিবরণ কপি হয়েছে।")}catch{alert("কপি করা যায়নি; লেখা চেপে ধরে কপি করো।")}};
document.querySelector(".dialog-close").onclick=()=>dialog.close();

const sideMenu=document.getElementById("sideMenu"),menuBackdrop=document.getElementById("menuBackdrop"),menuToggle=document.getElementById("menuToggle");
function openMenu(){sideMenu.classList.add("open");menuBackdrop.classList.add("show");sideMenu.setAttribute("aria-hidden","false");menuToggle.setAttribute("aria-expanded","true")}
function closeMenu(){sideMenu.classList.remove("open");menuBackdrop.classList.remove("show");sideMenu.setAttribute("aria-hidden","true");menuToggle.setAttribute("aria-expanded","false")}
menuToggle.onclick=openMenu;document.getElementById("closeMenu").onclick=closeMenu;menuBackdrop.onclick=closeMenu;
sideMenu.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.getElementById("year").textContent=new Date().getFullYear();
renderCart();
