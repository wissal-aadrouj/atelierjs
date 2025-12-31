
let users=[
    {   email:"wissal@gmail.com" ,
        Rib:"12345",
        password:"0000",
        name:"wissal",
        balance:12650.00,
        transaction:
        [
            {type:"-",title:"achat en ligne",date:"1 sep 9:29", amount:120,status:"success"},
            {type:"+",title:"A :Ali",date:"1 sep 9:29", amount:2000,status:"failed"},
            {type:"-",title:"Restaurant",date:"1 sep 9:29", amount:80,status:"success"},
        ]
    },

    {   email:"aya@gmail.com" ,
        Rib:"12346",
        password:"1111",
        name:"aya",
        balance:10000.00,
        transaction:
        [
            {type:"-",title:"achat ticket",date:"1 sep 9:29", amount:120,status:"success"},
            {type:"+",title:"A :wissal",date:"1 sep 9:29", amount:2000,status:"failed"},
            {type:"-",title:"Restaurant",date:"1 sep 9:29", amount:80,status:"success"},
        ]
    },
     {   email:"ghita@gmail.com" ,
        Rib:"12347",
        password:"2222",
        name:"ghita",
        balance:20650.00,
        transaction:
        [
            {type:"-",title:"achat en ligne",date:"1 sep 9:29", amount:120,status:"success"},
            {type:"+",title:"A :Ali",date:"1 sep 9:29", amount:2000,status:"failed"},
            {type:"-",title:"Restaurant",date:"1 sep 9:29", amount:80,status:"success"},
        ],
    }
]

function finddata(email,password){
    let a=null;
    a=users.find(user => user.email===email&&user.password===password);
    return a;
    }

    function finduser(name,rib){
        let a=null;
         a=users.find(user => user.name===name&&user.Rib===rib);
         return a;
    }

    function updateBalance(montant,current) {
    current.balance -= montant;
     const transaction = {
        type: "-",
        title: "Transfert",
        date: new Date().toLocaleString(),
        amount: montant,
        status: "success"
    };

    current.transactions.push(transaction);
    sessionStorage.setItem("currentUser", JSON.stringify(current));
    alert("Transfert effectué avec succès");

}
    export {finddata};
    export {finduser};

