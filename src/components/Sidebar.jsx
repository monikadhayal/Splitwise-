export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow h-screen p-4">
      <h2 className="font-bold text-lg mb-4">Menu</h2>
      <ul className="space-y-3">
        <li className="text-gray-700">Friends</li>
        <li className="text-gray-700">Groups</li>
        <li className="text-gray-700">Activity</li>
      </ul>
    </aside>
  );
}
