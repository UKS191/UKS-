const products=[
 {id:1,name:"নোটবুক (A4)",desc:"খাতার নমুনা • রং ও মাপ পরে নিশ্চিত হবে",price:80,icon:"📒"},
 {id:2,name:"জেল পেন (সেট)",desc:"কলমের নমুনা • সেটের সংখ্যা পরে নিশ্চিত হবে",price:50,icon:"🖊️"},
 {id:3,name:"UKS টি-শার্ট",desc:"টি-শার্টের নমুনা • সাইজ ও কাপড় পরে নিশ্চিত হবে",price:250,icon:"👕"},
 {id:4,name:"তোয়ালে",desc:"তোয়ালের নমুনা • মাপ ও মান পরে নিশ্চিত হবে",price:150,icon:"🧺"},
 {id:5,name:"হিজাব",desc:"হিজাবের নমুনা • রং ও কাপড় পরে নিশ্চিত হবে",price:200,icon:"🧕"},
 {id:6,name:"A4 কাগজ",desc:"কাগজের নমুনা • প্যাকের পরিমাণ পরে নিশ্চিত হবে",price:320,icon:"📄"},
 {id:7,name:"রান্নার পাত্র",desc:"ঘরোয়া পণ্যের নমুনা",price:450,icon:"🍲"},
 {id:8,name:"হেডফোন",desc:"প্রযুক্তি পণ্যের নমুনা",price:550,icon:"🎧"}
];
let cart={};
const bn=n=>Number(n).toLocaleString("bn-BD");
const money=n=>"৳"+bn(n);
const grid=document.getElementById("productGrid");
grid.innerHTML=products.map(p=>`<article class="product"><div class="product-art">${p.icon}</div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div><button data-add="${p.id}">🛒 কার্টে যোগ করুন</button></div></article>`).join("");
grid.addEventListener("click",e=>{const id=Number(e.target.dataset.add);if(!id)return;cart[id]=(cart[id]||0)+1;renderCart();});
const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function openCart(){panel.classList.add("open");overlay.classList.add("show");panel.setAttribute("aria-hidden","false")}
function closeCart(){panel.classList.remove("open");overlay.classList.remove("show");panel.setAttribute("aria-hidden","true")}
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
document.getElementById("cartItems").addEventListener("click",e=>{const inc=e.target.dataset.inc,dec=e.target.dataset.dec;if(inc)cart[inc]=(cart[inc]||0)+1;if(dec){cart[dec]=Math.max(0,(cart[dec]||0)-1);if(!cart[dec])delete cart[dec]}renderCart()});
const dialog=document.getElementById("orderDialog");
document.getElementById("checkoutBtn").onclick=()=>{if(!Object.keys(cart).length){alert("আগে কার্টে পণ্য যোগ করো।");return}const lines=Object.entries(cart).map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `${p.name} — ${q} × ${money(p.price)} = ${money(p.price*q)}`});const total=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id===Number(id)).price*q,0);document.getElementById("orderSummary").textContent="UKS Group — পরীক্ষামূলক অর্ডার\n\n"+lines.join("\n")+"\n\nমোট: "+money(total)+"\n\nদ্রষ্টব্য: এটি নমুনা হিসাব; অর্ডার জমা বা পেমেন্ট হয়নি।";dialog.showModal()};
document.getElementById("copyOrder").onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById("orderSummary").textContent);alert("অর্ডারের বিবরণ কপি হয়েছে।")}catch{alert("কপি করা যায়নি; লেখা চেপে ধরে কপি করো।")}};
document.querySelector(".dialog-close").onclick=()=>dialog.close();
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("show");
document.getElementById("year").textContent=new Date().getFullYear();
renderCart();
