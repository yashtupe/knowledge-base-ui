import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Modal from "../components/Modal";
import { Search } from "lucide-react";

const data = ["Test", "Test", "Test", "Test", "Test", "Test"];

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      
      {/* Header */}
      <Header onCreate={() => setOpen(true)} />

      {/* Body */}
      <div className="flex flex-1">
        
        {/* Sidebar */}
        <Sidebar />

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto">
          
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-lg font-bold">Knowledge Base</h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center border px-3 py-2 rounded-md bg-white">
                <Search size={16} className="text-gray-500 mr-2" />
                <input
                  placeholder="Search..."
                  className="outline-none text-sm"
                />
              </div>

              <button
                onClick={() => setOpen(true)}
                className="bg-[#4F46E5] text-white px-4 py-2 rounded-md"            >
                + Create New
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.map((item, i) => (
              <Card
                key={i}
                title={item}
                description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy"
              />
            ))}
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </div>

      {/* Modal */}
      {open && <Modal onClose={() => setOpen(false)} />}
    </div>
  );
}