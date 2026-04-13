import { WORKFLOW_STEPS } from '../../constants/home.constants';
import { SectionHeader } from '../shared/SectionHeader';
import { WorkflowCard } from './cards/WorkflowCard';

export const WorkflowSection = () => (
    <section className="bg-slate-50 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
            <SectionHeader
                eyebrow="Simple workflow"
                title="Up and running in minutes"
            />
            <div className="mt-16 grid gap-6 md:grid-cols-3">
                {WORKFLOW_STEPS.map((step) => (
                    <WorkflowCard key={step.step} step={step} />
                ))}
            </div>
        </div>
    </section>
);
