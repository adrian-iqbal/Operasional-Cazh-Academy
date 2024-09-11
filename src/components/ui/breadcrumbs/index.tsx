import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { HomeLineIcon } from '@/components/icons/cazh-icon';
import Link from 'next/link';

interface BreadcrumbsRoute {
  link: string;
  label: string;
}

const Breadcrumbs = ({ route }: { route: BreadcrumbsRoute[] }) => {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <Link href="/">
            <HomeLineIcon />
          </Link>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {route.map((item, index) => (
          <BreadcrumbItem key={index}>
            <Link href={item.link}>{item.label}</Link>
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default Breadcrumbs;
