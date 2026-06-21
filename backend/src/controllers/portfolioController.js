import Portfolio from "../models/Portfolio.js";
import Transaction from "../models/Transaction.js";

const withMarketValues = (portfolio) => {
  let holdingsValue = 0;
  const holdings = portfolio.holdings.map((holding) => {
    const currentPrice = holding.stock?.price || 0;
    const marketValue = Number((holding.quantity * currentPrice).toFixed(2));
    const costBasis = Number((holding.quantity * holding.averageCost).toFixed(2));
    const profitLoss = Number((marketValue - costBasis).toFixed(2));
    holdingsValue += marketValue;

    return {
      stock: holding.stock,
      symbol: holding.symbol,
      name: holding.name,
      quantity: holding.quantity,
      averageCost: holding.averageCost,
      currentPrice,
      marketValue,
      profitLoss
    };
  });

  return {
    cashBalance: Number(portfolio.cashBalance.toFixed(2)),
    holdings,
    holdingsValue: Number(holdingsValue.toFixed(2)),
    totalValue: Number((portfolio.cashBalance + holdingsValue).toFixed(2))
  };
};

export const getPortfolio = async (req, res, next) => {
  try {
    let portfolio = await Portfolio.findOne({ user: req.user._id }).populate("holdings.stock");
    if (!portfolio) portfolio = await Portfolio.create({ user: req.user._id });
    res.json(withMarketValues(portfolio));
  } catch (error) {
    next(error);
  }
};

export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .populate("stock", "name price")
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};
