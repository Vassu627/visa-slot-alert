import React, { useState, useEffect } from "react";
import { fetchAlerts, updateAlertStatus, deleteAlert,createAlert } from "../../api";
import "./AlertList.css";



const AlertList = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 5; 
const loadAlerts = async () => {
  try {
    const params = new URLSearchParams();
    params.append("page", page);
    params.append("limit", limit);
    if (filter) params.append("country", filter);

    const res = await fetchAlerts(params.toString());

    setAlerts(res.data || []);
    setTotal(res.total || 0);
  } catch (error) {
    console.error("Error loading alerts:", error);
  }
};

  
  useEffect(() => {
    setPage(1); 
  }, [filter]);

  useEffect(() => {
    loadAlerts();
  }, [filter, page]);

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
        {alerts.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              No alerts found
            </td>
          </tr>
        ) : (
          alerts.map((a) => (
            <tr key={a.id}>
              <td>{a.country}</td>
              <td>{a.city}</td>
              <td>{a.visaType}</td>
              <td>
                <span className={`status ${a.status}`}>
                  {a.status}
                </span>
              </td>
              <td>
                <button
                  className="action-btn update"
                  onClick={() =>
                    handleStatusChange(a.id, a.status)
                  }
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
          ))
        )}
      </tbody>
    </table>

    <div className="pagination-buttons">
      <button
        className="prev-button"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>

      <span className="page-info">
        Page {page} of {Math.ceil(total / limit)}
      </span>

      <button
        className="next-button"
        disabled={page >= Math.ceil(total / limit)}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  </div>
);

};

export default AlertList;
