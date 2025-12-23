import { useParams } from "react-router-dom";
import { useGroups } from "../context/GroupsContext";
import { useFriends } from "../context/FriendsContext";
import { useState } from "react";

const GroupDetails = () => {
  const { id } = useParams();
  const { groups, setGroups } = useGroups();
  const { friends } = useFriends();

  const group = groups.find((g) => g.id === Number(id));

  const [selectedMember, setSelectedMember] = useState("");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  const addMember = () => {
    if (!selectedMember) return;

    const updatedGroups = groups.map((g) => {
      if (g.id === group.id) {
        return {
          ...g,
          members: [...g.members, Number(selectedMember)]
        };
      }
      return g;
    });

    setGroups(updatedGroups);
    setSelectedMember("");
  };

  const addGroupExpense = () => {
  if (!desc || !amount) return;

  const newExpense = {
    id: Date.now(),
    desc,
    amount: Number(amount),
    date: new Date().toLocaleDateString(),
  };

  const updatedGroups = groups.map((g) => {
    if (g.id === group.id) {
      return {
        ...g,
        expenses: [...g.expenses, newExpense],
        total: g.total + Number(amount)
      };
    }
    return g;
  });

  setGroups(updatedGroups);

  setDesc("");
  setAmount("");
};

return (
  <div className="p-4">
    <h2 className="text-xl font-semibold">{group.name}</h2>
    <p className="text-gray-600 mb-4">Total: ₹ {group.total}</p>

    {/* Add Members */}
    <h3 className="font-bold">Add Member</h3>
    <div className="flex gap-2 mb-4">
      <select
        className="border p-2 rounded w-full"
        value={selectedMember}
        onChange={(e) => setSelectedMember(e.target.value)}
      >
        <option value="">Select friend...</option>
        {friends.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>

      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={addMember}
      >
        Add
      </button>
    </div>

    {/* Members List */}
    <h3 className="font-bold mb-2">Members</h3>
    <ul className="mb-6">
      {group.members.map((mid) => {
        const friend = friends.find((f) => f.id === mid);
        return <li key={mid}>{friend?.name}</li>;
      })}
    </ul>

    {/* Add Expense */}
    <h3 className="font-bold">Add Expense</h3>
    <div className="bg-white p-4 rounded shadow mb-6">
      <input
        className="border p-2 rounded w-full mb-2"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <input
        type="number"
        className="border p-2 rounded w-full mb-4"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        onClick={addGroupExpense}
      >
        Add Expense
      </button>
    </div>

    {/* Expense History */}
    <h3 className="font-bold mb-2">Group Expense History</h3>
    <div className="space-y-3">
      {group.expenses.length === 0 && <p>No expenses yet.</p>}
      {group.expenses.map((exp) => (
        <div key={exp.id} className="p-3 bg-gray-50 rounded shadow">
          <p className="font-medium">{exp.desc}</p>
          <p className="text-sm text-gray-600">
            ₹ {exp.amount} • {exp.date}
          </p>
        </div>
      ))}
    </div>
  </div>
);
}
export default GroupDetails;