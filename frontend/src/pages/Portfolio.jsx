import { useEffect, useState } from "react";
import StockChart from "../components/StockChart.jsx";
import api from "../services/api.js";

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [portfolioResponse, transactionResponse] = await Promise.all([
          api.get("/portfolio"),
          api.get("/portfolio/transactions")
        ]);
        setPortfolio(portfolioResponse.data);
        setTransactions(transactionResponse.data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Could not load portfolio");
      }
    };

    load();
  }, []);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!portfolio) return <div className="panel">Loading portfolio...</div>;

  const allocationPoints = portfolio.holdings.map((holding, index) => ({
    date: new Date(Date.now() + index * 24 * 60 * 60 * 1000),
    price: holding.marketValue
  }));

  return (
    <section>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Holdings and performance</p>
          <h2>Portfolio</h2>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric">
          <span>Cash balance</span>
          <strong>${portfolio.cashBalance.toFixed(2)}</strong>
        </div>
        <div className="metric">
          <span>Holdings value</span>
          <strong>${portfolio.holdingsValue.toFixed(2)}</strong>
        </div>
        <div className="metric">
          <span>Total account value</span>
          <strong>${portfolio.totalValue.toFixed(2)}</strong>
        </div>
      </div>

      <div className="detail-grid">
        <div className="table-panel">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Shares</th>
                <th>Avg cost</th>
                <th>Current</th>
                <th>P/L</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.holdings.length === 0 ? (
                <tr>
                  <td colSpan="5">No holdings yet.</td>
                </tr>
              ) : (
                portfolio.holdings.map((holding) => (
                  <tr key={holding.symbol}>
                    <td className="fw-bold">{holding.symbol}</td>
                    <td>{holding.quantity}</td>
                    <td>${holding.averageCost.toFixed(2)}</td>
                    <td>${holding.currentPrice.toFixed(2)}</td>
                    <td className={holding.profitLoss >= 0 ? "up" : "down"}>
                      ${holding.profitLoss.toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="panel chart-box compact">
          <StockChart points={allocationPoints} />
        </div>
      </div>

      <div className="table-panel mt-4">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th>Time</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction._id}>
                <td>{new Date(transaction.createdAt).toLocaleString()}</td>
                <td>{transaction.symbol}</td>
                <td>{transaction.type}</td>
                <td>{transaction.quantity}</td>
                <td>${transaction.total.toFixed(2)}</td>
                <td>{transaction.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Portfolio;
