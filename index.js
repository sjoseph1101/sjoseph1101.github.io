

function response() {
    let responseText = "";
    let num = Math.floor(Math.random() * 13);


    if (num == 0) {
        responseText = "Yes, definitely!";
    }
    else if (num == 1) {
        responseText = "It is decidedly so.";
    }
    else if (num == 2) {
        responseText = "No way!";
    }
    else if (num == 3) {
        responseText = "Yes.";
    }
    else if (num == 4) {
        responseText = "Ask again later.";
    }
    else if (num == 5) {
        responseText = "The outlook is not so good.";
    }
    else if (num == 6) {
        responseText = "It's very doubtful...";
    }
    else if (num == 7) {
        responseText = "Without a doubt.";
    }
    else if (num == 8) {
        responseText = "Maybe so, maybe no.";
    }
    else if (num == 9) {
        responseText = "Possibly.";
    }
    else if (num == 10) {
        responseText = "Nope.";
    }
    else if (num == 11) {
        responseText = "Do birds fly?";
    }
    else if (num == 12) {
        responseText = "Yes, of course!";
    }
    else { responseText = "Error"; }



    document.getElementById("return").innerHTML = responseText;

}

