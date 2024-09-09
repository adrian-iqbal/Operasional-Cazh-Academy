import { PermissionCategoryType } from '@/types/user-management';

export const translateFeature = (feature: PermissionCategoryType): string => {
  const featureData: { [key in PermissionCategoryType]?: string } = {
    shop: 'Toko',
    product: 'Produk',
    sales: 'Karyawan',
    activity_sales: 'Sales Activity',
  };

  return featureData?.[feature] || feature[0].toUpperCase() + feature.slice(1);
};
