import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Plan } from './Plan';
import { User } from './User';

export type SubscriptionStatus = 'active' | 'expired';

@Entity({ name: 'subscriptions' })
export class Subscription {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(() => User, (user) => user.subscriptions, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'userId' })
    user!: User;

    @Column()
    userId!: string;

    @ManyToOne(() => Plan, (plan) => plan.subscriptions, { eager: true })
    @JoinColumn({ name: 'planId' })
    plan!: Plan;

    @Column()
    planId!: string;

    @Column({ type: 'timestamptz' })
    startDate!: Date;

    @Column({ type: 'timestamptz' })
    endDate!: Date;

    @Column({ type: 'varchar', default: 'active' })
    status!: SubscriptionStatus;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
