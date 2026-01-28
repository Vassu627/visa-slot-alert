import AlertForm from "./components/alertform/AlertForm";
import AlertList from "./components/alertlist/AlertList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1> Visa Slot Alerts</h1>
        <p className="subtitle">The Flying Panda</p>
      </header>

      <AlertForm />
      <AlertList />
    </div>
  );
}

export default App;
