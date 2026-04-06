import { Bell, Search, ChevronDown } from "lucide-react";

export default function Header({ onCreate }) {
  return (
    <div className="bg-[#1E1B4B] text-white px-6 py-3 flex items-center justify-between rounded-b-xl">
      
      {/* Left */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Worcspace</h1>

        <div className="bg-indigo-700 px-3 py-1 rounded-md flex items-center gap-1 text-sm">
          Workspace 1 <ChevronDown size={14} />
        </div>
      </div>

      {/* Center Search */}
      <div className="flex items-center bg-indigo-700 px-4 py-2 rounded-md w-[400px]">
        <Search size={16} className="mr-2 text-gray-300" />
        <input
          placeholder="Search..."
          className="bg-transparent outline-none text-sm w-full placeholder-gray-300"
        />
        <span className="text-xs text-gray-300">⌘K</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <Bell size={18} />

        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-semibold">
          GK
        </div>
      </div>
    </div>
  );
}