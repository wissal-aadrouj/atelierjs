import { finduser } from "../Model/Data.js";
const Nom=document.getElementById("Nom");
const Rib=document.getElementById("rib");
const montant=document.getElementById("montant");
const btn=document.getElementById("btnEnv");
const current=JSON.parse(sessionStorage.getItem("currentUser"));
btn.addEventListener("click",handleEnv);

 function handleEnv() {

    const montantValue = Number(montant.value);

    const checkUser = new Promise((resolve, reject) => {
        if (finduser(Nom.value, Rib.value)) {
            resolve();
        } else {
            reject("Cet utilisateur n'existe pas");
        }
    });

    const checkSolde = new Promise((resolve, reject) => {
        if (montantValue > 0 && montantValue <= current.balance) {
            resolve(montantValue);
        } else {
            reject("Montant invalide ou solde insuffisant");
        }
    });

    checkUser
        .then(() => checkSolde)
        .then(value => updateBalance(value))
        .catch(message => alert(message));
}

function updateBalance(montant) {
    current.balance -= montant;
    const transaction = {
        type: "-",
        title: `Transfert A ${Nom.value}`,
        date: new Date().toLocaleString(),
        amount: montant,
        status: "success"
    };

    current.transaction.push(transaction);
    sessionStorage.setItem("currentUser", JSON.stringify(current));
    alert("Transfert effectué avec succès");
}


