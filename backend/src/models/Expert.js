const mongoose = require('mongoose');

/**
 * Expert Schema
 * Represents an expert available for session booking
 */
const expertSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Expert name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: [
          'Fitness',
          'Nutrition',
          'Mental Health',
          'Career',
          'Finance',
          'Technology',
          'Legal',
          'Medical',
          'Education',
          'Business',
        ],
        message: '{VALUE} is not a valid category',
      },
    },
    experience: {
      type: Number,
      required: [true, 'Years of experience is required'],
      min: [0, 'Experience cannot be negative'],
      max: [60, 'Experience cannot exceed 60 years'],
    },
    rating: {
      type: Number,
      default: 4.0,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    bio: {
      type: String,
      required: [true, 'Bio is required'],
      maxlength: [1000, 'Bio cannot exceed 1000 characters'],
    },
    profileImage: {
      type: String,
      default: '',
    },
    /**
     * Available slots — array of objects with date and timeSlots
     * Example: [{ date: "2026-05-10", timeSlots: ["10:00 AM", "11:00 AM"] }]
     */
    availableSlots: [
      {
        date: {
          type: String,
          required: true,
        },
        timeSlots: [
          {
            type: String,
            required: true,
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Text index for search by name and bio
expertSchema.index({ name: 'text', bio: 'text' });
expertSchema.index({ category: 1 });

module.exports = mongoose.model('Expert', expertSchema);
