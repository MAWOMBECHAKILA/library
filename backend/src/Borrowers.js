import React, { useState } from "react";

function Borrowers() {
  const [borrowers, setBorrowers] = useState([
    { borrower_id: 1, name: "John Doe" },
    { borrower_id: 2, name: "Jane Smith" }
  ]);

  const [newBorrower, setNewBorrower] = useState({ borrower_id: "", name: "" });
  const [editingId, setEditingId] = useState(null);
  const [editBorrower, setEditBorrower] = useState({});

  // Add a new borrower
  const addBorrower = () => {
    if (!newBorrower.name) return;
    setBorrowers([...borrowers, { ...newBorrower, borrower_id: Date.now() }]);
    setNewBorrower({ borrower_id: "", name: "" });
  };

  // Delete borrower
  const deleteBorrower = id => setBorrowers(borrowers.filter(b => b.borrower_id !== id));

  // Start editing
  const startEdit = (borrower) => {
    setEditingId(borrower.borrower_id);
    setEditBorrower({ ...borrower });
  };

  // Save edit
  const saveEdit = (id) => {
    setBorrowers(borrowers.map(b => b.borrower_id === id ? editBorrower : b));
    setEditingId(null);
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditBorrower({});
  };

  return (
    <div className="card">
      <h2>Borrowers</h2>

      {/* Add Borrower */}
      <div className="add-borrower-form">
        <input
          type="text"
          placeholder="Borrower Name"
          value={newBorrower.name}
          onChange={e => setNewBorrower({...newBorrower, name: e.target.value})}
        />
        <button className="add-btn" onClick={addBorrower}>➕Add</button>
      </div>

      {/* Borrowers Table */}
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Action</th></tr>
        </thead>
        <tbody>
          {borrowers.map(b => (
            <tr key={b.borrower_id}>
              <td>{b.borrower_id}</td>
              <td>
                {editingId === b.borrower_id ? (
                  <input
                    type="text"
                    value={editBorrower.name}
                    onChange={e => setEditBorrower({...editBorrower, name: e.target.value})}
                  />
                ) : b.name}
              </td>
              <td>
                {editingId === b.borrower_id ? (
                  <>
                    <button className="save-btn" onClick={() => saveEdit(b.borrower_id)}>💾Save</button>
                    <button className="cancel-btn" onClick={cancelEdit}>❌Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="edit-btn" onClick={() => startEdit(b)}>🖊Edit</button>
                    <button className="delete-btn" onClick={() => deleteBorrower(b.borrower_id)}>🗑Delete</button>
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

export default Borrowers;
