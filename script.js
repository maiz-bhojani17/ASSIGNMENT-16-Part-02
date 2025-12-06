function weather_calculate(){
    let temperature = document.getElementById("temperature").value

    let result =""

    if (temperature >= 50){
        result = "Too much heat, you may hava a heat stoke"
    }

    else if(temperature >= 40 && temperature < 50){
        result = "Too much heat take a water bottle"
    } 

    else if(temperature >= 30 && temperature < 40){
        result = "Normal temperature"
    }

    else if(temperature >= 20 && temperature < 30){
        result = "Cold take a jacket"
    }

    else if(temperature >= 10 && temperature < 20){
        result = "Too cold don't go outside"
    }

    else if(temperature < 10){
        result = "Too cold you may ill"
    }


    document.getElementById("output").innerText = result
}