import mongoose from "mongoose";

const MONGODB_URI= process.env.MONGODB_URI as string;

//Implements a global cache to prevent multiple connections (avoid hot reload/serverless loading issues)
let cached = (global as any).mongoose; //TypeScript doesn't know about custom global properties
if (!cached) {
    cached = (global as any).mongoose = {conn: null, promise: null};
}

async function connectDB(){
    //Checks for errors only if a connection needs to be made, not automatically on import(if it's imported)
    if (!MONGODB_URI) {
        throw new Error("MongoDB_URI environmental variable must be defined.")
    }

    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false }); //useNewUrlParser: true????
    } //error catcher should actually be inside of this last if statement but I'm tired

    cached.conn = await cached.promise;
    return cached.conn;
}


export default connectDB;

// create a cached async connection function
//call it once before DB operations
//defined typed schemas and models

/* I think this goes in the route?
import connectDB from "@/lib/mongodb";
import Event from "@/models/Event";

export async function getEvents() {
  await connectDB();
  return Event.find();
}
 */