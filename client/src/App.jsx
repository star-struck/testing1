import { useState } from 'react';

export default function App() {
  const [gameId, setGameId] = useState(null);
  const [state, setState] = useState(null);
  const [decisions, setDecisions] = useState({
    price: 100,
    marketing: 5000,
    production: 500,
    rAndD: 2000,
  });
  const [report, setReport] = useState(null);

  const startNewGame = async () => {
    const res = await fetch('/api/game', { method: 'POST' });
    const data = await res.json();
    setGameId(data.gameId);
    setState(data.state);
  };

  const submitRound = async () => {
    const res = await fetch(`/api/game/${gameId}/decision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(decisions),
    });
    const data = await res.json();
    setState(data.state);
    setReport(data.report);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDecisions((prev) => ({ ...prev, [name]: parseFloat(value) }));
  };

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-4'>Mike's Bikes Simulation</h1>
      <button onClick={startNewGame} className='bg-blue-600 text-white px-4 py-2 rounded'>New Game</button>
      {gameId && (
        <div className='mt-4'>
          {Object.keys(decisions).map((key) => (
            <div key={key}>
              <label>{key}</label>
              <input type='number' name={key} value={decisions[key]} onChange={handleChange} className='border p-1 m-1'/>
            </div>
          ))}
          <button onClick={submitRound} className='bg-green-600 text-white px-4 py-2 rounded mt-2'>Run Round</button>
        </div>
      )}
      {report && <pre className='mt-4 bg-gray-100 p-2'>{JSON.stringify(report, null, 2)}</pre>}
    </div>
  );
}
