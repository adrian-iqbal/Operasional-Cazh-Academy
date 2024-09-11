import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { HouseLine } from '@phosphor-icons/react/dist/ssr';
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
            <HouseLine size={24} weight="duotone" />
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
