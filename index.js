const quotes = [
  { quote: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
  { quote: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { quote: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { quote: "Fix the cause, not the symptom.", author: "Steve Maguire" },
  { quote: "Good code is its own best documentation.", author: "Steve McConnell" }
];

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export default function handler(req, res) {
  const { quote, author } = quotes[Math.floor(Math.random() * quotes.length)];

  const quoteText = escapeXml(`“${quote}”`);
  const authorText = escapeXml(`— ${author}`);

  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="200" role="img" aria-label="${quoteText} ${authorText}">
  <rect width="100%" height="100%" fill="#282c34"/>
  <text x="50%" y="44%" dominant-baseline="middle" text-anchor="middle" fill="#e6edf3" font-size="20" font-family="Arial, sans-serif">${quoteText}</text>
  <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" fill="#8b949e" font-size="16" font-family="Arial, sans-serif">${authorText}</text>
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, max-age=0, s-maxage=60, stale-while-revalidate=86400"
  );
  res.status(200).send(image);
}
