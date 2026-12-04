// =======================DIGITAL CLOCK===================

// Update the dashboard with the current system time

function updateClock(){
    const clock=document.getElementById("clock");

    if(clock) clock.textContent=new Date(). toLocaleTimeString();
}

//Call the function
updateClock();

//Repeats the clock update every once second (1000 milli seconds)
setInterval(updateClock,1000);