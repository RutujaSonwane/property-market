import { motion } from "motion/react";
import { Phone, MapPin, Mail, Clock, MessageCircle } from "lucide-react";

export default function Contact() {
  const phoneNumber = "077678 88881";
  
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-amber-500 max-w-2xl mx-auto md:text-lg">We're here to help you navigate Pune's real estate market.</p>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Get in Touch</h2>
              <p className="text-slate-600 mb-10 leading-relaxed">
                Connect with Mr. K Shaikh and our team of expert property brokers. We respond promptly to all inquiries regarding buying, selling, or leasing.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">Our Office</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Shop # 3, D -1, Sunshree - E Society,<br/>
                      NIBM Post Office Rd, Salunkhe Vihar Society,<br/>
                      Mohammed Wadi, Pune, Maharashtra 411048
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">Phone Number</h3>
                    <p className="text-slate-600 text-lg font-medium">{phoneNumber}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 mb-1">Business Hours</h3>
                    <p className="text-slate-600">Open Daily until 10:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MessageCircle className="text-green-500" /> Prefer WhatsApp?
                </h3>
                <p className="text-slate-600 mb-4 text-sm">
                  Send us a message directly on WhatsApp for an immediate response.
                </p>
                <a 
                  href={`https://wa.me/917767888881`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-2.5 rounded-md font-semibold hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={18} /> Chat Now
                </a>
              </div>
            </motion.div>

            {/* Inquiry Form Wrapper */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Send an Inquiry</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">Service Required</label>
                    <select 
                      id="service" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all bg-white"
                    >
                      <option>Buying Property</option>
                      <option>Selling Property</option>
                      <option>Renting / Leasing</option>
                      <option>Commercial Real Estate</option>
                      <option>Property Management</option>
                      <option>Other Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Your Message</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all resize-none"
                      placeholder="Please tell us what you're looking for..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    onClick={() => alert("Thank you for your inquiry. We will contact you shortly!")}
                    className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-amber-500 transition-colors"
                  >
                    Submit Details
                  </button>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 w-full bg-slate-200">
        <iframe 
          title="Office Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15136.21695!2d73.8967!3d18.4875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2ea9b4a406603%3A0x6bbaaa65330a108a!2sMohammadwadi%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </section>
    </div>
  );
}
