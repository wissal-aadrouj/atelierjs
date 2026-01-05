const message=document.getElementById("welcome_message");
const balance=document.getElementById("balance");
const transactions=document.querySelector("#transactions");
const recharger=document.getElementById("recharger");
const payer=document.getElementById("payer");
const selection=document.getElementById("selection");
const btntrans=document.getElementById("transferer");
const current=JSON.parse(sessionStorage.getItem("currentUser"));
message.textContent="Welcome "+ current.name;
balance.textContent=current.balance+" MAD";
import { finddata } from "../Model/Data.js";

console.log(transactions);

function viderTrans() {
  while (transactions.rows.length > 1) {
    transactions.deleteRow(1);
  }
}

function affichertransaction(tab){
    viderTrans();
    tab.forEach(element => {
        const row =document.createElement("tr");
        row.innerHTML=`<td>${element.date}</td>
        <td>${element.title}</td>
        <td>${element.type}</td>
        <td>${element.amount}</td>
        `;
        transactions.appendChild(row);
    });

}
affichertransaction(current.transaction);

function select(table){
    
if(selection.value==="Tous"){
    affichertransaction(table);
}else if(selection.value=="Entrée"){
        const t1=table.filter(element=>element.type==="+");
        affichertransaction(t1);
}else if(selection.value=="Sortie"){
    const t2=table.filter(element=>element.type==="-");
    affichertransaction(t2);
}
}

selection.addEventListener("change",()=>{select(current.transaction)});


btntrans.addEventListener("click",()=>{
    window.location.href="/src/View/Transferer.html";
});

payer.addEventListener("click",()=>{
    window.location.href="/src/View/Payer.html";
});

recharger.addEventListener("click",()=>{
    window.location.href="/src/View/Recharger.html";
});
 

