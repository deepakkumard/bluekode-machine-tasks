module.exports = Array.from({ length: 1000 }).map((_, i) => ({
  id: i + 1,
  name: `Item ${i + 1}`,
  category: i % 2 === 0 ? 'Sales' : 'Marketing',
  value: Math.floor(Math.random() * 1000),
  date: new Date(2026, 0, (i % 30) + 1),
}));
