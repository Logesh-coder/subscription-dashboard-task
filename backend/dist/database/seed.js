"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = seedDatabase;
const bcrypt_1 = __importDefault(require("bcrypt"));
const Plan_1 = require("../entities/Plan");
const User_1 = require("../entities/User");
const data_source_1 = require("./data-source");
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
async function seedDatabase() {
    const planRepository = data_source_1.AppDataSource.getRepository(Plan_1.Plan);
    const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
    const planCount = await planRepository.count();
    if (planCount === 0) {
        const plans = defaultPlans.map((plan) => planRepository.create(plan));
        await planRepository.save(plans);
        console.log('Seeded default subscription plans.');
    }
    const adminEmail = 'admin@dashboard.com';
    const existingAdmin = await userRepository.findOne({ where: { email: adminEmail } });
    if (!existingAdmin) {
        const password = await bcrypt_1.default.hash('Admin@123', 12);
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
