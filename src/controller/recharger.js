import { recharger } from "../Services/RechargerM.js";
const mnt=document.getElementById("montant");
const Nom=document.getElementById("Nom");
const btn=document.getElementById("btn");
const current=JSON.parse(sessionStorage.getItem("currentUser"));
btn.addEventListener("click",handleBtn);


function handleBtn(){
let montant=parseFloat(mnt.value);
let nom=Nom.value;
if(montant<=0){
    alert("Montant invalide");
    return;
}
   recharger(current,montant,nom);
}

