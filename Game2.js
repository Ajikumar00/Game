let gameseq = [];
let userseq = [];
let started = false;
let level = 0;
let btns = ["yellow", "red", "purple", "green"];
let h2 = document.querySelector("h2");
document.addEventListener("keypress",
    function () {
        if (started == false) {
            started = true;
            console.log("game is started");
            levelup();
        }
    }
);

function gameflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}
function userflase(btn) {
    btn.classList.add("userflase");
    setTimeout(function () {
        btn.classList.remove("userflase");
    }, 100);
}

function levelup() {
    userseq=[];
    level++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randomcolor = btns[randIdx];
    let ranbtn = document.querySelector(`.${randomcolor}`);
    //  console.log(randIdx);
    //  console.log(randomcolor);
    //  console.log(ranbtn);
    gameseq.push(randomcolor);
    console.log(gameseq);
    gameflash(ranbtn);
}

function checkAns(idx) {
    // console.log("current level:", level);
    
    if(userseq[idx]=== gameseq[idx])
    {
       if(userseq.length== gameseq.length)
       {
        levelup();
       }
    }
    else{
        h2.innerHTML=`game over! your score was <b>${level}</b> <br> press any key to restart the game`;
        reset();
    }
}

function btnpress() {
    console.log(this);
    let btn = this;
    userflase(btn);

    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    checkAns(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

function reset()
{
     started = false;
     gameseq=[];
     userseq=[];
     level=0;
}