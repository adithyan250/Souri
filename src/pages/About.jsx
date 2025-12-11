import { motion } from 'framer-motion';
import Footer from '../components/Footer';

const AboutPage = () => {
    return (
        <div className="bg-dark min-h-screen text-white pt-24">
            {/* Header */}
            <section className="relative py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="Office" className="w-full h-full object-cover" />
                </div>
                <div className="max-w-4xl mx-auto relative z-10 text-center">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl md:text-7xl font-bold mb-6"
                    >
                        Who We Are
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300"
                    >
                        Souri Group: A Legacy of Trust, Innovation, and Growth.
                    </motion.p>
                </div>
            </section>

            {/* Mission / Vision */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-secondary p-10 rounded-2xl border-l-4 border-primary">
                        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                        <p className="text-gray-400 leading-relaxed">
                            We are committed to provide the services which consistently meet or exceed customer expectations in terms of cost, Quality and delivery.
                        </p>
                    </div>
                    <div className="bg-secondary p-10 rounded-2xl border-l-4 border-white">
                        <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                        <p className="text-gray-400 leading-relaxed">
                            To be the market leader by delivering the set of goals in a fascinating way.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story / Context */}
            <section className="py-20 px-4 bg-secondary">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold mb-8 text-center">Our Journey</h2>
                    <div className="prose prose-invert lg:prose-xl mx-auto text-gray-300">
                        <p>
                            Souri Group is an independent Marketing Consulting Firm and Industrial Manufacturer based in <strong>India and UAE</strong>. With over 9 years of experience, we have helped countless clients grow faster than the market.
                        </p>
                        <p>
                            From humble beginnings, we have expanded our portfolio to include everything from <span className="text-primary">Industrial LEDs</span> and <span className="text-primary">Machinery</span> to <span className="text-primary">Personal Care Products</span> and <span className="text-primary">Security Systems</span>.
                        </p>
                        <p>
                            Our team of experts combines deep industry knowledge with actionable insights to deliver results that matter. Whether you are looking for advanced marketing analytics or reliable industrial hardware, Souri Group is your trusted partner.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AboutPage;
