/**
 * Format Indonesian date
 * @param {string | Date} param, ex: '2020-01-01', 'new Date()'
 * @param {string} separator, ex: '/' or '-'
 * @returns separator is '/' and reverse is false will be return '01/01/2020'
 * @returns separator is '/' and reverse is true will be return '2020/01/01'
 * @returns separator is '-' and reverse is false will be return '01-01-2020'
 * @returns separator is '-' and reverse is true will be return '2020-01-01'
 */

type FormatDateSeparatorType = {
  param: string | Date;
  separator?: string;
  reverse?: boolean;
  withTime?: boolean;
};

export const formatDateSeparator = ({
  param,
  separator = '/',
  reverse,
  withTime,
}: FormatDateSeparatorType) => {
  const dateObj = new Date(typeof param === 'string' ? param?.replace(/-/g, '/') : param);
  const date = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();

  const hours = String(dateObj.getHours()).padStart(2, '0');
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  const seconds = String(dateObj.getSeconds()).padStart(2, '0');
  const time = ` ${hours}:${minutes}:${seconds}`;

  const dateWithSeparator = `${date}${separator}${month}${separator}${year}${withTime ? time : ''}`;
  if (reverse) return dateWithSeparator.split(separator).reverse().join(separator);
  return dateWithSeparator;
};
