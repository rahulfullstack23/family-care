function StatCard({ title, value, description, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-icon">{icon}</span>
        <span className="stat-value">{value}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default StatCard;
