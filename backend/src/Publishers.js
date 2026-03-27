import React, { useState } from "react";

function Publishers() {
  const [publishers, setPublishers] = useState([
    { publisher_id: 201, name: "Tech Books Ltd", description: "Technical programming books" },
    { publisher_id: 202, name: "Coding Press", description: "Coding and software guides" }
  ]);

  const [newPublisher, setNewPublisher] = useState({ publisher_id: "", name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [editPublisher, setEditPublisher] = useState({});

  // Add a new publisher
  const addPublisher = () => {
    if (!newPublisher.name) return;
    setPublishers([...publishers, { ...newPublisher, publisher_id: Date.now() }]);
    setNewPublisher({ publisher_id: "", name: "", description: "" });
  };

  // Delete publisher
  const deletePublisher = id => setPublishers(publishers.filter(p => p.publisher_id !== id));

  // Start editing
  const startEdit = (publisher) => {
    setEditingId(publisher.publisher_id);
    setEditPublisher({ ...publisher });
  };

  // Save edit
  const saveEdit = (id) => {
    setPublishers(publishers.map(p => p.publisher_id === id ? editPublisher : p));
    setEditingId(null);
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditPublisher({});
  };

  return (
    <div className="card">
      <h2>Publishers</h2>

      {/* Add Publisher Form */}
      <div className="add-publisher-form">
        <input
          type="text"
          placeholder="Publisher Name"
          value={newPublisher.name}
          onChange={e => setNewPublisher({...newPublisher, name: e.target.value})}
        />
        <input
          type="text"
          placeholder="Description"
          value={newPublisher.description}
          onChange={e => setNewPublisher({...newPublisher, description: e.target.value})}
        />
        <button className="add-btn" onClick={addPublisher}>➕Add</button>
      </div>

      {/* Publishers Table */}
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Description</th><th>Action</th></tr>
        </thead>
        <tbody>
          {publishers.map(p => (
            <tr key={p.publisher_id}>
              <td>{p.publisher_id}</td>
              <td>
                {editingId === p.publisher_id ? (
                  <input
                    type="text"
                    value={editPublisher.name}
                    onChange={e => setEditPublisher({...editPublisher, name: e.target.value})}
                  />
                ) : p.name}
              </td>
              <td>
                {editingId === p.publisher_id ? (
                  <input
                    type="text"
                    value={editPublisher.description}
                    onChange={e => setEditPublisher({...editPublisher, description: e.target.value})}
                  />
                ) : p.description}
              </td>
              <td>
                {editingId === p.publisher_id ? (
                  <>
                    <button className="save-btn" onClick={() => saveEdit(p.publisher_id)}>💾Save</button>
                    <button className="cancel-btn" onClick={cancelEdit}>❌Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="edit-btn" onClick={() => startEdit(p)}>🖊Edit</button>
                    <button className="delete-btn" onClick={() => deletePublisher(p.publisher_id)}>🗑Delete</button>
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

export default Publishers;
