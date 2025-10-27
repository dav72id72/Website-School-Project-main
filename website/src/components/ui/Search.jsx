import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  return (
    <div className="flex-1 max-w-md">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for songs or albums"
          className="w-full bg-white/10 text-white placeholder-gray-400 rounded-full py-2 pl-10 pr-4 border border-white/20 focus:outline-none focus:border-green-500 focus:bg-white/15 transition-all"
        />
      </div>
    </div>
  );
}
