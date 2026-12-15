const DEL = 3.99, SMS = "8608557042";
const CATS = [
  { title: "Hot Plates (Incl. Spanish Yellow Rice & Beans)", items: [
    { id:"chk_sand", name:"1. Chicken Sandwich", desc:"Crispy chicken patty, bun & lettuce (Supreme +$1.00).", price:9.50 },
    { id:"dbl_burg", name:"2. Double Burger", desc:"Two juicy patties on toasted bun w/ cheese (w/ or w/o cheese).", price:9.50 },
    { id:"beef_stew", name:"3. Slow-Cooked Beef Stew", desc:"Tender beef simmered w/ celery, potatoes & carrots.", price:10.50 },
    { id:"emp_2", name:"4. 2 Beef Empanadas", desc:"Golden-fried seasoned beef empanadas (Supreme +$1.00).", price:9.50 },
    { id:"wings_5", name:"5. 5 Chicken Wings", desc:"Crispy seasoned wings served hot.", price:10.50 }
  ]},
  { title: "Sides & Solo Packs (No Rice/Beans)", items: [
    { id:"emp_3", name:"3 Giant Beef Empanadas", desc:"Solo pack—no rice or beans.", price:10.00 },
    { id:"wings_10", name:"10-Piece Chicken Wings", desc:"Wings only—no rice or beans.", price:11.50 }
  ]},
  { title: "Rice Toppers", items: [
    { id:"au_jus", name:"Beef Stew Au Jus on Rice", desc:"Savory beef gravy topper on rice.", price:1.50 },
    { id:"emp_beef", name:"Seasoned Empanada Beef on Rice", desc:"Seasoned beef topper on rice.", price:2.00 }
  ]},
  { title: "Drinks (2-Liter Bottles)", items: [
    { id:"coke_2l", name:"Coca-Cola (2-Liter Bottle)", desc:"Chilled 2-liter Coca-Cola bottle.", price:3.70 },
    { id:"coke_zero_2l", name:"Coca-Cola Zero Sugar (2-Liter Bottle)", desc:"Chilled 2-liter Coke Zero Sugar bottle.", price:3.70 },
    { id:"sprite_2l", name:"Sprite (2-Liter Bottle)", desc:"Chilled 2-liter Sprite lemon-lime bottle.", price:3.70 }
  ]},
  { title: "Dessert", items: [
    { id:"choc_cookie", name:"Jumbo Hershey Chocolate Chip Cookie", desc:"Fresh jumbo cookie.", price:2.25 },
    { id:"reese_cookie", name:"Jumbo Reese's Peanut Butter Cup Cookie", desc:"Fresh jumbo cookie.", price:2.25 }
  ]}
];
const ALL = CATS.flatMap(c => c.items);
const q = Object.fromEntries(ALL.map(i => [i.id, 0]));
const ART = {
  chk_sand: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><path d="M13 28c0-9 8-15 19-15s19 6 19 15z" fill="#e59a3c"/><rect x="12" y="30" width="40" height="7" rx="3.5" fill="#d9771c"/><path d="M12 37c4 3 8 0 12 2s8-1 12 1 8-1 16-2v6H12z" fill="#4aa649"/><rect x="13" y="43" width="38" height="8" rx="4" fill="#c87d28"/></svg>',
  dbl_burg: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><path d="M13 24c0-8 8-13 19-13s19 5 19 13z" fill="#d88b32"/><rect x="12" y="26" width="40" height="6" rx="3" fill="#6b2b18"/><rect x="13" y="32" width="38" height="4" rx="2" fill="#f5c342"/><rect x="12" y="36" width="40" height="6" rx="3" fill="#592212"/><rect x="13" y="44" width="38" height="8" rx="4" fill="#c77924"/></svg>',
  beef_stew: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><ellipse cx="32" cy="36" rx="21" ry="15" fill="#5c2312"/><ellipse cx="32" cy="33" rx="17" ry="11" fill="#7d3218"/><circle cx="25" cy="31" r="4" fill="#3c150a"/><circle cx="38" cy="32" r="4.5" fill="#3c150a"/><circle cx="31" cy="38" r="3.5" fill="#f0b84b"/><circle cx="39" cy="26" r="2.8" fill="#ea7b24"/></svg>',
  emp_2: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><path d="M12 42c0-13 9-23 20-23s20 10 20 23z" fill="#e0942c"/><path d="M15 41c4-9 10-16 17-16s13 7 17 16" fill="none" stroke="#fff3c4" stroke-width="2" stroke-dasharray="3 3"/><rect x="11" y="42" width="42" height="5" rx="2.5" fill="#b86d14"/></svg>',
  wings_5: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><ellipse cx="25" cy="27" rx="11" ry="6.5" transform="rotate(-22 25 27)" fill="#cf7924"/><ellipse cx="39" cy="37" rx="11" ry="6.5" transform="rotate(18 39 37)" fill="#b86318"/><circle cx="22" cy="25" r="2" fill="#ffd269"/><circle cx="41" cy="36" r="2" fill="#ffd269"/></svg>',
  emp_3: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><path d="M10 43c0-15 10-25 22-25s22 10 22 25z" fill="#e69b2e"/><path d="M14 42c4-11 11-18 18-18s14 7 18 18" fill="none" stroke="#ffe599" stroke-width="2" stroke-dasharray="3 3"/><rect x="9" y="43" width="46" height="5" rx="2.5" fill="#ad6310"/></svg>',
  wings_10: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><ellipse cx="23" cy="24" rx="9" ry="5.5" transform="rotate(-20 23 24)" fill="#d67f26"/><ellipse cx="41" cy="26" rx="9" ry="5.5" transform="rotate(24 41 26)" fill="#c26c1c"/><ellipse cx="32" cy="40" rx="10" ry="6" transform="rotate(-8 32 40)" fill="#e08b2e"/></svg>',
  au_jus: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><ellipse cx="32" cy="36" rx="21" ry="14" fill="#f5c342"/><ellipse cx="32" cy="34" rx="16" ry="9" fill="#6b2812"/><circle cx="28" cy="34" r="3" fill="#3b1408"/><circle cx="36" cy="35" r="2.5" fill="#3b1408"/></svg>',
  emp_beef: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><ellipse cx="32" cy="36" rx="21" ry="14" fill="#f5c342"/><ellipse cx="32" cy="33" rx="15" ry="8" fill="#5e2414"/><circle cx="26" cy="33" r="2.5" fill="#9e3f20"/><circle cx="33" cy="32" r="3" fill="#853218"/><circle cx="39" cy="34" r="2.5" fill="#9e3f20"/></svg>',
  coke_2l: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><rect x="23" y="14" width="18" height="38" rx="6" fill="#c81e1e"/><rect x="23" y="25" width="18" height="11" fill="#fff8ec"/><circle cx="32" cy="30.5" r="3" fill="#c81e1e"/></svg>',
  coke_zero_2l: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><rect x="23" y="14" width="18" height="38" rx="6" fill="#181818"/><rect x="23" y="25" width="18" height="11" fill="#c81e1e"/><circle cx="32" cy="30.5" r="3" fill="#fff8ec"/></svg>',
  sprite_2l: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><rect x="23" y="14" width="18" height="38" rx="6" fill="#1e8e3e"/><rect x="23" y="25" width="18" height="11" fill="#f5c342"/><circle cx="28" cy="30.5" r="1.8" fill="#1e8e3e"/><circle cx="36" cy="30.5" r="1.8" fill="#1e8e3e"/></svg>',
  choc_cookie: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><circle cx="32" cy="32" r="20" fill="#d99438"/><circle cx="24" cy="26" r="3.5" fill="#2b1208"/><circle cx="38" cy="24" r="3" fill="#2b1208"/><circle cx="34" cy="35" r="4" fill="#2b1208"/><circle cx="23" cy="38" r="3" fill="#2b1208"/><circle cx="41" cy="39" r="3.2" fill="#2b1208"/></svg>',
  reese_cookie: '<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#2a0b08"/><circle cx="32" cy="32" r="20" fill="#e29d3b"/><circle cx="25" cy="26" r="4" fill="#f5b841"/><circle cx="38" cy="25" r="3.5" fill="#3b190c"/><circle cx="32" cy="36" r="4.5" fill="#f5b841"/><circle cx="24" cy="38" r="3" fill="#3b190c"/><circle cx="40" cy="38" r="3.5" fill="#f5b841"/></svg>'
};
function step(id, d) { q[id] = Math.max(0, q[id] + d); draw(); }
function draw() {
  document.getElementById("menu").innerHTML = CATS.map(c => `<div class="sec">${c.title}</div>` + c.items.map(i => `
    <div class="row ${q[i.id] ? "on" : ""}">
      <div class="thumb">${ART[i.id] || ""}</div>
      <div class="item-main"><div class="name">${i.name}</div><div class="desc">${i.desc}</div><div class="price">$${i.price.toFixed(2)}</div></div>
      <div class="qty"><button type="button" onclick="step('${i.id}',-1)">−</button><span style="min-width:18px;text-align:center;font-weight:900;">${q[i.id]}</span><button class="plus" type="button" onclick="step('${i.id}',1)">+</button></div>
    </div>`).join("")).join("");
  let n = 0, sub = 0, picks = [];
  ALL.forEach(i => { if (q[i.id]) { n += q[i.id]; sub += q[i.id] * i.price; picks.push(`- ${q[i.id]} x ${i.name} ($${(q[i.id]*i.price).toFixed(2)})`); } });
  const fee = n ? DEL : 0, tot = sub + fee;
  document.getElementById("lines").innerHTML = picks.length ? picks.join("<br>") + `<br>Delivery Fee: $${fee.toFixed(2)}` : "Tap + on at least one item above before sending your order text.";
  document.getElementById("tot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("btot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("bsub").textContent = `${n} ${n===1?"item":"items"} · $${fee.toFixed(2)} delivery`;
  const name = document.getElementById("name").value.trim() || "Customer";
  const addr = document.getElementById("addr").value.trim() || "Delivery";
  const note = document.getElementById("note").value.trim();
  const msg = ["FEED THE NEED ORDER", `Name: ${name}`, `Address: ${addr}`, ...(picks.length ? picks : ["- (Select items)"]), `Delivery Fee: $${fee.toFixed(2)}`, `Total: $${tot.toFixed(2)}`, "Pay: Cash App $feedtheneed860 or Venmo @Feed-The-Need1 (No Cash)", ...(note ? [`Notes: ${note}`] : [])].join("\n");
  document.getElementById("sms").href = `sms:${SMS}?body=${encodeURIComponent(msg)}`;
}
draw();
