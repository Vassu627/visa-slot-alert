const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/alerts";

// GET alerts
export const fetchAlerts = async (queryString = "") => {
  const res = await fetch(`${API_URL}?${queryString}`);
  if (!res.ok) {
    throw new Error("Failed to fetch alerts");
  }
  return res.json();
};

// CREATE alert
export const createAlert = async (alert) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(alert),
  });

  if (!res.ok) {
    throw new Error("Failed to create alert");
  }

  return res.json();
};

// UPDATE status
export const updateAlertStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    throw new Error("Failed to update alert");
  }

  return res.json();
};

// DELETE alert
export const deleteAlert = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete alert");
  }
};
