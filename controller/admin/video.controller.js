const Video = require("../../models/video.model");
const Doctor = require("../../models/doctor.model");
const LikeHistoryOfVideo = require("../../models/likeHistoryOfvideo.model");
const VideoComment = require("../../models/videoComment.model");
const WatchHistory = require("../../models/watchHistory.model");

//get particular doctor's videos
exports.doctorVideosByadmin = async (req, res, next) => {
  try {
    if (!req.query.doctorId) {
      return res.status(200).json({ status: false, message: "doctorId must be required." });
    }

    const doctorId = new mongoose.Types.ObjectId(req.query.doctorId);

    const [doctor, videos] = await Promise.all([Doctor.findOne({ _id: doctorId }).lean(), Video.find({ doctor: doctorId }).sort({ createdAt: -1 })]);

    if (!doctor) {
      return res.status(200).json({ status: false, message: "doctor does not found." });
    }

    return res.status(200).json({
      status: true,
      message: `Retrive videos of the particular doctor.`,
      videos: videos,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: false, message: error.message || "Internal Server Error" });
  }
};

//delete video by admin
exports.deleteVideoByadmin = async (req, res) => {
  try {
    if (!req.query.videoId || !req.query.doctorId) {
      return res.status(200).json({ status: false, message: "videoId must be required." });
    }

    const doctorId = new mongoose.Types.ObjectId(req.query.doctorId);
    const videoId = new mongoose.Types.ObjectId(req.query.videoId);

    const [doctor, video] = await Promise.all([Doctor.findOne({ _id: doctorId }).lean(), Video.findOne({ doctor: doctorId, _id: videoId })]);

    if (!doctor) {
      return res.status(200).json({ status: false, message: "doctor does not found." });
    }

    if (doctor.isBlock) {
      return res.status(200).json({ status: false, message: "You are blocked by the admin." });
    }

    if (!video) {
      return res.status(200).json({ status: false, message: "Video does not found for that doctor." });
    }

    res.status(200).json({ status: true, message: "Videos have been deleted." });

    const videoImage = video?.videoImage?.split("storage");
    if (videoImage) {
      if (fs.existsSync("storage" + videoImage[1])) {
        fs.unlinkSync("storage" + videoImage[1]);
      }
    }

    const videoUrl = video?.videoUrl?.split("storage");
    if (videoUrl) {
      if (fs.existsSync("storage" + videoUrl[1])) {
        fs.unlinkSync("storage" + videoUrl[1]);
      }
    }

    await Promise.all([
      LikeHistoryOfVideo.deleteMany({ video: video._id }),
      VideoComment.deleteMany({ video: video._id }),
      WatchHistory.deleteMany({ video: video._id }),
      Video.deleteOne({ _id: video._id }),
    ]);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ status: false, message: error.message || "Internal Server Error" });
  }
};
