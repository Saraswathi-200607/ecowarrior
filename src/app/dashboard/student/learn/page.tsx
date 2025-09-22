'use client';

import { Suspense } from 'react';
import { LearningContent } from '@/components/dashboard/student/learning-content';

function LearnPageContent() {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary">Explore & Learn</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Use the search bar above to search for an environmental topic you want to learn about!
                </p>
            </div>

            <LearningContent />
        </div>
    );
}

export default function LearnPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LearnPageContent />
        </Suspense>
    )
}
