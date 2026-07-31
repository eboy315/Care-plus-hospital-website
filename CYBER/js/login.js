const form = document.querySelector("form");

const loader = document.getElementById("loader");

const success = document.getElementById("success");

const error = document.getElementById("error");

form.addEventListener("submit",function(e){

e.preventDefault();

const email=document.querySelector('input[name="email"]').value.trim();

const password=document.querySelector('input[name="password"]').value.trim();

loader.style.display="flex";

setTimeout(()=>{

loader.style.display="none";

if(email==="admin@gmail.com" && password==="123456"){

success.classList.add("show");

setTimeout(()=>{

window.location="web3.html";

},2000);

}else{

error.classList.add("show");

setTimeout(()=>{

error.classList.remove("show");

},3000);

}

},2000);

});

document.querySelector(".google").onclick=()=>{

    alert("Google Sign-In Coming Soon!");
    
    }
    
    document.querySelector(".github").onclick=()=>{
    
    alert("GitHub Login Coming Soon!");
    
    }
    
    document.querySelector(".metamask").onclick=()=>{
    
    alert("Connecting MetaMask...");
    
    }