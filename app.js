try {
const products=[
  {
    "id": 1,
    "name": "Acqua di Giò",
    "brand": "Giorgio Armani",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 2,
    "name": "Stronger With You",
    "brand": "Emporio Armani",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 3,
    "name": "Bleu de Chanel",
    "brand": "Chanel",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 4,
    "name": "Allure Homme Sport",
    "brand": "Chanel",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 5,
    "name": "Epoque Platinum",
    "brand": "?",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 6,
    "name": "Tygar",
    "brand": "Bvlgari",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 7,
    "name": "Dylan Blue",
    "brand": "Versace",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 8,
    "name": "Acqua di Giò Profondo",
    "brand": "Giorgio Armani",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 9,
    "name": "212 Sexy Men",
    "brand": "Carolina Herrera",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 10,
    "name": "212 Men",
    "brand": "Carolina Herrera",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 11,
    "name": "Le Male Elixir",
    "brand": "Jean Paul Gaultier",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 12,
    "name": "Y Eau de Parfum",
    "brand": "Yves Saint Laurent",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 13,
    "name": "Dior Homme Intense",
    "brand": "Dior",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 14,
    "name": "Terre d’Hermès",
    "brand": "Hermès",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 15,
    "name": "Green Irish Tweed",
    "brand": "Creed",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 16,
    "name": "Sauvage",
    "brand": "Dior",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 17,
    "name": "Invictus",
    "brand": "Rabanne",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 18,
    "name": "Ultra Male",
    "brand": "Jean Paul Gaultier",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 19,
    "name": "Boss Bottled",
    "brand": "Hugo Boss",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 20,
    "name": "Aventus",
    "brand": "Creed",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 21,
    "name": "Man Eau Fraîche",
    "brand": "Versace",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 22,
    "name": "Silver Mountain Water",
    "brand": "Creed",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 23,
    "name": "Spicebomb",
    "brand": "Viktor&Rolf",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 24,
    "name": "Elysium",
    "brand": "Roja Parfums",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 25,
    "name": "Explorer",
    "brand": "Montblanc",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 26,
    "name": "Eros Flame",
    "brand": "Versace",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 27,
    "name": "1 Million",
    "brand": "Rabanne",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 28,
    "name": "L.12.12 Blanc",
    "brand": "Lacoste",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 29,
    "name": "Light Blue Pour Homme",
    "brand": "Dolce&Gabbana",
    "category": "Для него",
    "price": 110000
  },
  {
    "id": 30,
    "name": "Black Afgano",
    "brand": "Nasomatto",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 31,
    "name": "Lord George",
    "brand": "Penhaligon’s",
    "category": "Для него",
    "price": 100000
  },
  {
    "id": 32,
    "name": "Eros",
    "brand": "Versace",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 33,
    "name": "My Way",
    "brand": "Giorgio Armani",
    "category": "Для неё",
    "price": 120000
  },
  {
    "id": 34,
    "name": "Flora Gorgeous Gardenia",
    "brand": "Gucci",
    "category": "Для неё",
    "price": 80000
  },
  {
    "id": 35,
    "name": "Prada Paradoxe",
    "brand": "Prada",
    "category": "Для неё",
    "price": 110000
  },
  {
    "id": 36,
    "name": "Pink Molecule 090.09",
    "brand": "Zarkoperfume",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 37,
    "name": "Good Girl Gone Bad",
    "brand": "Kilian",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 38,
    "name": "Delina Exclusif",
    "brand": "Parfums de Marly",
    "category": "Для неё",
    "price": 100000
  },
  {
    "id": 39,
    "name": "Black Opium",
    "brand": "Yves Saint Laurent",
    "category": "Для неё",
    "price": 120000
  },
  {
    "id": 40,
    "name": "Baccarat Rouge 540",
    "brand": "Maison Francis Kurkdjian",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 41,
    "name": "Layton Exclusif",
    "brand": "Parfums de Marly",
    "category": "Для него",
    "price": 80000
  },
  {
    "id": 42,
    "name": "Erba Pura",
    "brand": "Xerjoff",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 43,
    "name": "Accento",
    "brand": "Xerjoff",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 44,
    "name": "Naxos",
    "brand": "Xerjoff",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 45,
    "name": "Mango Skin",
    "brand": "Vilhelm Parfumerie",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 46,
    "name": "Santal 33",
    "brand": "Le Labo",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 47,
    "name": "Gypsy Water",
    "brand": "Byredo",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 48,
    "name": "Fleur Narcotique",
    "brand": "Ex Nihilo",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 49,
    "name": "Side Effect",
    "brand": "Initio",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 50,
    "name": "No. 4 Après l’Amour",
    "brand": "Thomas Kosmala",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 51,
    "name": "Angel’s Share",
    "brand": "Kilian",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 52,
    "name": "Hacivat",
    "brand": "Nishane",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 53,
    "name": "E.T.",
    "brand": "?",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 54,
    "name": "Lost Cherry",
    "brand": "Tom Ford",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 55,
    "name": "Ombre Leather",
    "brand": "Tom Ford",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 56,
    "name": "Oud Wood",
    "brand": "Tom Ford",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 57,
    "name": "Imagination",
    "brand": "Louis Vuitton",
    "category": "Для него",
    "price": 150000
  },
  {
    "id": 58,
    "name": "Pacific Chill",
    "brand": "Louis Vuitton",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 59,
    "name": "Symphonium",
    "brand": "Xerjoff",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 60,
    "name": "Myriad",
    "brand": "?",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 61,
    "name": "Hedonistic",
    "brand": "?",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 62,
    "name": "Blonde Amber",
    "brand": "Clive Christian",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 63,
    "name": "Cactus Garden",
    "brand": "Louis Vuitton",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 64,
    "name": "Ani",
    "brand": "Nishane",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 65,
    "name": "Black Phantom",
    "brand": "Kilian",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 66,
    "name": "Smoking Hot",
    "brand": "Kilian",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 67,
    "name": "Grand Soir",
    "brand": "Maison Francis Kurkdjian",
    "category": "Унисекс",
    "price": 80000
  },
  {
    "id": 68,
    "name": "Jazz Club",
    "brand": "Maison Margiela",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 69,
    "name": "Molecule 02",
    "brand": "Escentric Molecules",
    "category": "Унисекс",
    "price": 110000
  },
  {
    "id": 70,
    "name": "Red Tobacco",
    "brand": "Mancera",
    "category": "Унисекс",
    "price": 150000
  },
  {
    "id": 71,
    "name": "Sweet Vanilla",
    "brand": "Montale",
    "category": "Унисекс",
    "price": 100000
  },
  {
    "id": 72,
    "name": "Born in Roma Uomo",
    "brand": "Valentino",
    "category": "Для него",
    "price": 120000
  },
  {
    "id": 73,
    "name": "Shaik No. 77",
    "brand": "Shaik",
    "category": "Унисекс",
    "price": 120000
  },
  {
    "id": 74,
    "name": "Le Beau Le Parfum",
    "brand": "Jean Paul Gaultier",
    "category": "Для него",
    "price": 80000
  }
];
function bottleArt(p){
 const palettes=[['#17243b','#c8a96e'],['#243c35','#d6c18a'],['#3b2430','#d9b6a0'],['#20242d','#b9c4d0'],['#6b4828','#e4c98d'],['#27304d','#c6b4e0']];
 const [glass,gold]=palettes[(p.id-1)%palettes.length];
 const label=String(p.brand||'PARFUMEMAS').replace(/[&<>"']/g,'').slice(0,22);
 const name=String(p.name||'').replace(/[&<>"']/g,'').slice(0,24);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280"><defs><linearGradient id="g" x2="1"><stop stop-color="${glass}"/><stop offset=".48" stop-color="#ffffff" stop-opacity=".34"/><stop offset="1" stop-color="${glass}"/></linearGradient><linearGradient id="m"><stop stop-color="#80643d"/><stop offset=".5" stop-color="${gold}"/><stop offset="1" stop-color="#80643d"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="12" stdDeviation="9" flood-opacity=".25"/></filter></defs><ellipse cx="120" cy="248" rx="68" ry="10" fill="#000" opacity=".13"/><g filter="url(#s)"><rect x="91" y="28" width="58" height="38" rx="5" fill="url(#m)"/><rect x="105" y="60" width="30" height="22" fill="url(#m)"/><rect x="49" y="78" width="142" height="160" rx="25" fill="url(#g)" stroke="${gold}" stroke-width="2"/><path d="M65 95 Q78 84 86 96 V220" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="7"/><rect x="64" y="132" width="112" height="72" rx="3" fill="#101827" fill-opacity=".82" stroke="${gold}"/><text x="120" y="153" text-anchor="middle" font-family="Georgia" font-size="9" fill="${gold}">PARFUMEMAS</text><text x="120" y="171" text-anchor="middle" font-family="Georgia" font-size="10" fill="#fff">${name}</text><text x="120" y="188" text-anchor="middle" font-family="Arial" font-size="6" fill="${gold}">${label}</text></g></svg>`;
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
}
const money=n=>new Intl.NumberFormat("ru-RU").format(n)+" сум";
let cart=[];
const grid=document.querySelector("#grid");
function draw(){
 let q=document.querySelector("#search").value.toLowerCase(),f=document.querySelector("#filter").value,s=document.querySelector("#sort").value;
 let a=products.filter(p=>(p.name+" "+p.brand).toLowerCase().includes(q)&&(f==="all"||p.category===f));
 if(s==="asc")a.sort((x,y)=>x.price-y.price);if(s==="desc")a.sort((x,y)=>y.price-x.price);
 document.querySelector("#resultCount").textContent=`Найдено ароматов: ${a.length}`;
 grid.innerHTML=a.map(p=>`<article class="card"><div class="photo"><img loading="lazy" src="${bottleArt(p)}" alt="Иллюстрация флакона ${p.name}"></div><div class="name">${p.name}</div><div class="maker">${p.brand==="?"?"Бренд уточняется":p.brand} · ${p.category.toLowerCase()}</div><div class="cardFoot"><span class="price">${money(p.price)}</span><button class="plus" onclick="add(${p.id})">+</button></div></article>`).join("")||"<p>Ничего не найдено.</p>";
}
window.add=id=>{let p=products.find(x=>x.id===id),i=cart.find(x=>x.id===id);i?i.qty++:cart.push({...p,qty:1});drawCart()};
function drawCart(){document.querySelector("#count").textContent=cart.reduce((n,p)=>n+p.qty,0);document.querySelector("#items").innerHTML=cart.length?cart.map(p=>`<div class="item"><span>${p.name} × ${p.qty}</span><b>${money(p.price*p.qty)}</b><button onclick="removeItem(${p.id})">Убрать</button></div>`).join(""):"Корзина пока пуста";document.querySelector("#sum").textContent=money(cart.reduce((n,p)=>n+p.qty*p.price,0))}
window.removeItem=id=>{cart=cart.filter(p=>p.id!==id);drawCart()};
const cartEl=document.querySelector("#cart"),shade=document.querySelector("#shade");
function openCart(){cartEl.classList.add("open");shade.classList.add("open")}function closeCart(){cartEl.classList.remove("open");shade.classList.remove("open")}
document.querySelector("#bagBtn").onclick=openCart;document.querySelector("#x").onclick=closeCart;shade.onclick=closeCart;
["#search","#filter","#sort"].forEach(s=>document.querySelector(s).addEventListener("input",draw));
document.querySelector("#priceBtn").onclick=()=>document.querySelector("#priceModal").classList.add("open");
document.querySelector("#modalX").onclick=()=>document.querySelector("#priceModal").classList.remove("open");
document.querySelector("#priceModal").onclick=e=>{if(e.target.id==="priceModal")e.currentTarget.classList.remove("open")};
document.querySelector("#send").onclick=()=>{
 if(!cart.length)return alert("Сначала добавьте аромат в корзину.");
 const n=document.querySelector("#custName").value.trim();
 const ph=document.querySelector("#custPhone").value.trim();
 const ad=document.querySelector("#custAddress").value.trim();
 const total=cart.reduce((sum,p)=>sum+p.qty*p.price,0);
 const msg=`Здравствуйте! Хочу оформить заказ PARFUMEMAS:\n\n${cart.map(p=>`• ${p.name} — ${p.qty} шт. — ${money(p.price*p.qty)}`).join("\n")}\n\nИтого: ${money(total)}\nИмя: ${n||"не указано"}\nТелефон: ${ph||"не указан"}\nАдрес: ${ad||"обсудим в чате"}`;
 const url="https://t.me/iitdoesntmatter?text="+encodeURIComponent(msg);
 window.open(url,"_blank");
};
document.querySelector("#langBtn").onclick=()=>alert("Русская версия. Узбекский перевод можно добавить следующим этапом.");
document.querySelector("#menuBtn").onclick=()=>document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});
draw();drawCart();
} catch (error) {
  console.error("PARFUMEMAS catalog error:", error);
  const catalogGrid = document.querySelector("#grid");
  if (catalogGrid) catalogGrid.innerHTML = "<p style='color:#e7c98b;padding:20px'>Не удалось загрузить каталог. Обновите страницу или свяжитесь с нами.</p>";
}
