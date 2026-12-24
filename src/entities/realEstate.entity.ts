import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Relation,
} from "typeorm";
import Address from "./addresses.entity";
import Category from "./categories.entity";
import Schedule from "./schedules.entity";

@Entity("real_estate")
class RealEstate {
  @PrimaryGeneratedColumn("increment")
  id: number;
  @Column({ type: "boolean", default: false })
  sold: boolean;
  @Column({ type: "decimal", precision: 12, scale: 2, default: 0 })
  value: number | string;
  @Column({ type: "int" })
  size: number;
  @CreateDateColumn({ type: "date" })
  createdAt: string | Date;
  @UpdateDateColumn({ type: "date" })
  updatedAt: string | Date;
  @OneToOne(() => Address, (address) => address.realState)
  @JoinColumn()
  address: Relation<Address>;
  @ManyToOne(() => Category, (category) => category.realEstate)
  category: Relation<Category>;
  @OneToMany(() => Schedule, (schedule) => schedule.realEstate)
  schedules: Relation<Schedule[]>;
}

export default RealEstate;