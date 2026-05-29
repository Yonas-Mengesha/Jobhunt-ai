import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
    try {
        console.log(`jwt secret: ${process.env.JWT_SECRET}`);
        console.log(`mongodb uri: ${process.env.MONGODB_URI}`);
        if (isConnected) {
            console.log('Already connected to MongoDB');
            return;
        }
        await mongoose.connect(process.env.MONGODB_URI);
        isConnected = true;
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}