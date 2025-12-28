import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // ✅ Changed MONGO_URI to MONGODB_URI
    await mongoose.connect(`${process.env.MONGODB_URI}/car-rental`);
    
    mongoose.connection.on('connected', () => {
      console.log("✅ Database Connected Successfully");
    });
    
    mongoose.connection.on('error', (err) => {
      console.log("❌ Database Connection Error:", err);
    });
    
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
}

export default connectDB;