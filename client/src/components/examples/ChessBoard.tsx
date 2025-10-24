import ChessBoard from "../ChessBoard";

export default function ChessBoardExample() {
  return (
    <div className="p-8 flex flex-col items-center gap-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Starting Position</h3>
        <ChessBoard />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Scholar's Mate</h3>
        <ChessBoard fen="r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4" />
      </div>
    </div>
  );
}
