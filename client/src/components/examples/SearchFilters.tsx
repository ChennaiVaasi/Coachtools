import SearchFilters from "../SearchFilters";

export default function SearchFiltersExample() {
  return (
    <div className="p-8 max-w-md">
      <SearchFilters
        onSearch={(filters) => console.log("Search filters:", filters)}
        onReset={() => console.log("Filters reset")}
      />
    </div>
  );
}
