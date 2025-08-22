import { AbstractEntity } from "src/abstract/abstract.entity";
import { Column, Entity } from "typeorm";

@Entity()
export class User extends AbstractEntity<User> {
    @Column()
    login: string;

    @Column()
    password: string;

    constructor(partial: Partial<User>) {
        super();
        Object.assign(this, partial);
    }
}