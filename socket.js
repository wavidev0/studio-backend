var fcmNode = require("fcm-node");
var fcm = new fcmNode(process?.env?.SERVER_KEY);

//moment
const moment = require("moment");

//mongoose
const mongoose = require("mongoose");
const ChatTopic = require("./model/chatTopic.model");
const Chat = require("./model/chat.model");


io.on("connection", async (socket) => {

    const { globalRoom } = socket.handshake.query;
    console.log("globalRoom", globalRoom);

    const id = globalRoom && globalRoom.split(":")[1];
    console.log("socket connected with userId:   ", id);

    socket.join(globalRoom);

    //chat
    socket.on("message", async (data) => {
        console.log("data in message =====================================  ", data);

        const parseData = JSON.parse(data);
        console.log("parseData", parseData);

        const chatTopic = await ChatTopic.findById(data?.chatData?.chatTopicId).populate("sender receiver admin");
        console.log("chatTopic in message:  ", chatTopic._id);

        const socket1 = await io.in(globalRoom).fetchSockets();
        console.log("socket1 in message:", socket1.length);
        

        io.in("globalRoom:" + chatTopic?.sender?._id.toString()).emit("message", data);
        io.in("globalRoom:" + chatTopic?.receiver?._id.toString()).emit("message", data);

        if (chatTopic && parseData?.messageType == 1) {
            const chat = new Chat();

            chat.sender = parseData?.sender;
            chat.messageType = 1;
            chat.message = parseData?.message;
            chat.image = "";
            chat.chatTopicId = chatTopic._id;
            chat.date = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
            await chat.save();

            chatTopic.chat = chat._id;
            await chatTopic.save();

            let receiverUser, senderUser;
            if (chatTopic.sender._id.toString() === parseData.sender.toString()) {
                sender = chatTopic.sender;
                receiverUser = chatTopic.receiver;
            } else if (chatTopic.receiverUserId._id) {
                sender = chatTopic.receiver;
                receiver = chatTopic.sender;
            }

            if (!receiver.isBlock) {
                const payload = {
                    to: receiver.fcmToken,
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
        }
    });


});