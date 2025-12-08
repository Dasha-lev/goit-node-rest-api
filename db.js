import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  "db_contacts_r017",          
  "db_contacts_r017_user",    
  "Zj4TqqGiqzsgJQH1nUPU1uDfV0BojDQd", 
  {
    host: "dpg-d4qpf57diees739etdsg-a.virginia-postgres.render.com",
    port: 5432,
    dialect: "postgres",
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

export default sequelize;
