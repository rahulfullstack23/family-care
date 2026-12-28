import StatCard from "../components/StatCard";

function Dashboard({ members, medicines, appointments, onOpenPage }) {
  const today = new Date().toISOString().split("T")[0];

  const upcomingAppointments = appointments
    .filter((appointment) => appointment.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">FAMILY OVERVIEW</p>
          <h2>Welcome to FamilyCare</h2>
          <p className="muted">Keep your family's basic health details organized.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Family Members"
          value={members.length}
          description="People added to your family"
          icon="👨‍👩‍👧"
        />
        <StatCard
          title="Medicine Records"
          value={medicines.length}
          description="Saved medicine details"
          icon="💊"
        />
        <StatCard
          title="Appointments"
          value={appointments.length}
          description="Doctor visits saved"
          icon="🩺"
        />
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Upcoming appointments</h3>
              <p className="muted">Your next scheduled doctor visits</p>
            </div>
            <button
              className="text-button"
              onClick={() => onOpenPage("appointments")}
            >
              View all
            </button>
          </div>

          {upcomingAppointments.length === 0 ? (
            <div className="empty-state">
              <span>📅</span>
              <p>No upcoming appointments.</p>
            </div>
          ) : (
            <div className="simple-list">
              {upcomingAppointments.map((appointment) => (
                <div className="list-row" key={appointment.id}>
                  <div className="date-box">
                    <strong>{new Date(`${appointment.date}T00:00:00`).getDate()}</strong>
                    <span>
                      {new Date(`${appointment.date}T00:00:00`).toLocaleString(
                        "en",
                        { month: "short" }
                      )}
                    </span>
                  </div>
                  <div className="list-main">
                    <strong>{appointment.doctorName}</strong>
                    <span>
                      {appointment.memberName} · {appointment.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel quick-panel">
          <h3>Quick actions</h3>
          <p className="muted">Add a new record to your family organizer.</p>

          <button
            className="quick-action"
            onClick={() => onOpenPage("members")}
          >
            <span>👨‍👩‍👧</span>
            <span>
              <strong>Add family member</strong>
              <small>Save a family member's details</small>
            </span>
            <b>›</b>
          </button>

          <button
            className="quick-action"
            onClick={() => onOpenPage("medicines")}
          >
            <span>💊</span>
            <span>
              <strong>Add medicine</strong>
              <small>Keep a medicine record</small>
            </span>
            <b>›</b>
          </button>

          <button
            className="quick-action"
            onClick={() => onOpenPage("appointments")}
          >
            <span>🩺</span>
            <span>
              <strong>Book appointment</strong>
              <small>Save a doctor visit</small>
            </span>
            <b>›</b>
          </button>
        </div>
      </div>

      <p className="notice">
        Note: FamilyCare is a basic organizer for sample records. It does not
        provide medical advice or replace professional healthcare.
      </p>
    </section>
  );
}

export default Dashboard;
