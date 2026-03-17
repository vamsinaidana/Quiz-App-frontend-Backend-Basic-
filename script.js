  
const quizData = [
  {q:"HTML stands for?",o:["Hyper Text Markup Language","High Text Machine Language","Hyper Tool ML","None"],c:0},
  {q:"CSS is used for?",o:["Structure","Styling","Database","Logic"],c:1},
  {q:"JS is?",o:["Programming language","Styling","DB","None"],c:0},
  {q:"Bootstrap is?",o:["Library","Framework","Language","DB"],c:1},
  {q:"SQL used for?",o:["Styling","Logic","Database","None"],c:2},
  {q:"Python is?",o:["Snake","Language","Game","Tool"],c:1},
  {q:"React is?",o:["Library","DB","OS","Browser"],c:0},
  {q:"Which is backend?",o:["HTML","CSS","Python","Bootstrap"],c:2},
  {q:"API stands for?",o:["App Program Interface","Application Programming Interface","Apply PI","None"],c:1},
  {q:"DOM means?",o:["Doc Obj Model","Data Obj","None","Model"],c:0},

  {q:"Which tag for link?",o:["<a>","<p>","<h1>","<div>"],c:0},
  {q:"Which for image?",o:["<img>","<div>","<src>","<pic>"],c:0},
  {q:"JS keyword?",o:["var","int","float","string"],c:0},
  {q:"CSS property?",o:["color","print","run","loop"],c:0},
  {q:"Loop in JS?",o:["for","repeat","loop","each"],c:0},
  {q:"Array in JS?",o:["[]","{}","()","<>"],c:0},
  {q:"String in JS?",o:["''","[]","{}","<>"],c:0},
  {q:"Which DB?",o:["MySQL","HTML","CSS","JS"],c:0},
  {q:"Flask is?",o:["Framework","DB","OS","Browser"],c:0},
  {q:"Git is?",o:["Version control","DB","Lang","IDE"],c:0},

  {q:"Github is?",o:["Hosting","Lang","OS","DB"],c:0},
  {q:"Which is frontend?",o:["HTML","Python","SQL","Node"],c:0},
  {q:"Node.js is?",o:["Runtime","Lang","DB","OS"],c:0},
  {q:"JSON is?",o:["Format","Lang","DB","Tool"],c:0},
  {q:"Which method fetch data?",o:["fetch()","get()","load()","call()"],c:0},
  {q:"CSS Flexbox is for?",o:["Layout","DB","Logic","None"],c:0},
  {q:"Grid is?",o:["Layout","Lang","DB","Tool"],c:0},
  {q:"Function keyword?",o:["function","def","fun","fn"],c:0},
  {q:"Which is NoSQL?",o:["MongoDB","MySQL","Oracle","SQL"],c:0},
  {q:"HTTP stands for?",o:["HyperText Transfer Protocol","High Transfer","None","Tool"],c:0}
];

let i=0,score=0,answers=[];

const qEl=document.getElementById("question");
const aEl=document.getElementById("answers");
const next=document.getElementById("nextBtn");
const progressBar=document.getElementById("progressBar");
const progressText=document.getElementById("progressText");

function load(){
  let q=quizData[i];
  qEl.innerText=q.q;
  aEl.innerHTML="";

  progressText.innerText=`${i+1}/${quizData.length}`;
  progressBar.style.width=((i/quizData.length)*100)+"%";

  q.o.forEach((opt,idx)=>{
    let btn=document.createElement("button");
    btn.className="btn w-100 mb-2 option-btn";
    btn.innerText=opt;
    btn.onclick=()=>answers[i]=idx;
    aEl.appendChild(btn);
  });
}

next.onclick=()=>{
  if(answers[i]===quizData[i].c) score++;
  i++;
  if(i<quizData.length) load(); else result();
}

function result(){
  let html=`<h3 class='text-center'>Score: ${score}/${quizData.length}</h3>`;

  quizData.forEach((q,idx)=>{
    html+=`<div class='mt-3'>
      <b>${q.q}</b><br>
      Your: ${q.o[answers[idx]]||"Not answered"}<br>
      Correct: ${q.o[q.c]}
    </div>`;
  });

  document.querySelector(".card").innerHTML=html;
}

load();