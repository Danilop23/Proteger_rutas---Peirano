export const PRODUCTS = [
{
 id:1,
 name:"Pizza",
 price:1500,
 category:"Comidas"
},
{
 id:2,
 name:"Hamburguesa",
 price:1800,
 category:"Comidas"
},
{
 id:3,
 name:"Coca Cola",
 price:900,
 category:"Bebidas"
},
{
 id:4,
 name:"Agua",
 price:500,
 category:"Bebidas"
}
];

export function getCategories(){
 return ["Comidas","Bebidas"];
}