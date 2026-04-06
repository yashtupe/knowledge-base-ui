import { X, ChevronDown } from "lucide-react";

export default function Modal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-end z-50">
      
      {/* Right Panel */}
      <div className="w-full max-w-md bg-white h-full p-6 shadow-xl flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-start border-b pb-4">
          <div>
            <h2 className="text-lg font-semibold">
              Create New Knowledge Base
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>

          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-auto mt-6 space-y-5">

          {/* Name */}
          <div>
            <label className="text-sm font-medium">
              Name (cannot be edited later) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium">
              Description
            </label>
            <textarea
              placeholder="Description"
              rows={4}
              className="w-full mt-1 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Vector Store */}
          <div>
            <label className="text-sm font-medium">
              Vector Store <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center justify-between border rounded-md px-3 py-2 mt-1">
              <span className="text-sm text-gray-600">Qdrant</span>
              <ChevronDown size={16} className="text-gray-500" />
            </div>
          </div>

          {/* LLM Model */}
          <div>
            <label className="text-sm font-medium">
              LLM Embedding Model <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center justify-between border rounded-md px-3 py-2 mt-1">
              <span className="text-sm text-gray-600">
                text-embedding-ada-002
              </span>
              <ChevronDown size={16} className="text-gray-500" />
            </div>
          </div>

        </div>

        {/* Footer Button */}
        <div className="pt-4 flex justify-end border-t">
          <button className="bg-[#4F46E5] text-white px-5 py-2 rounded-md">
            Create
          </button>
        </div>

      </div>
    </div>
  );
}