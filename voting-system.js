const poll = new Map();
function addOption(option) {
    if (option === "") {
        return `Option cannot be empty.`;
    }

    if (poll.has(option)) {
        return `Option "${option}" already exists.`;
    } else {
        poll.set(option, new Set());
        return `Option "${option}" added to the poll.`;
    }
}

console.log(addOption("Madagascar"));
console.log(addOption("Maldives"));
console.log(addOption("Mauritius"));
console.log(addOption("Moldova"));
console.log(addOption("Mali"));

function vote(option, voterId) {

    if (!poll.has(option)) {
        return `Option "${option}" does not exist.`;
    }
    const voterIdExists = poll.get(option).has(voterId);
    if (!voterIdExists) {
        poll.get(option).add(voterId);
        return `Voter ${voterId} voted for "${option}".`;
    } else return `Voter ${voterId} has already voted for "${option}".`;
}

console.log(vote("Madagascar", "traveler1"));
console.log(vote("Madagascar", "traveler1"));
console.log(vote("Madagascar", "traveler2"));
console.log(vote("Madagascar", "traveler3"));
console.log(vote("Maldives", "traveler4"));
console.log(vote("Maldives", "traveler5"));
console.log(vote("Maldives", "traveler6"));
console.log(vote("Mauritius", "traveler7"));
console.log(vote("Mauritius", "traveler8"));
console.log(vote("Mauritius", "traveler8"));
console.log(vote("Mauritius", "traveler9"));
console.log(vote("Moldova", "traveler10"));
console.log(vote("Moldova", "traveler11"));
console.log(vote("Moldova", "traveler12"));
// console.log(vote("Mali", "traveler13"));
// console.log(vote("Mali", "traveler13"));
// console.log(vote("Mali", "traveler14"));
// console.log(vote("Mali", "traveler15"));
// console.log(vote("Mali", "traveler15"));

function displayResults() {

    let pollResults = "";
    poll.forEach((value, key) => {
        pollResults += `${key}: ${value.size} votes\n`;
    })
    return `Poll Results: \n${pollResults.trim()}`;
}

console.log(displayResults());
console.log(poll.size, poll);
