const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns =document.querySelectorAll(".dropdwon select");

const btn =document.querySelector(".button");

const fromCurr =document.querySelector(".from select");
const toCurr =document.querySelector(".To select");

const msg =document.querySelector(".msg");


for(select of dropdowns){
   for (currcode in countryList) {
    let newOption =document.createElement("option");
    newOption.innerText = currcode;
    newOption.value = currcode;
    if(select.name==="from" && currcode === "USD"){
        newOption.selected ="selected";
        }else if(select.name==="to" && currcode === "INR"){
        newOption.selected ="selected";
        }
    select.append(newOption);
   }
   select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
 });
}

const updateFlag = (element)=>{
    let currCode =element.value.toUpperCase();
    let countryCode =countryList[currCode];
    let newSrc =`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img1 =element.parentElement.querySelector("img").src =newSrc;


};

btn.addEventListener("click" , async (evt)=>{
    evt.preventDefault(); // jo bhi kaam apne app hore the click kar ne par ab nahi hone 
    let amount =document.querySelector(".amount input");
    let amtVal =amount.value;
    if(amtVal == "" || amtVal <1){
        amtVal = 1;
        amount.value="1";
    }
     //console.log(fromCurr.value,toCurr.value);
    const URL =`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response =await fetch(URL);
       let data = await response.json();
       let rate =data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
       let finalAmount = amtVal * rate;
       msg.innerText= `${amtVal}${fromCurr.value} = ${finalAmount} ${toCurr.value}`;



       
});