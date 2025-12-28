const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}

function calculatePercentage(){
    try{
        let current = parseFloat(display.value);
        if (!isNaN(current)){
            display.value = current/100;
        }
    }catch{
        display.value = "Error";
    }
}

function calculateSquareRoot(){
    try{
        let current = parseFloat(display.value);
        if(isNaN(current)){
            if (current < 0){
            display.value = "Error";
            }else{
                display.value = Math.sqrt(current);
            }
        }
    }catch{
        display.value = "Error";
    }
}

function toggle(){
    try{
        let current = parseFloat(display.value);
        if(!isNaN(current)){
            display.value = (current *-1).toString();
        }
    }catch{
        display.value = "Error";
    }
}