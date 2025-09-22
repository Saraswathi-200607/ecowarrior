'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BookCheck,
  Award,
  Users,
  ClipboardList,
  UserCheck,
  Building,
  Handshake,
  Share2,
  Gamepad2,
  Lightbulb,
  Target,
  Bot,
  MapPin,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/app-context';
import type { TranslationKeys } from '@/lib/locales/en.json';

type Role = 'student' | 'teacher' | 'ngo';

type NavItem = {
  href: string;
  labelKey: TranslationKeys;
  icon: React.ElementType;
}

const studentNav: NavItem[] = [
  { href: '/dashboard/student', labelKey: 'nav_student_dashboard', icon: LayoutDashboard },
  { href: '/dashboard/student/learn', labelKey: 'nav_student_learn', icon: Lightbulb },
  { href: '/dashboard/student/tasks', labelKey: 'nav_student_tasks', icon: BookCheck },
  { href: '/dashboard/student/quizzes', labelKey: 'nav_student_quizzes', icon: ClipboardList },
  { href: '/dashboard/student/badges', labelKey: 'nav_student_badges', icon: Award },
  { href: '/dashboard/student/eco-bot', labelKey: 'nav_student_ecobot', icon: Bot },
  { href: '/dashboard/student/games', labelKey: 'nav_student_games', icon: Gamepad2 },
  { href: '/dashboard/student/local-action', labelKey: 'nav_student_local_action', icon: MapPin },
  { href: '/dashboard/student/sdg', labelKey: 'nav_student_sdg', icon: Target },
];

const teacherNav: NavItem[] = [
  { href: '/dashboard/teacher', labelKey: 'nav_teacher_status', icon: Users },
  { href: '/dashboard/teacher/tasks', labelKey: 'nav_teacher_task_tracking', icon: ClipboardList },
  { href: '/dashboard/teacher/leaderboard', labelKey: 'nav_teacher_leaderboard', icon: Award },
  { href: '/dashboard/teacher/assign-tasks', labelKey: 'nav_teacher_assign_tasks', icon: UserCheck },
];

const ngoNav: NavItem[] = [
  { href: '/dashboard/ngo', labelKey: 'nav_ngo_school_status', icon: Building },
  { href: '/dashboard/ngo/students', labelKey: 'nav_ngo_student_status', icon: Users },
  { href: '/dashboard/ngo/assign-tasks', labelKey: 'nav_ngo_assign_tasks', icon: Handshake },
  { href: '/dashboard/ngo/appreciate', labelKey: 'nav_ngo_appreciate', icon: Award },
  { href: '/dashboard/ngo/share', labelKey: 'nav_ngo_share', icon: Share2 },
];

const navItems: Record<Role, NavItem[]> = {
  student: studentNav,
  teacher: teacherNav,
  ngo: ngoNav,
};

export function MainNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const { t } = useApp();
  const items = navItems[role];

  return (
    <nav className="p-2">
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href || (item.href !== `/dashboard/${role}` && pathname.startsWith(item.href))}
                tooltip={t(item.labelKey)}
                className="justify-start"
              >
                <item.icon className="h-4 w-4" />
                <span>{t(item.labelKey)}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
         <SidebarMenuItem>
            <Link href="/dashboard/community">
                <SidebarMenuButton
                    isActive={pathname === '/dashboard/community'}
                    tooltip={t('nav_community_hub')}
                    className="justify-start"
                >
                    <Users className="h-4 w-4" />
                    <span>{t('nav_community_hub')}</span>
                </SidebarMenuButton>
            </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </nav>
  );
}
