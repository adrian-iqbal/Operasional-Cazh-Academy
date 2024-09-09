/**
 *
 * @param {int} value
 * @returns formatted number, example: 1.000
 */
export const formatNumber = (value: number) => {
  return value?.toLocaleString('id-ID', {
    style: 'decimal',
    maximumFractionDigits: 2,
  });
};
