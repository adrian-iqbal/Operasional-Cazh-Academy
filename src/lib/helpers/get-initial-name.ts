/**
 * Get Initial Name
 * @param {string} name, ex: 'John Doe'
 * @returns name is 'John Doe' and it will be return 'JD'
 */

export const getInitialName = (name: string): string => {
  if (!name) return '';

  const names = name.trim().split(' ');
  if (names.length === 1) return names[0].charAt(0).toUpperCase();

  return names.map((n) => n.charAt(0).toUpperCase()).join('');
};
