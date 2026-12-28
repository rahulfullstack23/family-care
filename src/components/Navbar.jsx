const menuItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "members", label: "Family Members" },
  { id: "medicines", label: "Medicines" },
  { id: "appointments", label: "Appointments" }
];

function Navbar({ activePage, onChangePage, email, onLogout }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">+</div>
        <div><h1>FamilyCare</h1><p>Care for your loved ones</p></div>
      </div>

      <nav className="navigation">
        {menuItems.map((item) => (
          <button key={item.id}
            className={activePage === item.id ? "nav-button active" : "nav-button"}
            onClick={() => onChangePage(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="user-area">
        <span title={email}>{email}</span>
        <button className="logout-button" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Navbar;
