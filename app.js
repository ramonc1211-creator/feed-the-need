const DEL = 3.99;
const ITEMS = [
  { id:"rice", name:"Yellow Spanish Rice & Gandules Plate", desc:"Fresh, never-frozen seasoned yellow Spanish rice with gandules.", price:11.00 },
  { id:"stew", name:"Hearty Beef Stew & Spanish Rice Plate", desc:"Slow-simmered beef stew with seasoned yellow Spanish rice & gandules.", price:14.00 },
  { id:"emp", name:"Crispy Empanadas (3 Pack)", desc:"Golden, fresh-cooked empanadas made hot to order.", price:9.00 },
  { id:"wings", name:"Crispy Chicken Wings & Spanish Rice", desc:"Hot wings paired with seasoned yellow Spanish rice & gandules.", price:13.50 },
  { id:"burger", name:"Hot Classic Burger", desc:"Fresh, never-frozen seasoned burger cooked hot to order.", price:10.50 }
];
const q = Object.fromEntries(ITEMS.map(i => [i.id, 0]));
function step(id, d) { q[id] = Math.max(0, q[id] + d); draw(); }
function draw() {
  document.getElementById("menu").innerHTML = ITEMS.map(i => `
    <div class="row ${q[i.id] ? "on" : ""}">
      <div><strong style="font-size:15px;">${i.name}</strong><p style="margin-top:2px;font-size:12.5px;">${i.desc}</p><div class="price">$${i.price.toFixed(2)}</div></div>
      <div class="qty"><button type="button" onclick="step('${i.id}',-1)">−</button><span style="min-width:18px;text-align:center;font-weight:800;">${q[i.id]}</span><button class="plus" type="button" onclick="step('${i.id}',1)">+</button></div>
    </div>`).join("");
  let n = 0, sub = 0, picks = [];
  ITEMS.forEach(i => { if (q[i.id]) { n += q[i.id]; sub += q[i.id] * i.price; picks.push(`- ${q[i.id]}x ${i.name} ($${(q[i.id]*i.price).toFixed(2)})`); }});
  const fee = n ? DEL : 0, tot = sub + fee;
  document.getElementById("lines").innerHTML = picks.length ? picks.join("<br>") + `<br>Delivery: $${fee.toFixed(2)}` : "Tap + on any plate above to build your order.";
  document.getElementById("tot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("btot").textContent = `$${tot.toFixed(2)}`;
  document.getElementById("bsub").textContent = `${n} ${n===1?"plate":"plates"} · $${fee.toFixed(2)} delivery`;
  const name = document.getElementById("name").value.trim() || "Customer";
  const addr = document.getElementById("addr").value.trim() || "Wethersfield / Rocky Hill";
  const note = document.getElementById("note").value.trim();
  const msg = ["FEED THE NEED ORDER", `Name: ${name}`, `Address: ${addr}`, ...(picks.length ? picks : ["- (Select plates)"]), `Delivery: $${fee.toFixed(2)}`, `Total: $${tot.toFixed(2)}`, "Pay: Cash App $feedtheneed860 or Venmo @Feed-The-Need1", ...(note ? [`Notes: ${note}`] : [])].join("\n");
  document.getElementById("sms").href = `sms:?body=${encodeURIComponent(msg)}`;
}
draw();
