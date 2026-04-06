export default function Footer() {
  return (
    <div className="flex justify-between items-center mt-6 text-sm text-gray-500 border-t pt-4">
      
      {/* Left */}
      <span>6 rows</span>

      {/* Right */}
      <div className="flex items-center gap-6">
        
        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <select className="border rounded px-2 py-1">
            <option>10</option>
          </select>
        </div>

        <span>page 1 of 1</span>

        <div className="flex gap-1">
          <button className="px-2 py-1 border rounded">⏮</button>
          <button className="px-2 py-1 border rounded">◀</button>
          <button className="px-2 py-1 border rounded">▶</button>
          <button className="px-2 py-1 border rounded">⏭</button>
        </div>
      </div>
    </div>
  );
}