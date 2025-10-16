// gameEngine.js - Simulation logic (simplified)
function newGameState() {
  return {
    round: 1,
    cash: 100000,
    inventory: 0,
    demandFactor: 1,
    history: []
  };
}

function runRound(state, decisions) {
  const { price, marketing, production, rAndD } = decisions;

  const baseDemand = 1000 * state.demandFactor;
  const demand = Math.max(0, baseDemand + (marketing / 100) - (price / 2));

  const unitsSold = Math.min(demand, production + state.inventory);
  const revenue = unitsSold * price;
  const cost = production * 50 + marketing + rAndD;
  const profit = revenue - cost;
  const cash = state.cash + profit;

  const newState = {
    ...state,
    round: state.round + 1,
    cash,
    inventory: production + state.inventory - unitsSold,
    history: [
      ...state.history,
      { round: state.round, report: { revenue, cost, profit, unitsSold, cash } }
    ]
  };

  return { state: newState, report: newState.history.at(-1).report };
}

module.exports = { newGameState, runRound };
