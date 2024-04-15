//express
const express = require("express");
const route = express.Router();

//require client's route.js
const user = require("./user.route");
const post = require("./post.route");
const video = require("./video.route");
const chat = require("./chat.route");
const chatTopic = require("./chatTopic.route");
const followerFollowing = require("./followerFollowing.route");
const postOrvideoComment = require("./postOrvideoComment.route");
const searchHistory = require("./searchHistory.route");
const notification = require("./notification.route");
const watchHistory = require("./watchHistory.route");
const verificationRequest = require("./verificationRequest.route");
const hashTag = require("./hashTag.route");
const liveUser = require("./liveUser.route");
const gift = require("./gift.route");
const report = require("./report.route");

//exports client's route.js
route.use("/user", user);
route.use("/post", post);
route.use("/video", video);
route.use("/chat", chat);
route.use("/chatTopic", chatTopic);
route.use("/followerFollowing", followerFollowing);
route.use("/postOrvideoComment", postOrvideoComment);
route.use("/searchHistory", searchHistory);
route.use("/notification", notification);
route.use("/watchHistory", watchHistory);
route.use("/verificationRequest", verificationRequest);
route.use("/hashTag", hashTag);
route.use("/liveUser", liveUser);
route.use("/gift", gift);
route.use("/report", report);

module.exports = route;
