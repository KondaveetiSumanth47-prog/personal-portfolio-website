import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

const Market = () => {
  const [stocks, setStocks] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStocks = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/stocks", { params: { q: query || undefined } });
        setStocks(data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Could not load stocks");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadStocks, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const leaders = useMemo(
    () => [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 3),
    [stocks]
  );

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Live market</p>
          <h2>Market Dashboard</h2>
        </div>
        <input
          className="form-control search-input"
          placeholder="Search symbol or company"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="metric-grid">
        {leaders.map((stock) => (
          <div className="metric" key={stock.symbol}>
            <span>{stock.symbol}</span>
            <strong>${stock.price.toFixed(2)}</strong>
            <em className={stock.changePercent >= 0 ? "up" : "down"}>
              {stock.changePercent.toFixed(2)}%
            </em>
          </div>
        ))}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-panel">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Company</th>
              <th>Sector</th>
              <th>Price</th>
              <th>Change</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">Loading market data...</td>
              </tr>
            ) : (
              stocks.map((stock) => (
                <tr key={stock._id}>
                  <td className="fw-bold">{stock.symbol}</td>
                  <td>{stock.name}</td>
                  <td>{stock.sector}</td>
                  <td>${stock.price.toFixed(2)}</td>
                  <td className={stock.changePercent >= 0 ? "up" : "down"}>
                    {stock.changePercent.toFixed(2)}%
                  </td>
                  <td className="text-end">
                    <Link className="btn btn-sm btn-outline-primary" to={`/stocks/${stock.symbol}`}>
                      Trade
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Market;
