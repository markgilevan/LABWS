const players = [
  { name: 'Mark', score: 85, level: 2 },
  { name: 'Tomas', score: 92, level: 3 },
  { name: 'Jerico', score: 70, level: 2 },
  { name: 'Joshua', score: 99, level: 3 }
];

// 1. Average score
const averageScore = players => players.reduce((sum, p) => sum + p.score, 0) / players.length;

// 2. Filter above score threshold
const filterByScore = (players, threshold) => players.filter(p => p.score > threshold);

// 3. Find top scorer
const topScorer = players => players.reduce((top, p) => p.score > top.score ? p : top);

// 4. Group by level
const groupByLevel = players => players.reduce((group, p) => {
  (group[p.level] = group[p.level] || []).push(p);
  return group;
}, {});

// 5. Simulate async score update
const fetchUpdatedScores = players => new Promise(resolve => {
  setTimeout(() => {
    const updated = players.map(p => ({ ...p, score: p.score + Math.floor(Math.random() * 10) }));
    resolve(updated);
  }, 1000);
});

// Example usage
console.log("Average Score:", averageScore(players));
console.log("Above 80:", filterByScore(players, 80));
console.log("Top Scorer:", topScorer(players));
console.log("Grouped by Level:", groupByLevel(players));

fetchUpdatedScores(players).then(updated => {
  console.log("Updated Scores:", updated);
});
