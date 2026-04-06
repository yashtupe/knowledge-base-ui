import { MoreVertical } from "lucide-react";

export default function Card({ title, description }) {
  return (
    <div className="bg-white p-4 rounded-lg border hover:shadow-sm hover:border-indigo-300 transition-all duration-200">
      
      <div className="flex justify-between items-start">
        <h2 className="font-medium">{title}</h2>
        <MoreVertical size={16} className="text-gray-400 cursor-pointer" />
      </div>

      <p className="text-sm text-gray-500 mt-2 mb-4">
        {description}
      </p>

      <hr className="my-2" />

      <p className="text-xs text-gray-400">
        Created On: 14/07/2025
      </p>
    </div>
  );
}