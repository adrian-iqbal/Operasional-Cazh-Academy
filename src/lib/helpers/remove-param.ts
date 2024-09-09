export const removeParam = (paramToRemove: string): void => {
  const pathname = window.location.pathname;
  const searchParams = new URLSearchParams(window.location.search);

  searchParams.delete(paramToRemove);

  const newUrl = `${pathname}?${searchParams.toString()}`;

  window.history.replaceState(null, '', newUrl);
};
