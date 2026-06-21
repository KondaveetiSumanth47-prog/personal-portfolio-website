import Portfolio from "../models/Portfolio.js";
import Stock from "../models/Stock.js";
import Transaction from "../models/Transaction.js";

export const executeTrade = async (req, res, next) => {
  try {
    const { symbol, type, quantity } = req.body;
    const tradeType = String(type || "").toUpperCase();
    const amount = Number(quantity);

    if (!symbol || !["BUY", "SELL"].includes(tradeType) || !Number.isInteger(amount) || amount <= 0) {
      res.status(400);
      throw new Error("Symbol, trade type, and a positive whole quantity are required");
    }

    const stock = await Stock.findOne({ symbol: symbol.toUpperCase(), isActive: true });
    if (!stock) {
      res.status(404);
      throw new Error("Stock not found");
    }

    const total = Number((stock.price * amount).toFixed(2));
    const portfolio = await Portfolio.findOneAndUpdate(
      { user: req.user._id },
      { $setOnInsert: { user: req.user._id } },
      { upsert: true, new: true }
    );

    const holdingIndex = portfolio.holdings.findIndex(
      (holding) => holding.symbol === stock.symbol
    );

    if (tradeType === "BUY") {
      if (portfolio.cashBalance < total) {
        res.status(400);
        throw new Error("Insufficient virtual cash balance");
      }

      portfolio.cashBalance = Number((portfolio.cashBalance - total).toFixed(2));

      if (holdingIndex >= 0) {
        const holding = portfolio.holdings[holdingIndex];
        const nextQuantity = holding.quantity + amount;
        holding.averageCost = Number(
          (((holding.averageCost * holding.quantity) + total) / nextQuantity).toFixed(2)
        );
        holding.quantity = nextQuantity;
      } else {
        portfolio.holdings.push({
          stock: stock._id,
          symbol: stock.symbol,
          name: stock.name,
          quantity: amount,
          averageCost: stock.price
        });
      }
    }

    if (tradeType === "SELL") {
      if (holdingIndex < 0 || portfolio.holdings[holdingIndex].quantity < amount) {
        res.status(400);
        throw new Error("Not enough shares available to sell");
      }

      const holding = portfolio.holdings[holdingIndex];
      holding.quantity -= amount;
      portfolio.cashBalance = Number((portfolio.cashBalance + total).toFixed(2));

      if (holding.quantity === 0) {
        portfolio.holdings.splice(holdingIndex, 1);
      }
    }

    await portfolio.save();

    const transaction = await Transaction.create({
      user: req.user._id,
      stock: stock._id,
      symbol: stock.symbol,
      type: tradeType,
      quantity: amount,
      price: stock.price,
      total,
      status: "APPROVED",
      note: "Executed with virtual balance"
    });

    res.status(201).json({ message: "Trade executed", transaction, portfolio });
  } catch (error) {
    next(error);
  }
};
