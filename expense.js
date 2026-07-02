const addTransaction=document.getElementById("add-transaction");
const listItem=document.getElementById("list");
const visibility=document.getElementById("transaction-history");
const transaction=JSON.parse(localStorage.getItem("transaction"))|| [];
const total=document.getElementById("total-button");
const totalExp=document.getElementById("total-span");
const baln=document.getElementById("Balance");
const gen=document.getElementById("gen-chart");
const ctx=document.getElementById("mychart");
let mychart;
addTransaction.addEventListener("click",add);
function add(){
visibility.style.visibility="visible";
const sal=document.getElementById("income-input").value; 
const desc=document.getElementById("desc").value;
const amt=document.getElementById("amt").value;
const getDate=document.getElementById("getdate").value;
let newTransaction={
           id:Date.now(), 
           salary:sal,
          date:getDate,
          description:desc,
          amount:amt
};
transaction.push(newTransaction);
localStorage.setItem("transaction",JSON.stringify(transaction));
const lis=document.createElement("li");
//lis.classList.add("lis-box");
const del=document.createElement("button");
del.classList.add("btn1-2");
const edit=document.createElement("button");
edit.classList.add("btn1-2");
const div=document.createElement("div");
div.classList.add("div-btn");
const spanDesc=document.createElement("span");
spanDesc.classList.add("spn");
spanDesc.append(desc);
const spanAmt=document.createElement("span");
spanAmt.classList.add("spn");
spanAmt.append(amt);
const spanDate=document.createElement("span");
spanDate.append(getDate);
spanDate.classList.add("spn");
div.append(edit,del);
edit.innerText="Edit";
del.innerText="X";
const divlis=document.createElement("div");
divlis.classList.add("lis-box");
divlis.append(spanDate,spanDesc,spanAmt,div);
lis.append(divlis);
 listItem.append(lis);
 del.addEventListener("click",function remove(){
            let id=newTransaction.id;
            const obj=transaction.findIndex(function fin(item){ 
               return item.id===id;
            });
            if(newTransaction.Expense){ 
               let newExp=newTransaction.Expense - newTransaction.amount; 
               totalExp.innerText=newExp;
               transaction.forEach(item=>{ 
                  item.Expense=newExp;
                  item.balance=item.salary-item.Expense;
               });
               baln.innerText=transaction[0].balance;
               localStorage.setItem("transaction",JSON.stringify(transaction));
            }
          transaction.splice(obj,1);
          localStorage.setItem("transaction",JSON.stringify(transaction));
          lis.remove();
          if(listItem.children.length===0){ 
           // visibility.style.display="none";
           visibility.style.visibility="hidden";
            console.log("its empty");
            total.style.visibility="hidden";
            gen.style.visibility="hidden";
          }
         // if(!listItem.lis){ 
         //    visibility.style.visibility="hidden"; 
         //    console.log("its empty") 
         //        }
        // totalExpense();
          })
 edit.addEventListener("click", function edi(){
    const id=newTransaction.id;
    const obj=transaction.find(item=>item.id===id);
     spanDesc.remove();
     spanAmt.remove();
     const inp=document.createElement("input");
        inp.classList.add("spn");
        inp.classList.add("input-span");
    //    inp.value=desc;---> it assign first value assign after each click on edit
     const inp1=document.createElement("input");
            // inp1.value=amt;
            inp1.classList.add("spn");
            inp1.classList.add("input-span");
            inp.value=spanDesc.innerText;
            inp1.value=spanAmt.innerText;
            // obj.description=inp.value;        --
            // obj.amount=inp1.value;              |
            // console.log(obj);                   |____________________________
            // localStorage.setItem("transaction",JSON.stringify(transaction));|  --->late update inlocalStorage

            // document.getElementById("desc").value=inp.value;
            // document.getElementById("amt").value=inp1.value;


            const chek=document.createElement("button");
     chek.classList.add("btn1-2");
     chek.innerHTML="done";
     div.prepend(chek);
     //divlis.append(spanDate,inp,inp1,div);// ----> doubt
     divlis.insertBefore(inp,div);
     divlis.insertBefore(inp1,div);
     edit.disabled=true;
     edit.style.backgroundColor="";
     chek.addEventListener("click",function add(){ 
         spanDesc.innerText=inp.value;
         spanAmt.innerText=inp1.value;
           obj.description=inp.value;
           obj.amount=inp1.value;
           totalExpense(); 
           if (mychart){ 
            mychart.destroy();
           graph();}
           localStorage.setItem("transaction",JSON.stringify(transaction));
        // spanDesc.remove();
        // spanAmt.remove();
        // desc="";
        // amt="";
        // desc=inp.value;
        // amt=inp1.value;
        // spanDesc.append(desc);
        // spanAmt.append(amt);
        inp.remove();
        inp1.remove();
        chek.remove();
        //divlis.prepend(spanDate,spanDesc,spanAmt); //--> my method
        divlis.insertBefore(spanDesc,div);
        divlis.insertBefore(spanAmt,div);
        edit.disabled=false;


     });
 });
 if(mychart){ 
   mychart.destroy();
   graph();
 }
 totalExpense();

}
total.addEventListener("click",totalExpense);
function totalExpense(){ 
   let sum=transaction.reduce((acc,curr)=>{ 
      return (acc+parseInt(curr.amount));
   },0);
   totalExp.innerText=sum;
   transaction.forEach(element => {
      element.Expense=sum;
      element.balance=element.salary-element.Expense;
   });
   baln.innerText=transaction[0].balance;
   document.getElementById("income-input").value=transaction[0].salary;
   localStorage.setItem("transaction",JSON.stringify(transaction));
   //console.log(transaction);

};
gen.addEventListener("click",graph);
function graph(){ 
   const newArr=transaction.map(item=>{ 
      return item.description;
   });
   const newArrAmt=transaction.map(item=>{ 
      return item.amount;  
   })

   mychart=  new Chart(ctx,{
  type: 'doughnut',
  data:{
  labels:newArr,
  datasets: [{
    label: 'Expense',
    data:newArrAmt,
    backgroundColor: [
      'rgb(255, 99, 132)',
      'rgb(54, 162, 235)',
      'rgb(255, 205, 86)'
    ],
    hoverOffset: 4
  }]
},
});
gen.disabled=true;
gen.style.cursor="not-allowed";
}

window.onload=function(){ 
  if(transaction.length===0){ 
   visibility.style.visibility="hidden";
   return;
  }  
  visibility.style.visibility="visible";
  transaction.forEach(function(newTransaction){ 
     
   const lis=document.createElement("li");
const del=document.createElement("button");
del.classList.add("btn1-2");
const edit=document.createElement("button");
edit.classList.add("btn1-2");
const div=document.createElement("div");
div.classList.add("div-btn");
const spanDesc=document.createElement("span");
spanDesc.classList.add("spn");
spanDesc.append(newTransaction.description);
const spanAmt=document.createElement("span");
spanAmt.classList.add("spn");
spanAmt.append(newTransaction.amount);
const spanDate=document.createElement("span");
spanDate.append(newTransaction.date);
spanDate.classList.add("spn");
div.append(edit,del);
edit.innerText="Edit";
del.innerText="X";
const divlis=document.createElement("div");
divlis.classList.add("lis-box");
divlis.append(spanDate,spanDesc,spanAmt,div);
lis.append(divlis);
 listItem.append(lis);

 //--- delete ---//
 del.addEventListener("click",function remove(){
            let id=newTransaction.id;
            const obj=transaction.findIndex(function fin(item){ 
               return item.id===id;
            });
            if(newTransaction.Expense){ 
               let newExp=newTransaction.Expense - newTransaction.amount; 
               totalExp.innerText=newExp;
               transaction.forEach(item=>{ 
                  item.Expense=newExp;
                  item.balance=item.salary-item.Expense;
               });
               baln.innerText=transaction[0].balance;
               localStorage.setItem("transaction",JSON.stringify(transaction));
            }
          transaction.splice(obj,1);
          localStorage.setItem("transaction",JSON.stringify(transaction));
          lis.remove();
          if(listItem.children.length===0){ 
           visibility.style.visibility="hidden";
            console.log("its empty");
            total.style.visibility="hidden";
            gen.style.visibility="hidden";
          }
          totalExpense();

  })
  //--- edit---//
  edit.addEventListener("click", function edi(){
    const id=newTransaction.id;
    const obj=transaction.find(item=>item.id===id);
     spanDesc.remove();
     spanAmt.remove();
     const inp=document.createElement("input");
        inp.classList.add( "spn","input-span");
     const inp1=document.createElement("input");
            inp1.classList.add("spn","input-span");
            inp.value=spanDesc.innerText;
            inp1.value=spanAmt.innerText;
            const chek=document.createElement("button");
     chek.classList.add("btn1-2");
     chek.innerHTML="done";
     div.prepend(chek);
     divlis.insertBefore(inp,div);
     divlis.insertBefore(inp1,div);
     edit.disabled=true;
     edit.style.backgroundColor="";
     chek.addEventListener("click",function add(){ 
         spanDesc.innerText=inp.value;
         spanAmt.innerText=inp1.value;
           obj.description=inp.value;
           obj.amount=inp1.value;
           totalExpense(); 
           if (mychart){ 
            mychart.destroy();
           graph();}
           localStorage.setItem("transaction",JSON.stringify(transaction));
        inp.remove();
        inp1.remove();
        chek.remove();
        divlis.insertBefore(spanDesc,div);
        divlis.insertBefore(spanAmt,div);
        edit.disabled=false;
    });
 });
});
totalExpense();
  }








 
