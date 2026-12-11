import mongoose from "mongoose";

const theatreSchema = mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  city: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "City"
  },
  address: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
   isDeleted: {
    type: Boolean,
    default: false
  },
  theatreLogo: {
    url: String,
    public_id: String,
  },
  amenities: {
    type: [String],
    enum: ['Cancellation Available', 'Food Court'],
    default: ['Cancellation Available']
  },

  screens: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Screen"
    }
  ]
}, { timestamps: true })

export const Theatre = mongoose.model("Theatre", theatreSchema)