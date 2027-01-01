
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const siteUrl = 'https://thearmchairfuturist.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Terms of Service | The Armchair Futurist',
  description: 'The terms governing your use of thearmchairfuturist.com: what the site provides, how assessment results may be used, and the limits of the advice given here.',
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
  images: ['/og-card.png'],
  title: 'Terms of Service',
    description: 'Terms of service for The Armchair Futurist.',
    url: '/terms-of-service',
    siteName: 'The Armchair Futurist',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfServicePage() {
  return (
    <main id="main-content" className="container mx-auto py-12 px-4 md:px-6">
      <Card className="max-w-xl mx-auto shadow-hp-card">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            <h1>Terms of Service</h1>
          </CardTitle>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none text-foreground/80">
          <p><em>Last updated: March 1, 2026</em></p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using the Armchair Futurist website (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of the terms, then you may not access the Service.
          </p>

          <h2>2. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of Alex Myers Consulting LLC and its licensors. The Service is protected by copyright, trademark, and other laws of both Portugal and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Alex Myers Consulting LLC.
          </p>

          <h2>3. Links To Other Web Sites</h2>
          <p>
            Our Service may contain links to third-party web sites or services that are not owned or controlled by Alex Myers Consulting LLC.
          </p>
          <p>
            Alex Myers Consulting LLC has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party web sites or services. You further acknowledge and agree that Alex Myers Consulting LLC shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services.
          </p>

          <h2>4. Limitation Of Liability</h2>
          <p>
            In no event shall Alex Myers Consulting LLC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage, and even if a remedy set forth herein is found to have failed of its essential purpose.
          </p>

          <h2>5. Disclaimer</h2>
           <p>Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement or course of performance.</p>
           <p>Alex Myers Consulting LLC its subsidiaries, affiliates, and its licensors do not warrant that a) the Service will function uninterrupted, secure or available at any particular time or location; b) any errors or defects will be corrected; c) the Service is free of viruses or other harmful components; or d) the results of using the Service will meet your requirements.</p>

          <h2>6. Governing Law</h2>
          <p>
            These Terms shall be governed and construed in accordance with the laws of Portugal, without regard to its conflict of law provisions.
          </p>

          <h2>7. Changes</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at armchairfuturist@gmail.com.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
