import { useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const GameBoard = () => {
  const canvasRef = useRef(null);

  // Canvas size
  const canvasWidth = 340;
  const canvasHeight = 400;
  const cellSize = 20;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;  
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.clearRect(0,0, canvas.width, canvas.height);
    ctx.strokeStyle = "white";
    ctx.lineWidth = 1;

    for(let y = 0; y < canvasHeight; y += cellSize){
      for(let x = 0; x < canvasWidth; x += cellSize){
        ctx.strokeRect(x, y, cellSize, cellSize)
      }
    }




  }, []);

  return <canvas ref={canvasRef} width={canvasWidth} height={canvasHeight} style={{border: "2px solid white"}}/>;
}

function App() {
  return (
    <div style={{display: "flex", flexDirection: "column"}}>
      <h2>The Game of Life</h2>
      <GameBoard/>
      <div style={{marginTop: "20px"}}>
        
        <button>Start Game</button>

      </div>
    </div>
  )
}

export default App