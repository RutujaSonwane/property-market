import { motion } from "motion/react";
import { Home, Building2, Key, Map, Gem, Briefcase, Plane, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  const serviceCategories = [
    {
      title: "Residential Properties",
      icon: Home,
      services: [
        "First-Time Home Buyer Services",
        "Luxury Properties",
        "Furnished Property Rentals & Sales",
        "Vacation Properties",
        "Beach Property Rentals & Sales",
        "New Construction Sales",
        "Foreclosed Property Sales"
      ]
    },
    {
      title: "Commercial & Business",
      icon: Building2,
      services: [
        "Commercial Property Buying & Sales",
        "Commercial Real Estate Leasing",
        "Warehouse Property Sales",
        "New Construction Leasing"
      ]
    },
    {
      title: "Land & Investments",
      icon: Map,
      services: [
        "Building Lot Sales",
        "Land Leasing and Sales",
        "Farm Sales",
        "Property Development",
        "Property Investing",
        "Investment Properties"
      ]
    },
    {
      title: "Consulting & Management",
      icon: Briefcase,
      services: [
        "Real Estate Consultancy",
        "Property Appraisals",
        "Property Management",
        "Property Sales Management",
        "Estate Consultant",
        "Lease Assistance"
      ]
    },
    {
      title: "Brokerage & Representation",
      icon: Key,
      services: [
        "Real Estate Agency Service",
        "Real Estate Brokers",
        "Buying Agent Services",
        "Seller's Agent Services"
      ]
    },
    {
      title: "Specialty Services",
      icon: Plane,
      services: [
        "International Property Buying/Sales",
        "Relocation Assistance",
        "Online Services",
        "Short-term Property Rentals"
      ]
    }
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500 via-slate-900 to-slate-900"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-amber-500 max-w-2xl mx-auto md:text-lg">Comprehensive Real Estate Solutions in Pune</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">A Full-Service Real Estate Agency</h2>
            <p className="text-slate-600 max-w-3xl mx-auto">
              From securing your very first apartment to managing an extensive investment portfolio, 
              Property Market India delivers world-class service tailored to your precise goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={category.title}
                className="bg-slate-50 border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-white border border-slate-200 rounded-lg flex items-center justify-center mb-6 shadow-sm">
                  <category.icon className="text-amber-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{category.title}</h3>
                <ul className="space-y-3">
                  {category.services.map((service, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                      <div className="w-[18px] shrink-0 flex justify-center mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                      </div>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-6 text-slate-900 opacity-80" />
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Require a specific service?</h2>
          <p className="text-slate-800 mb-8 max-w-2xl mx-auto font-medium">
            Reach out to our consultants to discuss your unique property requirements. We tailor our approach to meet your exact specifications.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-slate-900 text-white px-8 py-4 rounded font-bold hover:bg-slate-800 transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
