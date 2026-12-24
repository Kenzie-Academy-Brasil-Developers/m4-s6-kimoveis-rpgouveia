import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from "typeorm";
import User from "./users.entity";
import RealEstate from "./realEstate.entity";

@Entity("schedules")
class Schedule {
  @PrimaryGeneratedColumn("increment")
  id: number;
  @Column({ type: "date" })
  date: string | Date;
  @Column({ type: "time" })
  hour: string;
  @ManyToOne(() => User, (user) => user.schedules)
  user: Relation<User>;
  @ManyToOne(() => RealEstate, (realEstate) => realEstate.schedules)
  realEstate: Relation<RealEstate>;
}

export default Schedule;