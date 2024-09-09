import { BaseLayout } from '@/components/layouts';
import { ReactNode } from 'react';

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <BaseLayout>{children}</BaseLayout>;
}
