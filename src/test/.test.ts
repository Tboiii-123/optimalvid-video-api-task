import request from "supertest";
import app from "../app"; 
import { AppDataSource } from "../config/db";

let token: string;
let videoIdToUpdate: number;
let videoIdToDelete: number;

beforeAll(async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  // Create test user (register/login)
  await request(app).post("/auth/register").send({
    email: "wal@example.com",
    password: "password123",
  });

  const login = await request(app).post("/auth/login").send({
    email: "wal@example.com",
    password: "password123",
  });

  token = login.body.access_token; // Make sure this matches your auth response
  console.log(token)
});

afterAll(async () => {
  await AppDataSource.destroy();
});


describe("POST /videos", () => {
  it("should create a new video", async () => {
    const res = await request(app)
      .post("/videos")
      
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Video",
        description: "Description",
        duration: 150,
        genre: "Action",
        tags: ["fun"],
      });
      console.log(token);
      
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe("Test Video");

    // save videoId for later tests
    videoIdToUpdate = res.body.id;
  });

  it("should fail without token", async () => {
    const res = await request(app)
      .post("/videos")
      .send({
        title: "Fail Video",
        description: "Desc",
        duration: "1:00",
        genre: "Drama",
        tags: ["sad"],
      });
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("No token provided");
  });
});
