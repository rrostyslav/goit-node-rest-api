import { existsSync } from "node:fs";
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

const envPath = existsSync(".env.local") ? ".env.local" : ".env";

dotenv.config({ path: envPath });

export const sequelize = new Sequelize({
  database: process.env.POSTGRESQL_DB,
  username: process.env.POSTGRESQL_USER,
  password: process.env.POSTGRESQL_PASSWORD,
  host: process.env.POSTGRESQL_HOST,
  port: Number(process.env.POSTGRESQL_PORT) || 5432,
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

export const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection successful");
    await sequelize.sync();
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};
