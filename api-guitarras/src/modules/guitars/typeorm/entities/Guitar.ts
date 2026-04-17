import { CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, Column } from "typeorm";

@Entity('guitars')
export default class Guitar {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    model: string;
    @Column()
    type: string;
    @Column()
    brand: string;
    @Column('decimal')
    price: number;
    @Column('int')
    quantity: number;
    @CreateDateColumn()
    created_at: Date;
    @UpdateDateColumn()
    updated_at: Date;
}