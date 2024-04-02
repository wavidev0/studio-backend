const Request = require("../../model/doctorRequest.model");
const { deleteFile } = require("../../middleware/deleteFile");


exports.getAll = async (req,res) =>{
    try {

        const start = parseInt(req?.query?.start) || 0;
      const limit = parseInt(req?.query?.limit) || 20;
      const skipAmount = start * limit;
  
      const aggregationPipeline = [
   
        {
          $sort: { createdAt: -1 }, // Sort by createdAt field in descending order
        },
        {
          $skip: skipAmount,
        },
        {
          $limit: limit,
        },
      ];
  
      const total = await Request.countDocuments({

      });
  
      const result = await Request.aggregate(aggregationPipeline);
  
      return res.status(200).json({
        status: true,
        message: "Services found",
        total: total ? total : 0,
        data: result,
      });
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
          status: false,
          error: error.message || "Internal Server Error!!",
        });
    }
}