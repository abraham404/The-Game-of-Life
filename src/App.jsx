import './App.css'

import GameBoard from './components/GameBoard';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
      <h2>The Game of Life 🎮 😎</h2>
      <GameBoard />
    </div>
  );
}

export default App;
