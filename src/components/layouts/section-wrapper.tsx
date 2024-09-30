import { PropsWithChildren } from 'react';

export default function SectionWrapper({ children }: PropsWithChildren) {
  return (
    <section className="laptop:p-8 p-6 mx-auto max-w-screen-desktopL">
      {children}
    </section>
  );
}
