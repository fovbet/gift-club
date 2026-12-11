let balance = 0;
let nextGift = 0;

const gifts = ["🧸", "🌹", "💎", "🎁", "🚀", "🏆"];

function getGift() {
    if (nextGift >= gifts.length) {
        alert("Коллекция собрана!");
        return;
    }

    const gift = gifts[nextGift];
    nextGift++;

    balance += 10;
    document.getElementById("balance").textContent = balance;

    const item = document.createElement("div");
    item.className = "gift";
    item.textContent = gift;

    document.getElementById("inventory").appendChild(item);
}