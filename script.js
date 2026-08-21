function scrollToOrder(){
document.getElementById("order").scrollIntoView({
behavior:"smooth"
});
}

document.getElementById("orderForm").addEventListener("submit", async function(e){

e.preventDefault();

const order = {
name:document.getElementById("name").value,
email:document.getElementById("email").value,
service:document.getElementById("service").value,
description:document.getElementById("description").value
};

const res = await fetch("/order",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(order)
});

const data = await res.json();

alert(data.message);

});