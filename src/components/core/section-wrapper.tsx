'use client';

import { PropsWithChildren } from 'react';

import useCurrentParams from '@/hooks/use-current-params';
import PaginationControls from '@/components/ui/data-table/components/pagination-controls';

import Footer from '@/components/layouts/footer';

export default function SectionWrapper({
  children,
  totalData = 0,
  isWithFooter = true,
}: PropsWithChildren & {
  totalData?: number;
  isWithPagination?: boolean;
  isWithFooter?: boolean;
}) {
  const { currentParams } = useCurrentParams();

  // useEffect(() => {
  //   if ((!currentParams.has('page') || !currentParams.has('perPage')) && isWithPagination) {
  //     currentParams.set('page', '1')
  //     currentParams.set('perPage', '10')
  //   }
  //   push()
  // }, [currentParams, isWithPagination, push])

  return (
    <section className="mb-8 p-8">
      {children}
      {totalData ? (
        <PaginationControls
          totalPageCount={Math.ceil(
            totalData / Number(currentParams.get('perPage') ?? '10'),
          )}
        />
      ) : (
        ''
      )}
      {isWithFooter && <Footer />}
    </section>
  );
}
