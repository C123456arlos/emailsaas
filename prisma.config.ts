import 'dotenv/config'; // Import dotenv to load environment variables
import { defineConfig, env } from '@prisma/config';

export default defineConfig({
    schema: 'prisma/schema.prisma', // Path to your schema file
    datasource: {
        url: env('DATABASE_URL'), // Use the env utility from @prisma/config
    },
});
