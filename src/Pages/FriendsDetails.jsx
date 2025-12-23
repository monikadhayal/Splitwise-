import { useParams } from "react-router-dom";
import { useFriends } from "../context/FriendsContext";
import { useState } from "react";

const FriendDetails = () => {
  const { id } = useParams();
  const { friends, setFriends } = useFriends();

  const friend = friends.find((f) => f.id === Number(id));

  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState("you"); // you OR friend

  const addExpense = () => {
  if (!desc || !amount) return;

  const newExpense = {
    id: Date.now(),
    desc,
    amount: Number(amount),
    payer,
    date: new Date().toLocaleDateString()
  };

  const updatedFriends = friends.map((f) => {
    if (f.id === friend.id) {
      // Balance calc
      let updatedTotal = f.total;
      if (payer === "you") updatedTotal += Number(amount) / 2;
      else updatedTotal -= Number(amount) / 2;

      return {
        ...f,
        total: updatedTotal,
        expenses: [...f.expenses, newExpense]
      };
    }
    return f;
  });

  setFriends(updatedFriends);
  setDesc("");
  setAmount("");
};

 const deleteExpense = (expId) => {
   const updatedFriends = friends.map((f) => {
     if (f.id === friend.id) {
       const expToDelete = f.expenses.find((e) => e.id === expId);

       let updatedTotal = f.total;

       if (expToDelete.payer === "you") {
         updatedTotal -= expToDelete.amount / 2;
       } else {
         updatedTotal += expToDelete.amount / 2;
       }

       return {
         ...f,
         total: updatedTotal,
         expenses: f.expenses.filter((e) => e.id !== expId),
       };
     }
     return f;
   });

   setFriends(updatedFriends);
 };
 
  
    return (
      <div className="p-4">
        <h2 className="text-xl font-semibold">{friend.name}</h2>
        <p className="text-gray-600 mb-4">
          Balance: ₹ {friend.total.toFixed(2)}
        </p>

        <div className="bg-white p-4 rounded shadow w-96">
          <h3 className="text-lg font-semibold mb-3">Add Expense</h3>

          <input
            className="border p-2 rounded w-full mb-2"
            placeholder="Description..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <input
            className="border p-2 rounded w-full mb-2"
            placeholder="Amount..."
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            className="border p-2 rounded w-full mb-4"
            value={payer}
            onChange={(e) => setPayer(e.target.value)}
          >
            <option value="you">You paid</option>
            <option value="friend">{friend.name} paid</option>
          </select>

          <button
            onClick={addExpense}
            className="bg-green-600 text-white px-4 py-2 rounded w-full"
          >
            Add Expense
          </button>
        </div>
        <h3 className="text-lg font-semibold mt-6 mb-2">Expense History</h3>

        <div className="space-y-3">
          {friend.expenses.length === 0 && <p>No expenses yet.</p>}

          {friend.expenses.map((e) => (
            <div
              key={e.id}
              className="p-3 bg-gray-50 rounded shadow flex items-center justify-between"
            >
              <div>
                <p className="font-medium">{e.desc}</p>
                <p className="text-sm text-gray-500">
                  ₹ {e.amount} •{" "}
                  {e.payer === "you" ? "You paid" : `${friend.name} paid`} •{" "}
                  {e.date}
                </p>
              </div>

              <button
                className="text-red-600"
                onClick={() => deleteExpense(e.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    );
};

export default FriendDetails;
