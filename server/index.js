// index.js - Express server for Mike's Bikes Simulation
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { newGameState, runRound } = require('./gameEngine');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const games = {};

app.post('/api/game', (req, res) => {
  const id = uuidv4();
  const state = newGameState();
  games[id] = state;
  res.json({ gameId: id, state });
});

app.get('/api/game/:id', (req, res) => {
  const game = games[req.params.id];
  if (!game) return res.status(404).json({ error: 'Game not found' });
  res.json(game);
});

app.post('/api/game/:id/decision', (req, res) => {
  const game = games[req.params.id];
  if (!game) return res.status(404).json({ error: 'Game not found' });

  try {
    const result = runRound(game, req.body);
    games[req.params.id] = result.state;
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/game/:id/report', (req, res) => {
  const game = games[req.params.id];
  if (!game) return res.status(404).json({ error: 'Game not found' });

  const lastReport = game.history?.[game.history.length - 1]?.report;
  if (!lastReport) return res.status(404).json({ error: 'No reports yet' });

  res.json(lastReport);
});

app.get('/', (req, res) => res.send('Mike\'s Bikes Server Running'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on ${PORT}`));
