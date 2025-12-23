import { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const AddExpenseModal = ({ closeModal }) => {
  const { addExpense } = useContext(ExpenseContext);

  const [form, setForm] = useState({
    description: "",
    amount: "",
    paidBy: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense({ ...form, id: Date.now() });
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">Add New Expense</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="description"
            placeholder="Description"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <input
            name="amount"
            placeholder="Amount"
            type="number"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <input
            name="paidBy"
            placeholder="Paid By"
            className="w-full border p-2 mb-2"
            onChange={handleChange}
          />

          <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
            Add Expense
          </button>
        </form>

        <button className="mt-3 text-red-500 w-full" onClick={closeModal}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddExpenseModal;
