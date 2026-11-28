let Start = document.getElementById("Start");
let Stop = document.getElementById("Stop");
let Reset = document.getElementById("Reset");

let clock = document.getElementById("clock");

let min = 0;
let sec = 0;
let time;
is_run = false

Start.onclick = function () {

    if (is_run == true){

        return
    }

    is_run = true;
    time = setInterval(function () {
        sec += 1
        if (sec == 60) {
            min += 1;
            sec = 0;
        }
        clock.textContent = (min <= 9 ? "0" + min : min) + ":" + (sec <= 9 ? "0" + sec : sec);
    }, 100)
}

Stop.onclick = function(){
    clearInterval(time);
    is_run = false;
}


Reset.onclick = function(){
    clearInterval(time);
    time = 0;
    sec = 0;
    clock.textContent="00:00";
    is_run = false;
}

