import './src/config/dotenvLoader.js';

import connectDB from './src/config/database.js';
import { app } from './src/app.js';

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port: ${process.env.PORT || 8000}`);
    });
})
.catch((err) => {
    console.error("MongoDB connection failed !!! ", err);
    process.exit(1);
});