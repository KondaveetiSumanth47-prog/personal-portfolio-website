import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import StockChart from "../components/StockChart.jsx";
import api from "../services/api.js";

const StockDetail = () => {
  const { symbol } = useParams();
  const [stock, setStock] = useState(null);
  const [trade, setTrade] = useState({ type: "BUY", quantity: 1 });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStock = async () => {
    const { data } = await api.get(`/stocks/${symbol}`);
    setStock(data);
  };

  useEffect(() => {
    loadStock().catch((apiError) => {
      setError(apiError.response?.data?.message || "Could not load stock");
    });
  }, [symbol]);

  const submitTrade = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const { data } = await api.post("/trades", {
        symbol,
        type: trade.type,
        quantity: Number(trade.quantity)
      });
      setMessage(`${data.transaction.type} order completed for ${data.transaction.quantity} shares.`);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Trade failed");
    }
  };

  if (error && !stock) return <div className="alert alert-danger">{error}</div>;
  if (!stock) return <div className="panel">Loading stock...</div>;

  return (
    <section>
      <div className="detail-grid">
        <div className="panel">
          <p className="eyebrow">{stock.sector}</p>
          <h2>{stock.name}</h2>
          <div className="price-row">
            <strong>${stock.price.toFixed(2)}</strong>
            <span className={stock.changePercent >= 0 ? "up" : "down"}>
              {stock.change >= 0 ? "+" : ""}
              {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </span>
          </div>
          <p>{stock.description}</p>
          {stock.discountNote && <span className="badge text-bg-success">{stock.discountNote}</span>}
          <div className="chart-box">
            <StockChart points={stock.historicalData} />
          </div>
        </div>

        <form className="panel trade-card" onSubmit={submitTrade}>
          <h3>Place Order</h3>
          <label className="form-label">
            Side
            <select
              className="form-select"
              value={trade.type}
              onChange={(event) => setTrade((current) => ({ ...current, type: event.target.value }))}
            >
              <option value="BUY">Buy</option>
              <option value="SELL">Sell</option>
            </select>
          </label>
          <label className="form-label">
            Quantity
            <input
              className="form-control"
              type="number"
              min="1"
              step="1"
              value={trade.quantity}
              onChange={(event) =>
                setTrade((current) => ({ ...current, quantity: event.target.value }))
              }
            />
          </label>
          <div className="order-total">
            <span>Estimated total</span>
            <strong>${(Number(trade.quantity || 0) * stock.price).toFixed(2)}</strong>
          </div>
          {message && <div className="alert alert-success py-2">{message}</div>}
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <button className="btn btn-primary w-100">Submit Order</button>
        </form>
      </div>
    </section>
  );
};

export default StockDetail;
