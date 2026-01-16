import mongoose from 'mongoose';

export const connectToDatabase = async () => {
  try {
    const dbUri = process.env.MONGO_URI;

    if (!dbUri) {
      console.error('⚠️ MONGO_URI is not defined in .env file');
      return; // Chỉ return, không exit app
    }

    await mongoose.connect(dbUri, {
       bufferCommands: false, 
       serverSelectionTimeoutMS: 5000 // Thử kết nối trong 5s, nếu không thành công thì báo lỗi
    });
    console.log('✅ Connected to MongoDB via Docker successfully!');
  } catch (error) {
    console.error('❌ Could not connect to MongoDB:', error);
  }
};