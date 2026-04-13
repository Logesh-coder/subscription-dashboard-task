import { WorkflowStep } from '../../../constants/home.constants';

interface WorkflowCardProps {
    step: WorkflowStep;
}

export const WorkflowCard = ({ step }: WorkflowCardProps) => (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="text-5xl font-black text-slate-100">{step.step}</span>
        <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.description}</p>
    </div>
);
