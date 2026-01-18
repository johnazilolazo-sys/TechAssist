// orders.js
function renderOrders(){
  const orders=JSON.parse(localStorage.getItem("orders"))||[];
  const d=document.getElementById("orders");
  d.innerHTML="";
  orders.forEach(o=>{
    let itemsList = o.items.map(id => {
      const p = products.find(p => p.id === id);
      return p ? p.name : 'Unknown';
    }).join(', ');
    d.innerHTML+=`<p>${o.date} - Items: ${itemsList}</p>`;
  });
}