import {
  PaymentMethodTabs,
  PaymentMethodTabsContent,
  PaymentMethodTabsList,
  PaymentMethodTabsTrigger,
} from '../components/payment-method-tab';

const TopupCazhpoin = () => {
  const tabs = [
    {
      key: 'topupCazhpoin',
      label: 'Topup Cazhpoin',
      tabContent: (
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur quae
          corporis quaerat ipsam consequuntur omnis tenetur dolorem culpa
          necessitatibus modi, tempora dolorum facilis? Consequuntur amet enim
          autem. A, vitae impedit.
        </p>
      ),
    },
    {
      key: 'topupCard',
      label: 'Topup Kartu',
      tabContent: (
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut quidem
          nesciunt molestiae porro reiciendis deserunt est at vel eveniet totam
          quod, esse unde beatae fuga sint, fugit ex enim vitae perferendis
          ipsum necessitatibus. Deserunt molestias quas vitae ipsum provident
          quo vero. Optio, quibusdam id? Voluptate ipsam minus architecto,
          molestiae aliquam accusantium qui placeat natus distinctio ab delectus
          quis eius sequi laudantium rem dignissimos blanditiis odio? Impedit
          quo voluptates libero. Porro quisquam dolorem expedita nobis officia
          suscipit, a incidunt unde velit dolorum amet eius maiores enim,
          laudantium totam debitis sint ab soluta voluptate et repellendus
          nostrum. Quam reiciendis nisi aliquid natus.
        </p>
      ),
    },
    {
      key: 'withdrawCard',
      label: 'Withdraw Kartu',
      tabContent: <p></p>,
    },
    {
      key: 'extendPacket',
      label: 'Perpanjang Paket',
      tabContent: '',
    },
    {
      key: 'packets',
      label: 'Pembelian Paket',
      tabContent: '',
    },
  ];
  return (
    <div className="bg-background rounded-xl shadow mt-12">
      <PaymentMethodTabs defaultValue="topupCazhpoin">
        <div className="flex">
          <PaymentMethodTabsList className="p-0">
            {tabs.map((tab) => (
              <PaymentMethodTabsTrigger key={tab.key} value={tab.key}>
                {tab.label}
              </PaymentMethodTabsTrigger>
            ))}
          </PaymentMethodTabsList>
          {tabs.map((tab) => (
            <PaymentMethodTabsContent key={tab.key} value={tab.key}>
              {tab.tabContent}
            </PaymentMethodTabsContent>
          ))}
        </div>
      </PaymentMethodTabs>
    </div>
  );
};

export default TopupCazhpoin;
