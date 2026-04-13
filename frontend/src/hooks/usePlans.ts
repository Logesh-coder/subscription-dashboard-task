import { useEffect, useState } from 'react';
import { fetchPlans } from '../api/plan.api';
import { Plan } from '../types';

interface UsePlansResult {
    plans: Plan[];
    loading: boolean;
    error: string | null;
}

export const usePlans = (): UsePlansResult => {
    const [plans, setPlans] = useState<Plan[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchPlans()
            .then(setPlans)
            .catch(() => setError('Failed to load plans.'))
            .finally(() => setLoading(false));
    }, []);

    return { plans, loading, error };
};
