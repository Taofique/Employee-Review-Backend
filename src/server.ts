import dotenv from "dotenv";
dotenv.config();

import { ENV } from "./config/env";
import app from "./app";
import { sequelize, testDbConnetion } from "./database/db";

async function startServer() {
  await testDbConnetion();
  await sequelize.sync({ alter: true });
  console.log("All models synchronized");
  await app.listen(ENV.port, () => {
    console.log(
      `Server running at http://localhost:${ENV.port} [${ENV.nodeEnv}]`
    );
  });
}

startServer();
