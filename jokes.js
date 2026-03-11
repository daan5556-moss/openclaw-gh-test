export const jokesByCategory = {
  programming: [
    { id: "prog-001", setup: "Why do programmers prefer dark mode?", punchline: "Because light attracts bugs." },
    { id: "prog-002", setup: "How many programmers does it take to change a light bulb?", punchline: "None. It's a hardware problem." },
    { id: "prog-003", setup: "Why did the developer go broke?", punchline: "Because they used up all their cache." }
  ],
  dad: [
    { id: "dad-001", setup: "I used to hate facial hair…", punchline: "But then it grew on me." },
    { id: "dad-002", setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese." },
    { id: "dad-003", setup: "I’m reading a book about anti-gravity.", punchline: "It’s impossible to put down." }
  ],
  animals: [
    { id: "ani-001", setup: "What do you call a fish wearing a bowtie?", punchline: "Sofishticated." },
    { id: "ani-002", setup: "Why do cows have hooves instead of feet?", punchline: "Because they lactose." },
    { id: "ani-003", setup: "What do you call an alligator in a vest?", punchline: "An investigator." }
  ],
  office: [
    { id: "off-001", setup: "Why did the scarecrow get promoted?", punchline: "Because he was outstanding in his field." },
    { id: "off-002", setup: "Why don't some couples go to the gym?", punchline: "Because some relationships don't work out." },
    { id: "off-003", setup: "I told my boss I’d be late due to a time-travel incident…", punchline: "He said I’d better be early next time." }
  ]
};

export const categories = Object.keys(jokesByCategory).sort();

export function allJokes() {
  return categories.flatMap((category) =>
    jokesByCategory[category].map((j) => ({ ...j, category }))
  );
}

export function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
