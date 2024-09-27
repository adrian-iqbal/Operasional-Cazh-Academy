'use client';

import { Spinner } from '@/components/ui/spinner';

const Loading = () => {
  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center">
      <Spinner size={32} />
    </div>
  );
};

export default Loading;
