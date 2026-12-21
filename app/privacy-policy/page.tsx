import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MPRO 9 Privacy Policy for website visitors, customers and business representatives.",
  alternates: { canonical: "/privacy-policy" },
};

type PolicySectionProps = {
  number: string;
  title: string;
  children: React.ReactNode;
};

function PolicySection({ number, title, children }: PolicySectionProps) {
  return (
    <section className="border-t border-white/10 py-8 first:border-t-0 first:pt-0 sm:py-10">
      <p className="font-mono text-xs font-bold tracking-[0.18em] text-orange">{number}</p>
      <h2 className="display mt-2 text-2xl text-paper sm:text-3xl">{title}</h2>
      <div className="policy-copy mt-5 space-y-4 text-sm leading-7 text-silver sm:text-base">{children}</div>
    </section>
  );
}

function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 ps-5 marker:text-lime">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#08090d] text-paper">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_78%_20%,#17384a_0%,transparent_42%),linear-gradient(145deg,#071b30,#050914_62%,#0b263a)] px-6 pb-14 pt-32 sm:pb-20 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -end-32 top-16 size-96 rounded-full border border-orange/20 shadow-[0_0_0_36px_rgba(246,196,83,0.04),0_0_0_74px_rgba(112,185,255,0.04)]" />
        <div className="wrap relative">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-lime">MPRO 9 / Legal</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-paper">Privacy Policy</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-titanium sm:text-lg">
            How MPRO 9 collects, uses, stores, discloses and protects personal information across our website and business activities.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-silver">
            <span className="rounded-full border border-orange/40 bg-orange/10 px-3 py-1.5">Effective Date: 21 December 2026</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">Last Updated: 21 December 2026</span>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
        <article className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.025] p-6 shadow-2xl shadow-black/20 sm:p-10 lg:p-12">
          <PolicySection number="01" title="Introduction">
            <p>MPRO 9 ("MPRO 9", "we", "our" or "us") respects your privacy and is committed to protecting personal information collected through our website and business activities.</p>
            <p>This Privacy Policy explains how we collect, use, store, disclose and protect personal information when you visit our website, submit an enquiry, request a consultation, use our digital platforms or interact with our sustainability-related services.</p>
            <p>Our website focuses on sustainability, circular economy solutions, waste management, climate intelligence, environmental impact measurement, digital sustainability platforms and related services.</p>
            <p>This policy is intended primarily for visitors, customers, business representatives and other individuals interacting with our UAE operations.</p>
          </PolicySection>

          <PolicySection number="02" title="Who We Are">
            <p>MPRO 9 operates from its Global Headquarters in Dubai, United Arab Emirates, with an India-based operations and engineering hub.</p>
            <div className="rounded-2xl border border-lime/20 bg-lime/5 p-5 text-paper">
              <p className="font-bold text-lime">Dubai Office</p>
              <p className="mt-2">IFZA Business Park, Dubai Digital Park (DDP),<br />P.O. Box 342001, Dubai, United Arab Emirates.</p>
              <p className="mt-3"><strong>Email:</strong> <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.com">info@mpro9.com</a><br /><strong>Telephone:</strong> +971 54 420 4949</p>
            </div>
            <p>For privacy-related enquiries, please use the contact details above and mark your communication "Privacy Request".</p>
            <p>The exact UAE-registered legal entity responsible for the website and relevant data processing should be identified in the final published version of this policy.</p>
          </PolicySection>

          <PolicySection number="03" title="Information We Collect">
            <p>Depending on how you interact with us, we may collect the following categories of information.</p>
            <h3 className="pt-2 font-bold text-paper">3.1 Personal and Contact Information</h3>
            <p>When you contact us, request a consultation or submit an enquiry, we may collect:</p>
            <PolicyList items={["Full name.", "Business email address.", "Telephone number and country code.", "Company or organisation name.", "Job title or professional role.", "Country, city and business location.", "Information included in your enquiry or message."]} />
            <h3 className="pt-2 font-bold text-paper">3.2 Business and Project Information</h3>
            <p>When discussing sustainability or environmental projects, we may receive information such as:</p>
            <PolicyList items={["Waste generation and management information.", "Waste volumes, composition and recovery data.", "Facility and operational information.", "Energy and resource consumption information.", "Greenhouse gas emissions and environmental performance data.", "Sustainability targets and reporting requirements.", "EPR-related information and compliance documentation.", "Project documents, reports and other materials voluntarily shared with us."]} />
            <p>Please do not submit confidential, sensitive or personal information unless it is necessary for the relevant enquiry or project and you are authorised to share it.</p>
            <h3 className="pt-2 font-bold text-paper">3.3 Technical and Website Information</h3>
            <p>When you visit our website, certain technical information may be collected, including:</p>
            <PolicyList items={["IP address.", "Browser type and version.", "Device and operating system information.", "Website pages visited.", "Approximate geographical region.", "Referral sources.", "Website interaction and usage information.", "Cookies and similar technologies, where enabled."]} />
            <h3 className="pt-2 font-bold text-paper">3.4 Communication Information</h3>
            <p>We may retain communications exchanged through email, website forms, telephone, WhatsApp or other business communication channels, where applicable.</p>
          </PolicySection>

          <PolicySection number="04" title="How We Collect Information">
            <p>We may collect information:</p>
            <PolicyList items={["Directly from you through website forms and enquiries.", "When you request a consultation or submit a project requirement.", "During business meetings and professional communications.", "When you voluntarily share project documents or operational information.", "Through cookies and website technologies, where enabled.", "From publicly available business sources or authorised business partners where legally permitted."]} />
          </PolicySection>

          <PolicySection number="05" title="How We Use Your Information">
            <p>We use collected information for legitimate business purposes, including:</p>
            <PolicyList items={["Responding to enquiries and consultation requests.", "Understanding your sustainability and environmental requirements.", "Assessing waste management and circular economy opportunities.", "Discussing corporate sustainability and Net Zero requirements.", "Supporting EPR readiness and related assessments.", "Providing ESG, CSR and sustainability reporting support.", "Discussing environmental and carbon credit-related opportunities.", "Providing information about our digital platforms, including WASTRAQ and KARBANTRAQ.", "Preparing proposals, assessments and project documentation.", "Managing customer and business relationships.", "Improving our website, services and digital platforms.", "Maintaining security and preventing misuse.", "Meeting applicable legal and regulatory obligations."]} />
            <p>We will process personal information only where an applicable legal basis permits it, such as consent, contractual necessity, compliance with legal obligations or another lawful basis recognised under applicable law.</p>
          </PolicySection>

          <PolicySection number="06" title="Environmental and Project Data">
            <p>Some of our services may involve the collection or processing of environmental and operational information, including waste quantities, material recovery data, emissions information and facility performance records.</p>
            <p>Such information may be used to:</p>
            <PolicyList items={["Establish environmental baselines.", "Assess waste diversion and recovery performance.", "Support greenhouse gas accounting.", "Prepare sustainability reports.", "Evaluate operational efficiency.", "Support environmental monitoring and project documentation."]} />
            <p>Where project data relates to an identifiable individual, it may constitute personal data and will be handled accordingly.</p>
            <p>Project-specific information may also be subject to separate confidentiality, data processing or service agreements.</p>
          </PolicySection>

          <PolicySection number="07" title="Digital Platforms and Interactive Tools">
            <p>Our website may feature or refer to digital platforms, tools and services, including WASTRAQ, KARBANTRAQ and interactive sustainability calculators.</p>
            <p>Information submitted through these platforms may include operational, environmental, facility or business information.</p>
            <p>The specific data collected and the purposes of processing may depend on the platform, its functionality and the applicable customer agreement.</p>
            <p>Interactive calculators and scenario tools on our website may use assumptions and simplified calculations for demonstration purposes. Information entered into a calculator should not be treated as a verified environmental assessment unless separately assessed and confirmed through an agreed professional process.</p>
          </PolicySection>

          <PolicySection number="08" title="Cookies and Similar Technologies">
            <p>Our website may use cookies and similar technologies to support website functionality, security, analytics and user experience.</p>
            <p>Depending on the technologies enabled, these may include:</p>
            <PolicyList items={["Essential cookies required for website functionality.", "Preference cookies that remember selected settings.", "Analytics cookies used to understand website traffic.", "Performance technologies used to improve website operation."]} />
            <p>You may manage cookies through your browser settings or any cookie preference tool provided on our website.</p>
            <p>Where required by applicable law, we will seek consent before using non-essential cookies or similar tracking technologies.</p>
          </PolicySection>

          <PolicySection number="09" title="Sharing and Disclosure of Information">
            <p>We do not sell personal information as a business activity.</p>
            <p>We may share information with the following categories of recipients where necessary and legally permitted:</p>
            <PolicyList items={["Our authorised employees and business representatives.", "Our UAE and India operational teams.", "Website hosting and infrastructure providers.", "Cloud storage and technology providers.", "Analytics and website service providers, where enabled.", "Professional advisers, auditors and legal representatives.", "Consultants, contractors and project partners involved in delivering agreed services.", "Government authorities, regulators or law enforcement agencies where legally required."]} />
            <p>Where third parties process personal information on our behalf, we will take appropriate steps to ensure that relevant confidentiality and data protection obligations are addressed.</p>
          </PolicySection>

          <PolicySection number="10" title="International Data Transfers">
            <p>MPRO 9 operates across the UAE and India.</p>
            <p>Depending on the nature of a business enquiry, project or service, information may be accessed or processed by authorised personnel or service providers in countries outside the UAE.</p>
            <p>Where personal data is transferred internationally, we will take appropriate measures required under applicable UAE data protection legislation, including applicable requirements relating to cross-border transfers and safeguards.</p>
          </PolicySection>

          <PolicySection number="11" title="Data Retention">
            <p>We retain personal information only for as long as reasonably necessary for the purposes for which it was collected, including:</p>
            <PolicyList items={["Responding to enquiries.", "Managing business relationships.", "Delivering agreed services.", "Maintaining project and operational records.", "Meeting legal, accounting and regulatory requirements.", "Resolving disputes and enforcing agreements."]} />
            <p>When information is no longer required, we will take reasonable steps to delete, anonymise or securely dispose of it, subject to applicable legal retention requirements.</p>
          </PolicySection>

          <PolicySection number="12" title="Information Security">
            <p>We implement reasonable technical and organisational safeguards designed to protect information against unauthorised access, disclosure, alteration, loss or destruction.</p>
            <p>These safeguards may include access restrictions, secure communication practices, system monitoring and appropriate data handling procedures.</p>
            <p>However, no website, electronic transmission or storage system can be guaranteed to be completely secure.</p>
          </PolicySection>

          <PolicySection number="13" title="Your Privacy Rights">
            <p>Subject to applicable law, you may have rights to:</p>
            <PolicyList items={["Request information about how your personal data is processed.", "Request access to your personal data.", "Request correction of inaccurate or incomplete information.", "Request deletion of personal data where legally applicable.", "Request restriction of certain processing activities.", "Object to certain processing activities where applicable.", "Withdraw consent where processing is based on consent.", "Request a copy of personal data in a legally applicable format.", "Submit a complaint to the relevant competent authority."]} />
            <p>To exercise your rights, contact us at <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.com">info@mpro9.com</a> with the subject line "Privacy Request".</p>
            <p>We may need to verify your identity before responding. Some requests may be limited by legal, contractual or regulatory obligations.</p>
          </PolicySection>

          <PolicySection number="14" title="Marketing and Business Communications">
            <p>We may contact business representatives in connection with enquiries, consultations, proposals and existing business relationships.</p>
            <p>Where marketing communications require consent or another specific legal basis, we will obtain or rely on the appropriate lawful basis.</p>
            <p>You may request that we stop sending optional marketing communications by contacting us at <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.com">info@mpro9.com</a>.</p>
            <p>Any request to stop marketing communications will not affect service-related or legally necessary communications.</p>
          </PolicySection>

          <PolicySection number="15" title="Third-Party Websites and Services">
            <p>Our website may contain links to external websites, platforms or services.</p>
            <p>We do not control the privacy practices, content or security of third-party websites. Their own privacy policies and terms will apply when you use those services.</p>
            <p>We encourage you to review their policies before sharing personal information.</p>
          </PolicySection>

          <PolicySection number="16" title="Children's Privacy">
            <p>Our website and services are intended for businesses, organisations, professionals and other appropriate users.</p>
            <p>We do not knowingly seek to collect personal information from children through our website. If we become aware that personal information has been collected from a child in circumstances where it should not have been collected, we will take appropriate steps in accordance with applicable law.</p>
          </PolicySection>

          <PolicySection number="17" title="Changes to This Privacy Policy">
            <p>We may update this Privacy Policy from time to time to reflect changes in our services, website functionality, business operations or applicable legal requirements.</p>
            <p>The revised version will be published on this page with an updated revision date.</p>
          </PolicySection>

          <PolicySection number="18" title="Contact Us">
            <p>For questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, contact:</p>
            <div className="rounded-2xl border border-orange/25 bg-orange/5 p-5 text-paper">
              <p className="font-bold text-orange">MPRO 9 – Dubai, United Arab Emirates</p>
              <p className="mt-2">IFZA Business Park, Dubai Digital Park (DDP),<br />P.O. Box 342001, Dubai, UAE.</p>
              <p className="mt-3"><strong>Email:</strong> <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.com">info@mpro9.com</a><br /><strong>Phone:</strong> +971 54 420 4949</p>
            </div>
            <p>Please use the subject line "Privacy Request" for privacy-related communications.</p>
          </PolicySection>

          <div className="border-t border-white/10 pt-8 text-xs text-silver/70">© 2026 MPRO 9. All rights reserved.</div>
        </article>

        <aside className="self-start lg:sticky lg:top-28">
          <div className="rounded-2xl border border-lime/20 bg-lime/5 p-5 text-sm text-silver">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-lime">Privacy request</p>
            <p className="mt-3 leading-6">For access, correction, deletion or other privacy questions, contact our team directly.</p>
            <a href="mailto:info@mpro9.com?subject=Privacy%20Request" className="mt-4 inline-flex rounded-full bg-orange px-4 py-2 text-xs font-bold text-[#08090d] transition hover:bg-[#ffb067]" style={{ color: "#000000" }}>Email MPRO 9</a>
          </div>
        </aside>
      </div>
    </main>
  );
}
