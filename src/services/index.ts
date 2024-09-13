import { cityList, permissionList, provinceList } from './data-service';

import {
  editPartner,
  extendPartnerPackage,
  getAllPartner,
  getPartnerById,
  getPartnerSummary,
  implementPartnerPackage,
  partnerList,
  getPartnerCategoryStore,
  getPartnerStoreListById,
  partnerStoreDetail,
  addPartnerStore,
  editPartnerStore,
  getPartnerBankingById,
} from './partner-service';
import { userChangePassword, userLogin } from './user-service';

export {
  cityList,
  editPartner,
  extendPartnerPackage,
  getAllPartner,
  getPartnerById,
  getPartnerSummary,
  implementPartnerPackage,
  partnerList,
  getPartnerBankingById,
  permissionList,
  provinceList,
  userChangePassword,
  userLogin,
  getPartnerCategoryStore,
  getPartnerStoreListById,
  partnerStoreDetail,
  addPartnerStore,
  editPartnerStore
};
