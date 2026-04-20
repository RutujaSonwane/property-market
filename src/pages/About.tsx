import { motion } from "motion/react";
import { CheckCircle2, User, Award, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">About Property Market India</h1>
        <p className="text-amber-500 max-w-2xl mx-auto md:text-lg">Pune's Most Trusted Real Estate Consultancy Firm</p>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Real Estate Office" 
                className="rounded-lg shadow-xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Built on Trust and Transparency.</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Led by <strong className="text-slate-900">Mr. K. Shaikh (Kabir)</strong>, Property Market India has evolved into one of Pune's most distinguished real estate agencies. We pride ourselves on executing seamless property transactions with absolute transparency.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Boasting a flawless <strong>5.0 Google Rating</strong> across more than 135 verified reviews, our reputation speaks volumes. Whether you are a first-time home buyer, a seasoned investor looking for prime commercial plots, or seeking dedicated property management, our expertise ensures a hassle-free journey.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3">
                  <Award className="text-amber-500" size={24} />
                  <span className="font-semibold text-slate-800">5.0 Star Rating</span>
                </div>
                <div className="flex items-center gap-3">
                  <User className="text-amber-500" size={24} />
                  <span className="font-semibold text-slate-800">Expert Brokers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-amber-500" size={24} />
                  <span className="font-semibold text-slate-800">100% Transparent</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="text-amber-500" size={24} />
                  <span className="font-semibold text-slate-800">Fast Closings</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">Our Core Philosophy</h2>
          
          <div className="space-y-12 text-left">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="bg-amber-100 text-amber-600 w-10 h-10 flex items-center justify-center rounded-full text-lg">1</span>
                Client First Approach
              </h3>
              <p className="text-slate-600 leading-relaxed">
                As summarized by our clients: "Mr K Shaikh is very professional and transparent... His follow-up is very strong in closing client requirements." We listen to your specific needs, respect your budget, and prioritize your time above all else.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="bg-amber-100 text-amber-600 w-10 h-10 flex items-center justify-center rounded-full text-lg">2</span>
                Extensive Expertise
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our portfolio of services spans across boundaries. From international property purchasing assistance to hyper-local warehouse leasing in Pune, we possess the comprehensive know-how to guide you intelligently.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="bg-amber-100 text-amber-600 w-10 h-10 flex items-center justify-center rounded-full text-lg">3</span>
                End-to-End Service
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We are more than just transaction facilitators. As full-scale property consultants, we offer appraisals, property management, leasing assistance, and negotiation services, ensuring you never feel lost during the real estate process.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
