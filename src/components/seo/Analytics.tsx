import Script from "next/script";
import { site } from "@/lib/site";

/** GA4 loads only on production with an ID configured. Conversion events: see lib/track.ts. */
export function Analytics() {
  const id = site.google.ga4Id;
  if (!id || !site.isProduction) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
