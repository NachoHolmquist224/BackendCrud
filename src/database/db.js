import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.info("Conexión a la base de datos exitosa");
  } catch (error) {
    console.error(error);
  }
};

connectDB();