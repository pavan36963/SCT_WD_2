let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay(){

display.innerHTML =
String(hours).padStart(2,'0')+" : "+
String(minutes).padStart(2,'0')+" : "+
String(seconds).padStart(2,'0')+" : "+
String(milliseconds).padStart(3,'0');

}

function watch(){

milliseconds+=10;

if(milliseconds==1000){

milliseconds=0;
seconds++;

}

if(seconds==60){

seconds=0;
minutes++;

}

if(minutes==60){

minutes=0;
hours++;

}

updateDisplay();

}

document.getElementById("start").onclick=function(){

if(timer==null){

timer=setInterval(watch,10);

}

};

document.getElementById("pause").onclick=function(){

clearInterval(timer);

timer=null;

};

document.getElementById("reset").onclick=function(){

clearInterval(timer);

timer=null;

hours=0;
minutes=0;
seconds=0;
milliseconds=0;

updateDisplay();

lapList.innerHTML="";

};

document.getElementById("lap").onclick=function(){

let li=document.createElement("li");

li.innerHTML=display.innerHTML;

lapList.appendChild(li);

};

updateDisplay();