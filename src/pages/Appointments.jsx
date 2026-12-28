import { useState } from "react";

const emptyForm = {
  memberName: "",
  doctorName: "",
  date: "",
  time: "",
  reason: ""
};

function Appointments({ appointments, members, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((oldForm) => ({ ...oldForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.memberName ||
      !form.doctorName.trim() ||
      !form.date ||
      !form.time
    ) {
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

  function handleEdit(appointment) {
    setForm({
      memberName: appointment.memberName,
      doctorName: appointment.doctorName,
      date: appointment.date,
      time: appointment.time,
      reason: appointment.reason || ""
    });
    setEditingId(appointment.id);
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">DOCTOR VISITS</p>
          <h2>Appointments</h2>
          <p className="muted">Save and manage your family's doctor appointments.</p>
        </div>
        <span className="count-pill">{appointments.length} appointments</span>
      </div>

      <div className="content-grid">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <h3>{editingId ? "Update appointment" : "Add appointment"}</h3>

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
            Doctor name
            <input
              name="doctorName"
              value={form.doctorName}
              onChange={handleChange}
              placeholder="Enter doctor name"
              required
            />
          </label>

          <div className="two-fields">
            <label>
              Date
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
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
          </div>

          <label>
            Reason (optional)
            <input
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Example: Regular check-up"
            />
          </label>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingId ? "Update appointment" : "Add appointment"}
            </button>
            {editingId && (
              <button className="secondary-button" type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>

          {members.length === 0 && (
            <p className="helper-text">Add a family member first to create an appointment.</p>
          )}
        </form>

        <div className="panel">
          <h3>Appointment list</h3>

          {appointments.length === 0 ? (
            <div className="empty-state">
              <span>🩺</span>
              <p>No appointments added yet.</p>
            </div>
          ) : (
            <div className="record-list">
              {appointments
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((appointment) => (
                  <div className="record-card" key={appointment.id}>
                    <div className="avatar appointment-avatar">🩺</div>
                    <div className="record-details">
                      <strong>{appointment.doctorName}</strong>
                      <span>{appointment.memberName}</span>
                      <span>
                        {appointment.date} · {appointment.time}
                      </span>
                      {appointment.reason && <span>{appointment.reason}</span>}
                    </div>
                    <div className="record-actions">
                      <button className="small-button" onClick={() => handleEdit(appointment)}>
                        Edit
                      </button>
                      <button className="small-button danger" onClick={() => onDelete(appointment.id)}>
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

export default Appointments;
