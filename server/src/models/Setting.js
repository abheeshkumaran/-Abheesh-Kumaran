import mongoose from 'mongoose';

// Simple key/value settings (e.g. key "resume" -> { driveId, driveLink }).
const settingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model('Setting', settingSchema);
