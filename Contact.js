let inp1  = document.getElementsByTagName("input")[0];
let inp2  = document.getElementsByTagName("input")[1];
let inp3  = document.getElementsByTagName("input")[2];
let inp4  = document.getElementsByTagName("input")[3];

let h1 = document.getElementsByTagName("h3")[0];
let h2 = document.getElementsByTagName("h3")[1];
let h3 = document.getElementsByTagName("h3")[2];

let btn = document.getElementsByTagName("button")[0];

let card = document.getElementsByClassName("cont-card")[0];

card.style.display = "none";

btn.addEventListener("click",()=>{

    if(inp1.value=="" || inp2.value=="" || inp3.value=="" || inp4.value=="" || inp4.value.length >10 ){
        alert("Enter All the Details!!!")
    }
    else{
        card.style.display = "block";
        h1.innerText = `Name : ${inp1.value + inp2.value}`;
        h2.innerText = `Email : ${inp3.value}`;
        h3.innerText = `Contact : ${inp4.value}`;
    
        inp1.value = "";
        inp2.value = "";
        inp3.value = "";
        inp4.value = "";
    
        setTimeout(()=>{
         card.style.display = "none";
        },5000)

    }
})