let total=0;
function addBudget(){
let i=document.getElementById('item').value;
let a=+document.getElementById('amount').value;
if(!i||!a)return alert('Enter item and amount');
total+=a;
document.getElementById('total').innerText=total;
document.getElementById('budgetList').innerHTML+=`<li>${i} - ₹${a}</li>`;
}
function addGuest(){
let g=document.getElementById('guest').value;
let r=document.getElementById('rsvp').value;
if(!g)return alert('Enter guest name');
document.getElementById('guestList').innerHTML+=`<li>👤 ${g} - ${r}</li>`;
}
function addMsg(){
let n=document.getElementById('msgName').value;
let m=document.getElementById('msg').value;
if(!n||!m)return alert('Fill all fields');
document.getElementById('msgList').innerHTML+=`<li><b>${n}:</b> ${m}</li>`;
}
let c=document.getElementById('count');
if(c){
let wedding=new Date(); wedding.setDate(wedding.getDate()+90);
setInterval(()=>{c.innerText=Math.floor((wedding-new Date())/86400000)+' days left';},1000);
}
