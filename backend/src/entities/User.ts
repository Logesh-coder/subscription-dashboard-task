import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { RefreshToken } from './RefreshToken';
import { Subscription } from './Subscription';

export type UserRole = 'admin' | 'user';

@Entity({ name: 'users' })
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column({ type: 'varchar', default: 'user' })
    role!: UserRole;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @OneToMany(() => Subscription, (subscription) => subscription.user)
    subscriptions?: Subscription[];

    @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user)
    refreshTokens?: RefreshToken[];
}
