const API_URL = "http://localhost:5000/alerts";

export const fetchAlerts = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const createAlert = async (alert) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(alert),
  });
  return res.json();
};

export const updateAlertStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
};

export const deleteAlert = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
};
