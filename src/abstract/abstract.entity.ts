import { PrimaryGeneratedColumn } from "typeorm";

export class AbstractEntity<T> {
    @PrimaryGeneratedColumn("uuid")
    id: string;
}