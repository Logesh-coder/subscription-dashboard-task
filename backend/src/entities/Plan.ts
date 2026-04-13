import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Subscription } from './Subscription';

@Entity({ name: 'plans' })
export class Plan {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string;

    @Column('numeric')
    price!: number;

    @Column('text', { array: true })
    features!: string[];

    @Column('int')
    durationInDays!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToMany(() => Subscription, (subscription) => subscription.plan)
    subscriptions?: Subscription[];
}
