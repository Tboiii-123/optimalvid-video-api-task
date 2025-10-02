

// Video.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "../entities/user";

@Entity()
export class Video {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  description!: string;

  @Column()
  duration!: string;
  

  @Column()
  genre!: string;

  @Column("simple-array") // optional for tags
  tags!: string[];

  @ManyToOne(() => User, (user) => user.videos)
  user!: User; // link video to owner
}
