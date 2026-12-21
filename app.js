function ftnArt(name, id){
  const label = String(name || "Dish").replace(/[<>&"]/g, "").slice(0, 18);
  const initial = (label[0] || "F").toUpperCase();
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'>"
    + "<defs><radialGradient id='g' cx='50%' cy='35%' r='65%'>"
    + "<stop offset='0%' stop-color='#f7df9c' stop-opacity='.35'/>"
    + "<stop offset='100%' stop-color='#120e0a'/></radialGradient></defs>"
    + "<rect width='240' height='240' fill='url(#g)'/>"
    + "<circle cx='120' cy='102' r='52' fill='none' stroke='#e5be6b' stroke-opacity='.6' stroke-width='3'/>"
    + "<text x='120' y='115' text-anchor='middle' fill='#f7df9c' font-family='Georgia,serif' font-size='36' font-weight='700'>" + initial + "</text>"
    + "<text x='120' y='198' text-anchor='middle' fill='#e5be6b' font-family='sans-serif' font-size='15' font-weight='700'>" + label + "</text></svg>";
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const DEL=3.5,SMS="8608557042",PK="ftn_pay_v2",ALL=CATS.flatMap(c=>c.items||[]),q=Object.fromEntries(ALL.map(i=>[i.id,0])),optOn={};let _t;
const toast=m=>{const e=document.getElementById("toast");if(!e)return;e.textContent=m;e.classList.add("show");clearTimeout(_t);_t=setTimeout(()=>e.classList.remove("show"),1500)};
const step=(id,d)=>{q[id]=Math.max(0,(q[id]||0)+d);const e=document.getElementById("qty_"+id);if(e)e.textContent=q[id];draw()};
const toggleOpt=id=>{optOn[id]=!optOn[id];if(!q[id])q[id]=1;draw()};
const copyTag=(t,b)=>{navigator.clipboard?.writeText(t).catch(()=>{});const o=b.textContent;b.textContent="Copied";toast("Copied "+t);setTimeout(()=>b.textContent=o,1100)};
const goCheckout=()=>document.getElementById("checkout")?.scrollIntoView({behavior:"smooth"});
const markPaid=m=>{sessionStorage.setItem(PK,m);const c=document.getElementById("paid-confirm");if(c)c.checked=true;syncGate();draw()};
function syncGate(){const c=document.getElementById("paid-confirm"),s=document.getElementById("sms"),st=document.getElementById("gate-status"),m=sessionStorage.getItem(PK)||"",ok=Boolean(m)||Boolean(c&&c.checked);if(s){s.classList.toggle("locked",!ok);s.setAttribute("aria-disabled",String(!ok))}if(st)st.textContent=ok?`Unlocked (${m||"Confirmed"}) — tap below.`:"Locked until paid or confirmed."}
function renderMenu(){const nav=document.getElementById("catnav"),main=document.getElementById("menu");if(nav)nav.innerHTML=CATS.map((c,i)=>`<a class="nav-pill${i?"":" active"}" href="#sec_${c.id}">${c.nav||c.title}</a>`).join("");if(main)main.innerHTML=CATS.map(c=>`<section class="sec" id="sec_${c.id}"><h2 class="sec-title">${c.title||c.nav}</h2><div class="grid">${(c.items||[]).map(i=>`<article class="card"><div class="thumb"><img src="${i.img||"imgs/"+i.id+".jpg"}" alt="${i.name}" data-name="${String(i.name||"").replace(/"/g,"")}" data-id="${i.id}" onerror="this.onerror=null;this.src=ftnArt(this.dataset.name,this.dataset.id)"F")[0]}'" /></div><div><div class="card-title">${i.name}</div><div class="card-desc">${i.desc||""}</div><div class="card-price">$${Number(i.price).toFixed(2)}</div>${i.opt?`<button type="button" class="copy-btn" style="margin-top:6px" onclick="toggleOpt('${i.id}')">+ ${String(i.opt.label||"Upgrade").replace(/\(\+\$[^)]+\)/g,"").trim()} (+$${Number(i.opt.add).toFixed(2)})</button>`:""}</div><div class="qty-ctl"><button type="button" onclick="step('${i.id}',-1)">-</button><span id="qty_${i.id}">0</span><button type="button" onclick="step('${i.id}',1)">+</button></div></article>`).join("")}</div></section>`).join("")}
function draw(){let n=0,sub=0,picks=[];for(const i of ALL){const c=q[i.id]||0;if(!c)continue;const ex=i.opt&&optOn[i.id]?Number(i.opt.add||0):0,line=(Number(i.price)+ex)*c;n+=c;sub+=line;picks.push(`${c}x ${i.name}${ex?" [Upgrade]":""} — $${line.toFixed(2)}`)}const fee=n?DEL:0,tot=sub+fee,set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};const l=document.getElementById("lines");if(l)l.innerHTML=picks.length?picks.join("<br>"):"No items selected yet.";set("sub","$"+sub.toFixed(2));set("fee","$"+fee.toFixed(2));set("tot","$"+tot.toFixed(2));set("btot","$"+tot.toFixed(2));set("bsub",`${n} ${n===1?"item":"items"} • $${fee.toFixed(2)} delivery`);const name=(document.getElementById("name")?.value||"").trim()||"Customer",addr=(document.getElementById("addr")?.value||"").trim()||"Delivery",note=(document.getElementById("note")?.value||"").trim(),pay=sessionStorage.getItem(PK)||(document.getElementById("paid-confirm")?.checked?"Confirmed":"Unpaid"),body=["Feed the Need Order","Name: "+name,"Address: "+addr,picks.length?picks.join("\n"):"No items","Subtotal: $"+sub.toFixed(2),"Delivery: $"+fee.toFixed(2),"Total: $"+tot.toFixed(2),"Payment: "+pay,note?"Notes: "+note:""].filter(Boolean).join("\n"),s=document.getElementById("sms");if(s)s.href=`sms:${SMS}?body=${encodeURIComponent(body)}`;syncGate()}
renderMenu();draw();
