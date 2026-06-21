import { useEffect, useState } from "react";
import api from "../services/api.js";

const emptyStock = {
  symbol: "",
  name: "",
  sector: "",
  price: "",
  open: "",
  high: "",
  low: "",
  volume: "",
  description: ""
};

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stock, setStock] = useState(emptyStock);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAdminData = async () => {
    const [summaryResponse, usersResponse, transactionResponse] = await Promise.all([
      api.get("/admin/summary"),
      api.get("/admin/users"),
      api.get("/admin/transactions")
    ]);
    setSummary(summaryResponse.data);
    setUsers(usersResponse.data);
    setTransactions(transactionResponse.data);
  };

  useEffect(() => {
    loadAdminData().catch((apiError) => {
      setError(apiError.response?.data?.message || "Could not load admin data");
    });
  }, []);

  const updateUser = async (id, changes) => {
    await api.patch(`/admin/users/${id}`, changes);
    await loadAdminData();
  };

  const updateTransaction = async (id, status) => {
    await api.patch(`/admin/transactions/${id}/status`, { status });
    await loadAdminData();
  };

  const createStock = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/admin/stocks", {
        ...stock,
        price: Number(stock.price),
        open: Number(stock.open || stock.price),
        high: Number(stock.high || stock.price),
        low: Number(stock.low || stock.price),
        volume: Number(stock.volume || 0),
        historicalData: [{ date: new Date(), price: Number(stock.price) }]
      });
      setStock(emptyStock);
      setMessage("Stock created successfully");
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not create stock");
    }
  };

  if (error && !summary) return <div className="alert alert-danger">{error}</div>;

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Moderation and operations</p>
          <h2>Admin Dashboard</h2>
        </div>
        <button
          className="btn btn-outline-primary"
          onClick={() =>
            api.post("/stocks/market/refresh").then(loadAdminData).catch((apiError) => {
              setError(apiError.response?.data?.message || "Refresh failed");
            })
          }
        >
          Refresh Market
        </button>
      </div>

      {summary && (
        <div className="metric-grid">
          {Object.entries(summary).map(([label, value]) => (
            <div className="metric" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="admin-grid">
        <form className="panel" onSubmit={createStock}>
          <h3>Add Stock</h3>
          <div className="form-grid">
            {Object.keys(emptyStock).map((key) => (
              <label className="form-label" key={key}>
                {key}
                <input
                  className="form-control"
                  value={stock[key]}
                  required={["symbol", "name", "sector", "price"].includes(key)}
                  onChange={(event) =>
                    setStock((current) => ({ ...current, [key]: event.target.value }))
                  }
                />
              </label>
            ))}
          </div>
          <button className="btn btn-primary">Create Stock</button>
        </form>

        <div className="table-panel">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item._id}>
                  <td>
                    <strong>{item.name}</strong>
                    <small className="d-block text-muted">{item.email}</small>
                  </td>
                  <td>{item.role}</td>
                  <td>{item.isActive ? "Active" : "Disabled"}</td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateUser(item._id, { isActive: !item.isActive })}
                    >
                      Toggle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="table-panel mt-4">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th>Investor</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction._id}>
                <td>{transaction.user?.name || "Unknown"}</td>
                <td>{transaction.symbol}</td>
                <td>{transaction.type}</td>
                <td>${transaction.total.toFixed(2)}</td>
                <td>{transaction.status}</td>
                <td className="text-end">
                  <select
                    className="form-select form-select-sm status-select"
                    value={transaction.status}
                    onChange={(event) => updateTransaction(transaction._id, event.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDashboard;
