import Portfolio from "../models/Portfolio.js";
import Stock from "../models/Stock.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";

export const getSummary = async (_req, res, next) => {
  try {
    const [users, stocks, transactions, portfolios] = await Promise.all([
      User.countDocuments(),
      Stock.countDocuments(),
      Transaction.countDocuments(),
      Portfolio.countDocuments()
    ]);

    res.json({ users, stocks, transactions, portfolios });
  } catch (error) {
    next(error);
  }
};

export const listUsers = async (_req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    user.role = req.body.role || user.role;
    if (typeof req.body.isActive === "boolean") user.isActive = req.body.isActive;
    await user.save();

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive
    });
  } catch (error) {
    next(error);
  }
};

export const createStock = async (req, res, next) => {
  try {
    const stock = await Stock.create(req.body);
    res.status(201).json(stock);
  } catch (error) {
    next(error);
  }
};

export const updateStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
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

export const deleteStock = async (req, res, next) => {
  try {
    const stock = await Stock.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!stock) {
      res.status(404);
      throw new Error("Stock not found");
    }
    res.json({ message: "Stock disabled", stock });
  } catch (error) {
    next(error);
  }
};

export const listTransactions = async (_req, res, next) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email")
      .populate("stock", "name price")
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    next(error);
  }
};

export const updateTransactionStatus = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!transaction) {
      res.status(404);
      throw new Error("Transaction not found");
    }
    res.json(transaction);
  } catch (error) {
    next(error);
  }
};
