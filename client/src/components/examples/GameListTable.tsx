import GameListTable from "../GameListTable";

export default function GameListTableExample() {
  const mockGames = [
    {
      id: "1",
      white: "Carlsen, Magnus",
      black: "Nakamura, Hikaru",
      eco: "C42",
      result: "1-0" as const,
      event: "Tata Steel Masters 2024",
      date: "2024-01-15",
      evalCoverage: 85,
    },
    {
      id: "2",
      white: "Caruana, Fabiano",
      black: "Ding, Liren",
      eco: "E97",
      result: "1/2-1/2" as const,
      event: "Candidates Tournament 2024",
      date: "2024-03-20",
      evalCoverage: 100,
    },
    {
      id: "3",
      white: "Nepomniachtchi, Ian",
      black: "Giri, Anish",
      eco: "B90",
      result: "0-1" as const,
      event: "Norway Chess 2024",
      date: "2024-05-28",
      evalCoverage: 62,
    },
  ];

  return (
    <div className="p-8">
      <GameListTable
        games={mockGames}
        currentPage={1}
        totalPages={5}
        onViewGame={(id) => console.log("View game:", id)}
        onPageChange={(page) => console.log("Page changed to:", page)}
      />
    </div>
  );
}
