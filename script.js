
let x=document.getElementById("main");
let images=[
    "https://i.pinimg.com/736x/c5/77/99/c5779904a839e55c9592426d0c9ce5ca.jpg",
    "https://i.pinimg.com/736x/a1/c9/4f/a1c94f4f4838d5f6c2184f7b762c705e.jpg",
    "https://i.pinimg.com/736x/d4/dd/ff/d4ddff4623a498f548e35cad28f7abda.jpg",
    "https://i.pinimg.com/1200x/d3/3a/b8/d33ab825982f89553778a94fd879b165.jpg",
    "https://i.pinimg.com/736x/77/c1/68/77c168b8829668aa6d157853f874aeca.jpg"];

    var s="";
for(let i=0;i<60;i++){
    let y=Math.floor(Math.random()*5);
    s+=`<div class="card"><img src="${images[y]}"></div>`;
}
x.innerHTML=s;
let cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function () {
        card.style.transform = "rotateY(180deg)";
    });
});













//squratle
//https://i.pinimg.com/736x/c5/77/99/c5779904a839e55c9592426d0c9ce5ca.jpg

//pikachu
//https://i.pinimg.com/736x/a1/c9/4f/a1c94f4f4838d5f6c2184f7b762c705e.jpg
//charizaed
//https://i.pinimg.com/736x/d4/dd/ff/d4ddff4623a498f548e35cad28f7abda.jpg
//bulbasor
//https://i.pinimg.com/1200x/d3/3a/b8/d33ab825982f89553778a94fd879b165.jpg

//torous
//https://i.pinimg.com/736x/77/c1/68/77c168b8829668aa6d157853f874aeca.jpg