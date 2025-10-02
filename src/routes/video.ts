import { Router, Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Video } from "../entities/Video";
import { auth } from "./auth"; // import your auth middleware
import { User } from "../entities/user";

const videoRepo = AppDataSource.getRepository(Video);
const userRepo = AppDataSource.getRepository(User);
const router = Router();



// Add video (protected)
router.post("/", auth, async (req: Request, res: Response) => {
  try {
    const { title, description, duration, genre, tags } = req.body;
    const userId = (req as any).user.id;

    const user = await userRepo.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const video = videoRepo.create({
      title,
      description,
      duration,
      genre,
      tags,
      user, 

    });

    await videoRepo.save(video);

 
    const { id } = video;
    res.status(201).json({ id, title, description, duration, genre, tags });

  } catch (err) {
    res.status(500).json({ message: "Error adding video", error: err });
  }
});




// Get videos of logged-in user with filtering & pagination
router.get("/", auth, async (req: Request, res: Response) => {
  const userId = (req as any).user.id;

  // Filters
  const { genre, tag, title, page = "1", limit = "10" } = req.query;

  const pageNumber = parseInt(page as string);
  const pageSize = parseInt(limit as string);

  try {
    // Start query builder
    let query = videoRepo
      .createQueryBuilder("video")
      .where("video.userId = :userId", { userId });

    // Dynamic filters
    if (genre) query = query.andWhere("video.genre = :genre", { genre });
    if (title) query = query.andWhere("video.title LIKE :title", { title: `%${title}%` });
    if (tag) query = query.andWhere("video.tags LIKE :tag", { tag: `%${tag}%` });

    // Pagination
    query = query.skip((pageNumber - 1) * pageSize).take(pageSize);

    // Execute query
    const [videos, total] = await query.getManyAndCount();

    // Send only video fields
    const response = videos.map((video) => ({
      id: video.id,
      title: video.title,
      description: video.description,
      duration: video.duration,
      genre: video.genre,
      tags: video.tags,
    }));

    res.json({
      page: pageNumber,
      limit: pageSize,
      total,
      videos: response,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching videos", error: err });
  }
});


// Update video (protected, only owner can update)
router.put("/:id", auth, async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const userId = (req as any).user.id;

  try {
    const video = await videoRepo.findOne({
      where: { id },
      relations: ["user"], 
    });

    if (!video) return res.status(404).json({ message: "Video not found" });
    if (video.user.id !== userId)
      return res.status(403).json({ message: "Not authorized" });

    // Update video fields
    videoRepo.merge(video, req.body);
    const updated = await videoRepo.save(video);

    // Return only video details (exclude user)
    const { id: videoId, title, description, duration, genre, tags } = updated;
    res.json({ id: videoId, title, description, duration, genre, tags });

  } catch (err) {
    res.status(500).json({ message: "Error updating video", error: err });
  }
});




// Delete video (protected, only owner can delete)
router.delete("/delete/:id", auth, async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const userId = (req as any).user.id;

  try {
    const video = await videoRepo.findOne({
      where: { id },
      relations: ["user"],
    });

    if (!video) return res.status(404).json({ message: "Video not found" });
    if (video.user.id !== userId)
      return res.status(403).json({ message: "Not authorized" });

    await videoRepo.remove(video);
    res.json({ message: "Video deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting video", error: err });
  }
});

export default router;
