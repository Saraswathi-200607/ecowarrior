'use client';

import { AuthLayout } from '@/components/auth/auth-layout';
import { LoginForm } from '@/components/auth/login-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useApp } from '@/context/app-context';
import Link from 'next/link';

export default function LoginPage() {
  const { t } = useApp();
  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <CardTitle>{t('login_welcome')}</CardTitle>
          <CardDescription>
            {t('login_description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {t('login_signup_prompt')}{' '}
            <Link href="/signup" className="font-semibold text-primary hover:underline">
              {t('login_signup_link')}
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
