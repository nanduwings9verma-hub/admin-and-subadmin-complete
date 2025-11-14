const mongoose = require("mongoose");

const ProfessionalFormSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  countryCode: { type: String, required: true },
  phone: { type: String, required: true },
  location: { type: String, required: true },
  subLocation: { type: String, required: true },
  activity: { type: String, required: true },
  howSoon: { type: String, required: true },
  qualification: { type: String, required: true },
  background: { type: String, required: true },
  experience: { type: String, required: true },
  notes: { type: String },
   date: {
    type: String,
    default: () => {
      const now = new Date();
      return now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    },
  },
});

module.exports = mongoose.model("ProfessionalForm", ProfessionalFormSchema, "professionalforms");