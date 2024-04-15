const Chat = require("../../model/chat.model");

//import chatTopic
const ChatTopic = require("../../model/chatTopic.model");
const User = require("../../model/user.model");
const Doctor = require("../../model/doctor.model");

//fcm-node
var fcmNode = require("fcm-node");
var fcm = new fcmNode(process?.env?.SERVER_KEY);

//create chat for image
exports.createChat = async (req, res) => {
  try {
    const { senderId, receiverId, senderRole, messageType } = req.body;
    const file = req.file;

    console.log(req.body);

    if (!senderId || !receiverId || !senderRole || !messageType) {
      if (req.file) deleteFile(req.file);
      return res.status(400).json({ status: false, message: "Oops ! Invalid details." });
    }

    let sender, receiver;

    if (senderRole === "doctor") {
      sender = await Doctor.findById(senderId);
      receiver = await User.findById(receiverId);


    } else if (senderRole === "user") {
      sender = await User.findById(senderId);
      receiver = await Doctor.findById(receiverId);
    } else {
      return res.status(200).json({ status: false, message: "senderRole must be passed valid." });
    }


    if (!sender) {
      if (req.file) deleteFile(req.file);
      return res.status(200).json({ status: false, message: "sender not found or invalid role." });
    }

    if (!receiver) {
      if (req.file) deleteFile(req.file);
      return res.status(200).json({ status: false, message: "receiver not found or invalid role." });
    }

    let chatTopic
    chatTopic = await ChatTopic.findOne({
      $or: [{ $and: [{ sender: sender._id }, { receiver: receiver._id }] }, { $and: [{ sender: receiver._id }, { receiver: sender._id }] }],
    }).populate({ path: 'sender', select: 'name image _id' }).populate({ path: 'receiver', select: 'name image _id' });

    if (!chatTopic) {
      chatTopic = new ChatTopic();

      chatTopic.sender = sender._id;
      chatTopic.receiver = receiver._id;
    }

    const chat = new Chat();

    chat.sender = sender._id;
    chat.role = senderRole;
    

    if (messageType == 2) {
      chat.messageType = 2;
      chat.message = "📸 Image";
      chat.image = req.file ? process?.env?.baseURL + req?.file?.path : null;
    }else if (messageType == 1) {
      chat.messageType = 1;
      chat.message = req.body.message
    } 
    else {
      if (req.file) deleteFile(req.file);
      return res.status(200).json({ status: false, message: "messageType must be passed valid." });
    }

    chat.chatTopic = chatTopic._id;
    chat.date = new Date().toLocaleString();

    chatTopic.chat = chat._id;

    await Promise.all([chat.save(), chatTopic.save()]);



    res.status(200).json({
      status: true,
      message: "Success",
      data: chat,
    });

    if (!receiver.isBlock) {
      const payload = {
        to: sender.fcmToken,
        notification: {
          body: `${sender.name} sent a message: ${chat.message}`,
          image: sender.image,
        },
      };

      await fcm.send(payload, function (err, response) {
        if (err) {
          console.log("Something has gone wrong: ", err);
        } else {
          console.log("Successfully sent with response: ", response);
        }
      });
    }
  } catch (error) {
    if (req.file) deleteFile(req.file);
    console.log(error);
    return res.status(500).json({ status: false, message: error.message || "Internal Server Error" });
  }
};


//get old chat between the users
exports.getOldChatForUser = async (req, res) => {
  try {
    if (!req.query.sender || !req.query.receiver) {
      return res.status(200).json({ status: false, message: "sender and receiver must be required." });
    }

    const start = req.query.start ? parseInt(req.query.start) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;

    let chatTopic;
    const [sender, receiver, foundChatTopic] = await Promise.all([
      User.findById(req.query.sender),
      Doctor.findById(req.query.receiver),
      ChatTopic.findOne({
        $or: [
          { $and: [{ sender: req.query.sender }, { receiver: req.query.receiver }] },
          { $and: [{ sender: req.query.receiver }, { receiver: req.query.sender }] },
        ],
      }),
    ]);

    chatTopic = foundChatTopic;

    if (!sender) {
      return res.status(200).json({ status: false, message: "Sender does not found." });
    }

    if (!receiver) {
      return res.status(200).json({ status: false, message: "Receiver dose not found." });
    }

    if (!chatTopic) {
      chatTopic = new ChatTopic();

      chatTopic.sender = SVGAnimatedNumber._id;
      chatTopic.receiver = receiverSVGAnimatedNumber._id;
    }

    const [savedChatTopic, chat] = await Promise.all([
      chatTopic.save(),
      Chat.find({ chatTopic: chatTopic._id })
        .sort({ createdAt: -1 })
        .skip((start - 1) * limit)
        .limit(limit)
        .lean(),
    ]);

    return res
      .status(200)
      .json({ status: true, message: "finally, get old chat between the users.", chatTopic: chatTopic._id, chat: chat });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: false, error: error.message || "Internal Server Error" });
  }
};
