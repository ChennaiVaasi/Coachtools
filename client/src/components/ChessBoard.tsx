import { useState, useMemo, useEffect } from "react";
import { Chess, Square } from "chess.js";

interface ChessBoardProps {
  fen?: string;
  size?: number;
  interactive?: boolean;
  onMove?: (fen: string, move: { from: string; to: string; san: string }) => void;
  onPositionChange?: (fen: string) => void;
}

const pieceUnicode: Record<string, string> = {
  K: "♔",
  Q: "♕",
  R: "♖",
  B: "♗",
  N: "♘",
  P: "♙",
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};

export default function ChessBoard({ 
  fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", 
  size = 480,
  interactive = false,
  onMove,
  onPositionChange,
}: ChessBoardProps) {
  const [game, setGame] = useState<Chess>(() => {
    try {
      return new Chess(fen);
    } catch {
      return new Chess();
    }
  });
  
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<Square[]>([]);

  useEffect(() => {
    try {
      const newGame = new Chess(fen);
      setGame(newGame);
      setSelectedSquare(null);
      setPossibleMoves([]);
    } catch {
      // Invalid FEN, keep current position
    }
  }, [fen]);

  const board = useMemo(() => {
    return game.board();
  }, [game]);

  const squareSize = size / 8;
  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

  const handleSquareClick = (square: Square) => {
    if (!interactive) return;

    // If a square is already selected, try to make a move
    if (selectedSquare) {
      const moves = game.moves({ square: selectedSquare, verbose: true });
      const move = moves.find((m) => m.to === square);

      if (move) {
        // Valid move
        const result = game.move({ from: selectedSquare, to: square });
        if (result) {
          const newFen = game.fen();
          setGame(new Chess(newFen));
          onMove?.(newFen, { from: selectedSquare, to: square, san: result.san });
          onPositionChange?.(newFen);
        }
      }

      // Clear selection
      setSelectedSquare(null);
      setPossibleMoves([]);
    } else {
      // Select a square if it has a piece
      const piece = game.get(square);
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        setPossibleMoves(moves.map((m) => m.to));
      }
    }
  };

  const isSquareSelected = (square: Square) => selectedSquare === square;
  const isSquarePossibleMove = (square: Square) => possibleMoves.includes(square);

  return (
    <div className="inline-block" data-testid="chessboard">
      <div
        className="relative border-2 border-border"
        style={{ width: size, height: size }}
      >
        {board.map((row, rowIndex) =>
          row.map((square, colIndex) => {
            const squareName = `${files[colIndex]}${ranks[rowIndex]}` as Square;
            const isLight = (rowIndex + colIndex) % 2 === 0;
            const isSelected = isSquareSelected(squareName);
            const isPossibleMove = isSquarePossibleMove(squareName);
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`absolute flex items-center justify-center transition-colors ${
                  isSelected
                    ? "bg-yellow-400 dark:bg-yellow-600"
                    : isPossibleMove
                    ? "bg-green-300 dark:bg-green-700"
                    : isLight
                    ? "bg-[#f0d9b5] dark:bg-[#b58863]"
                    : "bg-[#b58863] dark:bg-[#6d4c2e]"
                } ${interactive ? "cursor-pointer hover-elevate" : ""}`}
                style={{
                  width: squareSize,
                  height: squareSize,
                  left: colIndex * squareSize,
                  top: rowIndex * squareSize,
                }}
                onClick={() => handleSquareClick(squareName)}
                data-testid={`square-${squareName}`}
              >
                {square && (
                  <span
                    className={`text-[${squareSize * 0.7}px] select-none ${
                      square.color === "w"
                        ? "text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]"
                        : "text-black drop-shadow-[0_2px_2px_rgba(255,255,255,0.3)]"
                    }`}
                    style={{ fontSize: squareSize * 0.7 }}
                  >
                    {pieceUnicode[square.color === "w" ? square.type.toUpperCase() : square.type]}
                  </span>
                )}
                {isPossibleMove && !square && (
                  <div 
                    className="rounded-full bg-black/20 dark:bg-white/20"
                    style={{ width: squareSize * 0.3, height: squareSize * 0.3 }}
                  />
                )}
              </div>
            );
          })
        )}

        {files.map((file, index) => (
          <div
            key={`file-${file}`}
            className="absolute text-xs font-medium pointer-events-none"
            style={{
              bottom: 2,
              left: index * squareSize + 2,
              color: index % 2 === 0 ? "#b58863" : "#f0d9b5",
            }}
          >
            {file}
          </div>
        ))}

        {ranks.map((rank, index) => (
          <div
            key={`rank-${rank}`}
            className="absolute text-xs font-medium pointer-events-none"
            style={{
              top: index * squareSize + 2,
              right: 2,
              color: index % 2 === 0 ? "#b58863" : "#f0d9b5",
            }}
          >
            {rank}
          </div>
        ))}
      </div>
    </div>
  );
}
