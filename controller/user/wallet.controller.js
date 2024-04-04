const Wallet = require("../../model/userWallet.model");
const User = require("../../model/user.model");
const WalletHistory = require("../../model/userWalletHistory.model");
const moment = require("moment");

exports.get = async (req, res) => {
  try {
    if (!req.query.userId) {
      return res
        .status(201)
        .send({ status: false, message: "userId is required" });
    }
    const user = await User.findOne({
      _id: req?.query?.userId,
      isDelete: false,
    });
    if (!user) {
      return res.status(200).send({ status: false, message: "User Not Found" });
    }

    const wallet = await Wallet.findOne({ user: req.query.userId });
    if (!wallet) {
      return res
        .status(201)
        .send({ status: false, message: "User wallet data not found" });
    }
    return res.status(200).send({
      status: true,
      message: "Wallet fetch successfully",
      data: wallet,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};

exports.loadWallet = async (req, res) => {
  try {
    if (!req.query.userId || !req.query.amount || !req.query.paymentGateway) {
      return res
        .status(201)
        .send({ status: false, message: "Invalid Details" });
    }

    const user = await User.findOne({
      _id: req?.query?.userId,
      isDelete: false,
    });
    if (!user) {
      return res.status(200).send({ status: false, message: "User Not Found" });
    }

    const wallet = await Wallet.findOne({ user: req.query.userId });
    if (!wallet) {
      return res
        .status(201)
        .send({ status: false, message: "User wallet data not found" });
    }



    wallet.amount += parseInt(req.query.amount);
    await wallet.save();

    const history = await new WalletHistory({
      user: user._id,
      wallet: wallet._id,
      amount :parseInt(req.query.amount),
      paymentGateway:req.query.paymentGateway,
      date: moment().format("YYYY-MM-DD"),
    });

    await history.save();
    return res
      .status(200)
      .send({
        status: false,
        message: "Wallet load successfully",
        data: wallet,
        history
      });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      error: error.message || "Internal Server Error",
    });
  }
};
