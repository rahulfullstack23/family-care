import { useState } from "react";

const emptyForm = {
  name: "",
  relation: "",
  age: ""
};

function Members({ members, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((oldForm) => ({ ...oldForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.relation.trim() || !form.age) {
      return;
    }

    if (editingId) {
      onUpdate(editingId, form);
    } else {
      onAdd(form);
    }

    setForm(emptyForm);
    setEditingId(null);
  }

  function handleEdit(member) {
    setForm({
      name: member.name,
      relation: member.relation,
      age: member.age
    });
    setEditingId(member.id);
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR FAMILY</p>
          <h2>Family Members</h2>
          <p className="muted">Add and manage basic family member details.</p>
        </div>
        <span className="count-pill">{members.length} members</span>
      </div>

      <div className="content-grid">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <h3>{editingId ? "Update member" : "Add family member"}</h3>

          <label>
            Full name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter name"
              required
            />
          </label>

          <label>
            Relation
            <input
              name="relation"
              value={form.relation}
              onChange={handleChange}
              placeholder="Example: Father"
              required
            />
          </label>

          <label>
            Age
            <input
              type="number"
              name="age"
              min="0"
              max="120"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter age"
              required
            />
          </label>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId ? "Update member" : "Add member"}
            </button>
            {editingId && (
              <button className="secondary-button" type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="panel">
          <h3>Family list</h3>

          {members.length === 0 ? (
            <div className="empty-state">
              <span>👨‍👩‍👧</span>
              <p>No family members added yet.</p>
            </div>
          ) : (
            <div className="record-list">
              {members.map((member) => (
                <div className="record-card" key={member.id}>
                  <div className="avatar">{member.name.charAt(0).toUpperCase()}</div>
                  <div className="record-details">
                    <strong>{member.name}</strong>
                    <span>{member.relation} · {member.age} years</span>
                  </div>
                  <div className="record-actions">
                    <button className="small-button" onClick={() => handleEdit(member)}>
                      Edit
                    </button>
                    <button className="small-button danger" onClick={() => onDelete(member.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Members;
