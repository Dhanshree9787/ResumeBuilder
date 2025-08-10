import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://dhanshreenanotkar:resume123@cluster0.s89lhnd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/RESUME')
      .then(() => console.log('DB CONNECTED'))
}