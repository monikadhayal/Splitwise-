import { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import AddExpenseModal from "../components/AddExpenseModal";

const Dashboard = () => {
  const { expenses } = useContext(ExpenseContext);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={() => setShowModal(true)}
        >
          + Add Expense
        </button>
      </div>

      {/* Show all expenses */}
      <div className="space-y-3">
        {expenses.map((exp) => (
          <div key={exp.id} className="border p-3 rounded shadow">
            <p>
              <b>{exp.description}</b>
            </p>
            <p>₹ {exp.amount}</p>
            <p>Paid By: {exp.paidBy}</p>
          </div>
        ))}
      </div>

      {showModal && <AddExpenseModal closeModal={() => setShowModal(false)} />}
    </div>
  );
};

export default Dashboard;
