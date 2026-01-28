import React, { useState, useEffect } from "react";
import { fetchAlerts, updateAlertStatus, deleteAlert } from "../../api";
import "./AlertList.css";

const AlertList = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState("");

  const loadAlerts = async () => {
    const url = filter
      ? `http://localhost:5000/alerts?country=${filter}`
      : undefined;
    const data = url
      ? await fetch(url).then((r) => r.json())
      : await fetchAlerts();
    setAlerts(data);
  };

  useEffect(() => {
    loadAlerts();
  }, [filter]);

  const handleStatusChange = async (id, currentStatus) => {
    const nextStatus = currentStatus === "Active" ? "Booked" : "Expired";
    await updateAlertStatus(id, nextStatus);
    loadAlerts();
  };

  const handleDelete = async (id) => {
    await deleteAlert(id);
    loadAlerts();
  };

  return (
    <div className="alert-list-container">
      <input
        className="filter-input"
        placeholder="Filter by country"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <table className="alert-table">
        <thead>
          <tr>
            <th>Country</th>
            <th>City</th>
            <th>Visa</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td>{a.country}</td>
              <td>{a.city}</td>
              <td>{a.visaType}</td>
              <td>
                <span className={`status ${a.status}`}>{a.status}</span>
              </td>
              <td>
                <button
                  className="action-btn update"
                  onClick={() => handleStatusChange(a.id, a.status)}
                >
                  Update
                </button>
                <button
                  className="action-btn delete"
                  onClick={() => handleDelete(a.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AlertList;
