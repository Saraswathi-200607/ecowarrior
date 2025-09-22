'use client';

import { Logo } from '@/components/logo';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { MainNav } from '@/components/dashboard/main-nav';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Role = 'student' | 'teacher' | 'ngo' | null;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [userName, setUserName] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const storedRole = localStorage.getItem('userRole') as Role;
    const storedName = localStorage.getItem('userName');

    let currentRole: Role | null = null;
    const pathSegments = pathname.split('/');
    if (pathSegments.length > 2 && pathSegments[1] === 'dashboard') {
        const roleFromPath = pathSegments[2];
        if (['student', 'teacher', 'ngo'].includes(roleFromPath)) {
            currentRole = roleFromPath as Role;
        }
    }
    
    if (!storedRole || !storedName || (currentRole && storedRole !== currentRole)) {
      // If role in URL doesn't match stored role, or no auth info, redirect to login
      router.replace('/login');
      return;
    }

    setRole(storedRole);
    setUserName(storedName);

  }, [pathname, router]);

  if (!isClient || !role) {
    return (
        <div className="flex h-screen items-center justify-center">
            <p>Loading Dashboard...</p>
        </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader className="p-4">
              <Logo />
            </SidebarHeader>
            <SidebarContent>
              <MainNav role={role} />
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <DashboardHeader userName={userName} />
            <main className="p-4 sm:p-6 lg:p-8 bg-transparent min-h-full">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
