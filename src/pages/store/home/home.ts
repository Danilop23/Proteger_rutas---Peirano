import { PRODUCTS } from "../../../data/data.ts";

const container = document.getElementById("products")!;
const searchInput = document.getElementById("search") as HTMLInputElement;
const categoryFilter = document.getElementById("categoryFilter") as HTMLSelectElement;



function render(products:any[]){

container.innerHTML="";

products.forEach(product=>{

container.innerHTML += `
<div>
<h3>${product.name}</h3>

<p>$${product.price}</p>

<button onclick="addToCart(${product.id})">
Agregar
</button>

<hr>
</div>
`;

});

}



// búsqueda
searchInput.addEventListener("input",()=>{

const text=searchInput.value.toLowerCase();

const filtered=PRODUCTS.filter(product =>
product.name.toLowerCase().includes(text)
);

render(filtered);

});



// filtro categorías
categoryFilter.addEventListener("change",()=>{

if(categoryFilter.value==="all"){
render(PRODUCTS);
}else{

const filtered=PRODUCTS.filter(
p=>p.category===categoryFilter.value
);

render(filtered);

}

});



// carrito básico
(window as any).addToCart=(id:number)=>{

let cart=JSON.parse(
localStorage.getItem("cart") || "[]"
);

const product=PRODUCTS.find(
p=>p.id===id
);

const existing=cart.find(
(item:any)=>item.id===id
);

if(existing){
existing.quantity++;
}else{
cart.push({
...product,
quantity:1
});
}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Producto agregado al carrito");

};


render(PRODUCTS);