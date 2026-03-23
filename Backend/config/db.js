import mongoose from "mongoose";

const connectDb=async()=>{
    try{
   const conn=await mongoose.connect(process.env.MONGOOSE_URL);
   console.log(`mongobd connected ${conn.connection.host}`)
    }
    catch(err){
        console.error(`error connecting to mongodb ${err.message}`);
        process.exit(1)
    }
}

export default connectDb;