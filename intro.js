 const b1=document.getElementById("box1");
 const b2=document.getElementById("box2");
 const b3=document.getElementById("box3");
const b4=document.getElementById("box4");
const b5=document.getElementById("box5");
const b6=document.getElementById("box6");
 const b7=document.getElementById("box7");
 const b8=document.getElementById("box8");
const b9=document.getElementById("box9");
const b10=document.getElementById("box10");
const b11=document.getElementById("box11");
const boxes=document.querySelector(".boxes")
const ans=document.getElementById("answer");
 const b15=document.getElementById("box15");
 const removed =document.querySelector(".remove")
 let operator;
let n1="";
let n2="";
let flag=false;
let expression="";


 boxes.addEventListener("click",(event)=>{
       
    const op =event.target.textContent;

   if(op=="="){
    ans.value=values(op);
    expression="";
   }
    else{
        expression=expression + op;
      ans.value=expression;
      values(op);

    }
   
   
   
 })
 
removed.addEventListener("click",(event)=>{
   event.stopPropagation();
    ans.value=" ";
    n1="";
    n2="";
    operator="";
    flag=false;
    expression="";
    
})
 





 function values(op){


    if(isNaN(op)){
        
        if(op=="="){

            flag=false;
       return calculator(operator,n1,n2);
        }
    else{
        operator=op;
        flag=true;
        return operator;
    }
       

    }

    

   
    else {
    if(flag==true){
        n2=n2+op;
        return n2;
    }
    else{
           n1= n1 + op;
        return n1;
    }
      
     

      
    }

  


 }



 


function calculator(op,n1,n2){
let num1=Number(n1);
let num2=Number(n2);


if(op=="+"){
 return num1+num2;

}
 else if(op=="-"){
  return num1-num2;
 }

 else if(op=="*"){
    return num1*num2;

 }
 else if(op=="/"){
    if(num1>num2){return num1/num2}
    else{return "syntax error"}
    
 }

else{
    return "no operation";
 }
}




