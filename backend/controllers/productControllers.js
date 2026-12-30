const mongoose = require("mongoose");
const productModel = require("../models/product-model");
const { uploadBuffer, cloudinary } = require("../config/cloudinary");

// search text me special characters (. * + ?) regex ko na tode, isliye escape karte hain
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ---------- CREATE (admin) ---------- */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, price } = req.body;
    if (!name || price === undefined || price === "")
      return res.status(400).json({ message: "Name and price are required" });
    if (!req.file)
      return res.status(400).json({ message: "Product image is required" });

    const result = await uploadBuffer(req.file.buffer);   // Cloudinary pe upload

    const product = await productModel.create({
      ...req.body,                                        // form-data ki strings Mongoose khud Number me badal deta hai
      image: result.secure_url,
      imagePublicId: result.public_id,
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

/* ---------- LIST (public): search + sort + pagination ---------- */
exports.getProducts = async (req, res, next) => {
  try {
    const { search = "", sort = "newest", category } = req.query;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 12, 50);   // max 50

    const filter = {};
    if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };
    if (category) filter.category = category;

    const sortOptions = {
      newest: { createdAt: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
    };

    const [products, total] = await Promise.all([
      productModel
        .find(filter)
        .sort(sortOptions[sort] || sortOptions.newest)
        .skip((page - 1) * limit)
        .limit(limit),
      productModel.countDocuments(filter),
    ]);

    res.json({ products, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

/* ---------- SINGLE (public) ---------- */
exports.getProductById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product id" });

    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (err) {
    next(err);
  }
};

/* ---------- UPDATE (admin) ---------- */
exports.updateProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product id" });

    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const updates = { ...req.body };
    delete updates.image;                                  // image sirf file se badlegi
    delete updates.imagePublicId;

    if (req.file) {                                        // nayi image aayi to purani hatao
      const result = await uploadBuffer(req.file.buffer);
      if (product.imagePublicId) await cloudinary.uploader.destroy(product.imagePublicId);
      updates.image = result.secure_url;
      updates.imagePublicId = result.public_id;
    }

    const updated = await productModel.findByIdAndUpdate(req.params.id, updates, {
      new: true,             // updated document wapas do
      runValidators: true,   // schema ke rules (min: 0 etc.) check ho
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

/* ---------- DELETE (admin) ---------- */
exports.deleteProduct = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ message: "Invalid product id" });

    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.imagePublicId) await cloudinary.uploader.destroy(product.imagePublicId); // Cloudinary se bhi hatao

    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};