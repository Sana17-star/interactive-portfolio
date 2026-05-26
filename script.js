

function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// typing
const text="Frontend Developer | UI/UX Designer | Intern at HexSoftwares";
let i=0;
function type(){
  if(i<text.length){
    document.getElementById('typing').innerHTML+=text[i];
    i++;
    setTimeout(type,70);
  }
}
type();

// reveal
const obs=new IntersectionObserver(e=>{
  e.forEach(x=>x.isIntersecting&&x.target.classList.add('show'));
});
document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));

// form
function validate(){
  let n=document.getElementById('name').value;
  let e=document.getElementById('email').value;
  let m=document.getElementById('msg').value;
  if(!n||!e||!m){alert('Please fill all fields');return false;}
  alert('Message Sent Successfully 🚀');
  return false;
}

// mode toggle
function toggleMode(){
  document.body.classList.toggle('light');
}

console.log("Final Ultra Premium Portfolio Loaded 🚀");
