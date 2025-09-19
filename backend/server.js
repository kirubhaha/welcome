import express from 'express';
import cors from 'cors';
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());

// Navigation endpoint
app.get('/navigation', async (req, res) => {
  const response = await fetch('https://www.worldofbooks.com/');
  const html = await response.text();
  const matches = Array.from(html.matchAll(/<a[^>]*>(.*?)<\/a>/g)).map(m => ({
    title: m[1],
  }));
  res.json(matches.slice(0, 10));
});

// Category endpoint
app.get('/category', async (req, res) => {
  const category = req.query.name;
  res.json([{ title: `Product 1 in ${category}` }, { title: `Product 2 in ${category}` }]);
});

// Product endpoint
app.get('/product', async (req, res) => {
  const product = req.query.name;
  res.json({
    title: product,
    description: `Description for ${product}`,
    price: '₹499',
    rating: 4.5,
  });
});

app.listen(3001, () => console.log('Backend running on http://localhost:3001'));
