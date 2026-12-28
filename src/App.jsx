import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import { getFamilyData, saveFamilyData } from "./services/firebaseDatabase";
import Navbar from "./components/Navbar";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import Medicines from "./pages/Medicines";
import Appointments from "./pages/Appointments";

const emptyData = { members: [], medicines: [], appointments: [] };

function App() {
  const { user, signup, login, logout } = useAuth();
  const [activePage, setActivePage] = useState("dashboard");
  const [data, setData] = useState(emptyData);
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load the signed-in user's records from Firebase.
  useEffect(() => {
    if (!user) {
      setData(emptyData);
      setLoadingData(false);
      return;
    }

    let isActive = true;
    setLoadingData(true);
    setError("");

    getFamilyData(user.uid)
      .then((savedData) => {
        if (isActive) setData(savedData);
      })
      .catch((err) => {
        if (isActive) setError(err.message);
      })
      .finally(() => {
        if (isActive) setLoadingData(false);
      });

    return () => { isActive = false; };
  }, [user]);

  // Save updated records to Firebase Realtime Database.
  async function updateData(nextData) {
    setData(nextData);
    setSaving(true);
    setError("");
    setMessage("");

    try {
      await saveFamilyData(user.uid, nextData);
      setMessage("Changes saved successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function addItem(listName, item) {
    const newItem = { id: Date.now(), ...item };
    updateData({ ...data, [listName]: [...data[listName], newItem] });
  }

  function updateItem(listName, id, updatedItem) {
    const updatedList = data[listName].map((item) =>
      item.id === id ? { ...item, ...updatedItem } : item
    );
    updateData({ ...data, [listName]: updatedList });
  }

  function deleteItem(listName, id) {
    const shouldDelete = window.confirm("Are you sure you want to delete this record?");
    if (!shouldDelete) return;

    const updatedList = data[listName].filter((item) => item.id !== id);
    updateData({ ...data, [listName]: updatedList });
  }

  if (!user) return <AuthPage onLogin={login} onSignup={signup} />;

  if (loadingData) {
    return <div className="loading-screen">Loading your FamilyCare records...</div>;
  }

  function renderPage() {
    if (activePage === "members") {
      return <Members members={data.members}
        onAdd={(item) => addItem("members", item)}
        onUpdate={(id, item) => updateItem("members", id, item)}
        onDelete={(id) => deleteItem("members", id)} />;
    }

    if (activePage === "medicines") {
      return <Medicines medicines={data.medicines} members={data.members}
        onAdd={(item) => addItem("medicines", item)}
        onUpdate={(id, item) => updateItem("medicines", id, item)}
        onDelete={(id) => deleteItem("medicines", id)} />;
    }

    if (activePage === "appointments") {
      return <Appointments appointments={data.appointments} members={data.members}
        onAdd={(item) => addItem("appointments", item)}
        onUpdate={(id, item) => updateItem("appointments", id, item)}
        onDelete={(id) => deleteItem("appointments", id)} />;
    }

    return <Dashboard members={data.members} medicines={data.medicines}
      appointments={data.appointments} onOpenPage={setActivePage} />;
  }

  return (
    <div className="app">
      <Navbar activePage={activePage} onChangePage={setActivePage}
        email={user.email} onLogout={logout} />
      <main className="main-content">
        <div className="page-container">
          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-banner">{error}</p>}
          {saving && <p className="saving-message">Saving changes...</p>}
          {renderPage()}
        </div>
      </main>
      <footer className="footer">FamilyCare · A simple family health organizer</footer>
    </div>
  );
}

export default App;
