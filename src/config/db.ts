// import "reflect-metadata";
// import { DataSource } from "typeorm";
// import { Video } from "../entities/Video";

// export const AppDataSource = new DataSource({
//   type: "postgres",
//   host: "localhost",
//   port: 5432,
//   username: "postgres",
//   password: "password",
//   database: "video_db",
//   synchronize: true, // ❗ dev only
//   logging: false,
//   entities: [Video],
// });



import "reflect-metadata";
import { DataSource } from "typeorm";
import { Video } from "../entities/Video";
import { User } from "../entities/user"; 

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "video.sqlite",   // this file will be created automatically
  synchronize: true,          // auto create tables in dev (don’t use in prod)
  entities: [Video,User],
  logging: true,
});

