import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button
      onClick={onSquareClick}
      className="w-20 h-20 border-2 border-gray-400 bg-white
       hover:bg-gray-100 text-3xl font-bold flex items-center justify-center 
       rounded-md transition"
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) return;

    const nextSquares = [...squares];
    nextSquares[i] = xIsNext ? "X" : "O";

    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  let status = "";

  if (winner) {
    status = `🏆 Winner: ${winner}`;
  } else if (isDraw) {
    status = "🤝 Match Draw";
  } else {
    status = `Next Player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-center mb-6">{status}</h2>

      <div className="grid grid-cols-3 gap-2">
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </>
  );
}

export default function X_O() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function restartGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-5">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-5xl">
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-10">
          Tic Tac Toe
        </h1>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-3 gap-10 items-center">
          {/* Empty column keeps board in center */}
          <div className="hidden lg:block"></div>

          {/* Board */}
          <div className="flex flex-col items-center">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
            />

            <button
              onClick={restartGame}
              className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition"
            >
              Restart Game
            </button>
          </div>

          {/* Move History */}
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-4">Move History</h2>

            <ol className="space-y-2 w-60 max-h-80 overflow-y-auto">
              {history.map((_, move) => (
                <li key={move}>
                  <button
                    onClick={() => jumpTo(move)}
                    className={`w-full py-2 rounded-lg transition ${
                      move === currentMove
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    }`}
                  >
                    {move === 0 ? "Game Start" : `Move #${move}`}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let line of lines) {
    const [a, b, c] = line;

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}
