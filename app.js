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
  { title: "Dessert", items: [
    { id:"choc_cookie", name:"Jumbo Hershey Chocolate Chip Cookie", desc:"Fresh jumbo cookie.", price:2.25 },
    { id:"reese_cookie", name:"Jumbo Reese's Peanut Butter Cup Cookie", desc:"Fresh jumbo cookie.", price:2.25 }
  ]}
];
const ALL = CATS.flatMap(c => c.items);
const q = Object.fromEntries(ALL.map(i => [i.id, 0]));
function step(id, d) { q[id] = Math.max(0, q[id] + d); draw(); }
function draw() {
  document.getElementById("menu").innerHTML = CATS.map(c => `<div class="sec">${c.title}</div>` + c.items.map(i => `
    <div class="row ${q[i.id] ? "on" : ""}">
      <div><div class="name">${i.name}</div><div class="desc">${i.desc}</div><div class="price">$${i.price.toFixed(2)}</div></div>
      <div class="qty"><button type="button" onclick="step('${i.id}',-1)">−</button><span style="min-width:18px;text-align:center;font-weight:900;">${q[i.id]}</span><button class="plus" type="button" onclick="step('${i.id}',1)">+</button></div>
    </div>`).join("")).join("");
  let n = 0, sub = 0, picks = [];
  ALL.forEach(i => { if (q[i.id]) { n += q[i.id]; sub += q[i.id] * i.price; picks.push(`- ${q[i.id]}x ${i.name} ($${(q[i.id]*i.price).toFixed(2)})`); }});
  const fee = n ? DEL : 0, tot = sub + fee;
  document.getElementById("lines").innerHTML = picks.length ? picks.join("<br>") + `<br>Lobby Delivery: $${fee.toFixed(2)}` : "Tap + on any item above to build your order.";
  document.getElementById("tot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("btot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("bsub").textContent = `${n} ${n===1?"item":"items"} · $${fee.toFixed(2)} lobby delivery`;
  const name = document.getElementById("name").value.trim() || "Customer";
  const addr = document.getElementById("addr").value.trim() || "Lobby Delivery";
  const note = document.getElementById("note").value.trim();
  const msg = ["FEED THE NEED ORDER", `Name: ${name}`, `Address: ${addr}`, ...(picks.length ? picks : ["- (Select items)"]), `Lobby Delivery: $${fee.toFixed(2)}`, `Total: $${tot.toFixed(2)}`, "Pay: Cash App $feedtheneed860 or Venmo @Feed-The-Need1 (No Cash)", ...(note ? [`Notes: ${note}`] : [])].join("\n");
  document.getElementById("sms").href = `sms:${SMS}?body=${encodeURIComponent(msg)}`;
}
draw();
