import Script from "next/script";

const ZOHO_SALESIQ_WIDGET_URL =
  "https://salesiq.zohopublic.com/widget?wc=siq1fa9ddf5a81d25a8ad5a2d1da1e053cfab3176c26ffa84deae84f44511bcf38d";

export function ZohoSalesIQ() {
  return (
    <>
      <Script id="zoho-salesiq-init" strategy="lazyOnload">
        {`window.$zoho=window.$zoho || {};$zoho.salesiq=$zoho.salesiq||{ready:function(){}}`}
      </Script>
      <Script id="zsiqscript" src={ZOHO_SALESIQ_WIDGET_URL} strategy="lazyOnload" />
    </>
  );
}
