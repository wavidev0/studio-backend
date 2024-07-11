const ChatBoat = require("../../models/chatBoat.model");
const User = require("../../models/user.model");

//create data in chatBoat
exports.createChatBoat = async (req, res) => {
  try {
    const { userId, message, time, isSendByUser } = req.body;

    if (!userId || !message || !time) {
      return res.status(400).json({ status: false, message: "Oops ! Invalid details." });
    }

    const [chatBoat, user] = await Promise.all([ChatBoat.findOne({ user: userId }), User.findById(userId)]);

    if (!user) {
      return res.status(200).json({
        status: false,
        message: "User not found.",
      });
    }

    if (chatBoat) {
      chatBoat.user = userId;
      chatBoat.message = message;
      chatBoat.time = time;
      chatBoat.isSendByUser = isSendByUser;
      await chatBoat.save();

      return res.status(200).json({
        status: true,
        message: "ChatBoat created.",
        data: chatBoat,
      });
    } else {
      const newChatBoat = new ChatBoat();
      newChatBoat.user = userId;
      newChatBoat.message = message;
      newChatBoat.time = time;
      newChatBoat.isSendByUser = isSendByUser;
      await newChatBoat.save();

      return res.status(200).json({
        status: true,
        message: "ChatBoat created.",
        data: newChatBoat,
      });
    }
  } catch (error) {
    if (req.file) deleteFile(req.file);
    console.log(error);
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};

//get old data of chatBoat
exports.getChatBoat = async (req, res) => {
  try {
    const { chatBoatId } = req.query;

    if (!chatBoatId) {
      return res.status(400).json({ status: false, message: "Oops ! Invalid details." });
    }

    const chatBoat = await ChatBoat.findOne({ _id: chatBoatId });

    if (!chatBoat) {
      return res.status(200).json({
        status: false,
        message: "ChatBoat not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Success",
      data: chatBoat,
    });
  } catch (error) {
    if (req.file) deleteFile(req.file);
    console.log(error);
    return res.status(500).json({
      status: false,
      message: error.message || "Internal Server Error",
    });
  }
};
