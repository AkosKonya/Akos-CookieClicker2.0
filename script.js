let score = 0; // Spelarens poäng
let pointsPerClick = 1; // Poäng per klick
let autoPoints = 0; // Poäng per sekund
let upgradeCost = 10; // Första uppgraderingens kostnad
let autoCost = 1000; // Andra uppgraderingens kostnad
let superCost = 100000; // Tredje uppgraderingens kostnad
let upgradeLevel = 0; // Antal första uppgraderingar
let autoLevel = 0; // Antal automatiska klickare
let superLevel = 0; // Antal Daim-superklick
const scoreElement = document.getElementById("score"); // Hämtar poängen
const pointsElement = document.getElementById("points-per-click"); // Hämtar poäng per klick
const autoElement = document.getElementById("auto-points"); // Hämtar poäng per sekund
const messageArea = document.getElementById("message-area"); // Hämtar meddelandeområdet
const costs = [ // Samlar kostnadernas HTML-element
    document.getElementById("upgrade-cost"),
    document.getElementById("auto-cost"),
    document.getElementById("super-cost")
];
const levels = [ // Samlar nivåernas HTML-element
    document.getElementById("upgrade-level"),
    document.getElementById("auto-level"),
    document.getElementById("super-level")
];
const buttons = [ // Samlar köpknapparna
    document.getElementById("buy-upgrade"),
    document.getElementById("buy-auto-upgrade"),
    document.getElementById("buy-super-upgrade")
];
function updateDisplay() // Uppdaterar informationen på sidan
{
    scoreElement.textContent = score; // Visar poängen
    pointsElement.textContent = pointsPerClick; // Visar poäng per klick
    autoElement.textContent = autoPoints; // Visar poäng per sekund
    let allCosts = [upgradeCost, autoCost, superCost]; // Samlar aktuella kostnader
    let allLevels = [upgradeLevel, autoLevel, superLevel]; // Samlar aktuella nivåer
    for (let i = 0; i < 3; i++) // Går igenom alla tre uppgraderingar
    {
        costs[i].textContent = allCosts[i]; // Visar kostnaden
        levels[i].textContent = allLevels[i]; // Visar antalet köp

        buttons[i].classList.toggle("disabled", score < allCosts[i]); // Gör knappen grå om poängen inte räcker
    }
}
function handleClick() // Körs när spelaren klickar
{
    score += pointsPerClick; // Lägger till poäng
    updateDisplay(); // Uppdaterar sidan
    messageArea.textContent = "+" + pointsPerClick + " poäng"; // Visar poängen från klicket
}
function buyUpgrade(type) // Köper en uppgradering
{
    if (type === 0 && score >= upgradeCost) // Kontrollerar första uppgraderingen
    {
        score -= upgradeCost; // Betalar kostnaden
        pointsPerClick += 1; // Ökar poäng per klick
        upgradeLevel++; // Ökar nivån
        upgradeCost = Math.floor(upgradeCost * 1.5); // Ökar priset
    }
    else if (type === 1 && score >= autoCost) // Kontrollerar andra uppgraderingen
    {
        score -= autoCost; // Betalar kostnaden
        autoPoints += 10; // Ökar poäng per sekund
        autoLevel++; // Ökar nivån
        autoCost = Math.floor(autoCost * 1.5); // Ökar priset
    }
    else if (type === 2 && score >= superCost) // Kontrollerar tredje uppgraderingen
    {
        score -= superCost; // Betalar kostnaden
        pointsPerClick += 100; // Ökar poäng per klick
        superLevel++; // Ökar nivån
        superCost = Math.floor(superCost * 1.5); // Ökar priset
    }
    else // Om spelaren inte har råd
    {
        messageArea.textContent = "Du har inte råd!"; // Visar ett meddelande
        return; // Avslutar funktionen
    }
    messageArea.textContent = "Uppgradering köpt!"; // Visar att köpet lyckades
    updateDisplay(); // Uppdaterar sidan
}
document.getElementById("click-target").addEventListener("click", handleClick); // Kopplar huvudknappen
buttons[0].addEventListener("click", function() { buyUpgrade(0); }); // Kopplar första uppgraderingen
buttons[1].addEventListener("click", function() { buyUpgrade(1); }); // Kopplar andra uppgraderingen
buttons[2].addEventListener("click", function() { buyUpgrade(2); }); // Kopplar tredje uppgraderingen
setInterval(function() // Kör automatiska poäng
{
    score += autoPoints; // Lägger till poäng per sekund
    updateDisplay(); // Uppdaterar sidan
}, 1000); // Kör varje sekund
updateDisplay(); // Uppdaterar sidan när spelet startar