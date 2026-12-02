import type { Metadata } from "next";

const sections = [
  {
    title: "Introduction",
    body: [
      "Our privacy policy will help you understand what information we collect at Haul247 Technology Inc., how Haul247 Technology Inc. uses it, and what choices you have.",
      "Haul247 Technology Inc. built the Haul247 Internal App as a free app. This service is provided by Haul247 Technology Inc. at no cost and is intended for use as is.",
      "If you choose to use our Service, then you agree to the collection and use of information in relation to this policy. The personal data or information we collect is used to provide and improve the service.",
      "We will not use or share your information with anyone except as described in this Privacy Policy. The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which are accessible on our website unless otherwise defined in this Privacy Policy.",
    ],
  },
  {
    title: "Information Collection and Use",
    body: [
      "For a better experience while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to the user's name, email address, gender, location, and pictures.",
      "The information that we request will be retained by us and used as described in this privacy policy.",
      "The app uses third-party services that may collect information used to identify you.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "Cookies are files with a small amount of data that are commonly used as an anonymous unique identifier. These are sent to your browser from the website that you visit and are stored on your device's internal memory.",
      "This Service does not use these cookies explicitly. However, the app may use third-party code and libraries that use cookies to collect information and to improve their services.",
      "You can either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.",
    ],
  },
  {
    title: "Location Information",
    body: [
      "Some of the services may use location information transmitted from users' mobile phones. We only use this information within the scope necessary for the designated service.",
    ],
  },
  {
    title: "Device Information",
    body: [
      "We collect information from your device in some cases. The information will be utilized for the provision of better service and to prevent fraudulent acts.",
      "Additionally, such information will not include that which will identify the individual user.",
    ],
  },
  {
    title: "Service Providers",
    body: [
      "We may employ third-party companies and individuals due to the following reasons:",
    ],
    bullets: [
      "To facilitate our Service;",
      "To provide the Service on our behalf;",
      "To perform Service-related services; or",
      "To assist us in analyzing how our Service is used.",
    ],
    tail: [
      "We want to inform users of this Service that these third parties have access to your Personal Information. The reason is to perform the tasks assigned to them on our behalf.",
      "However, they are obligated not to disclose or use the information for any other purpose.",
    ],
  },
  {
    title: "Security",
    body: [
      "We value your trust in providing us with your Personal Information. Thus, we are striving to use commercially acceptable means of protecting it.",
      "But remember that no method of transmission over the internet or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "This Service is not directed to individuals under the age of 18, and we do not knowingly collect personally identifiable information from children under 18.",
      "If we become aware that a child under 18 has provided us with personal information, we will take immediate steps to delete such information from our servers.",
      "If you are a parent or guardian and believe your child has provided us with personal information, please contact us so we can take appropriate action.",
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    body: [
      "We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes.",
      "We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted.",
    ],
  },
  {
    title: "Contact Us",
    body: [
      "If you have any questions or suggestions about our Privacy Policy, please contact us.",
      "Contact Information:",
      "Email: service@haul247.co",
    ],
  },
];

export const metadata: Metadata = {
  title: "Terms & Privacy Policy",
  description:
    "Read Haul247's Privacy Policy to understand how we collect, use, and protect personal information.",
  alternates: { canonical: "/terms-privacy" },
  openGraph: {
    title: "Haul247 Terms & Privacy Policy",
    description:
      "Read Haul247's Privacy Policy to understand how we collect, use, and protect personal information.",
    url: "/terms-privacy",
  },
};

export default function TermsPrivacyPage() {
  return (
    <main className="bg-[#f8fafc]">
      <section className="mx-auto w-full max-w-5xl px-6 py-14 md:py-20">
        <div className="rounded-sm border border-[#d4dde4] bg-white p-7 shadow-sm md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1C4863]/70">
            Legal
          </p>
          <h1 className="mt-3 text-3xl font-medium text-[#1B3B52] md:text-[42px]">
            Haul247&apos;s Privacy Policy
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-[15px]">
            Last updated: April 2026
          </p>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <article key={section.title} className="space-y-4">
                <h2 className="text-xl font-medium text-[#1B3B52] md:text-[26px]">
                  {section.title}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.tail ? (
                  <div className="space-y-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                    {section.tail.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
