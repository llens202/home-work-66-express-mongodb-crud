import 'dotenv/config';
import { MongoClient } from 'mongodb';


const client = new MongoClient(process.env.MONGODB_URI);

export const db = client.db('homework65');

export const connectMongoClient = async () => {
    await client.connect();
    console.log('MongoDB Driver connected successfully');
};