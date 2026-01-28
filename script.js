let start= document.getElementById("start");
let message = document.getElementById("message");
let pause = document.getElementById("pause");
let codeTxt= document.getElementById("codeTxt");
let copy = document.getElementById("copy")
//generate a random color #RRGGBB
const randomColor= function(){
    const colorCode= "0123456789ABCDEF"
    let hex="#"
    for(let i =0; i<6; i++){
        const random= Math.floor(Math.random()*16)
        hex+=colorCode[random]
    }
    return hex
    
}
let intervalId = null;
let startChange= function(){
    if (intervalId !== null) return; 

    intervalID= setInterval(()=>{
        document.body.style.backgroundColor= randomColor()
        codeTxt.innerText= randomColor()
        
    },3000)
}
let stopChange= function(){
    clearInterval(intervalID)
}
start.addEventListener("click",startChange)
pause.addEventListener("click",stopChange)
copy.addEventListener("click", () => {
    const textToCopy = codeTxt.innerText;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            copy.innerText = "Copied!";
            
            setTimeout(() => {
                copy.innerText = "Copy code";
            }, 1500);
        })
        .catch(() => {
            copy.innerText = "Failed!";
        });
});

let countdownId = null;
let timeLeft = 3;

start.addEventListener("click", () => {
    if (countdownId !== null) return; // prevent multiple loops

    timeLeft = 3;
    message.innerText = `Next color in ${timeLeft} sec!`;

    countdownId = setInterval(() => {
        timeLeft--;

        if (timeLeft > 0) {
            message.innerText = `Next color in ${timeLeft} sec!`;
        } else {
            message.innerText = "Next color!";
            timeLeft = 3; // 🔁 reset for next cycle
        }
    }, 1000);
});

pause.addEventListener("click", () => {
    clearInterval(countdownId);   
    countdownId = null;           
    message.innerText = "Stopped";
});

