const products=[
{id:1,name:"নোটবুক",category:"শিক্ষাসামগ্রী",desc:"পড়াশোনা ও দৈনন্দিন লেখার জন্য ব্যবহারিক নোটবুক।",price:60,icon:"📓"},
{id:2,name:"কলম",category:"শিক্ষাসামগ্রী",desc:"স্কুল, অফিস ও দৈনন্দিন লেখালেখির জন্য।",price:10,icon:"🖊️"},
{id:3,name:"A4 কাগজ",category:"শিক্ষাসামগ্রী",desc:"অফিস, পড়াশোনা ও প্রিন্টের কাজে ব্যবহারযোগ্য।",price:320,icon:"📄"},
{id:4,name:"টি-শার্ট",category:"পোশাক",desc:"সাধারণ দৈনন্দিন ব্যবহারের পোশাক।",price:450,icon:"👕"},
{id:5,name:"গামছা",category:"ঘরোয়া পণ্য",desc:"দৈনন্দিন ব্যবহারের কাপড়।",price:120,icon:"🧺"},
{id:6,name:"ডায়েরি",category:"শিক্ষাসামগ্রী",desc:"পরিকল্পনা, হিসাব ও নোট রাখার জন্য।",price:150,icon:"📔"},
{id:7,name:"হিজাব",category:"পোশাক",desc:"নমুনা পোশাক পণ্য।",price:250,icon:"🧣"},
{id:8,name:"চার্জিং কেবল",category:"ইলেকট্রনিক্স",desc:"মোবাইলের সাধারণ আনুষঙ্গিক পণ্য।",price:100,icon:"🔌"}
];
const cart={};let activeCategory="সব";
const money=n=>"৳"+new Intl.NumberFormat("bn-BD").format(n);
const grid=document.getElementById("productGrid");
const categories=["সব",...new Set(products.map(p=>p.category))];
document.getElementById("categoryRow").innerHTML=categories.map(c=>`<button class="${c==="সব"?"active":""}" data-category="${c}">${c}</button>`).join("");
function renderProducts(){
 const shown=activeCategory==="সব"?products:products.filter(p=>p.category===activeCategory);
 grid.innerHTML=shown.map(p=>`<article class="product">
 <div class="product-art" data-detail="${p.id}" role="button" tabindex="0" aria-label="${p.name} বিস্তারিত">${p.icon}</div>
 <div class="product-info" data-detail="${p.id}" role="button" tabindex="0"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div></div>
 <div class="product-actions"><button class="btn add-btn" data-add="${p.id}">🛒 কার্টে যোগ করুন</button><button class="btn buy-btn" data-buy="${p.id}">অর্ডার করুন</button></div></article>`).join("");
}
renderProducts();
document.getElementById("categoryRow").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
function add(id){cart[id]=(cart[id]||0)+1;updateCount();renderCart()}
function updateCount(){document.getElementById("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function total(){return Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id===+id).price*q,0)}
function renderCart(){
 const rows=Object.entries(cart).filter(([,q])=>q>0);
 document.getElementById("cartItems").innerHTML=rows.length?rows.map(([id,q])=>{const p=products.find(x=>x.id===+id);return `<div class="cart-line"><div><b>${p.name}</b><small>${money(p.price)} × ${q}</small></div><div class="qty"><button data-minus="${id}">−</button><b>${q}</b><button data-plus="${id}">+</button></div></div>`}).join(""):'<p class="small-note">কার্টে এখনো কোনো পণ্য নেই।</p>';
 document.getElementById("cartTotal").textContent=money(total());
 document.getElementById("checkoutOpen").disabled=!rows.length;
}
function openModal(id){document.getElementById(id).hidden=false}
function closeModal(id){document.getElementById(id).hidden=true}
function showDetail(id){
 const p=products.find(x=>x.id===+id);if(!p)return;
 document.getElementById("detailContent").innerHTML=`<div class="detail-art">${p.icon}</div><span class="eyebrow">${p.category}</span><h2 id="detailName">${p.name}</h2><p>${p.desc}</p><div class="price">${money(p.price)}</div><div class="detail-actions"><button class="btn add-btn" id="detailAdd">🛒 কার্টে যোগ করুন</button><button class="btn buy-btn" id="detailBuy">অর্ডার করুন</button></div>`;
 document.getElementById("detailAdd").onclick=()=>{add(p.id);closeModal("detailBackdrop");openModal("cartBackdrop")};
 document.getElementById("detailBuy").onclick=()=>{add(p.id);closeModal("detailBackdrop");renderCart();openModal("cartBackdrop")};
 openModal("detailBackdrop");
}
grid.addEventListener("click",e=>{const a=e.target.closest("[data-add]"),b=e.target.closest("[data-buy]"),d=e.target.closest("[data-detail]");if(a){add(+a.dataset.add);openModal("cartBackdrop")}else if(b){add(+b.dataset.buy);openModal("cartBackdrop")}else if(d)showDetail(d.dataset.detail)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-detail]")){e.preventDefault();showDetail(e.target.dataset.detail)}});
document.getElementById("cartOpen").onclick=()=>{renderCart();openModal("cartBackdrop")};
document.getElementById("drawerCart").onclick=()=>{closeDrawer();renderCart();openModal("cartBackdrop")};
document.getElementById("cartItems").addEventListener("click",e=>{const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");if(plus)add(+plus.dataset.plus);if(minus){const id=+minus.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id];updateCount();renderCart()}});
document.getElementById("checkoutOpen").onclick=()=>{closeModal("cartBackdrop");openModal("checkoutBackdrop")};
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);const lines=Object.entries(cart).filter(([,q])=>q>0).map(([id,q])=>{const p=products.find(x=>x.id===+id);return `${p.name} × ${q} = ${money(p.price*q)}`});
 if(!lines.length){alert("প্রথমে কার্টে পণ্য যোগ করুন।");return}
 const msg=["UKS Group — অর্ডারের অনুরোধ","",`নাম: ${f.get("customer")}`,`মোবাইল: ${f.get("phone")}`,`ঠিকানা: ${f.get("address")}`,"", "পণ্য:",...lines,`পণ্যের মোট: ${money(total())}`,`ডেলিভারি: ${f.get("delivery")}`,`পেমেন্ট: ${f.get("payment")}`,`অতিরিক্ত তথ্য: ${f.get("note")||"নেই"}`,"","দয়া করে অর্ডার ও মোট খরচ নিশ্চিত করুন।"].join("\n");
 window.open("https://wa.me/8801794977927?text="+encodeURIComponent(msg),"_blank","noopener");
});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
document.querySelectorAll(".modal-backdrop").forEach(bg=>bg.addEventListener("click",e=>{if(e.target===bg)bg.hidden=true}));
const drawer=document.getElementById("drawer"),shade=document.getElementById("drawerShade");
function openDrawer(){drawer.classList.add("open");shade.hidden=false;drawer.setAttribute("aria-hidden","false")}
function closeDrawer(){drawer.classList.remove("open");shade.hidden=true;drawer.setAttribute("aria-hidden","true")}
document.getElementById("menuOpen").onclick=openDrawer;document.getElementById("menuClose").onclick=closeDrawer;shade.onclick=closeDrawer;
drawer.querySelectorAll('a').forEach(a=>a.addEventListener("click",closeDrawer));
document.querySelectorAll("[data-placeholder]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();alert("এই সামাজিক মাধ্যমের লিংক এখনো যোগ করা হয়নি।")}));
document.getElementById("year").textContent=new Date().getFullYear();
renderCart();
