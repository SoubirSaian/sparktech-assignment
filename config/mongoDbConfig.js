import mongoose from "mongoose";


export default async function mongoDbConnection(){
    try {
        await mongoose.connect(process.env.MONGO_URL,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(`Mongo connected sucessfull `,mongoose.connection.host);
        
    } catch (error) {
        console.log('Failed to connect db ',error);
        
    }
}