import { finddata } from "../Model/Data.js";
const emailinput=document.getElementById("mail");
const passwordinput=document.getElementById("password");
const res=document.getElementById("result");
const btninput=document.getElementById("submitbtn");


btninput.addEventListener("click",handleconnec);
function handleconnec(){
let email=emailinput.value;
let password= passwordinput.value;
let user=finddata(email,password);
    btninput.textContent="loading....";

    //console.log(user);
   if(!user){
        setTimeout(()=>{
            res.textContent="email ou password incorrect";
            res.style.color="red";
            btninput.textContent="se connecter";
        },1000);
    }else{
        setTimeout(()=>{
            res.textContent="success";
            res.style.color="green";
            sessionStorage.setItem("currentUser",JSON.stringify(user));
            window.location.href="/src/View/dashboard.html";
        },2000);
    }


}
