export default function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">Splitwise Clone</h1>

      <div className="space-x-4">
        <a href="/friends" className="text-gray-700">
          Friends
        </a>
        <a href="/expenses" className="text-gray-700">
          Expenses
        </a>
      </div>
    </nav>
  );
}
