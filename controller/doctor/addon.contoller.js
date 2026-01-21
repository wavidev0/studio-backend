const Addon = require("../../models/addon.model");

// Create Addon
exports.createAddon = async (req, res) => {
  try {
    console.log("Received FormData:", req.body);
    console.log("Received File:", req.file, process.env.BASE_URL);

    const { addonName, description, price, quantity, doctorId } = req.body;

    if (!addonName || !doctorId || !price || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check for duplicate addonName for the same doctorId
    const existingAddon = await Addon.findOne({ addonName, doctorId });

    if (existingAddon) {
      return res.status(400).json({
        status: 400,
        message: "Addon with this name already exists for the studio",
      });
    }

    // Ensure baseURL is properly defined
    // const baseURL = process.env.BASE_URL;

    // Correctly format image URL
    const addonImage = req.file ? process.env.baseURL + req.file.filename : null;

    console.log("Parsed Addon Image URL:", addonImage);

    const newAddon = new Addon({
      addonName,
      description,
      price,
      quantity,
      addonImage,
      doctorId,
    });

    await newAddon.save();
    console.log("Saved Addon:", newAddon);

    res
      .status(201)
      .json({
        status: 201,
        message: "Addon created successfully",
        addon: newAddon,
      });
  } catch (error) {
    console.error("Error in createAddon:", error);
    res
      .status(500)
      .json({ status: 500, message: "Server Error", error: error.message });
  }
};

// Get All Addons
// Get All Addons with Pagination
exports.getAllAddons = async (req, res) => {
  try {
    // Query Parameters (Optional):
    // - start: Starting page index (default: 0)
    // - limit: Number of records per page (default: 25)
    const hasStartParam = req?.query?.start !== undefined;
    const hasLimitParam = req?.query?.limit !== undefined;
    const start = Math.max(parseInt(req?.query?.start) || 0, 0);
    const limit = Math.max(parseInt(req?.query?.limit) || 25, 1);

    // Get total count before pagination
    const total = await Addon.countDocuments();

    // Get paginated or all results
    let query = Addon.find()
      .populate("doctorId", "name email"); // Populate doctor details if needed

    // If neither start nor limit are provided, return all data
    if (!hasStartParam && !hasLimitParam) {
      const addons = await query;
      return res.status(200).json({
        addons,
        total,
        currentPage: 1,
        totalPages: 1,
      });
    }

    // Otherwise apply pagination
    const addons = await query
      .skip(start)
      .limit(limit);

    res.status(200).json({
      addons,
      total,
      currentPage: Math.floor(start / limit) + 1,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Get Single Addon by ID
exports.getAddonById = async (req, res) => {
  try {
    const { id } = req.params;
    const addon = await Addon.findById(id).populate("doctorId", "name email");

    if (!addon) {
      return res.status(404).json({ message: "Addon not found" });
    }

    res.status(200).json(addon);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Update Addon with Image Upload
exports.updateAddon = async (req, res) => {
  try {
    const { id } = req.params;
    const { addonName, description, price, quantity, doctorId } = req.body;

    let addon = await Addon.findById(id);
    if (!addon) {
      return res.status(404).json({ status: 404, message: "Addon not found" });
    }

    const addonImage = req.file
      ? process.env.baseURL + req.file.filename
      : addon.addonImage;
console.log("addonimage",addonImage,req.file?.filename)
    addon = await Addon.findByIdAndUpdate(
      id,
      { addonName, description, price, quantity, addonImage, doctorId },
      { new: true }
    );

    res
      .status(200)
      .json({ status: 200, message: "Addon updated successfully", addon });
  } catch (error) {
    res
      .status(500)
      .json({ status: 500, message: "Server Error", error: error.message });
  }
};
// Delete Addon
exports.deleteAddon = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAddon = await Addon.findByIdAndDelete(id);

    if (!deletedAddon) {
      return res.status(404).json({ status: 404, message: "Addon not found" });
    }

    res
      .status(200)
      .json({ status: 200, message: "Addon deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ status: 500, message: "Server Error", error: error.message });
  }
};
