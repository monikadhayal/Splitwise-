import { useGroups } from "../context/GroupsContext";
import { useState } from "react";
import { Link } from "react-router-dom";

const Groups = () => {
  const { groups, setGroups } = useGroups();
  const [name, setName] = useState("");

  const addGroup = () => {
    if (name.trim() === "") return;

    const newGroup = {
      id: Date.now(),
      name,
      members: [], // list of friend IDs
      expenses: [], // group expenses
      total: 0,
    };

    setGroups([...groups, newGroup]);
    setName("");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Groups</h2>

      {/* Add Group */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Enter group name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={addGroup}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Group List */}
      <div className="space-y-3">
        {groups.length === 0 && <p>No groups added.</p>}

        {groups.map((g) => (
          <Link to={`/group/${g.id}`} key={g.id}>
            <div className="p-3 bg-white rounded shadow hover:bg-gray-50">
              <p className="font-medium">{g.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Groups;
