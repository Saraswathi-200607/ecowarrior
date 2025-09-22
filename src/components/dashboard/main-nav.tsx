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
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Role = 'student' | 'teacher' | 'ngo';

const studentNav = [
  { href: '/dashboard/student', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/student/learn', label: 'Learn', icon: Lightbulb },
  { href: '/dashboard/student/tasks', label: 'Tasks', icon: BookCheck },
  { href: '/dashboard/student/quizzes', label: 'Quizzes', icon: ClipboardList },
  { href: '/dashboard/student/badges', label: 'Badges', icon: Award },
  { href: '/dashboard/student/games', label: 'Games', icon: Gamepad2 },
];

const teacherNav = [
  { href: '/dashboard/teacher', label: 'Student Status', icon: Users },
  { href: '/dashboard/teacher/tasks', label: 'Task Tracking', icon: ClipboardList },
  { href: '/dashboard/teacher/leaderboard', label: 'Top Students', icon: Award },
  { href: '/dashboard/teacher/assign-tasks', label: 'Assign Tasks', icon: UserCheck },
];

const ngoNav = [
  { href: '/dashboard/ngo', label: 'School Status', icon: Building },
  { href: '/dashboard/ngo/students', label: 'Student Status', icon: Users },
  { href: '/dashboard/ngo/assign-tasks', label: 'Assign Tasks', icon: Handshake },
  { href: '/dashboard/ngo/appreciate', label: 'Appreciate', icon: Award },
  { href: '/dashboard/ngo/share', label: 'Share Activities', icon: Share2 },
];

const navItems = {
  student: studentNav,
  teacher: teacherNav,
  ngo: ngoNav,
};

export function MainNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const items = navItems[role];

  return (
    <nav className="p-2">
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href || (item.href !== `/dashboard/${role}` && pathname.startsWith(item.href))}
                tooltip={item.label}
                className="justify-start"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
