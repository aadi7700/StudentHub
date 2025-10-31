import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://aadityasingh1133_db_user:HP48kFxC9KQo0uBO@cluster0.jmxtf4e.mongodb.net/food-delivery').then(()=>console.log("DB connected"));
}
