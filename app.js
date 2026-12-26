// ВАЖНО: это стартовый демонстрационный ассортимент, а не выгрузка каталога Luxeaura.
const products = [
 {id:1,name:"Sauvage",brand:"DIOR",category:"Для него",price:120000},
 {id:2,name:"Black Phantom",brand:"KILIAN",category:"Унисекс",price:150000},
 {id:3,name:"Ombre Leather",brand:"TOM FORD",category:"Унисекс",price:110000},
 {id:4,name:"Oud Wood",brand:"TOM FORD",category:"Унисекс",price:100000},
 {id:5,name:"Aventus",brand:"CREED",category:"Для него",price:180000},
 {id:6,name:"Black Afgano",brand:"NASOMATTO",category:"Унисекс",price:150000},
 {id:7,name:"Bal d’Afrique",brand:"BYREDO",category:"Унисекс",price:120000},
 {id:8,name:"L’Imperatrice",brand:"D&G",category:"Для неё",price:80000}
];
const money=n=>new Intl.NumberFormat("ru-RU").format(n)+" сум";
let cart=[];
const productsEl=document.querySelector("#products");
function render(){
 let q=document.querySelector("#search").value.toLowerCase();
 let c=document.querySelector("#category").value;
 let sort=document.querySelector("#sort").value;
 let list=products.filter(p=>(p.name+" "+p.brand).toLowerCase().includes(q)&&(c==="all"||p.category===c));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 productsEl.innerHTML=list.map(p=>`<article class="product"><div class="product-photo"><div class="mini-bottle"></div></div><div class="product-info"><div class="product-brand">${p.brand} · ${p.category}</div><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add" onclick="addToCart(${p.id})">В корзину +</button></div></div></article>`).join("")||"<p>Ничего не найдено.</p>";
}
window.addToCart=id=>{let p=products.find(x=>x.id===id);let item=cart.find(x=>x.id===id);item?item.qty++:cart.push({...p,qty:1});renderCart()};
function renderCart(){
 document.querySelector("#cartCount").textContent=cart.reduce((s,p)=>s+p.qty,0);
 document.querySelector("#cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><span>${p.name} × ${p.qty}</span><b>${money(p.price*p.qty)}</b><button onclick="removeItem(${p.id})">Убрать</button></div>`).join(""):'<p class="muted">Корзина пока пуста.</p>';
 document.querySelector("#total").textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
}
window.removeItem=id=>{cart=cart.filter(p=>p.id!==id);renderCart()};
const drawer=document.querySelector("#drawer"),backdrop=document.querySelector("#backdrop");
function openCart(){drawer.classList.add("show");backdrop.classList.add("show")}
function closeCart(){drawer.classList.remove("show");backdrop.classList.remove("show")}
document.querySelector("#openCart").onclick=openCart;document.querySelector("#closeCart").onclick=closeCart;backdrop.onclick=closeCart;
["#search","#category","#sort"].forEach(s=>document.querySelector(s).addEventListener("input",render));
document.querySelector("#order").onclick=()=>{
 if(!cart.length)return alert("Сначала добавь товар в корзину.");
 const name=document.querySelector("#customerName").value.trim(),phone=document.querySelector("#customerPhone").value.trim(),address=document.querySelector("#customerAddress").value.trim();
 if(!name||!phone||!address)return alert("Заполни имя, телефон и адрес.");
 const lines=cart.map(p=>`${p.name} x${p.qty} — ${money(p.price*p.qty)}`).join("\n");
 const msg=`Здравствуйте! Хочу оформить заказ PARFUMEMAS:\n${lines}\nИтого: ${money(cart.reduce((s,p)=>s+p.price*p.qty,0))}\nИмя: ${name}\nТелефон: ${phone}\nАдрес: ${address}`;
 const whatsappNumber=""; // ВСТАВЬ номер WhatsApp в международном формате, только цифры.
 if(!whatsappNumber)return alert("Магазин ещё не подключил WhatsApp. Добавь номер в app.js перед публикацией.");
 window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,"_blank");
};
render();renderCart();
