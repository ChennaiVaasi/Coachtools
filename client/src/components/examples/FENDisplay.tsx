import FENDisplay from "../FENDisplay";

export default function FENDisplayExample() {
  return (
    <div className="p-8 space-y-6 max-w-2xl">
      <FENDisplay
        fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        evaluation={30}
        depth={20}
        isValid={true}
      />
      <FENDisplay
        fen="r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4"
        evaluation={-150}
        depth={18}
        isValid={true}
      />
    </div>
  );
}
