import React from 'react';
import { motion } from 'framer-motion';

interface LegalViewProps {
  page: string;
}

const LEGAL_CONTENT: Record<string, { title: string; content: React.ReactNode }> = {
  '/privacy-policy/': {
    title: 'Privacy Policy',
    content: (
      <>
        <div className="mb-8"><p className="text-neutral-400">Last Updated: January 2025</p></div>
        <p className="mb-6">IBT AURA (“we”, “us”, “our”) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, process, and protect your information when using Aura Clarus, Aura OS, and related digital services.</p>
        
        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Information We Collect</h3>
        <h4 className="text-xl font-medium text-white mt-6 mb-4">A. Device & Usage Data</h4>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Heart Rate (HR)</li>
          <li>Heart Rate Variability (HRV)</li>
          <li>ECG recordings</li>
          <li>Motion & activity metrics</li>
          <li>Stress indicators</li>
          <li>Sleep and recovery patterns</li>
          <li>Battery status and firmware information</li>
        </ul>
        <h4 className="text-xl font-medium text-white mt-6 mb-4">B. Account Information</h4>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Name</li>
          <li>Email address</li>
          <li>Contact details</li>
          <li>Device serial number</li>
        </ul>
        <h4 className="text-xl font-medium text-white mt-6 mb-4">C. Optional Data</h4>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Enterprise-assigned identifiers</li>
          <li>Notes or tags added by the user</li>
        </ul>
        <h4 className="text-xl font-medium text-white mt-6 mb-4">D. Automatically Collected Data</h4>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>IP address</li>
          <li>Browser type</li>
          <li>System logs</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. How We Use Your Data</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Provide personalized health insights</li>
          <li>Monitor device performance</li>
          <li>Detect anomalies such as irregular heart patterns</li>
          <li>Improve algorithms and on-device analytics</li>
          <li>Provide customer support</li>
          <li>Maintain system security and compliance</li>
        </ul>
        <p className="mb-6 text-neutral-300">Health data is processed primarily on-device using local AI. Cloud transfer occurs only if the user explicitly enables backup or enterprise sync.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Data Sharing</h3>
        <p className="mb-4 text-neutral-300">We do not sell or trade personal data.</p>
        <p className="mb-4 text-neutral-300">We share data only when:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Legally required (government, regulatory compliance)</li>
          <li>User explicitly authorizes sharing</li>
          <li>Enterprise mode is enabled by the user’s organization</li>
          <li>Providing services via trusted processors (analytics, support tools)</li>
        </ul>
        <p className="mb-6 text-neutral-300">All partners must meet our security, encryption, and privacy standards.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">4. Data Retention</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Health data: retained until deleted by user</li>
          <li>Account data: retained while account is active</li>
          <li>ECG data: stored securely, encrypted at rest</li>
        </ul>
        <p className="mb-6 text-neutral-300">Users may request deletion of all personal data.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">5. Your Rights</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Access your data</li>
          <li>Export your data</li>
          <li>Request correction</li>
          <li>Request deletion</li>
          <li>Withdraw consent</li>
          <li>Restrict processing</li>
        </ul>
        <p className="mb-6 text-neutral-300">Requests can be made through: <span className="text-aura-blue">support@ibtaura.co.in</span></p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">6. Security</h3>
        <p className="mb-6 text-neutral-300">We use advanced encryption, access controls, and continuous monitoring to protect data.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">7. Changes</h3>
        <p className="mb-6 text-neutral-300">We may update this Policy periodically. Continued use signifies acceptance.</p>
      </>
    )
  },
  '/terms/': {
    title: 'Terms of Service',
    content: (
      <>
        <div className="mb-8"><p className="text-neutral-400">Last Updated: January 2025</p></div>
        <p className="mb-6">These Terms govern your use of Aura Clarus, Aura OS, the IBT AURA website, and related services.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Acceptance</h3>
        <p className="mb-6 text-neutral-300">By using our products or services, you agree to these Terms.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. Permitted Use</h3>
        <p className="mb-6 text-neutral-300">You may use the device and software only for personal or authorized enterprise purposes.<br/>Reverse engineering, tampering, resale, or unsafe modification is prohibited.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Health Disclaimer</h3>
        <p className="mb-6 text-neutral-300">Aura Clarus provides informational health metrics.<br/>It does not diagnose, treat, or cure medical conditions.<br/>Users must consult licensed medical professionals for interpretation.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">4. Software Updates</h3>
        <p className="mb-6 text-neutral-300">We may provide updates to improve performance, fix bugs, or enhance security.<br/>Some updates may be mandatory.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">5. Account Responsibilities</h3>
        <p className="mb-6 text-neutral-300">Users must maintain confidentiality of login credentials.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">6. Limitation of Liability</h3>
        <p className="mb-4 text-neutral-300">We are not responsible for:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Misuse of device</li>
          <li>Incorrect interpretation of data</li>
          <li>Technical failures outside our control</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">7. Governing Law</h3>
        <p className="mb-6 text-neutral-300">These Terms are governed by Indian law.</p>
      </>
    )
  },
  '/warranty/': {
    title: 'Warranty Policy',
    content: (
      <>
        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Coverage</h3>
        <p className="mb-4 text-neutral-300">Aura Clarus includes a 1-year limited warranty covering:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Manufacturing defects</li>
          <li>Sensor malfunctions</li>
          <li>Firmware-related failures</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. Not Covered</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Physical damage</li>
          <li>Water ingress beyond rating</li>
          <li>Unauthorized repairs</li>
          <li>Battery wear from normal use</li>
          <li>Cosmetic wear</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Process</h3>
        <p className="mb-6 text-neutral-300">Submit a claim at: <span className="text-aura-blue">warranty@ibtaura.co.in</span></p>
        <p className="mb-6 text-neutral-300">Replacement or repair is provided after evaluation.</p>
      </>
    )
  },
  '/return-refund/': {
    title: 'Return & Refund Policy',
    content: (
      <>
        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Eligibility</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Return within 7 days of delivery</li>
          <li>Product must be unused, undamaged, and in original packaging</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. Refund Process</h3>
        <p className="mb-6 text-neutral-300">Refunds issued after inspection.<br/>Shipping fees are non-refundable.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Non-Returnable</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Used or damaged products</li>
          <li>Custom accessories</li>
          <li>Discounted or promotional items</li>
        </ul>
      </>
    )
  },
  '/cookie-policy/': {
    title: 'Cookie Policy',
    content: (
      <>
        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Types of Cookies</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Essential cookies</li>
          <li>Performance cookies</li>
          <li>Session cookies</li>
        </ul>
        <p className="mb-6 text-neutral-300">We do not use advertising cookies unless consent is provided.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. User Control</h3>
        <p className="mb-6 text-neutral-300">You may disable cookies in browser settings.</p>
      </>
    )
  },
  '/data-processing-agreement/': {
    title: 'Data Processing Agreement (DPA)',
    content: (
      <>
        <p className="mb-6 text-neutral-400">(For enterprise customers)</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Roles</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Organization = Data Controller</li>
          <li>IBT AURA = Data Processor</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. Processing Scope</h3>
        <p className="mb-4 text-neutral-300">Processing includes:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Health metrics</li>
          <li>Activity logs</li>
          <li>Enterprise usage analytics</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Safeguards</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Encryption</li>
          <li>Access control</li>
          <li>Audit logging</li>
          <li>Secure hosting</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">4. Subprocessors</h3>
        <p className="mb-6 text-neutral-300">Only approved partners meeting our security standards.</p>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">5. Breach Notification</h3>
        <p className="mb-6 text-neutral-300">We notify enterprise clients of breaches within legally required timeframes.</p>
      </>
    )
  },
  '/security-practices/': {
    title: 'Security Practices',
    content: (
      <>
        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">1. Technical Measures</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>AES-256 encryption</li>
          <li>TLS 1.3</li>
          <li>Secure boot</li>
          <li>Firmware signing</li>
          <li>Hardware-level sensor authentication</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">2. Administrative Measures</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Role-based access</li>
          <li>Background-verified staff</li>
          <li>Periodic training</li>
        </ul>

        <h3 className="text-2xl font-semibold text-white mt-12 mb-6">3. Testing</h3>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>Annual penetration testing</li>
          <li>Vulnerability scanning</li>
          <li>Device-level integrity monitoring</li>
        </ul>
      </>
    )
  },
  '/compliance/': {
    title: 'Compliance & Certifications',
    content: (
      <>
        <p className="mb-4 text-neutral-300">We align with the following standards:</p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-neutral-300">
          <li>IEC 60601 (medical electrical equipment)</li>
          <li>ISO 27001 (information security)</li>
          <li>CE compliance</li>
          <li>BIS standards (India)</li>
        </ul>
        <p className="mb-6 text-neutral-300">Regional certifications will be added as approved.</p>
      </>
    )
  },
  '/disclaimer/': {
    title: 'Legal Disclaimer',
    content: (
      <>
        <p className="mb-6 text-neutral-300">Aura Clarus is a wellness and monitoring device providing informational insights.<br/>It is not a medical device unless explicitly certified in your region.<br/>Data interpretations may vary.<br/>Use at your own discretion.<br/>Seek medical professionals for diagnosis and treatment.</p>
      </>
    )
  },
};

export const LegalView: React.FC<LegalViewProps> = ({ page }) => {
  const data = LEGAL_CONTENT[page];
  
  if (!data) return null;

  return (
    <div className="bg-black text-white min-h-screen pt-24 px-6 md:px-12 lg:px-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto py-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-12">{data.title}</h1>
        <div className="h-[1px] w-full bg-white/10 mb-12" />
        <div className="prose prose-invert prose-lg max-w-none text-neutral-300 font-light leading-relaxed">
          {data.content}
        </div>
      </motion.div>
    </div>
  );
};