import React from 'react';

import useCurrentParams from '@/hooks/use-current-params';

import { EmptyIllustration } from '@/assets/svg';

export type EmptyStateType = { title: string; description: string };

const EmptyState = ({ title, description }: EmptyStateType) => {
  const { currentParams } = useCurrentParams();
  const isSearching = currentParams.has('keyword');
  const searchTitle = 'Data not found';
  const searchDescription = 'Please try another keyword';

  return (
    <div className="flex flex-col flex-1 min-h-[65vh] items-center justify-center">
      <EmptyIllustration className="w-24 h-24" />
      <div className="mt-5 flex flex-col items-center">
        {title ? (
          <h3 className="text-text-weak text-center">
            {isSearching ? searchTitle : title}
          </h3>
        ) : (
          ''
        )}
        {description ? (
          <p className="text-text-weakest text-sm text-center">
            {isSearching ? searchDescription : description}
          </p>
        ) : (
          ''
        )}
      </div>
    </div>
  );
};

export default EmptyState;
