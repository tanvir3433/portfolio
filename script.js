fetch("data.json")
.then(response => response.json())
.then(data => {

document.getElementById("json-data").innerHTML =
JSON.stringify(data, null, 4);

document.querySelector(".content h1").innerHTML = data.name;

document.querySelector(".content h3").innerHTML = data.title;

document.querySelector(".content p").innerHTML = data.description;

})
.catch(error => {

document.getElementById("json-data").innerHTML =
"JSON File Not Found!";

});

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

link.addEventListener("click", function(){

navLinks.forEach(item => item.classList.remove("active"));

this.classList.add("active");

});

});

window.addEventListener("scroll", () => {

const cards = document.querySelectorAll(".card,.project");

cards.forEach(card => {

const position = card.getBoundingClientRect().top;

const screen = window.innerHeight;

if(position < screen - 100){

card.style.opacity = "1";

card.style.transform = "translateY(0px)";

}

});

});

document.querySelectorAll(".card,.project").forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition=".7s";

});