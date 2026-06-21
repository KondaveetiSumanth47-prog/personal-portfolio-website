import axios from "axios";
import Stock from "../models/Stock.js";

export const listStocks = async (req, res, next) => {
  try {
    const { q, sector } = req.query;
    const query = { isActive: true };

    if (q) {
      query.$or = [
        { symbol: new RegExp(q, "i") },
        { name: new RegExp(q, "i") }
      ];
    }

    if (sector) query.sector = sector;

    const stocks = await Stock.find(query).sort({ symbol: 1 });
    res.json(stocks);
  } catch (error) {
    next(error);
  }
};

export const getStock = async (req, res, next) => {
  try {
    const stock = await Stock.findOne({
      symbol: req.params.symbol.toUpperCase(),
      isActive: true
    });

    if (!stock) {
      res.status(404);
      throw new Error("Stock not found");
    }

    res.json(stock);
  } catch (error) {
    next(error);
  }
};

export const refreshMarketData = async (_req, res, next) => {
  try {
    if (!process.env.MARKET_API_URL) {
      const stocks = await Stock.find({ isActive: true });
      await Promise.all(
        stocks.map((stock) => {
          const drift = Number((Math.random() * 6 - 3).toFixed(2));
          const nextPrice = Math.max(1, Number((stock.price + drift).toFixed(2)));
          stock.change = Number((nextPrice - stock.price).toFixed(2));
          stock.changePercent = Number(((stock.change / stock.price) * 100).toFixed(2));
          stock.price = nextPrice;
          stock.historicalData.push({ date: new Date(), price: nextPrice });
          stock.historicalData = stock.historicalData.slice(-30);
          return stock.save();
        })
      );
      return res.json({ message: "Market data simulated", count: stocks.length });
    }

    const { data } = await axios.get(process.env.MARKET_API_URL, {
      headers: process.env.MARKET_API_KEY
        ? { Authorization: `Bearer ${process.env.MARKET_API_KEY}` }
        : undefined
    });

    return res.json({ message: "Market provider response received", data });
  } catch (error) {
    return next(error);
  }
};
