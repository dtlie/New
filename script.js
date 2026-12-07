let titel = document.querySelector("#titel");
titel.textContent = "Welkom!";
titel.style.color = "blue";

function begroet(naam) {
    console.log("Hallo " + naam);
}

begroet("Sophie");




function berekenLeeftijd(leeftijd) {
    let volgendJaar = leeftijd + 1;
    console.log(volgendJaar);
}

berekenLeeftijd(17);


let leeftijd = 20;

if (leeftijd >= 18) {
    console.log("Je bent volwassen.");
} else {
    console.log("Je bent minderjarig.");
}



function controleerCijfer(cijfer) {
    if (cijfer >= 5.5) {
        console.log("Je bent geslaagd!");
    } else {
        console.log("Je bent gezakt!");
    }
}

controleerCijfer(7);




function controleerKorting(aankoopbedrag) {
    if (aankoopbedrag >= 50) {
        console.log("Je krijgt korting!");
    } else {
        console.log("Helaas, geen korting.");
    }
}

controleerKorting(65);


function begroeting() {
    const uur = new Date().getHours();

    if (uur >= 6 && uur < 12) {
        return "Goedemorgen!";
    } else if (uur >= 12 && uur < 18) {
        return "Goedemiddag!";
    } else {
        return "Goedenavond!";
    }
}

document.getElementById("begroeting").textContent = begroeting();

document.getElementById("leeftijdForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const leeftijd = document.getElementById("leeftijd").value;

    if (leeftijd >= 18) {
        console.log("Je bent volwassen!");
    } else {
        console.log("Je bent nog niet volwassen!");
    }
});


