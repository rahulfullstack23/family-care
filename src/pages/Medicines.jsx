import { useState } from "react";

const emptyForm = {
  memberName: "",
  medicineName: "",
  dosage: "",
  time: ""
};

function Medicines({ medicines, members, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((oldForm) => ({ ...oldForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.memberName || !form.medicineName.trim() || !form.dosage.trim() || !form.time) {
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

  function handleEdit(medicine) {
    setForm({
      memberName: medicine.memberName,
      medicineName: medicine.medicineName,
      dosage: medicine.dosage,
      time: medicine.time
    });
    setEditingId(medicine.id);
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">MEDICINE RECORDS</p>
          <h2>Medicines</h2>
          <p className="muted">Keep a simple list of medicines and their schedule.</p>
        </div>
        <span className="count-pill">{medicines.length} records</span>
      </div>

      <div className="content-grid">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <h3>{editingId ? "Update medicine" : "Add medicine"}</h3>

          <label>
            Family member
            <select
              name="memberName"
              value={form.memberName}
              onChange={handleChange}
              required
            >
              <option value="">Select family member</option>
              {members.map((member) => (
                <option key={member.id} value={member.name}>{member.name}</option>
              ))}
            </select>
          </label>

          <label>
            Medicine name
            <input
              name="medicineName"
              value={form.medicineName}
              onChange={handleChange}
              placeholder="Enter medicine name"
              required
            />
          </label>

          <label>
            Dosage
            <input
              name="dosage"
              value={form.dosage}
              onChange={handleChange}
              placeholder="Example: 1 tablet"
              required
            />
          </label>

          <label>
            Time
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId ? "Update medicine" : "Add medicine"}
            </button>
            {editingId && (
              <button className="secondary-button" type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>

          {members.length === 0 && (
            <p className="helper-text">Add a family member first to create a medicine record.</p>
          )}
        </form>

        <div className="panel">
          <h3>Medicine list</h3>

          {medicines.length === 0 ? (
            <div className="empty-state">
              <span>💊</span>
              <p>No medicine records added yet.</p>
            </div>
          ) : (
            <div className="record-list">
              {medicines.map((medicine) => (
                <div className="record-card" key={medicine.id}>
                  <div className="avatar medicine-avatar">💊</div>
                  <div className="record-details">
                    <strong>{medicine.medicineName}</strong>
                    <span>{medicine.memberName} · {medicine.dosage}</span>
                    <span>Time: {medicine.time}</span>
                  </div>
                  <div className="record-actions">
                    <button className="small-button" onClick={() => handleEdit(medicine)}>
                      Edit
                    </button>
                    <button className="small-button danger" onClick={() => onDelete(medicine.id)}>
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

export default Medicines;
