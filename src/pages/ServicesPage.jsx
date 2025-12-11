import { motion } from 'framer-motion';
import { services } from '../data/services';
import Footer from '../components/Footer';

const ServicesPage = () => {
    return (
        <div className="bg-dark min-h-screen text-white pt-24">
            <section className="py-20 px-4 text-center bg-secondary relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-50%] left-[-20%] w-[500px] h-[500px] bg-primary rounded-full blur-[100px]"></div>
                </div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 font-light"
                    >
                        We Provide Advice Appropriate to Your Business or Investment Opportunity.
                    </motion.p>
                </div>
            </section>

            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-secondary p-8 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group flex flex-col"
                        >
                            <div className="mb-6 bg-dark w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors shrink-0">
                                <service.icon className="w-8 h-8 text-primary group-hover:text-black transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed flex-grow">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-primary text-black text-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">We’d love to hear from you</h2>
                    <p className="text-xl mb-8 opacity-90">Let's see how we can assist you with our expert solutions.</p>
                    <button className="px-10 py-4 bg-black text-white font-bold rounded-full text-lg hover:bg-white hover:text-black transition-colors">
                        Book a Demo
                    </button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ServicesPage;
