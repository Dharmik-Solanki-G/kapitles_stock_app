import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

// 1. Fix for Global declaration errors
declare global {
    // eslint-disable-next-line no-var
    var mongooseCache: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    } | undefined;
}

let cached = global.mongooseCache;

if (!cached) {
    cached = global.mongooseCache = { conn: null, promise: null };
}

export const connectToDatabase = async () => {
    if (!MONGODB_URI) throw new Error("MongoDB URI is missing");

    // Use optional chaining/bang operator (!) because cached might be undefined in strict mode
    if (cached!.conn) return cached!.conn;

    // 2. FIX: Removed 'return {' and '}'
    // You simply want to ASSIGN the value, not return an object.
    if (!cached!.promise) {
        cached!.promise = mongoose.connect(MONGODB_URI, {
            bufferCommands: false
        });
    }

    try {
        cached!.conn = await cached!.promise;
    } catch (err) {
        cached!.promise = null;
        throw err;
    }

    console.log(`MongoDB Connected ${process.env.NODE_ENV}`);

    return cached!.conn;
}