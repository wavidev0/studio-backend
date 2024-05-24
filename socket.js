var fcmNode = require("fcm-node");
var fcm = new fcmNode(process?.env?.SERVER_KEY);

//moment
const moment = require("moment");

//mongoose
const mongoose = require("mongoose");
const ChatTopic = require("./models/chatTopic.model");
const Chat = require("./models/chat.model");
const User = require("./models/user.model");

io.on("connection", async (socket) => {
  console.log("Socket Connection done Client ID: ", socket.id);
  console.log("socket.connected:           ", socket.connected);
  console.log("Current rooms:", socket.rooms);
  console.log("socket.handshake.query", socket.handshake.query);

  const { globalRoom } = socket.handshake.query;
  console.log("globalRoom", globalRoom);

  const id = globalRoom && globalRoom.split(":")[1];
  console.log("socket connected with userId:   ", id);

  socket.join(globalRoom);

  //chat
  socket.on("message", async (data) => {
    console.log(
      "data in message =====================================  ",
      data
    );

    console.log("data", data);

    const chatTopic = await ChatTopic.findById(data?.chatTopicId).populate(
      "sender receiver"
    );
    console.log("chatTopic in message:  ", chatTopic._id);

    const socket1 = await io.in(globalRoom).fetchSockets();
    console.log("socket1 in message:", socket1.length);

    let chat
    if (chatTopic && data?.messageType == 1) {
       chat = new Chat();

      chat.sender = data?.sender;
        chat.receiver = chatTopic?.receiver;
      chat.messageType = 1;
      chat.message = data?.message;
      chat.role = data?.role;
      chat.image = "";
      chat.chatTopic = chatTopic._id;
      chat.date = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
      });
      await chat.save();

      console.log("chat", chat);

      chatTopic.chat = chat._id;
      await chatTopic.save();

      let receiver, sender;
      if (data.role == "doctor") {
        sender = chatTopic.sender;
        receiverImage = chatTopic.receiver;
      } else {
        sender = chatTopic.receiver;
        receiver = chatTopic.sender;
      }

      if (!receiver?.isBlock) {
        const payload = {
          to: receiver?.fcmToken,
          notification: {
            body: `${sender?.name} sent a message: ${chat?.message}`,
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

    io.in("globalRoom:" + chatTopic?.sender?._id.toString()).emit(
      "message",
      {
        
        ...data,
        time: chat?.date
      }
    );

    io.in("globalRoom:" + chatTopic?.receiver?._id.toString()).emit(
      "message",
      {
        ...data,
        time: chat?.date
      }
    );
  });

  socket.on("messageRead", async (data) => {
    console.log("Data in messageRead event:", data);

    try {
      const { messageIds } = data;

      await Chat.updateMany(
        { _id: { $in: messageIds } },
        { $set: { isRead: true } }
      );

      console.log(
        `Updated isRead to true for messages with IDs: ${messageIds}`
      );
    } catch (error) {
      console.error("Error updating messages:", error);
    }
  });

  //call
  socket.on("makeCall", async (data) => {
    console.log("makeCall API data ==============================", data);

    const [caller, receiver] = await Promise.all([
      User.findById(data?.callerId),
      User.findById(data?.receiverId),
    ]);

    if (!caller) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "caller user does not found."
      );
    }

    if (caller.isBlock) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "caller user blocked by the admin.",
        { isBlock: true }
      );
    }

    if (caller.isBusy && caller.callId) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "Oops ! caller user busy with someone else.",
        { isBusy: true }
      );
    }

    if (!receiver) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "receiver user does not found."
      );
    }

    if (receiver.isBlock) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "receiver user blocked by the admin.",
        { isBlock: true }
      );
    }

    if (!receiver.isOnline) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "Oops ! receiver user is not online.",
        { isOnline: false }
      );
    }

    if (receiver.isBusy && receiver.callId) {
      io.in("globalRoom:" + caller._id.toString()).emit(
        "makeCall",
        "Oops ! receiver user busy with someone else.",
        { isBusy: true }
      );
    }

    //history for make call
    const callHistory = new CallHistory();
    callHistory.callerId = caller._id;
    callHistory.receiverId = receiver._id;
    callHistory.callStartTime = moment(new Date()).format("HH:mm:ss");
    await callHistory.save();

    caller.isBusy = true;
    caller.callId = callHistory._id;
    await caller.save();

    receiver.isBusy = true;
    receiver.callId = callHistory._id;
    await receiver.save();

    const dataOfVideoCall = {
      callerId: caller._id,
      receiverId: receiver._id,
      callerImage: caller.image,
      callerName: caller.name,
      receiverName: receiver.name,
      receiverImage: receiver.image,
      callId: callHistory._id,
    };

    io.in("globalRoom:" + receiver._id.toString()).emit(
      "callRequest",
      dataOfVideoCall
    );
    io.in("globalRoom:" + caller._id.toString()).emit(
      "makeCall",
      dataOfVideoCall
    ); //for data emit to caller
  });

  //callAnswer when accept and connect the call
  socket.on("callAnswer", async (data) => {
    console.log("callAnswer data ==============================", data);

    const callerIdRoom = "globalRoom:" + data.callerId;
    const receiverIdRoom = "globalRoom:" + data.receiverId;

    const [caller, receiver, callHistory] = await Promise.all([
      User.findById(data.callerId),
      User.findById(data.receiverId),
      CallHistory.findById(data.callId),
    ]);

    if (!data.isAccept) {
      console.log("isAccept false ", data.isAccept);

      io.in("globalRoom:" + data.callerId).emit("callAnswer", data);

      let chatTopic;
      chatTopic = await ChatTopic.findOne({
        $or: [
          {
            $and: [
              { senderUserId: caller._id },
              { receiverUserId: receiver._id },
            ],
          },
          {
            $and: [
              { senderUserId: receiver._id },
              { receiverUserId: caller._id },
            ],
          },
        ],
      });

      const chat = new Chat();

      if (!chatTopic) {
        chatTopic = new ChatTopic();

        chatTopic.chatId = chat._id;
        chatTopic.senderUserId = caller._id;
        chatTopic.receiverUserId = receiver._id;
        await chatTopic.save();
      }

      chat.chatTopicId = chatTopic._id;
      chat.senderUserId = data.callerId;
      chat.messageType = 3;
      chat.message = "📽 Video Call";
      chat.callType = 2; // 2.declined
      chat.callId = data?.callId;
      chat.isRead = true;
      chat.date = new Date().toLocaleString();
      await chat.save();

      chatTopic.chatId = chat._id;
      await chatTopic.save();

      const receiverUpdate = await User.findOneAndUpdate(
        { _id: callHistory.receiverId },
        { $set: { isBusy: false, callId: null } },
        { new: true }
      );

      console.log(
        "receiverUpdate in callAnswer isAccept false : ",
        receiverUpdate.isBusy,
        receiverUpdate.callId
      );

      callHistory.callEndTime = moment().format("HH:mm:ss");

      var date1 = moment(callHistory.callStartTime, "HH:mm:ss");
      var date2 = moment(callHistory.callEndTime, "HH:mm:ss");
      var timeDifference = date2.diff(date1);
      var duration = moment.duration(timeDifference);
      var durationTime = moment
        .utc(duration.asMilliseconds())
        .format("HH:mm:ss");

      callHistory.callConnect = false;
      callHistory.duration = durationTime;
      await callHistory.save();
    } else {
      console.log("isAccept true ", data.isAccept);

      if (receiver.callId === data.callId) {
        console.log("callAnswer emit to Caller ===============", callerIdRoom);

        io.in(callerIdRoom).emit("callAnswer", data);

        let chatTopic;
        chatTopic = await ChatTopic.findOne({
          $or: [
            {
              $and: [
                { senderUserId: caller._id },
                { receiverUserId: receiver._id },
              ],
            },
            {
              $and: [
                { senderUserId: receiver._id },
                { receiverUserId: caller._id },
              ],
            },
          ],
        });

        const chat = new Chat();

        if (!chatTopic) {
          chatTopic = new ChatTopic();

          chatTopic.chatId = chat._id;
          chatTopic.senderUserId = caller._id;
          chatTopic.receiverUserId = receiver._id;
          await chatTopic.save();
        }

        chat.chatTopicId = chatTopic._id;
        chat.senderUserId = data.callerId;
        chat.messageType = 3;
        chat.message = "📽 Video Call";
        chat.callType = 1; //1.received
        chat.callId = data.callId;
        chat.date = new Date().toLocaleString();
        await chat.save();

        chatTopic.chatId = chat._id;
        await chatTopic.save();

        console.log(
          "receiver available ........... receiver call accept......... "
        );

        const socket1 = await io.in(callerIdRoom).fetchSockets();
        const socket2 = await io.in(receiverIdRoom).fetchSockets();

        socket1?.length
          ? socket1[0].join(data.callId)
          : console.log("socket1 not able to emit");
        socket2?.length
          ? socket2[0].join(data.callId)
          : console.log("socket2 not able to emit");

        const xyz = io.sockets.adapter.rooms.get(globalRoom);
        console.log(
          "callId joined sockets in callAnswer ====================================: ",
          xyz
        );

        if (callHistory) {
          await CallHistory.findOneAndUpdate(
            { _id: callHistory._id },
            {
              $set: {
                callConnect: true,
                callStartTime: moment().format("HH:mm:ss"),
              },
            },
            { new: true }
          );
        }
      } else {
        console.log(
          "callCancel emit to receiver if isAccept false ==================",
          data.receiverId
        );

        io.in("globalRoom:" + data.receiverId).emit("callCancel", data);
      }
    }
  });

  //callCancel when caller cut the call
  socket.on("callCancel", async (data) => {
    console.log("data in callCancel ================", data);

    io.in("globalRoom:" + data?.recieverId).emit("callCancel", data);

    const callHistory = await CallHistory.findById(data?.callId);
    console.log("callHistory   ", callHistory);

    const caller = await User.findById(callHistory.callerId); //data.callerId
    const receiver = await User.findById(callHistory.receiverId); //data.receiverId

    callHistory.callEndTime = moment().format("HH:mm:ss");

    var date1 = moment(callHistory.callStartTime, "HH:mm:ss");
    var date2 = moment(callHistory.callEndTime, "HH:mm:ss");
    var timeDifference = date2.diff(date1);
    var duration = moment.duration(timeDifference);
    var durationTime = moment.utc(duration.asMilliseconds()).format("HH:mm:ss");

    callHistory.callConnect = false;
    callHistory.duration = durationTime;

    if (callHistory) {
      const [callerUpdate, receiverUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { _id: caller._id },
          { $set: { isBusy: false, callId: null } },
          { new: true }
        ),
        User.findOneAndUpdate(
          { _id: receiver._id },
          { $set: { isBusy: false, callId: null } },
          { new: true }
        ),
        callHistory.save(),
      ]);

      console.log(
        "callerUpdate modifiedCount: ",
        callerUpdate.isBusy,
        callerUpdate.callId
      );
      console.log(
        "receiverUpdate modifiedCount: ",
        receiverUpdate.isBusy,
        receiverUpdate.callId
      );
    }

    let chatTopic;
    chatTopic = await ChatTopic.findOne({
      $or: [
        {
          $and: [
            { senderUserId: caller._id },
            { receiverUserId: receiver._id },
          ],
        },
        {
          $and: [
            { senderUserId: receiver._id },
            { receiverUserId: caller._id },
          ],
        },
      ],
    });

    const chat = new Chat();

    if (!chatTopic) {
      chatTopic = new ChatTopic();

      chatTopic.chatId = chat._id;
      chatTopic.senderUserId = caller._id;
      chatTopic.receiverUserId = receiver._id;
      await chatTopic.save();
    }

    chat.chatTopicId = chatTopic._id;
    chat.callId = callHistory._id;
    chat.senderId = callHistory.callerId;
    chat.messageType = 3;
    chat.message = "📽 Video Call";
    chat.callType = 3; //3.missedCall
    chat.date = new Date().toLocaleString();
    chat.isRead = true;
    await chat.save();

    chatTopic.chatId = chat._id;
    await chatTopic.save();

    const payload = {
      to: receiver.fcmToken,
      notification: {
        title: caller.name,
        body: `Incoming missed call from ${caller.name}.`,
      },
    };

    await fcm.send(payload, function (err, response) {
      if (err) {
        console.log("Something has gone wrong: ", err);
      } else {
        console.log("Successfully sent with response: ", response);
      }
    });
  });

  //callDisconnect when call connect between both users (receiver or caller cut the call)
  socket.on("callDisconnect", async (data) => {
    console.log("data in callDisconnect ====================", data);

    const xyz = io.sockets.adapter.rooms.get(data?.callId);
    console.log(
      "data?.callId callDisconnect ====================================: ",
      xyz
    );

    io.to(data?.callId).emit("callDisconnect", data); //callId join in globalRoom when both users join in call at that time
    //io.socketsLeave(data?.callId);

    const [callHistory, caller, receiver] = await Promise.all([
      CallHistory.findById(data.callId),
      User.findById(data.callerId), //callHistory.callerId
      User.findById(data.receiverId), //callHistory.receiverId
    ]);

    callHistory.callEndTime = moment().format("HH:mm:ss");

    var date1 = moment(callHistory.callStartTime, "HH:mm:ss");
    var date2 = moment(callHistory.callEndTime, "HH:mm:ss");
    var timeDifference = date2.diff(date1);
    var duration = moment.duration(timeDifference);
    var durationTime = moment.utc(duration.asMilliseconds()).format("HH:mm:ss");

    callHistory.callConnect = false;
    callHistory.duration = durationTime;

    if (callHistory) {
      const [callerUpdate, receiverUpdate] = await Promise.all([
        User.findOneAndUpdate(
          { _id: caller._id },
          { $set: { isBusy: false, callId: null } },
          { new: true }
        ),
        User.findOneAndUpdate(
          { _id: receiver._id },
          { $set: { isBusy: false, callId: null } },
          { new: true }
        ),

        callHistory.save(),

        Chat.findOneAndUpdate(
          { callId: callHistory._id },
          {
            $set: {
              callDuration: durationTime,
              messageType: 3,
              callType: 1, //1.received
              isRead: true,
            },
          },
          { new: true }
        ),
      ]);

      console.log(
        "callerUpdate modifiedCount in callDisconnect: ",
        callerUpdate.isBusy,
        callerUpdate.callId
      );
      console.log(
        "receiverUpdate modifiedCount in callDisconnect: ",
        receiverUpdate.isBusy,
        receiverUpdate.callId
      );
    }
  });

  socket.on("disconnect", async (reason) => {
    console.log(`socket disconnect ===============`, id, socket?.id, reason);
  });
});


