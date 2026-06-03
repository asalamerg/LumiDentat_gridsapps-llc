import { Card, CardContent } from "@/components/ui/card";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Terms of Service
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
                <h2 className="text-xl font-semibold mt-0">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using LumiDental&apos;s website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>

                <h2 className="text-xl font-semibold">2. Description of Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  LumiDental provides dental care services including but not limited to general dentistry, cosmetic dentistry, orthodontics, oral surgery, and emergency dental care. Our website allows you to schedule appointments, access patient portals, and communicate with our staff.
                </p>

                <h2 className="text-xl font-semibold">3. Patient Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  As a patient, you agree to:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information about your medical and dental history</li>
                  <li>Inform us of any changes to your health status or medications</li>
                  <li>Follow treatment plans and post-treatment instructions</li>
                  <li>Arrive on time for scheduled appointments</li>
                  <li>Provide at least 24 hours notice for appointment cancellations</li>
                  <li>Pay for services rendered according to our payment policies</li>
                </ul>

                <h2 className="text-xl font-semibold">4. Appointments and Cancellations</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We require at least 24 hours notice for appointment cancellations. Failure to provide adequate notice or repeated no-shows may result in a cancellation fee and potential termination of services. Emergency situations will be handled on a case-by-case basis.
                </p>

                <h2 className="text-xl font-semibold">5. Payment Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Payment is due at the time of service unless other arrangements have been made. We accept various payment methods including credit cards, checks, and cash. For patients with insurance, we will file claims on your behalf, but you are responsible for any amounts not covered by insurance.
                </p>

                <h2 className="text-xl font-semibold">6. Insurance</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We participate with many insurance plans and will help maximize your benefits. However, your insurance policy is a contract between you and your insurance company. You are ultimately responsible for understanding your coverage and paying any deductibles, copayments, or non-covered services.
                </p>

                <h2 className="text-xl font-semibold">7. Medical Emergencies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In case of a medical emergency during treatment, we will take appropriate action to ensure your safety, which may include calling emergency services. You authorize us to provide emergency treatment and contact your emergency contacts if necessary.
                </p>

                <h2 className="text-xl font-semibold">8. Website Use</h2>
                <p className="text-muted-foreground leading-relaxed">
                  When using our website, you agree not to:
                </p>
                <ul className="text-muted-foreground space-y-2">
                  <li>Use the site for any unlawful purpose</li>
                  <li>Attempt to gain unauthorized access to any systems</li>
                  <li>Transmit any viruses or malicious code</li>
                  <li>Collect information about other users without consent</li>
                  <li>Interfere with the proper functioning of the website</li>
                </ul>

                <h2 className="text-xl font-semibold">9. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on our website, including text, graphics, logos, and images, is the property of LumiDental and is protected by copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our written permission.
                </p>

                <h2 className="text-xl font-semibold">10. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  LumiDental and its staff shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services or website. Our liability is limited to the amount you paid for the specific service in question.
                </p>

                <h2 className="text-xl font-semibold">11. Disclaimer of Warranties</h2>
                <p className="text-muted-foreground leading-relaxed">
                  While we strive to provide high-quality dental care, we cannot guarantee specific outcomes. Each patient&apos;s results may vary based on individual circumstances. Our website and online services are provided &quot;as is&quot; without warranties of any kind.
                </p>

                <h2 className="text-xl font-semibold">12. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service shall be governed by and construed in accordance with the laws of the state in which LumiDental operates, without regard to conflict of law principles.
                </p>

                <h2 className="text-xl font-semibold">13. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services after changes constitutes acceptance of the modified terms.
                </p>

                <h2 className="text-xl font-semibold">14. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about these Terms of Service, please contact us:
                </p>
                <ul className="text-muted-foreground space-y-1">
                  <li>Email: legal@centerdental.com</li>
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
