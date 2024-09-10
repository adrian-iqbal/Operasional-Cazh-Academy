export const initialName = (string: string) => {
  return (
    string &&
    string
      ?.split(' ')
      ?.map((name) => name[0])
      ?.join('')
      ?.toUpperCase()
  );
};
