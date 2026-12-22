import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "MPRO 9 Terms & Conditions for using our website, content, interactive tools and digital platforms.",
  alternates: { canonical: "/terms-and-conditions" },
};

type TermsSectionProps = {
  number: string;
  title: string;
  children: React.ReactNode;
};

function TermsSection({ number, title, children }: TermsSectionProps) {
  return (
    <section className="border-t border-white/10 py-8 first:border-t-0 first:pt-0 sm:py-10">
      <p className="font-mono text-xs font-bold tracking-[0.18em] text-orange">{number}</p>
      <h2 className="display mt-2 text-2xl text-paper sm:text-3xl">{title}</h2>
      <div className="policy-copy mt-5 space-y-4 text-sm leading-7 text-silver sm:text-base">{children}</div>
    </section>
  );
}

function TermsList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 ps-5 marker:text-lime">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#08090d] text-paper">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_78%_20%,#17384a_0%,transparent_42%),linear-gradient(145deg,#071b30,#050914_62%,#0b263a)] px-6 pb-14 pt-32 sm:pb-20 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -end-32 top-16 size-96 rounded-full border border-orange/20 shadow-[0_0_0_36px_rgba(246,196,83,0.04),0_0_0_74px_rgba(112,185,255,0.04)]" />
        <div className="wrap relative">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-lime">MPRO 9 / Legal</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] text-paper">Terms &amp; Conditions</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-titanium sm:text-lg">
            The rules for using the MPRO 9 website, its content, our interactive tools, and the information we share about our sustainability services and digital platforms.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold text-silver">
            <span className="rounded-full border border-orange/40 bg-orange/10 px-3 py-1.5">Effective Date: 21 December 2026</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5">Last Updated: 21 December 2026</span>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
        <article className="min-w-0 rounded-3xl border border-white/10 bg-white/[0.025] p-6 shadow-2xl shadow-black/20 sm:p-10 lg:p-12">
          <TermsSection number="01" title="Welcome">
            <p>Thanks for visiting the MPRO 9 website. These Terms &amp; Conditions (&quot;Terms&quot;) explain the rules for using our website, its content, our interactive tools, and the information we share about our sustainability services and digital platforms.</p>
            <p>At MPRO 9, we work on circular economy solutions, climate intelligence, environmental value, waste management, sustainability consulting, digital transformation, and sustainable infrastructure.</p>
            <p>By using this website, you agree to these Terms. If you don&apos;t agree, please stop using the site.</p>
            <p>These Terms only cover your use of the website. If we work together on a project, consultancy, platform subscription, or other commercial engagement, that work will be governed by a separate written agreement.</p>
          </TermsSection>

          <TermsSection number="02" title="About MPRO 9">
            <p>MPRO 9 is based in Dubai, United Arab Emirates, with an operations and engineering hub in India.</p>
            <div className="rounded-2xl border border-lime/20 bg-lime/5 p-5 text-paper">
              <p className="font-bold text-lime">Dubai office</p>
              <p className="mt-2">IFZA Business Park, Dubai Digital Park (DDP)<br />P.O. Box 342001, Dubai, United Arab Emirates</p>
              <p className="mt-3"><strong>Email:</strong> <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.ae">info@mpro9.ae</a><br /><strong>Phone:</strong> +971 54 420 4949</p>
            </div>
            <p>The specific legal entity responsible for a service or transaction will be named in the relevant proposal, contract, invoice, or other business document.</p>
          </TermsSection>

          <TermsSection number="03" title="What We Offer">
            <p>We provide sustainability solutions and related technology. These may include:</p>
            <p><strong className="font-bold text-paper">3.1 Municipal sustainability.</strong> We help cities and local authorities with waste management, collection and segregation, resource recovery, waste audits, and sustainability planning.</p>
            <p><strong className="font-bold text-paper">3.2 Corporate sustainability and Net Zero.</strong> We support sustainability strategies, greenhouse gas accounting, emissions measurement, Net Zero planning, and environmental performance tracking.</p>
            <p><strong className="font-bold text-paper">3.3 Extended Producer Responsibility (EPR).</strong> We offer readiness assessments, documentation support, and advisory services for organisations with producer responsibility obligations.</p>
            <p><strong className="font-bold text-paper">3.4 Environmental and carbon credits.</strong> We provide information, assessments, and support on environmental value and carbon credit opportunities. Eligibility, verification, and regulatory requirements always apply.</p>
            <p><strong className="font-bold text-paper">3.5 ESG, CSR, and reporting.</strong> We help with environmental, social, and governance information, sustainability reports, CSR initiatives, and disclosures under relevant frameworks.</p>
            <p><strong className="font-bold text-paper">3.6 Smart waste management and technology.</strong> We build digital platforms, monitoring tools, data dashboards, and technology-driven waste solutions.</p>
            <p><strong className="font-bold text-paper">3.7 Sustainable infrastructure and innovation.</strong> We develop sustainability-focused infrastructure concepts, resource recovery systems, environmental technology, and implementation projects.</p>
            <p>The exact scope, deliverables, timelines, and pricing for any service will be set out in a proposal or signed agreement.</p>
          </TermsSection>

          <TermsSection number="04" title="General Information">
            <p>We publish information on this website for general and business purposes. We work hard to keep it accurate and up to date, but we can&apos;t guarantee that everything here is complete, current, error-free, or right for your specific situation.</p>
            <p>Service descriptions, examples, illustrations, and project concepts on this site are not binding offers. They only become binding if they&apos;re confirmed in a written agreement.</p>
          </TermsSection>

          <TermsSection number="05" title="Calculators and Illustrative Estimates">
            <p>Some pages include calculators, scenario models, and environmental estimates to help you understand possible outcomes. These tools use simplified assumptions and indicative figures, so please keep the following in mind:</p>
            <TermsList items={[
              "Results are illustrative. They are not guaranteed outcomes.",
              "Actual results depend on waste composition, measurement methods, location, operating conditions, and other project-specific factors.",
              "Estimated emissions reductions aren't verified greenhouse gas reductions until they've been properly assessed.",
              "Estimated waste diversion isn't proof that materials were actually recovered.",
              "Calculator outputs are not formal audits, certifications, or regulatory submissions.",
              "Before making financial, regulatory, or operational decisions, get a project-specific assessment.",
            ]} />
            <p>Any verified performance figures or reporting deliverables will rely on an appropriate assessment, an agreed methodology, and supporting evidence.</p>
          </TermsSection>

          <TermsSection number="06" title="Carbon Credits, Environmental Credits, and EPR">
            <p>Information about carbon credits, environmental credits, and EPR depends on applicable laws, regulations, recognised methodologies, and independent assessment. We can&apos;t promise:</p>
            <TermsList items={[
              "That you'll be eligible for any credit programme.",
              "That a project will be registered or approved.",
              "That an independent body will verify or validate it.",
              "That credits will be issued, sold, or transferred.",
              "Any particular credit price or financial return.",
              "That a regulator or third party will accept an EPR or sustainability submission.",
            ]} />
            <p>Where verification, certification, registration, or regulatory approval is required, the decision rests with the authorised organisation or competent authority. Any advisory work we do will follow the scope set out in the written contract.</p>
          </TermsSection>

          <TermsSection number="07" title="Standards, Frameworks, and Government Initiatives">
            <p>We sometimes refer to UAE sustainability strategies, circular economy policies, climate initiatives, the UN Sustainable Development Goals, and other national and international frameworks. These references help explain the context in which our solutions operate.</p>
            <p>Unless a separate written agreement says otherwise, mentioning these frameworks doesn&apos;t mean that MPRO 9 is:</p>
            <TermsList items={[
              "A government authority or regulator.",
              "An official representative of the United Nations.",
              "Endorsed or certified by a government body.",
              "An official partner of any government initiative or international organisation.",
            ]} />
            <p>Any alignment with a policy or goal should be understood in the context of the specific solution and the evidence behind it.</p>
          </TermsSection>

          <TermsSection number="08" title="Digital Platforms">
            <p>We may describe or provide access to digital platforms, including WASTRAQ and KARBANTRAQ.</p>
            <p>Features and availability can change over time. Some features may still be in development, demo, or testing. Mentioning a future capability doesn&apos;t mean it&apos;s available today.</p>
            <p>Using a platform may require separate commercial terms, login credentials, or a service agreement.</p>
            <p>When using our platforms, please don&apos;t:</p>
            <TermsList items={[
              "Try to access systems or data you aren't authorised to use.",
              "Interfere with security or availability.",
              "Introduce malware or harmful code.",
              "Extract, copy, or misuse restricted data.",
              "Reverse engineer or disrupt the platform, unless the law allows it.",
              "Use the platforms for anything unlawful or unauthorised.",
            ]} />
          </TermsSection>

          <TermsSection number="09" title="Acceptable Use">
            <p>Please use this website lawfully and responsibly. That means not:</p>
            <TermsList items={[
              "Using it for fraud, deception, or anything illegal.",
              "Submitting false or unauthorised information.",
              "Infringing the rights of MPRO 9 or any third party.",
              "Trying to damage, disrupt, or compromise the site.",
              "Accessing restricted systems or information without permission.",
              "Using automated tools to collect information in ways that break the law or these Terms.",
              "Uploading harmful, malicious, or unlawful material.",
            ]} />
            <p>If we reasonably believe these Terms are being broken, or that the site&apos;s security or operation is at risk, we may restrict or suspend access.</p>
          </TermsSection>

          <TermsSection number="10" title="Enquiries and Proposals">
            <p>Sending us an enquiry, consultation request, or contact form doesn&apos;t create a client relationship or a binding agreement.</p>
            <p>Any proposal or quotation we send is subject to its validity period, scope, assumptions, exclusions, and commercial conditions. Work begins only once both parties have agreed to the terms in writing.</p>
          </TermsSection>

          <TermsSection number="11" title="Fees, Payments, and Taxes">
            <p>Prices, payment schedules, and taxes will be set out in the relevant proposal, quotation, invoice, or signed agreement. In particular:</p>
            <TermsList items={[
              "Information on this website isn't a price quote.",
              "Just because a service is described here doesn't mean you've ordered it.",
              "UAE taxes, including VAT where applicable, will be handled in line with the law.",
              "Payment obligations are governed by the commercial agreement.",
            ]} />
          </TermsSection>

          <TermsSection number="12" title="Intellectual Property">
            <p>Unless stated otherwise, the website and its content belong to MPRO 9 or are licensed to us. That includes the design, text, graphics, illustrations, logos, branding, service descriptions, platform names, reports, presentations, and other published material.</p>
            <p>You&apos;re welcome to view and use the content for personal or legitimate business research.</p>
            <p>Please don&apos;t copy, distribute, modify, publish, sell, or create derivative works from our content without our written permission, unless the law allows it. Third-party trademarks and logos belong to their respective owners.</p>
          </TermsSection>

          <TermsSection number="13" title="Confidential Information">
            <p>We use information you send through our website or other business channels to reply to your enquiry or assess a potential engagement.</p>
            <p>Please don&apos;t send confidential or proprietary information unless you&apos;re authorised to share it and proper confidentiality arrangements are in place. For sensitive projects, we may sign a separate Non-Disclosure Agreement. Ownership and usage rights for project deliverables will be set out in the applicable written agreement.</p>
          </TermsSection>

          <TermsSection number="14" title="Third-Party Sites and Services">
            <p>Our website may link to external sites, tools, or resources. These links are there for convenience or information. We don&apos;t control or guarantee the accuracy, availability, security, or content of those sites.</p>
            <p>If you use a third-party service, its own terms and privacy policy apply.</p>
          </TermsSection>

          <TermsSection number="15" title="Website Availability">
            <p>We aim to keep the website running smoothly, but we can&apos;t promise it will always be available. We may change, pause, or remove any part of the site or its features without notice when necessary.</p>
            <p>We aren&apos;t responsible for interruptions caused by maintenance, technical faults, hosting providers, internet issues, or other events outside our reasonable control.</p>
          </TermsSection>

          <TermsSection number="16" title="Disclaimers and Limits of Liability">
            <p>To the extent the law allows, the website and its general information are provided &quot;as available.&quot;</p>
            <p>We can&apos;t guarantee that:</p>
            <TermsList items={[
              "The site will always work without errors.",
              "Every piece of information will suit your particular purpose.",
              "Illustrative calculations will match real project outcomes.",
              "Third-party information or services will stay accurate or available.",
              "Any sustainability target, financial benefit, or environmental outcome will be achieved without proper assessment and implementation.",
            ]} />
            <p>Nothing in these Terms removes any liability that can&apos;t be excluded under UAE law.</p>
            <p>Within that limit, MPRO 9 isn&apos;t liable for indirect or consequential losses that arise purely from general use of the website or from relying on illustrative information, to the extent the law permits. Liability for any separately contracted service is governed by that agreement and applicable law.</p>
          </TermsSection>

          <TermsSection number="17" title="Indemnity">
            <p>To the extent the law allows, you agree to cover losses, claims, or reasonable costs that arise directly from your unlawful use of the website, misuse of our systems, or infringement of third-party rights.</p>
            <p>This doesn&apos;t apply to the extent a loss is caused by our own breach of the law or by liability that can&apos;t legally be excluded.</p>
          </TermsSection>

          <TermsSection number="18" title="Privacy">
            <p>Your use of the website is also governed by our <Link className="text-orange underline underline-offset-4" href="/privacy-policy">Privacy Policy</Link>, which explains how we collect, use, and protect personal information. You can find it through the link on our website.</p>
          </TermsSection>

          <TermsSection number="19" title="Changes to These Terms">
            <p>We may update these Terms from time to time to reflect changes in our services, website, operations, or the law. Updated Terms will be posted here with a new revision date.</p>
            <p>If you keep using the website after updated Terms are published, you accept them, to the extent the law allows.</p>
          </TermsSection>

          <TermsSection number="20" title="Governing Law and Disputes">
            <p>These Terms are governed by the laws of the United Arab Emirates and, where relevant, the laws that apply in the Emirate of Dubai.</p>
            <p>Any dispute arising from your use of the website falls under the jurisdiction of the competent courts of Dubai, unless mandatory law or a separate written agreement says otherwise.</p>
            <p>Specific governing law and jurisdiction for a particular engagement may be set out in its own contract.</p>
          </TermsSection>

          <TermsSection number="21" title="Contact Us">
            <p>If you have questions about these Terms, get in touch:</p>
            <div className="rounded-2xl border border-orange/25 bg-orange/5 p-5 text-paper">
              <p className="font-bold text-orange">MPRO 9, Dubai, United Arab Emirates</p>
              <p className="mt-2">IFZA Business Park, Dubai Digital Park (DDP)<br />P.O. Box 342001, Dubai, UAE</p>
              <p className="mt-3"><strong>Email:</strong> <a className="text-orange underline underline-offset-4" href="mailto:info@mpro9.ae">info@mpro9.ae</a><br /><strong>Phone:</strong> +971 54 420 4949</p>
            </div>
          </TermsSection>

          <div className="border-t border-white/10 pt-8 text-xs text-silver/70">© 2026 MPRO 9. All rights reserved.</div>
        </article>

        <aside className="self-start lg:sticky lg:top-28">
          <div className="rounded-2xl border border-lime/20 bg-lime/5 p-5 text-sm text-silver">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-lime">Legal enquiry</p>
            <p className="mt-3 leading-6">If you have questions about these Terms &amp; Conditions, contact our team directly.</p>
            <a href="mailto:info@mpro9.ae?subject=Terms%20%26%20Conditions" className="mt-4 inline-flex rounded-full bg-orange px-4 py-2 text-xs font-bold text-[#08090d] transition hover:bg-[#ffb067]" style={{ color: "#000000" }}>Email MPRO 9</a>
          </div>
        </aside>
      </div>
    </main>
  );
}
