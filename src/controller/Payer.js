const Nom=document.getElementById("Nom");
const montant=document.getElementById("montant");
const btn=document.getElementById("btn");
const current=JSON.parse(sessionStorage.getItem("currentUser"));

btn.addEventListener("click",handleclick);
function handleclick(){
    const montantValue = Number(montant.value);
     const checkSolde = new Promise((resolve, reject) => {
        if (montantValue > 0 && montantValue <= current.balance) {
            resolve(montantValue);
        } else {
            reject("Montant invalide ou solde insuffisant");
        }
    });
        checkSolde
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
