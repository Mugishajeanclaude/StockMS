import { useState, useEffect } from "react";
import axios from "axios";

function StockInForm() {
  const [items, setItems] = useState([]);
  const [itemId, setItemId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [supplier, setSupplier] = useState("");
  const [stockIns, setStockIns] = useState([]);

  // Fetch available items
  useEffect(() => {
    const fetchItems = async () => {
      const res = await axios.get("http://localhost:3000/api/items");
      setItems(res.data);
    };
    fetchItems();
  }, []);

  // Fetch stockIn records
  const fetchStockIn = async () => {
    const res = await axios.get("http://localhost:3000/api/stockin");
    setStockIns(res.data);
  };

  useEffect(() => {
    fetchStockIn();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/api/stockin", {
        itemId,
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
        supplier,
      });
      setItemId("");
      setQuantity("");
      setUnitPrice("");
      setSupplier("");
      fetchStockIn(); // refresh list
      alert("Stock added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding stock: " + (err.response?.data?.message || err.message));
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/stockin/${id}`);
      fetchStockIn();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold mb-3 ml-10">Stock In</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded shadow-md">
        <div className="mb-3">
          <label>Item:</label>
          <select
            className="border p-2 rounded w-full"
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            required
          >
            <option value="">Select Item</option>
            {items.map((item) => (
              <option key={item._id} value={item._id}>
                {item.itemName} (Current: {item.quantity})
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label>Quantity:</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div className="mb-3">
          <label>Unit Price:</label>
          <input
            type="number"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div className="mb-3">
          <label>Supplier:</label>
          <input
            type="text"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-400"
        >
          Add Stock
        </button>
      </form>

      {/* StockIn List */}
      <h2 className="text-lg font-bold mt-5">StockIn Records</h2>
      <div className="mt-2 max-h-64 overflow-y-auto">
          {stockIns.map((s) => (
            <div
              key={s._id}
              className="flex justify-between bg-gray-100 p-2 rounded mt-1"
            >
            <div>
              {s.itemId?.itemName || "Unknown Item"} | 
                  Quantity: {s.quantity} | 
                  Total: {s.totalPrice} | 
                  Supplier: {s.supplier} | 
                  Date: {s.date}
            </div>

            <button
              onClick={() => handleDelete(s._id)}
              className="text-red-500 font-bold"
            >
            🗑️
            </button>
            </div>
          ))}
      </div>
    </div>
  );
}

export default StockInForm;