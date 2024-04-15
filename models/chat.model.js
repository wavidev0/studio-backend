const mongoose = require("mongoose");

const { MESSAGE_TYPE, CALL_TYPE } = require("../types/constant");


const chatSchema = mongoose.Schema(
  {
    chatTopic: { type: mongoose.Schema.Types.ObjectId, ref: "ChatTopic", default: null },
    sender: { type: mongoose.Schema.Types.ObjectId, default: null }, //1.user 2.doctor
    role: { type: String, enum: ["user", "doctor"] },

    messageType: { type: Number, enum: MESSAGE_TYPE }, //1.message 2.image 3.videoCall 
    message: { type: String, default: "" },
    image: { type: String },
    audio: { type: String },

    isRead: { type: Boolean, default: false },
    date: { type: String, default: "" },

    //for videoCall
    callType: { type: Number, enum: CALL_TYPE }, //1.received 2.declined 3.missCalled
    callDuration: { type: String },
    callId: { type: mongoose.Schema.Types.ObjectId },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

chatSchema.index({ createdAt: -1 });
chatSchema.index({ chatTopic: 1 });
chatSchema.index({ senderUser: 1 });
chatSchema.index({ callId: 1 });

module.exports = mongoose.model("Chat", chatSchema);
