
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn
} from "typeorm";

@Entity("patients")
export class Patient {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "integer" })
  age!: number;

  @Column({ type: "varchar", length: 20 })
  gender!: string;

  @Column({ type: "varchar", length: 255 })
  diagnosis!: string;

  @CreateDateColumn({ type: "timestamp" })
  createdAt!: Date;
}
