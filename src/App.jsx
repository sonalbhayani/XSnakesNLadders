import React, { useState } from "react";

const ladders = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  63: 81,
  71: 91,
};

const snakes = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

function App() {
    const [player1, setPlayer1] = useState(0);
  const [player2, setPlayer2] = useState(0);
  const [turn, setTurn] = useState(1);
  const [dice, setDice] = useState(0);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const handleRollDice = () => {
    if (gameOver) return;

    const diceValue = Math.floor(Math.random() * 6) + 1;
    setDice(diceValue);

    const currentPosition = turn === 1 ? player1 : player2;
    let newPosition = currentPosition + diceValue;

    // Exact 100 is required
    if (newPosition > 100) {
      setTurn(turn === 1 ? 2 : 1);
      return;
    }

    // Check ladder
    if (ladders[newPosition]) {
      newPosition = ladders[newPosition];
    }

    // Check snake
    if (snakes[newPosition]) {
      newPosition = snakes[newPosition];
    }

    // Update player position
    if (turn === 1) {
      setPlayer1(newPosition);
    } else {
      setPlayer2(newPosition);
    }

    // Check winner
    if (newPosition === 100) {
      setWinner(turn);
      setGameOver(true);
      return;
    }

    // Switch player
    setTurn(turn === 1 ? 2 : 1);
  };

  const handleReset = () => {
    setPlayer1(0);
    setPlayer2(0);
    setTurn(1);
    setDice(0);
    setWinner(null);
    setGameOver(false);
  };

  const getPlayers = (position) => {
    const players = [];

    if (player1 === position && player1 !== 0) {
      players.push("P1");
    }

    if (player2 === position && player2 !== 0) {
      players.push("P2");
    }

    return players;
  };

  // Generate board from 100 to 1
  const boardNumbers = Array.from(
    { length: 100 },
    (_, index) => 100 - index
  );

  return (
    <div className="bg-gray-400 flex place-items-center justify-center w-full h-[100vh]">
      <div className="game-container rounded">
        <h1>Snake & Ladders</h1>

        <p className="rules">
          Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
        </p>

      <div className="game-info">
        <h3>Turn: P{turn}</h3>
        <h3>Dice: {dice || "-"}</h3>

        <div className="player-info">
          <span className="player p1">P1</span>
          <span className="player p2">P2</span>
        </div>
      </div>

        <div className="board">
          {boardNumbers.map((number) => {
            const players = getPlayers(number);

            return (
              <div
                key={number}
                className={`cell ${
                  ladders[number] ? "ladder" : ""
                } ${snakes[number] ? "snake" : ""}`}
              >
                <span className="cell-number">{number}</span>

                {ladders[number] && (
                  <span className="special">
                    🪜 {ladders[number]}
                  </span>
                )}

                {snakes[number] && (
                  <span className="special">
                    🐍 {snakes[number]}
                  </span>
                )}

                <div className="players">
                  {players.map((player) => (
                    <span
                      key={player}
                      className={`player ${player.toLowerCase()}`}
                    >
                      {player}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="game-controls">
          <button onClick={handleRollDice} disabled={gameOver}>
            {gameOver ? "Roll Dice (0)" : "Roll Dice"}
          </button>

          <button onClick={handleReset} className="reset-btn">
            Reset
          </button>
        </div>

        {winner && (
          <div className="winner-message">
            <h2>Player {winner} Wins!</h2>
            <p>Player {winner === 1 ? 2 : 1} loses!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App
