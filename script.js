const quotes = [
  "The best way to get started is to quit talking and begin doing. - Walt Disney",
  "Don't let yesterday take up too much of today. - Will Rogers",
  "It's not whether you get knocked down, it's whether you get up. - Vince Lombardi",
  "If you are working on something exciting, it will keep you motivated. - Steve Jobs",
  "Success is not in what you have, but who you are. - Bo Bennett",
  "Act as if what you do makes a difference. It does. - William James",
  "Happiness is not something ready made. It comes from your own actions. - Dalai Lama"
];

function newQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  let randomQuotes = quotes[randomIndex];
  return randomQuotes;
}

console.log(newQuote());
