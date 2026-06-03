import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-primary-foreground/80">
              Last updated: January 15, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-8 prose prose-slate max-w-none">
                <h2 className="text-xl font-semibold mt-0">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  LumiDental (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>

                <h2 className="text-xl font-semibold">2. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may collect information about you in various ways, including:
                </p>
                <h3 className="text-lg font-medium">Personal Information</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>Name, email address, phone number, and mailing address</li>
                  <li>Date of birth and Social Security number (for insurance purposes)</li>
                  <li>Insurance information and payment details</li>
                  <li>Medical and dental history</li>
                  <li>Emergency contact information</li>
                </ul>

                <h3 className="text-lg font-medium">Automatically Collected Information</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>Device information (IP address, browser type, operating system)</li>
                  <li>Usage data (pages visited, time spent, click patterns)</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>

                <h2 className="text-xl font-semibold">3. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use the information we collect to:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>Provide and maintain our dental services</li>
                  <li>Process appointments and payments</li>
                  <li>Send appointment reminders and follow-up communications</li>
                  <li>Improve our services and website functionality</li>
                  <li>Comply with legal obligations and protect our rights</li>
                  <li>Respond to your inquiries and provide customer support</li>
                </ul>

                <h2 className="text-xl font-semibold">4. HIPAA Compliance</h2>
                <p className="text-muted-foreground leading-relaxed">
                  As a healthcare provider, we comply with the Health Insurance Portability and Accountability Act (HIPAA). Your protected health information (PHI) is handled in accordance with HIPAA regulations. We maintain appropriate administrative, technical, and physical safeguards to protect the privacy and security of your PHI.
                </p>

                <h2 className="text-xl font-semibold">5. Information Sharing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may share your information with:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>Healthcare providers involved in your care</li>
                  <li>Insurance companies for billing and claims</li>
                  <li>Service providers who assist in our operations</li>
                  <li>Legal authorities when required by law</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed">
                  We do not sell your personal information to third parties.
                </p>

                <h2 className="text-xl font-semibold">6. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>

                <h2 className="text-xl font-semibold">7. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>Access and receive a copy of your health records</li>
                  <li>Request corrections to your information</li>
                  <li>Request restrictions on how your information is used</li>
                  <li>Receive an accounting of disclosures</li>
                  <li>File a complaint if you believe your rights have been violated</li>
                </ul>

                <h2 className="text-xl font-semibold">8. Cookies and Tracking</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar technologies to enhance your experience on our website. You can control cookie preferences through your browser settings. Disabling cookies may affect some functionality of our website.
                </p>

                <h2 className="text-xl font-semibold">9. Children&apos;s Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We collect information about minors only with parental or guardian consent as required for providing dental services. We do not knowingly collect personal information from children under 13 without parental consent.
                </p>

                <h2 className="text-xl font-semibold">10. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
                </p>

                <h2 className="text-xl font-semibold">11. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
                </p>
                <ul className="text-muted-foreground space-y-1">
                  <li>Email: privacy@centerdental.com</li>
                  <li>Phone: (123) 456-7890</li>
                  <li>Address: 123 Dental Street, Suite 100, Medical City, MC 12345</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
