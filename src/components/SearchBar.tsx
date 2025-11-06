import { Search } from "lucide-react";

type BgVariant = "light" | "dark";

export function SearchBar({
  bg,
  searchValue,
  handleInput,
  handleClick,
}: {
  bg: BgVariant;
  handleClick: () => void;
  handleInput: (value: string) => void;
  searchValue: string;
}) {
  return (
    <div
      className={`
          flex flex-row justify-start items-center gap-2 rounded-full px-2 py-2 flex-1
          border border-gray-300
        `}
    >
      <SearchInput
        bg={bg}
        searchValue={searchValue}
        setSearchValue={handleInput}
      />
      <SearchButton bg={bg} handleClick={handleClick} />
    </div>
  );
}

function SearchButton({
  bg,
  handleClick,
}: { bg: BgVariant; handleClick: () => void }) {
  return (
    <button type="button" className="h-full" onClick={handleClick}>
      <Search
        className={`
        h-full
        ${bg === "dark" ? "stroke-white" : "stroke-plazzaa-primary"}`}
      />
    </button>
  );
}

function SearchInput({
  bg,
  searchValue,
  setSearchValue,
}: {
  bg: "light" | "dark";
  searchValue: string;
  setSearchValue: (x: string) => void;
}) {
  return (
    <input
      type="text"
      value={searchValue}
      placeholder="Search Plazzaa..."
      onChange={(event) => setSearchValue(event.target.value)}
      className={`
        flex-1 
        min-w-0
        w-5
        px-2
        bg-transparent 
        placeholder:text-sm 
        focus:outline-none
        focus:border-none
        ${bg === "dark" ? "text-white" : "text-black"} 
        ${bg === "dark" ? "placeholder:text-white/50" : "placeholder:text-black/30"} 
      `}
    />
  );
}
