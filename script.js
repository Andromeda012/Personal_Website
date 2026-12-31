// Quote Changer Button

const quote_changer = document.getElementById("quote_changer");
const quote = document.getElementById("quote_item");
const author = document.getElementById("quote_author");

let quotes = [
    "Not all those who wander are lost.",
    "It is only with the heart that one can see rightly.",
    "Even the smallest person can change the course of the future.",
    "It is the unknown we fear when we look upon death and darkness.",
    "Chaos isn't a pit. Chaos is a ladder.",
    "Words are, in my not-so-humble opinion, our most inexhaustible source of magic."
];

let authors = [
    "— J. R. R. Tolkien",
    "— Antoine de Saint-Exupéry",
    "— J. R. R. Tolkien",
    "— J. K. Rowling",
    "— George R. R. Martin",
    "— J. K. Rowling"
];

let index = 0;

if (quote_changer && quote) {
    quote_changer.addEventListener("click", () => {
        index = (index + 1) % quotes.length;
        quote.textContent = quotes[index];
        if (author) {
            author.textContent = authors[index];
        }
    });
}
