import MoveList from "../MoveList";

export default function MoveListExample() {
  const mockMoves = [
    { number: 1, white: "e4", black: "e5", whiteEval: 30, blackEval: 25 },
    { number: 2, white: "Nf3", black: "Nc6", whiteEval: 28, blackEval: 22 },
    { number: 3, white: "Bc4", black: "Bc5", whiteEval: 35, blackEval: 30 },
    { number: 4, white: "c3", black: "Nf6", whiteEval: 20, blackEval: 18 },
    { number: 5, white: "d4", black: "exd4", whiteEval: 25, blackEval: 22 },
    { number: 6, white: "cxd4", black: "Bb4+", whiteEval: 15, blackEval: 12 },
    { number: 7, white: "Bd2", black: "Bxd2+", whiteEval: 18, blackEval: 15 },
    { number: 8, white: "Nbxd2", black: "d5", whiteEval: 12, blackEval: 10 },
  ];

  return (
    <div className="p-8 max-w-md">
      <MoveList
        moves={mockMoves}
        currentMove={4}
        onMoveClick={(num, color) => console.log(`Clicked move ${num} ${color}`)}
      />
    </div>
  );
}
