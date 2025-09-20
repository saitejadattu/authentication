import mongoose from "mongoose";

const dbConnection = () => {
  mongoose
    .connect(
      "mongodb+srv://killer:Dg1Z8DfSbQxm0b0t@cluster0.j1ccr.mongodb.net/mydatabase"
    )
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));
};

export default dbConnection;