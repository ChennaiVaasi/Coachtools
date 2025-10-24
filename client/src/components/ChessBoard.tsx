import { useMemo } from "react";
import { Chess } from "chess.js";

interface ChessBoardProps {
  fen?: string;
  size?: number;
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

export default function ChessBoard({ fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", size = 480 }: ChessBoardProps) {
  const board = useMemo(() => {
    try {
      const chess = new Chess(fen);
      return chess.board();
    } catch {
      const chess = new Chess();
      return chess.board();
    }
  }, [fen]);

  const squareSize = size / 8;
  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div className="inline-block" data-testid="chessboard">
      <div
        className="relative border-2 border-border"
        style={{ width: size, height: size }}
      >
        {board.map((row, rowIndex) =>
          row.map((square, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0;
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`absolute flex items-center justify-center ${
                  isLight
                    ? "bg-[#f0d9b5] dark:bg-[#b58863]"
                    : "bg-[#b58863] dark:bg-[#6d4c2e]"
                }`}
                style={{
                  width: squareSize,
                  height: squareSize,
                  left: colIndex * squareSize,
                  top: rowIndex * squareSize,
                }}
                data-testid={`square-${files[colIndex]}${ranks[rowIndex]}`}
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
              </div>
            );
          })
        )}

        {files.map((file, index) => (
          <div
            key={`file-${file}`}
            className="absolute text-xs font-medium"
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
            className="absolute text-xs font-medium"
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
