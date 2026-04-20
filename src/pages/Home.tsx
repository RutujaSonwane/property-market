import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, HomeIcon, Building, Key, Star, ShieldCheck, MapPin } from "lucide-react";

export default function Home() {
  const reviews = [
    { text: "They have professional broker and knowledgeble exprerience", author: "Google User" },
    { text: "Very professional, experienced and helpful. Highly recommend. Kabir was thorough, professional and great to work with.", author: "Satisfied Client" },
    { text: "Mr K Shaikh is very professional and transperant property consultant. His follow up is very strong in closing clients requirements.", author: "Recent Buyer" }
  ];

  const featuredServices = [
    { title: "Residential Buying & Selling", icon: HomeIcon, desc: "Luxury, first-time, and investment homes." },
    { title: "Commercial Real Estate", icon: Building, desc: "Offices, warehouses, and commercial leasing." },
    { title: "Property Management", icon: Key, desc: "Comprehensive management & consulting." },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop")' }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-slate-900/70"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 text-sm font-semibold tracking-wider mb-6">
              PUNE'S TOP RATED BROKERAGE
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Unlock Your Dream Property with <span className="text-amber-500">Confidence.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Expert real estate consultants offering buying, selling, and property management services across Pune.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/services" 
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-8 py-4 rounded-md font-bold text-lg transition-transform hover:-translate-y-1 w-full sm:w-auto flex justify-center items-center gap-2"
              >
                Explore Services <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-md font-semibold text-lg transition-all w-full sm:w-auto"
              >
                Get a Free Consultation
              </Link>
            </div>
            
            <div className="mt-12 flex justify-center items-center gap-2 text-sm font-medium text-slate-300">
              <Star className="text-amber-500 fill-amber-500" size={18} />
              <span>5.0 Google Rating from 135 Happy Clients</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us / Trust Banner */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-slate-700">
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2 text-slate-900">Extensive Experience</h3>
              <p className="text-slate-500 text-sm">Decades of market knowledge navigating Pune's dynamic real estate landscape.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
                <MapPin size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2 text-slate-900">Prime Locations</h3>
              <p className="text-slate-500 text-sm">Specializing in top-tier properties in NIBM, Mohammed Wadi, and across Pune.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
                <Star size={32} />
              </div>
              <h3 className="font-bold text-xl mb-2 text-slate-900">5-Star Excellence</h3>
              <p className="text-slate-500 text-sm">Dedicated specifically to 100% client satisfaction and fully transparent deals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Core Expertise</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">From securing your first home to expanding your commercial portfolio, our comprehensive services cover every angle of real estate.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 bg-slate-900 text-amber-500 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <Link to="/services" className="text-amber-600 font-semibold inline-flex items-center hover:text-amber-700">
                  Read More <ArrowRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="inline-block bg-slate-900 text-white px-8 py-3 rounded-md font-semibold hover:bg-slate-800 transition-colors">
              View All 30+ Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-amber-500 font-bold tracking-wider uppercase text-sm mb-2 block">Client Reviews</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't Just Take Our Word For It.</h2>
              <p className="text-slate-400">Join our growing list of 135+ completely satisfied clients who rated our real estate services 5.0 stars on Google.</p>
            </div>
            <a 
              href="https://google.com" 
              target="_blank" 
              rel="noreferrer"
              className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded text-slate-900 font-bold shrink-0 mx-auto md:mx-0"
            >
              Read All Google Reviews
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 p-8 rounded-xl border border-slate-700/50"
              >
                <div className="flex text-amber-500 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={18} className="fill-amber-500" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="font-bold font-sm text-white">— {review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to make your next big property move?</h2>
          <p className="text-slate-800 text-lg mb-8 max-w-2xl mx-auto">
            Contact Mr. K Shaikh and team today for transparent, efficient, and dedicated property consultation in Pune.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-slate-900 text-white px-8 py-4 rounded font-bold text-lg hover:bg-slate-800 transition-colors shadow-lg"
            >
              Contact Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
