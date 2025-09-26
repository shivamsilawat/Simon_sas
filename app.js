let gameSqns=[];
let userSqns=[];

let started = false;
let level = 0;

let btns = ["red","green","purple","yellow"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
  if(started == false){
        console.log("Game started");
        started = true;

        levelup();

  }


});

function gameFlash(btn){

    btn.classList.add("flash");

    setTimeout(function(){
        btn.classList.remove("flash");
    },250);

}
function userFlash(btn){

    btn.classList.add("userflash");

    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);

}


function levelup(){

    userSqns = [];

    level++;
    h2.innerText = `Level ${level}`;

    let randIndx = Math.floor(Math.random() * 3);

    let randColor = btns[randIndx];
    let randbtn = document.querySelector(`.${randColor}`);

    // console.log(randbtn);
    // console.log(randColor);
    // console.log(randIndx);

    gameSqns.push(randColor);
    console.log(gameSqns);

    gameFlash(randbtn);

}

function checkAns(idx){
    // console.log("curr level",level);

    // let idx = level-1;

    if(userSqns[idx] == gameSqns[idx]){
        // console.log("same value");
        
        if(userSqns.length == gameSqns.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML = `Game is Over! Your Score Was <b>${level}<b> <br> Press any key to Restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }





}

function btnPress(){

    console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSqns.push(userColor);

    checkAns(userSqns.length-1);

}


let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){

    btn.addEventListener("click",btnPress);
}

function reset(){

    started = false;
    gameSqns = [];
    userSqns = [];
    level = 0;
}