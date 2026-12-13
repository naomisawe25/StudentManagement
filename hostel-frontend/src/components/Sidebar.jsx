function Sidebar() {
  return (
    <div className="bg-gray-800 text-white p-4">
      <h2 className="text-xl font-bold mb-4">Sidebar</h2>
      <ul>
        <li className="mb-2"><a href="#" className="hover:text-blue-400">Dashboard</a></li>
        <li className="mb-2"><a href="#" className="hover:text-blue-400">Students</a></li>
        <li className="mb-2"><a href="#" className="hover:text-blue-400">Rooms</a></li>
        <li className="mb-2"><a href="#" className="hover:text-blue-400">Settings</a></li>
      </ul>
    </div>
  );
}

export default Sidebar;