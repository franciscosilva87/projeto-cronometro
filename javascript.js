

const minutesEl = document.querySelector("#minutes")
const secondsEl = document.querySelector('#seconds')
const milisecondsEl = document.querySelector('#miliseconds')
const startBtn = document.querySelector('#startBtn')
const stopBtn = document.querySelector('#stopBtn')
const resumeBtn = document.querySelector('#resumeBtn')
const resetBtn = document.querySelector('#resetBtn')

let interval;
let minutes = 0;
let seconds = 0;
let miliseconds = 0;
let isPaused = false;


startBtn.addEventListener('click', startTime)
stopBtn.addEventListener('click', pauseTime)
resumeBtn.addEventListener('click', continueTime)
resetBtn.addEventListener('click', resetTime)

function startTime(){
    
    interval = setInterval(() => {
        

        if(!isPaused){
            miliseconds += 10;
            
            if(miliseconds === 1000){
                seconds++;
                miliseconds = 0;
            }

            if(seconds === 60){
                minutes++;
                seconds = 0;
            }

        }
        
        minutesEl.textContent = formateTime(minutes)
        secondsEl.textContent = formateTime(seconds)
        milisecondsEl.textContent = formateMiliseconds(miliseconds)
        
    }, 10);

    startBtn.style.display = 'none';
    stopBtn.style.display = 'block';      
}

function pauseTime(){
        isPaused = true;
        stopBtn.style.display = 'none';
        resumeBtn.style.display = 'block'
    }
function continueTime(){
    isPaused = false;
    stopBtn.style.display = 'block';
    resumeBtn.style.display = 'none';
}  

function resetTime(){
    clearInterval(interval);
    minutes = 0;
    seconds = 0;
    miliseconds = 0;

    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    milisecondsEl.textContent = '000';

    startBtn.style.display = 'block';
    stopBtn.style.display = 'none';
    resumeBtn.style.display = 'none';
}

function formateTime(time){ // Deixar formatado com zero a esquerda

    return time < 10 ? `0${time}` : time
   
}

// Deixar formatado com zero a esquerda
function formateMiliseconds(time){ 
    return time < 100 ? `${time}`.padStart(3, "0") : time;
}