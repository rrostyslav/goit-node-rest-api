import { existsSync } from "node:fs";

import dotenv from "dotenv";

const envPath = existsSync(".env.local") ? ".env.local" : ".env";

dotenv.config({ path: envPath });
