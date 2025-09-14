import { useEffect, useRef, useState } from 'react';

const GameBoard = () => {
  const canvasRef = useRef(null);
  const canvasWidth = 340;
  const canvasHeight = 400;
  const cellSize = 20;
  const rows = Math.floor(canvasHeight / cellSize);
  const cols = Math.floor(canvasWidth / cellSize);

  const [cells, setCells] = useState(() => {
    const initial = [];
    for (let y = 0; y < rows; y++) {
      const row = [];
      for (let x = 0; x < cols; x++) {
        row.push(Math.random() > 0.7 ? 1 : 0);
      }
      initial.push(row);
    }
    return initial;
  });

  const [running, setRunning] = useState(false);

  const countNeighbors = (x, y) => {
    let count = 0;
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        if (i === 0 && j === 0) continue;
        const row = (y + i + rows) % rows;
        const col = (x + j + cols) % cols;
        count += cells[row][col];
      }
    }
    return count;
  };

  const nextGeneration = () => {
    setCells(prevCells =>
      prevCells.map((row, y) =>
        row.map((cell, x) => {
          const neighbors = countNeighbors(x, y);
          if (cell === 1 && (neighbors < 2 || neighbors > 3)) return 0;
          if (cell === 0 && neighbors === 3) return 1;
          return cell;
        })
      )
    );
  };

  // Manejo de animación
  useEffect(() => {
    if (!running) return;
    const id = setInterval(nextGeneration, 500);
    return () => clearInterval(id);
  }, [running, cells]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        ctx.fillStyle = cells[y][x] ? '#39ff14' : 'black';
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        ctx.strokeStyle = 'white';
        ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }
  }, [cells]);


  const restartGame = () => {
  setRunning(false); // detener la animación
  const newCells = [];
  for (let y = 0; y < rows; y++) {
    const row = [];
    for (let x = 0; x < cols; x++) {
      row.push(Math.random() > 0.7 ? 1 : 0); // misma probabilidad que al inicio
    }
    newCells.push(row);
  }
  setCells(newCells);
};


  return (
    <div>
      <canvas ref={canvasRef} width={canvasWidth} height={canvasHeight} style={{ border: '2px solid white' }} />
      <div style={{ display: 'flex', marginTop: '10px', gap: '15px', justifyContent: 'center'}}>
        <button style={{width: '94px'}} onClick={() => setRunning(true)}>Start</button>
        <button style={{width: '94px'}} onClick={() => setRunning(false)}>Stop</button>
        <button style={{width: '94px'}} onClick={restartGame}>Restart</button>
      </div>
    </div>
  );
};

export default GameBoard;
