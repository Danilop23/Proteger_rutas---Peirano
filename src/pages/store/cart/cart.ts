const container=document.getElementById("cart")!;
const totalEl=document.getElementById("total")!;
const clearBtn=document.getElementById("clearCart")!;



function renderCart(){

const cart=JSON.parse(
localStorage.getItem("cart") || "[]"
);

container.innerHTML="";

if(cart.length===0){
container.innerHTML="<p>Carrito vacío</p>";
totalEl.textContent="";
return;
}

let total=0;

cart.forEach((item:any)=>{

total += item.price * item.quantity;

container.innerHTML += `
<div>
<h3>${item.name}</h3>

<p>Precio: $${item.price}</p>

<p>Cantidad: ${item.quantity}</p>

<hr>
</div>
`;

});

totalEl.textContent=
"Total: $" + total;

}



// vaciar carrito
clearBtn.addEventListener("click",()=>{

localStorage.removeItem("cart");

renderCart();

alert("Carrito vaciado");

});


renderCart();