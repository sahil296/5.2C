const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    summary: { type: String, required: true },
    // Price in AUD stored as Decimal128 (exact decimal, no float rounding)
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      get: (v) => (v ? v.toString() : v),
    },
  },
  {
    // Apply the getter so price is sent as "29.99" instead of {"$numberDecimal": "29.99"}
    toJSON: { getters: true, virtuals: false },
    id: false,
  }
);

module.exports = mongoose.model('Book', bookSchema);
