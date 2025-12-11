import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { Mail, MapPin, Phone } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="bg-dark min-h-screen text-white pt-24">
            <section className="py-10 px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold mb-6"
                >
                    Contact Us
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-300"
                >
                    Get in touch with our team in India or UAE.
                </motion.p>
            </section>

            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-bold mb-6">Let's Talk</h2>
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-4 rounded-full">
                                <Mail className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-1">Email</h3>
                                <p className="text-gray-400">info@sourigroup.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-4 rounded-full">
                                <MapPin className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-1">Locations</h3>
                                <p className="text-gray-400">United Arab Emirates</p>
                                <p className="text-gray-400">India</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-secondary p-4 rounded-full">
                                <Phone className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-1">Phone</h3>
                                <p className="text-gray-400">+91 123 456 7890</p>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-64 bg-gray-800 rounded-xl overflow-hidden mt-8 border border-gray-700">
                            <img src="https://images.unsplash.com/photo-1576487241635-4ae075a37ddb?q=80&w=2679&auto=format&fit=crop" alt="Map" className="w-full h-full object-cover opacity-50" />
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-secondary p-8 rounded-2xl border border-gray-800"
                    >
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                                <input type="text" className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                                <input type="email" className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                                <select className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors">
                                    <option>General Inquiry</option>
                                    <option>Product Sales</option>
                                    <option>Services</option>
                                    <option>Support</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                                <textarea rows="4" className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="button" className="w-full py-4 bg-primary text-black font-bold rounded-lg hover:bg-white transition-colors">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactPage;
