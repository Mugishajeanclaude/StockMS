import { useState, useEffect } from "react";
import axios from "axios";

function StockOut({ currentUser }) {
  const [items, setItems] = useState([]);
  const [itemId, setItemId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [receiver, setReceiver] = useState("");
  const [reason, setReason] = useState("");
  const [stockOutRecords, setStockOutRecords] = useState([]);

  // Fetch active items
  const fetchItems = async () => {
    const res = await axios.get("http://localhost:3000/api/items");
    setItems(res.data);
  };

  // Fetch stock out records
  const fetchStockOut = async () => {
    const res = await axios.get("http://localhost:3000/api/stockout");
    setStockOutRecords(res.data);
  };

  useEffect(() => {
    fetchItems();
    fetchStockOut();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!itemId || !quantity) return alert("Select an item and enter quantity");

    try {
      await axios.post("http://localhost:3000/api/stockout", {
        itemId,
        quantity: Number(quantity),
        receiver,
        reason,
        recordedBy: currentUser, // send the logged-in user's ID
      });

      setItemId("");
      setQuantity("");
      setReceiver("");
      setReason("");
      fetchStockOut();
      fetchItems(); // refresh the list
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to create stock out");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await axios.delete(`http://localhost:3000/api/stockout/${id}`);
    fetchStockOut();
  };

  return (
    <div className="p-5">
      <h2 className="font-bold text-xl mb-3">Stock Out</h2>
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Item:</label>
            <select
              value={itemId}
              onChange={(e) => setItemId(e.target.value)}
              className="border w-full p-2 rounded"
            >
              <option value="">Select Item</option>
              {items.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.itemName} (Available: {item.quantity})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label>Quantity:</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="border w-full p-2 rounded"
            />
          </div>
          <div>
            <label>Receiver:</label>
            <input
              type="text"
              value={receiver}
              onChange={(e) => setReceiver(e.target.value)}
              className="border w-full p-2 rounded"
            />
          </div>
          <div>
            <label>Reason:</label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="border w-full p-2 rounded"
            />
          </div>
        </div>
        <button type="submit" className="bg-red-500 text-white p-2 rounded mt-3 hover:bg-red-400">
          Submit
        </button>
      </form>

      <h3 className="font-bold text-lg mb-2">Stock Out Records</h3>
      <div className="bg-white rounded shadow max-h-64 overflow-y-auto">
        {stockOutRecords.map((record) => (
          <div key={record._id} className="grid grid-cols-7 p-2 border-b items-center">
            <p>{record.itemId?.itemName}</p>
            <p>{record.quantity}</p>
            <p>{record.receiver}</p>
            <p>{record.reason}</p>
            <p>{record.recordedBy?.username}</p>
            <p>{record.date}</p>
            <p className="flex justify-end">
              <button
                onClick={() => handleDelete(record._id)}
                className="text-red-500 hover:text-red-700"
              >
                🗑️
              </button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StockOut;