
function UpdateSolde(exp,montant){
    return new Promise((resolve,reject)=>{
        if(montant>0){
            exp.balance+=montant;
            resolve("Solde successfully updated");
        }else{
            reject("Montant invalide");
        }
    });
}

function UpdateTransaction(exp,montant,Nom){
    return new Promise((resolve,reject)=>{
        const trans={
        type: "+",
        title: `Transfert from ${Nom}`,
        date: new Date().toLocaleString(),
        amount: montant,
        status: "success"
         };
        exp.transaction.push(trans);
        sessionStorage.setItem("currentUser", JSON.stringify(exp));
        resolve("transaction updated");
    });

}

async function recharger(exp,montant,Nom){
     const message1=await UpdateSolde(exp,montant);
     alert(message1);
     const message2=await UpdateTransaction(exp,montant,Nom);
     alert(message2);
}

export {recharger};