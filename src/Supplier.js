import React, { useState } from "react";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([
    { supplier_id: 101, name: "Tech Supplies Ltd" },
    { supplier_id: 102, name: "Coding Books Co" }
  ]);

  const [newSupplier, setNewSupplier] = useState({ supplier_id: "", name: "" });
  const [editingId, setEditingId] = useState(null);
  const [editSupplier, setEditSupplier] = useState({});

  // Add new supplier
  const addSupplier = () => {
    if (!newSupplier.name) return;
    setSuppliers([...suppliers, { ...newSupplier, supplier_id: Date.now() }]);
    setNewSupplier({ supplier_id: "", name: "" });
  };

  // Delete supplier
  const deleteSupplier = (id) => setSuppliers(suppliers.filter(s => s.supplier_id !== id));

  // Start editing
  const startEdit = (supplier) => {
    setEditingId(supplier.supplier_id);
    setEditSupplier({ ...supplier });
  };

  // Save edit
  const saveEdit = (id) => {
    setSuppliers(suppliers.map(s => s.supplier_id === id ? editSupplier : s));
    setEditingId(null);
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditSupplier({});
  };

  return (
    <div className="card">
      <h2>Suppliers</h2>

      {/* Add Supplier */}
      <div className="add-supplier-form">
        <input
          type="text"
          placeholder="Supplier Name"
          value={newSupplier.name}
          onChange={e => setNewSupplier({...newSupplier, name: e.target.value})}
        />
        <button className="add-btn" onClick={addSupplier}>➕Add</button>
      </div>

      {/* Suppliers Table */}
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.supplier_id}>
              <td>{s.supplier_id}</td>
              <td>
                {editingId === s.supplier_id ? (
                  <input
                    type="text"
                    value={editSupplier.name}
                    onChange={e => setEditSupplier({...editSupplier, name: e.target.value})}
                  />
                ) : s.name}
              </td>
              <td>
                {editingId === s.supplier_id ? (
                  <>
                    <button className="save-btn" onClick={() => saveEdit(s.supplier_id)}>💾Save</button>
                    <button className="cancel-btn" onClick={cancelEdit}>❌Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="edit-btn" onClick={() => startEdit(s)}>🖊Edit</button>
                    <button className="delete-btn" onClick={() => deleteSupplier(s.supplier_id)}>🗑Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Suppliers;
