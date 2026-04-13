import app from './app';
import { config } from './config';
import { AppDataSource } from './database/data-source';
import { seedDatabase } from './database/seed';

const startServer = async () => {
    try {
        await AppDataSource.initialize();
        await seedDatabase();

        app.listen(config.port, () => {
            console.log(`Backend server running on http://localhost:${config.port}`);
        });
    } catch (error) {
        console.error('Failed to start server', error);
        process.exit(1);
    }
};

startServer();
