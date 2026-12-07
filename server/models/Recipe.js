import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    ingredients: { type: [String], required: true, default: [] },
    steps: { type: [String], required: true, default: [] },
    tags: { type: [String], required: true, default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Recipe', recipeSchema);
