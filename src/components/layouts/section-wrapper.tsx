import { PropsWithChildren } from 'react';
import Footer from '@/components/layouts/footer';

export default function SectionWrapper({
  children,
  isWithFooter = true,
}: PropsWithChildren & {
  isWithFooter?: boolean;
}) {
  return (
    <section className="laptop:p-8 p-6 mx-auto max-w-screen-desktopL">
      {children}
      {/* {isWithFooter && <Footer />} */}
    </section>
  );
}
