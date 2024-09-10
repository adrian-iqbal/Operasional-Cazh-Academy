import { initialName } from './initial-name';

export const firstLastLetter = (string: string) => {
  const initial = initialName(string);
  return initial?.length === 1
    ? `${initial}${string?.[string?.length - 1]}`
    : `${initial?.[0]}${initial?.[initial?.length - 1]}`;
};
