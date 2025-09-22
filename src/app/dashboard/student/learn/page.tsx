'use client';

import { Suspense } from 'react';
import { LearningContent } from '@/components/dashboard/student/learning-content';
import { useApp } from '@/context/app-context';

function LearnPageContent() {
    const { t } = useApp();
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-primary">{t('learn_page_title')}</h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    {t('learn_page_subtitle')}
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
