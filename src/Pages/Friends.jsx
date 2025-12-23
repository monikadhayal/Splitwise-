import { useFriends } from "../context/FriendsContext";
import { useState } from "react";
import { Link } from "react-router-dom";


const Friends = () => {
  const { friends, setFriends } = useFriends();
  const [name, setName] = useState("");

  const addFriend = () => {
    if (name.trim() === "") return;

    const newFriend = {
      id: Date.now(),
      name,
      total: 0,
      expenses: [], // 👈 IMPORTANT
    };
    
    setFriends([...friends, newFriend]);
    setName("");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Friends</h2>

      {/* Add Friend */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Enter friend name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={addFriend}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Friends List */}
      <div className="space-y-3">
        {friends.length === 0 && <p>No friends added yet.</p>}

        {
       Friends.map((f) => (
         <Link to={`/friend/${f.id}`} key={f.id}>
         <div className="p-3 bg-white rounded shadow flex justify-between hover:bg-gray-50">
         <span className="font-medium">{f.name}</span>
         <span className="text-gray-500">₹ {f.total.toFixed(2)}</span>
         </div>
         </Link>
         ))}
      </div>
    </div>
  );
};

export default Friends;




