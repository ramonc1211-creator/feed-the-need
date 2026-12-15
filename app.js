const DEL = 3.99, SMS = "8608557042";
const CATS = [
  { id:"plates", nav:"Hot Plates", title:"Hot Plates (Incl. Spanish Yellow Rice & Beans)", items:[
    { id:"chk_sand", name:"1. Chicken Sandwich", badge:"Popular", desc:"Crispy golden chicken patty on toasted bun w/ crisp lettuce.", price:9.50, opt:{ label:"Make it Supreme (+$1.00)", add:1.00 } },
    { id:"dbl_burg", name:"2. Double Burger", badge:"Double Stack", desc:"Two juicy seasoned patties on a toasted bun.", price:9.50, toggle:["With Cheese","No Cheese"] },
    { id:"beef_stew", name:"3. Slow-Cooked Beef Stew", badge:"House Classic", desc:"Tender beef simmered w/ celery, potatoes & carrots.", price:10.50 },
    { id:"emp_2", name:"4. 2 Beef Empanadas", badge:"Crispy", desc:"Two golden-fried seasoned beef empanadas.", price:9.50, opt:{ label:"Make it Supreme (+$1.00)", add:1.00 } },
    { id:"wings_5", name:"5. 5 Chicken Wings", badge:"Hot & Crispy", desc:"Five seasoned crispy wings cooked fresh to order.", price:10.50 }
  ]},
  { id:"sides", nav:"Sides", title:"Sides & Solo Packs (No Rice/Beans)", items:[
    { id:"emp_3", name:"3 Giant Beef Empanadas", badge:"Solo Pack", desc:"Three oversized seasoned beef empanadas—no rice or beans.", price:10.00 },
    { id:"wings_10", name:"10-Piece Chicken Wings", badge:"10 Wings", desc:"Ten crispy seasoned wings—no rice or beans.", price:11.50 }
  ]},
  { id:"toppers", nav:"Rice Toppers", title:"Rice Toppers", items:[
    { id:"au_jus", name:"Beef Stew Au Jus on Rice", desc:"Rich slow-cooked beef gravy ladled over Spanish yellow rice.", price:1.50 },
    { id:"emp_beef", name:"Seasoned Empanada Beef on Rice", desc:"Savory seasoned beef topper over Spanish yellow rice.", price:2.00 }
  ]},
  { id:"drinks", nav:"2L Drinks", title:"Drinks (2-Liter Bottles)", items:[
    { id:"coke_2l", name:"Coca-Cola (2-Liter Bottle)", desc:"Chilled 2-liter Coca-Cola bottle.", price:3.70 },
    { id:"coke_zero_2l", name:"Coca-Cola Zero Sugar (2-Liter Bottle)", desc:"Chilled 2-liter Coke Zero Sugar bottle.", price:3.70 },
    { id:"sprite_2l", name:"Sprite (2-Liter Bottle)", desc:"Chilled 2-liter Sprite lemon-lime bottle.", price:3.70 }
  ]},
  { id:"dessert", nav:"Dessert", title:"Dessert", items:[
    { id:"choc_cookie", name:"Jumbo Hershey Chocolate Chip Cookie", desc:"Thick bakery-style jumbo chocolate chip cookie.", price:2.25 },
    { id:"reese_cookie", name:"Jumbo Reese's Peanut Butter Cup Cookie", desc:"Thick jumbo cookie loaded w/ Reese's peanut butter cups.", price:2.25 }
  ]}
];
const ALL = CATS.flatMap(c => c.items);
const q = Object.fromEntries(ALL.map(i => [i.id, 0]));
const optOn = {}, togVal = { dbl_burg:"With Cheese" };

const ART = {
  chk_sand: `<svg viewBox="0 0 80 80"><defs><radialGradient id="g1" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#4e1610"/><stop offset="100%" stop-color="#140403"/></radialGradient><linearGradient id="bun1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f6b656"/><stop offset="100%" stop-color="#b96818"/></linearGradient></defs><rect width="80" height="80" fill="url(#g1)"/><ellipse cx="40" cy="63" rx="25" ry="5" fill="rgba(0,0,0,.55)"/><path d="M16 35c0-12 10-20 24-20s24 8 24 20z" fill="url(#bun1)"/><ellipse cx="32" cy="23" rx="2" ry="1" fill="#fff3d1"/><ellipse cx="42" cy="21" rx="2" ry="1" fill="#fff3d1"/><ellipse cx="50" cy="25" rx="2" ry="1" fill="#fff3d1"/><path d="M14 37c5 3 9-1 14 2s9-2 14 1 10-2 24-3v5H14z" fill="#46b349"/><rect x="14" y="41" width="52" height="10" rx="5" fill="#d97719"/><path d="M17 44h46" stroke="#f7a844" stroke-width="2" stroke-linecap="round"/><rect x="16" y="52" width="48" height="9" rx="4.5" fill="#b96818"/></svg>`,
  dbl_burg: `<svg viewBox="0 0 80 80"><defs><radialGradient id="g2" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#4e1610"/><stop offset="100%" stop-color="#140403"/></radialGradient></defs><rect width="80" height="80" fill="url(#g2)"/><ellipse cx="40" cy="65" rx="25" ry="5" fill="rgba(0,0,0,.55)"/><path d="M16 29c0-10 10-16 24-16s24 6 24 16z" fill="#e29438"/><rect x="15" y="31" width="50" height="8" rx="4" fill="#5e2412"/><polygon points="16,39 64,39 58,44 22,44" fill="#f6c445"/><rect x="15" y="44" width="50" height="8" rx="4" fill="#4d1c0e"/><polygon points="18,52 62,52 55,56 25,56" fill="#f6c445"/><rect x="16" y="56" width="48" height="8" rx="4" fill="#bd6d1e"/></svg>`,
  beef_stew: `<svg viewBox="0 0 80 80"><defs><radialGradient id="g3" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#4e1610"/><stop offset="100%" stop-color="#140403"/></radialGradient></defs><rect width="80" height="80" fill="url(#g3)"/><path d="M28 17c-2-4 2-7 0-11M40 16c-2-4 2-7 0-11M52 17c-2-4 2-7 0-11" stroke="rgba(255,249,239,.35)" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="47" rx="27" ry="18" fill="#d9c6b0"/><ellipse cx="40" cy="45" rx="23" ry="14" fill="#6e2812"/><ellipse cx="40" cy="44" rx="20" ry="11" fill="#8c3619"/><rect x="27" y="39" width="9" height="7" rx="3" fill="#421609"/><rect x="43" y="41" width="10" height="7" rx="3" fill="#421609"/><circle cx="37" cy="48" r="4.5" fill="#f3bd4f"/><circle cx="48" cy="37" r="3.5" fill="#ea731e"/><circle cx="29" cy="48" r="2.5" fill="#52a847"/></svg>`,
  emp_2: `<svg viewBox="0 0 80 80"><defs><radialGradient id="g4" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#4e1610"/><stop offset="100%" stop-color="#140403"/></radialGradient></defs><rect width="80" height="80" fill="url(#g4)"/><path d="M12 52c0-16 11-28 25-28s25 12 25 28z" fill="#d98722"/><path d="M18 56c0-16 11-28 25-28s25 12 25 28z" fill="#f0a838"/><path d="M22 54c4-11 12-19 21-19s17 8 21 19" fill="none" stroke="#fff2c2" stroke-width="2.2" stroke-dasharray="3 3"/></svg>`,
  wings_5: `<svg viewBox="0 0 80 80"><defs><radialGradient id="g5" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#4e1610"/><stop offset="100%" stop-color="#140403"/></radialGradient></defs><rect width="80" height="80" fill="url(#g5)"/><ellipse cx="30" cy="33" rx="15" ry="8.5" transform="rotate(-24 30 33)" fill="#c96518"/><ellipse cx="49" cy="46" rx="15" ry="8.5" transform="rotate(20 49 46)" fill="#de7822"/><path d="M21 31c6-3 12-2 17 0" stroke="#ffb85c" stroke-width="2" stroke-linecap="round"/><path d="M40 44c6-2 12-1 17 2" stroke="#ffb85c" stroke-width="2" stroke-linecap="round"/></svg>`,
  emp_3: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><path d="M10 53c0-16 11-28 25-28s25 12 25 28z" fill="#c9781a"/><path d="M16 56c0-16 11-28 25-28s25 12 25 28z" fill="#e69429"/><path d="M22 59c0-16 11-28 25-28s25 12 25 28z" fill="#f7b245"/><path d="M26 57c4-11 12-19 21-19s17 8 21 19" fill="none" stroke="#fff3c7" stroke-width="2" stroke-dasharray="3 3"/></svg>`,
  wings_10: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><ellipse cx="28" cy="29" rx="13" ry="7.5" transform="rotate(-22 28 29)" fill="#cf6c1b"/><ellipse cx="52" cy="32" rx="13" ry="7.5" transform="rotate(25 52 32)" fill="#bd5d14"/><ellipse cx="40" cy="50" rx="15" ry="8.5" transform="rotate(-8 40 50)" fill="#e88628"/><path d="M31 48c7-2 13-2 19 0" stroke="#ffc46b" stroke-width="2" stroke-linecap="round"/></svg>`,
  au_jus: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><ellipse cx="40" cy="46" rx="27" ry="17" fill="#f6c445"/><ellipse cx="40" cy="43" rx="20" ry="11" fill="#6b2510"/><circle cx="34" cy="43" r="3.5" fill="#3b1206"/><circle cx="46" cy="44" r="3" fill="#3b1206"/></svg>`,
  emp_beef: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><ellipse cx="40" cy="46" rx="27" ry="17" fill="#f6c445"/><ellipse cx="40" cy="42" rx="19" ry="10" fill="#612212"/><circle cx="32" cy="42" r="3" fill="#a84322"/><circle cx="41" cy="40" r="3.5" fill="#8c3216"/><circle cx="49" cy="43" r="3" fill="#a84322"/></svg>`,
  coke_2l: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><rect x="35" y="10" width="10" height="5" rx="2" fill="#e02424"/><path d="M34 15h12l4 10v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V25z" fill="#b81414"/><rect x="30" y="33" width="20" height="14" fill="#fff9ef"/><path d="M32 40c5-3 11 3 16 0" stroke="#b81414" stroke-width="2.5" fill="none"/></svg>`,
  coke_zero_2l: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><rect x="35" y="10" width="10" height="5" rx="2" fill="#111"/><path d="M34 15h12l4 10v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V25z" fill="#161616"/><rect x="30" y="33" width="20" height="14" fill="#c81e1e"/><path d="M32 40c5-3 11 3 16 0" stroke="#fff9ef" stroke-width="2.5" fill="none"/></svg>`,
  sprite_2l: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><rect x="35" y="10" width="10" height="5" rx="2" fill="#22a849"/><path d="M34 15h12l4 10v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V25z" fill="#198739"/><rect x="30" y="33" width="20" height="14" fill="#f6c445"/><circle cx="36" cy="40" r="2.2" fill="#198739"/><circle cx="44" cy="40" r="2.2" fill="#198739"/></svg>`,
  choc_cookie: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><circle cx="40" cy="41" r="25" fill="#dfa043"/><circle cx="30" cy="33" r="4.5" fill="#2c1107"/><circle cx="48" cy="31" r="4" fill="#2c1107"/><circle cx="42" cy="45" r="5" fill="#2c1107"/><circle cx="29" cy="49" r="3.8" fill="#2c1107"/><circle cx="51" cy="50" r="4" fill="#2c1107"/></svg>`,
  reese_cookie: `<svg viewBox="0 0 80 80"><rect width="80" height="80" fill="#1b0605"/><circle cx="40" cy="41" r="25" fill="#e6a647"/><circle cx="31" cy="33" r="5" fill="#f6bd41"/><circle cx="48" cy="32" r="4.2" fill="#381609"/><circle cx="40" cy="45" r="5.5" fill="#f6bd41"/><circle cx="30" cy="49" r="3.8" fill="#381609"/><circle cx="50" cy="49" r="4.5" fill="#f6bd41"/></svg>`
};

document.getElementById("catnav").innerHTML = CATS.map(c => `<a class="nav-pill" href="#sec_${c.id}">${c.nav}</a>`).join("") + `<a class="nav-pill" href="#checkout">Pay &amp; Text</a>`;

function step(id, d) { q[id] = Math.max(0, q[id] + d); draw(); }
function toggleOpt(id) { optOn[id] = !optOn[id]; if (!q[id]) q[id] = 1; draw(); }
function setTog(id, v) { togVal[id] = v; if (!q[id]) q[id] = 1; draw(); }
function copyTag(txt, btn) {
  if (navigator.clipboard) navigator.clipboard.writeText(txt);
  const old = btn.textContent; btn.textContent = "Copied " + txt;
  setTimeout(() => btn.textContent = old, 1600);
}

function draw() {
  document.getElementById("menu").innerHTML = CATS.map(c => `<div class="sec" id="sec_${c.id}">${c.title}</div>` + c.items.map(i => {
    const unit = i.price + (i.opt && optOn[i.id] ? i.opt.add : 0);
    let extra = "";
    if (i.opt) extra = `<div class="opts"><button type="button" class="opt-btn ${optOn[i.id]?"active":""}" onclick="toggleOpt('${i.id}')">${optOn[i.id]?"✓ ":""}${i.opt.label}</button></div>`;
    if (i.toggle) extra = `<div class="opts">${i.toggle.map(t => `<button type="button" class="opt-btn ${togVal[i.id]===t?"active":""}" onclick="setTog('${i.id}','${t}')">${togVal[i.id]===t?"✓ ":""}${t}</button>`).join("")}</div>`;
    return `
      <div class="card ${q[i.id] ? "on" : ""}">
        <div class="card-top">
          <div class="thumb">${ART[i.id] || ""}</div>
          <div class="info">
            <div class="name">${i.name}</div>
            <div class="desc">${i.desc}</div>
            <div class="price-row"><span class="price">$${unit.toFixed(2)}</span>${i.badge ? `<span class="tag-mini">${i.badge}</span>` : ""}</div>
          </div>
          <div class="qty"><button type="button" onclick="step('${i.id}',-1)">−</button><span>${q[i.id]}</span><button class="plus" type="button" onclick="step('${i.id}',1)">+</button></div>
        </div>
        ${extra}
      </div>`;
  }).join("")).join("");

  let n = 0, sub = 0, picks = [];
  ALL.forEach(i => {
    if (q[i.id]) {
      const unit = i.price + (i.opt && optOn[i.id] ? i.opt.add : 0);
      const tag = i.opt && optOn[i.id] ? " [Supreme]" : (i.toggle ? ` [${togVal[i.id]}]` : "");
      n += q[i.id];
      sub += q[i.id] * unit;
      picks.push(`- ${q[i.id]} x ${i.name}${tag} ($${(q[i.id] * unit).toFixed(2)})`);
    }
  });
  const fee = n ? DEL : 0, tot = sub + fee;
  document.getElementById("lines").innerHTML = picks.length
    ? picks.join("<br>") + `<br>Delivery Fee: $${fee.toFixed(2)}`
    : "Tap <strong>+</strong> on any item above to build your order.";
  document.getElementById("tot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("btot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("bsub").textContent = `${n} ${n===1?"item":"items"} · $${fee.toFixed(2)} delivery`;
  const name = document.getElementById("name").value.trim() || "Customer";
  const addr = document.getElementById("addr").value.trim() || "Delivery";
  const note = document.getElementById("note").value.trim();
  const msg = [
    "FEED THE NEED ORDER",
    `Name: ${name}`,
    `Address: ${addr}`,
    ...(picks.length ? picks : ["- (Select items)"]),
    `Delivery Fee: $${fee.toFixed(2)}`,
    `Total: $${tot.toFixed(2)}`,
    "Pay: Cash App $feedtheneed860 or Venmo @Feed-The-Need1 (No Cash)",
    ...(note ? [`Notes: ${note}`] : [])
  ].join("\n");
  document.getElementById("sms").href = `sms:${SMS}?body=${encodeURIComponent(msg)}`;
}
draw();
let _toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

const _origCopyTag = copyTag;
copyTag = function(txt, btn) {
  _origCopyTag(txt, btn);
  showToast("Copied " + txt);
};

function syncActiveNav() {
  const pills = document.querySelectorAll("#catnav .nav-pill");
  if (!pills.length) return;
  let activeId = "";
  document.querySelectorAll("#menu .sec").forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= 130) activeId = sec.id;
  });
  pills.forEach(p => {
    const href = p.getAttribute("href") || "";
    p.classList.toggle("active", Boolean(activeId) && href === "#" + activeId);
  });
}

const _origDraw2 = draw;
draw = function() {
  _origDraw2();
  document.querySelectorAll("#menu svg path, #menu svg ellipse").forEach((el, idx) => {
    if (idx % 9 === 0) el.classList.add("steam-line");
  });
  ["tot", "btot"].forEach(id => {
    const node = document.getElementById(id);
    if (!node) return;
    node.classList.remove("pop");
    void node.offsetWidth;
    node.classList.add("pop");
  });
  syncActiveNav();
};

window.addEventListener("scroll", syncActiveNav, { passive: true });
draw();
const GRILL_IDS = new Set(["chk_sand","dbl_burg","beef_stew","emp_2","wings_5","emp_3","wings_10","au_jus","emp_beef"]);
const _origDraw3 = draw;
draw = function() {
  _origDraw3();
  document.querySelectorAll("#menu .card").forEach(card => {
    const plus = card.querySelector(".qty .plus");
    if (!plus) return;
    const m = (plus.getAttribute("onclick") || "").match(/step\('([^']+)'/);
    if (!m || !GRILL_IDS.has(m[1])) return;
    const thumb = card.querySelector(".thumb");
    if (thumb && !thumb.querySelector(".grill-wisp")) {
      thumb.insertAdjacentHTML("beforeend", '<span class="grill-wisp"></span><span class="grill-wisp w2"></span>');
    }
  });
};
draw();
function addWispsToAllThumbs() {
  document.querySelectorAll("#menu .card .thumb").forEach(thumb => {
    if (thumb.querySelector(".wisp-layer")) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "wisp-layer");
    svg.setAttribute("viewBox", "0 0 80 80");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <path class="wisp-stroke" d="M22 20c-2-4 2-6 0-10" />
      <path class="wisp-stroke s2" d="M40 18c-2-4 2-7 0-11" />
      <path class="wisp-stroke s3" d="M58 20c-2-4 2-6 0-10" />
    `;
    thumb.appendChild(svg);
  });
}

const _origDrawFinal = draw;
draw = function() {
  _origDrawFinal();
  addWispsToAllThumbs();
};
addWispsToAllThumbs();
