import { Shield, Receipt, Settings, Zap } from "lucide-react";

const features = [
  {
    name: "Smart Claims",
    description:
      "Easily submit and track claims with automation that reduces manual effort.",
    icon: Zap,
  },
  {
    name: "Digital Receipts",
    description:
      "Upload, scan, and manage receipts digitally with OCR-powered extraction.",
    icon: Receipt,
  },
  {
    name: "Secure & Compliant",
    description:
      "Your data is protected with enterprise-grade encryption and compliance.",
    icon: Shield,
  },
  {
    name: "Admin Controls",
    description:
      "Powerful tools for approvers and admins to manage reimbursements efficiently.",
    icon: Settings,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-brand to-brand-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold mb-6">
            Smarter Reimbursements for Everyone
          </h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
            Streamline employee claims, manage digital receipts, and empower
            admins with a modern, user-friendly interface.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="/signup"
              className="px-6 py-3 bg-white text-brand font-semibold rounded-lg shadow hover:bg-gray-100 transition"
            >
              Get Started
            </a>
            <a
              href="/about"
              className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-brand transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Why Choose Fincortex?
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
              >
                <feature.icon className="w-12 h-12 text-brand mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.name}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
