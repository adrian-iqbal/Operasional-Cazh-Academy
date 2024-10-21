import { Separator } from "@/components/ui/separator";
import VendorSetting from "./vendor";

const PartnerDetailPaymentSetting = ({ id }: { id: string }) => {
  return (
    <div className="p-4">
      <section className="vendor">
        <h3>Vendor Setting</h3>
        <Separator className="my-4" />
        <VendorSetting {...{ id }} />
      </section>
    </div>
  );
};

export default PartnerDetailPaymentSetting;
