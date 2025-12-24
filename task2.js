function rollDice() {
    return Math.ceil(Math.random() * 6);
}

function generateName() {
    const words = ["fire", "shadow", "wolf", "neon", "crystal", "storm"];
    
    const word1 = words[Math.floor(Math.random() * words.length)];
    const word2 = words[Math.floor(Math.random() * words.length)];
    const word3 = words[Math.floor(Math.random() * words.length)];
    
    return `${word1}-${word2}-${word3}`;
}

const first = rollDice();
const second = rollDice();
const third = rollDice();

const r_name = generateName();

console.log(`кубики: ${first}, ${second}, ${third}`);
console.log(`имя: ${r_name}`);