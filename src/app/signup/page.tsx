'use client';

import { AuthLayout } from '@/components/auth/auth-layout';
import { SignupForm } from '@/components/auth/signup-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { useApp } from '@/context/app-context';

export default function SignupPage() {
  const { t } = useApp();
  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <CardTitle>{t('signup_welcome')}</CardTitle>
          <CardDescription>
            {t('signup_description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignupForm />
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {t('signup_login_prompt')}{' '}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              {t('signup_login_link')}
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
