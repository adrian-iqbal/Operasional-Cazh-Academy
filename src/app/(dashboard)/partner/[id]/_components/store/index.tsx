import Store from './_components/store'
import SectionWrapper from '@/components/core/section-wrapper'
import { getPartnerCategoryStore, getPartnerStoreListById, partnerStoreDetail } from '@/services'

const PartnerDetailStore = async ({
  id,
  searchParams,
}: {
  id: string
  searchParams: { [key: string]: string | undefined }
}) => {
  const page = Number(searchParams['page'] ?? '1')
  const perPage = Number(searchParams['perPage'] ?? '10')
  const keyword = searchParams['keyword'] ?? ''
  const selectedStore = searchParams['selectedStore'] ?? ''

  const partnerStoreData = await getPartnerStoreListById({ page, perPage, keyword, id })
  const data = partnerStoreData?.data?.data
  const count = partnerStoreData?.data?.count

  const partnerCategoryStoreData = await getPartnerCategoryStore()
  const categoryStore = partnerCategoryStoreData?.data

  const partnerStoreDetailData = await partnerStoreDetail(id, selectedStore)
  const storeData = partnerStoreDetailData?.data

  return (
    <SectionWrapper isWithFooter={false} totalData={count}>
      <Store {...{ partnerId: id, data, storeData, page, perPage, categoryStore }} />
    </SectionWrapper>
  )
}

export default PartnerDetailStore
