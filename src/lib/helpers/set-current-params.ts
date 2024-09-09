'use client';

type SearchParams = {
  [key: string]: string | number | boolean | undefined;
};

export const setCurrentParams = (newParams: SearchParams): void => {
  const pathname = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);

  Object.keys(newParams).forEach((key) => {
    const value = newParams[key];
    if (value !== undefined) {
      searchParams.set(key, value.toString());
    }
  });

  const newUrl = `${pathname}?${searchParams.toString()}`;

  window.history.replaceState(null, '', newUrl);
};
