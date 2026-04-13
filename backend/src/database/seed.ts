import bcrypt from 'bcrypt';
import { Plan } from '../entities/Plan';
import { User } from '../entities/User';
import { AppDataSource } from './data-source';

const defaultPlans = [
    {
        name: 'Starter',
        price: 19,
        features: ['Basic analytics', 'Email support', 'Single workspace'],
        durationInDays: 30,
    },
    {
        name: 'Growth',
        price: 49,
        features: ['Advanced reports', 'Team roles', 'Priority support'],
        durationInDays: 30,
    },
    {
        name: 'Premium',
        price: 99,
        features: ['Unlimited projects', 'Dedicated onboarding', 'Custom integrations'],
        durationInDays: 30,
    },
    {
        name: 'Enterprise',
        price: 199,
        features: ['SLA support', 'Audit logs', 'Dedicated account manager'],
        durationInDays: 30,
    },
];

export async function seedDatabase() {
    const planRepository = AppDataSource.getRepository(Plan);
    const userRepository = AppDataSource.getRepository(User);

    const planCount = await planRepository.count();

    if (planCount === 0) {
        const plans = defaultPlans.map((plan) => planRepository.create(plan));
        await planRepository.save(plans);
        console.log('Seeded default subscription plans.');
    }

    const adminEmail = 'admin@dashboard.com';
    const existingAdmin = await userRepository.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
        const password = await bcrypt.hash('Admin@123', 12);
        const adminUser = userRepository.create({
            name: 'Admin User',
            email: adminEmail,
            password,
            role: 'admin',
        });
        await userRepository.save(adminUser);
        console.log('Seeded admin user. Email: admin@dashboard.com, Password: Admin@123');
    }
}
