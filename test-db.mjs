import 'dotenv/config';
import mongoose from 'mongoose';

async function main() {
    const uri = process.env.MONGODB_URI;

    // 1. Check if the environment variable exists
    if (!uri) {
        console.error('❌ ERROR: MONGODB_URI must be set in .env');
        console.error('   Please create a .env file and add your connection string.');
        process.exit(1);
    }

    console.log('🔄 Connecting to MongoDB...');

    try {
        const startedAt = Date.now();

        // 2. Attempt Connection
        // bufferCommands: false prevents Mongoose from waiting nicely; we want to fail fast if broken
        await mongoose.connect(uri, { bufferCommands: false });

        const elapsed = Date.now() - startedAt;

        const dbName = mongoose.connection.name || '(unknown)';
        const host = mongoose.connection.host || '(unknown)';

        // 3. Log Success
        console.log(`\n✅ OK: Connected to MongoDB [db="${dbName}", host="${host}", time=${elapsed}ms]`);

        // 4. Close Connection
        await mongoose.connection.close();
        process.exit(0);

    } catch (err) {
        // 5. Log Failure
        console.error('\n❌ Connection Failed:');
        console.error(err.message);
        process.exit(1);
    }
}

main();