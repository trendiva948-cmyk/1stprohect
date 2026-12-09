let url = "https://github.io";
let items = [
  ["Notebook", 80, "book.jpg"], ["Pens", 50, "pens.jpg"], ["Pencils", 30, "pencil.jpg"],
  ["Erasers", 20, "eraser.jpg"], ["Highlighters", 60, "highlight.jpg"],
  ["Geometry Box", 120, "geometry.jpg"], ["Ruler", 25, "rular.jpg"]
];
let cart = [];

function go(id) {
  document.querySelectorAll(".page").forEach(p => p.hidden = true);
  document.getElementById(id).hidden = false;
}
function t(title, btn) { lt.innerText = title; lb.innerText = btn; }

grid.innerHTML = items.map((p, i) => `
  <div class="pcard">
    <img src="${url + p[2]}">
    <h3 style="margin-top:8px">${p[0]}</h3>
    <p>₹${p[1]}</p>
    <button class="btn" onclick="add(${i})">Buy Now</button>
  </div>`).join("");

function add(i) {
  cart.push(items[i]);
  cnt.innerText = cart.length;
  clist.innerHTML = cart.map(c => `<p><b>${c[0]}</b> — ₹${c[1]}</p>`).join("");
  tot.innerText = cart.reduce((s, c) => s + c[1], 0);
  go("cart");
}

function place() {
  if (!cart.length) return alert("Cart is empty!");
  olist.innerHTML = `<p><b>Order ID: #PP12345</b> | Status: <span style="background:#c87d32;color:#fff;padding:2px 8px;border-radius:10px">On the Way</span></p><p>● Order Placed ── ● Shipped ── ○ Out for Delivery ── ○ Delivered</p><hr>` + clist.innerHTML + `<h4>Total: ₹${tot.innerText}</h4>`;
  cart = []; cnt.innerText = 0; clist.innerHTML = ""; tot.innerText = 0;
  alert("🎉 Order Placed!"); go("orders");
}
