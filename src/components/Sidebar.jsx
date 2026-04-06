export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r h-full">
      
      <div>

        {/* Menu */}
        <div className="p-4 space-y-3 text-gray-600">
          <p className="font-semibold text-xs text-gray-400">MY PROJECTS</p>


          <p>Agents</p>
          <p>AI Models</p>
          <p>Library</p>
          <p className=" text-xs text-gray-400">ORCHESTRATOR</p>
          <p>Published</p>
          <p>Machines</p>
          <p>Queues</p>
          <p>Triggers</p>
          <p>Jobs</p>
          <p>Executions</p>
          <p>Vault</p>
          <p className="bg-indigo-100 text-primary font-medium px-3 py-2 rounded-md flex items-center gap-2">📘 Knowledge Base</p>
          <p>Key Store</p>
        </div>
      </div>

      {/* Admin */}
      <div className="p-4 space-y-3 text-gray-600">
        <p className="text-xs text-gray-400">ADMIN</p>
        <p>Tenant</p>
        <p>Integrations</p>
      </div>
    </div>
  );
}