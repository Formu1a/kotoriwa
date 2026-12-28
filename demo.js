const examples=[['boarding pass','посадочный талон','Here is my boarding pass.'],['luggage','багаж','Where is my luggage?'],['one-way ticket','билет в одну сторону','I need a one-way ticket.']];
let n=0;
const next=document.querySelector('#next');
next.hidden=false;
next.addEventListener('click',()=>{
 n=(n+1)%examples.length;
 [...document.querySelector('.word').children].forEach((el,i)=>el.textContent=examples[n][i]);
 document.querySelector('time').textContent=['09:41','10:11','10:41'][n];
});
